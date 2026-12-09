// src/objects/PasswordHash.ts
import bcrypt from 'bcryptjs';
import { Password } from './Password';

export class PasswordHash {
    private readonly value: string;

    public constructor(value: string) {
        // Простая проверка, что это похоже на bcrypt хеш
        if (!value.startsWith('$2')) {
            throw new Error('PasswordHash::constructor: Некорректный формат хеша пароля');
        }

        this.value = value;
    }

    // Главный метод — проверка пароля
    public async verify(password: Password): Promise<boolean> {
        return bcrypt.compare(password.getValue(), this.value);
    }

    public getValue(): string {
        return this.value;
    }

    public toString(): string {
        return 'PasswordHash(***)';
    }
}