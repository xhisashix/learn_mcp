export default function HomePage() {
  const tools = [
    {
      name: "roll_dice",
      emoji: "🎲",
      title: "サイコロを振る",
      description: "指定した面数のサイコロを振ります（2面〜任意、複数個対応）",
    },
    {
      name: "get_current_time",
      emoji: "🕐",
      title: "現在時刻を取得",
      description: "IANA タイムゾーンを指定して現在時刻を取得します",
    },
    {
      name: "transform_text",
      emoji: "🔠",
      title: "テキスト変換",
      description: "大文字/小文字変換、Base64エンコード、文字数カウントなど",
    },
    {
      name: "calculate",
      emoji: "🧮",
      title: "計算機",
      description: "加減乗除・べき乗・平方根・剰余など基本的な数学計算",
    },
    {
      name: "server_info",
      emoji: "📡",
      title: "サーバー情報",
      description: "このMCPサーバーのバージョン・利用可能ツール一覧を表示",
    },
  ];

  const configs = [
    {
      label: "GitHub Copilot (VS Code)",
      filename: ".vscode/mcp.json",
      code: `{
  "servers": {
    "learn-mcp": {
      "url": "https://your-app.vercel.app/api/mcp"
    }
  }
}`,
    },
    {
      label: "Claude Desktop / Cursor",
      filename: "claude_desktop_config.json",
      code: `{
  "mcpServers": {
    "learn-mcp": {
      "url": "https://your-app.vercel.app/api/mcp"
    }
  }
}`,
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-indigo-950 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-24 text-center">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[600px] w-[600px] rounded-full bg-indigo-600/20 blur-3xl" />
        </div>

        <div className="relative z-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300 backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-400" />
            MCP Server — Powered by Vercel
          </div>

          <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-7xl">
            <span className="bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
              Learn MCP
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
            Vercel 上で動作するサンプル{" "}
            <span className="text-indigo-300 font-semibold">
              Model Context Protocol
            </span>{" "}
            サーバーです。
            GitHub Copilot や Antigravity CLI から接続して AI 活用の検証を行えます。
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/api/mcp"
              id="endpoint-link"
              className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/40"
            >
              <span>🔗</span> エンドポイントを確認
            </a>
            <a
              href="https://modelcontextprotocol.io"
              target="_blank"
              rel="noopener noreferrer"
              id="mcp-docs-link"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-6 py-3 font-semibold text-slate-300 backdrop-blur transition-all hover:border-slate-600 hover:text-white"
            >
              <span>📖</span> MCP ドキュメント
            </a>
          </div>
        </div>
      </section>

      {/* Endpoint Info */}
      <section className="mx-auto max-w-4xl px-6 py-4">
        <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-6 backdrop-blur">
          <h2 className="mb-4 text-xl font-bold text-white">🔌 接続エンドポイント</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-1">Streamable HTTP（推奨）</p>
              <code className="text-sm text-slate-300 break-all">https://your-app.vercel.app/api/mcp</code>
            </div>
            <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-1">SSE Transport</p>
              <code className="text-sm text-slate-300 break-all">https://your-app.vercel.app/api/sse</code>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="mx-auto max-w-4xl px-6 py-12">
        <h2 className="mb-8 text-center text-3xl font-bold text-white">
          🛠️ 利用可能なツール
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <div
              key={tool.name}
              id={`tool-${tool.name}`}
              className="group rounded-2xl border border-slate-700/50 bg-slate-800/30 p-6 backdrop-blur transition-all hover:border-indigo-500/50 hover:bg-slate-800/60"
            >
              <div className="mb-3 text-4xl">{tool.emoji}</div>
              <h3 className="mb-1 text-lg font-bold text-white">{tool.title}</h3>
              <code className="mb-3 inline-block rounded-lg bg-slate-900/80 px-2 py-0.5 text-xs text-indigo-300">
                {tool.name}
              </code>
              <p className="text-sm leading-relaxed text-slate-400">
                {tool.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Connection Config */}
      <section className="mx-auto max-w-4xl px-6 pb-12">
        <h2 className="mb-8 text-center text-3xl font-bold text-white">
          ⚙️ 接続設定
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {configs.map((cfg) => (
            <div
              key={cfg.label}
              className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-6 backdrop-blur"
            >
              <p className="mb-1 text-sm font-semibold text-indigo-300">
                {cfg.label}
              </p>
              <p className="mb-3 text-xs text-slate-500">{cfg.filename}</p>
              <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs leading-relaxed text-slate-300">
                <code>{cfg.code}</code>
              </pre>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-5 text-sm text-yellow-300">
          <span className="font-bold">⚠️ Note:</span>{" "}
          <code className="rounded bg-yellow-500/10 px-1 text-yellow-200">
            your-app.vercel.app
          </code>{" "}
          は実際の Vercel デプロイ URL に置き換えてください。ローカル開発時は{" "}
          <code className="rounded bg-yellow-500/10 px-1 text-yellow-200">
            http://localhost:3000
          </code>{" "}
          を使用します。
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        <p>
          Built with{" "}
          <span className="text-indigo-400">Next.js</span> ·{" "}
          <span className="text-indigo-400">@vercel/mcp-adapter</span> ·{" "}
          <span className="text-indigo-400">Model Context Protocol</span>
        </p>
      </footer>
    </main>
  );
}
