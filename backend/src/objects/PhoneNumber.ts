export class PhoneNumber {
    private readonly value: string;

    constructor(value: string) {
        value = this.formate_string(value);
        
        if(value.length != 11){
            throw new Error(`PhoneNumber::constructor: Невозмжно создать телефон данного формаьа: ${value}, ожидается формат 8XXXXXXXXXX`);
        }
        
        this.value = value;
    }
    
    private formate_string(str: string): string {
        str = str.replaceAll('-', '');
        str = str.replaceAll(' ', '');

        str = str.replace('+7', '8');

        return str;
    }

    public equals(other: PhoneNumber): boolean {
        return this.value == other.value;
    }

    public toString(): string {
        return this.value;
    }

    public getValue(): string {
        return this.value;
    }

}
