class Node<T> {
  prev: Node<T> | null;
  next: Node<T> | null;
  value: T;

  constructor(value: T) {
    this.prev = null;
    this.next = null;
    this.value = value;
  }
}

export class LinkedList<T> {
  private head: Node<T> | null;
  private tail: Node<T> | null;
  private length: number;

  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  append(value: T): void {
    let newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      if (this.tail) {
        newNode.prev = this.tail;
        this.tail.next = newNode;
        this.tail = newNode;
      }
    }
    this.length++;
  }

  delete(value: T): void {
    let current = this.head;
    if (!current) return;

    while (current && current.value != value) {
      current = current.next;
    }
    if (current) {
      if (current.prev) current.prev.next = current.next;
      else this.head = current.next;
      if (current.next) current.next.prev = current.prev;
      else this.tail = current.prev;
      this.length--;
    }
  }

  size(): number {
    return this.length;
  }

  search(value: T): number | null {
    let current = this.head;
    if (!current) return null;

    let count = 1;
    while (current && current.value != value) {
      current = current.next;
      count++;
    }
    if (current) {
      return count;
    }
    return null;
  }

  printList(): T[] {
    let result: T[] = [];
    let current = this.head;
    while (current) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }

  printListReverse(): T[] {
    let result: T[] = [];
    let current = this.tail;
    while (current) {
      result.push(current.value);
      current = current.prev;
    }
    return result;
  }

  getFirst(): T | null {
    return this.head ? this.head.value : null;
  }

  getLast(): T | null {
    return this.tail ? this.tail.value : null;
  }
}
