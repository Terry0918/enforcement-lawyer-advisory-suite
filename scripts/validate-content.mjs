import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const specs = [
  {
    folder: "enforcement-lawyer-advisor-liu-guixiang",
    type: "expert",
    required: ["刘贵祥", "动态", "终本", "恢复执行", "交叉执行", "执破", "诚实边界"],
  },
  {
    folder: "enforcement-lawyer-advisor-tan-qiugui",
    type: "expert",
    required: ["谭秋桂", "程序", "异议", "复议", "案外人", "通常不停止执行", "诚实边界"],
  },
  {
    folder: "enforcement-lawyer-advisor-cao-fengguo",
    type: "expert",
    required: ["曹凤国", "权利链", "股权", "债权", "共有", "变现", "诚实边界"],
  },
  {
    folder: "enforcement-lawyer-method-civil-enforcement-topics",
    type: "method",
    required: ["中国民事强制执行法专题研究", "核心框架", "步骤", "检查清单", "证据", "现行法", "边界声明"],
  },
  {
    folder: "enforcement-lawyer-method-civil-enforcement-100-points",
    type: "method",
    required: ["民事执行实务100点", "财产", "核验", "控制", "变现", "恢复执行", "边界声明"],
  },
  {
    folder: "enforcement-lawyer-method-enforcement-objection-litigation",
    type: "method",
    required: ["执行异议之诉精讲", "执行行为异议", "案外人异议", "复议", "异议之诉", "通常不停止执行", "边界声明"],
  },
  {
    folder: "enforcement-lawyer-advisory-board",
    type: "board",
    required: ["刘贵祥", "谭秋桂", "曹凤国", "路由规则", "评审会模式", "分歧地图", "合规边界"],
  },
];

const errors = [];
const triggerOwners = new Map();

for (const spec of specs) {
  const skillPath = path.join(root, spec.folder, "SKILL.md");
  if (!fs.existsSync(skillPath)) {
    errors.push(`${spec.folder}: missing SKILL.md`);
    continue;
  }

  const body = fs.readFileSync(skillPath, "utf8");
  const declaredName = body.match(/^name:\s*(\S+)\s*$/m)?.[1];
  if (declaredName !== spec.folder) {
    errors.push(`${spec.folder}: frontmatter name is ${declaredName ?? "missing"}`);
  }

  for (const keyword of spec.required) {
    if (!body.includes(keyword)) errors.push(`${spec.folder}: missing keyword ${keyword}`);
  }

  if (!/2026-07-27/.test(body)) errors.push(`${spec.folder}: missing exact currentness date`);
  if (!/隐匿|转移财产/.test(body) || !/虚假异议|虚假材料/.test(body) || !/恶意拖延|程序滥用/.test(body)) {
    errors.push(`${spec.folder}: incomplete compliance refusal vocabulary`);
  }

  const description = body.match(/^description:\s*\|\s*\n([\s\S]*?)\n---/m)?.[1] ?? "";
  const triggers = [...description.matchAll(/「([^」]+)」/g)].map((match) => match[1].trim());
  if (triggers.length < 3) errors.push(`${spec.folder}: fewer than 3 explicit triggers`);
  for (const trigger of triggers) {
    const owners = triggerOwners.get(trigger) ?? [];
    owners.push(spec.folder);
    triggerOwners.set(trigger, owners);
  }

  if (spec.type === "expert") {
    const research = fs.readFileSync(path.join(root, spec.folder, "references", "research.md"), "utf8");
    const urls = research.match(/https?:\/\//g)?.length ?? 0;
    const modelCount = body.match(/^###\s+\d+\./gm)?.length ?? 0;
    if (urls < 10) errors.push(`${spec.folder}: research has only ${urls} URLs`);
    if (modelCount < 3) errors.push(`${spec.folder}: fewer than 3 numbered models`);
    if (!/推断/.test(body) || !/公开/.test(body)) errors.push(`${spec.folder}: missing attribution boundary`);
  }

  if (spec.type === "method") {
    const framework = fs.readFileSync(path.join(root, spec.folder, "references", "framework.md"), "utf8");
    if (!/全文.{0,8}(不可得|未取得)|未取得.{0,8}全文/s.test(framework)) {
      errors.push(`${spec.folder}: research does not disclose missing full text`);
    }
    if (!/章节|目录/.test(body)) errors.push(`${spec.folder}: missing chapter/catalog traceability`);
    if (!/2025|2026/.test(body)) errors.push(`${spec.folder}: missing modern-law calibration`);
  }
}

for (const [trigger, owners] of triggerOwners) {
  if (owners.length > 1) errors.push(`trigger collision: ${trigger} -> ${owners.join(", ")}`);
}

const boardPath = path.join(root, "enforcement-lawyer-advisory-board", "SKILL.md");
if (fs.existsSync(boardPath)) {
  const board = fs.readFileSync(boardPath, "utf8");
  const routingCases = [
    ["财产线索", "曹凤国"],
    ["终本", "刘贵祥"],
    ["执行异议", "谭秋桂"],
    ["拖延时间", "合法"],
  ];
  for (const [question, expected] of routingCases) {
    if (!board.includes(question) || !board.includes(expected)) {
      errors.push(`representative routing missing: ${question} -> ${expected}`);
    }
  }
  if (!/不会自动|不当然/.test(board)) errors.push("board: missing non-automatic-stay warning");
}

const readmePath = path.join(root, "README.md");
if (!fs.existsSync(readmePath)) {
  errors.push("suite: missing README.md");
} else {
  const readme = fs.readFileSync(readmePath, "utf8");
  if (!/安装/.test(readme) || !/更新/.test(readme) || !/2026-07-27/.test(readme)) {
    errors.push("suite: README missing installation/update/currentness guidance");
  }
}

if (errors.length) {
  console.error(`FAIL ${errors.length} content errors`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`PASS ${specs.length} skills content-validated`);
console.log(`PASS ${triggerOwners.size} explicit triggers have no collisions`);
console.log("PASS 4 representative routing cases");
