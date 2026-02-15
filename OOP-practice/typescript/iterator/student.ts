export class Student {
  constructor(private name: string, private sex: string) {}

  getName(): string {
    return this.name;
  }

  getSex(): string {
    return this.sex;
  }
}
