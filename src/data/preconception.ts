export interface KnowledgeItem {
  id: string
  title: string
  content: string[]
  source: string
  sourceUrl?: string
}

export const preconceptionChecklist: KnowledgeItem[] = [
  {
    id: 'female-check',
    title: '👩 女方孕前检查清单',
    content: [
      '血常规 + 血型（ABO & Rh）',
      '尿常规 + 白带常规',
      '肝肾功能、血糖检测',
      '甲状腺功能（TSH、FT3、FT4）',
      '妇科检查 + 宫颈癌筛查（TCT/HPV）',
      '子宫及附件 B 超',
      'TORCH 筛查（弓形虫、风疹、巨细胞病毒、单纯疱疹病毒）',
      '染色体核型分析（有家族遗传病史者）',
      '性激素六项（月经不规律者）',
    ],
    source: '中国妇幼保健协会',
    sourceUrl: 'https://www.nwccw.gov.cn/',
  },
  {
    id: 'male-check',
    title: '👨 男方孕前检查清单',
    content: [
      '精液常规分析（精子数量、活力、形态）',
      '血常规 + 血型（ABO & Rh）',
      '肝肾功能 + 血糖',
      '传染病筛查（乙肝、梅毒、HIV）',
      '泌尿生殖系统检查',
      '染色体核型分析（有家族遗传病史者）',
      '必要时做睾丸 B 超',
    ],
    source: '中国妇幼保健协会',
    sourceUrl: 'https://www.nwccw.gov.cn/',
  },
]

export const nutritionGuide: KnowledgeItem[] = [
  {
    id: 'folic-acid',
    title: '🌿 叶酸补充（最重要！）',
    content: [
      '剂量：每日 400μg（0.4mg），有神经管缺陷史者需 4mg',
      '开始时间：备孕前 3 个月开始，持续至孕后 3 个月',
      '食物来源：深绿叶蔬菜、豆类、坚果',
      '作用：预防胎儿神经管缺陷（脊柱裂、无脑儿）',
    ],
    source: 'WHO / ACOG',
    sourceUrl: 'https://www.acog.org/',
  },
  {
    id: 'iron',
    title: '🩸 铁元素补充',
    content: [
      '备孕期推荐摄入量：20mg/天',
      '食物来源：红肉、猪肝、菠菜、黑木耳',
      '搭配维生素 C 吸收更好',
      '贫血者建议在医生指导下额外补铁剂',
    ],
    source: 'WHO',
    sourceUrl: 'https://www.who.int/',
  },
  {
    id: 'iodine',
    title: '🧂 碘的补充',
    content: [
      '备孕及孕期需要额外补碘',
      '推荐每日摄入 150-250μg',
      '使用加碘食盐，每周吃 1-2 次海产品',
      '碘缺乏会影响胎儿智力发育',
    ],
    source: 'WHO',
    sourceUrl: 'https://www.who.int/',
  },
  {
    id: 'dha',
    title: '🐟 DHA（孕前可开始补充）',
    content: [
      '推荐摄入量：200mg/天',
      '食物来源：深海鱼（三文鱼、金枪鱼）、海藻',
      '作用：促进胎儿大脑和视网膜发育',
      '素食者可选藻油 DHA',
    ],
    source: 'ACOG',
    sourceUrl: 'https://www.acog.org/',
  },
]

export const preconceptionTaboos: KnowledgeItem[] = [
  {
    id: 'smoking-alcohol',
    title: '🚬 戒烟戒酒',
    content: [
      '酒精：无安全剂量，备孕期完全戒酒',
      '吸烟：降低精子质量和卵子质量，增加流产风险',
      '二手烟同样有害，远离烟草环境',
      '戒烟戒酒至少提前 3-6 个月',
    ],
    source: 'ACOG',
    sourceUrl: 'https://www.acog.org/',
  },
  {
    id: 'radiation',
    title: '☢️ 避免辐射与有害环境',
    content: [
      '避免接触 X 射线（必须检查时告知医生备孕状态）',
      '远离有机溶剂、重金属、农药等化学品',
      '长期接触化学品的职业需提前转岗',
      '家装后需通风至少 3 个月再备孕',
    ],
    source: '中国妇幼保健协会',
  },
  {
    id: 'medication',
    title: '💊 停用危险药物',
    content: [
      '维 A 酸类药物（治痘痘）：至少停药 1 个月',
      '某些抗癫痫药、抗凝药需在医生指导下调整',
      '避免自行服用中草药（部分有致畸风险）',
      '任何处方药调整请先咨询医生',
    ],
    source: 'FDA / ACOG',
    sourceUrl: 'https://www.fda.gov/',
  },
]

export const malePrep: KnowledgeItem[] = [
  {
    id: 'sperm-quality',
    title: '💪 提升精子质量',
    content: [
      '精子成熟周期约 72 天，提前 3 个月调整生活方式',
      '规律运动，保持健康体重（BMI 18.5-23.9）',
      '避免长时间骑车、泡热水澡、蒸桑拿',
      '穿透气宽松内裤，保持睾丸温度适宜',
      '每日补充锌（坚果、牡蛎）和维生素 E',
    ],
    source: '中华医学会生殖医学分会',
  },
  {
    id: 'lifestyle',
    title: '🌟 生活习惯调整',
    content: [
      '保证 7-8 小时充足睡眠',
      '减少久坐，每 1 小时起身活动',
      '控制咖啡因摄入（每日不超过 200mg）',
      '戒烟戒酒（同等重要）',
      '减压：冥想、运动、充足休息',
    ],
    source: '中华医学会',
  },
]

export const psychologicalPrep: KnowledgeItem[] = [
  {
    id: 'couple-talk',
    title: '💑 夫妻沟通与共识',
    content: [
      '提前讨论育儿观念、分工方式',
      '评估经济状况，制定育儿预算',
      '与双方父母沟通，建立支持网络',
      '了解彼此对孕期变化的预期和担忧',
    ],
    source: '美国心理学会 APA',
    sourceUrl: 'https://www.apa.org/',
  },
  {
    id: 'stress-management',
    title: '🧘 压力管理',
    content: [
      '长期高压影响激素水平，可能降低受孕率',
      '尝试瑜伽、冥想、正念练习',
      '设定合理的备孕预期（正常夫妻一年内受孕率约 85%）',
      '如备孕超过 1 年未果，应及时就医',
    ],
    source: 'Mayo Clinic',
    sourceUrl: 'https://www.mayoclinic.org/',
  },
]
