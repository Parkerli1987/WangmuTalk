// 新样片：《AI 最缺的不是芯片，是电》约 49 秒
// 严格按「剪辑手法图鉴」：每个镜头标注图鉴编号；数字人未到时用主播静帧占位（DH_READY=false）
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {Seq, FPS, useAbs, Rise, T, CJK, DISP, NUMF, EN, SUBZ, Media} from '../components/base';
import {ARollWindow} from '../components/extra';
import {PipCircle, PunchIn, SideCards} from '../components/aroll';
import {Foot, Frame, BigNum} from '../components/broll';

export const ELEC_END = 49.45;
export const ELEC_FRAMES = Math.round(ELEC_END * FPS);
const SH = '6px 7px 0 rgba(5,10,30,0.92)';

// 数字人分段（整秒、≥4 秒），覆盖整段配音，方便全程挂角标
export const DH_SEGS = [
  {n: 'E1', a: 0.0, d: 6}, {n: 'E2', a: 5.6, d: 6}, {n: 'E3', a: 11.5, d: 6}, {n: 'E4', a: 16.8, d: 7},
  {n: 'E5', a: 23.3, d: 4}, {n: 'E6', a: 26.5, d: 6}, {n: 'E7', a: 31.7, d: 7}, {n: 'E8', a: 38.1, d: 4}, {n: 'E9', a: 41.6, d: 8},
];
const DH_READY = false;
// 给定时刻，返回该用哪段数字人、从第几帧开始
const dh = (t: number) => {
  if (!DH_READY) return {src: 'presenter.png', from: 0, seg: 0};
  let s = DH_SEGS[0];
  for (const x of DH_SEGS) if (x.a <= t + 0.01) s = x;
  return {src: `dh_elec_${s.n}.mp4`, from: Math.max(0, Math.round((t - s.a) * FPS)), seg: s.a};
};
// 占位提示（真数字人到了自动消失）
const Placeholder: React.FC = () => DH_READY ? null : (
  <div style={{position: 'absolute', right: 40, top: 36, padding: '6px 14px', borderRadius: 8, background: 'rgba(0,0,0,0.55)', fontFamily: CJK, fontSize: 22, color: '#ddd'}}>数字人占位</div>
);
// L1 圆形人像角标（数字人到位后按时间对口型）
const Pip: React.FC<{a: number; side?: 'left' | 'right'}> = ({a, side}) => {
  const d = dh(a);
  return <PipCircle start={a} clip={d.src} clipStart={DH_READY ? d.seg : a} at={a} side={side} />;
};
// L2 方形人像（图表段，左上）
const PipSquare: React.FC<{a: number}> = ({a}) => {
  const {k} = useAbs(a);
  const d = dh(a);
  const v = k(a, 0.35);
  return (
    <div style={{position: 'absolute', left: 46, top: 46, width: 230, height: 230, borderRadius: 14, overflow: 'hidden', opacity: v, border: '4px solid #F2F0EA', boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}}>
      <div style={{position: 'absolute', width: 960, height: 540, left: 115 - 470, top: 115 - 205}}><Media src={d.src} from={d.from} style={{width: 960, height: 540}} /></div>
    </div>
  );
};

// ---------- B3.2 素材 + 关键词划掉（“已经不是芯片了”） ----------
const NotChip: React.FC<{start: number}> = ({start}) => {
  const {k} = useAbs(start);
  const x = k(3.85, 0.4);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center'}}>
      <Rise v={k(2.2, 0.4)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 46, color: T.ink, letterSpacing: 4, textShadow: '0 2px 12px rgba(0,0,0,0.8)'}}>AI 现在最缺的</div></Rise>
      <div style={{position: 'relative', display: 'inline-block', marginTop: 10, opacity: k(3.0, 0.3)}}>
        <span style={{fontFamily: DISP, fontSize: 210, letterSpacing: 20, color: x > 0.5 ? '#9AA0AE' : T.ink, textShadow: SH}}>芯片</span>
        <div style={{position: 'absolute', left: -20, right: -20, top: '52%', height: 18, background: '#E5484D', borderRadius: 9, transform: `scaleX(${x})`, transformOrigin: 'left', boxShadow: '0 0 18px rgba(229,72,77,0.7)'}} />
      </div>
    </div>
  );
};

