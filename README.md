> **EN** — A suite of 7 independently installable Skills for Chinese civil and commercial
> enforcement lawyers. It covers lawful asset discovery, control and realisation; revival of
> terminated (终本) enforcement cases; and risk management when representing the debtor.
> Every claim is graded by evidence level, and no citation, page number or expert opinion is
> fabricated. Legal baseline: 2026-07-27.
> This is a working aid for lawyers, not a substitute for independent verification of case
> files, evidence, deadlines and court rules.

---

# 执行律师专家顾问团 Skill 套件

面向中国民商事执行律师的 7 个可独立安装 Skill。调研和法律校准截止 **2026-07-27**。

本套件重点解决三类问题：

1. 合法发现、核验、控制和变现被执行人财产；
2. 终本案件的新线索补证、恢复执行、监督、交叉执行和执转破；
3. 代理被执行人时，通过诚信履行、和解、担保、比例审查和真实程序救济管理风险与时间。

第三类不包括隐匿转移财产、虚构债务或交易、虚假异议、串通案外人、伪造证据、逃避送达或重复无依据申请。

## 套件成员

| 目录 | 类型 | 适用场景 |
|---|---|---|
| `enforcement-lawyer-advisor-liu-guixiang` | 专家视角 | 执行治理、动态终本、恢复执行、交叉执行、执破衔接 |
| `enforcement-lawyer-advisor-tan-qiugui` | 专家视角 | 主体追加变更、程序正当、异议复议、案外人救济 |
| `enforcement-lawyer-advisor-cao-fengguo` | 专家视角 | 股权、债权、共有财产、不动产、金融资产的权利链与变现 |
| `enforcement-lawyer-method-civil-enforcement-topics` | 方法论 | 执行对象、执行权、程序结构与救济的制度审查 |
| `enforcement-lawyer-method-civil-enforcement-100-points` | 方法论 | 财产发现—核验—控制—变现及终本恢复办案清单 |
| `enforcement-lawyer-method-enforcement-objection-litigation` | 方法论 | 执行行为异议、案外人异议、复议、异议之诉路由 |
| `enforcement-lawyer-advisory-board` | 总控 | 自动路由或召开三专家评审会 |

## 推荐用法

默认从总控开始：

- “执行顾问团，帮我分析这个终本案件怎样恢复。”
- “开评审会：关联公司收款能不能作为财产线索？”
- “代理被执行人，怎样合法争取履行时间？”
- “这项执行异议应该走行为异议、案外人异议还是异议之诉？”

总控会先核对案件阶段、代理立场、资产类型、争议类型和紧急程度，再推荐专家和方法论。用户说“都上”或“开评审会”时，输出共识、分歧、各自建议、方法论检验和综合结论。

## 安装

Codex 全局目录由 `CODEX_HOME` 决定；未设置时使用 `~/.codex/skills`。Claude Code 使用 `~/.claude/skills`。

```bash
# 1. 克隆
git clone https://github.com/<你的账号>/enforcement-lawyer-advisory-suite.git

# 2. 把七个 Skill 目录复制进你的 Skill 目录
cp -r enforcement-lawyer-advisory-suite/enforcement-lawyer-* ~/.codex/skills/
```

Windows PowerShell：

```powershell
git clone https://github.com/<你的账号>/enforcement-lawyer-advisory-suite.git
Get-ChildItem .\enforcement-lawyer-advisory-suite -Directory -Filter 'enforcement-lawyer-*' |
    ForEach-Object { Copy-Item -Recurse -Force $_.FullName (Join-Path $env:USERPROFILE '.codex\skills') }
```

安装后重新开启一个 Codex 任务，使新的 Skill 清单完成刷新。

工作区验证：

```powershell
node .\scripts\validate-suite.mjs
node .\scripts\validate-content.mjs
```

## 证据和时效

- 专家视角来自公开讲话、署名文章、著作信息及最高人民法院规范；它们是对公开认知框架的蒸馏，不代表专家本人意见。
- 三本书均未取得可逐页核验的完整原书全文。方法论 Skill 将目录、公开章节或作者材料、书目信息、研究者推演和现行法校准分级标注，不编造页码、引文或作者观点。
- 提交具体案件材料前，应复核最新法律、司法解释、受理法院规则、期限、管辖及证据原件。
- 涉及法律或司法政策更新时，优先使用全国人大、最高人民法院、最高人民检察院等官方来源。

## 更新建议

以下情形应更新本套件：

1. 民事强制执行立法或司法解释发生变化；
2. 最高法调整终本、交叉执行、执行和解、执行担保或执破衔接规则；
3. 取得三本书的合法完整文本，可提升章节可追溯性；
4. 专家出现新的长篇公开材料或重要观点变化。

建议每 6 个月检查一次法律时效；遇到新规立即定向更新相关 Skill 和总控路由。

## 文件说明

- 各专家目录的 `references/research.md`：专家公开材料与蒸馏证据；
- 各方法论目录的 `references/framework.md`：书籍证据分级、框架和现行法校准；
- `references/20260727_legal-currentness.md`：全套共用的现行法基线；
- `scripts/`：结构和内容验证。

本套件用于提高问题识别、研究和材料组织质量，不代替律师对具体案卷、原始证据、期限及受理法院规则的独立核验。
