import { Student } from "./student";

export class StudentList {
  protected last = 0;
  protected students: Student[] = [];

  addStudent(student: Student): void {
    this.students[this.last] = student;
    this.last += 1;
  }

  getStudentAt(index: number): Student {
    return this.students[index];
  }

  getLastNum(): number {
    return this.last;
  }
}
