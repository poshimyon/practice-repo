import { Aggregate } from "./aggregate";
import { Iterator } from "./iterator_interface";
import { MyStudentIterator } from "./my_student_iterator";
import { StudentList } from "./student_list";

export class MyStudentList extends StudentList implements Aggregate {
  iterator(): Iterator {
    return new MyStudentIterator(this);
  }
}
