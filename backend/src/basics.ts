// Для запуска - в терминале cmd пиши : npx tsx backend/src/basics.ts
// Установи tsx! : npm install -D tsx

// async - помечание, что функция будет выполняться асинхронно и возвращает промис
// await - указание дождаться вычисления промиса, можно только использовать в async функциях

import { Id } from "./objects/Id";
import { UserId } from "./objects/UserId";

var userId1 = new UserId(0);
var userId2 = new UserId(2);

var id1 = new Id(0);
var id2 = new Id(2);

console.log(
    userId1.equals(id1),
    userId1.equals(id2)
);