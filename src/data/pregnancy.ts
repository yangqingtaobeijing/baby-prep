export interface PregnancyItem {
  id: string
  title: string
  content: string[]
  source: string
  sourceUrl?: string
}

// 产检时间表
export const checkupSchedule: PregnancyItem[] = [
  {
    id: 'first-trimester-checks',
    title: '🌱 孕早期产检（6-13 周）',
    content: [
      '6-8 周：确认宫内孕，听到胎心',
      '11-13⁺⁶ 周：NT 超声（颈部透明层），评估染色体异常风险',
      '10-13 周：绒毛活检（CVS，高风险者）',
      '9-13 周：早期血清学筛查（PAPP-A + HCG）',
      '建档：血常规、血型、传染病全套、宫颈癌筛查',
    ],
    source: 'ACOG / 中国妇幼保健协会',
    sourceUrl: 'https://www.acog.org/',
  },
  {
    id: 'second-trimester-checks',
    title: '🌻 孕中期产检（14-27 周）',
    content: [
      '15-20 周：唐氏筛查（中期血清学四联筛查）',
      '20-24 周：大排畸超声（系统超声，检查胎儿结构）',
      '24-28 周：糖耐量测试 OGTT（筛查妊娠期糖尿病）',
      '每 4 周一次常规产检（血压、体重、宫高腹围、胎心）',
    ],
    source: 'ACOG',
    sourceUrl: 'https://www.acog.org/',
  },
  {
    id: 'third-trimester-checks',
    title: '🌷 孕晚期产检（28-40 周）',
    content: [
      '28-32 周：每 2 周一次产检',
      '28-34 周：胎儿生长评估超声',
      '34-36 周：B 族链球菌（GBS）培养',
      '36-40 周：每周一次产检',
      '37-41 周：胎位确认、骨盆评估、分娩方式讨论',
      '超过 41 周考虑引产',
    ],
    source: 'ACOG',
    sourceUrl: 'https://www.acog.org/',
  },
]

// 各阶段营养饮食
export const nutritionByTrimester: PregnancyItem[] = [
  {
    id: 'first-nutrition',
    title: '🥦 孕早期营养（1-12 周）',
    content: [
      '叶酸：继续每日 400μg，预防神经管缺陷',
      '碳水化合物：少食多餐，缓解孕吐',
      '姜茶、苏打饼干有助于缓解恶心',
      '避免空腹，保持血糖稳定',
      '孕吐严重时优先补充水分，预防脱水',
      '热量增加约 0 kcal/天（早期不需要额外热量）',
    ],
    source: 'What to Expect When You\'re Expecting',
    sourceUrl: 'https://www.whattoexpect.com/',
  },
  {
    id: 'second-nutrition',
    title: '🥗 孕中期营养（13-27 周）',
    content: [
      '额外增加约 340 kcal/天',
      '钙：1000mg/天（牛奶、豆腐、芝麻酱）',
      '铁：27mg/天（红肉、豆类、强化谷物）',
      'DHA：200mg/天（深海鱼、藻油）',
      '蛋白质：每天增加 25g（鸡蛋、豆类、瘦肉）',
      '维生素 D：600 IU/天',
    ],
    source: 'What to Expect When You\'re Expecting',
    sourceUrl: 'https://www.whattoexpect.com/',
  },
  {
    id: 'third-nutrition',
    title: '🍱 孕晚期营养（28-40 周）',
    content: [
      '额外增加约 450 kcal/天',
      '少食多餐（胃部受压，每次少吃）',
      'Omega-3 继续补充，促进胎儿大脑发育',
      '控制盐分摄入，减轻水肿',
      '避免过度增重，关注体重增长曲线',
      '维生素 K：确保凝血功能（深绿叶蔬菜）',
    ],
    source: 'What to Expect When You\'re Expecting',
    sourceUrl: 'https://www.whattoexpect.com/',
  },
]

