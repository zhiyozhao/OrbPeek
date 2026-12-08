# OrbPeek 官网

静态中英双语单页，无构建步骤、第三方字体、统计或外部脚本。中文入口是 `index.html`，英文入口是 `en/index.html`，共用 `style.css` 与 `main.js`。

## 本地预览

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory site
```

打开 `http://127.0.0.1:4173/` 与 `http://127.0.0.1:4173/en/`。

## 页面与交互

- 首屏说明产品类别、核心动作、下载入口和 macOS 14+ 要求。
- 首屏桌面是 HTML/CSS 绘制的通用界面示意，不是真实屏幕录制。10 秒循环演示依次展示快捷键贴边、预览条、悬停呼出和移开收起；窗口本身直接出现或隐藏，不使用产品没有的滑动动画。
- 演示可暂停，也可用状态按钮和左侧预览条手动操作。离开视口、页面转入后台时停止播放；系统开启减少动态效果时默认暂停，并允许用户明确选择播放。
- 正文依次介绍四边停靠、预览条、多显示器与恢复、安装、权限和 FAQ。
- 安装命令支持一键复制；FAQ 使用原生 `details`；布局适配桌面与手机。

## 图片素材

- `assets/icon.png`：应用图标。
- `assets/overview.svg`：可编辑的 README 总览图源文件，全部内容均为自制通用界面。
- `assets/overview.png`：由 SVG 通过 headless Chromium 导出的 1440×900 位图，供中英 README 使用。
- `assets/og-image.png`：1200×630 社交分享图。

更新 SVG 后，可在上面的本地服务运行时导出 PNG：

```sh
playwright-cli -s=orbpeek-assets open http://127.0.0.1:4173/assets/overview.svg
playwright-cli -s=orbpeek-assets resize 1440 900
playwright-cli -s=orbpeek-assets screenshot --filename="$PWD/site/assets/overview.png"
playwright-cli -s=orbpeek-assets close
```

## 发布

推送到 `main` 且改动 `site/` 时，由 `.github/workflows/pages.yml` 发布到 GitHub Pages。官网地址：

- https://zhiyozhao.github.io/OrbPeek/
- https://zhiyozhao.github.io/OrbPeek/en/

本次重写只做本地提交，不执行 push。
