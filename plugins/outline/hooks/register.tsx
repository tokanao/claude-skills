import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { PromptEntry } from '../types'

const PANE = 'outline'
const TITLE = 'Outline'
// 保存形式を変えたら shape のタグを上げる（旧形式の値はリロード後も残るため）
const prompts = atom({ plugin: 'outline', key: 'prompts' } as const, [], {
  shape: 'prompts-1',
})

const pad = (v: number) => String(v).padStart(2, '0')

// 人が入力したプロンプトだけを記録する（プラグイン・SDK・通知由来は除外）
const isTyped = (kind: string) => kind === 'composer' || kind === 'bridge'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'outline',
      description: '自分のプロンプト一覧をペインに表示する',
    })
    // 画面のない headless 実行では開けないので失敗は無視する
    $.ui.open({ id: PANE, title: TITLE }).catch(() => undefined)

    return next(e)
  })

  on('command.run', { command: 'outline' }, async $ => {
    await $.ui.open({ id: PANE, title: TITLE })

    return { text: 'Outline ペインを開きました。' }
  })

  on('prompt.submit', async ($, e, next) => {
    const text = e.text.trim().split('\n')[0]?.trim() ?? ''
    if (isTyped(e.origin.kind) && !e.isMeta && !e.command && text !== '') {
      const d = new Date()
      const time = `${pad(d.getHours())}:${pad(d.getMinutes())}`
      await update($, prompts, list => {
        const n = (list[list.length - 1]?.n ?? 0) + 1
        const entry: PromptEntry = { n, time, text }
        return [...list, entry].slice(-500)
      })
    }

    return next(e)
  }).catch(($, e, next) => next(e)) // 記録に失敗してもプロンプト送信は止めない

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text } = $.ui.resolve(e)
    const list = await read($, prompts)
    const rows = Math.max(1, e.props.scroll?.bodyRows ?? (e.viewport?.rows ?? 24) - 4)
    const cols = Math.max(10, e.props.bodyColumns ?? 40)

    return (
      <Box flexDirection="column">
        {list.length === 0 && <Text dimColor>まだプロンプトはありません。</Text>}
        {list.slice(-rows).map(p => {
          const head = `#${p.n} ${p.time} `
          // 全角文字を考慮して大まかに幅を半分で見積もる
          const room = Math.max(4, Math.floor((cols - head.length) / 2))
          const body = p.text.length > room ? `${p.text.slice(0, room - 1)}…` : p.text
          return (
            <Text>
              <Text dimColor>{head}</Text>
              {body}
            </Text>
          )
        })}
      </Box>
    )
  })
}
