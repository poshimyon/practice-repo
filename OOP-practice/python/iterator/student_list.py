from .student import Student


class StudentList:
    def __init__(self) -> None:
        self._last = 0
        self._students: list[Student] = []

    def add_student(self, student: Student) -> None:
        self._students.append(student)
        self._last += 1

    def get_student_at(self, index: int) -> Student:
        return self._students[index]

    def get_last_num(self) -> int:
        return self._last
