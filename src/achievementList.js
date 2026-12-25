"use strict";
// СПИСОК ДОСТИЖЕНИЙ. Чтобы добавить новое:
//   1. Допиши сюда блок { id, name, text }. Порядок в списке = порядок на страничке.
//   2. Положи значок 96x96 в assets/ui/achievements/<id>.png. Без файла будет нарисована звезда.
//      Описание должно влезать в две строчки, это примерно 55 букв.
//   3. В нужном месте игры вызови achievements.unlock("<id>").
// Плашка, страничка в меню, счётчик и сохранение подхватят его сами.
//
// Необязательные поля:
//   kind:   "story" | "skill" | "life"  цвет полоски на карточке
//   steps:  3        нужно собрать несколько РАЗНЫХ вещей: achievements.collect("<id>", "что именно")
//   hidden: true     до получения видно только «???»
//   after:  "<id>"   «???», пока не получено другое достижение (чтобы не портить сюжет)
// Если нет перевода en или uk, покажется русский. Менять id после выхода игры нельзя: по нему всё сохранено.
(() => {
  const list = [
    // --- История ---
    {
      id: "commander", kind: "story",
      name: { ru: "Бронированный мертвец", en: "The Armored Dead", uk: "Броньований мрець" },
      text: { ru: "Победи командира зомби на поляне.", en: "Defeat the zombie commander in the clearing.", uk: "Переможи командира зомбі на галявині." },
    },
    {
      id: "headman", kind: "story",
      name: { ru: "Приём окончен", en: "Office Hours Are Over", uk: "Прийом закінчено" },
      text: { ru: "Победи деревенского старосту.", en: "Defeat the village headman.", uk: "Переможи сільського старосту." },
    },
    {
      id: "barracks", kind: "story",
      name: { ru: "Отбой в казарме", en: "Lights Out", uk: "Відбій у казармі" },
      text: { ru: "Уничтожь элитную стражу Некроманта.", en: "Destroy the Necromancer's elite guard.", uk: "Знищ елітну варту Некроманта." },
    },
    {
      id: "lotanari", kind: "story", hidden: true,
      name: { ru: "Долг уплачен", en: "Debt Repaid", uk: "Борг сплачено" },
      text: { ru: "Победи Некроманта и освободи Лотанари.", en: "Defeat the Necromancer and free Lotanari.", uk: "Переможи Некроманта і звільни Лотанарі." },
    },
    {
      id: "finale", kind: "story",
      name: { ru: "Домой", en: "Homeward", uk: "Додому" },
      text: { ru: "Пройди историю до конца.", en: "Finish the story.", uk: "Пройди історію до кінця." },
    },
    // --- Мастерство ---
    {
      id: "untouched", kind: "skill",
      name: { ru: "Ни царапины", en: "Not a Scratch", uk: "Жодної подряпини" },
      text: { ru: "Победи командира, старосту или Некроманта без урона.", en: "Beat the commander, headman or Necromancer unharmed.", uk: "Переможи командира, старосту або Некроманта без шкоди." },
    },
    {
      id: "makeWay", kind: "skill",
      name: { ru: "Подвинься!", en: "Move Over!", uk: "Посунься!" },
      text: { ru: "Пусть щитовик одним разгоном растолкает сразу пятерых зомби.", en: "Let a shield zombie shove five zombies aside in a single charge.", uk: "Нехай щитовик одним розгоном розштовхає одразу п'ятьох зомбі." },
    },
    {
      id: "headOn", kind: "skill",
      name: { ru: "Лоб в лоб", en: "Head-On", uk: "Лоб у лоб" },
      text: { ru: "Столкни двух щитовиков друг с другом.", en: "Make two shield zombies crash into each other.", uk: "Зіштовхни двох щитовиків одне з одним." },
    },
    {
      id: "ghostTrain", kind: "skill",
      name: { ru: "Луч света", en: "Ray of Light", uk: "Промінь світла" },
      text: { ru: "Рассей пятерых духов одной Стрелой света.", en: "Disperse five spirits with a single Light Arrow.", uk: "Розвій п'ятьох духів однією Стрілою світла." },
    },
    {
      id: "bullseye", kind: "skill",
      name: { ru: "Ветер не помеха", en: "Never Mind the Wind", uk: "Вітер не завада" },
      text: { ru: "Выбей 50 из 50 на 30 метрах при ветре.", en: "Score 50 out of 50 at 30 metres with wind.", uk: "Вибий 50 із 50 на 30 метрах при вітрі." },
    },
    {
      id: "flakyPro", kind: "skill",
      name: { ru: "Гроза пруда", en: "Terror of the Pond", uk: "Гроза ставка" },
      text: { ru: "Обыграй Флэки в мяч на уровне «профи».", en: "Beat Flaky at ball on pro difficulty.", uk: "Обіграй Флекі в м'яч на рівні «профі»." },
    },
    {
      id: "flakyShutout", kind: "skill",
      name: { ru: "Прости, Флэки", en: "Sorry, Flaky", uk: "Вибач, Флекі" },
      text: { ru: "Обыграй Флэки на «профи» всухую, 7:0.", en: "Beat Flaky 7:0 on pro difficulty.", uk: "Обіграй Флекі на «профі» всуху, 7:0." },
    },
    {
      id: "diceStraight", kind: "skill",
      name: { ru: "Как по линейке", en: "All in a Row", uk: "Як по лінійці" },
      text: { ru: "Выбрось в костях 1-2-3-4-5-6 одним броском.", en: "Roll 1-2-3-4-5-6 in a single throw of the dice.", uk: "Викинь у кості 1-2-3-4-5-6 одним кидком." },
    },
    // --- Жизнь ---
    {
      id: "pocket", kind: "life", hidden: true, steps: 3,
      name: { ru: "Что у меня в кармане?", en: "What Have I Got in My Pocket?", uk: "Що в мене в кишені?" },
      text: { ru: "Трижды по-разному ошибись у бабки. Бильбо бы съели.", en: "Give Granny three different wrong answers. Poor Bilbo.", uk: "Тричі по-різному помились у бабки. Більбо б з'їли." },
    },
    {
      id: "torenMet", kind: "life", hidden: true,
      name: { ru: "Овёс, а не хлеб", en: "Oats, Not Bread", uk: "Овес, а не хліб" },
      text: { ru: "Поговори с Тореном у лесного пруда.", en: "Talk to Toren by the forest pond.", uk: "Поговори з Тореном біля лісового ставка." },
    },
    {
      id: "torenMissed", kind: "life", hidden: true,
      name: { ru: "А был ли мальчик?", en: "What Boy?", uk: "А чи був хлопчик?" },
      text: { ru: "Пройди историю, так и не поговорив с Тореном у пруда.", en: "Finish the story without ever talking to Toren.", uk: "Пройди історію, так і не поговоривши з Тореном." },
    },
    {
      id: "volleyMatch", kind: "life", after: "finale",
      name: { ru: "Лучшее место на трибуне", en: "Best Seat in the Garden", uk: "Найкраще місце на трибуні" },
      text: { ru: "Досмотри матч Лотанари и Флэки до конца.", en: "Watch Lotanari and Flaky play a whole match.", uk: "Додивися матч Лотанарі та Флекі до кінця." },
    },
    {
      id: "kitchenDice", kind: "life", after: "finale",
      name: { ru: "Не подсказывай!", en: "No Hints!", uk: "Не підказуй!" },
      text: { ru: "Досмотри партию Гримгольда и Катарины в кости.", en: "Watch Grimgold and Katarina finish their dice game.", uk: "Додивися партію Гримгольда й Катаріни в кості." },
    },
    {
      id: "dagger", kind: "life", after: "finale",
      name: { ru: "Старые привычки", en: "Old Habits", uk: "Старі звички" },
      text: { ru: "Посмотри, как Лотанари играет с костяным кинжалом.", en: "Watch Lotanari toss her bone dagger.", uk: "Подивися, як Лотанарі грається з кістяним кинджалом." },
    },
    {
      id: "together", kind: "life", after: "finale",
      name: { ru: "Тихая минута", en: "A Quiet Moment", uk: "Тиха хвилина" },
      text: { ru: "Посиди на лавочке рядом с Лотанари.", en: "Sit on the bench beside Lotanari for a while.", uk: "Посидь на лавці поруч із Лотанарі." },
    },
    {
      id: "bathToys", kind: "life", after: "finale", steps: 3,
      name: { ru: "Весь флот на воде", en: "The Whole Fleet", uk: "Увесь флот на воді" },
      text: { ru: "Поиграй в ванной всеми тремя игрушками.", en: "Play with all three bath toys.", uk: "Пограйся у ванній усіма трьома іграшками." },
    },
    {
      id: "fallen", kind: "life",
      name: { ru: "Путь ещё не окончен", en: "Not the End of the Road", uk: "Шлях іще не завершено" },
      text: { ru: "Погибни в бою. Бывает с каждым.", en: "Fall in battle. It happens to everyone.", uk: "Загинь у бою. Буває з кожним." },
    },
    {
      id: "lotanariLost", kind: "life", hidden: true,
      name: { ru: "Гримгольд не простит", en: "Grimgold Won't Forgive This", uk: "Гримгольд не пробачить" },
      text: { ru: "Не успей спасти Лотанари в Зале Долга.", en: "Fail to save Lotanari in the Hall of Debt.", uk: "Не встигни врятувати Лотанарі в Залі Договору." },
    },
    {
      id: "lakeCode", kind: "life", hidden: true,
      name: { ru: "Привет с озера", en: "Greetings from the Lake", uk: "Привіт з озера" },
      text: { ru: "Найди секретный код с купальниками.", en: "Find the secret swimsuit code.", uk: "Знайди секретний код із купальниками." },
    },
  ];
  if (typeof window !== "undefined") window.achievementList = list;
  if (typeof module !== "undefined" && module.exports) module.exports = list;
})();
