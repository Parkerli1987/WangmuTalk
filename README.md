# WangmuTalk

**千万粉丝博主同款财经视频，AI 一句话剪出来。**

你写稿、配音、生成数字人；分镜、图卡、实拍素材、合成交给 Claude。
剪辑手法来自对千万粉丝财经博主的逐镜拆解：5 条样本、87 分钟、37 种镜头类型，整理成一套**镜头编号体系**，Claude 按编号剪。

风格：深蓝 + 金、数字人全程陪伴（全屏 / 窗口 / 两侧道具卡 / 圆形角标）、素材底数据卡、3D 漂浮图表、一张“主图”讲到底。

## 核心手法（六条规律）

1. **人一直都在**：全屏口播只占 1/4 左右，素材和图卡段挂人像角标，平均 11–21 秒回到全屏。
2. **每期一张主图**：整期反复回到同一张图，每次加一点，最后拉远看全貌。
3. **数据卡的底永远是素材**：压暗的实拍上漂着数字和 3D 白卡图表。
4. **聚焦靠压暗**：讲到哪个点亮哪个，其余压暗，不靠换卡。
5. **字不动、底在切**：数字叠层停住，底下素材约 2 秒一换，节奏快但信息不断。
6. **长视频加导航**：章节标题 + 常驻章节角标。

完整的镜头编号和参数见 [`skills/finance-explainer/references/shot-types.md`](skills/finance-explainer/references/shot-types.md)。

## 里面有什么

```
skills/finance-explainer/          Claude 用的 Skill
  SKILL.md                          流程和规则
  references/shot-types.md          镜头编号图鉴（A / L / B1–B5，卡点、动效、设计参数）
  references/components.md          旧版组件目录
  references/presenter.md           数字人提示词模板
  references/lessons.md             踩坑记录
remotion/                          视频工程（Remotion + React）
  src/components/base.tsx           基础组件 + 素材底（FootCtx）+ 数字人占位（Media）
  src/components/extra.tsx          圆章、圆环卡、水纹列表、数字人窗口
  src/components/aroll.tsx          A-roll：推近花字、两侧道具卡、圆形角标、章节角标
  src/components/broll.tsx          B-roll：素材底、大数字、色框、翻牌卡、漂浮文件卡、主图一分为三
  src/examples/Gallery.tsx          组件目录（不需要素材，装好就能看）
  src/examples/HighEduTujian.tsx    图鉴版样片：高校分类改革 0–55 秒（主图 = 赛道透视）
  src/examples/AiPowerDemo.tsx      图鉴版样片：AI 最缺的是电 49 秒（主图 = 电力流向）
  src/examples/HighEduDemo.tsx      第一版 146 秒完整示例（保留作对比）
tools/                             配音识别、切数字人音频、拉 Pexels 素材、分段渲染
DESIGN.md                          颜色、字体、版面、动效规则
```

## 快速开始

需要：Node.js 22+、Python 3.10+、ffmpeg。

```bash
cd remotion
npm install
npm run studio        # 浏览器里打开，选 Gallery 预览全部组件
```

拉实拍素材前，把 `.env.example` 复制成 `.env` 填上 Pexels 的 Key。

## 配合 Claude 使用

1. 把 `skills/finance-explainer/` 装成 Skill（或直接让 Claude 读 `SKILL.md`）。
2. 对 Claude 说：「用 finance-explainer 帮我做一条财经解说视频，选题是 ×××」。
3. 它写稿、查证数据 → 你录配音 → 它出分镜表（每句标镜头编号，定一张主图）。
4. 它把整段配音切成 4–10 秒的数字人音频并写好提示词 → 你生成 16:9 数字人发回去。
5. 它先打样 30–55 秒，你按「第几秒 + 问题」反馈，确认后出整条。
6. 字幕和背景音乐在剪映里自己加。

## 素材与版权

- 仓库不含任何配音、数字人、实拍素材，`remotion/public/` 自己放（见里面的 README）。
- 镜头手法是对公开视频的规律总结，图形全部按本仓库的深蓝 + 金重新设计，不含任何第三方模板或素材。
- 字体均为免费商用（站酷庆科黄油体、Rubik、Montserrat、思源黑体）。
- 实拍素材来自 Pexels 时请遵守其许可。

MIT License
