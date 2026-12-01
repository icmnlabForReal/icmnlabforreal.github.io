// 網站共用設定：名稱、導覽列、指導教授資訊、外部連結。
// 修改這裡的文字即可反映到全站，不需要改版面程式。
// 名稱以 En 結尾的欄位是英文版用的；留空字串時英文版會改顯示中文。

export const site = {
	shortName: 'ICMN Lab',
	name: 'ICMN 實驗室',
	nameEn: 'ICMN Lab',
	fullName: 'Intelligent Communication Mobile Network Lab',
	university: '國立東華大學',
	universityEn: 'National Dong Hwa University',
	description:
		'國立東華大學 ICMN 實驗室（Intelligent Communication Mobile Network Lab），研究智慧物聯網與行動通訊網路。',
	descriptionEn:
		'ICMN Lab (Intelligent Communication Mobile Network Lab) at National Dong Hwa University, researching AIoT and mobile communication networks.',
	// true：每頁帶 noindex，搜尋引擎不收錄。已經教授同意公開（2026-12），設為 false。
	noindex: false,
};

// label 對應 src/i18n.ts 的介面文字
export const nav = [
	{ href: '/', label: 'nav.home' },
	{ href: '/professor/', label: 'nav.professor' },
	{ href: '/members/', label: 'nav.members' },
	{ href: '/projects/', label: 'nav.projects' },
	{ href: '/news/', label: 'nav.news' },
	{ href: '/gallery/', label: 'nav.gallery' },
	{ href: '/resources/', label: 'nav.resources' },
] as const;

// 首頁「關於 ICMN」：實驗室簡介與研究主題（依成員論文與老師研究方向整理，新論文方向出現時可增修）
export const about = {
	intro: {
		// 每個字串是一段
		zh: [
			'ICMN 實驗室由簡暐哲教授主持，隸屬於國立東華大學資訊工程學系，研究領域涵蓋行動通訊網路與人工智慧。實驗室致力於探索兩個核心方向：如何讓 AI 在分散式、資源受限的網路環境中可靠地運作，以及如何運用 AI 技術提升通訊系統的效能與效率。',
			'研究主題涵蓋聯邦學習與邊緣智慧、大型模型的可靠性與安全、次世代通訊網路，以及無人機與智慧物聯網系統。ICMN 重視理論研究與實務應用的結合，不僅追求研究成果的創新與突破，也致力於將研究構想落實為可實際運作的原型系統，並透過期刊與研討會分享研究成果。',
		],
		en: [
			'Led by Prof. Wei-Che Chien, ICMN Lab is part of the Department of Computer Science and Information Engineering at National Dong Hwa University, with research spanning mobile communication networks and artificial intelligence. The lab explores two core directions: enabling AI to operate reliably in distributed, resource-constrained network environments, and applying AI to improve the performance and efficiency of communication systems.',
			'Our research topics include federated learning and edge intelligence, the reliability and security of large models, next-generation communication networks, and UAV and AIoT systems. ICMN values the integration of theoretical research and practical application: beyond pursuing innovative results, we turn research ideas into working prototype systems and share our findings through journals and conferences.',
		],
	},
	topics: [
		{
			zh: '聯邦學習與邊緣智慧',
			en: 'Federated Learning & Edge Intelligence',
			descZh: '個性化聯邦學習、模型聚合策略與超參數最佳化，讓資料不必離開裝置也能協同訓練模型。',
			descEn: 'Personalized federated learning, aggregation strategies and hyperparameter optimization, so devices can train models together without sharing raw data.',
		},
		{
			zh: '大型模型的可靠性與安全',
			en: 'Reliability & Security of Large Models',
			descZh: '混合專家（MoE）語言模型的穩定路由、以變形測試檢驗大型語言模型的推理，以及視覺語言模型的對抗攻擊與隱私保護。',
			descEn: 'Stable routing for mixture-of-experts (MoE) language models, metamorphic testing of LLM reasoning, and adversarial attacks and privacy protection for vision-language models.',
		},
		{
			zh: '次世代通訊網路',
			en: 'Next-Generation Networks',
			descZh: '毫米波 MIMO-OTFS 整合感知與通訊（ISAC）、深度語意通訊，以及 IEEE 802.1Qch 時間敏感網路的路由與排程。',
			descEn: 'Millimeter-wave MIMO-OTFS integrated sensing and communication (ISAC), deep semantic communication, and routing and scheduling for IEEE 802.1Qch time-sensitive networking.',
		},
		{
			zh: '無人機與智慧物聯網',
			en: 'UAVs & AIoT',
			descZh: '以 VSLAM 進行無人機視覺降落、ROS 2 多無人機協同控制、無人機物流路徑規劃，以及 AIoT 在健康照護等場域的應用。',
			descEn: 'VSLAM-based UAV landing, multi-UAV cooperative control with ROS 2, drone delivery path planning, and AIoT applications such as healthcare.',
		},
	],
};

