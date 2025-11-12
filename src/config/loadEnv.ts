import { config } from "dotenv";
import { existsSync } from "fs";
import { resolve } from "path";

const ENV_FILES = [".env.local", ".env"];
const rootDir = process.cwd();

ENV_FILES.forEach((file) => {
  const path = resolve(rootDir, file);
  if (existsSync(path)) {
    config({ path, override: true });
  }
});

