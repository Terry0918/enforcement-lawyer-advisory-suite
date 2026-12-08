import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skills = [
  ["enforcement-lawyer-advisor-liu-guixiang", "expert"],
  ["enforcement-lawyer-advisor-tan-qiugui", "expert"],
  ["enforcement-lawyer-advisor-cao-fengguo", "expert"],
  ["enforcement-lawyer-method-civil-enforcement-topics", "method"],
  ["enforcement-lawyer-method-civil-enforcement-100-points", "method"],
  ["enforcement-lawyer-method-enforcement-objection-litigation", "method"],
  ["enforcement-lawyer-advisory-board", "board"],
];

const commonSections = ["## 诚实边界"];
const typeSections = {
  expert: ["## 回答工作流", "## 心智模型", "## 决策启发式", "## 调研来源"],
  method: ["## 核心框架", "## 决策规则", "## 检查清单", "## 边界声明"],
  board: ["## 路由规则", "## 评审会模式", "## 分歧地图", "## 合规边界"],
};

const errors = [];
for (const [folder, type] of skills) {
  const skillPath = path.join(root, folder, "SKILL.md");
  if (!fs.existsSync(skillPath)) {
    errors.push(`${folder}: missing SKILL.md`);
    continue;
  }
  const body = fs.readFileSync(skillPath, "utf8");
  if (!body.startsWith("---\n") || !/^name:\s+\S+/m.test(body) || !/^description:\s*[|>]?/m.test(body)) {
    errors.push(`${folder}: invalid frontmatter`);
  }
  for (const section of [...commonSections, ...typeSections[type]]) {
    if (!body.includes(section)) errors.push(`${folder}: missing ${section}`);
  }
  if (!/调研截止|更新时间|截至/.test(body)) errors.push(`${folder}: missing research timestamp`);
  if (type === "expert") {
    const ref = path.join(root, folder, "references", "research.md");
    if (!fs.existsSync(ref)) errors.push(`${folder}: missing references/research.md`);
  }
  if (type === "method") {
    const ref = path.join(root, folder, "references", "framework.md");
    if (!fs.existsSync(ref)) errors.push(`${folder}: missing references/framework.md`);
  }
}

if (errors.length) {
  console.error(`FAIL ${errors.length} structural errors`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`PASS ${skills.length} skills validated`);
