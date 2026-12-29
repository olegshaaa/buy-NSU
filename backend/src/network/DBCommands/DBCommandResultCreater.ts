import { CommandName } from "../DBCommandToken";
import { CreateAdDBCommand } from "./CreateAdDBCommand";
import { CreateAdWithAutoIdDBCommand } from "./CreateAdWithAutoIdDBCommand";
import { DeleteAdDBCommand } from "./DeleteAdDBCommand";
import { FindAdByIdDBCommand } from "./FindAdByIdDBCommand";
import { FindUserByIdDBCommand } from "./FindUserByIdDBCommand";
import { FindUserByUsernameDBCommand } from "./FindUserByUsernameDBCommand";
import { DBCommandResult } from "./DBCommandResult";
import { IDBCommand } from "./IDBCommand";
import { CreateUserWithAutoIdDBCommand } from "./CreateUserWithAutoIdDBCommand";
import { CreateUserDBCommand } from "./CreateUserDBCommand";
import { DeleteUserDBCommand } from "./DeleteUserDBCommand";


export class DBCommandResultCreater {
    public async launchAndGetResult(command: IDBCommand, name: CommandName): Promise<DBCommandResult> {
        // Какой интерфейс я хочу:
        try {
        if (name == CommandName.FindAdById) {
            return await DBCommandResultCreater.findAdByIdResult(command as FindAdByIdDBCommand);
        }
        if (name == CommandName.FindUserById) {
            return await DBCommandResultCreater.findUserByIdResult(command as FindUserByIdDBCommand);
        }
        if (name == CommandName.FindUserByUsername) {
            return await DBCommandResultCreater.findUserByUsernameResult(command as FindUserByUsernameDBCommand);
        }
        if (name == CommandName.CreateAd) {
            return await DBCommandResultCreater.createAdResult(command as CreateAdDBCommand);
        }
        if (name == CommandName.CreateUser) {
            return await DBCommandResultCreater.createUserResult(command as CreateUserDBCommand);
        }
        if (name == CommandName.CreateAdWithAutoId) {
            return await DBCommandResultCreater.createAdWithAutoIdResult(command as CreateAdWithAutoIdDBCommand);
        }
        if (name == CommandName.CreateUserWithAutoId) {
            return await DBCommandResultCreater.createUserWithAutoIdResult(command as CreateUserWithAutoIdDBCommand);
        }
        if (name == CommandName.DeleteAd) {
            return await DBCommandResultCreater.deleteAdResult(command as DeleteAdDBCommand);
        }
        if (name == CommandName.DeleteUser) {
            return await DBCommandResultCreater.deleteUserResult(command as DeleteUserDBCommand);
        }
        throw new Error('DBCommandResultCreater::launchAndGetResult - invalid command');
    } catch(error) {
        return DBCommandResult.error(String(error));
    }
    }

    private static async findAdByIdResult(command: FindAdByIdDBCommand): Promise<DBCommandResult> {
        try {
            await command.execute();
            const ad = await command.getFoundedAd();
            
            if (ad !== null) {
                const imagesUrls: string[] = [];
                const allImages = ad.imagesUrl.getAll();
                
                if (allImages) {
                    for (let i = 0; i < allImages.length; i++) {
                        const image = allImages[i];
                        if (image) {
                            imagesUrls.push(image.toString());
                        }
                    }
                }

                const body = {
                    'X-Title': ad.title.toString(),
                    'X-Ad-Id': ad.id.toString(),
                    'X-Owner-Id': ad.owner.toString(),
                    'X-Price': ad.price.toString(),
                    'X-Description': ad.description?.toString(),
                    'X-Images-Urls': imagesUrls
                };
                return DBCommandResult.success(body);
            } else {
                return DBCommandResult.error('Ad not found', 404);
            }
        } catch (error) {
            return DBCommandResult.error('Inner server error', 500);
        }
    }

    private static async findUserByIdResult(command: FindUserByIdDBCommand): Promise<DBCommandResult> {
        try {
            await command.execute();
            const user = await command.getFoundedUser();
            
            if (user !== null) {
                const body = {
                    'X-User-Id': user.id.toString(),
                    'X-Username': user.getUserName(),
                    'X-Contacts-Vk': user.contacts.vk.toString(),
                    'X-Contacts-Tg': user.contacts.telegram?.toString(),
                    'X-Contacts-Phone': user.contacts.phone?.toString(),
                    'X-Contacts-Email': user.contacts.email?.toString()
                };

                return DBCommandResult.success(body);
            } else {
                return DBCommandResult.error('User not found', 404);
            }
        } catch (error) {
            return DBCommandResult.error('Inner server error', 500);
        }
    }

    private static async findUserByUsernameResult(command: FindUserByUsernameDBCommand): Promise<DBCommandResult> {
        try {
            await command.execute();
            const user = await command.getFoundedUser();
            
            if (user !== null) {
                const body = {
                    'X-User-Id': user.id.toString(),
                    'X-Username': user.getUserName(),
                    'X-Contacts-Vk': user.contacts.vk.toString(),
                    'X-Contacts-Tg': user.contacts.telegram?.toString(),
                    'X-Contacts-Phone': user.contacts.phone?.toString(),
                    'X-Contacts-Email': user.contacts.email?.toString()
                };
                return DBCommandResult.success(body);
            } else {
                return DBCommandResult.error('User not found', 404);
            }
        } catch (error) {
            return DBCommandResult.error(String(error), 500);
        }
    }

    private static async deleteAdResult(command: DeleteAdDBCommand): Promise<DBCommandResult> {
        try {
            await command.execute();
            return DBCommandResult.success({'X-Status': 'Deleted'});
        } catch (error) {
            return DBCommandResult.error(String(error), 500);
        }
    }

    private static async deleteUserResult(command: DeleteUserDBCommand): Promise<DBCommandResult> {
        try {
            await command.execute();
            return DBCommandResult.success({'X-Status': 'Deleted'});
        } catch (error) {
            return DBCommandResult.error(String(error), 500);
        }
    }

    private static async createAdResult(command: CreateAdDBCommand): Promise<DBCommandResult> {
        try {
            await command.execute();
            return DBCommandResult.success({'X-Status': 'Created'});
        } catch (error) {
            return DBCommandResult.error(String(error), 500);
        }
    }

    private static async createAdWithAutoIdResult(command: CreateAdWithAutoIdDBCommand): Promise<DBCommandResult> {
        try {
            await command.execute();
            const stringfiedId = command.getCreatedId().toString();
            return DBCommandResult.success({
                'X-Status': 'Created',
                'X-Ad-Id': stringfiedId
            });
        } catch (error) {
            return DBCommandResult.error(String(error), 500);
        }
    }

    private static async createUserResult(command: CreateUserDBCommand): Promise<DBCommandResult> {
        try {
            await command.execute();
            return DBCommandResult.success({'X-Status': 'Created'});
        } catch (error) {
            return DBCommandResult.error(String(error), 500);
        }
    }

    private static async createUserWithAutoIdResult(command: CreateUserWithAutoIdDBCommand): Promise<DBCommandResult> {
        try {
            await command.execute();
            const stringfiedId = command.getCreatedId().toString();
            return DBCommandResult.success({
                'X-Status': 'Created',
                'X-User-Id': stringfiedId
            });
        } catch (error) {
            return DBCommandResult.error(String(error), 500);
        }
    }

}
