import { expect, test } from 'claude-code/testing'

const PANE = {
  plugin: 'outline',
  component: 'Pane',
  requestId: 'outline',
  props: {
    title: 'Outline',
    isFocused: false,
    bodyColumns: 60,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 20 },
    view: {},
  },
} as const

test('入力したプロンプトが番号・時刻付きで並び、スラッシュコマンドと非ユーザー由来は除外される', async ($, on) => {
  on('command.register', () => ({ value: { command: 'outline' } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('prompt.submit', (_, e) => ({ text: e.text }))

  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  await $.prompt.submit({ text: '最初の質問\n2行目は出さない', wait: false, origin: { kind: 'composer' } })
  await $.prompt.submit({ text: '/outline', wait: false, origin: { kind: 'composer' }, command: { name: 'outline', args: '' } })
  await $.prompt.submit({ text: '通知', wait: false, origin: { kind: 'task-notification' } })
  await $.prompt.submit({ text: '二つ目', wait: false, origin: { kind: 'composer' } })

  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...PANE, surface })
    const first = await ui.find({ type: 'Text', text: /最初の質問/ })
    expect(first?.text).toMatch(/^#1 \d\d:\d\d 最初の質問$/)
    const second = await ui.find({ type: 'Text', text: /二つ目/ })
    expect(second?.text).toMatch(/^#2 \d\d:\d\d 二つ目$/)
    expect(await ui.find({ type: 'Text', text: /通知|\/outline|2行目/ })).toBeUndefined()
    await ui.unmount()
  }
})

test('空のときは案内を表示する', async ($) => {
  const ui = await $.ui.mount({ ...PANE, surface: 'terminal' })
  expect((await ui.find({ type: 'Text' }))?.text).toBe('まだプロンプトはありません。')
  await ui.unmount()
})
