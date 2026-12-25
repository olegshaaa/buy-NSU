


export class DateUtils {
    
    private static padZero(num: number): string {
        if(num<10){
            return `0${num}`;
        }
    
        return String(num);
    }
    
    public static getNowFormatted(): string {
        return DateUtils.getFormatted(new Date());
    }
    
    public static getFormatted(date: Date): string {
        return this.getFormattedDay(date) + ' ' + this.getFormattedTime(date);
    }
    
    public static getFormattedDay(date: Date): string {
        const day = DateUtils.padZero(date.getDate());
        const month = DateUtils.padZero(date.getMonth() + 1);
        const year = date.getFullYear();
        
        return `${day}.${month}.${year}`;
    }

    public static getFormattedNowDay(): string {
        return this.getFormattedDay(new Date());
    }

    public static getFormattedTime(date: Date): string {
        const hours = DateUtils.padZero(date.getHours());
        const minutes = DateUtils.padZero(date.getMinutes());
        const seconds = DateUtils.padZero(date.getSeconds());
    
        return `${hours}:${minutes}:${seconds}`;
    }

    public static getFormattedNowTime(): string {
        return this.getFormattedTime(new Date());
    }
    
    public static parseFormatted(formattedDate: string): Date {
        // Регулярное выражение для проверки формата
        // \d{2} означает "ровно две цифры". Скобки () создают "группы захвата".
        const regex = /^(\d{2})\.(\d{2})\.(\d{4}) (\d{2}):(\d{2}):(\d{2})$/;
        
        const match = formattedDate.match(regex);
    
        if (!match) {
            throw new Error(`parseFormattedDate: Невалидная форма времени: ${formattedDate}. Необходим формат времени "дд.мм.гггг чч:мм:сс"`);
        }
    
        const [, dayStr, monthStr, yearStr, hoursStr, minutesStr, secondsStr] = match;
    
        // Теперь проверяем, что все строки на месте (на всякий случай)
        if (!dayStr || !monthStr || !yearStr || !hoursStr || !minutesStr || !secondsStr) {
            throw new Error(`parseFormattedDate: Не удалось извлечь компоненты даты: ${formattedDate}`);
        }
    
        const day = parseInt(dayStr, 10);
        const month = parseInt(monthStr, 10) - 1;
        const year = parseInt(yearStr, 10);
        const hours = parseInt(hoursStr, 10);
        const minutes = parseInt(minutesStr, 10);
        const seconds = parseInt(secondsStr, 10);
    
        const parsed_date = new Date(year, month, day, hours, minutes, seconds);
    
        if (
            parsed_date.getFullYear() !== year ||
            parsed_date.getMonth() !== month ||
            parsed_date.getDate() !== day ||
            parsed_date.getHours() !== hours ||
            parsed_date.getMinutes() !== minutes ||
            parsed_date.getSeconds() !== seconds
        ) {
            throw new Error(`parseFormattedDate: Невалидная форма времени: ${formattedDate}. Что-то не так со значениями чисел`);
        }
    
        return parsed_date;
    }

}



