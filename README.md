# macOS 27 玻璃主题 · 我的插件

把 DeepSeek Harness 的界面重新绘制成 macOS 27（Liquid Glass）观感：低饱和渐变背景、悬浮毛玻璃面板、大圆角卡片、柔和投影，以及系统蓝 `#0071e3` 的 Apple 蓝色用户气泡。自 **v2.0.0** 起，同一个插件包里还整合了「我的插件」工作台，集中管理当前 profile 的已装插件。

A macOS 27 Liquid Glass visual theme for DeepSeek Harness: frosted floating panes on a soft low-saturation gradient, large rounded cards, gentle shadows, and Apple-blue `#0071e3` user bubbles. Since **v2.0.0** the same package also bundles the **My Plugins** workbench for managing the profile's installed plugins.

## 特性

- **玻璃材质**：整窗低饱和渐变；侧栏与主面板成为独立的圆角玻璃片；菜单、悬浮卡片、设置面板与对话框使用同一套磨砂材质。
- **系统蓝强调**：`#0071e3` 用于主按钮、开关、焦点环、选中的会话与标签，以及用户消息气泡。
- **聊天气泡**：用户消息为白色文字的系统蓝气泡，右下角收一个小圆角（`20px 20px 6px 20px`）；助手正文保持无气泡的轻盈排版。
- **问答气泡**：`ask_user_question` 的已作答批次复用了同一个蓝色用户气泡；其中的小标题、题干与答案统一改为白色层级字色，不再沿用浅色界面上的深灰标签色，在蓝底上清晰可读。
- **全局组件**：输入框、分段式标签页、插件卡片、设置页、自动化任务页、悬停预览卡和代码块都已重新调过圆角、描边与阴影。
- **0.4.0 内置插件页**：顶部「我的 / 插件市场」与详情页的「设置 / 概述 / 版本信息」标签采用分段控件；「我的」工作台的插件导航、搜索框、选中态、插件图标与版本信息卡片都使用同一套玻璃材质与系统蓝选中态。
- **内置「我的插件」工作台**：左侧边栏新增「我的插件」入口（位于「插件市场」与「自动化任务」之间），直接调用 DSH 插件管理器查看、安装、启停、更新和卸载当前 profile 的真实插件。
- **明暗双主题**：浅色与深色分别适配。
- **边界清晰**：主题的视觉部分只向页面注入一张样式表，不改动宿主 DOM、路由、快捷键或数据；只有「我的插件」页面会在你主动操作时通过 DSH 插件管理器写入当前 profile。

## 内置「我的插件」工作台

自 v2.0.0 起，原先独立的 `dsh-plugin-stack` 已整合进本主题，**无需另外安装**。启用主题后，左侧边栏会出现「我的插件」，点开即可：

- **插件库**：读取当前 profile 的真实组合包，显示组合包、已启用、可更新、异常四个统计；支持按 全部 / 可更新 / 已是最新 / 已停用 / 异常 筛选，以及搜索与排序。
- **中文名与短说明**：常见社区组合包在原名后追加中文名，并在卡片上显示不超过 20 字的中文说明；详情页保留原始说明全文。
- **详情**：查看简介、组合包声明的插件行及其运行阶段（运行中 / 启动失败 / 未挂载等）、来源与安装 spec、版本状态与上次检查时间；可在此启停或卸载组合包。
- **版本检查**：仅对 registry 来源的组合包查询是否有更新的兼容版本；支持自动与手动检查。
- **获取插件**：可从官方按需目录一键安装，也可以输入 npm 包名、Git 地址或本地路径，先检查再安装；pnpm 拦截构建脚本时会列出名单，由你点击「允许这些构建脚本并重试」后继续。
- **异常清理**：集中列出「加载失败」或「启动失败」的组合包，支持单个卸载或批量卸载（仅限可卸载项）。
- **安全边界**：在工作台里不能停用或卸载主题自身（`dsh-macos27-theme`），会提示改用左侧「插件」页；只读组合包不显示管理操作。
- **数据与状态**：所有数据来自 DSH 插件管理器的返回值，操作由插件管理器执行（含 pnpm、兼容性检查、回滚与诊断）；`localStorage` 只保存一个界面偏好 `dsh-plugin-stack.prefs.v2`（是否自动检查版本）。

> 从旧版（v1.x）或旧的独立 `dsh-plugin-stack` 升级：请禁用并卸载 `dsh-plugin-stack`，只保留本主题，避免出现两个「我的插件」入口。

## 安装

```sh
dsh plugin --profile desktop add github:wish00520-alt/dsh-macos27-theme
```

（`desktop` 换成你正在用的 profile 名称。）也可以在「插件」页或「插件市场」中搜索「macOS 27 玻璃主题」安装。安装后在 **插件 → 我的** 里启用「macOS 27 玻璃主题」即可，无需刷新；侧边栏随之出现「我的插件」。关闭同一个开关即可恢复原界面并隐藏「我的插件」。

卸载：

```sh
dsh plugin --profile desktop remove dsh-macos27-theme
```

## 适配

针对 DeepSeek Harness `0.4.0-rc.2` 的前端结构编写并适配了新版内置「插件」页（「我的」工作台、顶部页签、插件详情页与安装向导）。之后 DSH 升级如有新增组件或插件管理器接口变动，相关部分可能需要同步更新；欢迎提 issue 或 PR。

## 开发

- `theme.css`：主题本体（所有视觉改动都在这里）。
- `src/workbench.template.js`：整合进主题的「我的插件」页面源码（原 `dsh-plugin-stack` 的客户端实现，`SELF` 已改为 `dsh-macos27-theme`）。
- `src/workbench.css`：工作台自带的局部样式（全部使用 `ps-` 前缀）。
- `src/zh-copy.json`：组合包中文名与 ≤20 字短说明。
- `build.mjs`：读取 `theme.css` 与 `src/` 下的工作台源码，生成单一客户端模块 `client.js`（模块 id 仍为 `dsh-macos27-theme`，其 `apply` 同时注册主题样式与「我的插件」插槽）；改完源码后运行 `node build.mjs`。
- `index.js`：Host 侧空插件（本主题只需要 Client 侧）。
- `cordis.patch.yml`：把 `dsh-macos27-theme` 插入 profile 的补丁。
- `locale/`、`docs/DETAIL.md`、`icon.svg`：插件管理页展示用的标题、说明与图标。
- `assets/icon-180.png`：插件目录收录用的 180px 位图图标。
- `screenshots.json`：插件市场详情页展示的截图清单（指向 `preview/` 下的图片）。

## License

[MIT](./LICENSE)
