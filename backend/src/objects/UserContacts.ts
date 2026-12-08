export class UserContacts {
    public phone: string | null;
    public email: string | null;
    public telegram: string | null;
    
    constructor(phone: string | null = null, email: string | null = null, telegram: string | null = null) {
        if (phone !== null && !this.phoneIsCorrect(phone)) {
            throw new Error(`UserContacts::constructor: Некорректный номер телефона: ${phone}`);
        }

        if (email !== null && !this.emailIsCorrect(email)) {
            throw new Error(`UserContacts::constructor: Некорректный email: ${email}`);
        }

        if (telegram !== null && !this.telegramIsCorrect(telegram)) {
            throw new Error(`UserContacts::constructor: Некорректный telegram: ${telegram}`);
        }
        
        this.phone = phone;
        this.email = email;
        this.telegram = telegram;
    }

    private phoneIsCorrect(phone: string): boolean {
        if(phone.length < 10){
            return false;
        }
        return true;
    }

    private emailIsCorrect(email: string): boolean {
        if(!email.includes('@')){
            return false;
        }
        return true;
    }

    private telegramIsCorrect(telegram: string): boolean {
        if(!telegram.startsWith('@')){
            return false;
        }
        return true;
    }

    public getPrimaryContact(): string {
        if (this.phone) return `Тел: ${this.phone}`;
        if (this.email) return `Email: ${this.email}`;
        if (this.telegram) return `TG: ${this.telegram}`;
        return "Способ связи не указан";
    }

    // Метод для проверки, есть ли хоть какой-то контакт
    public isEmpty(): boolean {
        return this.phone === null && this.email === null && this.telegram === null;
    }

    // Сравнение контактов
    public equals(other: UserContacts): boolean {
        return this.phone === other.phone && 
               this.email === other.email && 
               this.telegram === other.telegram;
    }
}