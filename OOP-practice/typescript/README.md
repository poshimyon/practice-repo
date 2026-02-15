# TypeScript OOP Practice

## Run
1. npm init -y
2. npm i -D typescript ts-node @types/node
3. npx ts-node main.ts

## Focus points
- 抽象クラス (`Character`)
- 継承 (`Warrior`, `Mage`)
- ポリモーフィズム (`Battle.duel` が `Character` 型で統一処理)

## Iterator Pattern (課題1)
1. npx ts-node iterator_main.ts
2. npx ts-node iterator/main.ts

- `VeteranTeacher`
- `Aggregate` / `Iterator`
- `StudentList` / `MyStudentList` / `MyStudentIterator`
- `iterator/` フォルダ内でクラスごとに分割
