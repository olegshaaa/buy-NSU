import { UserContacts } from "./UserContacts";
import { UserId } from "./UserId";

export class PublicProfile {
    public readonly id: UserId;
    public username: string;
    public contacts: UserContacts;

    constructor(id: UserId, username: string, contacts: UserContacts = new UserContacts()) {
        this.id = id;
        this.username = username;
        this.contacts = contacts;
    }

    public getUserName(): string {
        return `${this.username}`;
    }
}

// Ключевое слово extends означает наследование
export class User extends PublicProfile {
    private passwordHash: string; 

    constructor(id: UserId, username: string, contacts: UserContacts, passwordHash: string) {
        // super() вызывает конструктор родительского класса (PublicProfile).
        // Это ОБЯЗАТЕЛЬНО нужно сделать в самом начале!
        super(id, username, contacts); 
        
        this.contacts = contacts;
        this.passwordHash = passwordHash;
    }

    // Метод для проверки пароля (в реальном проекте здесь будет bcrypt)
    public verifyPassword(password: string): boolean {
        // Для примера просто сравниваем строки
        return this.passwordHash == password; 
    }
}
