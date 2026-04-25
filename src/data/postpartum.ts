export interface PostpartumItem {
  id: string
  title: string
  content: string[]
  source: string
  sourceUrl?: string
}

export const breastfeeding: PostpartumItem[] = [
  {
    id: 'bf-basics',
    title: '🤱 母乳喂养基础',
    content: [
      'WHO 建议：纯母乳喂养至 6 个月，继续母乳至 2 岁或以上',
      '出生后 1 小时内开始哺乳（黄金时间）',
      '初乳：颜色偏黄，量少但富含抗体，非常珍贵',
      '按需喂养：新生儿每 2-3 小时哺乳一次（每日 8-12 次）',
      '哺乳姿势：摇篮式、橄榄球式、侧卧式均可',
      '正确含乳：宝宝应含住大部分乳晕，而非只含乳头',
    ],
    source: 'WHO',
    sourceUrl: 'https://www.who.int/health-topics/breastfeeding',
  },
  {
    id: 'bf-problems',
    title: '😅 母乳常见问题',
    content: [
      '乳头皲裂：检查含乳姿势，涂羊脂膏，空气晾干',
      '乳腺炎：发热+乳房红肿硬结，继续哺乳+热敷+按摩，必要时抗生素',
      '堵奶：热敷后哺乳或吸奶，卷心菜冷敷缓解胀痛',
      '奶量不足：增加哺乳/吸奶频率，充足水分和热量',
      '乳头混淆：尽量延迟引入奶瓶至母乳建立稳定',
    ],
    source: 'WHO / La Leche League',
  },
]

export const newbornCare: PostpartumItem[] = [
  {
    id: 'newborn-basics',
    title: '👶 新生儿护理基础',
    content: [
      '脐带护理：保持干燥，酒精棉棒消毒，7-10 天自然脱落',
      '洗澡：水温 37-38℃，每日或隔日，不超过 5 分钟',
      '睡眠安全：仰卧位，单独睡婴儿床，避免共眠',
      '黄疸：多数生理性黄疸 1-2 周消退，注意尿色和精神状态',
      '哭声：识别饥饿、尿布湿、困倦等不同哭声',
      '体重：生后 3-5 天体重下降属正常（不超过 7-10%）',
    ],
    source: 'AAP（美国儿科学会）',
    sourceUrl: 'https://www.healthychildren.org/',
  },
  {
    id: 'newborn-warning',
    title: '⚠️ 新生儿紧急信号',
    content: [
      '发热超过 38℃（3 个月内新生儿）立即就医',
      '黄疸在出生 24 小时内出现或 2 周未消退',
      '呼吸困难：呼吸频率超过 60 次/分，或见呼吸时肋骨外露',
      '拒绝进食超过 4-6 小时',
      '尿量明显减少（12 小时内少于 1 片湿尿布）',
      '皮肤颜色异常（苍白、灰色、青紫）',
    ],
    source: 'AAP',
  },
]

export const bodyRecovery: PostpartumItem[] = [
  {
    id: 'physical-recovery',
    title: '💪 产后身体恢复',
    content: [
      '子宫复旧：产后 6 周内子宫逐渐恢复至孕前大小',
      '恶露：初期红色，逐渐变淡，4-6 周结束（剖宫产相似）',
      '会阴/切口护理：每日清洁，保持干燥，冰敷缓解肿胀',
      '剖宫产恢复：伤口愈合约 6 周，避免剧烈活动',
      '运动：产后 6 周经医生确认后逐步恢复',
      '产后第一次运动：从凯格尔和腹式呼吸开始',
    ],
    source: 'ACOG',
    sourceUrl: 'https://www.acog.org/',
  },
  {
    id: 'postpartum-nutrition',
    title: '🥗 产后营养',
    content: [
      '哺乳期热量需求增加约 500 kcal/天',
      '继续补充叶酸、铁、钙、维生素 D',
      '多喝水（哺乳需要额外补液）',
      '多吃蛋白质（鸡蛋、豆类、鱼肉）',
      '不建议过快节食减肥（影响乳汁质量）',
    ],
    source: 'What to Expect When You\'re Expecting',
  },
]

export const mentalHealth: PostpartumItem[] = [
  {
    id: 'baby-blues',
    title: '💙 产后情绪与抑郁识别',
    content: [
      '产后情绪低落（Baby Blues）：50-80% 妈妈经历，通常 2 周内自行缓解',
      '产后抑郁（PPD）症状：持续悲伤、无法与宝宝建立连接、睡眠障碍、无价值感',
      'PPD 发生率约 10-15%，爸爸也可能发生',
      '危险信号：有伤害自己或宝宝的想法，立即寻求帮助',
      '治疗方式：心理咨询、药物治疗（部分哺乳安全）、社会支持',
    ],
    source: 'Mayo Clinic',
    sourceUrl: 'https://www.mayoclinic.org/diseases-conditions/postpartum-depression',
  },
  {
    id: 'mental-support',
    title: '🌈 心理健康支持',
    content: [
      '接受帮助：让家人分担家务和育儿',
      '优先睡眠：宝宝睡时妈妈也睡',
      '保持社交：与其他新妈妈连接',
      '对自己温柔：完美妈妈不存在',
      '与伴侣保持沟通，表达需求',
      '如需专业帮助：拨打心理援助热线 400-161-9995',
    ],
    source: 'APA / Mayo Clinic',
  },
]

export const postpartumContraception: PostpartumItem[] = [
  {
    id: 'contraception',
    title: '🛡️ 产后避孕指南',
    content: [
      '产后最早 3 周即可再次排卵（不来月经≠不需要避孕）',
      '纯母乳喂养避孕法（LAM）：月经未复潮+纯母乳+宝宝 6 个月内，有效率 98%',
      '剖宫产后再次怀孕建议间隔至少 18 个月',
      '不建议含雌激素避孕药（影响乳汁，增加血栓风险）',
      '推荐：宫内节育器（产后 6 周放置）、纯孕激素避孕药、避孕套',
      '产后 6 周产检时与医生讨论避孕方案',
    ],
    source: 'WHO / ACOG',
    sourceUrl: 'https://www.who.int/',
  },
]
