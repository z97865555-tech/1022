const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "../public/images/works");
fs.mkdirSync(dir, { recursive: true });

const items = [
  ["xiaohongshu-thumb", "小红书内容运营", "preview"],
  ["xiaohongshu-cover", "小红书内容运营", "cover image"],
  ["xiaohongshu-1", "内容日历", "work detail"],
  ["xiaohongshu-2", "封面模板", "work detail"],
  ["xiaohongshu-3", "数据复盘", "work detail"],
  ["design-thumb", "设计作品", "preview"],
  ["design-cover", "设计作品", "cover image"],
  ["design-1", "概念草图", "work detail"],
  ["design-2", "空间效果图", "work detail"],
  ["wechat-thumb", "公众号与海报", "preview"],
  ["wechat-cover", "公众号与海报", "cover image"],
  ["wechat-1", "长图文排版", "work detail"],
  ["wechat-2", "活动海报", "work detail"],
  ["internet-plus-thumb", "互联网＋", "preview"],
  ["internet-plus-cover", "互联网＋", "cover image"],
  ["internet-plus-1", "计划书视觉", "work detail"],
  ["internet-plus-2", "路演展示", "work detail"],
  ["research-thumb", "科研实践", "preview"],
  ["research-cover", "科研实践", "cover image"],
  ["research-1", "研究框架", "work detail"],
  ["research-2", "数据图表", "work detail"],
];

function svg(title, sub) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" fill="none">
  <rect width="800" height="600" fill="#F7F6F3"/>
  <rect x="64" y="48" width="672" height="504" stroke="#3D3D3D" stroke-width="1" opacity="0.18"/>
  <path d="M96 160 h320 M96 210 h420 M96 260 h360" stroke="#3D3D3D" stroke-width="0.9" opacity="0.2" stroke-linecap="round"/>
  <path d="M520 140 C580 120, 660 150, 700 220 C720 270, 690 340, 620 360" stroke="#3D3D3D" stroke-width="1.1" opacity="0.28" stroke-linecap="round"/>
  <text x="96" y="420" font-family="Georgia, serif" font-size="30" fill="#2C2C2C" opacity="0.62">${title}</text>
  <text x="96" y="460" font-family="sans-serif" font-size="15" fill="#6B6B6B">${sub}</text>
</svg>`;
}

for (const [name, title, sub] of items) {
  fs.writeFileSync(path.join(dir, `${name}.svg`), svg(title, sub));
}

console.log(`Created ${items.length} SVG files`);
