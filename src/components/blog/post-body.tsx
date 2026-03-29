import type { ReactNode } from "react";

type PostBodyProps = {
  content: string;
};

type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "hr" }
  | { type: "blockquote"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "code"; lang: string; code: string }
  | { type: "paragraph"; text: string };

function parseBlocks(content: string): Block[] {
  const lines = content.split("\n");
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trimEnd();

    if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        code.push(lines[i]);
        i++;
      }
      i++;
      blocks.push({ type: "code", lang, code: code.join("\n") });
      continue;
    }

    if (line.trim() === "---") {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push({ type: "h2", text: line.slice(3).trim() });
      i++;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push({ type: "h3", text: line.slice(4).trim() });
      i++;
      continue;
    }

    if (line.startsWith("> ")) {
      const parts: string[] = [];
      while (i < lines.length && lines[i].startsWith("> ")) {
        parts.push(lines[i].slice(2));
        i++;
      }
      blocks.push({ type: "blockquote", text: parts.join(" ") });
      continue;
    }

    if (/^[-*] /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*] /.test(lines[i])) {
        const itemParts: string[] = [lines[i].slice(2)];
        i++;
        while (
          i < lines.length &&
          /^\s{2,}/.test(lines[i]) &&
          !/^\s*[-*\d]/.test(lines[i])
        ) {
          itemParts.push(lines[i].trim());
          i++;
        }
        items.push(itemParts.join(" "));
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        const match = lines[i].match(/^\d+\.\s+(.*)/);
        const itemParts: string[] = [match ? match[1] : ""];
        i++;
        while (
          i < lines.length &&
          /^\s{2,}/.test(lines[i]) &&
          !/^\s*\d+\./.test(lines[i])
        ) {
          itemParts.push(lines[i].trim());
          i++;
        }
        items.push(itemParts.join(" "));
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    if (line.trim() === "") {
      i++;
      continue;
    }

    const paragraphLines: string[] = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("#") &&
      !lines[i].startsWith(">") &&
      !/^[-*] /.test(lines[i]) &&
      !/^\d+\.\s/.test(lines[i]) &&
      !lines[i].startsWith("```") &&
      lines[i].trim() !== "---"
    ) {
      paragraphLines.push(lines[i]);
      i++;
    }

    const text = paragraphLines.join(" ").trim();
    if (text) {
      blocks.push({ type: "paragraph", text });
    }
  }

  return blocks;
}

function renderInline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/);

  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }

    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="text-code rounded-md bg-[var(--muted)] px-1 py-0.5"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return part;
  });
}

export default function PostBody({ content }: PostBodyProps) {
  const blocks = parseBlocks(content);

  return (
    <div className="space-y-6 text-[var(--foreground)] sm:space-y-7">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "hr":
            return <hr key={idx} className="border-0 border-t border-[var(--border)]" />;

          case "h2":
            return (
              <h2 key={idx} className="pt-2 text-display-2">
                {renderInline(block.text)}
              </h2>
            );

          case "h3":
            return (
              <h3 key={idx} className="pt-1 text-title-1">
                {renderInline(block.text)}
              </h3>
            );

          case "blockquote":
            return (
              <blockquote
                key={idx}
                className="border-l-2 border-[var(--border)] pl-4 text-body text-[var(--foreground)]"
              >
                {renderInline(block.text)}
              </blockquote>
            );

          case "ul":
            return (
              <ul key={idx} className="list-disc space-y-3 pl-6 text-body">
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ul>
            );

          case "ol":
            return (
              <ol key={idx} className="list-decimal space-y-3 pl-6 text-body">
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ol>
            );

          case "code":
            return (
              <pre
                key={idx}
                className="text-code overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--muted)] p-4"
              >
                <code>{block.code}</code>
              </pre>
            );

          case "paragraph":
            return (
              <p key={idx} className="text-body text-[var(--foreground)]">
                {renderInline(block.text)}
              </p>
            );
        }
      })}
    </div>
  );
}