// ---------- B2.1 证据卡：报告出处（白卡 3D 飞入） ----------
const SourceCard: React.FC<{start: number}> = ({start}) => {
  const {k} = useAbs(start);
  const v = k(5.8, 0.6);
  return (
    <AbsoluteFill style={{perspective: 1800}}>
      <div style={{position: 'absolute', left: 960 - 520, top: 200, width: 1040, height: 460, borderRadius: 14, background: '#F7F7F4', boxShadow: '0 40px 100px rgba(0,0,0,0.6)', opacity: v,
        transform: `translateY(${(1 - v) * 140}px) rotateX(${8 + (1 - v) * 20}deg) rotateY(-6deg)`, padding: '54px 64px', boxSizing: 'border-box'}}>
        <div style={{fontFamily: EN, fontWeight: 700, fontSize: 26, letterSpacing: 6, color: '#2B4FB8'}}>INTERNATIONAL ENERGY AGENCY</div>
        <div style={{fontFamily: CJK, fontWeight: 700, fontSize: 44, color: '#1A2340', marginTop: 10}}>国际能源署 · 特别报告</div>
        <div style={{height: 3, background: '#E8C468', width: 120, margin: '30px 0'}} />
        <div style={{fontFamily: DISP, fontSize: 110, color: '#0B1638', letterSpacing: 6}}>《能源与人工智能》</div>
        <div style={{fontFamily: CJK, fontSize: 30, color: '#59607A', marginTop: 18}}>2025 年 4 月发布 · 基准情景</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- B1.4 折线图（3D 漂浮白卡 + 红色标注） ----------
const LineCard: React.FC<{start: number}> = ({start}) => {
  const {t, k} = useAbs(start);
  const v = k(17.0, 0.6);
  const draw = k(18.6, 2.2);
  const W = 1180, H = 560, L = 110, R = 80, TOP = 120, B = 80;
  const yrs = [2024, 2025, 2026, 2027, 2028, 2029, 2030];
  const X = (i: number) => L + (i / 6) * (W - L - R);
  const Y = (val: number) => TOP + (1 - val / 1000) * (H - TOP - B);
  const x0 = X(0), y0 = Y(415), x1 = X(6), y1 = Y(945);
  const xe = x0 + (x1 - x0) * draw, ye = y0 + (y1 - y0) * draw;
  const area = `M ${x0} ${Y(0)} L ${x0} ${y0} L ${xe} ${ye} L ${xe} ${Y(0)} Z`;
  const pt945 = k(20.96, 0.35);
  const ann = k(19.2, 0.5);
  return (
    <AbsoluteFill style={{perspective: 2000}}>
      <div style={{position: 'absolute', left: 960 - W / 2 + 60, top: 110, width: W, height: H, borderRadius: 16, background: '#FBFBF8', boxShadow: '0 50px 120px rgba(0,0,0,0.65)', opacity: v,
        transform: `rotateY(${-14 + 6 * k(21, 1.5)}deg) rotateX(6deg) translateY(${(1 - v) * 100}px)`}}>
        <div style={{position: 'absolute', left: 40, top: 28, fontFamily: CJK, fontWeight: 700, fontSize: 34, color: '#1A2340'}}>全球数据中心用电量（太瓦时）</div>
        <div style={{position: 'absolute', right: 40, top: 36, fontFamily: CJK, fontSize: 22, color: '#7A8099'}}>国际能源署 · 基准情景</div>
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
          {[0, 250, 500, 750, 1000].map((g) => <line key={g} x1={L} x2={W - R} y1={Y(g)} y2={Y(g)} stroke="#E6E8EF" strokeWidth={2} />)}
          {yrs.map((y, i) => <text key={y} x={X(i)} y={H - 34} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={24} fill="#7A8099">{y}</text>)}
          <defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7A45D8" stopOpacity="0.45" /><stop offset="1" stopColor="#7A45D8" stopOpacity="0.02" /></linearGradient></defs>
          <path d={area} fill="url(#ga)" />
          <line x1={x0} y1={y0} x2={xe} y2={ye} stroke="#5B3CC4" strokeWidth={7} strokeLinecap="round" strokeDasharray="2 14" />
          <circle cx={x0} cy={y0} r={12} fill="#5B3CC4" opacity={v} />
          <circle cx={x1} cy={y1} r={14 * pt945} fill="#E5484D" />
        </svg>
        <div style={{position: 'absolute', left: x0 - 60, top: y0 - 92, fontFamily: NUMF, fontWeight: 800, fontSize: 56, color: '#1A2340', opacity: v}}>415</div>
        <div style={{position: 'absolute', left: x1 - 210, top: y1 + 18, fontFamily: NUMF, fontWeight: 800, fontSize: 68, color: '#E5484D', opacity: pt945, transform: `scale(${1.2 - 0.2 * pt945})`}}>945</div>
        <div style={{position: 'absolute', left: (x0 + x1) / 2 - 170, top: Y(560) - 20, opacity: ann, transform: `translateY(${(1 - ann) * 20}px) rotate(-8deg)`, padding: '10px 24px', background: '#E5484D', borderRadius: 10, fontFamily: DISP, fontSize: 48, color: '#fff', letterSpacing: 4, boxShadow: '0 10px 24px rgba(229,72,77,0.4)'}}>× 2.3 翻一倍还多</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- B1.8 多指标数字牌 + 比较号，压暗聚焦 ----------
const Compare: React.FC<{start: number}> = ({start}) => {
  const {k} = useAbs(start);
  const a = k(23.4, 0.45), b = k(24.3, 0.45), gt = k(25.1, 0.35), dimB = k(25.6, 0.5);
  const tile = (x: number, v: number, dim: number, top: string, big: React.ReactNode, sub: string, gold: boolean) => (
    <div style={{position: 'absolute', left: x, top: 220, width: 640, height: 440, borderRadius: 20, opacity: v * (1 - 0.5 * dim), transform: `translateY(${(1 - v) * 50}px) scale(${1 - 0.06 * dim})`, filter: `brightness(${1 - 0.4 * dim})`,
      background: gold ? 'linear-gradient(160deg, rgba(43,79,184,0.96), rgba(13,30,90,0.96))' : 'linear-gradient(160deg, rgba(70,76,92,0.95), rgba(36,40,52,0.95))',
      border: `3px solid ${gold ? '#E8C468' : 'rgba(210,214,224,0.5)'}`, boxShadow: '0 30px 70px rgba(0,0,0,0.55)', textAlign: 'center'}}>
      <div style={{marginTop: 46, fontFamily: CJK, fontWeight: 700, fontSize: 40, color: T.ink}}>{top}</div>
      <div style={{marginTop: 34, fontFamily: NUMF, fontWeight: 800, fontSize: 150, color: gold ? T.yel : '#E4E6EC', textShadow: SH, lineHeight: 1}}>{big}</div>
      <div style={{marginTop: 30, fontFamily: CJK, fontSize: 32, color: '#C9CEDC'}}>{sub}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      {tile(200, a, 0, '2030 · 全球数据中心', '945', '太瓦时 / 年', true)}
      {tile(1080, b, dimB, '今天 · 日本全国', <span style={{fontFamily: DISP}}>日本</span>, '一整个国家一年的用电', false)}
      <div style={{position: 'absolute', left: 900, top: 340, width: 120, textAlign: 'center', fontFamily: NUMF, fontWeight: 800, fontSize: 170, color: '#E5484D', opacity: gt, transform: `scale(${1.4 - 0.4 * gt})`, textShadow: '0 0 30px rgba(229,72,77,0.6)'}}>&gt;</div>
    </AbsoluteFill>
  );
};

// ---------- 主图 B5.3：电从哪来 → 数据中心（两次出现，状态按绝对时间推进） ----------
const FlowMain: React.FC<{start: number}> = ({start}) => {
  const {t, k} = useAbs(start);
  const R = k(31.9, 0.5);           // 右卡：微软数据中心
  const L = k(31.6, 0.5);           // 左卡（第一次是“？”）
  const named = t >= 38.1;          // 第二次出现时揭晓三里岛
  const deal = k(33.3, 0.45);       // 20 年协议
  const restart = k(38.3, 0.5);     // 关停 → 重启
  const flow = k(39.4, 0.8);        // 电流过去
  const dash = -((t * 60) % 40);
  const card = (x: number, v: number, title: React.ReactNode, sub: React.ReactNode, gold: boolean) => (
    <div style={{position: 'absolute', left: x, top: 230, width: 520, height: 380, borderRadius: 18, opacity: v, transform: `translateY(${(1 - v) * 40}px)`,
      background: gold ? 'linear-gradient(160deg, #2B4FB8, #0D1E5A)' : 'linear-gradient(160deg, #3A3F4E, #20232C)', border: `3px solid ${gold ? '#E8C468' : 'rgba(210,214,224,0.45)'}`, boxShadow: '0 30px 70px rgba(0,0,0,0.55)', textAlign: 'center'}}>
      {title}{sub}
    </div>
  );
  return (
    <AbsoluteFill style={{perspective: 2200}}>
      <AbsoluteFill style={{transform: 'rotateX(16deg)', transformOrigin: '50% 60%'}}>
        {card(200, L,
          named ? <div style={{marginTop: 70, fontFamily: DISP, fontSize: 84, color: T.ink, letterSpacing: 4}}>三里岛<br />核电站</div>
                : <div style={{marginTop: 70, fontFamily: NUMF, fontWeight: 800, fontSize: 170, color: '#9AA0AE'}}>?</div>,
          named ? <div style={{marginTop: 24, display: 'inline-block', padding: '8px 22px', borderRadius: 10, fontFamily: CJK, fontWeight: 700, fontSize: 34,
            background: restart > 0.5 ? '#2FB36D' : '#5A5F6E', color: '#fff'}}>{restart > 0.5 ? '✓ 重新开机' : '已关停'}</div>
                : <div style={{marginTop: 10, fontFamily: CJK, fontSize: 32, color: '#AEB3C2'}}>电从哪来？</div>, false)}
        {card(1200, R,
          <div style={{marginTop: 70, fontFamily: DISP, fontSize: 84, color: T.yel, letterSpacing: 4, textShadow: SH}}>微软<br />数据中心</div>,
          <div style={{marginTop: 20, fontFamily: CJK, fontSize: 32, color: '#D8DEF2'}}>要 24 小时稳定供电</div>, true)}
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={730} y1={420} x2={1190} y2={420} stroke={flow > 0 ? '#F2C24E' : 'rgba(220,224,235,0.6)'} strokeWidth={10} strokeDasharray="22 18" strokeDashoffset={dash} opacity={Math.max(R, 0.001)} />
          <path d="M 1170 395 L 1200 420 L 1170 445" fill="none" stroke={flow > 0 ? '#F2C24E' : 'rgba(220,224,235,0.6)'} strokeWidth={10} strokeLinecap="round" opacity={R} />
          {flow > 0 && [0, 1, 2].map((i) => {
            const p = ((t * 0.9 + i / 3) % 1);
            return <circle key={i} cx={730 + 460 * p} cy={420} r={14} fill="#FFE28A" opacity={flow} style={{filter: 'drop-shadow(0 0 10px #FFD24E)'}} />;
          })}
        </svg>
        <div style={{position: 'absolute', left: 760, top: 300, width: 400, textAlign: 'center', opacity: deal, transform: `translateY(${(1 - deal) * 20}px)`}}>
          <span style={{display: 'inline-block', padding: '10px 26px', borderRadius: 12, background: '#E8C468', fontFamily: DISP, fontSize: 46, color: '#0B1638', letterSpacing: 3}}>20 年购电协议</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- B4.2 名牌：地点介绍 ----------
const NameTag: React.FC<{start: number}> = ({start}) => {
  const {k} = useAbs(start);
  const v = k(35.2, 0.45);
  return (
    <div style={{position: 'absolute', left: 320, top: 1080 - SUBZ - 200, opacity: v, transform: `translateX(${(1 - v) * -40}px)`, display: 'flex', gap: 0, borderRadius: 12, overflow: 'hidden', boxShadow: '0 14px 34px rgba(0,0,0,0.5)'}}>
      <div style={{width: 12, background: '#E8C468'}} />
      <div style={{background: 'rgba(10,20,50,0.88)', padding: '16px 34px 18px 24px'}}>
        <div style={{fontFamily: EN, fontWeight: 600, fontSize: 20, letterSpacing: 4, color: T.sub}}>THREE MILE ISLAND · USA</div>
        <div style={{fontFamily: DISP, fontSize: 64, color: T.ink, letterSpacing: 4, marginTop: 4}}>美国 · 三里岛核电站</div>
        <div style={{fontFamily: CJK, fontSize: 28, color: '#C9CEDC', marginTop: 4}}>1 号机组 · 2019 年因经济原因关停</div>
      </div>
    </div>
  );
};

// ---------- A4 人缩进窗口 + 右侧结论 ----------
const Conclude: React.FC<{start: number}> = ({start}) => {
  const {k} = useAbs(start);
  const d = dh(start);
  return (
    <ARollWindow start={start} clip={d.src} clipFrom={d.from} shrinkAt={start + 0.05} side="left">
      <div style={{position: 'absolute', left: 1180, top: 210, width: 680}}>
        <Rise v={k(41.8)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 54, color: T.ink}}>说白了</div></Rise>
        <Rise v={k(42.75)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 54, color: T.ink, marginTop: 16}}>AI 的下半场，比的是</div></Rise>
        <div style={{marginTop: 34, opacity: k(44.6, 0.35), transform: `scale(${1.15 - 0.15 * k(44.6, 0.35)})`, transformOrigin: 'left center', display: 'inline-block', padding: '18px 36px', borderRadius: 16, border: `3px solid ${T.gold}`, background: 'rgba(18,41,92,0.92)'}}>
          <div style={{fontFamily: DISP, fontSize: 96, letterSpacing: 6, color: T.yel, textShadow: SH}}>谁手里有电</div>
        </div>
      </div>
    </ARollWindow>
  );
};

// ---------- B4.1 章节标题：暗色素材上由模糊变清晰 ----------
const ChapterTitle: React.FC<{start: number}> = ({start}) => {
  const {t, k} = useAbs(start);
  const v = k(46.5, 0.9);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: SUBZ}}>
      <div style={{textAlign: 'center', opacity: v, filter: `blur(${(1 - v) * 18}px)`}}>
        <div style={{fontFamily: CJK, fontWeight: 700, fontSize: 40, letterSpacing: 16, color: '#E8C468'}}>第 一 章</div>
        <div style={{fontFamily: DISP, fontSize: 170, letterSpacing: 18, color: T.ink, textShadow: '0 6px 30px rgba(0,0,0,0.7)', marginTop: 10}}>一度电的账</div>
        <div style={{fontFamily: EN, fontWeight: 600, fontSize: 26, letterSpacing: 10, color: T.sub, marginTop: 14}}>CHAPTER 1 · THE POWER BILL</div>
      </div>
    </AbsoluteFill>
  );
};

export const Elec: React.FC = () => {
  const p0 = dh(0), p1 = dh(4.84), p2 = dh(26.65);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A1 全屏口播 */}
      <Seq a={0} b={1.88}><PunchIn start={0} clip={p0.src} clipFrom={p0.from} small={{text: '你可能没想到', at: 0.4}} punchAt={99} word="" /><Placeholder /></Seq>
      {/* B3.2 素材 + 关键词划掉 */}
      <Seq a={1.88} b={4.84}><Foot clip="e_gpu3.mp4" dim={0.5} /><NotChip start={1.88} /></Seq>
      {/* A3 推近 + 花字 */}
      <Seq a={4.84} b={5.72}><PunchIn start={4.84} clip={p1.src} clipFrom={p1.from} punchAt={4.84} word="缺电" /><Placeholder /></Seq>
      {/* B2.1 证据卡 */}
      <Seq a={5.72} b={7.99}><Foot clip="e_pylon1.mp4" dim={0.55} /><SourceCard start={5.72} /></Seq>
      {/* B1.1 大数字：叠层不动，底下素材快切 */}
      <Seq a={7.99} b={10.2}><Foot clip="e_server1.mp4" /></Seq>
      <Seq a={10.2} b={12.6}><Foot clip="e_server2.mp4" /></Seq>
      <Seq a={12.6} b={14.8}><Foot clip="e_grid1.mp4" /></Seq>
      <Seq a={14.8} b={16.92}><Foot clip="e_city2.mp4" /></Seq>
      <Seq a={7.99} b={16.92}><BigNumChip start={7.99} /></Seq>
      {/* B1.4 3D 漂浮白卡折线 + L2 方形人像 */}
      <Seq a={16.92} b={23.38}><Foot clip="e_server2.mp4" dim={0.75} /><LineCard start={16.92} /><PipSquare a={16.92} /></Seq>
      {/* B1.8 数字牌对比 + 压暗聚焦 */}
      <Seq a={23.38} b={26.65}><Foot clip="e_city2.mp4" dim={0.7} /><Compare start={23.38} /></Seq>
      {/* A2 两侧道具卡 */}
      <Seq a={26.65} b={31.57}>
        <SideCards start={26.65} clip={p2.src} clipFrom={p2.from}
          left={{kicker: '一边抢', title: '显卡', sub: '算力', at: 28.25, tone: 'gray', mark: 'x'}}
          right={{kicker: '一边抢', title: '电厂', sub: '电力', at: 30.4, tone: 'gold'}} dimLeftAt={30.7} />
        <Placeholder />
      </Seq>
      {/* B5.3 主图（第一次） */}
      <Seq a={31.57} b={34.76}><Foot clip="e_plant1.mp4" dim={0.8} /><FlowMain start={31.57} /></Seq>
      {/* B3.2 实拍 + B4.2 名牌 */}
      <Seq a={34.76} b={36.45}><Foot clip="e_tower1.mp4" dim={0.3} /></Seq>
      <Seq a={36.45} b={38.14}><Foot clip="e_tower2.mp4" dim={0.3} /></Seq>
      <Seq a={34.76} b={38.14}><NameTag start={34.76} /></Seq>
      {/* B5.3 主图（第二次，揭晓 + 供电） */}
      <Seq a={38.14} b={41.5}><Foot clip="e_plant1.mp4" dim={0.8} from={90} /><FlowMain start={38.14} /></Seq>
      {/* A4 人缩进窗口 + 结论 */}
      <Seq a={41.5} b={46.1}><Conclude start={41.5} /><Placeholder /></Seq>
      {/* B4.1 章节标题 */}
      <Seq a={46.1} b={ELEC_END}><Foot clip="e_pylon3.mp4" dim={0.65} /><ChapterTitle start={46.1} /></Seq>

      {/* L1 圆形人像角标：素材 / 图卡段常驻 */}
      <Seq a={1.88} b={4.84}><Pip a={1.88} /></Seq>
      <Seq a={5.72} b={16.92}><Pip a={5.72} /></Seq>
      <Seq a={23.38} b={26.65}><Pip a={23.38} /></Seq>
      <Seq a={31.57} b={41.5}><Pip a={31.57} /></Seq>

      <Audio src={staticFile('vo_elec.mp3')} />
    </AbsoluteFill>
  );
};

// 大数字 + “占全球 1.5%” 小标签
const BigNumChip: React.FC<{start: number}> = ({start}) => {
  const {k} = useAbs(start);
  const c = k(15.3, 0.4);
  return (
    <AbsoluteFill>
      <BigNum start={start} label="2024 · 全球数据中心一年用电" labelAt={8.1} to={415} unit="太瓦时" at={11.65} source="国际能源署 IEA" top={250} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', opacity: c, transform: `translateY(${(1 - c) * 20}px)`}}>
        <span style={{display: 'inline-block', padding: '10px 30px', borderRadius: 12, background: 'rgba(232,196,104,0.95)', fontFamily: CJK, fontWeight: 700, fontSize: 42, color: '#0B1638'}}>≈ 全球用电的 1.5%</span>
      </div>
    </AbsoluteFill>
  );
};
