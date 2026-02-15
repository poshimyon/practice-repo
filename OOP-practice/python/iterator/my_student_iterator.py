from __future__ import annotations

from typing import TYPE_CHECKING

from .iterator_interface import Iterator
from .student import Student

if TYPE_CHECKING:
    from .my_student_list import MyStudentList


class MyStudentIterator(Iterator):
    def __init__(self, my_student_list: MyStudentList) -> None:
        self._my_student_list = my_student_list
        self._index = 0

    def has_next(self) -> bool:
        return self._index < self._my_student_list.get_last_num()

    def next(self) -> Student:
        student = self._my_student_list.get_student_at(self._index)
        self._index += 1
        return student
