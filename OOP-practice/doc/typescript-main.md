# TypeScript (`typescript/main.ts`) Class Diagram

```mermaid
classDiagram
    class Character {
      <<abstract>>
      +name: string
      #hp: number
      +attack() number
      +takeDamage(amount: number) void
      +heal(amount: number) void
      +isAlive() boolean
      +status() string
    }

    class Warrior {
      +attack() number
    }

    class Mage {
      -mana: number
      +attack() number
      +status() string
    }

    class Battle {
      +duel(a: Character, b: Character) void$
    }

    Character <|-- Warrior
    Character <|-- Mage
    Battle ..> Character : uses
```

## 説明
- `Character`: 抽象クラス。共通状態 (`name`, `hp`) と共通操作を保持し、`attack` の実装を派生クラスへ委譲。
- `Warrior`: `Character` を継承し、シンプルな近接攻撃を実装。
- `Mage`: `Character` を継承し、`mana` 消費つき攻撃と `status` の拡張表示を実装。
- `Battle`: `Character` 型だけを受け取って戦闘処理を実行。継承先の違いを意識せず同じコードで処理できる。
