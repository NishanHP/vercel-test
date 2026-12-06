import { Suspense } from "react";
import { connection } from "next/server";

async function EnvironmentBadge() {
  await connection();
  const environment = process.env.NODE_ENV ?? "development";

  return (
    <span className="rounded bg-blue-100 px-2 py-0.5 font-mono font-semibold text-blue-800">
      {environment}
    </span>
  );
}

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-md rounded-xl border border-gray-200 p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Next.js CI/CD Demo</h1>
        <p className="mt-2 text-sm text-gray-600">
          Active Environment:{" "}
          <Suspense fallback={<span className="font-mono">loading...</span>}>
            <EnvironmentBadge />
          </Suspense>
        </p>
        <a
          href="/health"
          className="mt-4 inline-block text-sm font-medium text-blue-600 underline"
        >
          Inspect /health JSON endpoint
        </a>
      </div>
    </main>
  );
}