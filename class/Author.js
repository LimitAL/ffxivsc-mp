export class Author extends User {
  blackState = 0;

  constructor(data) {
    super(data);
    this.blackState = data.blackState;
  }
}