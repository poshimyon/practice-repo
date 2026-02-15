from .aggregate import Aggregate
from .iterator_interface import Iterator
from .my_student_iterator import MyStudentIterator
from .student_list import StudentList


class MyStudentList(StudentList, Aggregate):
    def iterator(self) -> Iterator:
        return MyStudentIterator(self)
