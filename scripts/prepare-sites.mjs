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
  ".woff": "font/woff",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".bib": "application/x-bibtex; charset=utf-8",
};

const embeddedAssets = {};

async function embed(pathname, fileUrl, contentType) {
  const contents = await readFile(fileUrl);
  embeddedAssets[pathname] = [contentType, contents.toString("base64")];
}

async function embedDirectory(directory, prefix = "") {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = `${prefix}/${entry.name}`;
    if (entry.isDirectory()) {
      await embedDirectory(new URL(`${entry.name}/`, directory), path);
    } else {
      const extension = Object.keys(contentTypes).find((suffix) => entry.name.endsWith(suffix));
      if (extension) await embed(path, new URL(entry.name, directory), contentTypes[extension]);
    }
  }
}

await embedDirectory(clientUrl);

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
