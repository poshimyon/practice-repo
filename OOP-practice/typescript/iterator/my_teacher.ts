import { MyStudentList } from "./my_student_list";
import { Student } from "./student";
import { VeteranTeacher } from "./veteran_teacher";

/**
 * `MyTeacher` 名で利用するコード向けのラッパークラス。
 * 内部では `VeteranTeacher` の実装を使い、同じ呼び出しを提供する。
 * @class MyTeacher
 * @extends VeteranTeacher
 */
export class MyTeacher extends VeteranTeacher {
  private studentList: MyStudentList | null = null;

  // サンプル用の生徒リストを組み立てる。
  createStudentList(): void {
    const students = new MyStudentList();
    students.addStudent(new Student("Akai Ryota", "M"));
    students.addStudent(new Student("Shiha Satomi", "F"));
    students.addStudent(new Student("Okada Mio", "F"));
    students.addStudent(new Student("Nishimori Shunsuke", "M"));
    students.addStudent(new Student("Nakanomori Rena", "F"));
    this.studentList = students;
  }

  // 事前に作成した生徒リストを使って呼び出しを実行する。
  callStudents(): void {
    if (!this.studentList) {
      throw new Error("createStudentList() must be called first");
    }
    super.callStudents(this.studentList);
  }
}
