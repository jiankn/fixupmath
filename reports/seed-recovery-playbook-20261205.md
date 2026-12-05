# FixUpMath 索引恢复与种子页突围执行手册（2026-12-05）

本手册配套本次 4 步结构改造，记录 **0–3 步的已落地改动** 以及 **部署后需要站外执行的动作与放量验收标准**。

---

## 第 0 步：部署前 1 分钟人工核查（GSC API 无法读取）

1. 打开 GSC `Security & Manual Actions → Manual actions`，确认 **0 条手动操作**。
2. 打开 GSC `Settings → Crawl stats`，确认 2026-11-01 之后主域与 `www` 再无新增 403/5XX 错误。

---

## 第 1 步：索引面收缩（已完成代码改造）

- **全站 `sitemap.xml` 从 60 页精简至 14 页**：
  - 站点入口（2 页）：`/`、`/about/`
  - 12 个核心种子计算器（统一定义于 `src/data/calculators.ts` 的 `INDEX_SEED_SLUGS`）：
    1. `/carpet-calculator/`（CRI 105 单块裁切 + 实时 SVG 卷材排料图 + 计费面积与余料宽）
    2. `/wallpaper-calculator/`（直对花/乱对花 + 实时 SVG 单卷裁切图）
    3. `/stair-calculator/`（比例示意图 + IRC R311.7 五项合规检查 + 角尺标线数值）
    4. `/rafter-calculator/`（屋架剖面图 + Plumb/Seat 切割角 + 角尺标线数值）
    5. `/rafter-span-chart/`（SFPA 2013 表 17/19 查表，无插值越界保护）
    6. `/joist-span-calculator/`（AWC DCA 6-15 表 2 查表 + 超限判定）
    7. `/conduit-fill-calculator/`（NEC Ch. 9 表 1 混合线径 + 3 根同径导线 Note 2 卡线比 Jam Ratio）
    8. `/voltage-drop-calculator/`（NEC 3%/5% 压降可视化）
    9. `/btu-calculator/`（ENERGY STAR 8 ft 层高基准 + Manual J 边界）
    10. `/square-footage-calculator/`（多区累加 + 公英制混输）
    11. `/retaining-wall-calculator/`（Allan Block 分段挡土墙全套材料）
    12. `/salt-pool-calculator/`（目标盐度 ppm 投加与换水比例）
- **其余 46 页（36 个红海通用计算器 + 7 个薄分类页 + `contact`/`privacy-policy`/`terms`）**：
  - 全部保持 **HTTP 200 正常访问**（不破坏用户使用、站内搜索和外部旧链接）；
  - 统一输出 `<meta name="robots" content="noindex, follow" />` 并移出 `sitemap.xml`，不再稀释站点级质量密度。
- **首页与全站导航权重集中**：
  - 首页首屏核心区改为 12 个核心种子页直链卡片，全站页头和页脚不再向 `noindex` 分类页或非种子页导流。

---

## 第 2 步：外部权威与 Crawl Demand 注入（部署后立刻执行）

Googlebot 目前连续 13 天几乎不抓内页，核心原因是 **Crawl Demand ≈ 0**。站内代码改完后，必须用**外部真实链接和实体背书**把 Googlebot 拉回来，并证明这 12 页有人用。

### 2.1 立起真实实体身份（本周完成）
1. 在 GitHub 建一个公开仓库（例如 `fixupmath/formulas-reference` 或公开只读测试说明仓库），放上你们真实的公式核验说明、规范出处清单（AWC / SFPA / NEC / IRC / CRI 105）以及指向 12 个种子工具的链接。
2. 把公开可验证的 GitHub 组织/仓库 URL（以及如 X / YouTube 演示账号，若有）填入 `src/site.ts` 的 `SITE.sameAs` 数组中并重新部署。

### 2.2 给“种子页”定向拿 5–15 条真实可抓外链（优先高成功率渠道）
不要只给首页投目录，**把链接直接指向具体的种子计算器页**：

| 渠道类型 | 目标种子页 | 具体动作 |
|---|---|---|
| **无广告免费 Embed 分发**（全部 12 个种子页已开启 `/embed/<slug>/`） | `carpet`、`stair`、`rafter`、`joist-span`、`conduit-fill`、`salt-pool` | 联系中小型本地建材/装修博客、泳池维护站、木工俱乐部网站管理员，提供免费无广告、自适应高度的嵌入式小工具代码（页底已自带一键复制）。 |
| **高互动垂直社区“预填结果链接”答疑** | `stair`、`rafter`、`joist-span`、`conduit-fill`、`carpet`、`wallpaper` | 在 `r/DIY`、`r/HomeImprovement`、`r/woodworking`、`r/Decks`、`r/electricians`、`r/pools` 以及 DIY StackExchange 遇到真实尺寸提问时，用你的计算器填好对方尺寸，点 **Copy link** 贴出“已替你算好尺寸 + 规范检查结果”的直链（绝不群发硬广）。 |
| **技术/工程社区实战复盘文** | `conduit-fill`、`stair`、`carpet`、`joist-span` | 类似此前唯一被 GSC `referringUrls` 抓到的 `dev.to` 外链：在 Dev.to、Hashnode、Medium 或个人工程博客发 2–3 篇硬核短文（例如《如何按 CRI 105 用 SVG 画地毯单卷排料图》《如何按 NEC Chapter 9 Note 2 计算三线卡线比》），正文自然链接到对应种子页。 |
| **可即时核验的工具目录** | `/` + `/about/` | 跟进 `reports/backlink-plan/backlinks.csv` 中已提交目录，只记录真正拿到 `live_url` 且 HTTP 200 可被抓取的链接，用 `npm run backlinks:verify` 定期核验。 |

---

## 第 3 步：部署与复查节奏（切忌重复手点请求索引）

1. **部署上线**：推送代码触发 Cloudflare 部署，确认生产环境 `https://fixupmath.com/sitemap.xml` 仅包含 **14 个 URL**，且抽查非种子页（如 `/concrete-calculator/`、`/landscaping/`）源码包含 `noindex, follow`。
2. **克制使用 GSC 手动提交**：部署完成后，**仅在首页 `/` 以及本次大幅功能升级的 5 页（`carpet`、`wallpaper`、`stair`、`rafter`、`conduit-fill`）各点一次**“请求编入索引”，之后切勿反复点击。
3. **14 天 / 28 天复查与 Batch 2 放量门槛**：
   - **不要着急扩回 60 页**。用 `pull_fixupmath_gsc.py` 每 14 天拉一次 14 个核心 URL 的全量 Inspection 状态。
   - **放量门槛**：当 **12 个种子页中至少 8 页稳定进入 `Submitted and indexed` 且开始出现连续自然搜索曝光与点击** 后，再把 Batch 2（如 `concrete-calculator`、`wire-size-calculator`、`pool-volume-calculator`、`deck-calculator`、`grout-calculator`）分批（每次 5–8 页）加回 `INDEX_SEED_SLUGS`。
