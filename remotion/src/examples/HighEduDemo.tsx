import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {ARoll, DualStats, DocImage, DataTable, CrowdChips, Tracks3D, FlipPair, TrackAI, QuoteDoc, FlowCard, FullBleed, Choose, Converge, RouteMap, Seq, FPS, useAbs, Rise, T, DISP, CJK} from '../components/base';
import {BadgeSplit, ARollWindow, RingCard, ARollOverlay, GlassCard, WaterList, Badge} from '../components/extra';
export const FULL_END = 146.44;

// 数字人片段在原版配音里的起点（秒）
const DH = {d1: 0.0, d2: 21.43, d3: 52.72, d4: 64.34, d5: 112.89, d6: 138.48};
const fr = (sceneStart: number, clipStart: number) => Math.max(0, Math.round((sceneStart - clipStart) * FPS));
export const HIGHEDU_FRAMES = Math.round(FULL_END * FPS);

// 7.85–10.75：数字人缩进右窗 + “是 AI” 圆环卡
const Accel: React.FC<{start: number}> = ({start}) => {
  const {t, k} = useAbs(start);
  return (
    <ARollWindow start={start} clip="dh16_D1.mp4" clipFrom={fr(start, DH.d1)} shrinkAt={start + 0.05}>
      <div style={{position: 'absolute', left: 96, top: 150, width: 720}}>
        <Rise v={k(7.97)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 66, color: T.ink, lineHeight: 1.35}}>而真正逼着</div></Rise>
        <Rise v={k(8.4)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 66, color: T.ink, lineHeight: 1.35}}>这件事加速的</div></Rise>
      </div>
      <div style={{position: 'absolute', left: 120, top: 360}}><RingCard v={k(9.7, 0.5)} t={t} label="AI" sub="加速器" w={330} /></div>
    </ARollWindow>
  );
};

// 69.5–72.95：数字人右窗 + 三个赛道圆章被一道 AI 光束横穿
const Across: React.FC<{start: number}> = ({start}) => {
  const {k} = useAbs(start);
  const beam = k(71.15, 0.9);
  const cs: [string, string][] = [['#3A5BE0', '#1A2A8A'], ['#7A45D8', '#3A1C80'], ['#E0455A', '#8A1C2E']];
  return (
    <ARollWindow start={start} clip="dh16_D4.mp4" clipFrom={fr(start, DH.d4)} shrinkAt={start + 0.05}>
      <div style={{position: 'absolute', left: 96, top: 150}}><Rise v={k(69.63)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 60, color: T.ink}}>有意思的是</div></Rise></div>
      {['研究型', '应用型', '技能型'].map((l, i) => (
        <div key={l} style={{position: 'absolute', left: 90 + i * 240, top: 330}}><Badge size={210} c={cs[i]} title={l} titleSize={50} v={k(69.8 + i * 0.15, 0.5)} /></div>
      ))}
      <div style={{position: 'absolute', left: 60, top: 420, width: 760 * beam, height: 30, borderRadius: 15, background: 'linear-gradient(90deg, rgba(120,220,255,0.2), rgba(150,235,255,0.95))', boxShadow: '0 0 30px rgba(120,220,255,0.9)'}} />
      <div style={{position: 'absolute', left: 6, top: 300, opacity: beam, fontFamily: 'Rubik, sans-serif', fontWeight: 800, fontSize: 60, color: '#EAF7FF', textShadow: '0 0 16px rgba(120,210,255,1)'}}>AI</div>
      <div style={{position: 'absolute', left: 96, top: 600}}><Rise v={k(71.4, 0.6)}><div style={{fontFamily: DISP, fontSize: 92, color: T.yel, letterSpacing: 6, textShadow: '6px 7px 0 rgba(5,10,30,0.92)'}}>横跨三条赛道</div></Rise></div>
    </ARollWindow>
  );
};

// 112.89–117：数字人左窗 + 蓝色列表卡
const Baton: React.FC<{start: number}> = ({start}) => {
  const {k} = useAbs(start);
  return (
    <ARollWindow start={start} clip="dh16_D5.mp4" clipFrom={0} shrinkAt={start + 0.05} side="left">
      <div style={{position: 'absolute', left: 1210, top: 70}}><Rise v={k(112.93)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 46, color: T.sub}}>说白了</div></Rise></div>
      <div style={{position: 'absolute', left: 1200, top: 150}}>
        <WaterList start={start} title="指挥棒变了" titleAt={113.67} w={620} items={[{t: '评价标准变', at: 114.2}, {t: '资源流向变', at: 114.7}, {t: '教的东西跟着变', at: 115.9}]} />
      </div>
    </ARollWindow>
  );
};

