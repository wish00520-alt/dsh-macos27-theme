# macOS 27 玻璃主题 · dsh-macos27-theme

把 DeepSeek Harness 的界面重新绘制成 macOS 27（Liquid Glass）观感：低饱和渐变背景、悬浮毛玻璃面板、大圆角卡片、柔和投影，以及系统蓝 `#0071e3` 的 Apple 蓝色用户气泡。

A macOS 27 Liquid Glass visual theme for DeepSeek Harness: frosted floating panes on a soft low-saturation gradient, large rounded cards, gentle shadows, and Apple-blue `#0071e3` user bubbles. Pure CSS — no DOM, router or logic changes.

## 特性

- **玻璃材质**：整窗低饱和渐变；侧栏与主面板成为独立的圆角玻璃片；菜单、悬浮卡片、设置面板与对话框使用同一套磨砂材质。
- **系统蓝强调**：`#0071e3` 用于主按钮、开关、焦点环、选中的会话与标签，以及用户消息气泡。
- **聊天气泡**：用户消息为白色文字的系统蓝气泡，右下角收一个小圆角（`20px 20px 6px 20px`）；助手正文保持无气泡的轻盈排版。
- **全局组件**：输入框、分段式标签页、插件卡片、设置页、自动化任务页、悬停预览卡和代码块都已重新调过圆角、描边与阴影。
- **明暗双主题**：浅色与深色分别适配。
- **保持原有行为**：只向页面注入一张样式表；DOM 结构、路由、快捷键、数据与交互逻辑均未改动。关闭插件即恢复原界面。

## 安装

```sh
dsh plugin --profile desktop add github:wish00520-alt/dsh-macos27-theme
```

（`desktop` 换成你正在用的 profile 名称。）安装后在 **插件 → 已安装插件** 里启用「macOS 27 玻璃主题」即可，无需刷新。关闭同一个开关即可恢复原界面。

卸载：

```sh
dsh plugin --profile desktop remove dsh-macos27-theme
```

## 适配

针对 DeepSeek Harness `0.3.0-rc.5` 的前端结构编写。之后 DSH 升级如有新增组件，该部分可能回退成默认外观；欢迎提 issue 或 PR。

## 开发

- `theme.css`：主题本体（所有视觉改动都在这里）。
- `build.mjs`：读取 `theme.css`，生成客户端模块 `client.js`；改完 CSS 后运行 `node build.mjs`。
- `index.js`：Host 侧空插件（本主题只需要 Client 侧）。
- `cordis.patch.yml`：把 `dsh-macos27-theme` 插入 profile 的补丁。
- `locale/`、`docs/DETAIL.md`、`icon.svg`：插件管理页展示用的标题、说明与图标。
- `assets/icon-180.png`：插件目录收录用的 180px 位图图标。

## License

[MIT](./LICENSE)
