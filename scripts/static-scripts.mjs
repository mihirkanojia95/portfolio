// Static hosts can restrict inline scripts. Preserve script order and load the
// Next bootstrap and each page's hydration data from same-origin files.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const assets = "out/boot";
mkdirSync(assets, { recursive: true });
function external(script, attributes = "") {
  const name = createHash("sha256").update(script).digest("hex").slice(0, 20) + ".js";
  writeFileSync(join(assets, name), script);
  return `<script${attributes} src="/boot/${name}"></script>`;
}

for (const page of readdirSync("out", { recursive: true })) {
  if (!page.endsWith(".html")) continue;
  const file = join("out", page);
  const payload = [];
  let html = readFileSync(file, "utf8").replace(
    /<script([^>]*)>([\s\S]*?)<\/script>/g,
    (tag, attrs, code) => {
      if (!code || /\bsrc=|\btype=/.test(attrs)) return tag;
      if (!attrs && code.includes("self.__next_f")) {
        payload.push(code);
        return "";
      }
      return external(code, attrs);
    }
  );
  if (payload.length) html = html.replace("</body>", external(payload.join(";\n")) + "</body>");
  writeFileSync(file, html);
}
