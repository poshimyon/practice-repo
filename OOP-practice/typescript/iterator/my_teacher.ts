import { MyStudentList } from "./my_student_list";
import { Student } from "./student";
import { VeteranTeacher } from "./teacher";

// Compatibility wrapper for older entry points.
export class MyTeacher extends VeteranTeacher {
  private studentList: MyStudentList | null = null;

  createStudentList(): void {
    const students = new MyStudentList();
    students.addStudent(new Student("Akai Ryota", "M"));
    students.addStudent(new Student("Shiha Satomi", "F"));
    students.addStudent(new Student("Okada Mio", "F"));
    students.addStudent(new Student("Nishimori Shunsuke", "M"));
    students.addStudent(new Student("Nakanomori Rena", "F"));
    this.studentList = students;
  }

  callStudents(): void {
    if (!this.studentList) {
      throw new Error("createStudentList() must be called first");
    }
    super.callStudents(this.studentList);
  }
}
