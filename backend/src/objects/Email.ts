export class Email {
    private readonly value: string;

    constructor(value: string) {
        if(
            !value.includes('@') ||
            !value.includes('.') ||
            value.endsWith('.') ||
            value.startsWith('@')
        ){
            throw new Error(`Email::constructor: Невозмжно создать email данного формата: ${value}, ожидается формат *@*.`);
        }
        
        this.value = value;
    }

    public equals(other: Email): boolean {
        return this.value == other.value;
    }

    public toString(): string {
        return this.value;
    }

    public getValue(): string {
        return this.value;
    }

}
