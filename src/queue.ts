export class Queue<T = number | string> {
  private array: T[];

  constructor() {
    this.array = [];
  }

  push(value: T): void {
    this.array.push(value);
  }

  isEmpty(): boolean {
    return this.array.length === 0;
  }

  top(): T | undefined {
    if (this.isEmpty()) return;
    return this.array[this.array.length - 1];
  }

  pop(): T | undefined {
    if (this.isEmpty()) return;
    return this.array.pop();
  }

  enqueue(value: T): void {
    this.array.push(value);
  }

  dequeue(): T | undefined {
    return this.array.shift();
  }

  front(): T | undefined {
    if (this.isEmpty()) return;
    return this.array[0];
  }

  get size(): number {
    return this.array.length;
  }
}
