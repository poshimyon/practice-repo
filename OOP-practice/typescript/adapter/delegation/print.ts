/**
 * 利用側が期待する出力インターフェース。
 * @interface Print
 */
export interface Print {
  // 弱い強調で表示する。
  printWeak(): void;
  // 強い強調で表示する。
  printStrong(): void;
}
