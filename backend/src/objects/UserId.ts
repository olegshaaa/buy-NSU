import { Id } from "./Id";

export class UserId extends Id{
    constructor(value: number = 1) {
        try {
            super(value);
        }
        catch {
            throw new Error(`UserId::constructor: Возникла ошибка при конструировании базового класса new Id(${value})`);
        }
    }

    public getValue(): number {
        return super.getValue();
    }

    public equals(other: UserId): boolean {
        return super.equals(other);
    }

    public toString(): string {
        return super.toString();
    }
}