import { PhoneNumber } from './PhoneNumber.js';
import { TelegramId } from './TelegramId.js';
import { VkId } from './VkId.js';
import { Email } from './Email.js';

export class UserContacts {
    public phone: PhoneNumber | null;
    public email: Email | null;
    public telegram: TelegramId | null;
    public vk: VkId | null;
    
    constructor(
        phone: PhoneNumber | null = null, 
        email: Email | null = null, 
        telegram: TelegramId | null = null, 
        vk: VkId | null = null
    ) {
        this.phone = phone;
        this.email = email;
        this.telegram = telegram;
        this.vk = vk;
    }

    // Метод для проверки, есть ли хоть какой-то контакт
    public isEmpty(): boolean {
        return this.phone === null && this.email === null && this.telegram === null && this.vk == null;
    }

    // Сравнение контактов
    public equals(other: UserContacts): boolean {
        var isEquals = true;

        if(this.phone && other.phone){
            isEquals = isEquals && this.phone.equals(other.phone);
        }
        else if(this.phone && !other.phone || !this.phone && other.phone){
            isEquals = false;
        }

        if(this.telegram && other.telegram){
            isEquals = isEquals && this.telegram.equals(other.telegram);
        }
        else if(this.telegram && !other.telegram || !this.telegram && other.telegram){
            isEquals = false;
        }

        if(this.vk && other.vk){
            isEquals = isEquals && this.vk.equals(other.vk);
        }
        else if(this.vk && !other.vk || !this.vk && other.vk){
            isEquals = false;
        }

        if(this.email && other.email){
            isEquals = isEquals && this.email.equals(other.email);
        }
        else if(this.email && !other.email || !this.email && other.email){
            isEquals = false;
        }

        return isEquals;
    }

    public toString(): string {
        var str = '';

        if(this.email)      { str += `Email: ${this.email.toString()}\n`; }
        if(this.phone)      { str += `Phone: ${this.phone.toString()}\n`; }
        if(this.vk)         { str += `Vk: ${this.vk.toString()}\n`;       }
        if(this.telegram)   { str += `Tg: ${this.telegram.toString()}\n`; }

        return str;
    }
}