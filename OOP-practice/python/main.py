from __future__ import annotations

from abc import ABC, abstractmethod


class Character(ABC):
    def __init__(self, name: str, hp: int) -> None:
        self.name = name
        self.hp = hp

    @abstractmethod
    def attack(self) -> int:
        pass

    def take_damage(self, amount: int) -> None:
        self.hp = max(0, self.hp - amount)

    def heal(self, amount: int) -> None:
        self.hp += amount

    def is_alive(self) -> bool:
        return self.hp > 0

    def status(self) -> str:
        return f"{self.name} HP: {self.hp}"


class Warrior(Character):
    def attack(self) -> int:
        return 18


class Mage(Character):
    def __init__(self, name: str, hp: int, mana: int) -> None:
        super().__init__(name, hp)
        self.mana = mana

    def attack(self) -> int:
        if self.mana >= 10:
            self.mana -= 10
            return 25
        return 8

    def status(self) -> str:
        return f"{super().status()} / MP: {self.mana}"


class Battle:
    @staticmethod
    def duel(a: Character, b: Character) -> None:
        turn = 1
        while a.is_alive() and b.is_alive():
            a_damage = a.attack()
            b.take_damage(a_damage)
            print(f"Turn {turn}: {a.name} -> {b.name} : {a_damage} dmg")
            if not b.is_alive():
                break

            b_damage = b.attack()
            a.take_damage(b_damage)
            print(f"Turn {turn}: {b.name} -> {a.name} : {b_damage} dmg")
            turn += 1

        print("--- Result ---")
        print(a.status())
        print(b.status())
        print(f"Winner: {a.name if a.is_alive() else b.name}")


if __name__ == "__main__":
    warrior = Warrior("Leon", 90)
    mage = Mage("Mira", 70, 40)
    Battle.duel(warrior, mage)
