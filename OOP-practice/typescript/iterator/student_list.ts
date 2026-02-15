import { Student } from "./student";

/**
 * Student を配列で保持する基本コレクションクラス。
 * @class StudentList
 */
export class StudentList {
  // last は次に追加する位置（= 要素数）を表す。
  protected last = 0;
  // 生徒データ本体。
  protected students: Student[] = [];

  // 生徒を末尾に追加する。
  addStudent(student: Student): void {
    this.students[this.last] = student;
    this.last += 1;
  }

  // 指定インデックスの生徒を返す。
  getStudentAt(index: number): Student {
    return this.students[index];
  }

  // 現在の生徒数を返す。
  getLastNum(): number {
    return this.last;
  }
}
