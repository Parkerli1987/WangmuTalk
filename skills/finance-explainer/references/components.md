# 组件目录

`remotion/src/components/base.tsx`（基础）和 `extra.tsx`（扩展）。预览：`npm run studio` 打开 `Gallery`。
所有时间参数都是**全片绝对秒数**；`start` 是这个场景在时间线上的起点。

## 什么内容用什么组件

| 文案里出现… | 组件 | 关键参数 |
| --- | --- | --- |
| 一个总数拆成几类 | `BadgeSplit`（发光圆章分叉）/ `BigSplit`（大数字一分为三） | num, numAt, splitAt, labels |
| 两个对比数据 / “你看两组数” | `DualStats`（左翻牌、右百分比计数） | left.flipAt, right.num |
| 3–4 项数据逐个报 | `DataTable`（国旗表头数据表） | rows[{name,v,unit,at}] |
| 发文件、出政策 | `DocImage`（真实截图 + 划线高亮 + 盖章） | img, highlights[{x,y,w,h,at}] |
| 引用原文一句话 | `QuoteDoc`（纸面引文 + 黄色高亮） | parts[{t,hl}], hlAt |
| “过去都挤在…” + 几个乱象 | `CrowdChips`（实拍 + 标签 + 九宫格大字） | clip, chips, finale |
| 三类并列、各配实拍 | `Tracks3D`（3D 玻璃卡播实拍） | tracks[{clip,at,kpi}] |
| 过去 vs 以后、先藏后揭 | `FlipPair`（问号翻牌 + 镜头转向 + 数字人小窗） | leftFlip, rightFlip, pipClip |
| 某一类 × 某个主题，带数字 | `TrackAI`（实拍卡 + 大数字 + 标签 + 盖章） | clips, big, chips, finale |
| A 导致 B，B 影响多项 | `FlowCard`（流程分叉） | nodes, outs |
| 情绪句 + 实拍 | `FullBleed`（全屏实拍 + 大字） | clip, gold |
| 什么情况选什么 | `Choose`（条件 → 结论 + 盖章） | picks |
| 几条路通向同一结论 | `Converge` | labels, center |
| 几条路之间能切换 | `RouteMap` | links, text |
| 一个关键词要强调 | `RingCard`（旋转发光圆环卡） | label, sub |
| 3–4 个要点 | `WaterList`（蓝色水纹列表卡） | items |

## 数字人布局

| 组件 | 效果 |
| --- | --- |
| `ARoll` | 全屏，左下出字；`lines` 里 `big+gold` 是金句 |
| `ARollWindow` | 从全屏缩进 3D 金边窗口，`side` 选左右，children 放另一侧内容 |
| `ARollOverlay` | 全屏，人物右移，左侧飞入玻璃卡 `card` |
| `FlipPair` 的 `pipClip` | 竖长方形小窗叠在图卡上 |

## 新增组件
看到喜欢的卡片效果，先 1:1 复刻（原片和复刻左右并排对比给用户看），通过后再换成 `DESIGN.md` 的配色，加进 `extra.tsx` 并在 `Gallery` 里加一段演示。
