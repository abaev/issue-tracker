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
        name: 'Alexander',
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
    await db.insert(schema.issues).values(issues);

    return { result: 'Успешное заполнение БД' };
  }
})