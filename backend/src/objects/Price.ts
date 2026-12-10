export class Price {
    private readonly value: number;

    constructor(value: number = 0) {
        if (!Number.isInteger(value) || value < 0) {
            throw new Error(`Price::constructor: Некорректная цена: ${value}. Цена должена быть целым неотрицательным числом.`);
        }
        this.value = value;
    }

    public getValue(): number {
        return this.value;
    }
    
    public toString(): string {
        return String(this.value);
    }
}