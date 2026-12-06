import { Fragment, type ReactNode } from "react";

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index} className="font-semibold text-white">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

/** Small, safe markdown renderer for CMS-authored blog content. No raw HTML. */
export default function Markdown({ content }: { content: string }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  let ordered = false;

  const flushList = () => {
    if (!list.length) return;
    const items = list.map((item, index) => (
      <li key={index}>{inline(item)}</li>
    ));
    blocks.push(
      ordered ? (
        <ol key={`list-${blocks.length}`}>{items}</ol>
      ) : (
        <ul key={`list-${blocks.length}`}>{items}</ul>
      ),
    );
    list = [];
  };

  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList();
      continue;
    }
    if (trimmed.startsWith("## ")) {
      flushList();
      blocks.push(<h2 key={`h-${blocks.length}`}>{inline(trimmed.slice(3))}</h2>);
    } else if (trimmed.startsWith("### ")) {
      flushList();
      blocks.push(<h2 key={`h-${blocks.length}`} className="!text-xl">{inline(trimmed.slice(4))}</h2>);
    } else if (/^[-*]\s/.test(trimmed)) {
      if (ordered) flushList();
      list.push(trimmed.replace(/^[-*]\s/, ""));
    } else if (/^\d+\.\s/.test(trimmed)) {
      if (list.length && !ordered) flushList();
      ordered = true;
      list.push(trimmed.replace(/^\d+\.\s/, ""));
    } else {
      flushList();
      blocks.push(<p key={`p-${blocks.length}`}>{inline(trimmed)}</p>);
    }
  }
  flushList();

  return <div className="prose-t2g">{blocks}</div>;
}
