export const collectionCategoryIds = [
  "wallpapers",
  "illustrations",
  "photography",
  "music",
  "books",
  "websites",
] as const;

export type CollectionCategoryId = (typeof collectionCategoryIds)[number];

export interface CollectionCategory {
  id: CollectionCategoryId;
  labelZh: string;
  labelEn: string;
  descriptionZh: string;
  descriptionEn: string;
  href?: string;
}

interface CollectionItemBase {
  id: string;
  titleZh: string;
  titleEn: string;
  descriptionZh: string;
  descriptionEn: string;
}

export interface VisualCollectionItem extends CollectionItemBase {
  category: "wallpapers" | "illustrations" | "photography";
  image: string;
  width: number;
  height: number;
  sourceZh: string;
  sourceEn: string;
}

export interface LinkCollectionItem extends CollectionItemBase {
  category: "music" | "websites";
  url: string;
  image?: string;
}

/**
 * 添加收藏：图片类写入 visualCollectionItems，资源放 public/collection/ 并填写
 * 原始尺寸；音乐/网站写入 linkCollectionItems，提供真实 URL，封面可以省略。
 * 未知作者或来源保持「来源未知」，不要猜测。
 * Books 由 src/lib/books.ts 维护；数量会从同一份书单自动计算。
 */

export const collectionCategories: CollectionCategory[] = [
  {
    id: "wallpapers",
    labelZh: "壁纸",
    labelEn: "Wallpapers",
    descriptionZh: "为屏幕保留的画面。",
    descriptionEn: "Images kept for the screen.",
  },
  {
    id: "illustrations",
    labelZh: "插画",
    labelEn: "Illustrations",
    descriptionZh: "值得反复看的绘画与图像。",
    descriptionEn: "Drawn images worth returning to.",
  },
  {
    id: "photography",
    labelZh: "摄影",
    labelEn: "Photography",
    descriptionZh: "被镜头留下的真实片刻。",
    descriptionEn: "Real moments held by a camera.",
  },
  {
    id: "music",
    labelZh: "音乐",
    labelEn: "Music",
    descriptionZh: "想再次播放的声音。",
    descriptionEn: "Sounds worth playing again.",
  },
  {
    id: "books",
    labelZh: "书",
    labelEn: "Books",
    descriptionZh: "读过并留下印象的书。",
    descriptionEn: "Books read and remembered.",
    href: "/books/",
  },
  {
    id: "websites",
    labelZh: "网站",
    labelEn: "Websites",
    descriptionZh: "值得保存的网上角落。",
    descriptionEn: "Corners of the web worth keeping.",
  },
];

export const visualCollectionItems: VisualCollectionItem[] = [
  {
    id: "blue-anime-night",
    category: "wallpapers",
    titleZh: "雨中的蓝",
    titleEn: "Blue in the rain",
    descriptionZh: "蓝色调的动漫画面：蓝发人物靠近布满雨滴的玻璃，向画面外伸出一只手。",
    descriptionEn: "A blue-toned anime scene: a blue-haired figure by rain-covered glass, reaching one hand beyond the frame.",
    image: "/collection/blue-anime-night.jpg",
    width: 3840,
    height: 2160,
    sourceZh: "来源未知",
    sourceEn: "Source unknown",
  },
];

export const linkCollectionItems: LinkCollectionItem[] = [];
export const collectionItems = [...visualCollectionItems, ...linkCollectionItems];

export const collectionCounts: Record<CollectionCategoryId, number> = {
  wallpapers: collectionItems.filter((item) => item.category === "wallpapers").length,
  illustrations: collectionItems.filter((item) => item.category === "illustrations").length,
  photography: collectionItems.filter((item) => item.category === "photography").length,
  music: collectionItems.filter((item) => item.category === "music").length,
  books: bookCount,
  websites: collectionItems.filter((item) => item.category === "websites").length,
};
import { bookCount } from "./books";
