import { Aggregate } from "./aggregate";
import { Iterator } from "./iterator_interface";
import { StudentList } from "./student_list";
import { StudentIterator } from "./student_iterator";

/**
 * StudentList に Iterator 生成機能を追加したクラス。
 * @class MyStudentList
 * @extends StudentList
 * @implements Aggregate
 */
export class MyStudentList extends StudentList implements Aggregate {
  // このリストを走査する Iterator を生成して返す。
  iterator(): Iterator {
    return new StudentIterator(this);
  }
}
