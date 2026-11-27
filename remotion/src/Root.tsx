import React from 'react';
import {Composition} from 'remotion';
import {Gallery, GALLERY_FRAMES} from './examples/Gallery';
import {HighEduDemo, HIGHEDU_FRAMES} from './examples/HighEduDemo';
import {Edu2, EDU2_FRAMES} from './examples/HighEduTujian';
import {Elec, ELEC_FRAMES} from './examples/AiPowerDemo';

export const Root: React.FC = () => (
  <>
    {/* 组件目录：不依赖任何素材，装好依赖就能预览 */}
    <Composition id="Gallery" component={Gallery} durationInFrames={GALLERY_FRAMES} fps={30} width={1920} height={1080} />
    {/* 图鉴版样片：严格按镜头编号剪（主图 + 素材快切 + 人像角标），需要先放素材，见 public/README.md */}
    <Composition id="HighEduTujian" component={Edu2} durationInFrames={EDU2_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="AiPowerDemo" component={Elec} durationInFrames={ELEC_FRAMES} fps={30} width={1920} height={1080} />
    {/* 第一版完整示例（146 秒），保留作对比 */}
    <Composition id="HighEduDemo" component={HighEduDemo} durationInFrames={HIGHEDU_FRAMES} fps={30} width={1920} height={1080} />
  </>
);
