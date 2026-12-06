"use client";

// NEXT_PUBLIC_ の値は next build のときに JS へ埋め込まれる（ビルドし直しで反映）
export default function PublicEnv() {
  return (
    <p>
      NEXT_PUBLIC_APP_NAME（ビルド時に反映）:{" "}
      {process.env.NEXT_PUBLIC_APP_NAME ?? "(未設定)"}
    </p>
  );
}
