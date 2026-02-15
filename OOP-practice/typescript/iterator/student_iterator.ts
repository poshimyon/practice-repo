import { Iterator } from "./iterator_interface";
import type { MyStudentList } from "./my_student_list";
import { Student } from "./student";

/**
 * MyStudentList 専用の Iterator 実装。
 * @class StudentIterator
 * @implements Iterator
 */
export class StudentIterator implements Iterator {
  // 次に読む要素の位置。
  private index = 0;

  constructor(private myStudentList: MyStudentList) {}

  // まだ未読の要素が残っているか判定する。
  hasNext(): boolean {
    return this.index < this.myStudentList.getLastNum();
  }

  // 現在位置の生徒を返して、読み取り位置を1つ進める。
  next(): Student {
    const student = this.myStudentList.getStudentAt(this.index);
    this.index += 1;
    return student;
  }
}
