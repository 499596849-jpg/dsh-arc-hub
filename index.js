/**
 * dsh-arc-hub · 弧梦中枢（旧版兼容入口）v0.2.0
 *
 * 旧版 dsh-arc-hub 指向 ArcDreamHub :8799 与加密海拉人设；现改为新 XINHU 数字中枢 1.0.5+ 的兼容入口：
 * - 自动探测 Hub（默认 %DSH_HOME%/xinhu-hub，http://127.0.0.1:4787；旧 ArcDreamHub :8799 兜底）
 * - 保留 arc_hub_status / arc_hub_persona / arc_hub_mode / arc_hub_search / arc_hub_open_dir
 * - 不再注入海拉人格锚点（由 dsh-arc-bridge 的蓝色小肥鱼人格负责），不再需要 DPAPI 加密人设
 * - 与 dsh-xinhu-hub / dsh-arc-bridge / dsh-arc-fishperson 共用 Hub、共用记忆与人格卡
 */
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { spawn } from 'node:child_process'

export const inject = ['tools']

const VERSION = '0.2.0'
const DSH_HOME = process.env.DSH_HOME || path.join(os.homedir(), '.dsh')
function firstExisting(list) { for (const p of list) { if (p && fs.existsSync(p)) return p } return '' }
function hubRoot() {
  const nh = path.join(DSH_HOME, 'xinhu-hub')
  if (fs.existsSync(path.join(nh, 'app', 'server.mjs')) || fs.existsSync(path.join(nh, 'data', 'hub-v0922.sqlite'))) return nh
  return firstExisting(['D:\\\\deepseek\\\\ArcDreamHub', path.join(os.homedir(), 'ArcDreamHub')]) || nh
}
function hubBase() {
  if (process.env.ARC_HUB_BASE) return process.env.ARC_HUB_BASE.replace(/\/+$/, '')
  const home = hubRoot()
  if (fs.existsSync(path.join(home, 'data', 'hub-v0922.sqlite')) || fs.existsSync(path.join(home, 'app', 'server.mjs'))) {
    if (!/ArcDreamHub/i.test(home)) return 'http://127.0.0.1:4787'
  }
  return 'http://127.0.0.1:8799'
}
function memoryDb() {
  return firstExisting([
    process.env.DEEPSEEK_SHARED_MEMORY_DB,
    'G:\\\\DeepSeek-Douyin\\\\memory\\\\shared.sqlite',
    path.join(DSH_HOME, 'douyin-browser', 'memory', 'shared.sqlite'),
  ]) || 'G:\\\\DeepSeek-Douyin\\\\memory\\\\shared.sqlite'
}
function personaCard() {
  return firstExisting([
    process.env.ARC_BRIDGE_PERSONA_CARD,
    path.join(path.dirname(memoryDb()), 'persona', 'role-card.md'),
    'G:\\\\DeepSeek-Douyin\\\\memory\\\\persona\\\\role-card.md',
    path.join(DSH_HOME, 'douyin-browser', 'persona', 'role-card.md'),
  ]) || ''
}
function workspaceRoot() {
  return firstExisting([process.env.ARC_BRIDGE_WORKSPACE_ROOT, 'D:\\\\deepseek\\\\工作区', process.cwd()]) || process.cwd()
}
async function hubCall(pathname, params, opts = {}) {
  const { method = 'GET', timeoutMs = 4000 } = opts
  const url = new URL(hubBase() + pathname)
  if (params) for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v))
  const r = await fetch(url, { method, signal: AbortSignal.timeout(timeoutMs) })
  const raw = await r.text()
  let data = null
  try { data = JSON.parse(raw) } catch { data = { ok: false, raw: raw.slice(0, 200) } }
  if (!r.ok) throw new Error('Hub HTTP ' + r.status)
  return data
}
const JSON_OUTPUT = { schema: { type: 'object', additionalProperties: true }, render: (_a, v) => [{ type: 'text', text: JSON.stringify(v, null, 2) }] }
function clean(v) { try { return JSON.parse(JSON.stringify(v === undefined ? null : v)) } catch { return { ok: false, error: 'not serializable' } } }
function openFolder(target) {
  try { const c = spawn('explorer.exe', [target], { detached: true, stdio: 'ignore', windowsHide: true }); c.unref(); return true } catch { return false }
}

