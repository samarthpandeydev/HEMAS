import type { Block } from "@/lib/site-content";

export function anchor(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="cr-prose">
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2 key={index} id={anchor(block.text)}>
              {block.text}
            </h2>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={index}>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "code") {
          return (
            <pre key={index} className="cr-code">
              <code>{block.text}</code>
            </pre>
          );
        }
        if (block.type === "note") {
          return (
            <p key={index} className="cr-note-block">
              {block.text}
            </p>
          );
        }
        return <p key={index}>{block.text}</p>;
      })}
    </div>
  );
}
