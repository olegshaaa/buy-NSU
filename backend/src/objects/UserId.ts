export class UserId {
    // readonly делает поле доступным только для чтения внутри класса.
    // Мы не сможем изменить его после создания объекта.
    private readonly value: number;

    constructor(value: number) {
        if (!Number.isInteger(value) || value <= 0) {
            throw new Error(`UserId::constructor: Некорректный ID: ${value}. ID должен быть целым положительным числом.`);
        }
        this.value = value;
    }

    public getValue(): number {
        return this.value;
    }

    public equals(other: UserId): boolean {
        return this.value == other.value;
    }

    public toString(): string {
        return String(this.value);
    }
}