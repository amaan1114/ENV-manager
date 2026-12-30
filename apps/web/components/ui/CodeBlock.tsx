import { CopyButton } from "./CopyButton";

// A small highlighter for the JavaScript and shell snippets in the app.
const tokens =
  /(?<comment>(?<![:\w])\/\/.*|^\s*#.*)|(?<string>"[^"\n]*"|'[^'\n]*'|`[^`]*`)|(?<keyword>\b(?:import|from|const|await|async|function|return|if)\b)|(?<call>\b[A-Za-z_]\w*(?=\())/gm;

function highlight(code: string) {
  const parts: React.ReactNode[] = [];
  let end = 0;
  for (const match of code.matchAll(tokens)) {
    const kind = Object.entries(match.groups!).find(([, text]) => text)![0];
    parts.push(
      code.slice(end, match.index),
      <span key={match.index} className={`token-${kind}`}>
        {match[0]}
      </span>,
    );
    end = match.index + match[0].length;
  }
  parts.push(code.slice(end));
  return parts;
}

export function CodeBlock({ title, code }: { title: string; code: string }) {
  return (
    <figure className="code">
      <figcaption>
        <span>{title}</span>
        <CopyButton text={code} />
      </figcaption>
      <pre tabIndex={0}>
        <code>{highlight(code)}</code>
      </pre>
    </figure>
  );
}
