import { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

function pxToRem(px: number) {
  return `${px / 16}rem`
}

export default {
  theme: {
    colors: defaultTheme.colors,
    fontSize: {
      'xxs': pxToRem(10),
      'xs': pxToRem(12),
      'xs+': pxToRem(13),
      'sm': pxToRem(14),
      'sm+': pxToRem(15),
      'base': pxToRem(16),
      'base+': pxToRem(17),
      'lg': pxToRem(18),
      'lg+': pxToRem(19),
      'xl': pxToRem(20),
      '1.5xl': pxToRem(22),
      '2xl': pxToRem(24),
      '2.5xl': pxToRem(27),
      '3xl': pxToRem(30),
      '4xl': pxToRem(36),
      '4.5xl': pxToRem(42),
      '5xl': pxToRem(48),
      '6xl': pxToRem(64),
      '7xl': pxToRem(80),
      '8xl': pxToRem(96)
    }
  }
} satisfies Config
