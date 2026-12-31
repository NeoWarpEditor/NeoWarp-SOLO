<div align="center">

<img src="art/icon.png" width="128" alt="NeoWarp SOLO icon" />

# NeoWarp SOLO

**A pure-AI creation workspace for Scratch projects and JavaScript extensions**

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/NeoWarpEditor/NeoWarp-SOLO/releases)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Electron](https://img.shields.io/badge/Electron-41-47848F?logo=electron&logoColor=white)](https://www.electronjs.org/)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-brightgreen)

[简体中文](./README.md) · [English](./README_en.md)

</div>

---

## Introduction

**NeoWarp SOLO** is the pure-AI standalone edition of the NeoWarp family. It opens directly into a single chat workspace with no traditional block editor UI. Describe what you want in natural language: the AI reads the project context, writes and modifies block scripts or JavaScript source code, and runs the result in a detached stage window for verification.

- **Scratch projects (`.sb3` / `.np1`)** — Backed by a hidden TurboWarp editor and VM. The AI reads and writes scripts, sprites, costumes, sounds, variables, lists and extensions through a structured block DSL.
- **JavaScript extensions (`.js`)** — The AI reads and edits extension source directly, supporting full-file rewrites and localized replacements, with a syntax check before every write.
- **Detached stage window** — Pop the stage out into its own window with green flag / pause / stop controls, variable and list monitors (normal / large / slider) and ask-and-wait input, so chatting and running never get in each other's way.

Built on TurboWarp (scratch-gui) and the NeoWarp desktop foundation, released under GPL-3.0.

## Features

### AI Chat Workspace

- **Task sidebar** — Start new tasks (`Ctrl+N`), search tasks, and filter by Tasks / Projects / Extensions. Each task keeps its own conversation and project link, and restores the project state when you switch back.
- **Scenario templates** — Categories for games, stories, interactive tools, JS extensions, performance tuning and debugging, each with ready-made starter prompts.
- **Model configuration** — Built-in providers: OpenAI, DeepSeek, Zhipu GLM, Kimi (Moonshot), Google Gemini, Huawei Pangu, Qwen, Anthropic, Ollama and Custom, with OpenAI / Anthropic / Ollama API formats, custom context limits and thinking levels. Add, edit, delete and test models right in the SOLO settings "Models" page, or open the full desktop settings window from there.
- **Workflows** — Pick Plan (draft a plan document first, then execute step by step after confirmation), Spec (generate spec / tasks / checklist documents, then execute), or Goal (define a completion condition and auto-continue until it is met) from the input's `/` menu or mode pill. Workflow document output directory is configurable.
- **Chat experience** — Streaming output, chain-of-thought display, tool call cards, todo cards (`plan_todos` / `update_todo`), clarification cards (`ask_user`), context usage display with automatic compaction, and token usage statistics (today / last 7 days / last 30 days charts plus per-model breakdown).
- **Data export** — Export a recent conversation as JSONL (including metadata, messages and tool results) from the "Data" settings page.
- **Attachments** — Add `.md` / `.txt` / `.pdf` / `.csv` files and images through the input's `+` menu (image attachments require a vision-capable model).
- **Personalization** — Customize the bottom-left avatar and nickname locally (initials or an uploaded image). UI available in Chinese and English.

### Scratch Project Editing (`.sb3` / `.np1`)

- **Block DSL** — The AI edits projects with the `execute_operations` tool. Scripts are written as `opcode arg ...` text DSL, and the block dictionary is generated from the editor's opcode schema so it never drifts from the executor.
- **Incremental operations** — Add scripts, insert blocks into existing scripts, modify inputs / dropdowns, replace scripts, wrap blocks, delete blocks / scripts, duplicate scripts, add / delete comments and more. An entire batch is validated before anything is applied; `dryRun` is supported, and every applied change returns a before/after script diff.
- **Full project coverage** — Add, remove and edit sprites and their properties; switch costumes and backdrops; draw and import SVG costumes or backdrops; add assets from URLs; create, read and modify variables and lists; search and install extensions, develop custom extensions at runtime, and read extension block dictionaries.
- **Run and verify** — Run / stop the project, read runtime state (variables, lists, sprite positions, timer, ask answers, etc.), capture stage screenshots (including variable monitors and ask-input overlays), and pass screenshots to vision-capable models to inspect the result.
- **Safe write-back** — Changes are written back to the original file in its original format (`.sb3` or `.np1`). A `<filename>.bak` backup is left in the same directory before the first overwrite. Closing with unsaved changes prompts for confirmation, and saving is refused when the project failed to load so an empty project never overwrites the source file.
- **New projects** — With no project selected, just describe what you want: the AI decides the type and creates a new `.sb3` or `.js` project on the Desktop, then continues editing.

### JavaScript Extensions (`.js`)

- The AI reads and edits extension source with `read_js_file`, `edit_js_file` and `write_js_file`. `edit_js_file` replaces only one matching passage (best for small changes), while `write_js_file` is for first drafts or complete rewrites.
- Every write is syntax-checked and saved to disk immediately.
- With no project selected, the AI can also create a new `.js` extension file on the Desktop with a starter skeleton.

### Undo AI Changes

- AI changes are tracked per conversation. "Undo AI changes" reverts only what the AI changed in that conversation; anything you edited manually afterwards is kept exactly as it is now.
- Scratch projects are reverted per block script / variable / sprite property; JavaScript projects use a write log.

### Detached Stage Window

- Pop the stage out from "Stage preview" in the sidebar or the stage preview area; the window aspect ratio fits the stage frame automatically.
- Green flag / pause / stop controls, variable monitors (normal / large / slider) and list monitors, plus ask-and-wait input boxes with answers routed back to the project.

### Extensions and Local Assets

- **Extension ecosystem** — Inherits TurboWarp's extension system. The AI can search and install extensions, load extensions for the current project, read extension block dictionaries, and develop and load custom JavaScript extensions at runtime. The AI can only delete extensions it added itself.
- **Expands local extension directory (`nw-expands://`)** — Packaged builds scan the `Expands/` directory next to the executable and the `Expands/` directory in user data, listing local extensions in the extension library.

### Phone Remote

- "Phone remote" in the sidebar shows a QR code. Scan it from a phone on the same LAN to open the same SOLO chat interface in a browser, follow streaming output and task status in real time, and send remote commands.
- The QR URL only carries a short-lived one-time pairing code exchanged for an `HttpOnly` + `SameSite=Strict` session cookie, never entering browser history or page scripts. All routes verify LAN source IPs; the command channel uses a whitelist and rate limiting; the maximum number of connections can be configured from the QR panel.
- The desktop is the single source of truth: model calls, tool execution and conversation storage happen only on the desktop, while the phone only displays state and sends controlled commands. Traffic uses LAN HTTP, so only use it on trusted networks.

### Desktop Integration

- Single instance. On Windows the app uses a custom title bar with native window controls and a fixed dark theme.
- Every startup path (cold start, file association, command line, second instance) opens only the SOLO window, and `.sb3`, `.np1` or `.js` files passed via command line / "Open with" are mounted directly into the workspace.
- macOS keeps the basic application menu (About, Hide, Quit, Edit, Window).

## Download

Get the latest release (currently **v1.0.0**) from the [Releases](https://github.com/NeoWarpEditor/NeoWarp-SOLO/releases) page:

| Platform | Formats |
| --- | --- |
| Windows | NSIS installer / portable (x64) |
| macOS | Universal DMG |
| Linux | `deb` / `AppImage` / `tar.gz` |

## Quick Start

1. Launch NeoWarp SOLO — it opens straight into the chat workspace.
2. Click "Models & workflows" in the sidebar or the settings button at the bottom-left, then "Add model" in the "Models" page. Pick a provider, fill in the model and API key (for custom endpoints enter the request URL and API format), click "Test connection" and save.
3. Click the project card in the sidebar or "Open project" to choose an existing `.sb3` / `.np1` project or `.js` extension. Alternatively click "New task" and describe what you want — the AI can create a new project on the Desktop for you.
4. Describe the features you want in the chat. The AI reads the project context and edits step by step using tools. For complex tasks, use todo cards or the Plan / Spec / Goal workflows.
5. Click "Stage preview" to open the detached stage window and run the project. When a Scratch project looks right, save it back to the original file (JavaScript files are saved as soon as they are written).

## Building from Source

### Requirements

- **Node.js** ≥ 22 (CI uses 24), npm
- Build artifacts on the matching platform (Windows installers on Windows, DMG on macOS, deb / AppImage / tar.gz on Linux) for best results

### Steps

```bash
# 1. Install dependencies (postinstall runs patch-package automatically)
npm install

# 2. Fetch runtime assets (library files, packager, extension distribution files)
npm run fetch

# 3. Compile the renderer (use npm run webpack:watch for incremental dev builds)
npm run webpack:compile

# 4. Start the app
npm run electron:start
```

### Packaging

```bash
npm run electron:build                          # package for the current platform
# or use the release automation scripts, for example:
node release-automation/build.mjs --windows --x64
node release-automation/build.mjs --mac --universal
node release-automation/build.mjs --debian --tarball --appimage --x64
```

### Development Scripts

| Script | Description |
| --- | --- |
| `npm run fetch` | Download library files, the packager and extension distribution files |
| `npm run webpack:compile` / `webpack:watch` / `webpack:prod` | Compile the renderer (dev / watch / production) |
| `npm run electron:start` | Start the app in development mode |
| `npm run ai:schema` | Generate the block dictionary (`OPCODE_SCHEMA`) from the editor opcode schema |
| `npm run ai:prompt` | Regenerate and write the AI system prompt |
| `npm run ai:check` | Verify the block dictionary and system prompt are up to date |
| `npm run ai:test` | Run tests for DSL round-trip / validation, block deletion, AI operations and context, runtime, SOLO JS edits, data tools, stream retry, tool loop, context compaction, undo journal and SOLO stage stream |
| `npm run electron:package:dir` | Build an unpacked app directory only |
| `npm run electron:build` | Build installers for the current platform with electron-builder |

## Project Structure

```
├─ src-main/                   # Electron main process
│  ├─ index.js                 # Entry point: opens only the SOLO window
│  ├─ windows/solo.js          # SOLO window: project mounting, saving, stage relay, JS writes/undo
│  ├─ windows/ai-assistant.js  # AI chat window base: tool calls, model config, phone sync
│  ├─ windows/solo-stage.js    # Detached stage window
│  ├─ phone-sync.js            # Phone remote: LAN QR pairing, cookie auth, SSE and command channel
│  ├─ ai-model-configs.js      # Unified model config store (tw_config.json)
│  ├─ neowarp-expands.js       # Expands local extension directories and nw-expands:// resolution
│  └─ ...                      # Protocols, settings, migration, permissions, input handling, etc.
├─ src-preload/                # Per-window preload bridges (solo.js is the SOLO preload)
├─ src-renderer/
│  ├─ ai-assistant/            # SOLO workspace page ai-assistant.html (shared with phone remote)
│  └─ solo-stage/              # Detached stage window page
├─ src-renderer-webpack/       # Hidden editor (customized scratch-gui) source
├─ scripts/                    # Asset fetching, AI protocol generation and test scripts
├─ patches/                    # patch-package patches (scratch-gui / scratch-vm, etc.)
├─ release-automation/         # Release build automation scripts
├─ .github/workflows/          # CI: manual builds and release workflows
├─ build/                      # Packaging icons, installer resources and signing entitlements
├─ linux-files/                # Linux desktop / metainfo / mime files
├─ art/                        # Application icon sources
├─ Expands/                    # Sample local extension directory
└─ dist-*                      # Generated artifacts (not tracked in version control)
```

> `dist/`, `dist-renderer-webpack/`, `dist-library-files/`, `dist-extensions/` and `node_modules/` are generated artifacts and are not tracked.

## Security and Privacy

- AI API keys and all configuration stay on your machine in `tw_config.json` and the app data directory; nothing is uploaded. The repository contains no API keys.
- Model requests are proxied by the main process and only sent to the configured service endpoint.
- Phone remote listens on the LAN only and verifies source IPs. Pairing codes are short-lived and the session cookie is never exposed to page scripts. Traffic is not TLS-encrypted; use it only on trusted LANs and close connections when not needed.
- The "free model relay" service has been discontinued; configure your own model provider.

## Acknowledgements

This project builds on and heavily uses the following open-source projects:

- [TurboWarp](https://github.com/TurboWarp) (Desktop architecture, scratch-gui, extensions)
- [Scratch](https://github.com/scratchfoundation) (scratch-vm, scratch-blocks, etc.)
- [Electron](https://github.com/electron/electron), [electron-builder](https://github.com/electron-userland/electron-builder)
- [Monaco Editor](https://github.com/microsoft/monaco-editor), [pdf.js](https://github.com/mozilla/pdf.js)

Thanks to the Scratch and TurboWarp communities.

## Contributing

Issues and pull requests are welcome. For changes to the AI protocol (block dictionary, system prompt), run `npm run ai:check` and `npm run ai:test`. For features that involve inter-process communication, update `src-main`, `src-preload` and `src-renderer` together.

## License

Released under the **GPL-3.0** license. See [LICENSE](LICENSE).
Projects built on TurboWarp and scratch-gui (GPL-licensed) must continue to be distributed under the GPL.
