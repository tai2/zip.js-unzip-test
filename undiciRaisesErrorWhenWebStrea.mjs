import * as zip from "@zip.js/zip.js";
import * as fs from "fs/promises";

const main = async () => {
  const filepath = "a.txt.zip";
  const file = await fs.open(filepath);
  const readableStream = file.readableWebStream();

  await new Response(readableStream).blob();
};

await main();
