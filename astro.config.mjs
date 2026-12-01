// @ts-check
import { defineConfig } from 'astro/config';

// 部署到 GitHub Pages 時再設定：
// - 使用者/組織站台（https://<帳號>.github.io）：site 設為該網址，base 維持 '/'
// - 專案站台（https://<帳號>.github.io/<倉庫>）：另外加上 base: '/<倉庫>'
// - 綁定學校網域（例如 icmnlab.ndhu.edu.tw）：site 設為該網域
export default defineConfig({
	// 部署在 GitHub Pages 使用者站台（倉庫 icmnlabForReal/icmnlabforreal.github.io）
	site: 'https://icmnlabforreal.github.io',
});
