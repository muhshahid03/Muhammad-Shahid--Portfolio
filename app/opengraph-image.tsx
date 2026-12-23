import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE_NAME } from "@/lib/site";

export const alt = "Muhammad Shahid Zafar, Data Analyst";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public/img/shahid.jpeg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "70px 80px",
          background: "linear-gradient(135deg, #0a1424 0%, #12294a 60%, #1f4fd8 130%)",
          color: "#eef3fb",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 650 }}>
          <div style={{ fontSize: 30, color: "#8fb0ff", marginBottom: 14 }}>Portfolio</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, display: "flex", flexDirection: "column" }}>
            <span>Muhammad</span>
            <span style={{ color: "#f5c542" }}>Shahid Zafar</span>
          </div>
          <div style={{ fontSize: 38, marginTop: 26 }}>Data Analyst</div>
          <div style={{ fontSize: 28, marginTop: 12, color: "#b9c7e0" }}>Power BI · SQL · Python · Excel</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={SITE_NAME}
          width={380}
          height={380}
          style={{ borderRadius: 190, border: "6px solid #3b6fe0", objectFit: "cover" }}
        />
      </div>
    ),
    size,
  );
}
