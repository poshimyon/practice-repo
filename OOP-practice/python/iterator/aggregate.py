from abc import ABC, abstractmethod

from .iterator_interface import Iterator


class Aggregate(ABC):
    @abstractmethod
    def iterator(self) -> Iterator:
        pass

