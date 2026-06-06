import { createMcpHandler } from "mcp-handler";
import { z } from "zod";

/**
 * Sample MCP Server on Vercel
 *
 * This server exposes a set of demo tools that can be connected to from
 * GitHub Copilot, Antigravity CLI, Claude Desktop, Cursor, and other MCP clients.
 *
 * Endpoint: /api/mcp  (Streamable HTTP transport)
 * Endpoint: /api/sse  (SSE transport)
 */

const handler = createMcpHandler(
  (server) => {
    // ----------------------------------------------------------------
    // Tool 1: サイコロを振る (Roll Dice)
    // ----------------------------------------------------------------
    server.registerTool(
      "roll_dice",
      {
        title: "サイコロを振る",
        description:
          "指定した面数のサイコロを振って結果を返します。例: 6面ダイス、20面ダイスなど。",
        inputSchema: {
          sides: z
            .number()
            .int()
            .min(2)
            .describe("サイコロの面数（2以上の整数）"),
          count: z
            .number()
            .int()
            .min(1)
            .max(10)
            .default(1)
            .describe("振る個数（1〜10）"),
        },
      },
      async ({ sides, count }) => {
        const results: number[] = [];
        for (let i = 0; i < count; i++) {
          results.push(1 + Math.floor(Math.random() * sides));
        }
        const total = results.reduce((a, b) => a + b, 0);
        const resultsStr = results.join(", ");
        return {
          content: [
            {
              type: "text",
              text:
                count === 1
                  ? `🎲 ${sides}面ダイスの結果: **${results[0]}**`
                  : `🎲 ${sides}面ダイス × ${count}個の結果: [${resultsStr}]\n合計: **${total}**`,
            },
          ],
        };
      }
    );

    // ----------------------------------------------------------------
    // Tool 2: 現在時刻を返す (Get Current Time)
    // ----------------------------------------------------------------
    server.registerTool(
      "get_current_time",
      {
        title: "現在時刻を取得",
        description:
          "指定したタイムゾーンの現在時刻を返します。タイムゾーンを省略した場合は UTC を使用します。",
        inputSchema: {
          timezone: z
            .string()
            .default("Asia/Tokyo")
            .describe(
              "IANA タイムゾーン名（例: Asia/Tokyo, America/New_York, Europe/London）"
            ),
          format: z
            .enum(["iso", "locale", "unix"])
            .default("locale")
            .describe(
              "出力フォーマット: 'iso' (ISO 8601), 'locale' (人が読みやすい形式), 'unix' (Unix タイムスタンプ)"
            ),
        },
      },
      async ({ timezone, format }) => {
        const now = new Date();
        let result: string;

        try {
          if (format === "iso") {
            result = now.toLocaleString("sv-SE", {
              timeZone: timezone,
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            });
          } else if (format === "unix") {
            result = Math.floor(now.getTime() / 1000).toString();
          } else {
            result = now.toLocaleString("ja-JP", {
              timeZone: timezone,
              year: "numeric",
              month: "long",
              day: "numeric",
              weekday: "long",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            });
          }
        } catch {
          return {
            content: [
              {
                type: "text",
                text: `❌ タイムゾーン "${timezone}" は無効です。IANA タイムゾーン名を使用してください（例: Asia/Tokyo）`,
              },
            ],
            isError: true,
          };
        }

        return {
          content: [
            {
              type: "text",
              text: `🕐 現在時刻 (${timezone}): **${result}**`,
            },
          ],
        };
      }
    );

    // ----------------------------------------------------------------
    // Tool 3: テキストを変換する (Transform Text)
    // ----------------------------------------------------------------
    server.registerTool(
      "transform_text",
      {
        title: "テキスト変換",
        description:
          "テキストを様々な形式に変換します。大文字/小文字変換、文字数カウント、Base64エンコード/デコードなどに対応。",
        inputSchema: {
          text: z.string().min(1).describe("変換するテキスト"),
          operation: z
            .enum([
              "uppercase",
              "lowercase",
              "count",
              "reverse",
              "base64_encode",
              "base64_decode",
              "word_count",
            ])
            .describe(
              "操作の種類: uppercase(大文字), lowercase(小文字), count(文字数), reverse(逆順), base64_encode, base64_decode, word_count(単語数)"
            ),
        },
      },
      async ({ text, operation }) => {
        let result: string;

        switch (operation) {
          case "uppercase":
            result = `🔠 大文字変換: ${text.toUpperCase()}`;
            break;
          case "lowercase":
            result = `🔡 小文字変換: ${text.toLowerCase()}`;
            break;
          case "count":
            result = `📏 文字数: **${text.length}** 文字`;
            break;
          case "reverse":
            result = `🔄 逆順: ${[...text].reverse().join("")}`;
            break;
          case "base64_encode":
            result = `🔒 Base64エンコード: ${Buffer.from(text, "utf-8").toString("base64")}`;
            break;
          case "base64_decode":
            try {
              result = `🔓 Base64デコード: ${Buffer.from(text, "base64").toString("utf-8")}`;
            } catch {
              result = `❌ 無効なBase64文字列です`;
            }
            break;
          case "word_count": {
            const words = text
              .trim()
              .split(/\s+/)
              .filter((w) => w.length > 0);
            result = `📝 単語数: **${words.length}** 単語 / **${text.length}** 文字`;
            break;
          }
          default:
            result = `❌ 不明な操作: ${operation}`;
        }

        return {
          content: [{ type: "text", text: result }],
        };
      }
    );

    // ----------------------------------------------------------------
    // Tool 4: 計算機 (Calculator)
    // ----------------------------------------------------------------
    server.registerTool(
      "calculate",
      {
        title: "計算機",
        description:
          "基本的な数学的計算を実行します。加算・減算・乗算・除算・べき乗・平方根・剰余に対応しています。",
        inputSchema: {
          a: z.number().describe("1つ目の数値"),
          b: z.number().optional().describe("2つ目の数値（sqrt以外は必須）"),
          operation: z
            .enum(["add", "subtract", "multiply", "divide", "power", "sqrt", "modulo"])
            .describe(
              "演算: add(加算), subtract(減算), multiply(乗算), divide(除算), power(べき乗), sqrt(平方根), modulo(剰余)"
            ),
        },
      },
      async ({ a, b, operation }) => {
        let result: number;
        let expression: string;

        try {
          switch (operation) {
            case "add":
              if (b === undefined) throw new Error("b is required");
              result = a + b;
              expression = `${a} + ${b} = ${result}`;
              break;
            case "subtract":
              if (b === undefined) throw new Error("b is required");
              result = a - b;
              expression = `${a} - ${b} = ${result}`;
              break;
            case "multiply":
              if (b === undefined) throw new Error("b is required");
              result = a * b;
              expression = `${a} × ${b} = ${result}`;
              break;
            case "divide":
              if (b === undefined) throw new Error("b is required");
              if (b === 0) throw new Error("ゼロ除算エラー");
              result = a / b;
              expression = `${a} ÷ ${b} = ${result}`;
              break;
            case "power":
              if (b === undefined) throw new Error("b is required");
              result = Math.pow(a, b);
              expression = `${a} ^ ${b} = ${result}`;
              break;
            case "sqrt":
              if (a < 0) throw new Error("負の数の平方根は実数では計算できません");
              result = Math.sqrt(a);
              expression = `√${a} = ${result}`;
              break;
            case "modulo":
              if (b === undefined) throw new Error("b is required");
              if (b === 0) throw new Error("ゼロ除算エラー");
              result = a % b;
              expression = `${a} mod ${b} = ${result}`;
              break;
            default:
              throw new Error(`不明な操作: ${operation}`);
          }
        } catch (err) {
          return {
            content: [
              {
                type: "text",
                text: `❌ 計算エラー: ${err instanceof Error ? err.message : "不明なエラー"}`,
              },
            ],
            isError: true,
          };
        }

        return {
          content: [
            {
              type: "text",
              text: `🧮 計算結果: **${expression}**`,
            },
          ],
        };
      }
    );

    // ----------------------------------------------------------------
    // Tool 5: サーバー情報を返す (Server Info)
    // ----------------------------------------------------------------
    server.registerTool(
      "server_info",
      {
        title: "サーバー情報",
        description:
          "このMCPサーバーの情報（利用可能なツール一覧、バージョン情報など）を返します。",
        inputSchema: {},
      },
      async () => {
        return {
          content: [
            {
              type: "text",
              text: `# 📡 Learn MCP Server

**バージョン**: 1.0.0  
**ランタイム**: Node.js ${process.version}  
**プラットフォーム**: Vercel (Next.js)  
**プロトコル**: Model Context Protocol (MCP)

## 利用可能なツール

| ツール名 | 説明 |
|---------|------|
| \`roll_dice\` | サイコロを振る（面数・個数指定可能）|
| \`get_current_time\` | 指定タイムゾーンの現在時刻を取得 |
| \`transform_text\` | テキスト変換（大文字/小文字/Base64など）|
| \`calculate\` | 基本的な数学計算 |
| \`server_info\` | このサーバーの情報（現在表示中）|

## 接続方法

\`\`\`json
{
  "mcpServers": {
    "learn-mcp": {
      "url": "https://your-app.vercel.app/api/mcp"
    }
  }
}
\`\`\``,
            },
          ],
        };
      }
    );
  },
  {
    // MCP Server メタデータ
  },
  {
    basePath: "/api",
    maxDuration: 60,
    verboseLogs: process.env.NODE_ENV === "development",
  }
);

export { handler as GET, handler as POST, handler as DELETE };
