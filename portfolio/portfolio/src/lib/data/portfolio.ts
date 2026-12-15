/**
 * Portfolio content: the ONLY file you need to edit to update the site.
 * Every visible string has a Japanese (`ja`) and English (`en`) version.
 *
 * Search for "TODO" to find the values you still need to replace.
 */

export type Lang = 'ja' | 'en';
export type Localized = Record<Lang, string>;

/* -------------------------------------------------------------------------- */
/*  Site / SEO                                                                */
/* -------------------------------------------------------------------------- */

export const site = {
	title: {
		ja: 'Sok RithPanha（ソクリッパンニャ） | フルスタック開発者ポートフォリオ',
		en: 'Sok RithPanha | Full-Stack Developer Portfolio'
	},
	description: {
		ja: 'AUPPでICTを専攻するフルスタック開発者。Web開発・クラウド構築・機械学習APIの実装まで手がけ、日本の技術現場で価値を生み出すことを目指しています。',
		en: 'Full-stack developer and ICT undergraduate at AUPP. I build web apps, cloud-deployed ML APIs and e-commerce platforms, and I am preparing to contribute to Japanese engineering teams.'
	}
} satisfies Record<string, Localized>;

/* -------------------------------------------------------------------------- */
/*  A. Self-introduction (自己紹介)                                            */
/* -------------------------------------------------------------------------- */

export const profile = {
	name: { ja: 'ソクリッパンニャ', en: 'Sok RithPanha' },
	/** Shown smaller, under the main name. */
	altName: { ja: 'Sok RithPanha', en: 'ソクリッパンニャ' },
	role: {
		ja: 'フルスタック開発者 / ICT専攻 大学生（2028年卒業予定）',
		en: 'Full-Stack Developer & ICT Undergraduate (Class of 2028)'
	},
	location: { ja: 'プノンペン・カンボジア', en: 'Phnom Penh, Cambodia' },
	/** Text inside the red hanko (seal) in the hero. */
	seal: { ja: 'ソク', en: 'Sok' },
	pitch: {
		ja: 'カンボジアのアメリカン大学（AUPP）でICTを専攻し、Web開発・クラウド構築・機械学習APIの実装まで一貫して手がけるフルスタック開発者です。また、自身でECサイト（rtyautoparts.shop）の運営や国際的なサマープログラムへの参加を通じて、ビジネス視点と異文化コミュニケーション力を培ってきました。日本語を学びながら、日本の技術現場で価値を生み出せるエンジニアを目指しています。',
		en: 'Third-year ICT undergraduate at the American University of Phnom Penh (GPA 3.73) with hands-on experience building full-stack web applications, cloud-deployed ML APIs, and e-commerce platforms. Alongside software engineering, I manage an online retail store and have completed international tech programs in India and China. I am developing my Japanese while preparing to contribute to Japanese engineering teams.'
	}
} satisfies Record<string, Localized>;

/* -------------------------------------------------------------------------- */
/*  Education, programs and languages (学歴・語学)                              */
/* -------------------------------------------------------------------------- */

export const education = [
	{
		school: {
			ja: 'アメリカン大学プノンペン（AUPP）',
			en: 'American University of Phnom Penh (AUPP)'
		},
		degree: {
			ja: '情報通信技術（ICT）学士課程',
			en: 'Bachelor of Information and Communication Technology'
		},
		detail: { ja: '3年次 / GPA 3.73', en: '3rd year / GPA 3.73' }
	}
] satisfies { school: Localized; degree: Localized; detail: Localized }[];

export const programs = [
	{
		name: 'VIT-AP University',
		country: { ja: 'インド', en: 'India' },
		kind: { ja: '交換・サマープログラム', en: 'Exchange / summer program' }
	},
	{
		name: 'Sias University',
		country: { ja: '中国', en: 'China' },
		kind: { ja: '交換・サマープログラム', en: 'Exchange / summer program' }
	}
] satisfies { name: string; country: Localized; kind: Localized }[];

