
import { SlideData, SlideType } from './types';

// Based on the OCR text provided
export const SLIDES: SlideData[] = [
  {
    id: 1,
    type: SlideType.TITLE,
    title: "高管激励对企业 ESG\n“漂绿”行为的影响研究",
    subtitle: "Research on the Impact of Executive Incentives on Corporate ESG 'Greenwashing' Behavior",
    content: [
      "汇报人: 魏宇琦，高锦萍",
      "北京邮电大学 经济管理学院",
      "刊源: 《科学学与科学技术管理》 (2025 网络首发)"
    ],
    theme: 'pink',
    characterAction: 'dance'
  },
  {
    id: 2,
    type: SlideType.CONTENT_LIST,
    title: "研究背景：ESG 的“言行不一” 🌿",
    content: [
      "📉 现状: ESG 披露成为主流，但缺乏统一标准，企业存在“选择性披露”动机。",
      "🤥 现象: “漂绿” (Greenwashing) —— 夸大正面环保业绩，隐瞒负面信息。",
      "❓ 疑问: 高管作为决策者，是“言行一致”还是“投机取巧”？",
      "🔑 核心变量: 不同的激励机制（给钱 vs 给权）如何左右高管的诚信抉择？"
    ],
    theme: 'blue',
    characterAction: 'peek'
  },
  {
    id: 3,
    type: SlideType.QUOTE,
    title: "理论基础：为何要漂绿？📚",
    subtitle: "基于 委托代理理论 & 需求层次理论",
    content: [
      "“高管可能为了追求短期薪酬最大化而牺牲长期信誉，或者为了长期股权增值而改善真实治理。”",
      "Agency Conflict: 股东追求长期价值 vs 高管追求短期收益"
    ],
    theme: 'yellow',
    characterAction: 'sleep'
  },
  {
    id: 4,
    type: SlideType.TWO_COLUMN,
    title: "研究假设 H1：薪酬激励 (Salary) 💰",
    content: [
      "🔥 H1a: 抑制漂绿 (风险规避假说)",
      "高薪酬满足了物质需求，高管更看重声誉，倾向于披露真实高质量信息。",
      "❌ (本文未支持)"
    ],
    secondaryContent: [
      "💣 H1b: 促进漂绿 (短视主义假说)",
      "高薪酬与短期业绩挂钩。",
      "ESG 投入大、回报慢，高管倾向于通过“漂绿”美化报表，降低披露成本。",
      "✅ 本文预期结论"
    ],
    theme: 'pink',
    characterAction: 'dance'
  },
  {
    id: 5,
    type: SlideType.TWO_COLUMN,
    title: "研究假设 H2：股权激励 (Equity) 📈",
    content: [
      "🤝 H2a: 抑制漂绿 (利益趋同假说)",
      "股权是“金手铐”，将高管财富与股价长期绑定。",
      "减少短视，关注企业长期声誉，无需漂绿。",
      "✅ 本文预期结论"
    ],
    secondaryContent: [
      "🏰 H2b: 促进漂绿 (堑壕效应假说)",
      "股权过高导致权力膨胀，缺乏监督。",
      "高管利用信息优势进行机会主义披露。",
      "❌ (本文未支持)"
    ],
    theme: 'blue',
    characterAction: 'cheer'
  },
  {
    id: 6,
    type: SlideType.SECTION_HEADER,
    title: "研究设计 Methodology",
    subtitle: "数据来源 • 变量定义 • 模型构建",
    theme: 'yellow',
    characterAction: 'dance'
  },
  {
    id: 7,
    type: SlideType.CONTENT_LIST,
    title: "样本与数据来源 📊",
    content: [
      "📅 时间窗口: 2011 - 2022 年",
      "🏢 研究对象: 沪深 A 股上市公司",
      "🧹 数据筛选: 剔除金融保险类、ST/PT 类、数据缺失样本。",
      "🔢 最终样本: 11,113 个观测值。",
      "💾 数据库: Wind (华证评级), Bloomberg (披露评分), CSMAR (财务数据)."
    ],
    theme: 'blue',
    characterAction: 'peek'
  },
  {
    id: 8,
    type: SlideType.EQUATION,
    title: "被解释变量：企业漂绿 (ESG_bal) 📐",
    subtitle: "“说的” 减去 “做的”",
    content: [
      "ESG_bal = Standardized(Disclosure Score) - Standardized(Performance Score)",
      "Disclosure (P): 彭博 ESG 披露评分 (衡量说了多少)",
      "Performance (D): 华证 ESG 评级 (衡量做了多少)",
      "👉 值越大，说明披露水平虚高于实际表现，漂绿程度越严重。"
    ],
    theme: 'pink',
    characterAction: 'dance'
  },
  {
    id: 9,
    type: SlideType.CHART,
    title: "实证结果：主回归分析 📉",
    subtitle: "不同激励方式对漂绿的影响 (Table 6)",
    chartData: [
      { name: '薪酬激励', value: 0.225, type: 'positive', label: '显著正相关 (t=13.22)' },
      { name: '股权激励', value: -0.461, type: 'negative', label: '显著负相关 (t=-5.10)' },
    ],
    footer: "结论：高管薪酬激励助长漂绿，而股权激励抑制漂绿。",
    theme: 'yellow',
    characterAction: 'cheer'
  },
  {
    id: 10,
    type: SlideType.CONTENT_LIST,
    title: "稳健性检验 Robustness Check 💪",
    content: [
      "🛡️ 内生性处理: 工具变量法 (2SLS) —— 使用行业均值 & 企业年龄。",
      "⏳ 滞后效应: 解释变量滞后一期回归，结果依然显著。",
      "😷 排除疫情干扰: 剔除 2020 年数据，结果稳健。",
      "📉 样本替换: 仅保留漂绿分数 > 0 的样本 (剔除“漂棕”样本)。",
      "👉 所有检验均支持主假设。"
    ],
    theme: 'blue',
    characterAction: 'dance'
  },
  {
    id: 11,
    type: SlideType.CONTENT_LIST,
    title: "机制分析：管理者短视 (Myopia) 👀",
    content: [
      "🧠 中介变量: 基于 MD&A 文本分析的“短期视域”词频占比。",
      "🔗 路径 1: 薪酬激励 ⬆️ ➡ 短视主义 ⬆️ ➡ 漂绿行为 ⬆️",
      "🔗 路径 2: 股权激励 ⬆️ ➡ 短视主义 ⬇️ ➡ 漂绿行为 ⬇️",
      "💡 发现: 管理者短视在双重激励与漂绿之间起到了部分中介作用。"
    ],
    theme: 'pink',
    characterAction: 'peek'
  },
  {
    id: 12,
    type: SlideType.CHART,
    title: "调节效应：股权集中度 ⚖️",
    subtitle: "大股东是大腿还是绊脚石？",
    chartData: [
      { name: '薪酬x集中度', value: 0.395, type: 'positive', label: '加剧薪酬的负面影响' },
      { name: '股权x集中度', value: -0.045, type: 'negative', label: '削弱股权的正面影响' },
    ],
    footer: "股权高度集中时，薪酬诱发的漂绿更严重，股权激励的治理效果变差。",
    theme: 'yellow',
    characterAction: 'sleep'
  },
  {
    id: 13,
    type: SlideType.CONCLUSION,
    title: "研究结论 Conclusions 📝",
    content: [
      "📌 激励效果迥异: 薪酬激励诱发漂绿，股权激励抑制漂绿。",
      "🧠 心理机制: 短视主义是核心中介路径。",
      "⚠️ 治理环境: 股权集中度过高会异化激励效果 (加剧漂绿)。",
      "🌟 创新点: 整合了激励理论，为识别 ESG 虚假披露提供了新视角。"
    ],
    theme: 'blue',
    characterAction: 'cheer'
  },
  {
    id: 14,
    type: SlideType.CONTENT_LIST,
    title: "管理启示 Implications 💡",
    content: [
      "🏢 对企业: 优化薪酬结构，适当增加股权激励比重，建立 ESG 专项考核。",
      "🏛️ 对监管: 重点关注高薪酬、股权高度集中企业的 ESG 披露质量。",
      "📈 对投资者: 警惕“说得好听”的企业，结合高管激励结构进行投资甄别。"
    ],
    theme: 'pink',
    characterAction: 'dance'
  },
  {
    id: 15,
    type: SlideType.TITLE,
    title: "感谢聆听！✨",
    subtitle: "Q & A Session",
    content: ["欢迎批评指正"],
    theme: 'yellow',
    characterAction: 'cheer'
  }
];
