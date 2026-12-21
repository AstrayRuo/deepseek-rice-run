# 鲸鱼娘快跑 · 白饭大逃亡

基于 Three.js 和 Vite 的三轨跑酷游戏。首页可在大肥鱼和大大肥鱼之间切换，拖动模型可旋转预览。
<img width="1266" height="1400" alt="游戏截图" src="https://github.com/user-attachments/assets/6e1a4a19-015f-417a-bf72-30756b3856aa" />
## Windows 一键启动

先完整解压，再双击根目录的 `启动游戏.cmd`。浏览器会自动打开。游玩时保留启动窗口，退出时关闭窗口即可。

启动器优先使用随包提供的运行环境，其次使用本机 Node.js 20 及以上版本。首次在缺少运行环境的电脑上运行源码包时，启动器会从 Node.js 官网下载 Windows x64 的 Node.js v24.19.0，校验 SHA-256 后缓存到当前用户目录。使用 win-x64 试玩包可直接离线运行。

一键版将昵称和成绩写入 `%LOCALAPPDATA%\deepseek-rice-run\events.ndjson`。排行榜仅限本机。换浏览器时可以用相同昵称找回本机成绩。

## 开发模式

在项目根目录使用 Node.js 22.12+ 或 Node.js 24 和 npm。首次运行先安装依赖。

```sh
npm ci
npm ci --prefix backend
```

在第一个终端启动本地昵称和排行榜服务。

```sh
node backend/dev.mjs
```

在第二个终端启动前端。

```sh
npm run dev -- --port 5173 --strictPort
```

用浏览器打开 [本地游戏](http://127.0.0.1:5173/)。昵称账号和成绩保存在运行后生成的 `backend/data/events.ndjson` 中。登录只需昵称。使用同一台服务器的玩家共享排行榜。

## 测试与构建

```sh
npm test
npm run build
npm run build:play
```

`npm run build:play` 更新一键版的 `play/` 目录。修改前端源码后运行一次此命令即可更新启动器加载的版本。启动器会同时读取 `public/` 中的模型与音频。

`npm run build` 生成网站静态文件 `dist/`。昵称注册、登录和排行榜需要后端服务。开发环境通过 Vite 将 `/api` 转发到本机 8787 端口，正式构建的接口地址在 `src/ranking-config.js`。独立部署时需同时配置接口地址、站点根路径和后端允许的来源。详见 [后端说明](backend/README.md)。

## 玩法

- 方向键或 WASD 控制换道、跳跃和下滑，空格跳跃，P 或 Escape 暂停。手机支持滑动和触控按钮。
- 每局从 10 个开局中选一个，之后 16 个预设路段按轮洗牌。每段 160 米。
- 撞到车身会回弹，护盾可抵挡一次撞击，最多存 3 个。吸铁石持续 10 秒，自动吸取附近的白饭、银币和铁盆。
- 距离榜和白饭榜分别记录个人最远距离与单局最多白饭。

## 素材说明

- 经典鲸鱼娘由水原镜制作，耶栗Yaki 负责 MMD 转换绑定。见 [原模型说明](public/models/MODEL-NOTICE.txt)。
- 鲸尾女仆源自 [xxxxxxur 的 DeepSeek Blender 模型](https://github.com/xxxxxxur/deepseek-blender-model)，已转换为 GLB，适配游戏动作并渲染选角头像。其改编素材沿用 CC BY-NC-SA 4.0，见 [模型说明](public/models/whale-maid-NOTICE.txt)。
- 原地图实验所用源码的 [来源与说明](docs/ganesan-map-source.md) 和 [MIT 许可](public/licenses/ganesan-run-MIT.txt) 随项目提供。
- 音频、角色模型和其他第三方资源各自适用其原有授权。背景音乐为《おさんぽ、ビーロボ三悪》和《大肥鱼 · Let Me Go》。