// 指導教授：資料整理自老師個人網站 https://sites.google.com/view/martinchien/home
// 列表類的欄位每筆都有 zh / en，新增時照同樣格式即可。
export const professor = {
	name: '簡暐哲',
	nameEn: 'Wei-Che Chien',
	title: '副教授',
	titleEn: 'Associate Professor',
	dept: '國立東華大學 資訊工程學系',
	deptEn: 'Department of Computer Science and Information Engineering, National Dong Hwa University',
	email: 'wcc@gms.ndhu.edu.tw',
	phone: '(03) 890-5060',
	office: '理工二館 A304',
	officeEn: 'Science & Engineering Building II, Room A304',
	officeHours: '每週二 14:00–16:00',
	officeHoursEn: 'Tuesdays 14:00–16:00',
	homepage: 'https://sites.google.com/view/martinchien/home',
	website: 'https://sites.google.com/view/martinchien/publications', // 論文列表
	awardsPage: 'https://sites.google.com/view/martinchien/awards',
	servicesPage: 'https://sites.google.com/view/martinchien/services',
	scholar: 'https://scholar.google.com.tw/citations?user=KIBGTfUAAAAJ&hl=zh-TW',
	orcid: '0000-0002-0172-9958',

	// 首頁「研究領域」用（實驗室的研究方向）
	researchAreas: [
		{ zh: '智慧物聯網', en: 'Artificial Intelligence of Things (AIoT)' },
		{ zh: '行動通訊網路', en: 'Mobile Communication Network' },
	],

	bio: {
		zh: '簡暐哲老師畢業於國立宜蘭大學資訊工程學系，取得學士（2014）與碩士（2016）學位，並於 2020 年取得國立成功大學工程科學系博士學位。現任國立東華大學資訊工程學系副教授，研究領域涵蓋聯邦學習、超 5G 行動網路（B5G）、智慧物聯網（AIoT）、霧運算與雲端運算。',
		en: 'Wei-Che Chien received his B.S. (2014) and M.S. (2016) degrees in Computer Science and Information Engineering from National Ilan University, and his Ph.D. in Engineering Science from National Cheng Kung University in 2020. He is an Associate Professor in the Department of Computer Science and Information Engineering at National Dong Hwa University. His research interests include federated learning, beyond 5G (B5G) mobile networks, artificial intelligence of things (AIoT), fog computing and cloud computing.',
	},

	interests: [
		{ zh: '聯邦學習', en: 'Federated Learning' },
		{ zh: '超 5G 行動網路（B5G）', en: 'Beyond 5G (B5G) Mobile Networks' },
		{ zh: '智慧物聯網（AIoT）', en: 'Artificial Intelligence of Things (AIoT)' },
		{ zh: '霧運算', en: 'Fog Computing' },
		{ zh: '雲端運算', en: 'Cloud Computing' },
	],

	education: [
		{
			years: '2017.02–2020.05',
			zh: '國立成功大學 工程科學系 博士（指導教授：賴槿峰教授）',
			en: 'Ph.D., Department of Engineering Science, National Cheng Kung University (Advisor: Prof. Chin-Feng Lai)',
		},
		{
			years: '2014.09–2016.12',
			zh: '國立宜蘭大學 資訊工程學系 碩士（指導教授：趙涵捷教授）',
			en: 'M.S., Computer Science and Information Engineering, National Ilan University (Advisor: Prof. Han-Chieh Chao)',
		},
		{
			years: '2010.09–2014.06',
			zh: '國立宜蘭大學 資訊工程學系 學士',
			en: 'B.S., Computer Science and Information Engineering, National Ilan University',
		},
	],

	// 經歷皆為國立東華大學；結束年月留空代表現任
	experience: [
		{ from: '2026.06', to: '', zh: '育成中心 副主任', en: 'Associate Dean, Industrial Innovation-Incubation Center' },
		{ from: '2024.08', to: '', zh: '資訊工程學系 副教授', en: 'Associate Professor, Department of CSIE' },
		{ from: '2024.02', to: '', zh: '圖書資訊處 副處長', en: 'Associate Dean, Office of Library & Information Services' },
		{ from: '2022.02', to: '', zh: '圖書資訊處 校務系統組 組長', en: 'Head of System Development Division, Office of Library & Information Services' },
		{ from: '2022.02', to: '', zh: '校務研究辦公室 資料蒐集建置組 組長', en: 'Head of Database Division, Office of Institutional Research' },
		{ from: '2025.08', to: '2026.03', zh: '教學卓越中心 副主任', en: 'Associate Director, Center for Teaching Excellence' },
		{ from: '2025.02', to: '2026.03', zh: '教學卓越中心 科技組 組長', en: 'Director, Center for Teaching Excellence' },
		{ from: '2022.08', to: '2024.08', zh: '資訊工程學系 助理教授', en: 'Assistant Professor, Department of CSIE' },
		{ from: '2020.08', to: '2022.08', zh: '資訊工程學系 專案助理教授', en: 'Project Assistant Professor, Department of CSIE' },
	],

	// 精選榮譽（完整列表見 awardsPage）
	awards: [
		{ year: 2025, zh: '最佳學生論文獎－第 29 屆行動計算研討會（MC2025）', en: 'Best Student Paper Award, 29th Mobile Computing Workshop (MC2025)' },
		{ year: 2025, zh: 'Best Session Presentation Award, IEEE ICCE 2025', en: 'Best Session Presentation Award, IEEE ICCE 2025' },
		{ year: 2024, zh: '特優－112 產學合作計畫電子資通領域（B 類）', en: 'Outstanding Award, Industry–Academia Collaboration Projects (Electronics & ICT, Category B)' },
		{ year: 2022, zh: '國立東華大學教學優良教師', en: 'Excellent Teaching Award, National Dong Hwa University' },
		{ year: 2022, zh: '國立宜蘭大學 111 年度系友楷模', en: 'Distinguished Alumni Award, National Ilan University' },
		{ year: 2021, zh: '優良課程獎－教育部 5G 行動寬頻推廣計畫', en: 'Excellent Course Award, MOE 5G Mobile Broadband Promotion Program' },
		{ year: 2021, zh: '博士最佳論文獎－中華民國資訊學會', en: 'Best Ph.D. Dissertation Award, Institute of Information & Computing Machinery (IICM)' },
		{ year: 2020, zh: 'Best Ph.D. Thesis Award－IEEE Tainan Section', en: 'Best Ph.D. Thesis Award, IEEE Tainan Section' },
		{ year: 2020, zh: 'IET 博士優等論文獎', en: 'IET Outstanding Ph.D. Dissertation Award' },
		{ year: 2020, zh: 'GOLD Survey Paper－2020 JIPS Survey Paper Awards', en: 'GOLD Survey Paper, 2020 JIPS Survey Paper Awards' },
		{ year: 2020, zh: '中華民國斐陶斐榮譽學會 109 年榮譽會員', en: 'Honorary Member, Phi Tau Phi Scholastic Honor Society' },
	],

	// 精選學術服務（完整列表見 servicesPage）
	service: [
		{ years: '2021.02–', zh: 'Human-centric Computing and Information Sciences（HCIS）副編輯', en: 'Associate Editor, Human-centric Computing and Information Sciences (HCIS)' },
		{ years: '2020.08–', zh: 'Journal of Internet Technology（JIT）副編輯', en: 'Associate Editor, Journal of Internet Technology (JIT)' },
		{ years: '2020.08–', zh: 'Journal of Computers（JOC）副編輯', en: 'Associate Editor, Journal of Computers (JOC)' },
		{ years: '2021.02–2023.12', zh: 'IET Networks 副編輯', en: 'Associate Editor, IET Networks' },
		{ years: '2020.04–', zh: '中華民國資訊學會 副秘書長', en: 'Deputy Secretary-General, Institute of Information & Computing Machinery (IICM)' },
	],

	// 近期期刊論文（照論文列表原文，完整列表見 website）
	papers: [
		'Wei-Che Chien, Chih-Hsun Lin, Tianli Zhu, Cheng Dai, Sahil Garg, Amrit Mukherjee, "Density-Clustering Aggregation for Personalized Federated Learning with AI-Enabled Aerial and Edge Computing in UAVs," accepted for publication in IEEE Internet of Things Journal, Dec. 2024.',
		'Yi-Chen Lee, Wei-Che Chien*, Yao-Chung Chang, "FedDB: A Federated Learning Approach Using DBSCAN for DDoS Attack Detection," Applied Sciences, Vol. 14, No. 22, 10236, Nov. 2024.',
		'Wei-Che Chien*, Yu Huang, Bo-Yu Chang, and Wen-Yu Hwang, "Privacy-Preserving Handover Optimization Using Federated Learning and LSTM Networks," Sensors, Vol. 24, No. 20, 6685, Oct. 2024.',
		'Cheng Dai, Yinqin Huang, and Wei-Che Chien*, "A sparse attack method on skeleton-based human action recognition for intelligent metaverse application," Future Generation Computer Systems, Vol. 143, pp. 51-60, Jun. 2023.',
	],
};

export const links = {
	orcid: 'https://orcid.org/',
	orcidGuide: 'http://tul.blog.ntu.edu.tw/archives/10775',
};

/** 加上部署路徑前綴（GitHub Pages 專案站台會用到 base）。 */
export function url(path: string): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	return `${base}${path}`;
}

/**
 * 由學號判斷入學學年度：學制(1 碼) + 學年度(3 碼) + 其餘 5 碼，例如 611521248 → 115。
 * 學制碼：4 學士、6 碩士、8 博士（博士生學號形如 811X2XXXX）。
 */
export function cohortOf(studentId: string): number {
	const m = /^[468](1\d{2})\d{5}$/.exec(studentId);
	if (!m) throw new Error(`members.yaml 的學號格式不正確：「${studentId}」，應為 9 碼，開頭 4（學士）/6（碩士）/8（博士），例如 611521248`);
	return Number(m[1]);
}

/** 把 Email 轉成「帳號 [at] 網域」，避免被程式自動擷取。 */
export function obfuscateEmail(email: string): string {
	return email.replace('@', ' [at] ');
}
