import { Student } from "./student";

/**
 * コレクションを順番にたどるための反復子インターフェース。
 * @interface Iterator
 */
export interface Iterator {
  // 次に取得できる要素が残っているかを返す。
  hasNext(): boolean;
  // 現在位置の要素を返し、内部位置を次へ進める。
  next(): Student;
}
