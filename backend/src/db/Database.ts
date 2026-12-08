import Database from 'better-sqlite3';

export class AppDatabase {
    private db: Database.Database;

    constructor(filename: string) {
        // Открываем файл БД
        this.db = new Database(filename);
        
        // Включаем поддержку внешних ключей (на будущее)
        this.db.pragma('foreign_keys = ON');
    }

    public getDb(): Database.Database {
        return this.db;
    }

    public close(): void {
        this.db.close();
    }

    // Создаем таблицу пользователей
    
    public initTables(): void {
        this.db.exec(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL,
                email TEXT NOT NULL,
                password_hash TEXT NOT NULL,
                phone TEXT,
                telegram TEXT
            )
        `);
        console.log("Таблица users готова!");
    }
}