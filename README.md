# Angular Heroes

Приложение на Angular 19 с формой героя, списком, индикатором загрузки и пользовательскими преобразованиями имени.

## Реализация

- standalone-компоненты и маршрутизация Angular Router
- template-driven форма с проверкой длины и обязательных полей
- директива `heroName`: имя не проходит валидацию, если содержит букву `g`
- pipe `star` оформляет имя в превью
- компонент spinner показывается на время обработки отправки
- заготовка SSR из Angular CLI

## Стек

Angular 19, TypeScript, RxJS, Angular Forms, Angular SSR.

## Запуск

```bash
yarn
yarn start
```

Приложение: http://localhost:4200

Сборка:

```bash
yarn build
```

Профиль с другими репозиториями: [github.com/EZharavin](https://github.com/EZharavin).
