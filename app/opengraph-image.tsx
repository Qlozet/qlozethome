import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The picture shown when a qlozet.app link is shared (WhatsApp, X,
// Instagram, LinkedIn). One card for the whole site, in the brand brown.
export const alt = "Qlozet: clothes made to your measurements by independent tailors and designers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // The site icon: the white wordmark on a brown tile.
  const logo = await readFile(join(process.cwd(), "app/icon.svg"));
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#381f10",
          color: "#f7f5f4",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={132} height={132} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5 }}>
            Your Style, Your Way
          </div>
          <div style={{ fontSize: 32, lineHeight: 1.35, opacity: 0.82, maxWidth: 960 }}>
            Clothes made to your measurements by independent tailors and designers, or ready to wear from their stores.
          </div>
        </div>
        <div style={{ fontSize: 26, opacity: 0.6 }}>qlozet.app</div>
      </div>
    ),
    size,
  );
}