export const languages = [
	{
		name: { ja: 'クメール語', en: 'Khmer' },
		level: { ja: '母語', en: 'Native' }
	},
	{
		name: { ja: '英語', en: 'English' },
		level: { ja: '上級', en: 'Advanced' },
		note: { ja: 'AL修了・IELTS受験経験', en: 'AL completed, IELTS experience' }
	},
	{
		name: { ja: '日本語', en: 'Japanese' },
		level: { ja: '中級', en: 'Intermediate' },
		note: { ja: '日本語を学習中', en: 'Currently learning Japanese' }
	},
	{
		name: { ja: '中国語', en: 'Chinese' },
		level: { ja: '日常会話基礎', en: 'Basic conversational' }
	}
] satisfies { name: Localized; level: Localized; note?: Localized }[];

/* -------------------------------------------------------------------------- */
/*  B. Projects (制作実績・関わったプロジェクト)                                 */
/* -------------------------------------------------------------------------- */

export type ProjectCategory = 'web' | 'backend' | 'ai' | 'ecommerce';

export const projectCategories: Record<ProjectCategory, Localized> = {
	web: { ja: 'Web開発', en: 'Web' },
	backend: { ja: 'バックエンド・クラウド', en: 'Backend & Cloud' },
	ai: { ja: 'AI・機械学習', en: 'AI & ML' },
	ecommerce: { ja: 'EC運営', en: 'E-Commerce' }
};

export interface Project {
	id: string;
	title: Localized;
	role: Localized;
	description: Localized;
	stack: string[];
	categories: ProjectCategory[];
	/** Paste your repository URL. Leave '' to hide the button. */
	githubUrl: string;
	/** Paste your live demo URL. Leave '' to hide the button. */
	liveUrl: string;
}

export const projects: Project[] = [
	{
		id: 'football-prediction-api',
		title: {
			ja: 'サッカー試合結果予測API（football-project）',
			en: 'Football Match Prediction API (football-project)'
		},
		role: { ja: 'バックエンド / クラウドエンジニア', en: 'Backend & Cloud Engineer' },
		description: {
			ja: '機械学習モデルを用いたサッカー試合結果予測バックエンドAPIの設計・開発・クラウドデプロイ。',
			en: 'Designed, built, and deployed a machine learning football match prediction REST API on cloud infrastructure.'
		},
		stack: ['Python', 'FastAPI', 'Uvicorn', 'AWS EC2 (Ubuntu)', 'Machine Learning'],
		categories: ['backend', 'ai'],
		githubUrl: '', // TODO: e.g. 'https://github.com/<you>/football-project'
		liveUrl: ''
	},
	{
		id: 'ai-news-detector-suite',
		title: {
			ja: 'AIチャットボット型フェイクニュース検出器 + ICTポートフォリオスイート',
			en: 'AI Chatbot & Fake News Detector + ICT Portfolio Suite'
		},
		role: { ja: 'フルスタック / AI開発者', en: 'Full-Stack & AI Developer' },
		description: {
			ja: 'ニュースの真偽を判定するAIチャットボット検出器、デジタルメニューシステム、およびECプラットフォームのフルスタック開発。',
			en: 'Built an AI chatbot news detector, interactive digital menu, and full-stack e-commerce web application as core ICT engineering projects.'
		},
		stack: ['Python', 'JavaScript', 'HTML/CSS', 'MongoDB', 'Firebase', 'OpenRouter API'],
		categories: ['ai', 'web'],
		githubUrl: '', // TODO
		liveUrl: '' // TODO
	},
	{
		id: 'tos-lg-arcade',
		title: {
			ja: 'Tos Lg: Webアーケードゲームポータル',
			en: 'Tos Lg: Web Arcade Gaming Portal'
		},
		role: { ja: 'フロントエンド / ゲームロジック開発者', en: 'Frontend & Game Logic Developer' },
		description: {
			ja: 'カンボジアの伝統ゲーム「Klaklok」をはじめ、2048やSnakeなどをブラウザ上で快適に遊べるWebアーケードポータルの開発。',
			en: 'Developed a browser-based arcade gaming portal featuring localized games (Klaklok) alongside 2048 and Snake with responsive controls.'
		},
		stack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
		categories: ['web'],
		githubUrl: '', // TODO
		liveUrl: '' // TODO: your Vercel URL
	},
	{
		id: 'rty-auto-parts',
		title: {
			ja: 'RTY Auto Parts ECサイト（rtyautoparts.shop）',
			en: 'RTY Auto Parts E-Commerce (rtyautoparts.shop)'
		},
		role: {
			ja: '創業者 / ストアフロント開発 / 運営責任者',
			en: 'Founder, Storefront Developer & Operations Manager'
		},
		description: {
			ja: '自動車パーツ専門オンラインストアの構築・ドメイン設計・SNS連携および日々のEC運営・顧客対応。',
			en: 'Built and manage an online automotive parts storefront, handling site customization, domain configuration, and digital operations.'
		},
		stack: ['Shopify', 'Custom Domain/DNS', 'E-Commerce Operations'],
		categories: ['ecommerce', 'web'],
		githubUrl: '', // a Shopify store has no public repository
		liveUrl: 'https://rtyautoparts.shop'
	}
];

