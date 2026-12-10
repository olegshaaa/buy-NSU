export class VkId {
    private readonly value: string;

    constructor(value: string) {
        if(!value.startsWith('@')){
            throw new Error(`VkId::constructor: VkId должен начинаться с @: ${value}`);
        }
        
        this.value = value;
    }

    public equals(other: VkId): boolean {
        return this.value == other.value;
    }

    public toString(): string {
        return this.value;
    }

    public getValue(): string {
        return this.value;
    }

}
