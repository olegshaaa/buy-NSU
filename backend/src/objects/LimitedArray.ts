import { MySqlYearBuilder } from "drizzle-orm/mysql-core";

export class LimitedArray<Type> {
    private elems: Type[];
    private readonly capacity: number;

    constructor(capacity: number) {
        if(capacity <= 0){
            throw new Error(`LimitedArray::constructor: Вмесимость должна быть > 0, невозвомжно создать массив с вместительностью: ${capacity}`);
        }
        
        this.elems = [];
        this.capacity = capacity;
    }
    
    public getSize(): number {
        return this.elems.length;
    }

    public getCapacity(): number {
        return this.capacity;
    }
    
    public getAll(): readonly Type[] {
        return this.elems;
    }
    
    public isFull(): Boolean {
        return this.elems.length == this.capacity;
    }

    public push(item: Type): LimitedArray<Type> {
        if(this.getSize() >= this.capacity){
            throw new Error(`LimitedArray::push: Массив переполнен. Невозможно добавить объект`);
        }
        
        this.elems.push(item);

        return this;
    }
    
    public pop() {
        this.elems.pop();
    }
    
    public removeAt(index: number): Type {
        if (index < 0 || index > this.elems.length) {
            throw new Error(`LimitedArray::removeAt: Индекс ${index} вне диапазона [0, ${this.elems.length}]`);
        }
        
        const removed = this.elems.splice(index, 1);
        
        if(removed[0] == undefined){
            throw new Error(`LimitedArray::removeAt: Не удалось удалить объект по индексу`);
        }
        
        return removed[0];
    }
    
    public remove(item: Type) {
        const index = this.elems.indexOf(item);
        if (index == -1) {
            throw new Error(`LimitedArray::remove: Элемента не существует, выход за пределы индексов`);
        }
        this.elems.splice(index, 1);
    }

    public insert(index: number, item: Type): boolean {
        if (this.elems.length >= this.capacity) {
            throw new Error(`LimitedArray::insert: Массив переполнен. Невозможно добавить объект`);
        }

        if (index < 0 || index > this.elems.length) {
            throw new Error(`LimitedArray::insert: Индекс ${index} вне диапазона [0, ${this.elems.length}]`);
        }
        
        this.elems.splice(index, 0, item);
        
        return true;
    }
    
    public at(index: number): Type | undefined {
        if(index < 0 || index >= this.capacity){
            throw new Error(`LimitedArray::at: Индекс ${index} вне диапазона [0, ${this.elems.length}]`);
        }

        return this.elems[index];
    }

}
