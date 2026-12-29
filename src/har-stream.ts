import { createServer } from "node:net";
const sock = process.argv[2] ?? "/tmp/har.sock";
createServer((conn) => {
  conn.setEncoding("utf8");
  conn.on("data", (chunk: string) => {
    for (const line of chunk.split("\n")) {
      if (!line.trim() || line.startsWith("#")) continue;
      const e = JSON.parse(line);
      process.stdout.write(JSON.stringify({ url: e.request?.url, ms: e.time ?? 0 }) + "\n");
    }
  });
}).listen(sock);