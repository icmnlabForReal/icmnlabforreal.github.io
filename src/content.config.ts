import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 欄位名稱以 En 結尾的是英文版用的，可省略；省略時英文版顯示中文。

// 成員：src/data/members.yaml，以學號為 key（入學學年度由學號判斷，見 site.config.ts 的 cohortOf）
const members = defineCollection({
	loader: file('src/data/members.yaml'),
	schema: ({ image }) =>
		z.object({
			name: z.string(),
			nameEn: z.string().optional(),
			// phd：博士生、master：碩士生、international：在學外籍碩士生、alumni：畢業生
			role: z.enum(['phd', 'master', 'international', 'alumni']),
			// 外籍生；畢業或升博士後仍保留，卡片會顯示「外籍生」標籤
			international: z.boolean().default(false),
			email: z.string().optional(),
			photo: image().optional(), // 沒有照片就顯示預設頭像
			thesis: z.string().optional(),
			thesisEn: z.string().optional(),
			orcid: z.string().optional(),
		}),
});

// 大學部專題：src/data/projects.yaml，每個學年度一筆
const projects = defineCollection({
	loader: file('src/data/projects.yaml'),
	schema: z.object({
		year: z.number().int(),
		// true：該學年度只收錄專題展得獎組別（系網只公布得獎名單），頁面會加註說明
		awardsOnly: z.boolean().default(false),
		source: z.string().url().optional(), // 資料來源網址
		items: z.array(
			z.object({
				title: z.string(),
				titleEn: z.string().optional(),
				students: z.array(z.string()),
				// 專題展獎項；group 是評獎分組（113 學年度起分 A–D 組）
				award: z
					.object({
						rank: z.enum(['第一名', '第二名', '第三名', '優勝', '佳作']),
						group: z.string().optional(),
					})
					.optional(),
			}),
		),
	}),
});

// 媒體集：src/data/gallery.yaml
const gallery = defineCollection({
	loader: file('src/data/gallery.yaml'),
	schema: ({ image }) =>
		z.object({
			image: image(),
			caption: z.string(),
			captionEn: z.string().optional(),
			date: z.coerce.date(),
			// 分區：lab 實驗室設施、activity 活動紀錄（聚餐、出遊等）
			type: z.enum(['lab', 'activity']),
		}),
});

// 最新消息：src/content/news/*.md，一則消息一個檔案
// 內文目前只有中文；英文版會顯示 titleEn / summaryEn，內文則附註「僅提供中文」。
const news = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
	schema: z.object({
		title: z.string(),
		titleEn: z.string().optional(),
		date: z.coerce.date(),
		category: z.string().default('實驗室消息'),
		summary: z.string().optional(),
		summaryEn: z.string().optional(),
	}),
});

export const collections = { members, projects, gallery, news };