export const HighEduDemo: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {/* 开场 */}
    <Seq a={0} b={1.6}><ARoll start={0} clip="dh16_D1.mp4" lines={[{text: '我们可能又要', at: 0.05}, {text: '见证历史了', at: 0.5, big: true, gold: true}]} /></Seq>
    <Seq a={1.6} b={7.85}><BadgeSplit start={1.6} bgClip="s_campus.mp4" num={3196} numAt={1.76} splitAt={3.75} labels={['研究型', '应用型', '技能型']} tagSmall="以后选大学" tagBig="= 先替孩子选赛道" tagAt={6.2} /></Seq>
    <Seq a={7.85} b={10.75}><Accel start={7.85} /></Seq>
    <Seq a={10.75} b={21.43}><DualStats start={10.75} titleAt={10.87}
      left={{label: '今年获批新增最多的本科专业', answer: '人工智能', at: 11.96, flipAt: 15.09, source: '麦可思梳理（不完全统计）· 第一财经'}}
      right={{label: '应届生专题调查', num: 91.1, unit: '%', at: 17.63, caption: '因为 AI 改了求职计划', capAt: 19.39, source: '中国青年报 · 1333 名应届毕业生'}} /></Seq>
    <Seq a={21.43} b={28.6}><ARollOverlay start={21.43} clip="dh16_D2.mp4" cardAt={23.0} small={{text: '学校还在用老办法培养人', at: 21.47}} card={
      <GlassCard w={720} h={430}>
        <div style={{position: 'absolute', left: 56, top: 56, fontFamily: CJK, fontWeight: 700, fontSize: 44, color: T.ink}}>AI 正在改写</div>
        <div style={{position: 'absolute', left: 50, top: 120, fontFamily: DISP, fontSize: 120, color: T.yel, letterSpacing: 6, textShadow: '6px 7px 0 rgba(5,10,30,0.92)'}}>“有用的人”</div>
        <Hint />
      </GlassCard>} /></Seq>

    {/* 一、发生了什么 */}
    <Seq a={28.6} b={36.95}><DocImage start={28.6} img="doc_body.png" imgW={1257} dateAt={28.73} issuerAt={29.57} paperAt={30.3}
      highlights={[{x: 100, y: 392, w: 425, h: 56, at: 30.9}, {x: 366, y: 212, w: 470, h: 70, at: 31.5}]} stamp="中央首次 · 顶层设计" stampAt={33.21} /></Seq>
    <Seq a={36.95} b={46.15}><DataTable start={36.95} title="高等教育基本数据" sub="截至 2025 年 · 据新华社" year="2025" preAt={38.05}
      rows={[{name: '在学总规模', v: '4872.57', unit: '万人', at: 39.25}, {name: '毛入学率', v: '61.3', unit: '%', at: 42.72}, {name: '所处阶段', v: '普及化', unit: '', at: 44.7}]} /></Seq>
    <Seq a={46.15} b={52.72}><CrowdChips start={46.15} end={52.72} clip="s_crowd.mp4" introAt={46.28} intro="可这么大的体系，过去却" headAt={47.34} head={['挤在', '同一条赛道']}
      chips={[{t: '冲博士点', at: 49.04}, {t: '拼论文', at: 49.86}, {t: '拼人才帽子', at: 50.57}]} finale="千校一面" finaleAt={51.84} /></Seq>
    <Seq a={52.72} b={55.45}><ARoll start={52.72} clip="dh16_D3.mp4" lines={[{text: '这次的思路就一句话', at: 52.76}, {text: '不能只有一个赛道', at: 54.15, big: true, gold: true}]} /></Seq>

    {/* 二、三条赛道 × AI */}
    <Seq a={55.45} b={64.34}><Tracks3D start={55.45} titleAt={55.55} title={['三条赛道', '· 各考各的']} source="考核重点据清华大学李立国教授解读"
      tracks={[{name: '研究型', en: 'RESEARCH', clip: 's_lab.mp4', at: 57.11, kpi: '原始创新', kat: 57.76}, {name: '应用型', en: 'APPLIED', clip: 's_industry.mp4', at: 58.6, kpi: '产教协同 · 成果转化', kat: 59.34}, {name: '技能型', en: 'SKILLS', clip: 's_workshop.mp4', at: 61.23, kpi: '实训质量 · 技能人才', kat: 61.9}]} /></Seq>
    <Seq a={64.34} b={69.5}><FlipPair start={64.34} leftFlip={67.05} rightFlip={68.66} backAt={69.15} pipClip="dh16_D4.mp4" /></Seq>
    <Seq a={69.5} b={72.95}><Across start={69.5} /></Seq>
    <Seq a={72.95} b={81.1}><TrackAI start={72.95} idx="01" track="研究型" clips={['s_robot.mp4']} role="负责造 AI" roleAt={73.91}
      bigLabel="首批获批具身智能本科专业" big="9" bigUnit="所高校" bigAt={77.6} bigCaption="今年起招生"
      chipsTitle="包括" chips={[{t: '北航', at: 75.67}, {t: '西交大', at: 76.31}, {t: '哈工大', at: 77.07}]} source="中新网 2026.06" /></Seq>
    <Seq a={81.1} b={88.7}><TrackAI start={81.1} idx="02" track="应用型" clips={['s_smart.mp4', 's_hospital.mp4']} role="把 AI 用进产业" roleAt={82.02}
      bigLabel="开设 AI 相关专业的本科高校" big="600+" bigUnit="所" bigAt={84.9}
      chipsTitle="落地场景" chips={[{t: '工厂', at: 82.6}, {t: '医院', at: 83.3}, {t: '课堂', at: 83.99}]} source="新华社引《中国人工智能人才发展报告（2025—2026）》" /></Seq>
    <Seq a={88.7} b={98.0}><TrackAI start={88.7} idx="03" track="技能型" clips={['s_tech.mp4']} role="和机器一起干活" roleAt={89.73}
      bigLabel="开设 AI 相关专业的职业院校" big="近800" bigUnit="所" bigAt={91.6}
      chipsTitle="稀缺的能力" chips={[{t: '会操作', at: 94.64}, {t: '会调试', at: 95.37}, {t: '会维护', at: 96.11}]} finale={{t: '一样稀缺', at: 97.1}} source="新华社引《中国人工智能人才发展报告（2025—2026）》" /></Seq>
    <Seq a={98.0} b={104.7}><QuoteDoc start={98.0} header="「十五五」规划纲要" headerAt={98.14} quoteAt={98.5} hlAt={100.26}
      parts={[{t: '超常规布局人工智能', hl: true}, {t: '、集成电路等新兴领域急需学科专业'}]} source="“十五五”规划纲要" /></Seq>

    {/* 三、指挥棒 */}
    <Seq a={104.7} b={112.89}><FlowCard start={104.7} titleAt={104.84} title={['分类，', '不只是换个名字']}
      nodes={[{t: '分类定位', at: 110.27}, {t: '分类评价', at: 111.48}]} outs={[{t: '招生计划', at: 107.48}, {t: '学位点', at: 108.56}, {t: '经费投入', at: 109.35}]} linkAt={111.9}
      source="依据《教育强国建设规划纲要》及专家解读" /></Seq>
    <Seq a={112.89} b={117.0}><Baton start={112.89} /></Seq>

    {/* 四、家庭 */}
    <Seq a={117.0} b={120.05}><FullBleed start={117.0} clip="s_family.mp4" small="对每个家庭来说" smallAt={117.12} big="选学校的逻辑" bigAt={118.69} gold="变了" goldAt={119.3} /></Seq>
    <Seq a={120.05} b={128.3}><Choose start={120.05} picks={[{cond: '爱钻研 · 坐得住', type: '研究型', at: 120.19}, {cond: '想早点就业', type: '应用型', at: 122.51}, {cond: '爱动手 · 凭手艺', type: '技能型', at: 124.44}]} stamp="正经路" stampAt={126.3} /></Seq>
    <Seq a={128.3} b={132.35}><Converge start={128.3} titleAt={128.43} title="不管走哪条赛道" labels={['研究型', '应用型', '技能型']} center="会用 AI" centerAt={131.28} /></Seq>
    <Seq a={132.35} b={138.48}><RouteMap start={132.35} titleAt={132.44} labels={['研究型', '应用型', '技能型']} links={[{t: '衔接', at: 134.5}, {t: '转轨', at: 135.36}]} textAt={136.04} text={['选了一条赛道', '≠ 一辈子锁死']} /></Seq>

    {/* 收尾：先全屏，再全屏 + 浮卡 */}
    <Seq a={138.48} b={141.9}><ARoll start={138.48} clip="dh16_D6.mp4" lines={[{text: '分类 ≠ 分层', at: 138.52, big: true, gold: true}, {text: '没有好坏，只有适不适合', at: 139.84}]} /></Seq>
    <Seq a={141.9} b={FULL_END}><ARollOverlay start={141.9} clip="dh16_D6.mp4" clipFrom={fr(141.9, DH.d6)} cardAt={142.0} card={
      <GlassCard w={720} h={380}>
        <div style={{position: 'absolute', left: 50, top: 60, fontFamily: DISP, fontSize: 96, color: T.ink, letterSpacing: 6}}>选对赛道</div>
        <div style={{position: 'absolute', left: 50, top: 180, fontFamily: DISP, fontSize: 96, color: T.yel, letterSpacing: 6, textShadow: '6px 7px 0 rgba(5,10,30,0.92)'}}>+ 学会用 AI</div>
      </GlassCard>} /></Seq>

    <Audio src={staticFile('vo_full.mp3')} />
  </AbsoluteFill>
);

// D2 卡片底部的小提示，第 26.9 秒出现
const Hint: React.FC = () => {
  const {k} = useAbs(21.43);
  return <div style={{position: 'absolute', left: 56, bottom: 46, padding: '8px 22px', borderRadius: 10, border: `2px solid ${T.goldLine}`, fontFamily: CJK, fontWeight: 700, fontSize: 34, color: T.ink, opacity: k(26.9, 0.4)}}>这几分钟，建议你看完</div>;
};
