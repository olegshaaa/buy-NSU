import type { UserProfile } from "../objects/UserProfile";
import { User } from "../../../../../backend/src/objects/User";

export class MapUtils {

    public static mapUserProfile(user: User): UserProfile {
      return {
        name: user.username.toString(),
        about: "",
        email: user.contacts.email?.toString() || "NULL",
        avatar: "TODELETE",
        rating: -1,
        reviews: -1,
        vk: user.contacts.vk.toString(),
        tg: user.contacts.telegram?.toString() || "NULL"
      };
    }

}