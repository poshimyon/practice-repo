import { MyStudentList } from "./my_student_list";
import { Student } from "./student";
import { VeteranTeacher } from "./veteran_teacher";

// ここから Iterator パターンの実行サンプル。
const studentList = new MyStudentList();
studentList.addStudent(new Student("Akai Ryota", "M"));
studentList.addStudent(new Student("Shiha Satomi", "F"));
studentList.addStudent(new Student("Okada Mio", "F"));
studentList.addStudent(new Student("Nishimori Shunsuke", "M"));
studentList.addStudent(new Student("Nakanomori Rena", "F"));

const teacher = new VeteranTeacher();
teacher.callStudents(studentList);
