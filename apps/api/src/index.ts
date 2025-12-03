import { config } from "@/config";
import { createServer } from "@/server";

function startServer() {
  const server = createServer();
  server.listen(config.PORT, async () => {
    console.log(`🚀 started server on [::]:${config.PORT}, url: http://localhost:${config.PORT}`);
  });
}

startServer();
