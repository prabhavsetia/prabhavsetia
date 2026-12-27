"use client";

import React from "react";

/**
 * Tiny safe markdown renderer for AI chat replies.
 * Supports: **bold**, *italic*, `code`, [text](url), bare URLs/emails,
 * bullet/numbered lists, headings, paragraphs and line breaks.
 * No raw HTML is ever rendered — everything goes through React text nodes,
 * and links are restricted to http(s)/mailto.
 */

const SAFE_URL = /^(https?:\/\/|mailto:)/i;

// Inline tokenizer: links, bold, italic, code, bare URLs, emails.
const INLINE_RE =
  /(\[([^\]]+)\]\(([^)\s]+)\))|(\*\*([^*]+)\*\*)|(__([^_]+)__)|(\*([^*\n]+)\*)|(`([^`\n]+)`)|(https?:\/\/[^\s<>()]+[^\s<>().,;:!?])|([\w.+-]+@[\w-]+\.[\w.]+)/g;

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(INLINE_RE)) {
    const idx = m.index ?? 0;
    if (idx > last) nodes.push(text.slice(last, idx));
    const key = `${keyPrefix}-${i++}`;
    if (m[1]) {
      // [label](url)
      const label = m[2];
      const url = m[3];
      if (SAFE_URL.test(url)) {
        nodes.push(
          <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="chat-md-link">
            {renderInline(label, key)}
          </a>
        );
      } else {
        nodes.push(label);
      }
    } else if (m[4] || m[6]) {
      nodes.push(<strong key={key}>{renderInline(m[5] ?? m[7], key)}</strong>);
    } else if (m[8]) {
      nodes.push(<em key={key}>{renderInline(m[9], key)}</em>);
    } else if (m[10]) {
      nodes.push(
        <code key={key} className="chat-md-code">
          {m[11]}
        </code>
      );
    } else if (m[12]) {
      nodes.push(
        <a key={key} href={m[12]} target="_blank" rel="noopener noreferrer" className="chat-md-link">
          {m[12].replace(/^https?:\/\//, "")}
        </a>
      );
    } else if (m[13]) {
      nodes.push(
        <a key={key} href={`mailto:${m[13]}`} className="chat-md-link">
          {m[13]}
        </a>
      );
    }
    last = idx + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export default function Markdown({ text }: { text: string }) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  let para: string[] = [];

  const flushPara = () => {
    if (!para.length) return;
    const key = `p-${blocks.length}`;
    blocks.push(
      <p key={key} className="chat-md-p">
        {para.map((line, j) => (
          <React.Fragment key={j}>
            {j > 0 && <br />}
            {renderInline(line, `${key}-${j}`)}
          </React.Fragment>
        ))}
      </p>
    );
    para = [];
  };
  const flushList = () => {
    if (!list) return;
    const key = `l-${blocks.length}`;
    const items = list.items.map((item, j) => (
      <li key={j}>{renderInline(item, `${key}-${j}`)}</li>
    ));
    blocks.push(
      list.ordered ? (
        <ol key={key} className="chat-md-list">
          {items}
        </ol>
      ) : (
        <ul key={key} className="chat-md-list">
          {items}
        </ul>
      )
    );
    list = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    const numbered = line.match(/^\d+[.)]\s+(.*)$/);
    const heading = line.match(/^#{1,6}\s+(.*)$/);
    if (bullet || numbered) {
      flushPara();
      const ordered = !!numbered;
      if (!list || list.ordered !== ordered) {
        flushList();
        list = { ordered, items: [] };
      }
      list.items.push((bullet ?? numbered)![1]);
    } else if (heading) {
      flushPara();
      flushList();
      const key = `h-${blocks.length}`;
      blocks.push(
        <p key={key} className="chat-md-p chat-md-heading">
          {renderInline(heading[1], key)}
        </p>
      );
    } else if (line === "") {
      flushPara();
      flushList();
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();

  return <div className="chat-md">{blocks}</div>;
}
