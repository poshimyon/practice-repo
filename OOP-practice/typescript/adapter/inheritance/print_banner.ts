import { Banner } from "./banner";
import { Print } from "./print";

/**
 * 継承でインターフェース差分を吸収する Adapter。
 * @class PrintBanner
 * @extends Banner
 * @implements Print
 */
export class PrintBanner extends Banner implements Print {
  // Print.printWeak を Banner.showWithParen に対応付ける。
  printWeak(): void {
    this.showWithParen();
  }

  // Print.printStrong を Banner.showWithAster に対応付ける。
  printStrong(): void {
    this.showWithAster();
  }
}
