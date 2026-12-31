import { readFile } from "node:fs/promises";
import { join } from "node:path";
import process from "node:process";
import { ImageResponse } from "next/og";

export const alt = "Keynest: a secrets manager for Node.js developers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(
    join(process.cwd(), "public/keynest-logo.png"),
    "base64",
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        background: "#07060b",
        color: "#f3f3f5",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 44 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${logo}`}
          width={88}
          height={88}
          alt=""
        />
        <span style={{ marginLeft: 20 }}>Keynest</span>
      </div>
      <div style={{ marginTop: 50, fontSize: 84 }}>Stop passing</div>
      <div style={{ fontSize: 84, color: "#fdbb1b" }}>.env files around.</div>
      <div style={{ marginTop: 40, fontSize: 32, color: "#9a99a3" }}>
        Encrypted secrets for your Node.js apps
      </div>
    </div>,
    size,
  );
}
