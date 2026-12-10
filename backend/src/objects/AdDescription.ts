export class AdDescription {
    private value: string;

    constructor(value: string = '') {
        this.value = value;
    }

    public toString(): string {
        return this.value;
    }
}