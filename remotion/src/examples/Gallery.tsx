// 组件目录：每个组件演示约 4–6 秒，全部用代码绘制，不需要任何素材文件。
// 组件里的时间参数是“全片绝对秒数”，所以每段的 start 要和它在时间线上的位置一致。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DualStats, DataTable, QuoteDoc, FlowCard, Choose, Converge, RouteMap, Seq, FPS, useAbs, Bg, Rise, T, DISP} from '../components/base';
import {BadgeSplit, RingCard, WaterList} from '../components/extra';

const Title: React.FC<{start: number; name: string; use: string}> = ({start, name, use}) => {
  const {k} = useAbs(start);
  return (
    <Bg>
      <div style={{position: 'absolute', left: 120, top: 380}}>
        <Rise v={k(start + 0.05)}><div style={{fontFamily: DISP, fontSize: 110, color: T.yel, letterSpacing: 6}}>{name}</div></Rise>
        <Rise v={k(start + 0.25)}><div style={{fontFamily: '"Noto Sans CJK SC", sans-serif', fontSize: 44, color: T.ink, marginTop: 20}}>{use}</div></Rise>
      </div>
    </Bg>
  );
};

const Ring: React.FC<{start: number}> = ({start}) => {
  const {t, k} = useAbs(start);
  return <Bg><div style={{position: 'absolute', left: 795, top: 200}}><RingCard v={k(start + 0.2, 0.5)} t={t} label="AI" sub="加速器" w={330} /></div></Bg>;
};
const List: React.FC<{start: number}> = ({start}) => (
  <Bg><div style={{position: 'absolute', left: 650, top: 120}}><WaterList start={start} title="指挥棒变了" titleAt={start + 0.4} w={620} items={[{t: '评价标准变', at: start + 1.2}, {t: '资源流向变', at: start + 1.8}, {t: '教的东西跟着变', at: start + 2.4}]} /></div></Bg>
);

type Item = {name: string; use: string; dur: number; el: (s: number) => React.ReactNode};
const ITEMS: Item[] = [
  {name: '圆章分叉', use: '一个总数拆成几类：3196 所 → 三条赛道', dur: 6, el: (s) => <BadgeSplit start={s} num={3196} numAt={s + 0.2} splitAt={s + 1.8} labels={['研究型', '应用型', '技能型']} tagSmall="以后选大学" tagBig="= 先选赛道" tagAt={s + 3.6} />},
  {name: '两组数', use: '左边翻牌揭晓答案，右边百分比计数', dur: 6, el: (s) => <DualStats start={s} titleAt={s + 0.1} left={{label: '新增最多的本科专业', answer: '人工智能', at: s + 0.6, flipAt: s + 2.0, source: '示意'}} right={{label: '应届生调查', num: 91.1, unit: '%', at: s + 2.6, caption: '因为 AI 改了计划', capAt: s + 4.0, source: '示意'}} />},
  {name: '数据表', use: '几项数据逐行揭晓，高亮框跟着跳', dur: 6, el: (s) => <DataTable start={s} title="基本数据" sub="示意" year="2025" preAt={s + 0.5} rows={[{name: '在学规模', v: '4872.57', unit: '万人', at: s + 1.5}, {name: '毛入学率', v: '61.3', unit: '%', at: s + 3.0}, {name: '所处阶段', v: '普及化', unit: '', at: s + 4.2}]} />},
  {name: '引文高亮', use: '文件或报告原句，关键词划黄', dur: 5, el: (s) => <QuoteDoc start={s} header="规划纲要" headerAt={s + 0.1} quoteAt={s + 0.4} hlAt={s + 1.6} parts={[{t: '超常规布局人工智能', hl: true}, {t: '等新兴领域急需学科专业'}]} source="示意" />},
  {name: '流程卡', use: 'A → B → 影响到多个结果', dur: 6, el: (s) => <FlowCard start={s} titleAt={s + 0.1} title={['分类，', '不只是换个名字']} nodes={[{t: '分类定位', at: s + 0.8}, {t: '分类评价', at: s + 1.6}]} outs={[{t: '招生计划', at: s + 2.4}, {t: '学位点', at: s + 2.9}, {t: '经费投入', at: s + 3.4}]} linkAt={s + 4.0} source="示意" />},
  {name: '怎么选', use: '条件 → 结论，逐行出现，最后盖章', dur: 6, el: (s) => <Choose start={s} picks={[{cond: '爱钻研 · 坐得住', type: '研究型', at: s + 0.6}, {cond: '想早点就业', type: '应用型', at: s + 1.6}, {cond: '爱动手 · 凭手艺', type: '技能型', at: s + 2.6}]} stamp="正经路" stampAt={s + 3.8} />},
  {name: '汇聚', use: '几条路最后指向同一个结论', dur: 5, el: (s) => <Converge start={s} titleAt={s + 0.1} title="不管走哪条赛道" labels={['研究型', '应用型', '技能型']} center="会用 AI" centerAt={s + 2.6} />},
  {name: '路线图', use: '几条并行路线之间可以互相切换', dur: 5, el: (s) => <RouteMap start={s} titleAt={s + 0.1} labels={['研究型', '应用型', '技能型']} links={[{t: '衔接', at: s + 1.4}, {t: '转轨', at: s + 2.0}]} textAt={s + 2.8} text={['选了一条赛道', '≠ 一辈子锁死']} />},
  {name: '发光圆环卡', use: '强调一个关键词，常和数字人窗口搭配', dur: 4, el: (s) => <Ring start={s} />},
  {name: '水纹列表卡', use: '三四个要点逐条弹出', dur: 5, el: (s) => <List start={s} />},
];

const TITLE = 2;
let acc = 0;
const PLAN = ITEMS.map((it) => {
  const a = acc;
  acc += TITLE + it.dur;
  return {...it, a};
});
export const GALLERY_FRAMES = Math.round(acc * FPS);

export const Gallery: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {PLAN.map((p) => (
      <React.Fragment key={p.name}>
        <Seq a={p.a} b={p.a + TITLE}><Title start={p.a} name={p.name} use={p.use} /></Seq>
        <Seq a={p.a + TITLE} b={p.a + TITLE + p.dur}>{p.el(p.a + TITLE)}</Seq>
      </React.Fragment>
    ))}
  </AbsoluteFill>
);
