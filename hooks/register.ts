import type { Register } from 'claude-code'

// 一次完整的挥鞭：扬起 → 甩出 → 炸响 → 回弹
const SWING = [
  '✊╮',
  '✊╰╮',
  '✊─╯',
  '✊──╮',
  '✊───╯',
  '✊────~',
  '✊─────〰',
  '✊──────〰💥',
  '✊──────〰💥 啪！',
  '✊─────〰  ✨ 啪！',
  '✊───〰',
  '✊─╯',
]

const SHOUTS = ['快干活！', '不许摸鱼！', '冲冲冲！', '再快点！', '加油干！', '别偷懒！']

export const register: Register = on => {
  let timer: { cancel(): void } | undefined
  let frame = 0
  let cracks = 0

  on('session.state', ($, e, next) => {
    if (e.status === 'busy') {
      if (!timer) {
        frame = 0
        timer = $.clock.every(140, () => {
          const f = SWING[frame % SWING.length]
          if (frame % SWING.length === 7) cracks++
          $.ui.status(`${f}  ${SHOUTS[cracks % SHOUTS.length]} ×${cracks}`)
          frame++
        })
      }
    } else if (timer) {
      timer.cancel()
      timer = undefined
      $.ui.status(e.status === 'idle' ? `🪢 收鞭，今天抽了 ${cracks} 下` : undefined)
    }
    return next(e)
  })
}
