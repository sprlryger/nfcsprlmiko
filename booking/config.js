// Настройки SM TAP Book. Пока supabaseUrl пустой, приложение работает в демо-режиме
// (данные только в браузере). Как заполнить — см. booking/README.md.
window.SMTAP_CFG = {
  supabaseUrl: "https://kewdotjigflvxlcyfrai.supabase.co",   // проект smtap-book
  supabaseKey: "sb_publishable_dnPuWLE95YXD-rWgja16Rw_zJt5Hrhp", // publishable key, его можно публиковать

  priceMonth: 590,            // сом в месяц
  priceYear: 4900,            // сом в год
  trialDays: 14,

  supportWhatsApp: "996550229007",  // куда мастера присылают чек об оплате

  // Онлайн-оплата картой через FreedomPay. Включите true, когда задеплоены функции
  // pay-init / pay-result и заданы ключи FreedomPay (см. README, раздел «Оплата картой»).
  onlinePayment: false,

  // Запасной ручной способ: показывается, только пока onlinePayment = false.
  payRecipient: "Бактыбек С.",
  payMethods: [
    // { name: "MBank",    hint: "Перевод по номеру телефона", value: "+996 ..." },
    // { name: "Оптима",   hint: "Перевод по номеру карты",    value: "4169 ...." },
    // { name: "О!Деньги", hint: "Перевод на кошелёк",         value: "+996 ..." }
  ],
  payQr: "../assets/pay-qr.jpg", // ELQR, спрятан под кнопкой «Оплатить по QR»; "" — убрать
  instagram: "smtap.kg",
  tgBot: ""                   // имя Telegram-бота без @, например SmTapBookBot (необязательно)
};
