// 作品集配置文件：后续新增 Part 1 / Part 3 / Part 4 的图片或视频时，只需编辑此文件，无需改动 index.html
const PORTFOLIO_WORKS = {
  "01": [],
  "02": [
    {
      title: "名创优品 · 私域 IP 矩阵（名气办公室）",
      layout: "miniso-case",
      tag: "私域 IP 矩阵 / 角色群像与世界观",
      background: "随着名创优品私域用户体量日增，私域阵地所承载的传递品牌理念、塑造品牌形象、转化销售等作用越发重要。",
      goal: "全面升级私域 IP 形象及内容：加深品牌与用户的连接，更好地传递品牌理念。",
      insights: [
        { label: "关注自我，喜好至上", desc: "愿意为自己的兴趣和爱好买单，重视体验感与自我满足。" },
        { label: "实用主义“清醒消费”", desc: "奉行性价比王道，消费更加清醒，保证消费能力之内的生活品质。" },
        { label: "热爱新鲜，颜值主义", desc: "喜欢新鲜、有冲击力的东西，对高颜值精致物更加青睐。" },
        { label: "情感共鸣，寻求认同", desc: "热衷商品的情感价值，关注商品的文化精神属性。" }
      ],
      commercialPath: [
        { label: "构建 IP 矩阵", desc: "以鲜明的个性穿越噪音，承载多元功能和多重品牌任务。" },
        { label: "虚拟场景", desc: "突出 IP 的社交感与延展性。" },
        { label: "真实触达", desc: "将粉丝的反馈与互动带到工作里，并反映在名创优品的产品端。" }
      ],
      characters: [
        {
          name: "名老师 -- 老板",
          image: "work/part-2/mingchuangyoupin/mingchuangyoupin-8.png",
          quote: "“好好干啊同学们”",
          traits: [
            "心有宏图大志，要将名气办公室做大做强",
            "有些小糊涂，经常被员工套路",
            "私域社群里的吉祥物",
            "维持老板神秘人设，一般不在私域粉丝群出声"
          ]
        },
        {
          name: "小算盘 -- 精算师",
          image: "work/part-2/mingchuangyoupin/mingchuangyoupin-3.png",
          quote: "“再少点”",
          traits: [
            "精明爱占便宜，日常爱打小算盘",
            "省钱全靠耍赖",
            "干啥啥不行，套路老板第一名"
          ]
        },
        {
          name: "小 A -- 品牌师",
          image: "work/part-2/mingchuangyoupin/mingchuangyoupin-2.png",
          quote: "“学着点”",
          traits: [
            "行走的穿搭美妆教科书",
            "傲娇毒舌，嘴强王者",
            "经常因为自己品味太高而显得格格不入"
          ]
        },
        {
          name: "茶水白 -- 实习生",
          image: "work/part-2/mingchuangyoupin/mingchuangyoupin-1.png",
          quote: "“好的，让我来”",
          traits: [
            "天然呆傻白甜，单纯热情",
            "负责私域里的日常对接沟通工作",
            "由茶水白来发布相关信息",
            "可以唤起粉丝的共鸣同情"
          ]
        },
        {
          name: "造师傅 -- 产品经理",
          image: "work/part-2/mingchuangyoupin/mingchuangyoupin-9.png",
          quote: "“这不很简单嘛”",
          traits: [
            "智商高情商低的天才",
            "脑洞大开的发明家稀奇古怪物品制造者",
            "造了，但好像又什么都没造"
          ]
        }
      ],
      cover: "work/part-2/mingchuangyoupin/mingchuangyoupin-7.png",
      media: [
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-1.png", width: 742, height: 958, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-1-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-1-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-1-742.webp 742w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-2.png", width: 700, height: 1008, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-2-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-2-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-2-700.webp 700w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-3.png", width: 1054, height: 933, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-3-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-3-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-3-960.webp 960w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-4.png", width: 1920, height: 1080, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-4-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-4-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-4-960.webp 960w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-5.png", width: 1920, height: 1080, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-5-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-5-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-5-960.webp 960w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-6.png", width: 1920, height: 1080, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-6-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-6-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-6-960.webp 960w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-7.png", width: 1932, height: 1088, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-7-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-7-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-7-960.webp 960w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-8.png", width: 837, height: 964, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-8-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-8-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-8-837.webp 837w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-9.png", width: 959, height: 931, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-9-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-9-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-9-959.webp 959w" }
      ]
    },
    {
      title: "月光水手 · 中秋月光礼盒",
      tag: "节日礼盒 / 周边视觉",
      background: "那年中秋节前，老板在创意市集看中一位画家的画作并买下使用，交由我延展设计成送给客户与朋友的月光主题礼盒。",
      goal: "围绕盒体结构、光盘与周边视觉展开延展，赋予盒内礼物轻盈的“月光航行”意象，让送礼成为可留存的节日体验。",
      insights: [
        { label: "声响留存", desc: "光盘留住当晚声响，把节日氛围转化为可反复聆听的记忆。" },
        { label: "夜行随性", desc: "织物与周边承载夜行随性，贴合轻盈自在的节日情绪。" },
        { label: "微光与香气", desc: "微光与香气安放节日松弛，营造安静而有温度的陪伴感。" }
      ],
      commercialPath: [
        { label: "画作延展", desc: "基于市集原作插画提炼月光视觉语言，统一礼盒与周边调性。" },
        { label: "体验闭环", desc: "从开盒视觉到声光嗅触多维延展，增强客户与友人的记忆点。" }
      ],
      characters: [],
      cover: "work/part-2/yueguangshuishou/yueguangshuishou-1.png",
      media: [
        { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-1.png", width: 1920, height: 1080, mobileWebp: "work/part-2/yueguangshuishou/yueguangshuishou-1-480.webp", webp: "work/part-2/yueguangshuishou/yueguangshuishou-1-640.webp 640w, work/part-2/yueguangshuishou/yueguangshuishou-1-960.webp 960w" },
        { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-2.png", width: 1920, height: 1080, mobileWebp: "work/part-2/yueguangshuishou/yueguangshuishou-2-480.webp", webp: "work/part-2/yueguangshuishou/yueguangshuishou-2-640.webp 640w, work/part-2/yueguangshuishou/yueguangshuishou-2-960.webp 960w" },
        { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-3.png", width: 1920, height: 1080, mobileWebp: "work/part-2/yueguangshuishou/yueguangshuishou-3-480.webp", webp: "work/part-2/yueguangshuishou/yueguangshuishou-3-640.webp 640w, work/part-2/yueguangshuishou/yueguangshuishou-3-960.webp 960w" },
        { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-4.png", width: 1920, height: 1080, mobileWebp: "work/part-2/yueguangshuishou/yueguangshuishou-4-480.webp", webp: "work/part-2/yueguangshuishou/yueguangshuishou-4-640.webp 640w, work/part-2/yueguangshuishou/yueguangshuishou-4-960.webp 960w" },
        { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-5.png", width: 1920, height: 1080, mobileWebp: "work/part-2/yueguangshuishou/yueguangshuishou-5-480.webp", webp: "work/part-2/yueguangshuishou/yueguangshuishou-5-640.webp 640w, work/part-2/yueguangshuishou/yueguangshuishou-5-960.webp 960w" },
        { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-6.png", width: 1920, height: 1080, mobileWebp: "work/part-2/yueguangshuishou/yueguangshuishou-6-480.webp", webp: "work/part-2/yueguangshuishou/yueguangshuishou-6-640.webp 640w, work/part-2/yueguangshuishou/yueguangshuishou-6-960.webp 960w" },
        { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-7.png", width: 1920, height: 1080, mobileWebp: "work/part-2/yueguangshuishou/yueguangshuishou-7-480.webp", webp: "work/part-2/yueguangshuishou/yueguangshuishou-7-640.webp 640w, work/part-2/yueguangshuishou/yueguangshuishou-7-960.webp 960w" }
      ]
    }
  ],
  "03": [],
  "04": []
};
