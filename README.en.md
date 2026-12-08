<p align="right"><a href="README.md">中文</a> · <b>English</b></p>

<p align="center"><img src="site/assets/icon.png" width="88" height="88" alt="OrbPeek icon"></p>
<h1 align="center">OrbPeek</h1>
<p align="center"><strong>Keep your windows at the edge. Keep your desktop for the work.</strong></p>
<p align="center">A macOS menu bar window dock: park with a shortcut, reveal the real window on hover.</p>
<p align="center">
  <a href="https://github.com/zhiyozhao/OrbPeek/releases/latest">Download DMG</a> ·
  <a href="https://zhiyozhao.github.io/OrbPeek/en/">Website</a> ·
  <a href="#install">Install guide</a><br>
  macOS 14+ · Free and open source · MIT
</p>

![OrbPeek interaction diagram: a chat window is revealed from the left edge while other windows remain as narrow preview strips. Control + Command + an arrow key docks a window.](site/assets/overview.png)

Chat, notes, music, terminals—some windows should stay within reach without taking over your desktop. OrbPeek gives each one a place at a screen edge. Only a narrow preview remains until you hover over it; then the actual window returns, ready to use. Move away and your workspace is clear again.

## What it does

- **Dock to any edge:** Press <kbd>⌃⌘</kbd> + <kbd>←</kbd> / <kbd>→</kbd> / <kbd>↑</kbd> / <kbd>↓</kbd> to park the focused window at that edge.
- **Hover and use:** Reveal the real window, not a static thumbnail. Reply, copy something, then get back to your work.
- **Works on every display:** Use all four edges of each display, including edges between adjacent screens.
- **Make it yours:** Change the four shortcuts, strip width and opacity, or enable launch at login.
- **Keep windows within reach:** Undock one window from the menu, or choose “Bring Back All Windows” after a display change or whenever you lose track of one.

## Install

Requires **macOS 14 or later**.

### Homebrew (recommended)

```sh
brew install --cask zhiyozhao/tap/orbpeek
```

Open OrbPeek from Applications or Spotlight. It appears in the menu bar and has no Dock icon.

To update later:

```sh
brew upgrade --cask orbpeek
```

Reopen OrbPeek after the update finishes.

### DMG

1. Download `OrbPeek-version.dmg` from the [latest release](https://github.com/zhiyozhao/OrbPeek/releases/latest).
2. Open the DMG, drag OrbPeek to Applications, then open it from there.
3. OrbPeek is not yet notarized by Apple. If macOS says it cannot verify the developer, try opening the app once, then go to System Settings → Privacy & Security, find the OrbPeek notice and click Open Anyway. On macOS 14, you can also Control-click OrbPeek, choose Open and confirm.

## First use

### 1. Set permissions

| Permission | Required? | Purpose | Without it |
|---|---|---|---|
| Accessibility | Yes | Move, dock and reveal windows | Docking and hover cannot work |
| Screen Recording | No | Capture images for the preview strips | Docking and hover still work; strips show the app icon and name |

- **Accessibility:** Follow the first-launch prompt to System Settings → Privacy & Security → Accessibility and enable OrbPeek. If it is not listed, click “+” to add it. No restart is needed.
- **Screen Recording:** Click the OrbPeek menu bar icon → Screen Recording — Click to Grant, read the explanation and follow the system prompt. Some macOS versions call this “Screen & System Audio Recording.” If macOS asks you to quit and reopen, follow that prompt.

### 2. Dock, reveal and return

1. Focus a window and press <kbd>⌃⌘</kbd> + an arrow key to dock it at that screen edge.
2. Hover over its narrow preview strip to reveal the window. Move away to hide it.
3. To keep a window on the desktop, reveal it and drag it toward the center, or click the OrbPeek menu bar icon and choose its name from the window list.

Open the menu bar icon → Settings… to change shortcuts and strip appearance.

## Multiple displays and finding windows

- Connecting, disconnecting or rearranging other displays keeps existing docks on their original screen and edge.
- After locking or sleeping your Mac, OrbPeek waits for the displays to be ready before resuming.
- If you disconnect a window's display, OrbPeek places it within the nearest display's visible area, preserving its original position and size where possible. Reconnecting the display does not dock it again automatically.
- If you lose track of a window, click the OrbPeek menu bar icon → Bring Back All Windows. Quitting OrbPeek normally also returns docked windows to a visible area.

## Privacy

OrbPeek needs no account, collects no usage analytics and does not upload window content. Screen Recording is used only to show previews—no video or audio recording.

## FAQ

<details>
<summary><strong>The strip has no window image. Is something broken?</strong></summary>
<p>Not necessarily. Check whether Screen Recording permission is enabled. Without it, docking and hover still work; the strip simply shows the app's icon and name.</p>
</details>

<details>
<summary><strong>I can't find a window. How do I get it back?</strong></summary>
<p>Click the OrbPeek menu bar icon → Bring Back All Windows. Quitting OrbPeek normally also returns its managed windows to a visible area.</p>
</details>

<details>
<summary><strong>How do I uninstall?</strong></summary>
<p>Quit OrbPeek first. For Homebrew, run <code>brew uninstall --cask --zap orbpeek</code>. For a DMG installation, move OrbPeek from Applications to the Trash.</p>
<p>To remove settings and runtime records manually, delete <code>~/Library/Preferences/com.orbpeek.OrbPeek.plist</code>, <code>~/Library/Application Support/OrbPeek/</code>, <code>~/Library/Logs/orbpeek.log</code>, and <code>~/.config/orbpeek/</code> if left by an older version.</p>
</details>

## Documentation and contributing

- [Changelog](CHANGELOG.md)
- [Development and architecture](docs/DEVELOPMENT.md)
- [Build environment and contributor commands](SETUP.md)
- [Report an issue or suggest an improvement](https://github.com/zhiyozhao/OrbPeek/issues)

Issues and pull requests are welcome. Build and test instructions are in the development guides above.

## License

[MIT](LICENSE)
