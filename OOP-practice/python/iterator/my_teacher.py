from .my_student_list import MyStudentList
from .student import Student
from .teacher import VeteranTeacher


class MyTeacher(VeteranTeacher):
    def __init__(self) -> None:
        self.student_list: MyStudentList | None = None

    def create_student_list(self) -> None:
        students = MyStudentList()
        students.add_student(Student("Akai Ryota", "M"))
        students.add_student(Student("Shiha Satomi", "F"))
        students.add_student(Student("Okada Mio", "F"))
        students.add_student(Student("Nishimori Shunsuke", "M"))
        students.add_student(Student("Nakanomori Rena", "F"))
        self.student_list = students

    def call_students(self) -> None:
        if self.student_list is None:
            raise RuntimeError("create_student_list() must be called first")
        super().call_students(self.student_list)
