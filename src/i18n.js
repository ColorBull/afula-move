/* ===== שפות ממשק: עברית (מקור), English, Русский =====
   האפליקציה כתובה בעברית. כאן מתרגמים את מה שמוצג על המסך אחרי שנבנה:
   MutationObserver עובר על כל טקסט ועל placeholder/title/aria-label ומחליף
   מחרוזות שמופיעות במילון. כך app.js לא משתנה, ונתונים שהמשתמש הקליד
   (שאינם במילון) נשארים כמו שהם.
   מספרים מוחלפים ב-{0},{1}… לפני החיפוש, כדי ש"8 פריטים" ימצא את "{0} פריטים".
   shortcut: מחרוזת שמורכבת משם/טקסט חופשי + קבוע (למשל 'נוספה חנות "X"') לא
   מתורגמת ונשארת בעברית; אם יפריע – להוסיף לה תבנית כאן. */
(function () {
  'use strict';

  var LS_LANG = 'afula_move_lang';
  var LANGS = { he: { dir: 'rtl', locale: 'he-IL' }, en: { dir: 'ltr', locale: 'en-GB' }, ru: { dir: 'ltr', locale: 'ru-RU' } };

  // [עברית, English, Русский]
  var T = [
    // --- מסגרת, תפריט ומסכים ---
    ['ניהול מעבר דירה', 'Moving Planner', 'Переезд'],
    ['ניהול דירה', 'Home Manager', 'Моя квартира'],
    ['סקירה', 'Overview', 'Обзор'],
    ['משימות', 'Tasks', 'Задачи'],
    ['קניות', 'Shopping', 'Покупки'],
    ['קניות לדירה', 'Shopping for the home', 'Покупки для квартиры'],
    ['ארגזים', 'Boxes', 'Коробки'],
    ['תקציב', 'Budget', 'Бюджет'],
    ['שירותים', 'Services', 'Услуги'],
    ['מסמכים', 'Documents', 'Документы'],
    ['מסמכים וצילומים', 'Documents & photos', 'Документы и фото'],
    ['קשר', 'Contacts', 'Контакты'],
    ['אנשי קשר', 'Contacts', 'Контакты'],
    ['פתיחת התפריט', 'Open menu', 'Открыть меню'],
    ['סגירת התפריט', 'Close menu', 'Закрыть меню'],
    ['מעבר למסך הסקירה', 'Go to overview', 'Перейти к обзору'],
    ['מצב סנכרון', 'Sync status', 'Статус синхронизации'],
    ['הגדרות', 'Settings', 'Настройки'],
    ['חיפוש משימות, קניות, ארגזים, אנשי קשר…', 'Search tasks, shopping, boxes, contacts…', 'Поиск задач, покупок, коробок, контактов…'],
    ['חיפוש', 'Search', 'Поиск'],
    ['ניקוי החיפוש', 'Clear search', 'Очистить поиск'],
    ['ניווט ראשי', 'Main navigation', 'Главная навигация'],
    ['גרסת פיתוח', 'Dev build', 'Версия разработки'],
    ['גרסת הבנייה המוצגת כרגע', 'Build currently shown', 'Текущая сборка'],
    ['נבנה', 'Built', 'Сборка'],

    // --- סנכרון ---
    ['● אין חיבור', '● Offline', '● Нет связи'],
    ['אין חיבור', 'Offline', 'Нет связи'],
    ['נשמר במכשיר', 'Saved on device', 'Сохранено на устройстве'],
    ['מקומי', 'Local', 'Локально'],
    ['● מקומי', '● Local', '● Локально'],
    ['מקומי (file://)', 'Local (file://)', 'Локально (file://)'],
    ['מתחבר…', 'Connecting…', 'Подключение…'],
    ['לא מחובר', 'Not signed in', 'Не подключено'],
    ['מסונכרן', 'Synced', 'Синхронизировано'],
    ['⏳ מסנכרן…', '⏳ Syncing…', '⏳ Синхронизация…'],
    ['עודכן ממכשיר אחר', 'Updated from another device', 'Обновлено с другого устройства'],
    ['שגיאת סנכרון', 'Sync error', 'Ошибка синхронизации'],
    ['שמירה נכשלה', 'Save failed', 'Не удалось сохранить'],
    ['הסנכרון אינו זמין כרגע', 'Sync is unavailable right now', 'Синхронизация сейчас недоступна'],
    ['ההתחברות נכשלה', 'Sign-in failed', 'Не удалось войти'],
    ['הדומיין הזה לא מאושר בפרויקט Firebase', 'This domain is not authorized in the Firebase project', 'Этот домен не разрешён в проекте Firebase'],
    ['התנתקת. הנתונים נשארו שמורים במכשיר הזה.', 'Signed out. Your data stays saved on this device.', 'Вы вышли. Данные остались на этом устройстве.'],

    // --- סקירה ---
    ['עוד לא נקבע תאריך', 'No date set yet', 'Дата ещё не задана'],
    ['אפשר לקבוע תאריך מעבר בהגדרות ⚙️', 'You can set the moving date in Settings ⚙️', 'Дату переезда можно задать в настройках ⚙️'],
    ['📍 עוד לא הוגדרה כתובת', '📍 No address set yet', '📍 Адрес ещё не задан'],
    ['עוד לא הוגדרה כתובת', 'No address set yet', 'Адрес ещё не задан'],
    ['ימים למעבר', 'days to the move', 'дн. до переезда'],
    ['היום!', 'Today!', 'Сегодня!'],
    ['ימים מאז המעבר', 'days since the move', 'дн. после переезда'],
    ['שירותים הועברו', 'Services transferred', 'Услуги переоформлены'],
    ['ארגזים ארוזים', 'Boxes packed', 'Коробок упаковано'],
    ['🛒 {0} פריטים שחייבים כבר ליום הראשון עדיין לא נקנו', '🛒 {0} first-day items not bought yet', '🛒 Не куплено {0} вещей, нужных в первый день'],
    ['פתיחת רשימת הקניות מסוננת לפריטים של היום הראשון שטרם נקנו.', 'Open the shopping list filtered to first-day items not bought yet.', 'Открыть список покупок с фильтром по вещам первого дня, которые ещё не куплены.'],
    ['לרשימה ←', 'To the list →', 'К списку →'],
    ['🔌 {0} שירותים עדיין לא הועברו', '🔌 {0} services not transferred yet', '🔌 {0} услуг ещё не переоформлено'],
    ['🔌 שירות אחד עדיין לא הועבר', '🔌 One service not transferred yet', '🔌 Одна услуга ещё не переоформлена'],
    ['לשירותים ←', 'To services →', 'К услугам →'],
    ['למשימות ←', 'To tasks →', 'К задачам →'],
    ['⏰ {0} משימות עברו את תאריך היעד', '⏰ {0} tasks are past due', '⏰ Просрочено задач: {0}'],
    ['פתיחת רשימת המשימות עם כל מה שעדיין לא בוצע.', 'Open the task list with everything not done yet.', 'Открыть список задач со всем, что ещё не сделано.'],
    ['המשימות הקרובות', 'Upcoming tasks', 'Ближайшие задачи'],
    ['{0} פתוחות', '{0} open', 'Открыто: {0}'],
    ['הכול סומן כבוצע 🎉', 'Everything is done 🎉', 'Всё сделано 🎉'],
    ['כסף במבט מהיר', 'Money at a glance', 'Деньги вкратце'],
    ['שני מספרים שאי אפשר לחבר: עלות המעבר היא ₪ חד-פעמיים, והעלות השוטפת היא ₪ לחודש. לכן הם מוצגים בנפרד.',
      'Two numbers that cannot be added: the move costs one-time ₪, and running costs are ₪ per month. So they are shown separately.',
      'Два числа, которые нельзя складывать: переезд — разовые ₪, текущие расходы — ₪ в месяц. Поэтому они показаны отдельно.'],
    ['תקציב המעבר', 'Moving budget', 'Бюджет переезда'],
    ['חד-פעמי', 'One-time', 'Разово'],
    ['מתוכנן', 'Planned', 'План'],
    ['יצא בפועל', 'Actually spent', 'Потрачено'],
    ['נותר', 'Remaining', 'Осталось'],
    ['כדאי למלא סכומים מתוכננים לתקציב המעבר', 'Fill in planned amounts for the moving budget', 'Заполните плановые суммы бюджета переезда'],
    ['שורות התקציב החד-פעמיות בלבד. מה ששולם במסך הקניות מסוכם בכרטיס הבא ואינו נכנס לכאן.',
      'One-time budget rows only. What was paid on the Shopping screen is summed in the next card and not included here.',
      'Только разовые строки бюджета. Оплаченное на экране покупок суммируется в следующей карточке и сюда не входит.'],
    ['שולם בקניות', 'Paid in shopping', 'Оплачено в покупках'],
    ['סה"כ', 'Total', 'Итого'],
    ['בסופר', 'At the supermarket', 'В супермаркете'],
    ['שאר החנויות', 'Other stores', 'Другие магазины'],
    ['"בסופר" הוא כל מה שנקנה בחנות "סופר". מתנות אינן נספרות.', '"At the supermarket" is everything bought at the "Supermarket" store. Gifts are not counted.', '«В супермаркете» — всё купленное в магазине «Супермаркет». Подарки не учитываются.'],
    ['עלות חודשית שוטפת', 'Monthly running cost', 'Ежемесячные расходы'],
    ['₪ לחודש', '₪ per month', '₪ в месяц'],
    ['לחודש', 'per month', 'в месяц'],
    ['מתוכנן לחודש', 'Planned per month', 'План в месяц'],
    ['בפועל לחודש', 'Actual per month', 'Факт в месяц'],
    ['כדאי למלא סכומים מתוכננים להוצאות החודשיות', 'Fill in planned amounts for monthly expenses', 'Заполните плановые суммы ежемесячных расходов'],
    ['סכום חודשי מהקטגוריות המסומנות כחוזרות. הוא נמדד מול התכנון החודשי בלבד ואינו מתחבר לעלות המעבר החד-פעמית.',
      'Monthly total of categories marked as recurring. It is compared to the monthly plan only and never added to the one-time moving cost.',
      'Ежемесячная сумма категорий, отмеченных как повторяющиеся. Сравнивается только с месячным планом и не складывается с разовой стоимостью переезда.'],
    ['מתקציב המעבר', 'of the moving budget', 'бюджета переезда'],
    ['לחודש מהתכנון', 'per month over plan', 'в месяц сверх плана'],

    // --- משימות ---
    ['הוספת משימה', 'Add task', 'Добавить задачу'],
    ['חודשיים לפני', 'Two months before', 'За два месяца'],
    ['חודש לפני', 'A month before', 'За месяц'],
    ['שבועיים לפני', 'Two weeks before', 'За две недели'],
    ['שבוע לפני', 'A week before', 'За неделю'],
    ['יום המעבר', 'Moving day', 'День переезда'],
    ['אחרי המעבר', 'After the move', 'После переезда'],
    ['{0} יום ומעלה', '{0}+ days', '{0}+ дней'],
    ['{0} יום', '{0} days', '{0} дней'],
    ['{0} ימים', '{0} days', '{0} дней'],
    ['היום הגדול', 'The big day', 'Большой день'],
    ['השבועות הראשונים', 'The first weeks', 'Первые недели'],
    ['ללא שלב', 'No stage', 'Без этапа'],
    ['הוסף', 'Add', 'Добавить'],
    ['הוספה', 'Add', 'Добавить'],
    ['🗓️ ללוח שנה', '🗓️ To calendar', '🗓️ В календарь'],
    ['📥 מלוח שנה', '📥 From calendar', '📥 Из календаря'],
    ['{0} עם תאריך', '{0} with a date', 'С датой: {0}'],
    ['מיון', 'Sort', 'Сортировка'],
    ['סדר ידני', 'Manual order', 'Вручную'],
    ['לפי א-ת', 'A–Z', 'По алфавиту'],
    ['לפי תאריך יעד', 'By due date', 'По сроку'],
    ['שלא בוצעו קודם', 'Not done first', 'Сначала невыполненные'],
    ['שלב', 'Stage', 'Этап'],
    ['שלב:', 'Stage:', 'Этап:'],
    ['כל השלבים', 'All stages', 'Все этапы'],
    ['מצב', 'Status', 'Состояние'],
    ['הכול', 'All', 'Все'],
    ['הכל', 'All', 'Все'],
    ['רק שלא בוצעו', 'Only not done', 'Только невыполненные'],
    ['רק שבוצעו', 'Only done', 'Только выполненные'],
    ['תאריך יעד', 'Due date', 'Срок'],
    ['עם תאריך', 'With a date', 'С датой'],
    ['ללא תאריך', 'No date', 'Без даты'],
    ['באיחור', 'Overdue', 'Просрочено'],
    ['בשבוע הקרוב', 'This week', 'На этой неделе'],
    ['לוח שנה', 'Calendar', 'Календарь'],
    ['מסונכרנות ללוח', 'Synced to calendar', 'В календаре'],
    ['לא בלוח', 'Not in calendar', 'Не в календаре'],
    ['נקה סינונים 🧹', 'Clear filters 🧹', 'Сбросить фильтры 🧹'],
    ['הסינונים נוקו', 'Filters cleared', 'Фильтры сброшены'],
    ['יעד:', 'Due:', 'Срок:'],
    ['מה צריך לעשות?', 'What needs doing?', 'Что нужно сделать?'],
    ['גרירה לשינוי הסדר', 'Drag to reorder', 'Перетащите, чтобы изменить порядок'],
    ['העברה לשלב אחר', 'Move to another stage', 'Перенести на другой этап'],
    ['העברת המשימה לשלב אחר', 'Move the task to another stage', 'Перенести задачу на другой этап'],
    ['מחיקה', 'Delete', 'Удалить'],
    ['✕ מחיקה', '✕ Delete', '✕ Удалить'],
    ['אין משימות בשלב הזה', 'No tasks in this stage', 'На этом этапе нет задач'],
    ['לא נמצאו משימות מתאימות', 'No matching tasks', 'Подходящих задач нет'],
    ['במיון הזה לא ניתן לגרור. חוזרים ל"סדר ידני" כדי לשנות סדר.', 'Dragging is off in this sort. Switch to "Manual order" to reorder.', 'В этой сортировке перетаскивание недоступно. Выберите «Вручную», чтобы менять порядок.'],
    ['משימה נוספה', 'Task added', 'Задача добавлена'],
    ['נמחק', 'Deleted', 'Удалено'],
    ['נוסף', 'Added', 'Добавлено'],
    ['נוסף · חלק מהסינונים נוקו כדי שיוצג', 'Added · some filters were cleared so it shows', 'Добавлено · часть фильтров сброшена, чтобы его было видно'],
    ['סנכרון עם לוח שנה זמין רק באתר עצמו', 'Calendar sync is only available on the website', 'Синхронизация с календарём доступна только на сайте'],
    ['סנכרון ללוח שנה זמין רק באתר עצמו', 'Calendar sync is only available on the website', 'Синхронизация с календарём доступна только на сайте'],
    ['המשיכה נכשלה', 'Import failed', 'Не удалось загрузить'],
    ['הסנכרון נכשל', 'Sync failed', 'Синхронизация не удалась'],
    ['לא הצלחנו לטעון את שירות ההרשאות של Google', 'Could not load the Google sign-in service', 'Не удалось загрузить сервис авторизации Google'],
    ['ההרשאה לא הושלמה', 'Authorization was not completed', 'Авторизация не завершена'],
    ['חלון ההרשאה נסגר', 'The authorization window was closed', 'Окно авторизации закрыто'],
    ['הדפדפן חסם את חלון ההרשאה', 'The browser blocked the authorization window', 'Браузер заблокировал окно авторизации'],
    ['ההרשאה נכשלה', 'Authorization failed', 'Авторизация не удалась'],
    ['שגיאה', 'Error', 'Ошибка'],
    ['יותר מדי בקשות – כדאי לנסות שוב בעוד רגע', 'Too many requests – try again in a moment', 'Слишком много запросов — попробуйте чуть позже'],

    // --- קניות ---
    ['{0}/{1} נקנו', '{0}/{1} bought', 'Куплено {0}/{1}'],
    ['נקנו', 'Bought', 'Куплено'],
    ['סה"כ משוער', 'Estimated total', 'Итого по оценке'],
    ['אומדן ל־{0} מתוך {1} פריטים', 'Estimate for {0} of {1} items', 'Оценка для {0} из {1} вещей'],
    ['שולם בפועל', 'Actually paid', 'Фактически оплачено'],
    ['פריט חדש', 'New item', 'Новая вещь'],
    ['➕ פריט חדש', '➕ New item', '➕ Новая вещь'],
    ['ליום הראשון', 'For day one', 'На первый день'],
    ['שבוע ראשון', 'First week', 'Первая неделя'],
    ['בהמשך', 'Later', 'Позже'],
    ['לפי עדיפות', 'By priority', 'По приоритету'],
    ['משוער: מהזול ליקר', 'Estimate: low to high', 'Оценка: по возрастанию'],
    ['משוער: מהיקר לזול', 'Estimate: high to low', 'Оценка: по убыванию'],
    ['שולם: מהגבוה לנמוך', 'Paid: high to low', 'Оплачено: по убыванию'],
    ['עדיפות', 'Priority', 'Приоритет'],
    ['כל העדיפויות', 'All priorities', 'Все приоритеты'],
    ['קטגוריה', 'Category', 'Категория'],
    ['קטגוריות', 'Categories', 'Категории'],
    ['כל הקטגוריות', 'All categories', 'Все категории'],
    ['שטרם נקנו', 'Not bought yet', 'Ещё не куплено'],
    ['שכבר נקנו', 'Already bought', 'Уже куплено'],
    ['מתנות', 'Gifts', 'Подарки'],
    ['נקנו ללא מחיר', 'Bought with no price', 'Куплено без цены'],
    ['חנות', 'Store', 'Магазин'],
    ['כל החנויות', 'All stores', 'Все магазины'],
    ['מצב סופר 🛒', 'Supermarket mode 🛒', 'Режим магазина 🛒'],
    ['🛒 מצב סופר', '🛒 Supermarket mode', '🛒 Режим магазина'],
    ['יציאה ממצב סופר 🛒', 'Exit supermarket mode 🛒', 'Выйти из режима магазина 🛒'],
    ['סופר', 'Supermarket', 'Супермаркет'],
    ['➕ חנות חדשה…', '➕ New store…', '➕ Новый магазин…'],
    ['שם החנות החדשה', 'Name of the new store', 'Название нового магазина'],
    ['משוער', 'Estimate', 'Оценка'],
    ['בפועל', 'Actual', 'Факт'],
    ['{0} פריטים', '{0} items', 'Вещей: {0}'],
    ['פריטים', 'items', 'вещей'],
    ['מה צריך לקנות?', 'What do you need to buy?', 'Что нужно купить?'],
    ['משוער ₪', 'Estimate ₪', 'Оценка ₪'],
    ['שולם ₪', 'Paid ₪', 'Оплачено ₪'],
    ['העברה לקטגוריה אחרת', 'Move to another category', 'Перенести в другую категорию'],
    ['סימון כמתנה', 'Mark as gift', 'Отметить как подарок'],
    ['התקבל במתנה – נספר כנקנה ותורם 0 להוצאה', 'Received as a gift – counts as bought and adds 0 to spending', 'Получено в подарок — считается купленным и не добавляет расходов'],
    ['לחיצה להוספת קישור', 'Click to add a link', 'Нажмите, чтобы добавить ссылку'],
    ['הוספת קישור', 'Add link', 'Добавить ссылку'],
    ['פתיחת הקישור', 'Open link', 'Открыть ссылку'],
    ['פתיחה', 'Open', 'Открыть'],
    ['לחיצה קצרה פותחת · לחיצה ארוכה לעריכת הקישור', 'Tap to open · long-press to edit the link', 'Нажмите, чтобы открыть · удерживайте, чтобы изменить ссылку'],
    ['עריכת קישורים אינה זמינה בגרסה הזו', 'Editing links is not available in this version', 'Редактирование ссылок недоступно в этой версии'],
    ['הקישור נשמר', 'Link saved', 'Ссылка сохранена'],
    ['הקישור הוסר', 'Link removed', 'Ссылка удалена'],
    ['קטגוריה חדשה', 'New category', 'Новая категория'],
    ['נרכשו', 'Bought', 'Куплено'],
    ['נשארו', 'Left', 'Осталось'],
    ['יציאה', 'Exit', 'Выход'],
    ['טרם נרכש', 'Not bought', 'Не куплено'],
    ['נרכש', 'Bought', 'Куплено'],
    ['עוד לא נרכש כלום לסופר', 'Nothing bought at the supermarket yet', 'В супермаркете пока ничего не куплено'],
    ['הכול נקנה 🎉', 'Everything bought 🎉', 'Всё куплено 🎉'],
    ['לא נמצאו פריטים מתאימים', 'No matching items', 'Подходящих вещей нет'],
    ['סיכום לפי הסינון', 'Summary for this filter', 'Итог по фильтру'],
    ['סה"כ המוצג', 'Total shown', 'Итого показано'],
    ['אזור לא מוכר', 'Unknown area', 'Неизвестная зона'],
    ['לא מוכר', 'Unknown', 'Неизвестно'],
    ['(לא מוכר)', '(unknown)', '(неизвестно)'],
    ['ללא אזור', 'No area', 'Без зоны'],
    ['ללא קטגוריה', 'No category', 'Без категории'],
    ['נוסף לרשימת הקניות', 'Added to the shopping list', 'Добавлено в список покупок'],
    ['מתנה אחת ({0} ₪)', 'One gift ({0} ₪)', 'Один подарок ({0} ₪)'],
    ['{0} מתנות ({1} ₪)', '{0} gifts ({1} ₪)', 'Подарков: {0} ({1} ₪)'],
    ['פריט אחד ללא מחיר רשום', 'One item with no price recorded', 'Одна вещь без указанной цены'],
    ['{0} פריטים ללא מחיר רשום', '{0} items with no price recorded', 'Вещей без указанной цены: {0}'],

    // --- ארגזים ---
    ['ארגז חדש', 'New box', 'Новая коробка'],
    ['הוסף ארגז', 'Add box', 'Добавить коробку'],
    ['חדר מקור ← חדר יעד בדירה החדשה', 'Source room → destination room in the new home', 'Откуда → в какую комнату новой квартиры'],
    ['לפי מספר ארגז', 'By box number', 'По номеру коробки'],
    ['לפי חדר יעד', 'By destination room', 'По комнате назначения'],
    ['לפי סטטוס', 'By status', 'По статусу'],
    ['סטטוס', 'Status', 'Статус'],
    ['כל הסטטוסים', 'All statuses', 'Все статусы'],
    ['ללא סטטוס', 'No status', 'Без статуса'],
    ['לא נארז', 'Not packed', 'Не упакована'],
    ['ארוז', 'Packed', 'Упакована'],
    ['הועמס', 'Loaded', 'Погружена'],
    ['הגיע', 'Arrived', 'Доставлена'],
    ['נפרק', 'Unpacked', 'Распакована'],
    ['חדר יעד', 'Destination room', 'Комната назначения'],
    ['כל החדרים', 'All rooms', 'Все комнаты'],
    ['שביר', 'Fragile', 'Хрупкое'],
    ['שבירים בלבד', 'Fragile only', 'Только хрупкое'],
    ['{0}/{1} ארוזים', '{0}/{1} packed', 'Упаковано {0}/{1}'],
    ['ארוזים', 'packed', 'упаковано'],
    ['🖨️ תוויות', '🖨️ Labels', '🖨️ Этикетки'],
    ['עדיין אין ארגזים. מוסיפים ארגז ומדביקים עליו את המספר.', 'No boxes yet. Add a box and stick its number on it.', 'Коробок пока нет. Добавьте коробку и наклейте на неё номер.'],
    ['מה בפנים? (למשל: סירים וכלי הגשה)', "What's inside? (e.g. pots and serving dishes)", 'Что внутри? (например, кастрюли и посуда)'],
    ['תוכן הארגז', 'Box contents', 'Содержимое коробки'],
    ['לא נמצאו ארגזים מתאימים', 'No matching boxes', 'Подходящих коробок нет'],
    ['הדפסת התווית של הארגז הזה', "Print this box's label", 'Напечатать этикетку этой коробки'],
    ['אין ארגזים להדפסה', 'No boxes to print', 'Нет коробок для печати'],
    ['תוויות ארגזים', 'Box labels', 'Этикетки коробок'],
    ['⚠️ שביר – בזהירות', '⚠️ Fragile – handle with care', '⚠️ Хрупкое — осторожно'],
    ['החלון נחסם – יש לאשר חלונות קופצים', 'The window was blocked – please allow pop-ups', 'Окно заблокировано — разрешите всплывающие окна'],

    // --- תקציב ---
    ['מתוכנן: מהגבוה לנמוך', 'Planned: high to low', 'План: по убыванию'],
    ['בפועל: מהגבוה לנמוך', 'Actual: high to low', 'Факт: по убыванию'],
    ['שלא שולמו קודם', 'Unpaid first', 'Сначала неоплаченные'],
    ['תשלום', 'Payment', 'Оплата'],
    ['שטרם שולמו', 'Not paid yet', 'Ещё не оплачено'],
    ['ששולמו', 'Paid', 'Оплачено'],
    ['שולם', 'Paid', 'Оплачено'],
    ['חריגה', 'Overrun', 'Перерасход'],
    ['בחריגה מהמתוכנן', 'Over plan', 'Сверх плана'],
    ['{0} ₪ מתוך {1} ₪ מתוכנן', '{0} ₪ of {1} ₪ planned', '{0} ₪ из {1} ₪ по плану'],
    ['{0} ₪ מתוך {1} ₪ מתוכנן לחודש', '{0} ₪ of {1} ₪ planned per month', '{0} ₪ из {1} ₪ по плану в месяц'],
    ['➕ סעיף חדש', '➕ New line', '➕ Новая статья'],
    ['מחיקת הקטגוריה', 'Delete category', 'Удалить категорию'],
    ['חוזר כל חודש', 'Repeats monthly', 'Ежемесячно'],
    ['קטגוריות התקציב', 'Budget categories', 'Категории бюджета'],
    ['הוצאה חוזרת (חודשית)', 'Recurring expense (monthly)', 'Повторяющийся расход (ежемесячно)'],
    ['קטגוריה מסומנת כ"חוזרת" נמדדת ב-₪ לחודש ונספרת רק בכרטיס «עלות חודשית שוטפת». היא לעולם לא מתחברת לתקציב המעבר החד-פעמי.',
      'A category marked "recurring" is measured in ₪ per month and counted only in the «Monthly running cost» card. It is never added to the one-time moving budget.',
      'Категория с отметкой «повторяющаяся» считается в ₪ в месяц и учитывается только в карточке «Ежемесячные расходы». Она никогда не складывается с разовым бюджетом переезда.'],
    ['חוזרת', 'Recurring', 'Повторяющаяся'],
    ['{0} סעיפים', '{0} lines', 'Статей: {0}'],
    ['סעיפים', 'lines', 'статей'],
    ['שם הסעיף', 'Line name', 'Название статьи'],
    ['מתוכנן ₪', 'Planned ₪', 'План ₪'],
    ['בפועל ₪', 'Actual ₪', 'Факт ₪'],
    ['ספק / פרטים', 'Supplier / details', 'Поставщик / детали'],
    ['אין סעיפים בקטגוריה הזו', 'No lines in this category', 'В этой категории нет статей'],
    ['לא נמצאו סעיפים מתאימים', 'No matching lines', 'Подходящих статей нет'],
    ['קטגוריה לא מוכרת', 'Unknown category', 'Неизвестная категория'],
    ['כבר קיימת קטגוריה בשם הזה', 'A category with this name already exists', 'Категория с таким названием уже есть'],
    ['הקטגוריה נוספה', 'Category added', 'Категория добавлена'],
    ['חייבת להישאר לפחות קטגוריה אחת', 'At least one category must remain', 'Должна остаться хотя бы одна категория'],
    ['הקטגוריה נמחקה והסעיפים הועברו', 'Category deleted and its lines moved', 'Категория удалена, статьи перенесены'],
    ['הקטגוריה נמחקה', 'Category deleted', 'Категория удалена'],
    ['הקטגוריה נמחקה והפריטים הועברו', 'Category deleted and its items moved', 'Категория удалена, вещи перенесены'],

    // --- שירותים ---
    ['העברת שירותים', 'Transferring services', 'Переоформление услуг'],
    ['{0}/{1} הושלמו', '{0}/{1} done', 'Готово {0}/{1}'],
    ['הושלמו', 'done', 'готово'],
    ['לפי ספק', 'By provider', 'По поставщику'],
    ['לא התחיל', 'Not started', 'Не начато'],
    ['בטיפול', 'In progress', 'В процессе'],
    ['הושלם', 'Done', 'Готово'],
    ['ספק', 'Provider', 'Поставщик'],
    ['כל הספקים', 'All providers', 'Все поставщики'],
    ['טלפון', 'Phone', 'Телефон'],
    ["מס' לקוח/חוזה", 'Customer/contract no.', '№ клиента/договора'],
    ['הערות', 'Notes', 'Заметки'],
    ['📞 חיוג', '📞 Call', '📞 Позвонить'],
    ['➕ שירות נוסף', '➕ Another service', '➕ Ещё услуга'],
    ['שירות חדש', 'New service', 'Новая услуга'],
    ['לא נמצאו שירותים מתאימים', 'No matching services', 'Подходящих услуг нет'],

    // --- מסמכים ---
    ['מצלמים בטלפון → התמונה נשמרת בגוגל דרייב או בגוגל תמונות → לחיצה ארוכה על כפתור הקישור מדביקה אותו כאן, ולחיצה קצרה פותחת אותו. כך כל המספרים והצילומים החשובים במקום אחד, בכל המכשירים.',
      'Take a photo with your phone → it is saved to Google Drive or Google Photos → long-press the link button to paste it here, tap to open it. This keeps all important numbers and photos in one place, on every device.',
      'Сфотографируйте телефоном → фото сохраняется в Google Диск или Google Фото → долгое нажатие на кнопку ссылки вставляет её сюда, короткое — открывает. Так все важные номера и фото в одном месте, на всех устройствах.'],
    ['לפי סוג', 'By type', 'По типу'],
    ['לפי תאריך', 'By date', 'По дате'],
    ['סוג', 'Type', 'Тип'],
    ['כל הסוגים', 'All types', 'Все типы'],
    ['ללא סוג', 'No type', 'Без типа'],
    ['קריאת מונה', 'Meter reading', 'Показания счётчика'],
    ['קריאת המונה', 'Meter reading', 'Показания счётчика'],
    ['חוזה', 'Contract', 'Договор'],
    ['פרוטוקול מסירה', 'Handover protocol', 'Акт передачи'],
    ['קבלה / אסמכתא', 'Receipt / proof', 'Квитанция / подтверждение'],
    ['אחר', 'Other', 'Другое'],
    ['קישור', 'Link', 'Ссылка'],
    ['עם קישור', 'With link', 'Со ссылкой'],
    ['ללא קישור', 'No link', 'Без ссылки'],
    ['כותרת', 'Title', 'Заголовок'],
    ['תאריך', 'Date', 'Дата'],
    ['מספר / סכום', 'Number / amount', 'Номер / сумма'],
    ['➕ רשומה חדשה', '➕ New record', '➕ Новая запись'],
    ['רשומה חדשה', 'New record', 'Новая запись'],
    ['ללא שם', 'Untitled', 'Без названия'],
    ['לא נמצאו רשומות מתאימות', 'No matching records', 'Подходящих записей нет'],
    ['{0} רשומות', '{0} records', 'Записей: {0}'],

    // --- אנשי קשר ---
    ['איש קשר חדש', 'New contact', 'Новый контакт'],
    ['לפי שם', 'By name', 'По имени'],
    ['לפי תפקיד', 'By role', 'По роли'],
    ['תפקיד', 'Role', 'Роль'],
    ['כל התפקידים', 'All roles', 'Все роли'],
    ['שם', 'Name', 'Имя'],
    ['תפקיד, למשל מוביל', 'Role, e.g. mover', 'Роль, например грузчик'],
    ['אין עדיין אנשי קשר', 'No contacts yet', 'Контактов пока нет'],
    ['לא נמצאו אנשי קשר מתאימים', 'No matching contacts', 'Подходящих контактов нет'],
    ['💬 וואטסאפ', '💬 WhatsApp', '💬 WhatsApp'],

    // --- חיפוש ---
    ['תוצאות חיפוש', 'Search results', 'Результаты поиска'],
    ['לא נמצא כלום. אפשר לנסות מילה אחרת.', 'Nothing found. Try another word.', 'Ничего не найдено. Попробуйте другое слово.'],

    // --- הגדרות ---
    ['פרטי המעבר', 'Move details', 'Данные переезда'],
    ['תאריך המעבר', 'Moving date', 'Дата переезда'],
    ['חברת הובלה', 'Moving company', 'Транспортная компания'],
    ['כתובת נוכחית', 'Current address', 'Текущий адрес'],
    ['כתובת חדשה', 'New address', 'Новый адрес'],
    ['רחוב, עיר', 'Street, city', 'Улица, город'],
    ['סנכרון בין מכשירים', 'Sync between devices', 'Синхронизация между устройствами'],
    ['מתחברים עם חשבון Google, וכל המכשירים שלכם רואים את אותו לוח תכנון בזמן אמת. בלי התחברות הנתונים נשמרים רק במכשיר הזה.',
      'Sign in with Google and all your devices see the same plan in real time. Without signing in, data is saved on this device only.',
      'Войдите через Google, и все ваши устройства будут видеть один и тот же план в реальном времени. Без входа данные хранятся только на этом устройстве.'],
    ['התחברות עם Google', 'Sign in with Google', 'Войти через Google'],
    ['מחובר כ־', 'Signed in as ', 'Вход выполнен: '],
    ['כל שינוי נשמר בענן ומופיע מיד בכל מכשיר שמחובר לאותו חשבון Google.', 'Every change is saved to the cloud and appears right away on every device signed in to the same Google account.', 'Каждое изменение сохраняется в облаке и сразу появляется на всех устройствах с тем же аккаунтом Google.'],
    ['התנתקות', 'Sign out', 'Выйти'],
    ['🎨 מראה', '🎨 Appearance', '🎨 Оформление'],
    ['🖥️ לפי המערכת', '🖥️ System', '🖥️ Как в системе'],
    ['☀️ בהיר', '☀️ Light', '☀️ Светлая'],
    ['🌙 כהה', '🌙 Dark', '🌙 Тёмная'],
    ['הבחירה נשמרת במכשיר הזה ונשארת גם אחרי סגירת האפליקציה והתחברות מחדש. "לפי המערכת" מתחלף לבד יחד עם מצב הלילה של הטלפון.',
      'The choice is saved on this device and stays after closing the app and signing in again. "System" follows your phone\'s dark mode automatically.',
      'Выбор сохраняется на этом устройстве и остаётся после закрытия приложения и повторного входа. «Как в системе» переключается вместе с ночным режимом телефона.'],
    ['🌐 שפה', '🌐 Language', '🌐 Язык'],
    ['השפה נשמרת במכשיר הזה. רק הממשק מתורגם – מה שהקלדתם נשאר כמו שהוא.',
      'The language is saved on this device. Only the interface is translated – what you typed stays as it is.',
      'Язык сохраняется на этом устройстве. Переводится только интерфейс — введённые вами данные остаются как есть.'],
    ['גיבוי', 'Backup', 'Резервная копия'],
    ['⬇️ ייצוא לקובץ', '⬇️ Export to file', '⬇️ Экспорт в файл'],
    ['⬆️ ייבוא מקובץ', '⬆️ Import from file', '⬆️ Импорт из файла'],
    ['אפשר לשמור את קובץ הגיבוי בגוגל דרייב.', 'You can keep the backup file in Google Drive.', 'Файл резервной копии можно хранить в Google Диске.'],
    ['איפוס', 'Reset', 'Сброс'],
    ['מחיקת כל הנתונים והתחלה מחדש', 'Delete all data and start over', 'Удалить все данные и начать заново'],
    ['שמירה', 'Save', 'Сохранить'],
    ['נשמר', 'Saved', 'Сохранено'],
    ['למחוק את כל הנתונים ולחזור לרשימות ברירת המחדל?', 'Delete all data and go back to the default lists?', 'Удалить все данные и вернуться к спискам по умолчанию?'],
    ['אופס', 'Reset done', 'Сброшено'],
    ['הנתונים יובאו', 'Data imported', 'Данные импортированы'],
    ['קובץ לא תקין', 'Invalid file', 'Неверный файл'],
    ['הגיבוי נשמר', 'Backup saved', 'Резервная копия сохранена'],
    ['השמירה בוטלה', 'Saving cancelled', 'Сохранение отменено'],
    ['לא הצלחנו לשמור את הגיבוי', 'Could not save the backup', 'Не удалось сохранить резервную копию'],
    ['הקובץ הורד', 'File downloaded', 'Файл загружен'],
    ['⚠️ הדפדפן הזה חוסם שמירה מקומית', '⚠️ This browser blocks local storage', '⚠️ Этот браузер блокирует локальное хранение'],

    // --- חדרים וקטגוריות ברירת מחדל (מוצגים כטקסט; שם שהמשתמש שינה לא יתורגם) ---
    ['מטבח', 'Kitchen', 'Кухня'],
    ['סלון', 'Living room', 'Гостиная'],
    ['חדר שינה', 'Bedroom', 'Спальня'],
    ['חדר עבודה', 'Study', 'Кабинет'],
    ['אמבטיה', 'Bathroom', 'Ванная'],
    ['מרפסת', 'Balcony', 'Балкон'],
    ['מחסן', 'Storage room', 'Кладовая'],
    ['ממ"ד', 'Safe room', 'Защищённая комната'],
    ['כללי', 'General', 'Общее'],
    ['אמבטיה ושירותים', 'Bathroom & toilet', 'Ванная и туалет'],
    ['ניקיון וכביסה', 'Cleaning & laundry', 'Уборка и стирка'],
    ['תאורה וחשמל', 'Lighting & electrics', 'Освещение и электрика'],
    ['הוצאות חד-פעמיות', 'One-time expenses', 'Разовые расходы'],
    ['הוצאות שוטפות', 'Running expenses', 'Текущие расходы']
  ];

  var HE = /[֐-׿]/;
  var NUM = /\d+(?:[.,]\d+)*/g;
  var MARKS = /[‎‏]/g;
  var IDX = { en: 1, ru: 2 };
  var dict = {};
  T.forEach(function (r) { dict[norm(r[0])] = r; });

  function norm(s) { return s.replace(MARKS, '').replace(/\s+/g, ' ').trim(); }

  var lang = (function () {
    try { var l = localStorage.getItem(LS_LANG); return LANGS[l] ? l : 'he'; } catch (e) { return 'he'; }
  })();

  // מחזיר את התרגום, או null אם אין
  function tr(s) {
    if (lang === 'he' || !s || !HE.test(s)) return null;
    var key = norm(s);
    var r = dict[key];
    if (r) return r[IDX[lang]];
    var nums = [];
    var tmpl = key.replace(NUM, function (n) { nums.push(n); return '{' + (nums.length - 1) + '}'; });
    r = nums.length && dict[tmpl];
    if (!r) return null;
    return r[IDX[lang]].replace(/\{(\d)\}/g, function (_, i) { return nums[i]; });
  }

  // טקסט עם הרווחים שסביבו, כדי לא להדביק מילים שכנות
  function wrap(orig, t) {
    var m = /^(\s*)[\s\S]*?(\s*)$/.exec(orig);
    return m[1] + t + m[2];
  }

  var ATTRS = ['placeholder', 'title', 'aria-label'];
  var origAttr = new WeakMap();

  function doText(n) {
    // אם האפליקציה כתבה לצומת ערך חדש מאז שתרגמנו – זה המקור החדש
    if (n.__out !== n.nodeValue) { n.__he = n.nodeValue; }
    if (n.__he == null) return;
    var t = tr(n.__he);
    var v = t == null ? n.__he : wrap(n.__he, t);
    if (v !== n.nodeValue) n.nodeValue = v;
    n.__out = v;
  }

  function doEl(el) {
    var o = origAttr.get(el) || {};
    ATTRS.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      var cur = el.getAttribute(a);
      if (o[a] == null || o[a].out !== cur) o[a] = { he: cur };
      var t = tr(o[a].he);
      var v = t == null ? o[a].he : t;
      if (v !== cur) el.setAttribute(a, v);
      o[a].out = v;
    });
    origAttr.set(el, o);
  }

  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 || root.tagName === 'SCRIPT' || root.tagName === 'STYLE') return;
    doEl(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) doText(n);
      else if (n.tagName !== 'SCRIPT' && n.tagName !== 'STYLE') doEl(n);
    }
  }

  function applyDoc() {
    var L = LANGS[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = L.dir;
    var t = document.querySelector('title');
    if (t) walk(t);
  }

  var obs = new MutationObserver(function (list) {
    list.forEach(function (m) {
      if (m.type === 'childList') [].forEach.call(m.addedNodes, walk);
      else if (m.type === 'characterData') doText(m.target);
      else doEl(m.target);
    });
  });

  applyDoc();
  walk(document.body);
  // renderDrawer() מחליף את כותרת הלשונית לפי מצב המעבר
  if (document.querySelector('title')) obs.observe(document.querySelector('title'), { childList: true, subtree: true, characterData: true });
  obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });

  // חלונות מערכת (confirm/alert/prompt) אינם חלק מה-DOM
  ['alert', 'confirm', 'prompt'].forEach(function (f) {
    var orig = window[f];
    if (!orig) return;
    window[f] = function (msg) {
      var a = [].slice.call(arguments);
      a[0] = tr(String(msg == null ? '' : msg)) || msg;
      return orig.apply(window, a);
    };
  });

  window.AfulaI18n = {
    get lang() { return lang; },
    get locale() { return LANGS[lang].locale; },
    set: function (l) {
      if (!LANGS[l]) return;
      lang = l;
      try { if (l === 'he') localStorage.removeItem(LS_LANG); else localStorage.setItem(LS_LANG, l); } catch (e) {}
      applyDoc();
      walk(document.body);
    },
    tr: tr,
    _table: T
  };
})();
