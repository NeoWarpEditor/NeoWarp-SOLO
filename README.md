<div align="center">

<img src="art/icon.png" width="128" alt="NeoWarp SOLO 图标" />

# NeoWarp SOLO

**面向 Scratch 工程与 JavaScript 扩展的纯 AI 创作工作台**

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/NeoWarpEditor/NeoWarp-SOLO/releases)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Electron](https://img.shields.io/badge/Electron-41-47848F?logo=electron&logoColor=white)](https://www.electronjs.org/)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-brightgreen)

[简体中文](./README.md) · [English](./README_en.md)

</div>

---

## 简介

**NeoWarp SOLO** 是 NeoWarp 系列的纯 AI 独立版本：启动后只打开一个对话工作台，没有传统积木编辑器界面。你直接用自然语言描述需求，AI 读取工程上下文、编写与修改积木脚本或 JavaScript 源码，并在独立弹出的舞台窗口中运行验证结果。

- **Scratch 工程（`.sb3` / `.np1`）**：由后台隐藏的 TurboWarp 编辑器与 VM 提供支持，AI 通过结构化积木 DSL 直接读写脚本、角色、造型、声音、变量、列表与扩展。
- **JavaScript 扩展（`.js`）**：AI 直接读写扩展源码，支持整文件重写与局部替换，写入前自动进行语法检查。
- **独立舞台窗口**：把舞台弹出为独立窗口运行，支持绿旗 / 暂停 / 停止、变量与列表监视器（正常 / 大字 / 滑杆）与询问输入框，对话与运行互不干扰。

项目基于 TurboWarp（scratch-gui）与 NeoWarp 桌面底座构建，遵循 GPL-3.0 协议。

## 功能特性

### AI 对话工作台

- **任务式侧栏** —— 新建任务（`Ctrl+N`）、搜索任务、按「任务 / 工程 / 扩展」筛选；每个任务独立保存对话记录并关联对应工程，切换任务时自动恢复工程状态。
- **场景模板** —— 游戏创作、动画故事、交互工具、JS 扩展、性能优化、调试修复等分类，以及对应的快捷提示词。
- **模型配置** —— 内置 OpenAI、DeepSeek、智谱 GLM、Kimi（Moonshot）、Google Gemini、华为盘古、通义千问、Anthropic、Ollama 与自定义渠道，支持 OpenAI / Anthropic / Ollama 三种 API 格式、自定义上下文上限与思考强度。在 SOLO 设置面板的「模型」页即可添加 / 编辑 / 删除模型并测试连接，也可从面板打开完整的桌面设置窗口管理模型。
- **工作流** —— 通过输入框的「/」或模式胶囊选择 Plan（先生成计划文档，确认后逐项执行）、Spec（生成 spec / tasks / checklist 三份文档后执行）、Goal（设定完成条件，每轮自动评估并续跑直到达成）三种工作流，可指定文档保存目录。
- **对话体验** —— 流式输出、思维链展示、工具调用卡片、待办清单卡片（`plan_todos` / `update_todo`）、澄清提问卡片（`ask_user`）、上下文用量显示与超限自动压缩、Token 使用统计（今日 / 近 7 天 / 近 30 天图表与按模型统计）。
- **数据导出** —— 在设置「数据」页选择近期对话导出为 JSONL（含元信息、消息与工具调用结果）。
- **附件** —— 通过输入框「+」菜单添加 `.md` / `.txt` / `.pdf` / `.csv` 文件与图片（图片附件需要所选模型支持视觉）。
- **个性化** —— 左下角头像与昵称可在本地自定义（昵称首字或上传图片），界面支持中文 / 英文。

### Scratch 工程编辑（`.sb3` / `.np1`）

- **积木 DSL** —— AI 通过 `execute_operations` 工具操作工程，脚本以 `opcode 参数` 的文本 DSL 描述，积木词典由编辑器操作码 schema 自动生成，避免与执行器漂移。
- **增量操作** —— 支持新增脚本、向已有脚本插入积木、修改输入 / 下拉框、替换脚本、包裹积木、删除积木 / 脚本、复制脚本、增删注释等；整批操作全部校验通过才会应用，支持 `dryRun` 预检查，应用后返回脚本前后对比。
- **完整工程能力** —— 增删改角色与属性、切换造型 / 背景、通过 SVG 直接绘制并导入造型或背景、从 URL 添加素材；创建 / 读取 / 修改变量与列表；搜索、安装扩展与运行时开发自定义扩展；读取扩展积木词典。
- **运行与验证** —— 运行 / 停止工程、读取运行时状态（变量、列表、角色位置、计时器、询问回答等）、截取舞台画面（含变量监视器与询问输入框覆盖层），并可将截图交给支持视觉的模型查看效果。
- **安全写回** —— 修改写回原文件时保持原格式（`.sb3` 或 `.np1`）；首次覆盖前在同目录留下 `<文件名>.bak` 备份；存在未保存修改时关闭窗口会提示；工程加载失败时拒绝保存，避免用空工程覆盖源文件。
- **新建工程** —— 未选择工程时可直接描述需求，AI 会判断类型并在桌面创建新的 `.sb3` 或 `.js` 工程后继续编辑。

### JavaScript 扩展（`.js`）

- AI 通过 `read_js_file`、`edit_js_file`、`write_js_file` 读取与修改扩展源码：`edit_js_file` 只替换指定的一段原文，适合小幅改动；`write_js_file` 用于首稿或整体重写。
- 每次写入前进行语法检查，写入即落盘保存。
- 未选择工程时也可以让 AI 直接在桌面新建 `.js` 扩展文件并生成骨架。

### 撤销 AI 修改

- 每次对话的 AI 改动都会单独记账，点击「撤销 AI 更改」只回退本次对话中 AI 做过的修改；你在之后手动改过的部分会原样保留。
- Scratch 工程按积木脚本 / 变量 / 角色属性等单元回退；JavaScript 工程通过写盘日志回退。

### 独立舞台窗口

- 从侧栏「舞台预览」或舞台预览区弹出独立窗口，按舞台画面尺寸自动调整窗口比例。
- 提供绿旗 / 暂停 / 停止控制，渲染变量监视器（正常 / 大字 / 滑杆）与列表监视器，并支持工程中的「询问并等待」输入框与回答回传。

### 扩展与本地素材

- **扩展生态** —— 继承 TurboWarp 的扩展体系，AI 可搜索并安装扩展、为当前工程加载扩展、读取扩展积木词典，也可在运行时开发并加载自定义 JavaScript 扩展；AI 只能删除自己添加的扩展。
- **Expands 本地扩展目录（`nw-expands://`）** —— 打包版会扫描可执行文件同级的 `Expands/` 目录，以及用户数据目录下的 `Expands/` 目录，将本地扩展展示到扩展库中。

### 手机远程

- 侧栏「手机远程」生成二维码，同一局域网内的手机扫码即可在浏览器中打开与桌面一致的 SOLO 对话界面，实时查看流式输出与任务状态并远程发起操作。
- 二维码 URL 只携带短时效的一次性配对码，扫码后兑换为 `HttpOnly` + `SameSite=Strict` 会话 Cookie，不进入浏览器历史与页面脚本；所有路由校验局域网来源 IP，命令通道采用白名单与限流，并可在二维码面板设置最大连接数。
- 桌面端是唯一事实源：模型调用、工具执行与会话存储只发生在桌面，手机端仅负责显示与发送受控操作；通信为局域网 HTTP，请仅在可信网络中使用。

### 桌面集成

- 单实例运行；Windows 使用自绘标题栏与系统窗口控制按钮，界面固定深色主题。
- 所有启动路径（冷启动、文件关联、命令行参数、第二实例）都只打开 SOLO 窗口，并通过命令行 / 系统「打开方式」传入的 `.sb3`、`.np1`、`.js` 文件直接挂载到工作区。
- macOS 保留基础应用菜单（关于、隐藏、退出、编辑、窗口）。

## 下载安装

前往 [Releases](https://github.com/NeoWarpEditor/NeoWarp-SOLO/releases) 页面下载最新版本（当前为 **v1.0.0**）：

| 平台 | 格式 |
| --- | --- |
| Windows | NSIS 安装包 / 免安装便携版（x64） |
| macOS | 通用（Universal）DMG |
| Linux | `deb` / `AppImage` / `tar.gz` |

## 快速上手

1. 启动 NeoWarp SOLO，直接进入对话工作台。
2. 点击侧栏「模型与工作流」或左下角设置按钮，在「模型」页点击「添加模型」，选择服务商并填入模型与 API Key（自定义端点可填写请求地址与 API 格式），点击「测试连接」验证后保存。
3. 点击侧栏工程卡或「打开工程」，选择已有的 `.sb3` / `.np1` 工程或 `.js` 扩展；也可以直接点击「新建任务」用自然语言描述需求，由 AI 在桌面创建新工程。
4. 在对话框中描述要完成的功能，AI 会读取工程上下文并调用工具逐步修改；复杂任务可使用待办清单或 Plan / Spec / Goal 工作流。
5. 点击「舞台预览」打开独立舞台窗口运行查看效果，Scratch 工程的修改确认无误后点击保存写回原文件（JS 工程写入即保存）。

## 从源码构建

### 环境要求

- **Node.js** ≥ 22（CI 使用 24）、npm
- 建议在目标平台打包对应产物（Windows 构建 Windows 安装包，macOS 构建 DMG，Linux 构建 deb / AppImage / tar.gz）

### 步骤

```bash
# 1. 安装依赖（postinstall 会自动执行 patch-package）
npm install

# 2. 拉取运行时资源（素材库文件、打包器、扩展分发文件）
npm run fetch

# 3. 编译渲染端（开发时可用 npm run webpack:watch 增量编译）
npm run webpack:compile

# 4. 启动应用
npm run electron:start
```

### 打安装包

```bash
npm run electron:build                          # 按当前平台打包
# 或使用发布自动化脚本，例如：
node release-automation/build.mjs --windows --x64
node release-automation/build.mjs --mac --universal
node release-automation/build.mjs --debian --tarball --appimage --x64
```

### 开发脚本

| 脚本 | 说明 |
| --- | --- |
| `npm run fetch` | 下载素材库文件、打包器与扩展分发文件 |
| `npm run webpack:compile` / `webpack:watch` / `webpack:prod` | 编译渲染端（开发 / 监听 / 生产） |
| `npm run electron:start` | 以开发模式启动应用 |
| `npm run ai:schema` | 根据编辑器操作码生成积木词典（`OPCODE_SCHEMA`） |
| `npm run ai:prompt` | 重新生成并写入 AI 系统提示词 |
| `npm run ai:check` | 校验积木词典与系统提示词是否为最新 |
| `npm run ai:test` | 运行 DSL 往返 / 校验、删除积木、AI 操作与上下文、运行时、SOLO JS 局部编辑、数据工具、流式重试、工具循环、上下文压缩、撤销日志、SOLO 舞台流等测试 |
| `npm run electron:package:dir` | 仅生成未打包的可执行目录 |
| `npm run electron:build` | 使用 electron-builder 生成当前平台安装包 |

## 项目结构

```
├─ src-main/                   # Electron 主进程
│  ├─ index.js                 # 启动入口：只打开 SOLO 窗口
│  ├─ windows/solo.js          # SOLO 窗口：工程挂载、保存写回、舞台转发、JS 写盘与撤销
│  ├─ windows/ai-assistant.js  # AI 对话窗口基类：工具调用、模型配置、手机同步
│  ├─ windows/solo-stage.js    # 独立舞台窗口
│  ├─ phone-sync.js            # 手机远程：局域网扫码、Cookie 鉴权、SSE 与命令通道
│  ├─ ai-model-configs.js      # 模型配置统一存储（tw_config.json）
│  ├─ neowarp-expands.js       # Expands 本地扩展目录与 nw-expands:// 解析
│  └─ ...                      # 协议、设置、迁移、权限、输入法等
├─ src-preload/                # 各窗口 preload 桥接（solo.js 为 SOLO 预加载脚本）
├─ src-renderer/
│  ├─ ai-assistant/            # SOLO 工作台页面本体 ai-assistant.html（手机远程共用）
│  └─ solo-stage/              # 独立舞台窗口页面
├─ src-renderer-webpack/       # 隐藏编辑器（定制 scratch-gui）源码
├─ scripts/                    # 资源拉取、AI 协议生成与测试脚本
├─ patches/                    # patch-package 补丁（scratch-gui / scratch-vm 等）
├─ release-automation/         # 发布打包自动化脚本
├─ .github/workflows/          # CI：手动构建与发布流程
├─ build/                      # 打包图标、安装器资源与签名权限配置
├─ linux-files/                # Linux desktop / metainfo / mime 文件
├─ art/                        # 应用图标源文件
├─ Expands/                    # 本地扩展目录示例
└─ dist-*                      # 生成产物（构建时生成，不纳入版本管理）
```

> `dist/`、`dist-renderer-webpack/`、`dist-library-files/`、`dist-extensions/` 与 `node_modules/` 为生成产物，不纳入版本管理。

## 安全与隐私

- AI API Key 与全部配置仅保存在本机 `tw_config.json` 及应用数据目录中，不会上传到任何服务器；仓库不包含任何 API Key。
- 模型请求由主进程代理转发，仅向当前配置的服务端点发起。
- 手机远程仅监听局域网并校验来源 IP，配对码短时效且会话 Cookie 不下发到页面脚本；通信未使用 TLS，请在可信局域网内使用，并在不需要时关闭连接。
- 「免费模型中转」功能已下线，需自行配置模型服务。

## 致谢

本项目基于并大量使用以下开源项目：

- [TurboWarp](https://github.com/TurboWarp)（Desktop 架构、scratch-gui、extensions）
- [Scratch](https://github.com/scratchfoundation)（scratch-vm、scratch-blocks 等）
- [Electron](https://github.com/electron/electron)、[electron-builder](https://github.com/electron-userland/electron-builder)
- [Monaco Editor](https://github.com/microsoft/monaco-editor)、[pdf.js](https://github.com/mozilla/pdf.js)

感谢 Scratch 与 TurboWarp 社区。

## 贡献

欢迎提交 Issue 与 Pull Request。涉及 AI 协议（积木词典、系统提示词）的修改请运行 `npm run ai:check` 与 `npm run ai:test`；涉及多进程通信的功能请同步更新 `src-main`、`src-preload`、`src-renderer` 三处实现。

## 许可证

本项目基于 **GPL-3.0** 许可证发布，详见 [LICENSE](LICENSE)。
基于 TurboWarp 与 scratch-gui（GPL 许可）构建的项目将继续采用 GPL 许可分发。
