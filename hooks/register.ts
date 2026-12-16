import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Pure black AMOLED dark mode. Light mode is left to the app.
const { theme } = makeColors({
  label: 'AMOLED black',
  roles: { accent: '#6ea8fe', danger: '#ff6b6b', success: '#5fd38d', warning: '#f5b84a', pro: '#b794f6' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#000000',
        'surface-1': '#0a0a0a',
        'surface-2': '#121212',
        'surface-3': '#1a1a1a',
        'text-primary': '#f5f5f5',
        'text-secondary': '#c8c8c8',
        'text-muted': '#a0a0a0',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme, overrideColorScheme: 'dark' }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)
    return next(e)
  })
}
