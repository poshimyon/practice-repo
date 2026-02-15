# Python (`python/main.py`) Class Diagram

```mermaid
classDiagram
    class Character {
      <<abstract>>
      +name: str
      +hp: int
      +attack() int
      +take_damage(amount: int) None
      +heal(amount: int) None
      +is_alive() bool
      +status() str
    }

    class Warrior {
      +attack() int
    }

    class Mage {
      +mana: int
      +attack() int
      +status() str
    }

    class Battle {
      +duel(a: Character, b: Character) None$
    }

    Character <|-- Warrior
    Character <|-- Mage
    Battle ..> Character : uses
```

## 説明
- `Character`: 共通インターフェースを持つ抽象基底クラス。`attack` は抽象メソッドで、サブクラス実装を強制。
- `Warrior`: `Character` を継承し、固定ダメージ攻撃を実装。
- `Mage`: `Character` を継承し、`mana` を使った攻撃ロジックと `status` のオーバーライドを実装。
- `Battle`: 2つの `Character` を受け取り、ポリモーフィズムで `attack` / `status` を共通呼び出しして戦闘進行。
