import { generate, write } from "./generate.ts";

const files = generate();
write(files);
console.log(`wrote ${Object.keys(files).length} token files`);