/* -------------------------------------------------------------------------- */
/*  C. Skills (スキルセット)                                                    */
/* -------------------------------------------------------------------------- */

export type SkillIcon = 'frontend' | 'backend' | 'cloud' | 'ai';

export interface SkillGroup {
	id: string;
	icon: SkillIcon;
	name: Localized;
	/** One line on where the skills were used. */
	note: Localized;
	skills: string[];
}

export const skillGroups: SkillGroup[] = [
	{
		id: 'frontend',
		icon: 'frontend',
		name: { ja: 'フロントエンド / Web', en: 'Frontend & Web' },
		note: {
			ja: 'ゲームポータル、ECサイト、本ポートフォリオ（SvelteKit）の開発で使用。',
			en: 'Used for the arcade portal, e-commerce sites and this portfolio (SvelteKit).'
		},
		skills: ['TypeScript', 'JavaScript', 'SvelteKit', 'HTML5', 'CSS3', 'Tailwind CSS']
	},
	{
		id: 'backend',
		icon: 'backend',
		name: { ja: 'バックエンド / データベース', en: 'Backend & Databases' },
		note: {
			ja: 'FastAPIによる機械学習APIや、MongoDB・Firebaseを使ったアプリ開発で使用。',
			en: 'Used for the FastAPI ML API and for apps built on MongoDB and Firebase.'
		},
		skills: ['Python', 'FastAPI', 'Java', 'SQL', 'MongoDB', 'Firebase']
	},
	{
		id: 'cloud',
		icon: 'cloud',
		name: { ja: 'クラウド / DevOps', en: 'Cloud & DevOps' },
		note: {
			ja: 'AWS EC2へのAPIデプロイ、Cloudflare WorkersやVercelでの公開、GitHubのIssue/PRフローで使用。',
			en: 'Used to deploy an API to AWS EC2, host on Cloudflare Workers and Vercel, and work through GitHub issues and PRs.'
		},
		skills: [
			'Cloudflare Workers',
			'AWS (EC2, CloudFormation, Glue)',
			'Vercel',
			'Git / GitHub (Issue & PR workflow)',
			'Linux (Ubuntu)'
		]
	},
	{
		id: 'ai',
		icon: 'ai',
		name: { ja: 'データ / AI', en: 'Data & AI' },
		note: {
			ja: '転移学習による画像分類、データパイプライン、LLM連携で使用。',
			en: 'Used for transfer-learning image models, data pipelines and LLM integration.'
		},
		skills: [
			'Transfer Learning (AlexNet, VGG-19)',
			'Pandas / Data Pipelines',
			'OpenRouter LLM Integration'
		]
	}
];

/* -------------------------------------------------------------------------- */
/*  D. Contact & links (お問い合わせ・リンク)                                    */
/* -------------------------------------------------------------------------- */

export interface Social {
	/** 'github' and 'linkedin' get brand icons; any other id gets a globe icon. */
	id: string;
	label: string;
	/** Text shown on the card, e.g. '@username'. */
	handle: string;
	url: string;
}

export const contact = {
	email: 'sokrithpanha44@gmail.com',
	socials: [
		{
			id: 'github',
			label: 'GitHub',
			handle: '@Sok-RithPanha',
			url: 'https://github.com/Sok-RithPanha'
		},
		{
			id: 'linkedin',
			label: 'LinkedIn',
			handle: 'rithpanha-sok',
			url: 'https://www.linkedin.com/in/rithpanha-sok-b74105379'
		}
	] satisfies Social[]
};

