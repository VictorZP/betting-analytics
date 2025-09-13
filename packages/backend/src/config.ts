// Добавьте в существующий конфиг:
export const config = {
  // ... существующие настройки
  notion: {
    apiKey: process.env.NOTION_API_KEY,
    databaseId: process.env.NOTION_DATABASE_ID,
  },
};