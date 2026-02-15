import { Aggregate } from "./aggregate";

export class VeteranTeacher {
  callStudents(aggregate: Aggregate): void {
    const iterator = aggregate.iterator();
    while (iterator.hasNext()) {
      const student = iterator.next();
      console.log(`${student.getName()} ${student.getSex()}`);
    }
  }
}
