// В этом модуле описаны основные функции - запросы к базе данных
// Запросы работают с объектами из /src/objects

import { MainDB } from './MainDB.js'
import * as schema from './schema/Index.js'
import { drizzle } from 'drizzle-orm/better-sqlite3' 
import { User } from '../objects/User.js'

export class DatabaseTools {
    private mdb = drizzle(MainDB, { schema });

    public createUser(user: User) {

    }
}