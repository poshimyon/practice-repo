/**
 * 既存ライブラリ側を想定したクラス。
 * @class Banner
 */
export class Banner {
  constructor(private text: string) {}

  // 丸括弧で囲んで表示する。
  showWithParen(): void {
    console.log(`(${this.text})`);
  }

  // アスタリスクで囲んで表示する。
  showWithAster(): void {
    console.log(`*${this.text}*`);
  }
}
