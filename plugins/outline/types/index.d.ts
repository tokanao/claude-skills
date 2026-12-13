// outline mod の $.state 契約
export type PromptEntry = {
  /** セッション内の通し番号（1 始まり） */
  n: number
  /** 送信時刻 HH:MM（ローカル時刻） */
  time: string
  /** プロンプト本文の1行目 */
  text: string
}

declare module 'claude-code' {
  interface PluginState {
    outline: { prompts: Shaped<PromptEntry[]> }
  }
}
