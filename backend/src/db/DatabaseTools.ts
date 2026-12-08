// В этом модуле описаны основные функции - запросы к базе данных
// Запросы работают с объектами из /src/objects

import { myDB } from './Mydb.js'
import * as schema from './TablesSchemes.js'
import { drizzle } from 'drizzle-orm/better-sqlite3' 
import { User } from '../objects/User.js'
import { Ad } from '../objects/Ad.js'



export class DatabaseTools {
    private mdb = drizzle(myDB, { schema });

    public async createUser(newUser: User) : Promise<void> {

    }

    public async createAd(newAd: Ad) : Promise<void> {
    }


}