import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b0c09",
          borderRadius: 96,
        }}
      >
        <div
          style={{
            width: 380,
            height: 380,
            border: "8px solid #e4d7b0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#e4d7b0",
            fontSize: 220,
            fontWeight: 700,
            fontFamily: "Georgia, serif",
          }}
        >
          H
        </div>
      </div>
    ),
    { ...size },
  );
}
