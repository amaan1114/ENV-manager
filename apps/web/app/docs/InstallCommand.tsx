"use client";

import { useState } from "react";
import { CodeBlock } from "../../components/ui/CodeBlock";

const commands = {
  npm: "npm install @ghost1411/keynest dotenv",
  pnpm: "pnpm add @ghost1411/keynest dotenv",
};

const managers = Object.keys(commands) as (keyof typeof commands)[];

export function InstallCommand() {
  const [manager, setManager] = useState<keyof typeof commands>("npm");

  return (
    <>
      <div className="chips" role="group" aria-label="Package manager">
        {managers.map((name) => (
          <button
            key={name}
            type="button"
            className={name === manager ? "chip active" : "chip"}
            aria-pressed={name === manager}
            onClick={() => setManager(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <CodeBlock title="terminal" code={commands[manager]} />
    </>
  );
}
