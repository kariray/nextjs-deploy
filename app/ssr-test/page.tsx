import { Suspense } from "react";
import { connection } from "next/server";

async function ServerTime() {
  await connection(); // これ以降はリクエストごとに実行
  const message = process.env.ENV_MESSAGE ?? "(未設定)";
  console.log("ENV_MESSAGE:", message); // サーバーのログに出る（ブラウザではない）
  return (
    <>
      <p>サーバー時刻: {new Date().toISOString()}</p>
      <p>ENV_MESSAGE: {message}</p>
    </>
  );
}

export default function Page() {
  return (
    <main>
      <h1>SSR テスト</h1>
      <Suspense fallback={<p>読み込み中...</p>}>
        <ServerTime />
      </Suspense>
    </main>
  );
}
