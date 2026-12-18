// Налаштування підключення CRM до бази Supabase (проєкт psy-crm).
// Publishable key можна показувати: доступ до даних обмежують правила бази (RLS).
// НІКОЛИ не вставляйте сюди Secret key / service_role.
window.CRM_CONFIG = {
  url: "https://uxbqxlactkifmnnfbfwh.supabase.co",
  key: "sb_publishable_w_kTdweU1wpG_HHWmEGq0w_OLCrQHi5",
  // Логін психолога перетворюється на службову адресу логін@цей_домен.
  // Листи на неї не надсилаються. Не змінюйте після того, як люди зареєструвались.
  loginDomain: "users.psy-krop.com.ua"
};
