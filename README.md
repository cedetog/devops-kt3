# КТ 3. CI/CD

Установка: npm ci. Проверка: npm run lint и npm test. Запуск: npm start.
Маршруты: GET / и GET /health.

GitHub Actions запускает lint при push и pull request в main и develop. Затем test поднимает PostgreSQL, запускает Jest и проверяет подключение к базе. Публикация образа в GHCR выполняется после успешных проверок только при push в main. Образ получает теги latest и SHA коммита.
