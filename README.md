# Learn MCP Server

Vercel 上で動作するサンプル **Model Context Protocol (MCP)** サーバーです。  
GitHub Copilot や Antigravity CLI などの AI クライアントから接続して、AI 活用の検証を行えます。

## 技術スタック

- **Next.js 16** (App Router)
- **mcp-handler** (Vercel 公式 MCP アダプター)
- **@modelcontextprotocol/sdk**
- **Vercel** (ホスティング)

## 利用可能なツール

| ツール名 | 説明 |
|---------|------|
| `roll_dice` | 指定した面数のサイコロを振る |
| `get_current_time` | タイムゾーン指定で現在時刻を取得 |
| `transform_text` | テキスト変換（大文字/小文字/Base64など）|
| `calculate` | 基本的な数学計算 |
| `server_info` | サーバー情報・ツール一覧の表示 |

## エンドポイント

| Transport | URL |
|-----------|-----|
| Streamable HTTP (推奨) | `https://your-app.vercel.app/api/mcp` |
| SSE | `https://your-app.vercel.app/api/sse` |

## ローカル開発

```bash
npm install
npm run dev
```

サーバーが起動したら以下で確認:
- UI: http://localhost:3000
- MCP エンドポイント: http://localhost:3000/api/mcp

## Vercel へのデプロイ

```bash
# Vercel CLI をインストール
npm i -g vercel

# デプロイ
vercel
```

## MCP クライアントからの接続

### GitHub Copilot (VS Code)

`.vscode/mcp.json` を作成（このリポジトリにはすでに含まれています）:

```json
{
  "servers": {
    "learn-mcp": {
      "url": "http://localhost:3000/api/mcp"
    }
  }
}
```

### Claude Desktop

`~/Library/Application Support/Claude/claude_desktop_config.json` を編集:

```json
{
  "mcpServers": {
    "learn-mcp": {
      "url": "https://your-app.vercel.app/api/mcp"
    }
  }
}
```

### Cursor

`.cursor/mcp.json` を作成:

```json
{
  "mcpServers": {
    "learn-mcp": {
      "url": "https://your-app.vercel.app/api/mcp"
    }
  }
}
```

## MCP Inspector でのデバッグ

```bash
npx @modelcontextprotocol/inspector http://localhost:3000/api/mcp
```
