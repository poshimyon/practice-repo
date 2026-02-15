import { Print } from "./print";
import { PrintBanner } from "./print_banner";

// 委譲版 Adapter の実行例。
export function runDelegationExample(): void {
  console.log("--- Adapter (Delegation) ---");
  const printer: Print = new PrintBanner("Adapter");
  printer.printWeak();
  printer.printStrong();
}
