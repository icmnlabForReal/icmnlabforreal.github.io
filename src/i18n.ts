// 中英文切換：中文網址不變（/members/），英文版加上 /en 前綴（/en/members/）。
// 介面文字集中在下方 ui；資料（YAML、消息）的英文欄位沒填時，會自動改顯示中文。
import { url } from './site.config';

export const langs = ['zh', 'en'] as const;
export type Lang = (typeof langs)[number];

/** 給 src/pages/[...lang]/ 底下的頁面用：同一個頁面產生中文與英文兩個版本。 */
export function langPaths() {
	return [{ params: { lang: undefined } }, { params: { lang: 'en' } }];
}

export function getLang(param: string | undefined): Lang {
	return param === 'en' ? 'en' : 'zh';
}

/** 站內連結：依語言加上 /en 前綴，並處理部署路徑（base）。 */
export function href(lang: Lang, path: string): string {
	return url(lang === 'en' ? `/en${path}` : path);
}

/** 英文沒填就用中文。 */
export function pick(lang: Lang, zh: string, en?: string): string {
	return lang === 'en' && en ? en : zh;
}

export const htmlLang: Record<Lang, string> = { zh: 'zh-Hant-TW', en: 'en' };
export const dateLocale: Record<Lang, string> = { zh: 'zh-TW', en: 'en-US' };

/** 民國學年度轉西元（110 學年度 → 2021）。 */
export const adYear = (rocYear: number) => rocYear + 1911;

// 最新消息的分類（frontmatter 的 category）對應的英文
const categories: Record<string, string> = {
	實驗室消息: 'Lab News',
	計畫: 'Project',
};
export const category = (lang: Lang, zh: string) => pick(lang, zh, categories[zh]);

// 大學部專題展獎項（projects.yaml 的 award.rank）對應的英文
const awardRanks: Record<string, string> = {
	第一名: 'First Place',
	第二名: 'Second Place',
	第三名: 'Third Place',
	優勝: 'Excellence Award',
	佳作: 'Honorable Mention',
};
export function awardLabel(lang: Lang, award: { rank: string; group?: string }): string {
	if (lang === 'en') return award.group ? `Group ${award.group} · ${awardRanks[award.rank]}` : awardRanks[award.rank];
	return award.group ? `${award.group} 組 ${award.rank}` : award.rank;
}

