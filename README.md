# 景宗雷 · Zonglei Jing

北京航空航天大学个人学术主页。中文首页位于 `/`，英文首页位于 `/en/`。使用 Astro 构建，页面、检索和 BibTeX 下载均可在静态托管上运行。

## 本地预览

使用 Node.js 22.12 或更高版本。首次运行先执行 `npm ci`，再执行 `npm run dev` 并打开终端显示的本机地址。修改论文或介绍后，浏览器会自动刷新。`npm run build` 生成可发布的 `dist/`。

## 更新学术成果

在 [src/content/publications](src/content/publications) 中复制一篇相近类型的 Markdown 文件，修改文件名和书目信息。文件名用于论文锚点、BibTeX 键和单篇下载地址，发布后宜保持稳定。

| 字段 | 填写方式 |
| --- | --- |
| `title`、`authors` | 采用原文标题和署名顺序。作者全名用英文逗号分隔。 |
| `isCorrespondingAuthor` | 原文将景宗雷列为通讯作者时填 `true`。作者列表和 IEEE 引文会在姓名后显示上标星号。 |
| `type`、`venue` | 类型可选 `Journal`、`Conference`、`Preprint`、`Report`。研讨会填 `Conference` 并在 `venue` 中注明。 |
| `year`、`date` | 年份用于分组，带引号的 ISO 日期用于排序。仅知道月份时可填 `"2025-11"`。 |
| `status`、`externalUrl`、`doi`、`preprintUrl` | 已录用待发表的论文填 `status: "Accepted"`，可暂时省略 `externalUrl`。正式发表后移除 `status`，填入原文地址 `externalUrl`，按需补充 DOI 和预印本地址。 |
| `tags`、`description` | 主题标签和可选简介也参与搜索。论文改名时，可把旧题名放入简介。 |
| `citationYear`、`booktitle`、`volume`、`number`、`pages` | 供 BibTeX 使用。正式引用年份与页面展示年份不同时填写 `citationYear`。 |
| `pdfUrl`、`pdfVersion` | 全文放在 `public/papers/文件名.pdf` 后，卡片会自动提供本地下载。只有远程全文时填写出版商的 PDF 地址。版本可标为 `Preprint`、`Author manuscript`、`Published version` 或 `Library copy`。 |
| `codeUrl`、`codeLabel` | 有公开代码时填写地址，页面会显示 Code 链接。可选说明会在悬停时显示，例如 `Figure code`。 |
| `articleNumber` | 对使用文章编号的期刊填写此项；页码范围继续填写 `pages`。两种引文使用原文作者署名；简写引文用第一作者的姓和 `et al.`。 |
| `news` | 可选的一句动态。首页按日期展示最近三条，其余可展开查看。 |

保存后，年份分组、筛选、总数、单篇引用及全站 BibTeX 文件会在下次构建时更新。点击卡片上的 BibTeX 可展开和复制条目。单篇下载路径为 `/citations/文件名.bib`，整站下载路径为 `/publications.bib`。

简介和中文名位于 [bio.md](src/content/bio.md)。学术账号与联系链接位于 [site.ts](src/config/site.ts)。当前 GitHub Pages 工作流在推送到 `master` 后发布。

期刊指标、会议与期刊的 CCF 等级及来源集中维护在 [journalMetrics.ts](src/config/journalMetrics.ts)。本站始终显示有值的指标。easyScholar 返回的指标显示在本站标签上方，重复的刊名徽标和空标签会自动隐藏。
