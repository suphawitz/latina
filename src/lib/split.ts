"use client";

/**
 * Split text nodes into animated spans, element-aware (nested spans keep
 * their styles — words inside them get wrapped individually).
 */

function wrapWords(textNode: Text, doc: Document): HTMLElement[] {
  const text = textNode.textContent ?? "";
  const frag = doc.createDocumentFragment();
  const spans: HTMLElement[] = [];
  // ASCII whitespace only — \s would also split on \u00A0, which joins words.
  const parts = text.split(/([^\S\u00A0]+)/);
  for (const part of parts) {
    if (!part) continue;
    if (/^[^\S\u00A0]+$/.test(part)) {
      // whitespace stays a plain text node so lines can wrap naturally
      frag.appendChild(doc.createTextNode(part));
    } else {
      const span = doc.createElement("span");
      span.className = "rv-word";
      span.style.whiteSpace = "nowrap";
      span.style.display = "inline-block";
      span.textContent = part;
      frag.appendChild(span);
      spans.push(span);
    }
  }
  textNode.parentNode?.replaceChild(frag, textNode);
  return spans;
}

export function splitWords(el: HTMLElement): HTMLElement[] {
  const doc = el.ownerDocument;
  const spans: HTMLElement[] = [];
  const walker = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  let n = walker.nextNode();
  while (n) {
    if ((n.textContent ?? "").trim()) nodes.push(n as Text);
    n = walker.nextNode();
  }
  for (const node of nodes) spans.push(...wrapWords(node, doc));
  return spans;
}

export function splitChars(el: HTMLElement): HTMLElement[] {
  const doc = el.ownerDocument;
  const chars: HTMLElement[] = [];
  // char-split the words (after word split) so spaces remain wrap points
  const words = el.querySelectorAll(".rv-word");
  const targets = words.length
    ? Array.from(words)
    : [el];
  for (const word of targets) {
    const text = word.textContent ?? "";
    const frag = doc.createDocumentFragment();
    for (const ch of Array.from(text)) {
      const span = doc.createElement("span");
      span.className = "rv-char";
      span.style.display = "inline-block";
      span.textContent = ch;
      frag.appendChild(span);
      chars.push(span);
    }
    word.textContent = "";
    word.appendChild(frag);
  }
  return chars;
}
