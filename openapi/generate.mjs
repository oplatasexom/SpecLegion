import { mkdir, writeFile } from "node:fs/promises";
import openapiTS, { astToString } from "openapi-typescript";

const schema = await openapiTS(new URL("./openapi.yaml", import.meta.url));
const output = new URL("../src/shared/api/generated/schema.d.ts", import.meta.url);

await mkdir(new URL(".", output), { recursive: true });
await writeFile(
  output,
  astToString(schema, { formatOptions: { removeComments: true } }),
);
