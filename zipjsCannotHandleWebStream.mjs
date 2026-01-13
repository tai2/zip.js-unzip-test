import * as zip from "@zip.js/zip.js";
import * as fs from "fs/promises";

const main = async () => {
  const filepath = "a.txt.zip";
  const file = await fs.open(filepath);
  const readableStream = file.readableWebStream();

  const reader = new zip.ZipReader(readableStream);
  const entries = await reader.getEntries();
  console.log(entries);
};

await main();
