import { CodeBlock } from "../../../components/ui/CodeBlock";
import { siteUrl } from "../../../lib/site";
import { slug } from "../languages";

// The file to give an AI assistant for the chosen language.
export function AiSetup({ selected }: { selected: string }) {
  return (
    <CodeBlock
      title={`llms.txt for ${selected === "Other" ? "other languages" : selected}`}
      code={`${siteUrl}/llms/${slug(selected)}.txt`}
    />
  );
}
