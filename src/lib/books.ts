export interface Book {
  title: string;
  title_en: string;
  author: string;
  review: string;
  review_en: string;
  cover?: string;
  year?: number;
}

export interface BookTier {
  label: string;
  label_en: string;
  books: Book[];
}

export const bookTiers: BookTier[] = [
  { label: "神", label_en: "SSS", books: [
    { title: "精英日课", title_en: "Elite Daily Lessons", author: "万维钢", review: "无论第5还是第6季，只能说神", review_en: "Whether season five or six, there is only one word for it: god-tier.", cover: "/covers/elite-daily.jpg?v=2", year: 2025 },
  ] },
  { label: "夯", label_en: "S", books: [
    { title: "长大就是边走边选", title_en: "Growing Up Means Choosing as You Go", author: "李尚龙", review: "开启了我阅读的兴趣", review_en: "The book that sparked my interest in reading.", cover: "/covers/growing-up-choosing.jpg", year: 2024 },
    { title: "把时间当作朋友", title_en: "Treat Time as a Friend", author: "李笑来", review: "改变了我对「学习」这件事的理解", review_en: "It changed how I understand learning.", cover: "/covers/time-as-friend.jpg", year: 2024 },
    { title: "纳瓦尔宝典", title_en: "The Almanack of Naval Ravikant", author: "Eric Jorgenson", review: "财富和幸福的操作系统", review_en: "An operating system for wealth and happiness.", cover: "/covers/naval-almanack.jpg", year: 2024 },
    { title: "认知觉醒", title_en: "Cognitive Awakening", author: "周岭", review: "正如书名，开启认知改变的原动力", review_en: "True to its title, it supplied the initial drive for a shift in how I think.", cover: "/covers/cognitive-awakening.jpg", year: 2025 },
    { title: "认知驱动", title_en: "Cognition in Action", author: "周岭", review: "觉醒之后的下一步，从认知到行动的闭环", review_en: "The next step after awakening: closing the loop from understanding to action.", cover: "/covers/cognitive-drive.jpg", year: 2025 },
    { title: "福格行为模型", title_en: "Tiny Habits", author: "BJ Fogg", review: "从底层破解执行力，B=MAP 拆解一切行动", review_en: "A ground-up explanation of follow-through: B=MAP breaks down every action.", cover: "/covers/tiny-habits.jpg", year: 2025 },
    { title: "Just Keep Buying", title_en: "Just Keep Buying", author: "Nick Maggiulli", review: "丰富了我的理财观，坚定持续买入的信念", review_en: "It broadened my view of personal finance and strengthened my conviction to keep buying.", cover: "/covers/just-keep-buying.jpg", year: 2025 },
    { title: "The Wealth Ladder", title_en: "The Wealth Ladder", author: "Nick Maggiulli", review: "构建完整的财富增长路径，和 JKB 互补", review_en: "It lays out a complete path for growing wealth and complements JKB.", cover: "/covers/wealth-ladder.jpg", year: 2025 },
    { title: "奥尔特曼传", title_en: "A Biography of Sam Altman", author: "赵鑫", review: "了解世界 AI 发展历程的一本好书", review_en: "A good book for understanding how AI has developed around the world.", cover: "/covers/altman-bio.jpg", year: 2025 },
    { title: "专注的真相", title_en: "The Truth About Focus", author: "李笑来", review: "注意力才是你最贵的资产，比时间还贵", review_en: "Attention is your most valuable asset—even more valuable than time.", cover: "/covers/truth-of-focus.jpg", year: 2025 },
    { title: "财富的真相", title_en: "The Truth About Wealth", author: "李笑来", review: "把赚钱这件事拆到你能执行的粒度", review_en: "It breaks earning money down into steps small enough to act on.", cover: "/covers/truth-of-wealth.jpg", year: 2025 },
    { title: "Thinking in Bets", title_en: "Thinking in Bets", author: "Annie Duke", review: "用概率思维做决定，增强面对不确定性的信心", review_en: "It uses probabilistic thinking to improve decisions and builds confidence in the face of uncertainty.", cover: "/covers/thinking-in-bets.jpg", year: 2025 },
    { title: "上行", title_en: "Moving Upward", author: "蔡垒磊", review: "蔡叔出品，有些道理确实能穿过周期", review_en: "A work by Uncle Cai; some of its lessons really do endure through different cycles.", cover: "/covers/upward.jpg?v=2", year: 2025 },
    { title: "Building a Second Brain", title_en: "Building a Second Brain", author: "Tiago Forte", review: "PARA 笔记管理夯爆了", review_en: "The PARA approach to managing notes is outstanding.", cover: "/covers/second-brain.jpg", year: 2025 },
  ] },
  { label: "顶级", label_en: "A", books: [
    { title: "定投改变命运", title_en: "Regular Investing Changes Your Destiny", author: "李笑来", review: "简单到不需要解释，难在你做不做", review_en: "The idea is simple enough to need no explanation; the hard part is whether you will do it.", cover: "/covers/regular-investing.jpg", year: 2024 },
    { title: "穷查理宝典", title_en: "Poor Charlie's Almanack", author: "Peter D. Kaufman", review: "多元思维模型的活教材", review_en: "A living textbook of multidisciplinary mental models.", cover: "/covers/poor-charlies-almanack.jpg", year: 2025 },
    { title: "我在100天内自学英文翻转人生", title_en: "How I Turned My Life Around by Teaching Myself English in 100 Days", author: "张同完", review: "看完后才有了无字幕看《Notting Hill》的勇气", review_en: "It gave me the courage to watch Notting Hill without subtitles.", cover: "/covers/100-days-english.jpg", year: 2025 },
    { title: "深度工作", title_en: "Deep Work", author: "Cal Newport", review: "开拓了我对注意力的认知", review_en: "It expanded how I think about attention.", cover: "/covers/deep-work.jpg", year: 2025 },
    { title: "底层逻辑", title_en: "Underlying Logic", author: "刘润", review: "透过生活中的各种现象，带你看本质逻辑", review_en: "It looks through everyday phenomena to reveal the underlying logic.", cover: "/covers/underlying-logic.jpg", year: 2025 },
    { title: "人性博弈", title_en: "The Games of Human Nature", author: "卫蓝", review: "思维认知的补充，理解人性中的博弈法则", review_en: "A useful addition to my thinking, explaining the strategic dynamics within human nature.", cover: "/covers/human-nature-game.jpg", year: 2025 },
    { title: "内在的探索", title_en: "The Unfolding Now", author: "A.H. Almaas", review: "很哲学很不好理解，但「坑洞理论」值回票价", review_en: "Highly philosophical and difficult to grasp, but the “theory of holes” alone makes it worthwhile.", cover: "/covers/unfolding-now.jpg", year: 2025 },
    { title: "清晰思考", title_en: "Clear Thinking", author: "Shane Parrish", review: "四个默认值框架，实用的决策工具", review_en: "The four defaults framework is a practical tool for making decisions.", cover: "/covers/clear-thinking.jpg", year: 2025 },
    { title: "让时间陪你慢慢变富", title_en: "Let Time Help You Grow Rich Slowly", author: "李笑来", review: "更加坚定定投的信念", review_en: "It strengthened my conviction in regular investing.", cover: "/covers/time-grow-rich.jpg", year: 2025 },
    { title: "复杂世界的明白人", title_en: "Seeing Clearly in a Complex World", author: "九边", review: "认知深化，里面的一些认知基本同步", review_en: "It deepened my understanding; many of its ideas already aligned with my own.", cover: "/covers/complex-world.jpg?v=2", year: 2025 },
  ] },
  { label: "人上人", label_en: "B", books: [
    { title: "认知突围", title_en: "Breaking Through Cognitive Limits", author: "蔡垒磊", review: "和浪前的一些理念互补，拓宽认知边界", review_en: "It complements some ideas from Langqian and broadened the boundaries of my thinking.", cover: "/covers/cognitive-breakthrough.jpg", year: 2025 },
    { title: "年轻人会用的AI写作", title_en: "Practical AI Writing for Young People", author: "李尚龙", review: "一些实用的 AI 使用建议", review_en: "Some practical advice for using AI.", cover: "/covers/ai-writing-youth.jpg", year: 2025 },
    { title: "思考的真相", title_en: "The Truth About Thinking", author: "李笑来", review: "李笑来真相系列收尾，思维层面的补全", review_en: "The conclusion to Li Xiaolai's “Truth” series, completing its treatment of thinking.", cover: "/covers/truth-of-thinking.jpg", year: 2025 },
    { title: "王阳明心学全书", title_en: "A Complete Introduction to Wang Yangming's Philosophy of Mind", author: "罗智", review: "了解阳明心学很好的入门书", review_en: "A very good introduction to Wang Yangming's philosophy of mind.", cover: "/covers/yangming-heart.jpg?v=2", year: 2025 },
    { title: "关于性，我们想的太少", title_en: "How to Think More About Sex", author: "Alain de Botton", review: "科普性的认知，不错", review_en: "An accessible introduction that offers some worthwhile perspectives.", cover: "/covers/think-about-sex.jpg", year: 2025 },
  ] },
  { label: "NPC", label_en: "C", books: [
    { title: "How to Make Your Brain Your Best Friend", title_en: "How to Make Your Brain Your Best Friend", author: "Rachel Barr", review: "慰藉心灵的读物，当时需要这份温暖", review_en: "A comforting read; at the time, I needed that warmth.", cover: "/covers/brain-best-friend.jpg?v=2", year: 2025 },
  ] },
  { label: "拉完了", label_en: "D", books: [] },
];

export const books = bookTiers.flatMap((tier) => tier.books);
export const bookCount = books.length;
