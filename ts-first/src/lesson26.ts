// Завдання 1 (Спосіб А: без конструктора, властивості readonly)
class CanvasNode1WithoutConstructor {
  readonly x = 0;
  readonly y = 0;
}

// Завдання 1 (Спосіб Б: з конструктором, властивості readonly)
class CanvasNode1WithConstructor {
  readonly x: number;
  readonly y: number;

  constructor() {
    this.x = 0;
    this.y = 0;
  }
}

// Завдання 2 (додавання методу move)
class CanvasNode2 {
  x = 0;
  y = 0;

  move(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

// Завдання 3 (додавання геттера position)
class CanvasNode3 {
  x: number;
  y: number;

  constructor(position?: { x: number; y: number }) {
    this.x = position?.x ?? 0;
    this.y = position?.y ?? 0;
  }

  get position() {
    return {
      x: this.x,
      y: this.y,
    };
  }

  move(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

// Завдання 4 (приватні поля #x, #y + геттер та сеттер position)
class CanvasNode4 {
  #x: number;
  #y: number;

  constructor(position?: { x: number; y: number }) {
    this.#x = position?.x ?? 0;
    this.#y = position?.y ?? 0;
  }

  get position() {
    return {
      x: this.#x,
      y: this.#y,
    };
  }

  set position(pos: { x: number; y: number }) {
    this.#x = pos.x;
    this.#y = pos.y;
  }

  move(x: number, y: number) {
    this.#x = x;
    this.#y = y;
  }
}

// Перевірка роботи
const node1 = new CanvasNode1WithoutConstructor();
const node1b = new CanvasNode1WithConstructor();
console.log(node1.x, node1.y, node1b.x, node1b.y);

const node2 = new CanvasNode2();
node2.move(10, 20);
console.log(node2.x, node2.y);

const node3 = new CanvasNode3({ x: 5, y: 15 });
console.log(node3.position);

const node4 = new CanvasNode4();
node4.position = { x: 10, y: 20 };
console.log(node4.position);
