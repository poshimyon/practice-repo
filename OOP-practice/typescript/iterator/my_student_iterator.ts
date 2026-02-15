import { Iterator } from "./iterator_interface";
import type { MyStudentList } from "./my_student_list";
import { Student } from "./student";

export class MyStudentIterator implements Iterator {
  private index = 0;

  constructor(private myStudentList: MyStudentList) {}

  hasNext(): boolean {
    return this.index < this.myStudentList.getLastNum();
  }

  next(): Student {
    const student = this.myStudentList.getStudentAt(this.index);
    this.index += 1;
    return student;
  }
}
