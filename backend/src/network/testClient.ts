class UserDto {
  constructor(
    public name: string,
    public age: number
  ) {}
}

async function sendUser() {
  // Создаем экземпляр DTO
  const user = new UserDto('Алексей', 28);

  // Отправляем HTTP POST-запрос
  const response = await fetch('http://localhost:3000/user', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(user), // Сериализуем класс в JSON-строку
  });

  const result = await response.json();
  console.log('Ответ от сервера:', result);
}

sendUser();
