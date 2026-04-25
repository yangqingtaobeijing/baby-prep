export interface VideoItem {
  id: string
  title: string
  description: string
  platform: 'YouTube' | 'B站'
  videoId: string
  url: string
  thumbnail?: string
  category: string
}

export const videos: VideoItem[] = [
  {
    id: 'v1',
    title: '孕前检查做什么？妇产科医生详解备孕体检清单',
    description: '妇产科医生系统讲解孕前检查项目，包括男女双方检查内容、费用参考和注意事项。',
    platform: 'B站',
    videoId: 'BV1GV411d7fK',
    url: 'https://www.bilibili.com/video/BV1GV411d7fK',
    category: '孕前准备',
  },
  {
    id: 'v2',
    title: '叶酸怎么吃才对？备孕必看的营养补充科普',
    description: '科普叶酸的重要性、正确补充剂量、开始时间和食物来源，解答常见误区。',
    platform: 'B站',
    videoId: 'BV1Wy4y1b7ZK',
    url: 'https://www.bilibili.com/video/BV1Wy4y1b7ZK',
    category: '孕前准备',
  },
  {
    id: 'v3',
    title: 'The Pregnancy Check-up Schedule You Need | What to Expect',
    description: 'Complete prenatal visit schedule from first trimester to delivery, with tips on what to ask your OB.',
    platform: 'YouTube',
    videoId: 'kCMBvHjlBQ8',
    url: 'https://www.youtube.com/watch?v=kCMBvHjlBQ8',
    category: '孕期产检',
  },
  {
    id: 'v4',
    title: '产检攻略全集！从建档到生产，每一次检查都讲清楚',
    description: '孕期全程产检时间表，详解每次检查的目的、注意事项和结果判读。',
    platform: 'B站',
    videoId: 'BV1fY411H7Jf',
    url: 'https://www.bilibili.com/video/BV1fY411H7Jf',
    category: '孕期产检',
  },
  {
    id: 'v5',
    title: 'What to Eat When Pregnant | Pregnancy Nutrition Guide',
    description: 'Nutrition expert explains essential nutrients during pregnancy, foods to eat and avoid for a healthy baby.',
    platform: 'YouTube',
    videoId: 'SJHyHnrsMkU',
    url: 'https://www.youtube.com/watch?v=SJHyHnrsMkU',
    category: '孕期营养',
  },
  {
    id: 'v6',
    title: '孕期怎么吃最健康？营养师详解孕期三阶段饮食攻略',
    description: '注册营养师讲解孕早中晚期的营养重点，提供实用食谱建议和补充剂推荐。',
    platform: 'B站',
    videoId: 'BV1nL4y1D7UQ',
    url: 'https://www.bilibili.com/video/BV1nL4y1D7UQ',
    category: '孕期营养',
  },
  {
    id: 'v7',
    title: 'Postpartum Recovery: What No One Tells You | 4th Trimester',
    description: 'Honest guide to postpartum recovery covering physical healing, breastfeeding challenges, and mental health.',
    platform: 'YouTube',
    videoId: 'I7JX9bHrBk8',
    url: 'https://www.youtube.com/watch?v=I7JX9bHrBk8',
    category: '产后恢复',
  },
  {
    id: 'v8',
    title: '产后修复全攻略！盆底肌+腹直肌分离+身材恢复',
    description: '产后康复治疗师详解盆底肌锻炼、腹直肌分离修复方法，帮助妈妈科学恢复身体。',
    platform: 'B站',
    videoId: 'BV1SL411c7NP',
    url: 'https://www.bilibili.com/video/BV1SL411c7NP',
    category: '产后恢复',
  },
  {
    id: 'v9',
    title: 'Postpartum Depression: Signs, Symptoms & When to Get Help',
    description: 'Clinical psychologist explains the difference between baby blues and PPD, and how to seek support.',
    platform: 'YouTube',
    videoId: 'HOb1ZaJqHHQ',
    url: 'https://www.youtube.com/watch?v=HOb1ZaJqHHQ',
    category: '心理健康',
  },
  {
    id: 'v10',
    title: '排卵期怎么算？医生教你精准备孕的方法',
    description: '妇产科医生讲解排卵期计算方法，包括月经周期法、基础体温法和排卵试纸使用方法。',
    platform: 'B站',
    videoId: 'BV1UV411z7mH',
    url: 'https://www.bilibili.com/video/BV1UV411z7mH',
    category: '备孕工具',
  },
]