/* -------------------------------------------------------------------------- */
/*  Interface text (navigation, labels, buttons)                              */
/* -------------------------------------------------------------------------- */

export const navItems = [
	{ id: 'intro', label: { ja: '自己紹介', en: 'Intro' } },
	{ id: 'about', label: { ja: '学歴・語学', en: 'Education' } },
	{ id: 'projects', label: { ja: '制作実績', en: 'Projects' } },
	{ id: 'skills', label: { ja: 'スキル', en: 'Skills' } },
	{ id: 'contact', label: { ja: 'お問い合わせ', en: 'Contact' } }
] satisfies { id: string; label: Localized }[];

export const ui = {
	skip: { ja: '本文へスキップ', en: 'Skip to content' },
	home: { ja: 'ページの先頭へ', en: 'Back to top' },
	language: { ja: '言語', en: 'Language' },
	theme: { ja: 'ライト / ダークを切り替え', en: 'Switch light / dark theme' },
	menuOpen: { ja: 'メニューを開く', en: 'Open menu' },
	menuClose: { ja: 'メニューを閉じる', en: 'Close menu' },
	mainNav: { ja: 'メインメニュー', en: 'Main menu' },

	hero: {
		ctaProjects: { ja: '制作実績を見る', en: 'View projects' },
		ctaContact: { ja: '連絡する', en: 'Get in touch' },
		location: { ja: '所在地', en: 'Location' },
		university: { ja: '在学', en: 'University' },
		japanese: { ja: '日本語', en: 'Japanese' },
		projects: { ja: '制作実績', en: 'Projects' },
		projectCountSuffix: { ja: '件', en: ' projects' },
		universityShort: { ja: 'AUPP 3年次（GPA 3.73）', en: 'AUPP, 3rd year (GPA 3.73)' }
	},

	about: {
		title: { ja: '学歴・語学', en: 'Education & Languages' },
		lead: {
			ja: '履歴書の形式でまとめた基本情報です。',
			en: 'The essentials, laid out like a Japanese resume (rirekisho).'
		},
		name: { ja: '氏名', en: 'Name' },
		location: { ja: '所在地', en: 'Location' },
		education: { ja: '学歴', en: 'Education' },
		programs: { ja: '海外プログラム', en: 'International programs' },
		languages: { ja: '語学', en: 'Languages' }
	},

	projects: {
		title: { ja: '制作実績・関わったプロジェクト', en: 'Projects' },
		lead: {
			ja: 'これまでに開発・運営してきたプロジェクトです。分野で絞り込めます。',
			en: 'Projects I have built and run. Filter them by area.'
		},
		filter: { ja: 'プロジェクトの絞り込み', en: 'Filter projects' },
		all: { ja: 'すべて', en: 'All' },
		role: { ja: '担当', en: 'Role' },
		live: { ja: 'サイトを見る', en: 'Visit site' },
		github: { ja: 'GitHub', en: 'GitHub' }
	},

	skills: {
		title: { ja: 'スキルセット', en: 'Skills & Tech Stack' },
		lead: {
			ja: '分野ごとに、実際のプロジェクトで使った技術をまとめています。',
			en: 'Grouped by area, with the technologies I have used in real projects.'
		}
	},

	contact: {
		title: { ja: 'お問い合わせ・リンク', en: 'Contact & Links' },
		lead: {
			ja: 'ご連絡は、メールまたは下記のリンクからお気軽にどうぞ。',
			en: 'Reach me by email or through the links below.'
		},
		email: { ja: 'メールアドレス', en: 'Email' },
		copy: { ja: 'コピー', en: 'Copy' },
		copied: { ja: 'コピーしました', en: 'Copied' },
		copyFailed: {
			ja: 'コピーできませんでした。手動でコピーしてください。',
			en: 'Could not copy. Please copy it manually.'
		},
		write: { ja: 'メールを作成', en: 'Write an email' },
		links: { ja: 'リンク', en: 'Links' }
	},

	footer: {
		rights: { ja: 'All rights reserved.', en: 'All rights reserved.' },
		built: {
			ja: 'SvelteKit と Cloudflare Workers で構築',
			en: 'Built with SvelteKit on Cloudflare Workers'
		}
	}
};
