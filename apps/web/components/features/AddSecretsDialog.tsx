"use client";

import { useState } from "react";
import { getPublicKey } from "../../api/environment.service";
import { createSecret, updateSecret } from "../../api/secret.service";
import { plural } from "../../lib/format";
import { parseEnv } from "../../lib/parseEnv";
import { useAction } from "../../lib/useAction";
import { useWorkspace } from "../../lib/workspace";
import { Dialog } from "../ui/Dialog";

type Row = { id: number; key: string; value: string };

let nextId = 0;
const newRow = (key = "", value = ""): Row => ({ id: nextId++, key, value });

const validKey = /^[A-Za-z_][A-Za-z0-9_]*$/;

type Props = { environmentId: string; onClose: () => void };

export function AddSecretsDialog({ environmentId, onClose }: Props) {
  const { secrets, reload } = useWorkspace();
  const [rows, setRows] = useState(() => [newRow()]);
  const [visible, setVisible] = useState(false);
  const { pending, error, run } = useAction();

  const existing = (key: string) =>
    secrets.find((s) => s.environmentId === environmentId && s.key === key);
  const filled = rows.filter((row) => row.key || row.value);
  const repeated = (key: string) =>
    filled.filter((row) => row.key === key).length > 1;

  function problem(row: Row) {
    if (!row.key && !row.value) return "";
    if (!validKey.test(row.key))
      return "Use letters, numbers and underscores, not starting with a number.";
    if (repeated(row.key)) return "This key is in the list twice.";
    if (!row.value) return "Enter a value.";
    return "";
  }
  const invalid = filled.some(problem);

  const change = (id: number, changes: Partial<Row>) =>
    setRows(rows.map((r) => (r.id === id ? { ...r, ...changes } : r)));

  // Puts the keys found in .env text into rows, in place of the empty ones.
  function addFrom(text: string) {
    const found = parseEnv(text);
    if (found.length === 0) return false;
    setRows((current) => [
      ...current.filter((row) => row.key || row.value),
      ...found.map(({ key, value }) => newRow(key, value)),
    ]);
    return true;
  }

  async function save() {
    try {
      const publicKey = await getPublicKey(environmentId);
      for (const row of filled) {
        const secret = existing(row.key);
        if (secret) await updateSecret(secret.id, publicKey, row.value);
        else await createSecret(environmentId, publicKey, row.key, row.value);
        // Saved rows leave the form, so a retry sends only the rest.
        setRows((current) => current.filter((r) => r.id !== row.id));
      }
    } finally {
      await reload();
    }
    onClose();
  }

  return (
    <Dialog title="Add secrets" onClose={onClose}>
      <p className="muted">
        Paste the contents of a <code>.env</code> file into any Key box, or
        import the file.
      </p>
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (!invalid) void run(save);
        }}
      >
        <ul className="rows">
          {rows.map((row, index) => (
            <li key={row.id}>
              <input
                className="mono"
                aria-label={`Key ${index + 1}`}
                placeholder="DATABASE_URL"
                value={row.key}
                onChange={(event) =>
                  change(row.id, { key: event.target.value })
                }
                onPaste={(event) => {
                  const text = event.clipboardData.getData("text");
                  if (text.includes("=") && addFrom(text))
                    event.preventDefault();
                }}
                autoComplete="off"
                spellCheck={false}
                autoFocus={index === 0}
              />
              <textarea
                className={visible ? "mono" : "mono masked"}
                aria-label={`Value ${index + 1}`}
                placeholder="Value"
                value={row.value}
                onChange={(event) =>
                  change(row.id, { value: event.target.value })
                }
                rows={Math.min(row.value.split("\n").length, 4)}
                autoComplete="off"
                spellCheck={false}
              />
              <button
                type="button"
                className="close"
                aria-label={`Remove row ${index + 1}`}
                onClick={() => setRows(rows.filter((r) => r.id !== row.id))}
                disabled={rows.length === 1}
              >
                ×
              </button>
              {problem(row) ? (
                <p className="error">{problem(row)}</p>
              ) : (
                existing(row.key) && (
                  <p className="muted">Replaces the saved value.</p>
                )
              )}
            </li>
          ))}
        </ul>

        <div className="actions">
          <button
            type="button"
            className="button small"
            onClick={() => setRows([...rows, newRow()])}
          >
            Add another
          </button>
          <label className="button small">
            Import .env file
            <input
              type="file"
              className="hidden-file"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (file) addFrom(await file.text());
                event.target.value = "";
              }}
            />
          </label>
        </div>
        <label className="check">
          <input
            type="checkbox"
            checked={visible}
            onChange={(event) => setVisible(event.target.checked)}
          />
          Show values
        </label>
        {error && <p className="error">{error}</p>}
        <footer>
          <button type="button" className="button" onClick={onClose}>
            Cancel
          </button>
          <button
            className="button primary"
            disabled={pending || invalid || filled.length === 0}
          >
            {pending
              ? "Encrypting…"
              : filled.length > 1
                ? `Save ${plural(filled.length, "secret")}`
                : "Save secret"}
          </button>
        </footer>
      </form>
    </Dialog>
  );
}
