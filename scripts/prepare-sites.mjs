import {
  mkdir,
  readFile,
  readdir,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";

const distUrl = new URL("../dist/", import.meta.url);
const clientUrl = new URL("../dist/client/", import.meta.url);

await rm(clientUrl, { recursive: true, force: true });
await mkdir(clientUrl, { recursive: true });

for (const entry of await readdir(distUrl, { withFileTypes: true })) {
  if (entry.name === "client" || entry.name === "server") continue;
  await rename(
    new URL(entry.name, distUrl),
    new URL(entry.name, clientUrl),
  );
}

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

const embeddedAssets = {};
const assetDirectory = new URL("_astro/", clientUrl);

async function embed(pathname, fileUrl, contentType) {
  const contents = await readFile(fileUrl);
  embeddedAssets[pathname] = [contentType, contents.toString("base64")];
}

await embed("/index.html", new URL("index.html", clientUrl), contentTypes[".html"]);
await embed(
  "/sitemap-index.xml",
  new URL("sitemap-index.xml", clientUrl),
  contentTypes[".xml"],
);
await embed(
  "/sitemap-0.xml",
  new URL("sitemap-0.xml", clientUrl),
  contentTypes[".xml"],
);

for (const entry of await readdir(assetDirectory)) {
  const extension = Object.keys(contentTypes).find((value) =>
    entry.endsWith(value),
  );
  const isCoreImage = /^(favicon|og|profile)\./.test(entry);
  const isLatinFont = /latin(?:-ext)?-\d+-normal.*\.woff2$/.test(entry);
  if (!extension || (!isCoreImage && !isLatinFont)) continue;
  await embed(
    `/_astro/${entry}`,
    new URL(entry, assetDirectory),
    contentTypes[extension],
  );
}

const worker = `const ASSETS = ${JSON.stringify(embeddedAssets)};

function decode(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const pathname = url.pathname === "/" ? "/index.html" : url.pathname;
    const asset = ASSETS[pathname];

    if (asset) {
      const immutable = pathname.startsWith("/_astro/");
      return new Response(decode(asset[1]), {
        headers: {
          "content-type": asset[0],
          "cache-control": immutable
            ? "public, max-age=31536000, immutable"
            : "public, max-age=300",
        },
      });
    }

    if (!pathname.includes(".")) {
      const index = ASSETS["/index.html"];
      return new Response(decode(index[1]), {
        headers: {
          "content-type": index[0],
          "cache-control": "public, max-age=300",
        },
      });
    }

    return new Response("Not found", { status: 404 });
  },
};
`;

await mkdir(new URL("../dist/server/", import.meta.url), { recursive: true });
await writeFile(
  new URL("../dist/server/index.js", import.meta.url),
  worker,
  "utf8",
);
