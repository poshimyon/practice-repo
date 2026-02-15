import { Print } from "./print";
import { PrintBanner } from "./print_banner";

// 継承版 Adapter の実行例。
export function runInheritanceExample(): void {
  console.log("--- Adapter (Inheritance) ---");
  const printer: Print = new PrintBanner("Adapter");
  printer.printWeak();
  printer.printStrong();
}
