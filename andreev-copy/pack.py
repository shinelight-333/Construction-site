"""Собрать обе страницы в один HTML для локального просмотра."""
import base64
import json
from pathlib import Path

root = Path(__file__).resolve().parent
dist = root / "dist"
pages = {}
for page, path in (("index", root.parent / "index.html"), ("etap", dist / "etap.html")):
    source = path.read_text("utf8")
    source = source.split("<head>", 1)[1]
    # Normalize the published paths before embedding the pages and resources.
    if page == "index":
        source = source.replace("andreev-copy/dist/", "")
    else:
        source = source.replace('href="../../index.html"', 'href="index.html"')
    source = source.replace("'self' file:", "blob:")
    for dest in ("index", "etap"):
        source = source.replace(dest + ".html", "?page=" + dest)
    pages[page] = source

types = {".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2",
         ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
         ".png": "image/png", ".ico": "image/x-icon"}
resources = {}
for path in sorted([dist / "draft.js", *(dist / "assets").iterdir()]):
    resources[path.relative_to(dist).as_posix()] = [
        types[path.suffix], base64.b64encode(path.read_bytes()).decode("ascii")]

def js(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")

start = """<!doctype html><html lang="ru"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex,nofollow">
<noscript></noscript><script>
(() => {
"""
render = r"""
  const urls = Object.create(null);
  const load = key => {
    if (urls[key]) return urls[key];
    const [mime, encoded] = resources[key];
    // Data URLs keep fonts usable when the document has an opaque file origin.
    if (mime === "font/woff2") return urls[key] = "data:font/woff2;base64," + encoded;
    let bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
    if (mime === 'text/css') {
      bytes = new TextDecoder().decode(bytes).replace(/url\(([\w.-]+\.woff2)\)/g,
        (_, file) => "url(" + load('assets/' + file) + ")");
    }
    return urls[key] = URL.createObjectURL(new Blob([bytes], {type:mime}));
  };
  const key = new URLSearchParams(location.search).get("page") === "etap" ? "etap" : "index";
  const page = pages[key].replace(/assets\/[\w.-]+|draft\.js/g, path =>
    resources[path] ? load(path) : path);
  const photoAttr = matchMedia('(max-width: 639px)').matches ? 'mobile' : 'desktop';
  const photoPattern = new RegExp('data-photo-' + photoAttr + '="([^"]+)"');
  const ready = matchMedia('(min-resolution: 1.5dppx)').matches ? page :
    page.replace(/<img\b[^>]*>/gi, tag => {
      const match = photoPattern.exec(tag);
      return match ? tag.replace(/^<img/i, '<img srcset="' + match[1] + ' 1x"') : tag;
    });
  document.write(ready);
})();
</script><noscript>Для просмотра откройте файл в браузере с включённым JavaScript.</noscript>
"""
(root / "Андреев.html").write_text(start + "const pages=" + js(pages) + ";\nconst resources="
                                   + js(resources) + ";\n" + render, encoding="utf8")
