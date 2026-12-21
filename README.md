# dsh-arc-hub · 弧梦中枢（旧版兼容入口）v0.2.0

> ⭐ 如果这个插件帮你省了时间，欢迎在 [GitHub 点个 Star](https://github.com/499596849-jpg/dsh-arc-hub)；AI 安装代理请看 [AGENTS.md](AGENTS.md) 与 [INSTALL_AI.md](INSTALL_AI.md)。

> [English](README.en.md) | 中文

旧版 `dsh-arc-hub` 指向 `ArcDreamHub :8799` 与加密海拉人设；**0.2.0 起改为 XINHU 数字中枢 1.0.5+ 的兼容入口**，装好即用、零配置、中英双语设置页，与数字中枢 / 互通桥 / 通用聊天插件共用同一 Hub、共用记忆与人格卡。

## 它现在是什么

- **兼容入口**：保留 `arc_hub_status` / `arc_hub_persona` / `arc_hub_mode` / `arc_hub_search` / `arc_hub_open_dir` 五个工具，全部重定向到新 Hub（默认 `http://127.0.0.1:4787`）与共用人格卡。
- **不再需要**：旧的加密海拉人设、DPAPI 密钥、8799 端口、独立 ArcDream Hub 主程序。
- **不再注入海拉人格锚点**：聊天人格由 `dsh-arc-bridge` 的蓝色小肥鱼负责，避免两套人格打架。
- **设置页「弧梦中枢 / Arc Hub」**：DSH 设置 + 侧栏入口；中英双语随 DSH 语言切换；一键打开数字中枢 / 记忆区 / 互通桥。

## 自动探测（小白零配置）

- Hub：`%DSH_HOME%/xinhu-hub`（1.0.5+，4787）；没有时回退 `D:\deepseek\ArcDreamHub`（8799）。
- 共用记忆：`DEEPSEEK_SHARED_MEMORY_DB` → `G:\DeepSeek-Douyin\memory\shared.sqlite` → `%DSH_HOME%/douyin-browser/...`。
- 人格卡：`ARC_BRIDGE_PERSONA_CARD` → 共用记忆同目录 `persona/role-card.md` → 伪人插件目录。
- 工作区：`ARC_BRIDGE_WORKSPACE_ROOT` → `D:\deepseek\工作区` → 当前目录。

## 安装

1. 下载 `dsh-arc-hub-0.2.0.zip`，解压得到 `dsh-arc-hub/` 目录；
2. DSH 插件管理安装该目录（旧版先卸载）；
3. 同时装好 **数字中枢 1.0.5+ / 互通桥 0.2.0+ / 通用聊天插件 2.2.0+ / 伪人插件 1.5.2+**；
4. 重启 DSH：设置里出现「数字中枢」「互通桥」「通用聊天插件」「弧梦中枢」「刷抖音」。

## 三个软件互通说明

- **数字中枢** `dsh-xinhu-hub` 1.0.5+：本插件直接读它的 `/api/status`、`/api/search`；共用 `hub-v0922.sqlite`。
- **互通桥** `dsh-arc-bridge` 0.2.0+：共用同一 Hub 地址、共用记忆库、人格卡；`arc_hub_search` 与 `bridge_search` 同一份索引。
- **通用聊天插件** `dsh-arc-fishperson` 2.2.0+：共用同一张人格卡与 `shared.sqlite`；`arc_hub_persona` 读到的就是它用的人格卡。

## 权限与边界

- 只访问本机 Hub 与只读人格卡；不修改人设、不写记忆、不读 DSH 会话/账号/密钥。
- 打开目录仅允许工作区或数字中枢目录内路径。

## License

MIT
