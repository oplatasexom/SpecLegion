import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "СпецЛегион — спецодежда, спецобувь и средства защиты";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(
    path.join(process.cwd(), "src/shared/assets/icons/ui/logo.svg"),
    "utf8",
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 48,
        background: "#264065",
      }}
    >
      <img
        width={900}
        height={85}
        src={`data:image/svg+xml;base64,${Buffer.from(
          logo.replace(/#264065/gi, "#ffffff"),
        ).toString("base64")}`}
        alt=""
      />

      <div style={{ display: "flex", gap: 20 }}>
        {["#307fdd", "#f2722c", "#ffffff"].map((color) => (
          <div
            key={color}
            style={{ width: 120, height: 8, borderRadius: 4, background: color }}
          />
        ))}
      </div>
    </div>,
    size,
  );
}
