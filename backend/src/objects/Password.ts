import bcrypt from 'bcryptjs';
import { PasswordHash } from './PasswordHash';

const SALT_ROUNDS = 10;
const MIN_LENGTH = 6;

export class Password {
    private readonly value: string;

    public constructor(value: string) {
        if (value.length < MIN_LENGTH) {
            throw new Error(`Password::constructor: Пароль должен быть не короче ${MIN_LENGTH} символов`);
        }
        // Здесь можно добавить проверкe на сложность

        this.value = value;
    }

    public getValue(): string {
        return this.value;
    }

    public async hash(): Promise<PasswordHash> {
        const hashed = await bcrypt.hash(this.value, SALT_ROUNDS);
        return new PasswordHash(hashed);
    }

    public toString(): string {
        return 'Password(***)';
    }
}