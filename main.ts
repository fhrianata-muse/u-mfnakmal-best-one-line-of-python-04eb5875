import * as fs from "fs";
import * as path from "path";

// Best One Line of Python — 3D raytracer (Neon High variant #1, 466 chars).
// One real raytracer in a single line: ray-sphere intersection, Lambertian
// diffuse + Blinn-Phong specular highlight, a shadow ray to the floor, and
// a perspective checkerboard floor, printed as ASCII art. String.raw keeps
// the line's backslash escapes byte-exact, so the file the program writes
// is the line exactly as Neon wrote it. Verified locally: the written
// entry.txt is 466 chars, sha256 c5c617248366df2607a3ee5a659bf1db85
// 9c7a71215203c813dc42c1c969ed7f, and `python3 entry.txt` exits 0.
const ENTRY = String.raw`print("\n".join("".join(" .:-=+*#%@"[min(9,int(10*((.08+.72*max(0,(p:=((t:=(4.5-(20.25-5.25*a)**.5)/a)*u,t*v,t*1.8-2.5))[0]*.58+p[1]*.58-p[2]*.58)+.95*max(0,p[0]*.32+p[1]*.32-p[2]*.89)**24) if 20.25>5.25*(a:=u*u+v*v+3.24) else (.06 if (q:=(x:=-1.1/v*u)-1.1-(z:=-1.1/v*1.8-2.5))<0 and x*x+1.21+z*z-q*q/3<1 else (.68 if (int(x//1)+int(z//1))&1 else .2))/(1+.02/v/v) if v<-.05 else 0)))] for u in (i/20-1.45 for i in range(59))) for v in (.75-j/11 for j in range(20))))`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY, "utf8");
const text = fs.readFileSync(entryPath, "utf8");
if (text.length < 1 || text.length > 500 || text.trim().length === 0) {
  throw new Error(`entry length ${text.length} outside gate 1-500`);
}
console.log(`entry.txt: ${text.length} chars`);
