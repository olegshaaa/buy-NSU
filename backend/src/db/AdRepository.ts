// Класс для работы с таблицей объявлений

import { MainDB } from './MainDB.js';
import * as schema from './schema/Index.js';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { eq } from 'drizzle-orm';

import { Ad, AD_MAX_IMAGES_NUMBER } from '../objects/Ad.js';
import { AdId } from '../objects/AdId.js';
import { UserId } from '../objects/UserId.js';
import { AdTitle } from '../objects/AdTitle.js';
import { Price } from '../objects/Price.js';
import { LimitedArray } from '../objects/LimitedArray.js';
import { DateUtils } from '../utils/DateUtils.js'; 
import { Image } from '../objects/Image.js';
import { AdDescription } from '../objects/AdDescription.js';

export class AdRepository {
    private static db = drizzle(MainDB, { schema });

    //

    private static async rowToAd(row: schema.AdRow): Promise<Ad> {
        // Обязательные поля
        var ad = new Ad(
            new AdId(row.id),
            new UserId(row.ownerId),
            new AdTitle(row.title),
            new Price(row.price),
            null,
            new LimitedArray<Image>(AD_MAX_IMAGES_NUMBER),
            DateUtils.parseFormatted(row.createdAt)
        );

        // Необязательные поля
        if(row.photo1 !== null)  { ad.imagesUrl.insert(0, new Image(row.photo1)) };
        if(row.photo2 !== null)  { ad.imagesUrl.insert(1, new Image(row.photo2)) };
        if(row.photo3 !== null)  { ad.imagesUrl.insert(2, new Image(row.photo3)) };
        if(row.photo4 !== null)  { ad.imagesUrl.insert(3, new Image(row.photo4)) };
        if(row.photo5 !== null)  { ad.imagesUrl.insert(4, new Image(row.photo5)) };
        if(row.photo6 !== null)  { ad.imagesUrl.insert(5, new Image(row.photo6)) };
        if(row.photo7 !== null)  { ad.imagesUrl.insert(6, new Image(row.photo7)) };
        if(row.photo8 !== null)  { ad.imagesUrl.insert(7, new Image(row.photo8)) };
        if(row.photo9 !== null)  { ad.imagesUrl.insert(8, new Image(row.photo9)) };
        if(row.photo10 !== null) { ad.imagesUrl.insert(9, new Image(row.photo10)) };

        if(row.description !== null) { ad.description = new AdDescription(row.description) };
        
        return ad;
    }
    
    private static adToRow(ad: Ad): schema.AdRow
    {
        return {
            id:             ad.id.getValue(),
            ownerId:        ad.owner.getValue(),
            title:          ad.title.toString(),
            price:          ad.price.getValue(),
            description:    ad.description?.toString() || null,
            createdAt:      DateUtils.getFormatted(ad.createdAt),
            photo1:         ad.imagesUrl.at(0)?.toString() || null,
            photo2:         ad.imagesUrl.at(1)?.toString() || null,
            photo3:         ad.imagesUrl.at(2)?.toString() || null,
            photo4:         ad.imagesUrl.at(3)?.toString() || null,
            photo5:         ad.imagesUrl.at(4)?.toString() || null,
            photo6:         ad.imagesUrl.at(5)?.toString() || null,
            photo7:         ad.imagesUrl.at(6)?.toString() || null,
            photo8:         ad.imagesUrl.at(7)?.toString() || null,
            photo9:         ad.imagesUrl.at(8)?.toString() || null,
            photo10:        ad.imagesUrl.at(9)?.toString() || null 
        };
    }

    //

    public static async createAd(ad: Ad): Promise<void> {
        try {
            await AdRepository.db
                .insert(schema.ADS_TABLE)
                .values(this.adToRow(ad));
            
            console.log(`AdRepository::createAd : Объявление #${ad.id.toString()} ${ad.title.toString()} успешно создано`);
        } 
        catch (error) {
            console.error(`AdRepository::createAd : Ошибка при создании объявления #${ad.id.toString()} ${ad.title.toString()}: `, error);
            throw error;
        }
    }

    public static async createAdWithAutoId(ad: Ad): Promise<AdId> {
        try {
            const [createdRow] = await AdRepository.db
                .insert(schema.ADS_TABLE)
                .values(AdRepository.adToRow(ad))
                .returning();
            
            if(createdRow?.id == undefined){
                throw new Error('AdRepository::createAdWithAutoId : Ошибка записи. Невозможно захватить ID : ' + createdRow);
            }

            console.log(`AdRepository::createAdWithAutoId : Объявление ${ad.id.toString()} успешно создано, присвоен ID ${createdRow.id}`);
            
            return new AdId(createdRow.id); 
        } 
        catch (error) {
            console.error(`AdRepository::createAdWithAutoId : Ошибка при создании пользователя ${ad.id}: `, error);
            throw error;
        }
    }

    public static async findById(id: AdId): Promise<Ad | null> {
        try {
            const row = await AdRepository.db
                .select()
                .from(schema.ADS_TABLE)
                .where(eq(schema.ADS_TABLE.id, id.getValue()))
                .get();

            if (!row) {
                console.log(`AdRepository::findById : Объявление с ID #${id.toString()} не найдено`);
                return null;
            }
            
            console.log(`AdRepository::findById : Объявление с ID #${id.toString()} найдено`);
            return AdRepository.rowToAd(row);
        } 
        catch (error) {
            console.error(`AdRepository::findById : Ошибка при поиске объявления по ID #${id.toString()} :`, error);
            throw error;
        }
    }

    public static async updateAd(
        id: AdId, 
        updates: Partial<schema.AdRow>
    ): Promise<void> 
    {
        try {
            if(updates.id !== undefined){
                throw new Error('AdRepository::updateAd : Невозможно изменить ID объявления');
            }

            await AdRepository.db
                .update(schema.ADS_TABLE)
                .set(updates)
                .where(eq(schema.ADS_TABLE.id, id.getValue()));

            console.log(`AdRepository::updateAd : Объявление с ID ${id} обновлено`);
        } 
        catch (error) {
            console.error(`AdRepository::updateAd : Ошибка при обновлении объявления с ID ${id}:`, error);
            throw error;
        }
    }

    public static async deleteAd(id: AdId): Promise<void> {
        try {
            await AdRepository.db
                .delete(schema.ADS_TABLE)
                .where(eq(schema.ADS_TABLE.id, id.getValue()));

            console.log(`AdRepository::deleteAd : Объявление с ID ${id} удалено`);
        } 
        catch (error) {
            console.error(`AdRepository::deleteAd : Ошибка при удалении объявления с ID ${id}:`, error);
            throw error;
        }
    }

}