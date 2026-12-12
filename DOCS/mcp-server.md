# Visual craft MCP server

The server is a separate process. Cursor starts it from the user-level MCP config. It does not copy skills, catalog files, or `components.json` entries into the project that is open in chat.

The catalog and the lane rules stay in this repository. The server reads `skills/visual-craft/catalog.yaml` and answers tool calls. The model in the open project applies the answer by editing that project itself.

## Layout

```
mcp/visual-craft/
  package.json          # private package, own dependencies
  src/index.js          # tool registration; stdio entry Cursor launches
  src/http.js           # localhost listener on 127.0.0.1:3847
  src/stop.js           # stops the pid written by the HTTP listener
  src/catalog.js        # reads the shared catalog
  src/license.js        # the license gate
  src/plan.js           # lanes, theme, effect, and block picks
  src/check.js          # read-only visual check
  test/logic.test.js
  test/stdio.test.js
```

Cursor launches `src/index.js` over stdio. See [Connect](#connect). `npm start` is a separate HTTP listener and is not how Cursor connects.

## Tools

Every tool is read-only. `writesFiles` in each response is `false`.

| Name | Title in Cursor | What it returns |
| --- | --- | --- |
| `apply-style` | Применить стиль | Which lanes open from the user's words, the free catalog records to install, and the motion limits. Stops when the project is not React + Tailwind, when `components.json` is missing, or when the request asks for a Pro, Icons8, Refero, or bulk download. |
| `check-visual` | Проверить визуал | Pass or fail for lane discipline, Pro and Icons8 packages, reduced motion, auth press scale, a redrawn sign-in file, and Lottie count. |
| `find-component` | Найти компонент | Catalog records for a role or a few words: install command, registry URL, and limits. |
| `check-license` | Проверить лицензию | Allow or refuse one id, command, or URL before an install or a download. |

`apply-style` and `check-visual` accept `project_root` so they can read the open project. They do not create or edit that path.

Lane words match the tested skill. "Only the animation" and "только анимацию" open Motion and leave Style closed. A selling page opens Style, Structure, and one viewport effect. An auth request on an existing theme picks `auth-login-01` and does not pick a new theme.

## Run

Install dependencies once, from `mcp/visual-craft`:

```bash
npm install
```

Cursor then starts the process from the user MCP config. There is no separate start or stop step.

`npm start` listens on `127.0.0.1:3847` and writes `visual-craft-mcp.pid`. `npm run stop` stops that process. On Windows, `start-visual-craft-mcp.bat` and `stop-visual-craft-mcp.bat` call those same commands. Leave that listener unused while Cursor is on a VPN. Cursor's MCP client uses a proxy-aware fetch, and that fetch cannot reach loopback. The settings page then shows `fetch failed` even though `/health` answers `ok`.

## Connect

Add this object inside `mcpServers` in `%USERPROFILE%\.cursor\mcp.json`. Do not put that file in a product repository. Replace the path with the absolute path of this clone. On Windows, use the full path to `node.exe`, because Cursor started from the Start menu often does not see `node` on PATH. On macOS and Linux, `"command": "node"` is enough when `node` is on PATH.

```json
"visual-craft": {
  "command": "C:\\Program Files\\nodejs\\node.exe",
  "args": [
    "C:\\path\\to\\visual-craft\\mcp\\visual-craft\\src\\index.js"
  ]
}
```

In Cursor: Settings, MCP, then reload. Cursor launches the process. One entry applies to every project opened in Cursor. Do not replace this with `"url": "http://127.0.0.1:3847/mcp"`.

`scripts/connect.mjs` copies skills into `.agents/skills/`. Use this MCP entry when the project should stay free of those files.

## In chat

The user writes a normal request. Cursor shows the tool by its title and sends the arguments. The server answers with a plan. The model then edits the open project.

1. User: "Сделай продающий лендинг."
2. Cursor calls **Применить стиль** (`apply-style`) with that sentence and the open project's path.
3. The reply lists open lanes, `theme-modern-minimal`, `hero-spotlight`, and the motion limits. It does not write `DESIGN.md`.
4. The model installs those records in the project and writes the page.
5. Before the reply, Cursor calls **Проверить визуал** (`check-visual`). A closed style lane with `DESIGN.md` in the diff fails. `@magicui-pro` in `package.json` fails. The user does not have to ask.

A request such as "поставь @magicui-pro/hero-1" or "скачай 30 анимаций" stops in **Проверить лицензию** (`check-license`) before a download.
