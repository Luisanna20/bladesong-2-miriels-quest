(function initDiceDialogue(root) {
  "use strict";

  // Matching positions across languages preserve the chosen line on language changes.
  const lines = {
    opening: {
      ru: ["Ну что, устроимся поудобнее? Ты первая.", "Кости на столе, спешить некуда. Начинай.", "Поиграем. Только чай далеко не отодвигай."],
      en: ["Shall we get comfortable? You go first.", "Dice on the table, nowhere to rush. Your turn.", "Let's play. Just keep the tea within reach."],
      uk: ["Ну що, влаштуємося зручніше? Ти перша.", "Кості на столі, поспішати нікуди. Починай.", "Пограймо. Тільки чай далеко не відсувай."],
    },
    turn: {
      ru: ["Так, теперь моя очередь. Посмотрим…", "Давай сюда кости. У меня с ними разговор.", "Глоток чая — и можно бросать."],
      en: ["My turn now. Let's see…", "Pass the dice. I'd like a word with them.", "One sip of tea, then I'll roll."],
      uk: ["Так, тепер моя черга. Подивимось…", "Давай сюди кості. Маю з ними розмову.", "Ковток чаю — і можна кидати."],
    },
    roll: {
      ru: ["Сейчас посмотрю, что тут можно забрать.", "Не густо, но кое-что есть.", "Так… эти мне нравятся."],
      en: ["Let me see what I can keep here.", "Not much, but there's something.", "Hmm… I like these."],
      uk: ["Зараз подивлюся, що тут можна забрати.", "Небагато, але дещо є.", "Так… ось ці мені подобаються."],
    },
    goodRoll: {
      ru: ["О! Вот это я удачно села.", "Какие сегодня вежливые кости.", "Смотри, какая красота. Сейчас аккуратно соберу."],
      en: ["Oh! I picked a good seat.", "Such well-mannered dice today.", "Look at that. Let me gather these carefully."],
      uk: ["О! Оце я вдало сіла.", "Які сьогодні чемні кості.", "Дивись, яка краса. Зараз обережно зберу."],
    },
    hotDice: {
      ru: ["Все шесть пригодились! Вот это подарок.", "Ни одной лишней. Мне нравится этот бросок.", "Соберу все. Сегодня кости щедрые."],
      en: ["All six score! What a gift.", "Not a single spare. I like this roll.", "I'll keep the lot. Generous dice today."],
      uk: ["Усі шість знадобилися! Оце подарунок.", "Жодної зайвої. Мені подобається цей кидок.", "Зберу всі. Сьогодні кості щедрі."],
    },
    risk: {
      ru: ["Ещё разочек. Да, я слышу, как это звучит.", "Кажется, можно рискнуть. Подержи мой чай.", "Ну давай, кости. Только без глупостей."],
      en: ["Just once more. Yes, I hear myself.", "I think I can risk it. Hold my tea.", "Come on, dice. Behave yourselves."],
      uk: ["Ще разочок. Так, я чую, як це звучить.", "Здається, можна ризикнути. Потримай мій чай.", "Ну давайте, кості. Тільки без дурниць."],
    },
    bank: {
      ru: ["Всё, забираю. Жадность пусть подождёт.", "Мне хватит. Теперь посмотрим на тебя.", "Пока кости добрые, лучше остановлюсь."],
      en: ["I'll keep that. Greed can wait.", "That's enough for me. Your turn now.", "I'd better stop while the dice are being kind."],
      uk: ["Усе, забираю. Жадібність нехай зачекає.", "Мені вистачить. Тепер подивимось на тебе.", "Поки кості добрі, краще зупинюся."],
    },
    bust: {
      ru: ["Ну вот. Даже пятёрку пожалели.", "Я знала, что надо было остановиться. Знала же.", "Ладно, этот бросок мы с костями ещё обсудим."],
      en: ["Well then. Not even a five for me.", "I knew I should have stopped. I knew it.", "These dice and I will discuss that later."],
      uk: ["Ну от. Навіть п'ятірки пошкодували.", "Я знала, що треба було зупинитися. Знала ж.", "Гаразд, цей кидок ми з костями ще обговоримо."],
    },
    firstBust: {
      ru: ["Сразу ничего? Даже познакомиться не успели.", "Ну, зато и терять было нечего.", "Кости решили, что чай важнее. Твой ход."],
      en: ["Nothing already? We've barely met.", "Well, at least I had nothing to lose.", "The dice prefer tea. Your turn."],
      uk: ["Одразу нічого? Навіть познайомитися не встигли.", "Ну, зате й втрачати було нічого.", "Кості вирішили, що чай важливіший. Твій хід."],
    },
    playerBust: {
      ru: ["Обидно… Давай я пока побросаю.", "Иди сюда, пожалею. Но очки не верну.", "Ничего, ещё отыграешься. Чаю подлить?"],
      en: ["Oh, that's a shame… Let me roll a while.", "Come here, I'll comfort you. No refunds on points, though.", "You'll catch up. More tea?"],
      uk: ["Прикро… Давай я поки покидаю.", "Іди сюди, пожалію. Але очки не поверну.", "Нічого, ще відіграєшся. Чаю долити?"],
    },
    playerGood: {
      ru: ["И ведь опять повезло. Не улыбайся так.", "Красиво бросила. Я всё видела.", "Ого. Пожалуй, свой чай я пока отставлю."],
      en: ["Lucky again. Don't smile at me like that.", "Lovely throw. I saw every bit of it.", "Oh! I'd better put my tea down for this."],
      uk: ["І знову пощастило. Не усміхайся так.", "Гарно кинула. Я все бачила.", "Ого. Мабуть, свій чай я поки відставлю."],
    },
    playerRisk: {
      ru: ["Опять бросаешь? Вот у кого выдержка.", "Я бы уже забрала. Но я-то сижу по эту сторону.", "Только не говори потом, что это я тебя уговорила."],
      en: ["Rolling again? You've got nerve.", "I'd bank it. Easy to say from this side of the table.", "Just don't tell me I talked you into it."],
      uk: ["Знову кидаєш? Оце витримка.", "Я б уже забрала. Але я ж сиджу по цей бік.", "Тільки не кажи потім, що це я тебе вмовила."],
    },
    playerWins: {
      ru: ["Твоя победа, признаю. Ну что, реванш?", "Обыграла меня. Довольная теперь? Ещё партию?", "Ладно, сегодня ты великолепна. Но кости далеко не убирай."],
      en: ["Your victory, fair and square. Rematch?", "You've beaten me. Happy now? Another game?", "All right, you're magnificent today. Keep the dice handy."],
      uk: ["Твоя перемога, визнаю. Ну що, реванш?", "Обіграла мене. Задоволена тепер? Ще партію?", "Гаразд, сьогодні ти неперевершена. Але кості далеко не ховай."],
    },
    aiWins: {
      ru: ["Реванш? Или сначала признаешь, что я великолепна?", "Выиграла! Чай, между прочим, даже не остыл.", "Ну вот. А ты говорила — ещё один бросок. Сыграем снова?"],
      en: ["Rematch? Or will you admit I'm magnificent first?", "I won! And the tea isn't even cold yet.", "There we are. And you said one more roll. Play again?"],
      uk: ["Реванш? Чи спочатку визнаєш, що я неперевершена?", "Виграла! Чай, між іншим, навіть не охолов.", "Ну от. А ти казала — ще один кидок. Зіграємо знову?"],
    },
  };

  function choose(event, previousIndex, rng = Math.random) {
    const count = lines[event].en.length;
    const candidates = Array.from({ length: count }, (_, i) => i).filter((i) => i !== previousIndex);
    return candidates[Math.min(candidates.length - 1, Math.floor(rng() * candidates.length))];
  }

  function text(event, index, lang) {
    const group = lines[event];
    return (group[lang] || group.en)[index];
  }

  function readingTime(event, index) {
    const longest = Math.max(...Object.values(lines[event]).map((variants) => variants[index].length));
    return Math.max(3.2, Math.min(6.5, 1.2 + longest / 17));
  }

  root.diceDialogue = { choose, text, readingTime, events: Object.keys(lines) };
})(typeof window === "undefined" ? globalThis : window);