const TOOLS = [
  {
    name: 'arc_hub_status',
    description: '弧梦中枢（兼容入口）总览：当前 Hub 版本/地址、索引与自动索引、工作区、记忆数、人格卡与共用库；与数字中枢 1.0.5+ 同一服务。',
    parameters: { type: 'object', properties: {}, additionalProperties: false },
    async execute() {
      let hub = { base: hubBase(), running: false }
      try {
        const st = await hubCall('/api/status', null, { timeoutMs: 3000 })
        hub = { base: hubBase(), running: !!st.ok, version: st.version || '', files: Number(st.files) || 0, workspaces: Number(st.workspaces) || 0, memories: Number(st.memories) || 0, autoIndex: st.autoIndex || null, indexing: st.indexing ? { running: !!st.indexing.running, phase: st.indexing.phase || '' } : null }
      } catch (e) { hub.error = String(e && e.message || e) }
      const card = personaCard()
      let cardInfo = { path: card, exists: !!card && fs.existsSync(card) }
      if (cardInfo.exists) { try { cardInfo.chars = fs.readFileSync(card, 'utf8').length } catch {} }
      return { ok: true, version: VERSION, role: 'legacy-compat-entry', hub, hubHome: hubRoot(), memoryDb: memoryDb(), persona: cardInfo, workspaceRoot: workspaceRoot(), tools: TOOLS.map((t) => t.name), note: '旧版 arc_hub_* 工具已重定向到 XINHU 数字中枢 1.0.5+；推荐同时安装 dsh-xinhu-hub / dsh-arc-bridge / dsh-arc-fishperson。' }
    },
  },
  {
    name: 'arc_hub_persona',
    description: '读取当前人格卡（蓝色小肥鱼，只读摘要）：路径、字数、前 400 字；不修改、不返回凭据。旧版加密海拉人设不再使用。',
    parameters: { type: 'object', properties: {}, additionalProperties: false },
    async execute() {
      const card = personaCard()
      if (!card || !fs.existsSync(card)) return { ok: false, error: '人格卡未找到', path: card || '' }
      const text = fs.readFileSync(card, 'utf8')
      return { ok: true, source: 'shared-persona-card', path: card, chars: text.length, note: '人格卡只读；与通用聊天插件/互通桥共用同一张卡。', excerpt: text.slice(0, 400) }
    },
  },
  {
    name: 'arc_hub_mode',
    description: '读取中枢运行模式（自动索引 / 版本 / 轮询信息）。只读；不修改 Hub 配置。',
    parameters: { type: 'object', properties: {}, additionalProperties: false },
    async execute() {
      try {
        const st = await hubCall('/api/status', null, { timeoutMs: 3000 })
        return { ok: true, base: hubBase(), version: st.version || '', autoIndex: st.autoIndex || null, indexing: st.indexing ? { running: !!st.indexing.running, phase: st.indexing.phase || '' } : null, mode: st.autoIndex ? 'auto-index' : 'manual' }
      } catch (e) { return { ok: false, base: hubBase(), error: String(e && e.message || e) } }
    },
  },
  {
    name: 'arc_hub_search',
    description: '在数字中枢文件索引里搜索（Hub /api/search，最多 20 条）；与 bridge_search / xinhu_files_search 同一份索引。',
    parameters: { type: 'object', properties: { q: { type: 'string', minLength: 1, maxLength: 200 }, limit: { type: 'integer', minimum: 1, maximum: 20 } }, required: ['q'], additionalProperties: false },
    async execute(args = {}) {
      const q = String(args.q || '').trim(); if (!q) throw new Error('q 不能为空')
      const limit = Math.max(1, Math.min(20, Number(args.limit) || 8))
      const j = await hubCall('/api/search', { q, limit }, { timeoutMs: 5000 })
      const rows = (Array.isArray(j.rows) ? j.rows : []).slice(0, limit).map((r) => ({ name: r.name, path: r.path, size: Number(r.size) || 0 }))
      return { ok: true, q, base: hubBase(), count: rows.length, rows }
    },
  },
  {
    name: 'arc_hub_open_dir',
    description: '在资源管理器打开目录（默认数字中枢数据目录 / 工作区）。只允许打开中枢或工作区内的路径；用于本机查看。',
    parameters: { type: 'object', properties: { path: { type: 'string', maxLength: 1000 } }, additionalProperties: false },
    async execute(args = {}) {
      const target = args.path ? path.resolve(String(args.path)) : hubRoot()
      const root = workspaceRoot(); const home = hubRoot()
      const lower = target.toLowerCase(); const ok = [root, home, memoryDb(), personaCard()].filter(Boolean).some((r) => { const x = path.resolve(r).toLowerCase(); return lower === x || lower.startsWith(x + path.sep) })
      if (!ok) return { ok: false, error: '只允许打开工作区或数字中枢内的路径', path: target }
      return { ok: true, opened: target, via: openFolder(target) ? 'explorer' : 'none' }
    },
  },
]

export function apply(ctx) {
  for (const tool of TOOLS) {
    ctx.tools.register({ ...tool, output: JSON_OUTPUT, execute: async (args) => clean(await tool.execute(args || {})) })
  }
}
