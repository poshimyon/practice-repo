import { Student } from "./student";

export interface Iterator {
  hasNext(): boolean;
  next(): Student;
}

