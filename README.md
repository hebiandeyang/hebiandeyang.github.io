# 河边的羊 · 个人网站（GitHub Pages 重构版）

`hebiandeyang.github.io` 的多板块静态站重构版。整站无需后端与数据库，由 **静态 HTML + CSS + JS + JSON 配置** 构成，可直接部署到 GitHub Pages。

## 板块与页面

| 板块 | 页面 | 内容 |
| --- | --- | --- |
| 首页 | `index.html` | 介绍「这个网站是什么」+ 网站都有什么内容 |
| 点播 | `aod.html` | 电台节目回放入口（每个电台有二级子页，见下） |
| 戊城 | `fccf.html` | 虚构城市「戊城」合作组织档案：戊城介绍、戊城日志、城市风采、媒体引流二维码 |
| 下载 | `dload.html` | 对应仓库 `download/` 目录的资料，按 文档 / 图片 / 音频 / 工具 / 资源包 分类 |

**点播二级子页**（每个电台一个子页，含三级节目分组与四级播放/下载）：

| 电台 | 子页 | 配置 |
| --- | --- | --- |
| 禾听 | `aod/vmgradio/index.html` | `data/stations/vmgradio.json` |
| 回南广播公司 | `aod/hrtvradio/index.html` | `data/stations/hrtvradio.json` |
| 延庆人民广播电台 | `aod/yqfm/index.html` | `data/stations/yqfm.json` |

## 目录结构

```
hebiandeyang-site/
├── index.html / aod.html / fccf.html / dload.html   # 四个一级板块页面
├── aod/vmgradio/ hrtvradio/ yqfm/                   # 点播二级电台子页（节目列表）
├── css/style.css        # 共享样式（现代、响应式、移动优先）
├── js/site.js           # 共享脚本：配置加载 + 导航/页脚渲染
├── js/station.js        # 电台子页渲染脚本
├── data/
│   ├── site.json        # 站点信息、导航、首页文案、页脚
│   ├── aod.json         # 点播电台列表 + 其他点播外链
│   ├── fccf.json        # 戊城介绍 / 日志 / 城市 / 媒体二维码
│   ├── dload.json       # 下载文件清单与分类
│   └── stations/        # 各电台的节目清单（vmgradio / hrtvradio / yqfm）
└── assets/              # 图片素材（二维码、封面等，按需放入）
```

## 如何部署到 GitHub Pages

1. 把本目录内的**所有文件**复制到你仓库根目录（`hebiandeyang/hebiandeyang.github.io`）。
2. 推送后，仓库 Settings → Pages → Source 选 `main` 分支根目录即可。
3. 访问 `https://hebiandeyang.github.io/` 查看。
4. **不要把 `_shots/` 目录提交**（那是自检截图产物，已用 `.gitignore` 排除）。

## 如何更新内容（不改 HTML，只改配置）

所有内容都放在 `data/*.json`，改动后推送即可，页面会自动读取：

- **改首页文案 / 导航 / 页脚** → 编辑 `data/site.json`
- **加点播电台** → 在 `data/aod.json` 的 `radios` 数组里加一项（`name` 显示名、`en` 英文名、`page` 指向 `aod/` 下对应静态页）
- **加其他点播外链** → 编辑 `data/aod.json` 的 `others` 数组
- **改电台节目** → 编辑 `data/stations/<电台>.json` 的 `groups[].programs`（`title` 节目名、`time` 时段、`cycle` 周期、`dur` 时长、`desc` 简介、`audio` 音频地址；`audio` 支持 mp3/m4a/aac 等，填入后即可在线播放与下载，留空则显示「待补充」）
- **改戊城介绍 / 日志 / 城市** → 编辑 `data/fccf.json` 的 `intro` / `logs` / `cities`
- **加戊城媒体二维码** → 把二维码图放进 `assets/`，并在 `data/fccf.json` 的 `media` 里填写 `qr`（图片路径）和 `url`（平台链接）；未填写时页面显示装饰性占位
- **增删下载文件** → 编辑 `data/dload.json` 的 `files` 数组（`name` 为文件名，`cat` 为分类 key），链接自动指向仓库 `download/` 目录

> 提示：`aod.json` 中的电台 `page` 路径目前按 `aod/vmgradio/`、`aod/hrtvradio/`、`aod/yqfm/` 三个子目录填写，请按你仓库里实际目录名调整。

## 本地预览

直接用浏览器打开 `index.html` 即可（此时使用页面内联的兜底数据，功能与效果一致）；部署到 GitHub 后自动读取 `data/*.json` 的正式配置。

## 说明

- 代码与图片均为可编辑的静态资源，保留全部编辑更新权限。
- 样式为现代响应式设计：桌面多栏、移动端单栏堆叠，支持深色顶栏导航与声波主题装饰。
