window.__ModuleLoader__.load({
  id: 'dsh-arc-hub',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'dsh-arc-hub'
    const HUB_BASE = 'http://127.0.0.1:4787/'
    const ZH = {
      'settings.label': '弧梦中枢',
      'settings.title': '弧梦中枢 · 旧版兼容入口',
      'settings.subtitle': '旧版 arc_hub_* 工具已重定向到 XINHU 数字中枢 1.0.5+；不再需要加密海拉人设或 8799 端口。与数字中枢 / 互通桥 / 通用聊天插件共用同一 Hub、共用记忆与人格卡。',
      'settings.openHub': '打开数字中枢',
      'settings.openMemory': '打开记忆区',
      'settings.openBridge': '打开互通桥',
      'settings.tools': '兼容工具：arc_hub_status / arc_hub_persona / arc_hub_mode / arc_hub_search / arc_hub_open_dir。',
      'settings.tip': '小白建议：只装「数字中枢 + 互通桥 + 通用聊天插件 + 伪人插件」即可；本包留给仍调用 arc_hub_* 的旧会话。中英双语随 DSH 语言切换。'
    }
    const EN = {
      'settings.label': 'Arc Hub',
      'settings.title': 'Arc Hub · Legacy Compat Entry',
      'settings.subtitle': 'Legacy arc_hub_* tools are redirected to XINHU Digital Hub 1.0.5+. No encrypted Hela persona or port 8799 needed. Shares the same Hub, memory and persona card as Digital Hub, Arc Bridge and Arc Chat.',
      'settings.openHub': 'Open Digital Hub',
      'settings.openMemory': 'Open memory',
      'settings.openBridge': 'Open bridge',
      'settings.tools': 'Compat tools: arc_hub_status / arc_hub_persona / arc_hub_mode / arc_hub_search / arc_hub_open_dir.',
      'settings.tip': 'For new users: install Digital Hub + Arc Bridge + Arc Chat + persona plugin. This package remains for older sessions that call arc_hub_*. UI follows the DSH language.'
    }
    function openHub(mode) { try { window.open(HUB_BASE + '#' + (mode || ''), '_blank', 'noopener,noreferrer') } catch (error) {} }
    function HubIcon({ size = 20, active = false }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true, style: { display: 'block', color: active ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-label-secondary)' } },
        h('circle', { cx: 12, cy: 12, r: 8.5, stroke: 'currentColor', strokeWidth: 1.5 }),
        h('path', { d: 'M12 3.5v17M3.5 12h17M5.8 6.2c4 2.2 8.4 2.2 12.4 0M5.8 17.8c4-2.2 8.4-2.2 12.4 0', stroke: 'currentColor', strokeWidth: 1.2 }))
    }
    function SettingsPanel() {
      const t = SettingsPanel.translate
      const pageStyle = { minHeight: '100%', padding: '28px 28px 48px', color: 'var(--dsw-alias-label-primary)', fontFamily: 'var(--dsw-font-family, "Microsoft YaHei", system-ui, sans-serif)' }
      const wrapStyle = { maxWidth: 760, margin: '0 auto' }
      const cardStyle = { border: '1px solid var(--dsw-alias-border-l1)', borderRadius: 12, background: 'var(--dsw-alias-bg-layer-1)', padding: '18px 18px 16px', marginTop: 14 }
      const subStyle = { margin: '8px 0 0', color: 'var(--dsw-alias-label-secondary)', fontSize: 12, lineHeight: 1.75 }
      const btn = { border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 7, background: 'var(--dsw-alias-bg-layer-2)', color: 'var(--dsw-alias-brand-primary)', padding: '7px 11px', fontSize: 12, cursor: 'pointer' }
      const primary = { ...btn, background: 'var(--dsw-alias-brand-primary)', color: 'var(--dsw-alias-bg-base)', borderColor: 'transparent', fontWeight: 600 }
      return h('div', { style: pageStyle }, h('div', { style: wrapStyle },
        h('h1', { style: { margin: 0, fontSize: 22, letterSpacing: '.02em' } }, t('settings.title')),
        h('p', { style: subStyle }, t('settings.subtitle')),
        h('div', { style: cardStyle },
          h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' } },
            h('button', { type: 'button', style: primary, onClick: function () { openHub('') } }, t('settings.openHub')),
            h('button', { type: 'button', style: btn, onClick: function () { openHub('memory') } }, t('settings.openMemory')),
            h('button', { type: 'button', style: btn, onClick: function () { openHub('bridge') } }, t('settings.openBridge'))
          ),
          h('p', { style: { ...subStyle, marginTop: 16 } }, t('settings.tools')),
          h('p', { style: { ...subStyle, marginTop: 8 } }, t('settings.tip'))
        )
      ))
    }
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        SettingsPanel.translate = ctx.locale.bind(NS)
        ctx.slots.inject('settings.section', function () {
          return ctx.slots.register({ name: 'settings.section', id: 'arc-hub', order: 25, label: function () { return SettingsPanel.translate('settings.label') } }, SettingsPanel)
        })
        ctx.slots.inject('sidebar.panellist', function () {
          return ctx.slots.register({ name: 'sidebar.panellist', id: 'arc-hub', order: 23, label: function () { return SettingsPanel.translate('settings.label') } }, HubIcon)
        })
      },
    }
  },
})
