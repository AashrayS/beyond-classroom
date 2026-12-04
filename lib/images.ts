import { existsSync } from "node:fs";
import path from "node:path";

/** True when an image under /public exists. Lets slots fall back to a doodle until the file is added. */
export function hasImage(src: string) {
  return existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}
