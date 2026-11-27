# public/ 放什么

这个目录不提交素材文件，每个项目自己放：

| 文件 | 内容 |
| --- | --- |
| `vo_full.mp3` | 完整配音（`HighEduTujian` / `HighEduDemo` 用） |
| `vo_elec.mp3` | 完整配音（`AiPowerDemo` 用） |
| `dh16_D1.mp4` … | 16:9 数字人片段（30fps，1920×1080） |
| `dh_elec_E1.mp4` … | `AiPowerDemo` 的数字人片段；没有时把示例里的 `DH_READY` 设为 false，自动用 `presenter.png` 占位 |
| `f_*.mp4`、`e_*.mp4` | 实拍素材（`tools/pexels_fetch.py` 下载后裁成 5 秒、1920×1080、30fps） |
| `presenter.png` | 主播定妆图，数字人没到位时做占位 |
| `s_*.mp4`、`doc_body.png` | 第一版示例 `HighEduDemo` 用的素材和文件截图 |

示例里用到的文件名以各自的 `.tsx` 为准。
