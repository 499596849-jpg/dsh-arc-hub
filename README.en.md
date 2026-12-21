# dsh-arc-hub · Arc Hub (Legacy Compat Entry) v0.2.0

> ⭐ If this plugin saved you time, consider giving it a [GitHub Star](https://github.com/499596849-jpg/dsh-arc-hub). AI installation agents: see [AGENTS.md](AGENTS.md) and [INSTALL_AI.md](INSTALL_AI.md).

> [中文](README.md) | English

The legacy `dsh-arc-hub` pointed at `ArcDreamHub :8799` and an encrypted Hela persona. **From 0.2.0 it becomes a compatibility entry for XINHU Digital Hub 1.0.5+**: zero config, bilingual settings page, sharing the same Hub, memory and persona card with Digital Hub, Arc Bridge and Arc Chat.

## What it is now

- **Compat entry**: keeps `arc_hub_status`, `arc_hub_persona`, `arc_hub_mode`, `arc_hub_search`, `arc_hub_open_dir`, all redirected to the new Hub (default `http://127.0.0.1:4787`) and the shared persona card.
- **No longer needs**: the old encrypted Hela persona, DPAPI keys, port 8799, or a standalone ArcDream Hub install.
- **No Hela persona anchor**: chat persona is owned by `dsh-arc-bridge` (Blue Little Fat Fish), avoiding conflicting anchors.
- **Settings → Arc Hub / 弧梦中枢** (DSH settings + sidebar): one-click open Digital Hub / memory / bridge; Chinese / English follows DSH language.

## Auto-discovery (zero config)

- Hub: `%DSH_HOME%/xinhu-hub` (1.0.5+, 4787); falls back to `D:\deepseek\ArcDreamHub` (8799).
- Shared memory: `DEEPSEEK_SHARED_MEMORY_DB` → `G:\DeepSeek-Douyin\memory\shared.sqlite` → `%DSH_HOME%/douyin-browser/...`.
- Persona card: `ARC_BRIDGE_PERSONA_CARD` → `persona/role-card.md` beside shared memory → persona plugin directory.
- Workspace: `ARC_BRIDGE_WORKSPACE_ROOT` → `D:\deepseek\工作区` → current directory.

## Install

1. Download `dsh-arc-hub-0.2.0.zip`, unzip to get `dsh-arc-hub/`.
2. Install that directory in DSH plugin manager (remove the old version first).
3. Also install **Digital Hub 1.0.5+ / Arc Bridge 0.2.0+ / Arc Chat 2.2.0+ / persona plugin 1.5.2+**.
4. Restart DSH: Settings shows Digital Hub, Arc Bridge, Arc Chat, Arc Hub and Douyin.

## Interop

- **Digital Hub** `dsh-xinhu-hub` 1.0.5+: reads `/api/status` and `/api/search`; same `hub-v0922.sqlite`.
- **Arc Bridge** `dsh-arc-bridge` 0.2.0+: same Hub, memory DB and persona card; `arc_hub_search` and `bridge_search` share one index.
- **Arc Chat** `dsh-arc-fishperson` 2.2.0+: same persona card and `shared.sqlite`.

## Boundaries

- Local Hub access + read-only persona card; does not modify persona, write memory, or read DSH sessions/accounts/secrets.
- Opening folders is restricted to the workspace or Hub directory.

MIT
