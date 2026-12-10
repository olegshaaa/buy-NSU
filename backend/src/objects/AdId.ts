import { Id } from "./Id";

export class AdId extends Id{
    constructor(value: number = 1) {
        try {
            super(value);
        }
        catch {
            throw new Error(`AdId::constructor: Возникла ошибка при конструировании базового класса new Id(${value})`);
        }
    }

    public getValue(): number {
        return super.getValue();
    }

    public equals(other: AdId): boolean {
        return super.equals(other);
    }

    public toString(): string {
        return super.toString();
    }
}