import { Banner } from "./banner";
import { Print } from "./print";

/**
 * 委譲でインターフェース差分を吸収する Adapter。
 * @class PrintBanner
 * @implements Print
 */
export class PrintBanner implements Print {
  private banner: Banner;

  constructor(text: string) {
    this.banner = new Banner(text);
  }

  // Print.printWeak を Banner.showWithParen に委譲する。
  printWeak(): void {
    this.banner.showWithParen();
  }

  // Print.printStrong を Banner.showWithAster に委譲する。
  printStrong(): void {
    this.banner.showWithAster();
  }
}
