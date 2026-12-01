"""Build the single-file game: python3 src/build.py (run from the repository root).

Sources (see CLAUDE.md "Architecture"):
  src/app.html      HTML shell: <head>, markup of all views, and the markers below
  src/styles.css    all CSS            -> /*STYLES*/
  src/fonts.css     embedded fonts      -> /*FONTS*/
  src/data*.js      card texts / content -> /*DATA*/ /*DATA2*/ /*DATA3*/
  src/board.js      labyrinth geometry  -> /*BOARD*/
  src/js/NN-*.js    game logic, concatenated in file-name order into ONE script -> /*JS*/
The result is one self-contained index.html (works offline, no external requests).
"""
import glob, os, re, shutil, subprocess, sys, tempfile

def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()

js_files = sorted(glob.glob("src/js/*.js"))
if not js_files:
    sys.exit("No src/js/*.js files found – run from the repository root.")
parts = {
    "/*FONTS*/": read("src/fonts.css"),
    "/*STYLES*/": read("src/styles.css"),
    "/*DATA*/": read("src/data.js"),
    "/*DATA2*/": read("src/data2.js"),
    "/*DATA3*/": read("src/data3.js"),
    "/*BOARD*/": read("src/board.js"),
    "/*JS*/": "\n".join(f"/* ---- {os.path.basename(p)} ---- */\n" + read(p) for p in js_files),
}

# Minify logic + styles for the online file (sources stay readable). Uses esbuild if available;
# without it the readable code is used as is (works the same, just bigger).
ESBUILD = shutil.which("esbuild") or next((p for p in ("/opt/npm-tools/node_modules/.bin/esbuild",) if os.path.exists(p)), None)
def minify(code, loader):
    if not ESBUILD:
        return code
    r = subprocess.run([ESBUILD, f"--loader={loader}", "--minify", "--log-level=error"], input=code, capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"esbuild could not minify the {loader} – index.html NOT written:\n{r.stderr}")
    return r.stdout
parts["/*JS*/"] = minify(parts["/*JS*/"], "js")
parts["/*STYLES*/"] = minify(parts["/*STYLES*/"], "css")
html = read("src/app.html")
for marker, content in parts.items():
    if html.count(marker) != 1:
        sys.exit(f"Marker {marker} must appear exactly once in src/app.html – index.html NOT written.")
    html = html.replace(marker, content)

# Self-test: every inline script must parse (needs node; skipped if missing).
if shutil.which("node"):
    for i, js in enumerate(re.findall(r"<script>(.*?)</script>", html, re.S)):
        with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as t:
            t.write(js)
        r = subprocess.run(["node", "--check", t.name], capture_output=True, text=True)
        os.unlink(t.name)
        if r.returncode:
            sys.exit(f"Script {i} has a syntax error – index.html NOT written:\n{r.stderr}")

with open("index.html", "w", encoding="utf-8") as f:
    f.write(html)
print(f"index.html written ({len(html.encode())//1024} KB, {len(js_files)} logic files)")
