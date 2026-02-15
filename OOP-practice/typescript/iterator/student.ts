/**
 * 生徒1人分のデータを保持する値オブジェクト。
 * @class Student
 */
export class Student {
  // name は氏名、sex は性別コードを保持する。
  constructor(private name: string, private sex: string) {}

  // 氏名を返す。
  getName(): string {
    return this.name;
  }

  // 性別コードを返す。
  getSex(): string {
    return this.sex;
  }
}
