# Python Iterator (`python/iterator/main.py`) Class Diagram

```mermaid
classDiagram
    class VeteranTeacher {
      +call_students(aggregate: Aggregate) None
    }

    class Aggregate {
      <<abstract>>
      +iterator() Iterator
    }

    class Iterator {
      <<abstract>>
      +has_next() bool
      +next() Student
    }

    class Student {
      -_name: str
      -_sex: str
      +get_name() str
      +get_sex() str
    }

    class StudentList {
      #_last: int
      #_students: list~Student~
      +add_student(student: Student) None
      +get_student_at(index: int) Student
      +get_last_num() int
    }

    class MyStudentList {
      +iterator() Iterator
    }

    class MyStudentIterator {
      -_my_student_list: MyStudentList
      -_index: int
      +has_next() bool
      +next() Student
    }

    StudentList <|-- MyStudentList
    Aggregate <|.. MyStudentList
    Iterator <|.. MyStudentIterator
    MyStudentIterator ..> MyStudentList
    VeteranTeacher ..> Aggregate : use
    VeteranTeacher ..> Iterator : use
```

## 説明
- `VeteranTeacher` は `Aggregate` から `Iterator` を取得し、`has_next()/next()` で生徒を順に呼び出す。
- `Aggregate` と `Iterator` を抽象化して、走査対象と走査手順を分離。
- `StudentList` は生徒管理の基本機能、`MyStudentList` は `iterator()` を提供する具体クラス。
- `MyStudentIterator` は `MyStudentList` を参照して順次アクセスを実装。
