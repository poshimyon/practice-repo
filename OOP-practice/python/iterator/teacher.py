from .aggregate import Aggregate


class VeteranTeacher:
    def call_students(self, aggregate: Aggregate) -> None:
        iterator = aggregate.iterator()
        while iterator.has_next():
            student = iterator.next()
            print(f"{student.get_name()} {student.get_sex()}")
