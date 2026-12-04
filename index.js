import {
  writeFileSync,
  mkdirSync,
  readFileSync,
  existsSync,
  rmSync
} from "node:fs";
import { load } from 'js-yaml'

try {
 if (existsSync("./dist/")) {
   rmSync("./dist/", { recursive: true, force: true });
 }
  const listData = load(readFileSync("./src/list.yaml", "utf8"));
  mkdirSync("./dist/");

  writeFileSync("./dist/links.json", JSON.stringify(listData));
  console.log(listData);
  console.log('Generate complete.');
} catch (e) {
  console.error(e);
}