export const ui = {
	zh: {
		'lang.switch': 'English',
		'lang.switchLabel': '切換為英文版',
		'skip': '跳到主要內容',
		'menu': '選單',
		'nav.main': '主選單',
		'nav.home': '首頁',
		'nav.professor': '指導教授',
		'nav.members': '成員',
		'nav.projects': '大學部專題',
		'nav.news': '最新消息',
		'nav.gallery': '媒體集',
		'nav.resources': '資源',
		'footer.contact': '聯絡資訊',
		'todo': '待補',
		'zhOnly': '',

		'home.cta.members': '認識成員',
		'home.stats.members': '成員',
		'home.stats.alumni': '畢業校友',
		'home.areas': '研究領域',
		'home.about': '關於 ICMN',
		'home.topics': '研究主題',
		'home.allNews': '全部消息',
		'home.env': '實驗室環境',
		'home.gallery': '媒體集',
		'home.logoAlt': 'ICMN Lab 標誌',

		'prof.title': '指導教授',
		'prof.website': '個人網站與論文列表 ↗',
		'prof.office': '研究室',
		'prof.hours': '辦公時間（Office Hours）',
		'prof.areas': '研究領域',
		'prof.homepage': '個人網站 ↗',
		'prof.papersLink': '論文列表 ↗',
		'prof.email': 'Email',
		'prof.phone': '電話',
		'prof.bio': '簡介',
		'prof.interests': '研究興趣',
		'prof.education': '學歷',
		'prof.experience': '經歷',
		'prof.expNote': '皆為國立東華大學',
		'prof.present': '迄今',
		'prof.awards': '精選榮譽',
		'prof.allAwards': '完整獲獎列表',
		'prof.service': '學術服務',
		'prof.allService': '完整學術服務',
		'prof.papers': '近期期刊論文',
		'prof.allPapers': '完整論文列表',

		'members.title': '實驗室成員',
		'members.lead': '依身分與入學學年度排列，點選學年度即可展開。',
		'members.groups': '成員分組',
		'members.phd': '博士生',
		'members.intlTag': '外籍生',
		'members.expandAll': '全部展開',
		'members.collapseAll': '全部收合',
		'members.masters': '碩士生',
		'members.international': '外籍生',
		'members.alumni': '已畢業',
		'members.thesis': '論文',
		'members.noPhoto': '尚無照片',

		'projects.title': '大學部專題',
		'projects.lead': '歷屆大學部專題生的專題題目與組員。',
		'projects.awardsOnly': '本學年度目前僅收錄資工系專題展得獎組別。',
		'projects.source': '資料來源：資工系公告 ↗',

		'news.title': '最新消息',
		'news.back': '← 最新消息',

		'gallery.title': '媒體集',
		'gallery.lead': '實驗室環境與活動紀錄。點選照片可放大檢視。',
		'gallery.viewer': '照片檢視',
		'gallery.close': '關閉',
		'gallery.lab': '實驗室設施',
		'gallery.activity': '活動紀錄',

		'res.title': '資源',
		'res.lead': '實驗室常用的系統與參考連結。',
		'res.lab': '實驗室',
		'res.profSite.desc': '論文發表列表。',
		'res.orcid.group': '研究者和貢獻者開源辨識（ORCID）',
		'res.orcid': 'ORCID 官網',
		'res.orcid.desc': '註冊個人學術識別碼。',
		'res.orcidGuide': '在浩瀚學術之海，明確辨認您的所在',
		'res.orcidGuide.desc': 'ORCID 個人學術貢獻獨一無二的數位辨識碼——國立臺灣大學圖書館參考服務部落格。',
	},
	en: {
		'lang.switch': '中文',
		'lang.switchLabel': 'Switch to Chinese',
		'skip': 'Skip to main content',
		'menu': 'Menu',
		'nav.main': 'Main menu',
		'nav.home': 'Home',
		'nav.professor': 'Advisor',
		'nav.members': 'Members',
		'nav.projects': 'Projects',
		'nav.news': 'News',
		'nav.gallery': 'Gallery',
		'nav.resources': 'Resources',
		'footer.contact': 'Contact',
		'todo': 'TBD',
		'zhOnly': 'This content is currently available in Chinese only.',

		'home.cta.members': 'Meet the team',
		'home.stats.members': 'Members',
		'home.stats.alumni': 'Alumni',
		'home.areas': 'Research Areas',
		'home.about': 'About ICMN',
		'home.topics': 'Research Topics',
		'home.allNews': 'All news',
		'home.env': 'Our Lab',
		'home.gallery': 'Gallery',
		'home.logoAlt': 'ICMN Lab logo',

		'prof.title': 'Advisor',
		'prof.website': 'Website & publications ↗',
		'prof.office': 'Office',
		'prof.hours': 'Office hours',
		'prof.areas': 'Research Areas',
		'prof.homepage': 'Personal website ↗',
		'prof.papersLink': 'Publications ↗',
		'prof.email': 'Email',
		'prof.phone': 'Phone',
		'prof.bio': 'Biography',
		'prof.interests': 'Research Interests',
		'prof.education': 'Education',
		'prof.experience': 'Experience',
		'prof.expNote': 'All at National Dong Hwa University',
		'prof.present': 'present',
		'prof.awards': 'Selected Honors',
		'prof.allAwards': 'All awards',
		'prof.service': 'Professional Service',
		'prof.allService': 'All services',
		'prof.papers': 'Recent Journal Papers',
		'prof.allPapers': 'All publications',

		'members.title': 'Lab Members',
		'members.lead': 'Grouped by program and year of entry. Select a year to expand it.',
		'members.groups': 'Member groups',
		'members.phd': 'Ph.D. Students',
		'members.intlTag': 'International',
		'members.expandAll': 'Expand all',
		'members.collapseAll': 'Collapse all',
		'members.masters': 'Master’s Students',
		'members.international': 'International Students',
		'members.alumni': 'Alumni',
		'members.thesis': 'Thesis',
		'members.noPhoto': 'no photo yet',

		'projects.title': 'Undergraduate Projects',
		'projects.lead': 'Undergraduate capstone projects and their team members.',
		'projects.awardsOnly': 'For this year, only teams that won awards at the department’s project exhibition are listed so far.',
		'projects.source': 'Source: department announcement (in Chinese) ↗',

		'news.title': 'News',
		'news.back': '← News',

		'gallery.title': 'Gallery',
		'gallery.lead': 'Our lab and activities. Select a photo to enlarge it.',
		'gallery.viewer': 'Photo viewer',
		'gallery.close': 'Close',
		'gallery.lab': 'Lab facilities',
		'gallery.activity': 'Activities',

		'res.title': 'Resources',
		'res.lead': 'Systems and reference links commonly used in the lab.',
		'res.lab': 'Lab',
		'res.profSite.desc': 'List of publications.',
		'res.orcid.group': 'ORCID (Open Researcher and Contributor ID)',
		'res.orcid': 'ORCID',
		'res.orcid.desc': 'Register your personal researcher identifier.',
		'res.orcidGuide': 'Identifying yourself in the sea of scholarship (in Chinese)',
		'res.orcidGuide.desc': 'An introduction to ORCID from the National Taiwan University Library reference blog.',
	},
} as const;

export type UiKey = keyof (typeof ui)['zh'];

export function useT(lang: Lang) {
	return (key: UiKey): string => ui[lang][key];
}
