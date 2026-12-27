# 2026–2027 机场推荐（2027jichangtuijian.live）

中文机场推荐、年度排行榜、结构化品牌数据库、深度评测、套餐对比与实用决策工具平台。  
采用 **Astro 5 + TypeScript + Markdown/MDX + Pagefind + Cloudflare Pages** 静态优先架构。

---

## 一、快速本地运行与验证

```bash
npm ci
npm run dev          # 本地开发预览
npm run check        # Astro + TypeScript 静态类型检查
npm run build        # 生成静态 HTML + Sitemap + RSS + Pagefind 中文搜索索引
npm run seo:check    # 自动化 SEO / Canonical / H1 / JSON-LD / 产物检查
npm run indexnow     # IndexNow 干跑检查（部署后加 --live 正式提交）
```

---

## 二、GitHub 仓库连接与推送

```bash
git add .
git commit -m "feat: initial production build for 2027jichangtuijian.live"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<你的仓库名>.git
git push -u origin main
```

推送后，`.github/workflows/ci.yml` 将自动执行 `npm ci` → `npm run check` → `npm run build` → `npm run seo:check`。

---

## 三、Cloudflare Pages 部署步骤

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选择您推送的 GitHub 仓库。
3. 填写构建配置：
   - **Production branch**：`main`
   - **Framework preset**：`Astro`
   - **Build command**：`npm ci && npm run build`
   - **Build output directory**：`dist`
   - **Environment variables**：`NODE_VERSION` = `22`
4. 点击 **Save and Deploy** 完成首次发布。

---

## 四、正式域名与 HTTPS 绑定

1. 进入 Cloudflare Pages 项目 → **Custom domains** → **Set up a custom domain**。
2. 输入正式域名 `2027jichangtuijian.live`（以及可选的 `www.2027jichangtuijian.live` 做 301 跳转到根域名）。
3. 若域名 DNS 已托管在 Cloudflare，系统将自动添加 CNAME 记录并签发免费通用 SSL/TLS 证书（HTTPS）。
4. 在 Cloudflare SSL/TLS 设置中确认加密模式为 **Full (strict)**，并开启 **Always Use HTTPS**。

---

## 五、发布后检查与搜索引擎接入

1. **基础页面抽检**：
   - `https://2027jichangtuijian.live/`
   - `https://2027jichangtuijian.live/robots.txt`
   - `https://2027jichangtuijian.live/sitemap-index.xml`
   - `https://2027jichangtuijian.live/rss.xml`
   - `https://2027jichangtuijian.live/2027jichangtuijian-indexnow-key-v1.txt`
   - 站内 Pagefind 搜索弹窗与 `/search/` 页面
2. **Microsoft Bing Webmaster Tools（重点）**：
   - 验证域名所有权后提交 `https://2027jichangtuijian.live/sitemap-index.xml`。
   - 部署成功后可运行 `node scripts/indexnow-submit.mjs --live` 向 IndexNow 推送最新 URL（注：提交成功不代表搜索引擎必然立即收录）。
3. **Google Search Console**：
   - 通过 DNS TXT 验证域名属性，提交 `sitemap-index.xml` 并抽查核心页面抓取状态。

---

## 六、如何更新文章、品牌数据与回滚

- **新增或更新文章**：在 `src/content/articles/` 中编辑或新增 `.md` 文件，确保 frontmatter 字段（`pageId`、`primaryKeyword`、`updatedAt`、`verifiedAt` 等）完整，推送到 `main` 分支即可触发自动构建。
- **更新品牌数据库**：在 `src/data/brands.ts` 中维护结构化字段；未获一手核验的参数保持 `待核实`，切勿虚构价格或测速。
- **版本回滚**：在 Cloudflare Pages → **Deployments** 中找到任意历史成功部署，点击右侧菜单 **Rollback to this deployment** 即可秒级回滚；或在 Git 中使用 `git revert <commit>` 推送。
