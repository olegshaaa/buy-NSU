// import bcrypt from 'bcryptjs';

// // Количество раундов хеширования (cost factor).
// // Чем больше число, тем медленнее хеширование (и тем сложнее брутфорс).
// const SALT_ROUNDS = 10;

// export async function hashPassword(password: string): Promise<string> {
//     // bcryptjs сам генерирует соль и добавляет её в хеш
//     const hash = await bcrypt.hash(password, SALT_ROUNDS);
//     return hash;
// }

// // Проверка пароля (возвращает Promise<boolean>)
// export async function verifyPassword(password: string, hash: string): Promise<boolean> {
//     // bcryptjs извлекает соль из хеша автоматически
//     const isMatch = await bcrypt.compare(password, hash);
//     return isMatch;
// }

// class PasswordHash {
//     private readonly SALT_ROUNDS = 10;

//     private readonly hash: Promise<string>;

//     constructor(password: string){
//         this.hash = this.getHash(password);
//     }

//     private async getHash(str: string): Promise<string> {
//         const hash = await bcrypt.hash(str, SALT_ROUNDS);
//         return hash;
//     }

//     public async verifyPassword(password: string, hash: string): Promise<boolean> {
//         const isMatch = await bcrypt.compare(password, hash);
//         return isMatch;
//     }

//     public toString(): string {
//         return this.hash.finally();
//     }

// }