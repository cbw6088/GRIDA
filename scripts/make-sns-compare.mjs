// 시공 전/후 사진을 SNS용 비교 이미지(2160x2700)로 합성합니다.
//
// 1) 현장 폴더 자동 모드
//    node scripts/make-sns-compare.mjs "public/portfolio/관악구 26-11-27" "관악구"
//    각 하위 폴더(방 이름)의 시공전_* / 시공후_* 사진 첫 장씩을 찾아
//    같은 폴더에 시공전후_<방>_SNS.jpg 로 저장합니다.
//
// 2) 사진 지정 모드 (전/후 각도를 직접 고를 때)
//    node scripts/make-sns-compare.mjs --pair <시공전 사진> <시공후 사진> <출력 파일> "<부제>"
//    예) --pair ".../안방/시공전_안방2.JPG" ".../안방/시공후_안방1.JPG" ".../안방/시공전후_안방_SNS.jpg" "서초구 · 안방 도배"
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const W = 2160;
const H = 2700;
const HEADER = 168;
const FOOTER = 135;
const DIVIDER = 10;
const P1 = Math.floor((H - HEADER - FOOTER - DIVIDER) / 2);
const P2 = H - HEADER - FOOTER - DIVIDER - P1;
const BG = "#121212";
const GOLD = "#d9c7a3";
const FONT = "Apple SD Gothic Neo, AppleSDGothicNeo, sans-serif";

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function chromeSvg(subtitle) {
  const label = (y, text) => `
    <g transform="translate(48, ${y})">
      <rect x="0" y="0" width="202" height="84" rx="14" fill="#1a1a1a" fill-opacity="0.92"/>
      <rect x="0" y="12" width="7" height="60" fill="${GOLD}"/>
      <text x="44" y="56" font-family="${FONT}" font-size="40" font-weight="700" fill="#fff">${text}</text>
    </g>`;
  return Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="${W}" height="${HEADER}" fill="${BG}"/>
  <text x="188" y="80" font-family="${FONT}" font-size="54" font-weight="700" fill="#fff">그리다, 공간</text>
  <text x="188" y="138" font-family="${FONT}" font-size="34" fill="#9a9a9a">${esc(subtitle)}</text>
  <rect x="0" y="${HEADER + P1}" width="${W}" height="${DIVIDER}" fill="${GOLD}"/>
  <rect x="0" y="${H - FOOTER - 4}" width="${W}" height="4" fill="${GOLD}"/>
  <rect x="0" y="${H - FOOTER}" width="${W}" height="${FOOTER}" fill="${BG}"/>
  <text x="${W / 2}" y="${H - FOOTER / 2 + 12}" text-anchor="middle" font-family="${FONT}" font-size="30" fill="#8a8a8a">공간을 그리고, 벽을 완성하다</text>
  ${label(HEADER + P1 - 84 - 48, "시공전")}
  ${label(H - FOOTER - 4 - 84 - 48, "시공후")}
</svg>`);
}

const photo = (file, h) =>
  sharp(file).rotate().resize(W, h, { fit: "cover", position: "centre" }).toBuffer();

let logoBuf;
async function logo() {
  logoBuf ??= await sharp(path.join(root, "public/brand/logo-icon-square.png"))
    .resize(120, 120)
    .toBuffer();
  return logoBuf;
}

async function makeCompare(before, after, out, subtitle) {
  await sharp({ create: { width: W, height: H, channels: 3, background: BG } })
    .composite([
      { input: await photo(before, P1), top: HEADER, left: 0 },
      { input: await photo(after, P2), top: HEADER + P1 + DIVIDER, left: 0 },
      { input: chromeSvg(subtitle), top: 0, left: 0 },
      { input: await logo(), top: 24, left: 48 },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(out);
  console.log(`생성: ${path.relative(root, out)}`);
}

const args = process.argv.slice(2);

if (args[0] === "--pair") {
  const [, before, after, out, subtitle] = args;
  if (!subtitle) {
    console.error('사용법: --pair <시공전> <시공후> <출력> "<부제>"');
    process.exit(1);
  }
  await makeCompare(
    path.resolve(root, before),
    path.resolve(root, after),
    path.resolve(root, out),
    subtitle,
  );
} else {
  const projectDir = path.resolve(root, args[0] ?? "");
  const area = args[1] ?? path.basename(projectDir).split(" ")[0];
  const rooms = fs
    .readdirSync(projectDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name.normalize("NFC"));

  for (const room of rooms) {
    const dir = path.join(projectDir, room);
    const files = fs.readdirSync(dir).sort();
    const find = (prefix) =>
      files.find(
        (f) =>
          f.normalize("NFC").startsWith(prefix) &&
          /\.(jpe?g|png)$/i.test(f) &&
          !f.includes("SNS"),
      );
    const before = find("시공전_");
    const after = find("시공후_");
    if (!before || !after) {
      console.warn(`건너뜀: ${room} (시공전/시공후 사진을 찾지 못함)`);
      continue;
    }
    await makeCompare(
      path.join(dir, before),
      path.join(dir, after),
      path.join(dir, `시공전후_${room}_SNS.jpg`),
      `${area}  ·  ${room} 도배`,
    );
  }
}
