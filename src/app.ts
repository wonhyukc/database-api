import "./config/loadEnv";
import express, { NextFunction, Request, Response } from "express";
import ordersRouter from "./routes/orders";

const app = express();

app.use(express.json());

const endpointSamples = [
  {
    title: "전체 주문 조회",
    description: "모든 주문 레코드를 반환합니다.",
    path: "/api/getOrdersAll",
  },
  {
    title: "주문 번호로 조회",
    description: "특정 주문 번호(order_id)에 대한 주문 정보를 반환합니다.",
    path: "/api/getOrdersByOrderId?order_id=10248",
  },
  {
    title: "주문 일자로 조회",
    description: "YYYY-MM-DD 형식의 주문 일자에 해당하는 주문 목록을 반환합니다.",
    path: "/api/getOrdersByOrderDate?order_date=1996-07-04",
  },
];

app.get("/", (_req, res) => {
  const endpointList = endpointSamples
    .map(
      (sample, index) => `
        <li class="endpoint">
          <h2>${sample.title}</h2>
          <p>${sample.description}</p>
          <p><code>${sample.path}</code></p>
          <div class="actions">
            <a href="${sample.path}" target="_blank" rel="noopener noreferrer">새 탭에서 열기</a>
            <button data-endpoint="${sample.path}" data-target="result-${index}">결과 보기</button>
          </div>
          <pre id="result-${index}" class="result">버튼을 눌러 응답을 확인하세요.</pre>
        </li>
      `
    )
    .join("");

  res.type("html").send(`
    <!DOCTYPE html>
    <html lang="ko">
      <head>
        <meta charset="UTF-8" />
        <title>Northwind Orders API</title>
        <style>
          :root { color-scheme: light dark; font-family: Arial, Helvetica, sans-serif; }
          body { margin: 0; padding: 2rem; background: #f5f5f5; color: #222; }
          h1 { margin-bottom: 1rem; }
          .container { max-width: 960px; margin: 0 auto; background: #fff; padding: 2rem; border-radius: 12px; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08); }
          ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 1.5rem; }
          .endpoint { border: 1px solid #ddd; border-radius: 10px; padding: 1.5rem; background: #fafafa; }
          .endpoint h2 { margin: 0 0 0.6rem; font-size: 1.4rem; }
          .endpoint p { margin: 0.4rem 0; }
          .actions { display: flex; gap: 1rem; margin: 1rem 0; align-items: center; }
          .actions a, .actions button { text-decoration: none; background: #2563eb; color: #fff; padding: 0.5rem 1rem; border-radius: 6px; border: none; cursor: pointer; transition: background 0.2s ease; display: inline-flex; align-items: center; }
          .actions a:hover, .actions button:hover { background: #1d4ed8; }
          .actions button { background: #10b981; }
          .actions button:hover { background: #059669; }
          code { background: rgba(37, 99, 235, 0.1); color: #1d4ed8; padding: 0.2rem 0.4rem; border-radius: 4px; word-break: break-all; }
          .result { background: #111827; color: #f9fafb; padding: 1rem; border-radius: 8px; max-height: 260px; overflow: auto; font-size: 0.9rem; line-height: 1.4; }
          footer { margin-top: 2rem; font-size: 0.9rem; color: #555; text-align: center; }
          @media (max-width: 600px) {
            body { padding: 1rem; }
            .container { padding: 1.25rem; }
            .actions { flex-direction: column; align-items: flex-start; }
            .actions a, .actions button { width: 100%; justify-content: center; }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>Northwind Orders API 샘플</h1>
          <p>아래 버튼을 클릭하면 해당 API를 호출하고 응답 예시를 바로 확인할 수 있습니다.</p>
          <ul>
            ${endpointList}
          </ul>
          <footer>
            <p>환경 설정을 수정하려면 <code>.env</code> 또는 <code>.env.local</code> 파일을 확인하세요.</p>
          </footer>
        </div>
        <script>
          const formatJson = (text) => {
            try {
              const parsed = JSON.parse(text);
              return JSON.stringify(parsed, null, 2);
            } catch (error) {
              return text;
            }
          };

          document.querySelectorAll("button[data-endpoint]").forEach((button) => {
            button.addEventListener("click", async () => {
              const endpoint = button.dataset.endpoint;
              const targetId = button.dataset.target;
              const resultElement = document.getElementById(targetId);
              resultElement.textContent = "요청 중...";

              try {
                const response = await fetch(endpoint);
                const responseText = await response.text();
                const formatted = formatJson(responseText);
                resultElement.textContent = formatted;
              } catch (error) {
                resultElement.textContent = error instanceof Error ? error.message : String(error);
              }
            });
          });
        </script>
      </body>
    </html>
  `);
});

app.use("/api", ordersRouter);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, _req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  if (res.headersSent) {
    next(err);
    return;
  }
  res.status(500).json({ message: "Internal server error" });
});

const port = process.env.PORT ? Number(process.env.PORT) : 3000;

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

export default app;

