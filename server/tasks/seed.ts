import { db, schema } from '@nuxthub/db';

export default defineTask({
  meta: {
    name: 'db:seed',
    description: 'Начальное заполнение БД'
  },
  async run() {
    console.log('Начальное заполнение БД...');

    const users = [
      { 
        name: 'Alexander'
      }
    ];

    const userCredentials = [
      {
        userId: 1,
        passwordHash: '$argon2id$v=19$m=65536,t=3,p=4$QFRiuEbkqOg7M98h834Bbw$kScB8uLmsk7YZ9IhnfOY3ivcAR1JRJ0WdRgNnPw3Y+g'
      }
    ];

    const issues = [
      { 
        title: 'Инициализация БД',
        description: 'Создание схем, начальное заполнение данных',
        userId: 1
      }
    ];

    await db.insert(schema.users).values(users);
    await db.insert(schema.userCredentials).values(userCredentials);
    await db.insert(schema.issues).values(issues);

    return { result: 'Успешное заполнение БД' };
  }
})