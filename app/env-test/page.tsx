import { Suspense } from "react";
import { connection } from "next/server";
import PublicEnv from "./public-env";

// サーバー起動時の環境変数を読む（再起動で反映）
async function RuntimeEnv() {
  await connection(); // これ以降はリクエストごとに実行
  const message = process.env.ENV_MESSAGE ?? "(未設定)";
  console.log("ENV_MESSAGE:", message); // サーバーのログに出る（ブラウザではない）
  return <p>ENV_MESSAGE（起動時に反映）: {message}</p>;
}

export default function Page() {
  return (
    <main>
      <h1>環境変数テスト</h1>
      <Suspense fallback={<p>読み込み中...</p>}>
        <RuntimeEnv />
      </Suspense>
      <PublicEnv />
    </main>
  );
}
