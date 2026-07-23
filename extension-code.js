(function() {
    const extensionName = 'GreenLowersStore SDK';

    class YandexAuth {
        constructor(runtime) {
            this.runtime = runtime;
        }

        getInfo() {
            return {
                id: 'yandexAuth',
                name: 'Yandex ID Авторизация',
                blocks: [
                    {
                        opcode: 'authorize',
                        blockType: 'command',
                        text: 'Авторизоваться через Яндекс ID',
                        func: 'authorize'
                    },
                    {
                        opcode: 'getUserInfo',
                        blockType: 'reporter',
                        text: 'Информация о пользователе',
                        func: 'getUserInfo'
                    }
                ]
            };
        }

        authorize() {
            const clientId = 'ВАШ_КЛИЕНТСКИЙ_ID_ЯНДЕКС_ДЛЯ_ВОЗМОЖНОСТИ_ОТПРАВКИ_ЗАПРОСА'; // вставьте сюда ваш клиентский ID
            const redirectUri = 'https://oauth.yandex.ru/verification_code'; // или ваш URL для редиректа

            const authUrl = `https://oauth.yandex.ru/authorize?response_type=token&client_id=${clientId}&redirect_uri=${redirectUri}`;

            // Открываем окно авторизации
            window.open(authUrl, 'YandexAuth', 'width=600,height=600');

            // Можно реализовать обработчик получения токена через редирект или локальное хранилище
        }

        getUserInfo() {
            // Логика получения информации о пользователе через API Яндекс ID
            // Необходимо сохранять токен после авторизации
            return 'Информация о пользователе еще не реализована';
        }
    }

    // Регистрация расширения
    Scratch.extensions.register(new YandexAuth());
})();
