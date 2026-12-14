import http, { IncomingMessage } from 'node:http';

// Класс с конструктором
class UserDto {
  constructor(
    public name: string,
    public age: number
  ) {}

  greet(): string {
    return `Привет, ${this.name}! Тебе ${this.age} лет.`;
  }
}

export class RawHttpObject {
  public method: string;
  public url: string;
  public:
  public RawData: unknown;

  public constructor(method: string, url: string) {
    this.method = method;
    this.url = url;

  }
}

export class HttpRequestParser {
  public constructor() {}



  public parse(req: IncomingMessage): Promise<RawHttpObject> {
    let result: RawHttpObject = new RawHttpObject('aaa', 'bbb');
    return new Promise(result);
  } 
}

// Минимальный парсер JSON из потока запроса
function parseJsonBody(req: IncomingMessage): Promise<any> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf-8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

// Запуск HTTP-сервера
const server = http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/user') {
    const rawData = await parseJsonBody(req);
    console.log(rawData);

    // Превращаем сырой объект в полноценный экземпляр класса UserDto
    //const user = new UserDto(rawData.name, rawData.age);

    //console.log('Является ли экземпляром UserDto:', user instanceof UserDto); // true
    //console.log(user.greet()); // Работает метод класса!

    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  res.writeHead(404).end();
});

server.listen(3000, () => {
  console.log('Сервер запущен на http://localhost:3000');
});
