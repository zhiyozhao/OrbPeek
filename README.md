<p align="right"><b>中文</b> · <a href="README.en.md">English</a></p>

<p align="center"><img src="site/assets/icon.png" width="88" height="88" alt="OrbPeek 图标"></p>
<h1 align="center">OrbPeek</h1>
<p align="center"><strong>把窗口收进屏幕边缘，把桌面留给正在做的事。</strong></p>
<p align="center">一款 macOS 菜单栏窗口停靠工具：快捷键贴边，悬停呼出真实窗口。</p>
<p align="center">
  <a href="https://github.com/zhiyozhao/OrbPeek/releases/latest">下载 DMG</a> ·
  <a href="https://zhiyozhao.github.io/OrbPeek/">产品官网</a> ·
  <a href="#安装">安装指南</a><br>
  macOS 14+ · 免费开源 · MIT
</p>

![OrbPeek 交互示意：一个聊天窗口从屏幕左侧呼出，其余窗口以窄预览条停靠在其他边缘；快捷键 Control + Command + 方向键用于贴边。](site/assets/overview.png)

聊天、笔记、音乐、终端——有些窗口需要一直在手边，却不必一直占着桌面。OrbPeek 让它们在屏幕边缘各就各位：平时只留下一条窄预览，鼠标移过去，原来的窗口立即回来，可以直接操作；移开后，桌面重新让给你的工作。

## 它能做什么

- **贴到任意一边**：用 <kbd>⌃⌘</kbd> + <kbd>←</kbd> / <kbd>→</kbd> / <kbd>↑</kbd> / <kbd>↓</kbd>，把当前窗口停到对应边缘。
- **悬停即可使用**：呼出的是真实窗口，不是只能看的缩略图；回复消息、复制内容后继续手头的工作。
- **每块屏幕都适用**：每台显示器的四条边都能停靠，包括相邻显示器之间的边。
- **按你的习惯调整**：四个方向的快捷键、预览条宽度与不透明度、开机自启动均可设置。
- **窗口找得回来**：从菜单取消单个窗口的贴边；换屏或找不到窗口时，可以一键「找回所有窗口」。

## 安装

需要 **macOS 14 或更高版本**。

### Homebrew（推荐）

```sh
brew install --cask zhiyozhao/tap/orbpeek
```

安装后从「应用程序」或聚焦搜索打开 OrbPeek。它会出现在菜单栏，不显示 Dock 图标。

以后更新：

```sh
brew upgrade --cask orbpeek
```

更新完成后重新打开 OrbPeek。

### DMG

1. 从 [最新 Release](https://github.com/zhiyozhao/OrbPeek/releases/latest) 下载 `OrbPeek-版本号.dmg`。
2. 打开 DMG，把 OrbPeek 拖进「应用程序」，再从那里打开。
3. OrbPeek 尚未经过 Apple 公证。如果 macOS 提示无法验证开发者，请先尝试打开一次，再进入「系统设置 → 隐私与安全性」，找到 OrbPeek 的提示并点「仍要打开」。在 macOS 14 上，也可以按住 Control 点 OrbPeek，选择「打开」后确认。

## 第一次使用

### 1. 设置权限

| 权限 | 是否必需 | 用途 | 不开启时 |
|---|---|---|---|
| 辅助功能 | 必需 | 移动、停靠和呼出窗口 | 无法贴边和呼出窗口 |
| 屏幕录制 | 可选 | 生成预览条里的窗口画面 | 仍可贴边和呼出，预览条显示应用图标与名称 |

- **辅助功能**：首次打开时按提示进入「系统设置 → 隐私与安全性 → 辅助功能」，开启 OrbPeek。如果列表中没有，点「+」添加。授权后无需重启。
- **屏幕录制**：点菜单栏 OrbPeek 图标 →「屏幕录制 — 点击授权」，阅读说明后按系统提示允许。部分系统将此设置称为「屏幕与系统音频录制」；如果系统要求退出并重开，请按提示操作。

### 2. 贴边、呼出、放回桌面

1. 选中一个窗口，按 <kbd>⌃⌘</kbd> + 方向键，把它贴到对应的屏幕边缘。
2. 把鼠标移到窄预览条上，窗口就会出现；移开后收起。
3. 想把窗口留在桌面：呼出后向屏幕中间拖开，或点菜单栏 OrbPeek 图标，在窗口列表中点它的名字。

点菜单栏图标 →「设置…」可以修改快捷键和预览条外观。

## 多显示器与找回窗口

- 插拔或重排其他显示器时，已有窗口仍留在原来的屏幕和边缘。
- 锁屏或睡眠后，OrbPeek 会等显示器准备好再恢复使用。
- 拔掉窗口所在的显示器后，窗口会放进最近一块显示器的可见区域，尽量保持原来的位置和大小；重新接回后不会自动贴回。
- 找不到窗口时，点菜单栏 OrbPeek 图标 →「找回所有窗口」。正常退出 OrbPeek，也会把贴边窗口放回可见区域。

## 隐私

OrbPeek 不需要账号，不收集使用统计，也不上传窗口内容。屏幕录制权限只用于显示预览，不录像、不录音。

## 常见问题

<details>
<summary><strong>预览条没有窗口画面，是坏了吗？</strong></summary>
<p>不一定。请检查是否开启「屏幕录制」权限。不开启也能正常贴边和呼出，只是预览条只显示应用图标与名称。</p>
</details>

<details>
<summary><strong>窗口不见了，怎么找回来？</strong></summary>
<p>点菜单栏 OrbPeek 图标 →「找回所有窗口」。正常退出 OrbPeek 时，它也会把管理的窗口放回可见区域。</p>
</details>

<details>
<summary><strong>如何卸载？</strong></summary>
<p>先退出 OrbPeek。Homebrew 安装可运行 <code>brew uninstall --cask --zap orbpeek</code>；DMG 安装则将「应用程序」中的 OrbPeek 移到废纸篓。</p>
<p>如需手动清理设置和运行记录，可删除 <code>~/Library/Preferences/com.orbpeek.OrbPeek.plist</code>、<code>~/Library/Application Support/OrbPeek/</code>、<code>~/Library/Logs/orbpeek.log</code>，以及旧版可能留下的 <code>~/.config/orbpeek/</code>。</p>
</details>

## 文档与参与

- [更新记录](CHANGELOG.md)
- [开发与模块说明](docs/DEVELOPMENT.md)
- [构建环境与贡献命令](SETUP.md)
- [报告问题或提出建议](https://github.com/zhiyozhao/OrbPeek/issues)

欢迎反馈问题或提交改进。构建与测试说明见上面的开发文档。

## 许可

[MIT](LICENSE)
