from .my_student_list import MyStudentList
from .student import Student
from .teacher import VeteranTeacher


def run() -> None:
    student_list = MyStudentList()
    student_list.add_student(Student("Akai Ryota", "M"))
    student_list.add_student(Student("Shiha Satomi", "F"))
    student_list.add_student(Student("Okada Mio", "F"))
    student_list.add_student(Student("Nishimori Shunsuke", "M"))
    student_list.add_student(Student("Nakanomori Rena", "F"))

    teacher = VeteranTeacher()
    teacher.call_students(student_list)


if __name__ == "__main__":
    run()
