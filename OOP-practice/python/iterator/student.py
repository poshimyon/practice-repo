from dataclasses import dataclass


@dataclass
class Student:
    _name: str
    _sex: str

    def get_name(self) -> str:
        return self._name

    def get_sex(self) -> str:
        return self._sex
