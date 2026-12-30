// Reads .env text the way the dotenv package does: comments, "export",
// quoted values and values that span several lines.
const line =
  /^\s*(?:export\s+)?([\w.-]+)\s*=[ \t]*('(?:\\'|[^'])*'|"(?:\\"|[^"])*"|`(?:\\`|[^`])*`|[^#\r\n]*)?\s*(?:#.*)?$/gm;

export function parseEnv(text: string) {
  return [...text.replace(/\r\n?/g, "\n").matchAll(line)].map((match) => {
    let value = (match[2] ?? "").trim();
    const quote = value[0];

    if (value.length > 1 && /['"`]/.test(quote!) && value.endsWith(quote!)) {
      value = value.slice(1, -1);
      // Only double quotes turn \n into a real line break.
      if (quote === '"') {
        value = value.replaceAll("\\n", "\n").replaceAll("\\r", "\r");
      }
    }

    return { key: match[1]!, value };
  });
}
