export class Id {
    private readonly value: number;

    constructor(value: number = 1) {
        if (!Number.isInteger(value) || value < 0) {
            throw new Error(`Id::constructor: Некорректный ID: ${value}. ID должен быть целым неотрицательным числом.`);
        }
        this.value = value;
    }

    public getValue(): number {
        return this.value;
    }

    public equals(other: Id): boolean {
        return this.value === other.value;
    }

    public toString(): string {
        return String(this.value);
    }
}