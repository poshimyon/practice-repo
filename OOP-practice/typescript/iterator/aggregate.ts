import { Iterator } from "./iterator_interface";

export interface Aggregate {
  iterator(): Iterator;
}

