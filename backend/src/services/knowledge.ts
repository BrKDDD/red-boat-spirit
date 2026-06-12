import type { NodeKnowledge } from '../types';

const nodesData: NodeKnowledge[] = [
  {
    id: "shanghai_shikumen",
    title: "上海石库门 / 中共一大会址",
    period: "1921年7月23日",
    summary: "1921年7月23日，中国共产党第一次全国代表大会在上海法租界望志路106号（今兴业路76号）开幕，标志着中国共产党的正式成立。",
    facts: [
      "中共一大于1921年7月23日在上海法租界望志路106号召开",
      "共有13位代表出席，代表全国50多名党员",
      "会议因遭法租界巡捕搜查而被迫中断",
      "会议决定转移到嘉兴南湖继续召开"
    ],
    spirit: ["开天辟地、敢为人先的首创精神"],
    sources: ["中共一大会址纪念馆", "中国共产党历史（第一卷）"],
    suggestedQuestions: [
      "中共一大为什么选在上海召开？",
      "一大会议为什么要转移？",
      "有哪些代表参加了一大？"
    ],
    image: "/images/shanghai-shikumen.jpg"
  },
  {
    id: "nanhu_red_boat",
    title: "嘉兴南湖红船",
    period: "1921年7月",
    summary: "1921年7月底，中共一大会议从上海转移到嘉兴南湖的一艘游船上继续召开，完成了大会全部议程，宣告中国共产党正式成立。",
    facts: [
      "中共一大最后一天会议在嘉兴南湖游船上举行",
      "会议通过了党的纲领和工作决议",
      "选举产生了党的领导机构",
      "这艘游船后来被称为'红船'"
    ],
    spirit: [
      "开天辟地、敢为人先的首创精神",
      "坚定理想、百折不挠的奋斗精神",
      "立党为公、忠诚为民的奉献精神"
    ],
    sources: ["南湖革命纪念馆", "红船精神述评"],
    suggestedQuestions: [
      "为什么选择在南湖游船上开会？",
      "红船精神的核心内涵是什么？",
      "红船在哪里可以看到？"
    ],
    image: "/images/nanhu-red-boat.jpg"
  },
  {
    id: "red_boat_spirit",
    title: "红船精神展陈",
    period: "精神传承",
    summary: "红船精神是中国革命精神之源，集中体现了中国共产党的建党精神，是我们党历史上形成的优良传统和革命精神的高度凝练。",
    facts: [
      "红船精神于2005年由习近平同志首次提出",
      "包含三个核心内涵：首创精神、奋斗精神、奉献精神",
      "是中国革命精神之源",
      "是中国共产党建党精神的集中体现"
    ],
    spirit: [
      "开天辟地、敢为人先的首创精神：勇于创新、敢于突破",
      "坚定理想、百折不挠的奋斗精神：理想坚定、不畏艰难",
      "立党为公、忠诚为民的奉献精神：为民服务、无私奉献"
    ],
    sources: ["《弘扬\"红船精神\" 走在时代前列》", "党的精神谱系研究"],
    suggestedQuestions: [
      "红船精神为什么是中国革命精神之源？",
      "三大精神内涵之间有什么关系？",
      "红船精神对今天有什么启示？"
    ],
    image: "/images/red-boat-spirit.jpg"
  },
  {
    id: "people_and_documents",
    title: "人物与文献",
    period: "历史见证",
    summary: "中共一大的13位代表和相关历史文献，记录了中国共产党诞生的历史时刻，见证了革命先驱的初心使命。",
    facts: [
      "中共一大共有13位代表出席",
      "代表中包括毛泽东、董必武、陈潭秋、何叔衡等",
      "会议通过了《中国共产党第一个纲领》",
      "确立了党的工作方针和组织原则"
    ],
    spirit: [
      "革命先驱的坚定信仰",
      "为共产主义事业奋斗终身的决心"
    ],
    sources: ["中共一大代表名录", "中国共产党第一个纲领"],
    suggestedQuestions: [
      "13位代表都有哪些人？",
      "第一个党纲的主要内容是什么？",
      "这些代表后来的命运如何？"
    ],
    image: "/images/people-documents.jpg"
  },
  {
    id: "contemporary_inheritance",
    title: "当代传承",
    period: "新时代",
    summary: "红船精神在新时代焕发新的生机，激励着新一代中国共产党人和广大青年不忘初心、牢记使命，为实现中华民族伟大复兴而奋斗。",
    facts: [
      "2017年10月31日，习近平总书记带领中央政治局常委瞻仰上海中共一大会址和浙江嘉兴南湖红船",
      "红船精神被纳入中国共产党人的精神谱系",
      "全国各地建设红船精神教育基地",
      "青年一代通过多种形式学习传承红船精神"
    ],
    spirit: [
      "新时代青年的使命担当",
      "将红船精神融入日常学习工作",
      "为中华民族伟大复兴贡献青春力量"
    ],
    sources: ["习近平新时代中国特色社会主义思想", "新时代爱国主义教育实施纲要"],
    suggestedQuestions: [
      "当代青年如何传承红船精神？",
      "红船精神在新时代有什么新内涵？",
      "我们可以从哪些方面践行红船精神？"
    ],
    image: "/images/contemporary.jpg"
  }
];

export function getNodeById(nodeId: string): NodeKnowledge | undefined {
  return nodesData.find(node => node.id === nodeId);
}

export function getAllNodes(): NodeKnowledge[] {
  return nodesData;
}

export function getNodesByIds(nodeIds: string[]): NodeKnowledge[] {
  return nodesData.filter(node => nodeIds.includes(node.id));
}
