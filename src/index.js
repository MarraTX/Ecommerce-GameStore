import app from "./app.js";
import { env } from "./config/env.js";
import { connectMongo } from "./db/mongo.js";

async function bootstrap() {
  await connectMongo();
  app.listen(env.PORT, () => {
    console.log(`🚀 API escuchando en http://localhost:${env.PORT}`);
  });
}

bootstrap();
