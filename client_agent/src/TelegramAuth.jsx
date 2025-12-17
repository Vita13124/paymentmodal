import React, { useEffect } from 'react';

const TelegramAuth = () => {
  useEffect(() => {
    console.log("ok")
    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-widget.js?22';
    script.async = true;
    script.setAttribute('data-telegram-login', 'Snake_Moneybot'); // имя вашего бота
    script.setAttribute('data-size', 'large');
    script.setAttribute('data-radius', '10');
    script.setAttribute('data-auth-url', 'https://snake.money/AuthTgRequest');
    script.setAttribute('data-request-access', 'write');

    document.getElementById('telegram-login-container').appendChild(script);

    // Определение функции onTelegramAuth
    window.onTelegramAuth = function(user) {
      alert(
        'Logged in as ' +
        user.first_name +
        ' ' +
        user.last_name +
        ' (' +
        user.id +
        (user.username ? ', @' + user.username : '') +
        ')'
      );
    };
  }, []);

  return <div id="telegram-login-container"></div>;
};

export default TelegramAuth;
