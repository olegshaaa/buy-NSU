export class AdId {
    private readonly value: number;

    constructor(value: number) {
        if (!Number.isInteger(value) || value <= 0) {
            throw new Error(`AdId::constructor: Некорректный ID: ${value}. ID должен быть целым положительным числом.`);
        }
        this.value = value;
    }

    public getValue(): number {
        return this.value;
    }

    public equals(other: AdId): boolean {
        return this.value == other.value;
    }

    public toString(): string {
        return String(this.value);
    }
}