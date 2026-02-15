from abc import ABC, abstractmethod

from .student import Student


class Iterator(ABC):
    @abstractmethod
    def has_next(self) -> bool:
        pass

    @abstractmethod
    def next(self) -> Student:
        pass

