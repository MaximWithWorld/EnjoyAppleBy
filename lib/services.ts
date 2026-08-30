export type ServicePrice = { name: string; price: number };

export const IPHONE_IPAD_SERVICES: ServicePrice[] = [
  { name: "Сброс пароля iPhone / iPad", price: 35 },
  { name: "Создание учетной записи Apple ID", price: 20 },
  { name: "Восстановление Apple ID", price: 40 },
  { name: "Восстановление iPhone / iPad", price: 35 },
  { name: "Перенос с iOS на iOS", price: 25 },
  { name: "Консультация по системе iOS / iPadOS", price: 30 },
];

export const MAC_SERVICES: ServicePrice[] = [
  { name: "Переустановку системы MacOS", price: 45 },
  { name: "Установка приложения", price: 10 },
  { name: "Восстановление Apple ID", price: 40 },
  { name: "Создание учетной записи Apple ID", price: 20 },
  { name: "Установка Microsoft office", price: 40 },
  { name: "Консультация по системе macOS", price: 30 },
];
