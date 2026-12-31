import { CodeBlock } from "../../../components/ui/CodeBlock";
import { languages } from "./code";

// What any other language has to get right.
const checklist = [
  "Send both requests shown above and read the data field of each reply.",
  "Load the private key as a PKCS#8 PEM. Turn a literal \\n into a line break.",
  "Use RSA-OAEP with SHA-256 for both the hash and MGF1.",
  "Use AES-256-GCM with the 12-byte iv and the 16-byte auth tag.",
  "Decode the result as UTF-8 and set it before the rest of your app starts.",
  "Never log the token, the private key or the decrypted values.",
];

// Every example is in the page; only the chosen language's one is shown.
export function Examples({ selected }: { selected: string }) {
  return (
    <>
      {languages.map(({ name, blocks }) => (
        <div key={name} className="example" hidden={name !== selected}>
          {blocks.map(([title, code]) => (
            <CodeBlock key={title} title={title!} code={code!} />
          ))}
        </div>
      ))}
      <ol className="checklist" hidden={selected !== "Other"}>
        {checklist.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </>
  );
}
