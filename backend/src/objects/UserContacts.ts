import { PhoneNumber } from './PhoneNumber.js';
import { TelegramId } from './TelegramId.js';
import { VkId } from './VkId.js';
import { Email } from './Email.js';

export class UserContacts {
    public phone: PhoneNumber | null;
    public email: Email | null;
    public telegram: TelegramId | null;
    public vk: VkId;
    
    constructor(
        vk: VkId,
        phone: PhoneNumber | null = null, 
        email: Email | null = null, 
        telegram: TelegramId | null = null
    ) {
        this.phone = phone;
        this.email = email;
        this.telegram = telegram;
        this.vk = vk;
    }

    // Сравнение контактов
    public equals(other: UserContacts): boolean {
        var isEquals = true;
        
        // Обязательные поля
        isEquals = isEquals && this.vk.equals(other.vk);
        
        // Необязательные поля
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