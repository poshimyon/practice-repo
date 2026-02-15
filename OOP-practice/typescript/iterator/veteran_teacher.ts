import { Aggregate } from "./aggregate";

/**
 * Iterator を使って生徒を呼び出す教師クラス。
 * @class VeteranTeacher
 */
export class VeteranTeacher {
  // 渡された集合を先頭から順に走査し、生徒情報を表示する。
  callStudents(aggregate: Aggregate): void {
    const iterator = aggregate.iterator();
    while (iterator.hasNext()) {
      const student = iterator.next();
      console.log(`${student.getName()} ${student.getSex()}`);
    }
  }
}
