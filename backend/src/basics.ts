// Для запуска - в терминале cmd пиши : npx tsx backend/src/basics.ts
// Установи tsx! : npm install -D tsx

import { Ad } from './objects/Ad.js';
import { AdId } from './objects/AdId.js';
import { Email } from './objects/Email.js';
import { Image } from './objects/Image.js';
import { LimitedArray } from './objects/LimitedArray.js';
import { PhoneNumber } from './objects/PhoneNumber.js';
import { User, PublicProfile } from './objects/User.js';
import { UserContacts } from './objects/UserContacts.js';
import { UserId } from './objects/UserId.js';
import { VkId } from './objects/VkId.js';

var ad = new Ad(new AdId(0), new UserId(0), 'Title', 1500, null, new LimitedArray<Image>(10), new Date());
console.log(ad.id);
console.log(ad.title);
ad.title = 'Test';
console.log(ad.title);

var id = new UserId(10);

import { getFormattedDate, getNowFormattedDate, parseFormattedDate } from './utils/DateUtils.js';

console.log(
    getNowFormattedDate()
);

console.log(
    getFormattedDate(new Date(2005, 11, 5))
);

console.log(
    getFormattedDate(
        parseFormattedDate("05.12.2005 00:23:01")
    )
);

// import { UserContacts } from './objects/UserContacts.js';

console.log(new UserContacts(
    new PhoneNumber('8 800 555-35 35'),
    new Email('a.bokov1@g.nsu.ru'),
    null,
    new VkId('@abokov1'),
).toString());