// 常见症状处理
export const commonSymptoms: PregnancyItem[] = [
  {
    id: 'morning-sickness',
    title: '🤢 孕吐',
    content: [
      '高发于 6-12 周，多数 14 周后缓解',
      '少食多餐，避免空腹',
      '清晨起床前先吃几片苏打饼干',
      '姜糖、姜茶有缓解作用',
      '避免油腻、辛辣、气味强烈的食物',
      '严重呕吐（妊娠剧吐）需就医输液',
    ],
    source: 'Mayo Clinic',
    sourceUrl: 'https://www.mayoclinic.org/',
  },
  {
    id: 'edema',
    title: '🦵 水肿',
    content: [
      '常见于孕中后期，因子宫压迫下腔静脉',
      '抬高双腿（平躺时垫枕头）',
      '避免长时间站立或久坐',
      '减少盐分摄入，多喝水',
      '穿孕期弹力袜',
      '突然严重水肿伴头痛需警惕子痫前期，立即就医',
    ],
    source: 'ACOG',
  },
  {
    id: 'back-pain',
    title: '😣 腰背疼痛',
    content: [
      '因重心前移、韧带松弛所致',
      '睡眠时侧卧，两膝之间夹枕头',
      '避免穿高跟鞋',
      '适当做孕期瑜伽和核心肌群练习',
      '孕期托腹带可提供支撑',
      '严重疼痛需排除坐骨神经痛',
    ],
    source: 'What to Expect When You\'re Expecting',
  },
]

// 运动建议
export const exerciseAdvice: PregnancyItem[] = [
  {
    id: 'safe-exercise',
    title: '🏊 孕期安全运动',
    content: [
      '散步：最安全，可全程坚持',
      '孕期瑜伽：改善柔韧性，缓解腰痛',
      '游泳：减轻关节负担，强烈推荐',
      '低冲击有氧（无跳跃）',
      '凯格尔运动（盆底肌锻炼）：每日 3 组，每组 10 次',
      '目标：每天 30 分钟中等强度运动',
    ],
    source: 'ACOG',
    sourceUrl: 'https://www.acog.org/',
  },
  {
    id: 'avoid-exercise',
    title: '🚫 孕期禁止运动',
    content: [
      '孕 20 周后避免平躺运动（压迫血管）',
      '避免接触性运动（篮球、足球）',
      '避免高强度跳跃（跳绳、高强度间歇）',
      '潜水（气压变化伤害胎儿）',
      '骑马、滑雪等碰撞风险高的运动',
      '出现出血、宫缩、胸痛立即停止运动',
    ],
    source: 'ACOG',
  },
]

// 孕期禁忌
export const pregnancyTaboos: PregnancyItem[] = [
  {
    id: 'food-taboos',
    title: '🍱 饮食禁忌',
    content: [
      '生食：生鱼片、生肉、溏心蛋（李斯特菌/沙门氏菌）',
      '高汞鱼类：鲨鱼、箭鱼、大西洋马鲛（每周限 2 份低汞鱼）',
      '未消毒乳制品：软奶酪（布里、卡门贝尔）',
      '咖啡因：每日不超过 200mg（约 1 杯咖啡）',
      '酒精：整个孕期完全禁止',
      '生芽菜（如豆芽）：细菌污染风险高',
    ],
    source: 'FDA',
    sourceUrl: 'https://www.fda.gov/',
  },
  {
    id: 'medication-taboos',
    title: '💊 用药禁忌',
    content: [
      '布洛芬（孕晚期禁用，影响胎儿肾脏和动脉导管）',
      '四环素类抗生素（影响胎儿骨骼牙齿发育）',
      '维 A 酸类（强致畸）',
      '某些抗抑郁药（需在医生指导下使用）',
      '中草药：很多缺乏安全性研究，慎用',
      '任何药物使用前告知医生孕周',
    ],
    source: 'FDA / ACOG',
  },
]
