export interface Options {
  upper: string
  lower: string
  numbers: string
  symbols: string
}
export const CHAR_SETS_OPTIONS: Options = {
  upper: 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnñopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '@#$%^&*()_+~`|}{[]:;><,.-=!',
}
