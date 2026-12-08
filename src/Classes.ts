export class Counter {
    // Значение счётчика по умолчанию 0
    counter: number = 0;

    // В конструктор можно передать начальное значение
    constructor(start: number = 0) {
        this.counter = start;
    }

    // Увеличивает на 1 и возвращает результат
    increment(): number {
        this.counter += 1;
        return this.counter;
    }

    // Уменьшает на 1 и возвращает результат
    decrement(): number {
        this.counter -= 1;
        return this.counter;
    }
}
