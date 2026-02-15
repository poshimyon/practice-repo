import { Iterator } from "./iterator_interface";

/**
 * Iterator を生成できる集合側インターフェース。
 * @interface Aggregate
 */
export interface Aggregate {
  // 集合の走査に使う Iterator を返す。
  iterator(): Iterator;
}
