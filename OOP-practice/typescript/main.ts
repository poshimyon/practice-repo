/**
 * 登場キャラの共通ルールを定義する土台クラス。
 * abstract class は直接 new せず、子クラスに継承して使う。
 * @class Character
 * @abstract
 */
export abstract class Character {
  // constructor はキャラ作成時に最初に呼ばれる処理。
  // public name: 外部から読める名前
  // protected hp: 子クラスから使えるが、外部から直接は触れない体力
  constructor(public name: string, protected hp: number) {}

  // abstract は「子クラスで必ず実装する」約束。
  // number は「攻撃で与えるダメージ量」を返す意味。
  abstract attack(): number;

  // ダメージを受ける処理
  // Math.max(0, ...) で HP が 0 未満にならないようにする。
  takeDamage(amount: number): void {
    this.hp = Math.max(0, this.hp - amount);
  }

  // 回復処理
  heal(amount: number): void {
    this.hp += amount;
  }

  // HP が 1 以上なら生存中と判定
  isAlive(): boolean {
    return this.hp > 0;
  }

  // 現在の状態を文字列で返す（表示用）
  status(): string {
    return `${this.name} HP: ${this.hp}`;
  }
}

/**
 * Character を継承した戦士クラス。
 * @class Warrior
 * @extends Character
 */
class Warrior extends Character {
  // 戦士は毎回同じ強さで攻撃
  attack(): number {
    return 18;
  }
}

/**
 * Character を継承した魔法使いクラス。
 * @class Mage
 * @extends Character
 */
class Mage extends Character {
  // 魔法使いは HP に加えて mana（MP）も持つ。
  constructor(name: string, hp: number, private mana: number) {
    // super(...) で親クラス Character の初期化を行う。
    super(name, hp);
  }

  // MP が 10 以上なら強い魔法、足りなければ弱い攻撃を使う。
  attack(): number {
    if (this.mana >= 10) {
      // 強い魔法を使ったので MP を 10 消費
      this.mana -= 10;
      return 25;
    }
    return 8;
  }

  // 親クラスの status に MP 情報を追加して表示
  status(): string {
    return `${super.status()} / MP: ${this.mana}`;
  }
}

/**
 * 戦闘進行を担当するクラス。
 * @class Battle
 */
class Battle {
  // static は「インスタンスを作らずクラス名から直接呼べる」メソッド。
  // duel(a, b) は 2 人のどちらかが倒れるまで戦わせる。
  static duel(a: Character, b: Character): void {
    let turn = 1;

    // 2 人とも生きている間は戦闘を続ける
    while (a.isAlive() && b.isAlive()) {
      // a の攻撃
      const aDamage = a.attack();
      b.takeDamage(aDamage);
      console.log(`Turn ${turn}: ${a.name} -> ${b.name} : ${aDamage} dmg`);
      if (!b.isAlive()) break;

      // b の反撃
      const bDamage = b.attack();
      a.takeDamage(bDamage);
      console.log(`Turn ${turn}: ${b.name} -> ${a.name} : ${bDamage} dmg`);
      turn += 1;
    }

    // 最終結果を表示
    console.log("--- Result ---");
    console.log(a.status());
    console.log(b.status());
    console.log(`Winner: ${a.isAlive() ? a.name : b.name}`);
  }
}

// ここから実行サンプル
const warrior = new Warrior("Leon", 90);
const mage = new Mage("Mira", 70, 40);

Battle.duel(warrior, mage);
