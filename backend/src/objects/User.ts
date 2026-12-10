import { Password } from "./Password";
import { PasswordHash } from "./PasswordHash";
import { UserContacts } from "./UserContacts";
import { UserId } from "./UserId";
import { Username } from "./Username";

export class PublicProfile {
    public username: Username;
    public contacts: UserContacts;

    constructor(username: Username, contacts: UserContacts) {
        this.username = username;
        this.contacts = contacts;
    }

    public getUserName(): string {
        return `${this.username}`;
    }
}

// Ключевое слово extends означает наследование
export class User extends PublicProfile {
    public id: UserId; 
    public passwordHash: PasswordHash; 

    constructor(id: UserId, username: Username, contacts: UserContacts, passwordHash: PasswordHash) {
        // super() вызывает конструктор родительского класса (PublicProfile).
        // Это ОБЯЗАТЕЛЬНО нужно сделать в самом начале!
        super(username, contacts); 
        
        this.id = id;
        this.passwordHash = passwordHash;
    }

    public async verifyPassword(password: Password): Promise<boolean> {
        return (this.passwordHash.verify(password));
    }
}
