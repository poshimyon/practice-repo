# TypeScript Iterator (`typescript/iterator/main.ts`) Class Diagram

```mermaid
classDiagram
    class VeteranTeacher {
      +callStudents(aggregate: Aggregate) void
    }

    class Aggregate {
      <<interface>>
      +iterator() Iterator
    }

    class Iterator {
      <<interface>>
      +hasNext() boolean
      +next() Student
    }

    class Student {
      -name: string
      -sex: string
      +getName() string
      +getSex() string
    }

    class StudentList {
      #last: number
      #students: Student[]
      +addStudent(student: Student) void
      +getStudentAt(index: number) Student
      +getLastNum() number
    }

    class MyStudentList {
      +iterator() Iterator
    }

    class MyStudentIterator {
      -myStudentList: MyStudentList
      -index: number
      +hasNext() boolean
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
- `VeteranTeacher` は `Aggregate` から `Iterator` を取得し、`hasNext()/next()` で生徒を順に呼び出す。
- `Aggregate` と `Iterator` をインターフェース化して、走査対象と走査手順を分離。
- `StudentList` は生徒管理の基本機能、`MyStudentList` は `iterator()` を提供する具体クラス。
- `MyStudentIterator` は `MyStudentList` を参照して順次アクセスを実装。
