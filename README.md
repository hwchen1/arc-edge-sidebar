# Arc Edge Sidebar

> Chrome 全屏沉浸浏览伴侣：在网页最左边缘提供类似 Arc 浏览器的毛玻璃自动隐藏侧边栏，支持 Chrome 原生标签分组同步与拖拽排序。

[![Download Extension](https://img.shields.io/badge/下载插件-arc--edge--sidebar--v1.0.0.zip-4285F4?style=for-the-badge)](https://github.com/hwchen1/arc-edge-sidebar/releases/latest/download/arc-edge-sidebar-v1.0.0.zip)

## ✨ 主要特性

- **内置多窗口独立完全全屏（无需第三方全屏插件）**：点击工具栏插件图标或按 `Shift + Command + F`（`⇧⌘F`）即可让当前 Chrome 窗口进入无工具栏的完全全屏，支持**多个 Chrome 窗口同时独立全屏**互不干扰；普通窗口与 macOS 普通全屏（带顶部栏）自动静默，鼠标贴最左边缘 0ms 瞬间滑出，移出即刻收起。
- **Chrome 原生 GM3 白天 / 黑夜主题**：自动跟随 Chrome 与系统明暗主题（支持在侧边栏顶部一键切换 `跟随系统` / `白天` / `黑夜`）；标签分组采用不透明深色 Chrome 原生分组色 + 白色文字，清晰醒目。
- **Chrome 原生标签分组双向同步 + 跨窗口共享分组（Arc 风格）**：支持展开/折叠分组、分组内新建标签、行内重命名与 9 色切换、一键解散分组及「按域名自动分组」；按 `⌘ + N` 新建窗口后，侧边栏自动实时同步显示其他窗口的所有标签分组（不重复占内存），点击标签直接在当前窗口打开，右侧快捷按钮可一键跳去原窗口或把标签拉到当前窗口。
- **拖拽自由排序**：支持拖动标签上下调序、拖进/拖出分组、拖动整个分组调序、固定标签左右调序，全部实时同步到 Chrome 原生标签栏。
- **内置网址 / 搜索栏**：实时联想已打开标签、书签和历史记录；右侧自带一键复制当前网址按钮；`Enter` 当前页打开，`⌘ + Enter` 新标签打开。
- **自动避让视频全屏**：在 YouTube、B 站等全屏看视频时自动静默，不误触。

## 📥 下载与安装

1. 点击直接下载最新版本：**[arc-edge-sidebar-v1.0.0.zip](https://github.com/hwchen1/arc-edge-sidebar/releases/latest/download/arc-edge-sidebar-v1.0.0.zip)**（或前往 [Releases 页面](https://github.com/hwchen1/arc-edge-sidebar/releases)）
2. 解压得到 `arc-edge-sidebar` 文件夹
3. 在 Chrome 地址栏打开 `chrome://extensions/`
4. 打开右上角 **「开发者模式」**
5. 点击 **「加载已解压的扩展程序」**，选择解压后的文件夹（或直接拖进扩展页）

## 🚀 推荐用法（macOS 全面屏体验）

1. 在任意 Chrome 窗口中**点击工具栏的 Arc Edge Sidebar 图标**，或直接按 **`Shift + Command + F`**（`⇧⌘F`）进入无工具栏的完全全屏（支持同时把多个 Chrome 窗口各自进入完全全屏，互不冲突）
2. 鼠标贴到**屏幕最左侧边缘**即可滑出侧边栏操作所有标签页、分组与网址
3. 再次按 **`Shift + Command + F`** 或点击侧边栏右上角全屏图标即可退出完全全屏，自动还原之前的窗口状态

## ⌨️ 快捷键

可在 `chrome://extensions/shortcuts` 中自定义：

| 快捷键 | 功能 |
| :--- | :--- |
| `Shift + Command + F`（Windows: `Ctrl + Shift + F`） | 切换当前 Chrome 窗口的完全全屏（支持多窗口独立全屏） |
| `Option + S` | 切换显示 / 隐藏侧边栏 |
| `Option + L` | 呼出侧边栏并聚焦地址 / 搜索栏 |
| `Esc` | 立即收起侧边栏 |

> **macOS 提示**：Chrome 原生菜单「在全屏模式下始终显示工具栏」默认也占用了 `⇧⌘F`，如需释放给插件可运行一次以下命令并重启 Chrome：
> ```bash
> defaults write com.google.Chrome NSUserKeyEquivalents -dict-add \
>   '在全屏模式下始终显示工具栏' '^~$f' \
>   'Always Show Toolbar in Full Screen' '^~$f'
> ```

## 🔗 配套工具（Chrome 沉浸工作流全家桶）

- **[Arc Edge Sidebar](https://github.com/hwchen1/arc-edge-sidebar)**：左边缘悬停侧边栏 + 分组拖拽
- **[Next Tab Switcher](https://github.com/hwchen1/next-tab-switcher)**：`Ctrl + Tab` 可视化固定纵向切换列表（告别盲切）
- **[MiniSearch (macOS App)](https://github.com/hwchen1/mini-search-mac)**：系统级全局 `⌥⌘N` 悬浮搜索/网址框（支持 `G ` 直问 Gemini）
- **[Mini Search - Gemini Helper](https://github.com/hwchen1/mini-search-gemini-helper)**：配合 MiniSearch 自动在 Gemini 填入并发送问题
