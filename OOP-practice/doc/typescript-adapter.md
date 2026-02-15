# TypeScript Adapter (`typescript/adapter/main.ts`) Class Diagram

## Inheritance Adapter

```mermaid
classDiagram
    class Print {
      <<interface>>
      +printWeak() void
      +printStrong() void
    }

    class Banner {
      -text: string
      +showWithParen() void
      +showWithAster() void
    }

    class PrintBanner_Inheritance {
      +printWeak() void
      +printStrong() void
    }

    Banner <|-- PrintBanner_Inheritance
    Print <|.. PrintBanner_Inheritance
```

## Delegation Adapter

```mermaid
classDiagram
    class Print {
      <<interface>>
      +printWeak() void
      +printStrong() void
    }

    class Banner {
      -text: string
      +showWithParen() void
      +showWithAster() void
    }

    class PrintBanner_Delegation {
      -banner: Banner
      +printWeak() void
      +printStrong() void
    }

    Print <|.. PrintBanner_Delegation
    PrintBanner_Delegation *-- Banner
```

## 説明
- Adapter パターンは、互換性のないインターフェース同士の差分を吸収する。
- 継承版は `PrintBanner` が `Banner` を継承し、`Print` の要求を `Banner` のメソッドに対応付ける。
- 委譲版は `PrintBanner` が `Banner` を内部に持ち、呼び出しを委譲して `Print` を満たす。
- 利用側は `Print` だけを見ればよく、`Banner` の詳細を知らずに使える。
