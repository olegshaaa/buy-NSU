export class TelegramId {
    private readonly value: string;

    constructor(value: string) {
        if(!value.startsWith('@')){
            throw new Error(`TelegramId::constructor: TelegramId должен начинаться с @: ${value}`);
        }
        
        this.value = value;
    }

    public equals(other: TelegramId): boolean {
        return this.value == other.value;
    }

    public toString(): string {
        return this.value;
    }

    public getValue(): string {
        return this.value;
    }

}
