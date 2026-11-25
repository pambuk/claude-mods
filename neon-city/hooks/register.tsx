import type { Register, ThemeMessageRule, ThemeSetArgs, ThemeStyleColor } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.js'

// Night city: blue-black surfaces, neon cyan accent, teal message bubbles with a cut corner.
const { theme, problems } = makeColors({
  label: 'Neon City',
  only: 'dark',
  roles: { accent: '#00e5ff', danger: '#ff2a55', success: '#2ee07a', warning: '#ff9f1c', pro: '#c04bff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a0d1a',
        'surface-1': '#111527',
        'surface-2': '#181c31',
        'surface-3': '#1a1e32',
        'text-primary': '#f4f1dc',
        'text-secondary': '#c6c3ad',
        'text-muted': '#9a9886',
      },
    },
  },
})

const SKYLINE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'skyline', glass: { blur: 10, tint: '#0a0d1a', opacity: 0.4 } },
}

// A translucent teal panel with one chamfered corner and a thin cyan edge, as a nine-slice.
const bubble = (d: string, fill: ThemeStyleColor, edge: ThemeStyleColor): ThemeMessageRule['fill'] => ({
  vector: { viewBox: 48, slice: 16, paths: [{ d, color: fill }, { d, strokeWidth: 1.5, color: edge }] },
})

const LOOK: ThemeSetArgs = {
  ...SKYLINE,
  style: {
    Heading: { fontFamily: ['mono'], letterSpacing: 1.5, fontWeight: 'bold' },
    UserMessage: {
      color: '#eafff7',
      backgroundColor: '#1f7f66',
      fill: bubble('M0 0H38L48 10V48H0Z', '#1f7f66', '#7ff5d8'),
      radius: 0,
      shadow: { blur: 6, color: '#7ff5d899' },
      paddingX: 16,
      paddingY: 12,
    },
    AssistantMessage: {
      color: '#dcf8ef',
      backgroundColor: '#0d2a36',
      fill: bubble('M0 0H48V48H10L0 38Z', '#0d2a36', '#2fd4c8'),
      radius: 0,
      shadow: { blur: 6, color: '#2fd4c899' },
      paddingX: 16,
      paddingY: 12,
    },
    ToolUse: { fontFamily: ['mono'], backgroundColor: '#0f1a2b', radius: 0, paddingX: 8 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.toast(unpainted)

    // No status line when nothing draws the theme: a terminal session would show it on every start.
    try {
      await $.theme.set(LOOK)
    } catch (error) {
      $.ui.toast(String(error))
      await $.theme.set(SKYLINE)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.props.scene !== 'skyline' || (e.surface !== 'desktop' && e.surface !== 'mobile')) return next(e)
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="Neon streaks in teal and magenta over warm bokeh" isInteractive />
  })
}
