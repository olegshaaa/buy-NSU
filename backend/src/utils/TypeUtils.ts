// Утилита для удаления полей из объектов и типов.

type TypeWithoutKey<T, K extends keyof T> = Omit<T, K>;

export class TypeUtils {

    // === ФУНКЦИЯ ДЛЯ ОДНОГО ПОЛЯ ===
    // Удаляет одно поле из объекта.
    // Возвращает НОВЫЙ объект (оригинал не мутируется).
    public static omit<Type extends object, Key extends keyof Type>(
        obj: Type,
        key: Key
    ): TypeWithoutKey<Type, Key> 
    {
        const { [key]: _, ...rest } = obj;
        return rest as TypeWithoutKey<Type, Key>;
    }

    // === УТИЛИТА ДЛЯ ПРОВЕРКИ ===
    public static hasField<Type extends object, Key extends keyof Type>(
        obj: Type,
        key: Key
    ): boolean 
    {
        return key in obj;
    }

}
