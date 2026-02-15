export abstract class Character {
  constructor(public name: string, protected hp: number) {}

  abstract attack(): number;

  takeDamage(amount: number): void {
    this.hp = Math.max(0, this.hp - amount);
  }

  heal(amount: number): void {
    this.hp += amount;
  }

  isAlive(): boolean {
    return this.hp > 0;
  }

  status(): string {
    return `${this.name} HP: ${this.hp}`;
  }
}

class Warrior extends Character {
  attack(): number {
    return 18;
  }
}

class Mage extends Character {
  constructor(name: string, hp: number, private mana: number) {
    super(name, hp);
  }

  attack(): number {
    if (this.mana >= 10) {
      this.mana -= 10;
      return 25;
    }
    return 8;
  }

  status(): string {
    return `${super.status()} / MP: ${this.mana}`;
  }
}

class Battle {
  static duel(a: Character, b: Character): void {
    let turn = 1;
    while (a.isAlive() && b.isAlive()) {
      const aDamage = a.attack();
      b.takeDamage(aDamage);
      console.log(`Turn ${turn}: ${a.name} -> ${b.name} : ${aDamage} dmg`);
      if (!b.isAlive()) break;

      const bDamage = b.attack();
      a.takeDamage(bDamage);
      console.log(`Turn ${turn}: ${b.name} -> ${a.name} : ${bDamage} dmg`);
      turn += 1;
    }

    console.log("--- Result ---");
    console.log(a.status());
    console.log(b.status());
    console.log(`Winner: ${a.isAlive() ? a.name : b.name}`);
  }
}

const warrior = new Warrior("Leon", 90);
const mage = new Mage("Mira", 70, 40);

Battle.duel(warrior, mage);
