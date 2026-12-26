// Вопросы к мудростям: 2–4 на каждую, разного типа.
// recall — «Вспомни», check — «Проверь себя», argue — «Поспорь», together — «Вдвоём».
// teen — отдельная формулировка для подростков, только там, где взрослая не подходит.
const QUESTIONS = {
  "cheatcodes-1": [
    {"t": "check", "ru": "Когда ты в последний раз жертвовал сном ради дела? Оно того стоило?", "en": "When did you last trade sleep for work? Was it worth it?", "ruTeen": "Когда ты в последний раз засиживался в телефоне до ночи? Что на следующий день пошло хуже?", "enTeen": "When did you last stay up late on your phone? What went worse the next day?"},
    {"t": "argue", "ru": "Бывает ли, что недосып — правильный выбор? Когда именно?", "en": "Is losing sleep ever the right call? When exactly?"},
    {"t": "together", "ru": "Сравните, во сколько каждый из вас на самом деле засыпает и почему.", "en": "Compare what time each of you actually falls asleep, and why."}
  ],
  "placethem-1": [
    {"t": "recall", "ru": "Вспомни человека, о котором ты долго думал лучше, чем он себя вёл.", "en": "Think of someone you saw in a better light than their actions deserved."},
    {"t": "check", "ru": "Кого ты сейчас оправдываешь, хотя его поступки говорят другое?", "en": "Who are you making excuses for right now, despite what they do?"},
    {"t": "argue", "ru": "Когда стоит дать человеку второй шанс, несмотря на поступки?", "en": "When is it worth giving someone a second chance despite their actions?"}
  ],
  "placethem-2": [
    {"t": "check", "ru": "Кто в твоей жизни стоит ближе, чем заслуживает?", "en": "Who in your life is closer than they've earned?"},
    {"t": "argue", "ru": "Можно ли по-настоящему принять человека и при этом держать его на расстоянии?", "en": "Can you truly accept someone and still keep them at a distance?"},
    {"t": "together", "ru": "Нарисуйте круги близости: кто в центре, кто дальше? Сравните.", "en": "Draw your circles of closeness: who's in the middle, who's further out? Compare."}
  ],
  "placethem-3": [
    {"t": "recall", "ru": "Вспомни, когда ты долго доказывал свою правоту. Что это тебе дало?", "en": "Remember a time you spent ages proving you were right. What did it get you?"},
    {"t": "check", "ru": "Перед кем ты до сих пор чувствуешь, что должен оправдываться?", "en": "Who do you still feel you owe an explanation to?"},
    {"t": "argue", "ru": "Когда объясниться всё-таки нужно, а когда это пустая трата сил?", "en": "When is explaining yourself necessary, and when is it wasted energy?"}
  ],
  "placethem-4": [
    {"t": "check", "ru": "Кого ты сейчас пытаешься изменить? Что из этого зависит от тебя?", "en": "Who are you trying to change right now? What part of it is actually up to you?"},
    {"t": "recall", "ru": "Вспомни момент, когда ты ответил спокойно, и ситуация сама сдулась.", "en": "Remember a moment when you responded calmly and the situation deflated."},
    {"t": "together", "ru": "Какая фраза другого человека выводит тебя сильнее всего? Как бы ты хотел на неё отвечать?", "en": "Which thing someone says gets to you most? How would you like to respond?"}
  ],
  "placethem-5": [
    {"t": "check", "ru": "Чьё молчание ты сейчас принимаешь на свой счёт?", "en": "Whose silence are you taking personally right now?"},
    {"t": "recall", "ru": "Вспомни, когда ты сам долго не отвечал. Что на самом деле происходило?", "en": "Remember when you took ages to reply. What was really going on?"},
    {"t": "together", "ru": "Договоритесь, как вам удобно отвечать, когда некогда: смайлик, «позже», что-то ещё?", "en": "Agree how to reply when you're busy: an emoji, 'later', something else?"}
  ],
  "cheatcodes-2": [
    {"t": "check", "ru": "Какой минимум сделал бы твой день засчитанным даже в самый плохой день?", "en": "What minimum would make even your worst day count?"},
    {"t": "argue", "ru": "Не превратится ли низкая планка в привычку делать мало?", "en": "Couldn't a low bar turn into a habit of doing little?"},
    {"t": "together", "ru": "Назовите каждый свой «минимальный зачётный день» и проверьте друг друга через неделю.", "en": "Each name your 'minimum winning day' and check on each other in a week."}
  ],
  "cheatcodes-3": [
    {"t": "check", "ru": "Что ты открываешь «на минутку», а потом теряешь полчаса?", "en": "What do you open 'for a minute' and then lose half an hour to?"},
    {"t": "recall", "ru": "Вспомни день, когда удовольствие пришло от сделанного, а не от ленты. Что это было?", "en": "Remember a day when the good feeling came from something you did, not a feed. What was it?"},
    {"t": "argue", "ru": "Разве отдых в ленте — это всегда плохо?", "en": "Is scrolling to relax always bad?"}
  ],
  "cheatcodes-4": [
    {"t": "check", "ru": "Что ты создал за последнюю неделю — пусть даже маленькое?", "en": "What did you create this past week, even something small?"},
    {"t": "argue", "ru": "Можно ли творить, совсем не потребляя чужое?", "en": "Can you create without consuming other people's work at all?"},
    {"t": "together", "ru": "Придумайте одну вещь, которую сделаете вместе вместо фильма или игры.", "en": "Come up with one thing to make together instead of a movie or a game."}
  ],
  "cheatcodes-5": [
    {"t": "recall", "ru": "О чём ты мог говорить часами ещё в детстве?", "en": "What could you talk about for hours even as a kid?", "ruTeen": "О чём ты можешь говорить часами, и никто тебя не заставляет?", "enTeen": "What could you talk about for hours without anyone making you?"},
    {"t": "argue", "ru": "Что важнее на старте: интерес или деньги? Когда ответ меняется?", "en": "Which matters more at the start: interest or money? When does that change?"},
    {"t": "together", "ru": "Расскажите друг другу, чем бы занимались, если бы деньги не имели значения.", "en": "Tell each other what you'd do if money didn't matter."}
  ],
  "cheatcodes-6": [
    {"t": "check", "ru": "После какого контента или человека тебе обычно хуже, но ты всё равно возвращаешься?", "en": "Which content or person usually leaves you worse off, yet you keep going back?"},
    {"t": "argue", "ru": "Не превратится ли фильтр в пузырь, где ты слышишь только приятное?", "en": "Couldn't filtering turn into a bubble where you only hear what's pleasant?"}
  ],
  "cheatcodes-7": [
    {"t": "recall", "ru": "Что ты бросил слишком рано, не дав себе шанса?", "en": "What did you quit too early, without giving it a real chance?"},
    {"t": "check", "ru": "Что ты сейчас пробуешь и сколько раз уже сделал на самом деле?", "en": "What are you trying right now, and how many times have you really done it?"},
    {"t": "argue", "ru": "Когда пора бросить раньше, чем через сто раз?", "en": "When is it right to quit before a hundred tries?"}
  ],
  "cheatcodes-8": [
    {"t": "check", "ru": "Какие мелкие незакрытые дела висят у тебя в голове прямо сейчас?", "en": "Which small unfinished things are hanging in your head right now?"},
    {"t": "together", "ru": "Назовите по одной двухминутной задаче и сделайте их прямо сейчас.", "en": "Each name one two-minute task and do it right now."}
  ],
  "cheatcodes-9": [
    {"t": "recall", "ru": "Какая трудность в прошлом научила тебя тому, без чего ты бы сейчас не справился?", "en": "Which past difficulty taught you something you couldn't do without now?"},
    {"t": "check", "ru": "Какой вопрос ты задаёшь себе, когда что-то идёт не так?", "en": "What question do you ask yourself when things go wrong?"},
    {"t": "argue", "ru": "Всегда ли у проблемы есть урок? Или иногда это просто неудача?", "en": "Does every problem hold a lesson, or is it sometimes just bad luck?"}
  ],
  "cheatcodes-10": [
    {"t": "check", "ru": "Сколько ты на самом деле прошёл пешком вчера?", "en": "How much did you actually walk yesterday?"},
    {"t": "together", "ru": "Какой маршрут вы могли бы пройти вместе на этой неделе вместо поездки?", "en": "What route could you walk together this week instead of driving?"}
  ],
  "cheatcodes-11": [
    {"t": "check", "ru": "Что ты обдумываешь уже месяц, хотя первый шаг занял бы пять минут?", "en": "What have you been thinking about for a month that would take five minutes to start?"},
    {"t": "argue", "ru": "Когда лучше подумать подольше, а не бросаться в дело?", "en": "When is it better to think longer instead of jumping in?"},
    {"t": "recall", "ru": "Вспомни решение, которое ты принял быстро и не пожалел.", "en": "Remember a decision you made fast and never regretted."}
  ],
  "cheatcodes-12": [
    {"t": "check", "ru": "Если твои сегодняшние привычки продолжатся пять лет, где ты окажешься?", "en": "If today's habits continued for five years, where would you end up?"},
    {"t": "together", "ru": "Опишите свой идеальный обычный день через пять лет. Что из него можно начать уже сейчас?", "en": "Describe your ideal ordinary day five years from now. What of it can you start now?"}
  ],
  "rules20-1": [
    {"t": "check", "ru": "Что первым попадает тебе в голову утром: твои мысли или чужие сообщения?", "en": "What gets into your head first each morning: your own thoughts or other people's messages?"},
    {"t": "argue", "ru": "Что, если утром правда может прийти что-то срочное?", "en": "What if something truly urgent arrives in the morning?"},
    {"t": "together", "ru": "Как бы выглядел ваш первый час дня без телефона? Попробуйте завтра оба.", "en": "What would your first hour look like without a phone? Both try it tomorrow."}
  ],
  "rules20-3": [
    {"t": "check", "ru": "Назови три главные цели этой недели. Получилось сразу?", "en": "Name your three main goals for this week. Could you do it right away?"},
    {"t": "together", "ru": "Выберите в воскресенье по три цели на работу и на жизнь и сравните через неделю, что сбылось.", "en": "On Sunday, each pick three work and three life goals, and compare next week what came true."}
  ],
  "rules20-4": [
    {"t": "check", "ru": "На что ушёл вчерашний вечер: деньги, восстановление, отношения или ни на что?", "en": "Where did last night go: money, recovery, relationships, or nothing?", "ruTeen": "На что ушёл вчерашний вечер: учёба, отдых, друзья или ни на что?", "enTeen": "Where did last night go: learning, rest, friends, or nothing?"},
    {"t": "argue", "ru": "Нужно ли каждому часу приносить пользу? Где место для просто так?", "en": "Does every hour need to be useful? Where's the room for 'just because'?"}
  ],
  "rules20-5": [
    {"t": "check", "ru": "Какие три вещи сделают сегодняшний день удачным?", "en": "Which three things would make today a good day?"},
    {"t": "recall", "ru": "Вспомни день, когда ты сделал много мелочей, но главного так и не коснулся.", "en": "Remember a day you did lots of small things but never touched the main one."},
    {"t": "together", "ru": "Каждый вечер на этой неделе называйте друг другу одну победу дня.", "en": "Every evening this week, tell each other one win of the day."}
  ],
  "rules20-6": [
    {"t": "check", "ru": "Что ты оставляешь себе на завтра, кроме беспорядка?", "en": "What do you leave for tomorrow besides a mess?"},
    {"t": "together", "ru": "Придумайте вечерний десятиминутный ритуал сброса на двоих.", "en": "Come up with a ten-minute evening reset you do together."}
  ],
  "rules20-7": [
    {"t": "check", "ru": "Где ночует твой телефон и что ты делаешь с ним последним перед сном?", "en": "Where does your phone sleep, and what's the last thing you do on it?"},
    {"t": "together", "ru": "Неделя: телефоны на ночь в одном месте вне спален. Кто первый сорвётся?", "en": "For a week, both phones sleep in one spot outside the bedrooms. Who breaks first?"},
    {"t": "argue", "ru": "А если телефон — это будильник, книга и музыка для сна?", "en": "What if your phone is your alarm, your book and your sleep music?"}
  ],
  "rules20-9": [
    {"t": "check", "ru": "Какое уведомление чаще всего вырывает тебя из важного?", "en": "Which notification pulls you out of important stuff most often?"},
    {"t": "argue", "ru": "Не пропустишь ли ты что-то важное, если всё отключить?", "en": "Won't you miss something important if you turn everything off?"}
  ],
  "rules20-10": [
    {"t": "check", "ru": "Кто мог бы стать твоим напарником для еженедельного разбора?", "en": "Who could be your partner for a weekly check-in?"},
    {"t": "together", "ru": "Сделайте разбор недели прямо сейчас: что сработало, где застряли, что дальше?", "en": "Do a weekly review right now: what worked, where you got stuck, what's next?"}
  ],
  "rules20-13": [
    {"t": "recall", "ru": "Вспомни встречу, после которой было непонятно, зачем она была.", "en": "Remember a meeting where afterwards no one knew what it was for.", "ruTeen": "Вспомни разговор или созвон, после которого было непонятно, зачем он был.", "enTeen": "Remember a call or chat that left you wondering what the point was."},
    {"t": "argue", "ru": "Нужна ли цель встрече с другом? Где правило перестаёт работать?", "en": "Does meeting a friend need a goal? Where does this rule stop working?"},
    {"t": "check", "ru": "В каком состоянии ты обычно входишь в важный разговор?", "en": "What state are you usually in when you walk into an important conversation?"}
  ],
  "rules20-17": [
    {"t": "check", "ru": "Что тебя по-настоящему восстанавливает, а что только отвлекает?", "en": "What truly restores you, and what only distracts you?"},
    {"t": "together", "ru": "Сравните списки: что заряжает каждого из вас лучше всего?", "en": "Compare lists: what recharges each of you best?"}
  ],
  "rules20-18": [
    {"t": "check", "ru": "Какие ежедневные решения ты мог бы принять один раз и навсегда?", "en": "Which daily decisions could you make once and for all?"},
    {"t": "argue", "ru": "Не станет ли жизнь скучной, если всё упростить?", "en": "Won't life get boring if you simplify everything?"}
  ],
  "gita-1": [
    {"t": "recall", "ru": "Вспомни, когда ты сделал всё, что мог, а результат всё равно не пришёл. Как ты к этому относишься сейчас?", "en": "Remember doing everything you could and still not getting the result. How do you see it now?"},
    {"t": "check", "ru": "За какой результат ты сейчас переживаешь, хотя он уже не в твоей власти?", "en": "Which outcome are you worrying about that's no longer in your control?"},
    {"t": "argue", "ru": "Если не думать о результате, откуда брать мотивацию?", "en": "If you don't think about results, where does motivation come from?"}
  ],
  "gita-2": [
    {"t": "check", "ru": "Какая мысль крутится у тебя в голове сегодня чаще всего?", "en": "Which thought has been looping in your head most today?"},
    {"t": "recall", "ru": "Вспомни, когда ты заметил свою мысль со стороны и она потеряла силу.", "en": "Remember noticing a thought from the outside and watching it lose its grip."},
    {"t": "argue", "ru": "Можно ли правда не быть своими мыслями? Тогда кто ты?", "en": "Can you really not be your thoughts? Then who are you?"}
  ],
  "gita-3": [
    {"t": "check", "ru": "Где ты сейчас живёшь по чужому сценарию?", "en": "Where are you living by someone else's script right now?"},
    {"t": "recall", "ru": "Когда ты выбрал своё, хотя чужое выглядело надёжнее?", "en": "When did you choose your own way even though another looked safer?"},
    {"t": "together", "ru": "Что каждый из вас делает только потому, что «так принято»?", "en": "What does each of you do only because 'that's how it's done'?"}
  ],
  "gita-4": [
    {"t": "recall", "ru": "Вспомни успех, который вскружил голову. Что было дальше?", "en": "Remember a success that went to your head. What happened next?"},
    {"t": "check", "ru": "Что сейчас сильнее качает твоё настроение: похвала или критика?", "en": "What swings your mood more right now: praise or criticism?"}
  ],
  "gita-5": [
    {"t": "check", "ru": "Кто ты, если убрать работу, оценки и чужое мнение?", "en": "Who are you without your job, grades and other people's opinions?", "ruTeen": "Кто ты, если убрать оценки, лайки и мнение других?", "enTeen": "Who are you without grades, likes and other people's opinions?"},
    {"t": "together", "ru": "Назовите друг в друге одно качество, которое не зависит ни от одной роли.", "en": "Name one quality in each other that doesn't depend on any role."}
  ],
  "gita-6": [
    {"t": "check", "ru": "Какую мудрость ты знаешь давно, но так и не применил?", "en": "What wisdom have you known for ages but never applied?"},
    {"t": "argue", "ru": "Чем знание, которое ничего не меняет, хуже незнания?", "en": "How is knowledge that changes nothing worse than not knowing?"}
  ],
  "gita-7": [
    {"t": "recall", "ru": "Вспомни, как одна вспышка гнева испортила то, что строилось долго.", "en": "Remember when one burst of anger spoiled something that took long to build."},
    {"t": "check", "ru": "Какие из трёх врат у тебя самые слабые: желание, гнев или жадность?", "en": "Which of the three gates is weakest for you: craving, anger or greed?"}
  ],
  "psy-1": [
    {"t": "check", "ru": "Какую «настройку выживания» ты замечаешь в себе чаще всего: тревогу, сравнение, ожидание худшего?", "en": "Which 'survival setting' do you notice most in yourself: worry, comparing, expecting the worst?"},
    {"t": "argue", "ru": "Если мозг создан для выживания, может, тревога — не баг, а польза?", "en": "If the brain is built for survival, maybe worry is a feature, not a bug?"}
  ],
  "psy-2": [
    {"t": "check", "ru": "Какое чувство ты сегодня испытал, но так и не назвал?", "en": "Which feeling did you have today but never named?"},
    {"t": "together", "ru": "Назовите по три чувства, которые были у вас сегодня. Можно точнее, чем «нормально»?", "en": "Each name three feelings you had today. Can you be more precise than 'fine'?"}
  ],
  "psy-3": [
    {"t": "check", "ru": "Где в теле ты чувствуешь стресс первым: плечи, живот, челюсть?", "en": "Where in your body do you feel stress first: shoulders, stomach, jaw?"},
    {"t": "recall", "ru": "Что помогло тебе успокоиться через тело, а не через мысли?", "en": "What helped you calm down through your body rather than your thoughts?"}
  ],
  "psy-4": [
    {"t": "recall", "ru": "Вспомни мысль, в которую ты твёрдо верил, а она оказалась неправдой.", "en": "Remember a thought you firmly believed that turned out false."},
    {"t": "check", "ru": "Какая мысль о себе звучит в голове как факт, хотя это не доказано?", "en": "Which thought about yourself sounds like a fact but has never been proven?"},
    {"t": "argue", "ru": "Если мыслям не верить, как понять, каким из них всё-таки можно?", "en": "If you shouldn't trust thoughts, how do you know which ones you can?"}
  ],
  "psy-5": [
    {"t": "check", "ru": "Какая ситуация повторяется у тебя снова и снова с разными людьми?", "en": "Which situation keeps repeating with different people in your life?"},
    {"t": "argue", "ru": "Всегда ли повторение — знак чего-то неисцелённого? Может, просто совпадение?", "en": "Is a repeating pattern always a sign of something unhealed, or just coincidence?"}
  ],
  "psy-6": [
    {"t": "recall", "ru": "С кем рядом тебе спокойнее всего? Что именно этот человек делает?", "en": "Who do you feel calmest around? What exactly do they do?"},
    {"t": "together", "ru": "Что каждый из вас делает, чтобы другому было рядом безопасно?", "en": "What does each of you do that makes the other feel safe?"}
  ],
  "psy-7": [
    {"t": "check", "ru": "Что ты сказал себе после последней ошибки? Ты бы сказал так другу?", "en": "What did you tell yourself after your last mistake? Would you say that to a friend?"},
    {"t": "argue", "ru": "Не станет ли доброта к себе оправданием, чтобы не стараться?", "en": "Couldn't self-kindness become an excuse not to try?"}
  ],
  "psy-8": [
    {"t": "recall", "ru": "Вспомни, когда волнение помогло тебе собраться и сделать лучше.", "en": "Remember when nerves helped you focus and do better."},
    {"t": "check", "ru": "Перед чем ты сейчас волнуешься? К чему тело тебя готовит?", "en": "What are you nervous about now? What is your body preparing you for?"},
    {"t": "argue", "ru": "Когда тревога всё-таки сигнал опасности, а не подготовки?", "en": "When is anxiety actually a danger signal, not preparation?"}
  ],
  "psy-9": [
    {"t": "recall", "ru": "Какое изменение в себе ты делал из стыда? Сколько оно продержалось?", "en": "Which change did you make out of shame? How long did it last?"},
    {"t": "argue", "ru": "Разве недовольство собой иногда не толкает вперёд?", "en": "Doesn't being unhappy with yourself sometimes push you forward?"}
  ],
  "psy-10": [
    {"t": "recall", "ru": "Вспомни, как чьё-то спокойствие успокоило и тебя.", "en": "Remember when someone's calm calmed you too."},
    {"t": "together", "ru": "Заметьте, как настроение одного из вас меняет вечер другого. Кто на кого влияет сильнее?", "en": "Notice how one person's mood changes the other's evening. Who affects whom more?"}
  ],
  "psy-11": [
    {"t": "check", "ru": "Какую привычку из своей семьи ты хочешь сохранить, а какую — нет?", "en": "Which habit from your family do you want to keep, and which not?"},
    {"t": "together", "ru": "Расскажите друг другу, что в вашей семье считалось «нормой». Что из этого вы бы поменяли?", "en": "Tell each other what counted as 'normal' in your family. What would you change?"}
  ],
  "psy-12": [
    {"t": "check", "ru": "Куда ушло твоё внимание за последний час?", "en": "Where did your attention go in the last hour?"},
    {"t": "argue", "ru": "Можно ли выбрать, на что обращать внимание, или оно само решает?", "en": "Can you choose where your attention goes, or does it decide for you?"}
  ],
  "psy-13": [
    {"t": "recall", "ru": "Вспомни чьё-то поведение, которое злило, пока ты не узнал причину.", "en": "Remember someone's behavior that annoyed you until you learned why."},
    {"t": "argue", "ru": "Значит ли «логично в контексте», что это можно оправдать?", "en": "Does 'logical in context' mean it can be excused?"}
  ],
  "psy-14": [
    {"t": "check", "ru": "Про что ты говоришь «я в этом плох»? Сколько ты на самом деле этому учился?", "en": "What do you say you're 'bad at'? How much have you actually practiced it?"},
    {"t": "recall", "ru": "Что у тебя раньше не получалось совсем, а теперь получается?", "en": "What couldn't you do at all before that you can do now?"}
  ],
  "psy-15": [
    {"t": "recall", "ru": "Какой урок или случай ты помнишь годами? Какая эмоция была с ним связана?", "en": "Which lesson or moment have you remembered for years? What emotion came with it?"},
    {"t": "together", "ru": "Объясните друг другу что-то скучное так, чтобы стало интересно.", "en": "Explain something boring to each other in a way that makes it interesting."}
  ],
  "psy-16": [
    {"t": "check", "ru": "Когда ты отдыхаешь, ты чувствуешь вину?", "en": "Do you feel guilty when you rest?"},
    {"t": "argue", "ru": "Где граница между отдыхом и прокрастинацией?", "en": "Where's the line between rest and procrastination?"}
  ],
  "psy-17": [
    {"t": "check", "ru": "Какую фразу о себе ты слышишь в голове чаще всего?", "en": "Which sentence about yourself do you hear in your head most often?"},
    {"t": "together", "ru": "Придумайте каждый одну фразу о себе, которую стоит повторять. Скажите её вслух.", "en": "Each come up with one sentence about yourself worth repeating. Say it out loud."}
  ],
  "psy-18": [
    {"t": "recall", "ru": "Вспомни границу, которую ты поставил, и отношения от этого стали лучше.", "en": "Remember a boundary you set that made a relationship better."},
    {"t": "check", "ru": "Где тебе сейчас не хватает границы, но страшно её поставить?", "en": "Where do you need a boundary now but feel scared to set it?"},
    {"t": "together", "ru": "Назовите по одной своей границе, которую другому важно знать.", "en": "Each name one of your boundaries the other should know about."}
  ],
  "psy-19": [
    {"t": "check", "ru": "Кого ты недавно осудил, даже не спросив, почему он так поступил?", "en": "Who did you judge recently without asking why they did it?"},
    {"t": "together", "ru": "Спросите друг друга «почему» о чём-то, что давно казалось странным.", "en": "Ask each other 'why' about something that has long seemed odd."}
  ],
  "psy-20": [
    {"t": "check", "ru": "В чём ты считаешь себя «сломанным»? Как это выглядит, если сказать «я учусь»?", "en": "Where do you feel 'broken'? How does it look if you say 'I'm learning' instead?"},
    {"t": "recall", "ru": "Каким ты был год назад? Что изменилось, даже если незаметно?", "en": "Who were you a year ago? What has changed, even quietly?"}
  ],
  "nietzsche-1": [
    {"t": "check", "ru": "Что ты делаешь только потому, что «все так делают»?", "en": "What do you do only because 'everyone does it'?"},
    {"t": "argue", "ru": "Если нет единственного правильного пути, как не потеряться вообще?", "en": "If there's no single right path, how do you avoid getting lost entirely?"}
  ],
  "nietzsche-2": [
    {"t": "check", "ru": "Какой эксперимент со своей жизнью ты мог бы начать на этой неделе?", "en": "What experiment with your life could you start this week?"},
    {"t": "recall", "ru": "Вспомни эксперимент, который «провалился», но многому научил.", "en": "Remember an experiment that 'failed' but taught you a lot."}
  ],
  "nietzsche-3": [
    {"t": "check", "ru": "Какое решение ты откладываешь, пытаясь найти «правильный» ответ?", "en": "Which decision are you putting off while hunting for the 'right' answer?"},
    {"t": "argue", "ru": "А бывают ли решения, где «правильно» всё-таки важнее «подходит»?", "en": "Aren't there decisions where 'right' matters more than 'fits me'?"}
  ],
  "nietzsche-4": [
    {"t": "check", "ru": "За какой выбор в своей жизни ты пока не готов взять ответственность?", "en": "Which choice in your life aren't you ready to own yet?"},
    {"t": "together", "ru": "Какой свой мост каждый из вас строит сейчас?", "en": "What bridge is each of you building right now?"}
  ],
  "nietzsche-5": [
    {"t": "check", "ru": "Есть ли что-то, что ты делаешь, но внутри звучит «это не моё»?", "en": "Is there something you do while a voice inside says 'this isn't me'?"},
    {"t": "argue", "ru": "Как отличить «это не моё» от простого страха трудностей?", "en": "How do you tell 'this isn't me' from plain fear of difficulty?"}
  ],
  "unfair-1": [
    {"t": "recall", "ru": "Вспомни, когда чья-то честность помогла тебе больше, чем вежливость.", "en": "Remember when someone's honesty helped you more than politeness would have."},
    {"t": "check", "ru": "Какую правду ты сейчас обходишь стороной?", "en": "Which truth are you tiptoeing around right now?"},
    {"t": "argue", "ru": "Где честность превращается в грубость?", "en": "Where does honesty turn into rudeness?"}
  ],
  "unfair-2": [
    {"t": "check", "ru": "Что точно испортит твою главную цель этого месяца?", "en": "What would definitely ruin your main goal this month?"},
    {"t": "together", "ru": "Составьте вместе список «как гарантированно провалить» общее дело — и сделайте наоборот.", "en": "Together, list 'how to guarantee failure' at something you share, then do the opposite."}
  ],
  "unfair-3": [
    {"t": "recall", "ru": "Какая случайность за последний месяц оказалась удачей?", "en": "Which chance event last month turned out to be lucky?"},
    {"t": "argue", "ru": "Удача — это то, что случается, или то, что замечаешь?", "en": "Is luck something that happens, or something you notice?"}
  ],
  "unfair-4": [
    {"t": "check", "ru": "Что от тебя ждут на этой неделе? Как сделать чуть лучше ожидаемого?", "en": "What's expected of you this week? How could you do slightly better?"},
    {"t": "recall", "ru": "Когда кто-то превзошёл твои ожидания? Как ты это запомнил?", "en": "When did someone exceed your expectations? How do you remember it?"}
  ],
  "unfair-5": [
    {"t": "check", "ru": "Кому или чему ты сейчас говоришь «да», хотя хочешь сказать «нет»?", "en": "Who or what are you saying 'yes' to while wanting to say 'no'?"},
    {"t": "recall", "ru": "Вспомни «нет», после которого стало легче.", "en": "Remember a 'no' that made things easier."},
    {"t": "argue", "ru": "Когда лучше сказать «да», даже если не очень хочется?", "en": "When is it better to say 'yes' even if you'd rather not?"}
  ],
  "unfair-6": [
    {"t": "recall", "ru": "Когда ты последний раз так увлёкся делом, что забыл о времени?", "en": "When were you last so absorbed in something you lost track of time?"},
    {"t": "check", "ru": "Сколько дел ты делаешь одновременно прямо сейчас?", "en": "How many things are you doing at once right now?"}
  ],
  "unfair-7": [
    {"t": "check", "ru": "Что хорошее ты сделал, о чём никто не знает?", "en": "What good thing have you done that nobody knows about?"},
    {"t": "argue", "ru": "Не превращается ли умение убеждать в хвастовство?", "en": "Doesn't persuading people risk turning into bragging?"},
    {"t": "together", "ru": "Убедите друг друга за минуту попробовать что-то новое.", "en": "Convince each other in one minute to try something new."}
  ],
  "unfair-8": [
    {"t": "recall", "ru": "Какая неудача быстрее всего превратилась у тебя в новую возможность?", "en": "Which setback turned into a new opportunity fastest for you?"},
    {"t": "check", "ru": "Какая проблема сейчас у тебя? Где в ней может быть решение?", "en": "What problem do you have right now? Where might the solution be hiding?"}
  ],
  "unfair-9": [
    {"t": "together", "ru": "Возьмите по одному своему увлечению и придумайте, что получится, если их скрестить.", "en": "Take one interest each and imagine what you'd get by combining them."},
    {"t": "check", "ru": "Какие две твои области знаний ещё ни разу не встречались?", "en": "Which two areas you know about have never met?"}
  ],
  "excitement-1": [
    {"t": "check", "ru": "Чего ты никогда не делал, но давно хочешь попробовать?", "en": "What have you never done but wanted to try for ages?"},
    {"t": "together", "ru": "Придумайте общий «бюджет на приключения» и первое приключение из него.", "en": "Set up a shared 'adventure budget' and pick the first adventure."}
  ],
  "excitement-2": [
    {"t": "check", "ru": "Какое одно трудное дело ты можешь сделать сегодня?", "en": "What one hard thing can you do today?"},
    {"t": "recall", "ru": "Вспомни, когда маленький шаг из зоны комфорта дал больше, чем ты ждал.", "en": "Remember when a small step out of your comfort zone paid off more than expected."},
    {"t": "argue", "ru": "Обязательно ли каждый день выходить из зоны комфорта?", "en": "Do you really need to leave your comfort zone every day?"}
  ],
  "excitement-3": [
    {"t": "check", "ru": "Какое одно дело точно сделает твою жизнь лучше за 30 дней?", "en": "Which one thing would definitely make your life better in 30 days?"},
    {"t": "together", "ru": "Начните каждый свой 30-дневный вызов и отмечайте прогресс друг друга.", "en": "Each start your own 30-day challenge and track each other's progress."}
  ],
  "excitement-4": [
    {"t": "recall", "ru": "Вспомни неожиданную доброту, которую кто-то проявил к тебе.", "en": "Remember an unexpected kindness someone showed you."},
    {"t": "together", "ru": "Придумайте вместе, кого и чем удивить на этой неделе.", "en": "Plan together who to surprise this week, and how."}
  ],
  "excitement-5": [
    {"t": "check", "ru": "В чём ты давно хотел стать по-настоящему хорош?", "en": "What have you long wanted to get really good at?"},
    {"t": "argue", "ru": "Хватит ли 10 минут в день, чтобы правда стать мастером?", "en": "Are 10 minutes a day really enough to master something?"}
  ],
  "excitement-6": [
    {"t": "check", "ru": "Какую привычку ты пытался бросить? Чем можно было бы её заменить?", "en": "Which habit have you tried to quit? What could replace it?"},
    {"t": "together", "ru": "Найдите каждый одну «крадущую» привычку и придумайте друг другу замену.", "en": "Each name one draining habit and invent a replacement for the other."}
  ],
  "excitement-7": [
    {"t": "recall", "ru": "Когда забота о ком-то давала тебе силы, а не забирала?", "en": "When did caring for someone give you energy instead of taking it?"},
    {"t": "argue", "ru": "Можно ли заботиться о ком-то, не теряя себя?", "en": "Can you care for someone without losing yourself?"}
  ],
  "excitement-8": [
    {"t": "check", "ru": "Какие 3 привычки двигают тебя вперёд сильнее всего?", "en": "Which three habits move you forward the most?"},
    {"t": "together", "ru": "Назовите свои главные привычки и проверьте через неделю, сколько дней каждый удержал.", "en": "Name your key habits and check in a week how many days each kept them."}
  ],
  "hill-1": [
    {"t": "check", "ru": "Чего ты хочешь? Сформулируй это так конкретно, чтобы можно было проверить.", "en": "What do you want? Put it so precisely that it can be checked."},
    {"t": "argue", "ru": "Не задавит ли слишком конкретная цель всё удовольствие от пути?", "en": "Couldn't a very specific goal crush the joy of the journey?"}
  ],
  "hill-2": [
    {"t": "recall", "ru": "Вспомни, когда вера в себя помогла довести дело до конца.", "en": "Remember when believing in yourself helped you see something through."},
    {"t": "argue", "ru": "Где вера в свои силы превращается в самоуверенность?", "en": "Where does self-belief turn into overconfidence?"},
    {"t": "together", "ru": "Скажите друг другу, в чём вы друг в друга верите.", "en": "Tell each other what you believe the other can do."}
  ],
  "hill-3": [
    {"t": "check", "ru": "Закончи: «Если ___, то я сделаю ___». Что это для твоей цели?", "en": "Finish it: 'If ___, then I'll do ___.' What is it for your goal?"},
    {"t": "together", "ru": "Составьте друг другу по одному плану «если — то» на завтра.", "en": "Write each other one 'if–then' plan for tomorrow."}
  ],
  "hill-4": [
    {"t": "check", "ru": "В какой области ты мог бы стать тем, к кому идут за советом?", "en": "In which area could you become the person people ask for advice?"},
    {"t": "argue", "ru": "Что лучше: знать много о разном или очень глубоко одно?", "en": "Which is better: knowing a bit about lots, or one thing very deeply?"}
  ],
  "hill-5": [
    {"t": "recall", "ru": "Что ты пробовал снова и снова одинаково, пока не поменял подход?", "en": "What did you keep trying the same way until you changed your approach?"},
    {"t": "check", "ru": "В чём ты сейчас упорствуешь? Что поменяешь в следующей попытке?", "en": "Where are you persisting now? What will you change next attempt?"}
  ],
  "hill-6": [
    {"t": "check", "ru": "Кто из твоего окружения тянет тебя вверх?", "en": "Who around you pulls you upward?"},
    {"t": "together", "ru": "Кого бы вы позвали в свой «мастермайнд»? Почему именно их?", "en": "Who would you invite into your 'mastermind'? Why them?"}
  ],
  "hill-7": [
    {"t": "check", "ru": "Какое решение ты откладываешь дольше всего?", "en": "Which decision have you been putting off the longest?"},
    {"t": "argue", "ru": "Когда быстрое решение хуже медленного?", "en": "When is a quick decision worse than a slow one?"}
  ],
  "hill-8": [
    {"t": "recall", "ru": "Вспомни, когда решение пришло само — в душе, на прогулке, утром.", "en": "Remember when an answer came on its own: in the shower, on a walk, in the morning."},
    {"t": "argue", "ru": "Где «дать отлежаться» становится просто откладыванием?", "en": "When does 'letting it rest' become plain procrastination?"}
  ],
  "hill-9": [
    {"t": "recall", "ru": "Когда злость или досада заставили тебя сделать что-то хорошее?", "en": "When did anger or frustration push you to do something good?"},
    {"t": "argue", "ru": "Не опасно ли использовать злость как топливо?", "en": "Isn't it risky to use anger as fuel?"}
  ],
  "hill-10": [
    {"t": "check", "ru": "Какой страх сильнее всего тормозит тебя сейчас?", "en": "Which fear is holding you back most right now?"},
    {"t": "together", "ru": "Назовите по одному своему страху и что худшего реально может случиться.", "en": "Each name one fear and what the worst realistic outcome would be."}
  ],
  "happy7-1": [
    {"t": "check", "ru": "Назови три конкретные хорошие вещи сегодняшнего дня. Не общие, а точные.", "en": "Name three specific good things about today. Not general, exact."},
    {"t": "together", "ru": "Перед сном расскажите друг другу по одному моменту дня, за который благодарны.", "en": "Before bed, tell each other one moment of the day you're grateful for."}
  ],
  "happy7-2": [
    {"t": "check", "ru": "После кого из людей этой недели тебе стало легче? А после кого тяжелее?", "en": "After whom this week did you feel lighter? And heavier?", "ruTeen": "С кем из друзей после встречи хочется что-то делать, а после кого просто устаёшь?", "enTeen": "Which friends leave you wanting to do things, and which just tire you out?"},
    {"t": "argue", "ru": "Не значит ли это бросать людей, которым сейчас трудно?", "en": "Doesn't this mean abandoning people who are struggling?"}
  ],
  "happy7-3": [
    {"t": "check", "ru": "Как ты обычно говоришь со своим телом: как друг или как надсмотрщик?", "en": "How do you usually treat your body: like a friend or a drill sergeant?"},
    {"t": "together", "ru": "Какую одну добрую вещь для тела каждый из вас сделает завтра?", "en": "What one kind thing will each of you do for your body tomorrow?"}
  ],
  "happy7-4": [
    {"t": "check", "ru": "Закончи фразу: «Я буду счастлив, когда…». Что из этого можно получить уже сегодня?", "en": "Finish it: 'I'll be happy when…'. What of that can you have today?", "ruTeen": "Чего ты ждёшь, чтобы «наконец начать жить»? Что из этого есть уже сейчас?", "enTeen": "What are you waiting for to 'finally start living'? What of it is here already?"},
    {"t": "argue", "ru": "Разве мечтать о будущем плохо? Где граница с «когда-нибудь»?", "en": "Is dreaming about the future bad? Where's the line with 'someday'?"}
  ],
  "happy7-5": [
    {"t": "recall", "ru": "Что ты делал, что было не весело, но потом наполнило смыслом?", "en": "What did you do that wasn't fun but felt meaningful afterwards?"},
    {"t": "check", "ru": "Чей день ты можешь сегодня сделать хоть на 1% лучше?", "en": "Whose day can you make even 1% better today?"}
  ],
  "happy7-6": [
    {"t": "check", "ru": "Какой у тебя есть маленький ритуал радости? А если нет — какой бы ты завёл?", "en": "What small joy ritual do you have? If none, which would you start?"},
    {"t": "together", "ru": "Придумайте общий 10-минутный ритуал, который будет только ваш.", "en": "Invent a 10-minute ritual that belongs only to the two of you."}
  ],
  "surrender-1": [
    {"t": "recall", "ru": "Вспомни путь, который стал понятен только задним числом.", "en": "Remember a path that only made sense in hindsight."},
    {"t": "check", "ru": "Где ты ждёшь полной ясности, прежде чем сделать первый шаг?", "en": "Where are you waiting for full clarity before taking the first step?"},
    {"t": "argue", "ru": "Не опасно ли идти без плана, только за ощущением?", "en": "Isn't it risky to go without a plan, just following a feeling?"}
  ],
  "surrender-2": [
    {"t": "check", "ru": "Какую роль ты играешь, чтобы казаться лучше, чем есть?", "en": "Which role do you play to seem better than you are?"},
    {"t": "recall", "ru": "Когда честное «мне тяжело» сблизило тебя с человеком?", "en": "When did an honest 'this is hard for me' bring you closer to someone?"},
    {"t": "argue", "ru": "Разве стремиться к лучшей версии себя плохо?", "en": "Is striving to be a better version of yourself bad?"}
  ],
  "surrender-3": [
    {"t": "check", "ru": "Что хорошее ты отказываешься принять, потому что оно далось слишком легко?", "en": "What good thing do you refuse to accept because it came too easily?"},
    {"t": "argue", "ru": "Когда страдание всё-таки чего-то стоит, а когда это просто привычка мучиться?", "en": "When is struggle worth something, and when is it just a habit of suffering?"}
  ],
  "surrender-4": [
    {"t": "check", "ru": "С чем ты сейчас справляешься один, хотя мог бы попросить помощи?", "en": "What are you handling alone right now that you could ask help with?"},
    {"t": "recall", "ru": "Вспомни, когда ты всё-таки попросил помощи. Что было на самом деле?", "en": "Remember when you did ask for help. What actually happened?"},
    {"t": "together", "ru": "Скажите друг другу, в чём вам было бы приятно помочь.", "en": "Tell each other what you'd be glad to help with."}
  ],
  "surrender-5": [
    {"t": "check", "ru": "В чём ты чувствуешь, что «отстаёшь»? Отстаёшь от кого?", "en": "Where do you feel 'behind'? Behind whom?"},
    {"t": "argue", "ru": "Если гонки нет, как понять, что ты движешься слишком медленно?", "en": "If there's no race, how do you know you're moving too slowly?"}
  ],
  "surrender-6": [
    {"t": "recall", "ru": "Вспомни человека, чью холодность ты принимал за глубину.", "en": "Remember someone whose coldness you mistook for depth.", "ruTeen": "Вспомни друга, который пропадал и появлялся, а ты придумывал ему оправдания.", "enTeen": "Remember a friend who kept disappearing while you made excuses for them."},
    {"t": "argue", "ru": "Бывает ли, что человек непостоянен, но всё-таки дорожит тобой?", "en": "Can someone be inconsistent and still truly value you?"},
    {"t": "together", "ru": "Как понять, что человек правда тебя выбирает? Назовите по три признака каждый и сравните.", "en": "How can you tell someone is really choosing you? Each name three signs and compare."}
  ],
  "surrender-7": [
    {"t": "recall", "ru": "Вспомни «нет», которое потом оказалось к лучшему.", "en": "Remember a 'no' that later turned out for the best.", "ruTeen": "Было что-то, куда тебя не взяли, а потом ты рад, что так вышло?", "enTeen": "Was there something you didn't get into and were glad later?"},
    {"t": "argue", "ru": "Не утешение ли это задним числом? Бывает ли «нет» просто потерей?", "en": "Isn't this just hindsight comfort? Can a 'no' be simply a loss?"}
  ],
  "buddha-1": [
    {"t": "check", "ru": "С каким настроем ты проснулся сегодня? Как он раскрасил день?", "en": "What mood did you wake up in today? How did it color the day?"},
    {"t": "recall", "ru": "Вспомни день, когда смена настроя изменила, как ты видел тех же людей.", "en": "Remember a day when a change of mood changed how you saw the same people."},
    {"t": "argue", "ru": "А если вокруг правда тяжело? Можно ли всё объяснить настроем?", "en": "What if things around you really are hard? Can mood explain everything?"}
  ],
  "buddha-2": [
    {"t": "check", "ru": "Какой совет ты знаешь наизусть, но ни разу не применил?", "en": "Which advice do you know by heart but have never actually used?"},
    {"t": "recall", "ru": "Чему ты научился только делая, а не читая?", "en": "What did you learn only by doing, not by reading?"},
    {"t": "argue", "ru": "Разве хороший учитель не может сделать за тебя хотя бы часть пути?", "en": "Can't a good teacher walk at least part of the way for you?"}
  ],
  "buddha-3": [
    {"t": "check", "ru": "Какая обида или злость держит тебя прямо сейчас?", "en": "Which grudge or anger is holding you right now?"},
    {"t": "recall", "ru": "Вспомни желание, которое казалось главным, а потом прошло. Что ты понял?", "en": "Remember a want that felt huge and then faded. What did you learn?"},
    {"t": "together", "ru": "Какая «река» несёт каждого из вас сейчас? Назовите честно.", "en": "Which 'river' is sweeping each of you along right now? Name it honestly."}
  ],
  "buddha-4": [
    {"t": "recall", "ru": "Вспомни самое тяжёлое время. Что помогло понять, что оно закончится?", "en": "Remember your hardest stretch. What helped you see it would end?"},
    {"t": "check", "ru": "За что хорошее сейчас стоит радоваться, пока оно не изменилось?", "en": "What good thing right now is worth enjoying before it changes?"},
    {"t": "argue", "ru": "Если всё проходит, есть ли смысл за что-то держаться и стараться?", "en": "If everything passes, is there any point holding on or trying?"}
  ],
  "buddha-5": [
    {"t": "check", "ru": "Какой хороший момент ты недавно пытался удержать вместо того, чтобы прожить?", "en": "Which good moment did you recently try to hold on to instead of living it?"},
    {"t": "recall", "ru": "Когда ты в последний раз так увлёкся, что ничего не казалось недостающим?", "en": "When were you last so absorbed that nothing felt missing?"},
    {"t": "argue", "ru": "Разве плохо хотеть, чтобы счастливый момент длился дольше?", "en": "Is it bad to want a happy moment to last longer?"}
  ],
  "dostoevsky-1": [
    {"t": "check", "ru": "Чего ты сейчас ждёшь, чтобы «наконец начать»?", "en": "What are you waiting for right now before you 'finally start'?"},
    {"t": "recall", "ru": "Когда ты в последний раз был так присутствующим, что время исчезло?", "en": "When were you last so present that time disappeared?"},
    {"t": "argue", "ru": "Разве ожидание не бывает разумным? Когда стоит подождать?", "en": "Isn't waiting sometimes wise? When is it worth waiting?"}
  ],
  "dostoevsky-2": [
    {"t": "check", "ru": "Что ты сейчас обдумываешь вместо того, чтобы сделать первый шаг?", "en": "What are you mulling over instead of taking the first step?"},
    {"t": "recall", "ru": "Вспомни, когда ты понял что-то важное только после того, как начал.", "en": "Remember understanding something important only after you started."},
    {"t": "argue", "ru": "Когда всё-таки лучше сначала подумать, а потом действовать?", "en": "When is it better to think first and act later after all?"}
  ],
  "dostoevsky-3": [
    {"t": "recall", "ru": "Какая трудность заставила тебя пересмотреть, как ты живёшь?", "en": "Which hardship made you rethink how you were living?"},
    {"t": "argue", "ru": "А разве счастливые моменты не будят так же сильно, как боль?", "en": "Don't happy moments wake you up just as much as pain?"},
    {"t": "together", "ru": "Расскажите друг другу о трудном времени, которое чему-то научило.", "en": "Tell each other about a hard time that taught you something."}
  ],
  "dostoevsky-4": [
    {"t": "check", "ru": "Кому или чему ты сейчас отдаёшь право решать за тебя?", "en": "Who or what are you letting decide for you right now?"},
    {"t": "argue", "ru": "Разве плохо доверять мнению тех, кто разбирается лучше?", "en": "Is it bad to trust people who know more than you?"},
    {"t": "together", "ru": "О чём у вас разные мнения? Объясните, как каждый к нему пришёл.", "en": "Where do your opinions differ? Explain how each of you got there."}
  ],
  "dostoevsky-5": [
    {"t": "check", "ru": "Какое удобное оправдание ты повторяешь себе чаще всего?", "en": "Which comfortable excuse do you tell yourself most often?"},
    {"t": "recall", "ru": "Вспомни, когда честность с собой оказалась неприятной, но полезной.", "en": "Remember when being honest with yourself stung but helped."},
    {"t": "argue", "ru": "Бывает ли маленькая ложь себе полезной — например, чтобы не сдаться?", "en": "Can a small lie to yourself ever help — say, to keep from giving up?"}
  ],
  "laotzu-1": [
    {"t": "recall", "ru": "Вспомни решение, принятое на эмоциях. Как бы ты решил его на следующий день?", "en": "Remember a decision made in the heat of the moment. How would you have decided the next day?"},
    {"t": "check", "ru": "Какую проблему ты сейчас «мешаешь палкой», вместо того чтобы дать ей осесть?", "en": "Which problem are you stirring right now instead of letting it settle?"},
    {"t": "argue", "ru": "Когда ждать нельзя и надо действовать сразу, даже в смятении?", "en": "When can't you wait, and have to act right away, even when stirred up?"}
  ],
  "laotzu-2": [
    {"t": "check", "ru": "С чем ты сейчас воюешь, хотя это не изменить?", "en": "What are you fighting right now that can't be changed?"},
    {"t": "recall", "ru": "Когда отказ давить сработал лучше, чем напор?", "en": "When did easing off work better than pushing hard?"},
    {"t": "argue", "ru": "Как отличить «не воевать с реальностью» от простого «сдаться»?", "en": "How do you tell 'not fighting reality' from simply giving up?"}
  ],
  "laotzu-3": [
    {"t": "check", "ru": "Какое твоё желание на самом деле про то, как ты выглядишь в глазах других?", "en": "Which of your wants is really about how you look to others?"},
    {"t": "recall", "ru": "Вспомни вещь, которую очень хотел. Как долго она радовала?", "en": "Remember something you wanted badly. How long did it keep you happy?"},
    {"t": "together", "ru": "Назовите по одному «крючку», без которого вам обоим было бы легче.", "en": "Each name one 'hook' you'd both be lighter without."}
  ],
  "laotzu-4": [
    {"t": "check", "ru": "Когда сегодня ты был наедине со своими мыслями без экрана и наушников?", "en": "When today were you alone with your thoughts, with no screen or earbuds?"},
    {"t": "recall", "ru": "Какая хорошая мысль пришла к тебе в тишине или от скуки?", "en": "Which good idea came to you in silence or out of boredom?"},
    {"t": "together", "ru": "Попробуйте прогулку вдвоём без телефонов. О чём вы заговорили?", "en": "Try a walk together without phones. What did you end up talking about?"}
  ],
  "oneskill-1": [
    {"t": "check", "ru": "Какое одно умение изменило бы твою жизнь сильнее всего, если бы ты его прокачал?", "en": "Which one skill would change your life most if you built it up?"},
    {"t": "recall", "ru": "Что ты когда-то делал понемногу каждый день, и это дало большой результат?", "en": "What did you once do a little every day that added up to something big?"},
    {"t": "argue", "ru": "А если выбрал не тот рычаг? Когда стоит сменить его?", "en": "What if you picked the wrong lever? When is it worth switching?"},
    {"t": "together", "ru": "Назовите друг другу свой рычаг и проверьте через месяц, как идёт.", "en": "Tell each other your lever and check in a month how it's going."}
  ],
  "oneskill-2": [
    {"t": "check", "ru": "Закончи фразу: «Я человек, который…». Что из этого правда уже сейчас?", "en": "Finish it: 'I'm someone who…'. What part of that is already true?"},
    {"t": "recall", "ru": "Когда ты начал считать себя кем-то — и после этого стало легче это делать?", "en": "When did you start seeing yourself as something — and doing it got easier?"},
    {"t": "argue", "ru": "Не самообман ли называть себя тем, кем ты ещё не стал?", "en": "Isn't it self-deception to call yourself something you aren't yet?"}
  ],
  "lead-1": [
    {"t": "check", "ru": "Где ты на этой неделе сказал «мне всё равно», хотя было не всё равно?", "en": "Where this week did you say 'I don't mind' when you did?"},
    {"t": "recall", "ru": "Вспомни, когда ты назвал своё желание, и это всех даже обрадовало.", "en": "Remember naming what you wanted and everyone actually being glad."},
    {"t": "argue", "ru": "А разве уступать — это не забота о других? Где граница?", "en": "Isn't giving way a form of caring for others? Where's the line?"}
  ],
  "lead-2": [
    {"t": "check", "ru": "Ты чаще подстраиваешься под других или давишь? В чём это проявляется?", "en": "Do you more often bend to others or push them? How does it show?"},
    {"t": "recall", "ru": "Вспомни человека, рядом с которым спокойно, потому что он знает, куда идёт.", "en": "Think of someone who's calming to be around because they know where they're going."},
    {"t": "together", "ru": "Как вы принимаете решения вдвоём? Кто обычно ведёт и устраивает ли это обоих?", "en": "How do you two make decisions? Who usually leads, and does that suit you both?"}
  ],
  "lead-3": [
    {"t": "check", "ru": "Какой вопрос «чем займёмся?» ты можешь заменить планом прямо сегодня?", "en": "Which 'what shall we do?' could you swap for a plan today?"},
    {"t": "recall", "ru": "Когда тебе было приятно, что кто-то просто предложил готовый план?", "en": "When were you glad someone just brought a ready plan?"},
    {"t": "argue", "ru": "А не навязываешь ли ты так свои желания? Когда лучше спросить?", "en": "Aren't you imposing your wishes that way? When is it better to ask?"}
  ],
  "lead-4": [
    {"t": "check", "ru": "Какое чувство ты сейчас носишь в себе, думая, что «и так видно»?", "en": "Which feeling are you carrying now, assuming it's 'obvious anyway'?"},
    {"t": "recall", "ru": "Вспомни, когда прямое «мне обидно» что-то сразу исправило.", "en": "Remember when a plain 'that hurt' fixed something right away."},
    {"t": "argue", "ru": "Бывает ли, что промолчать мудрее, чем сказать?", "en": "Is it ever wiser to stay quiet than to say it?"},
    {"t": "together", "ru": "Скажите друг другу по одной хорошей вещи, которую давно хотели сказать.", "en": "Tell each other one good thing you've been meaning to say."}
  ],
  "lead-5": [
    {"t": "recall", "ru": "Вспомни ссору, которая выросла, потому что вы оба завелись.", "en": "Remember an argument that grew because you both got worked up."},
    {"t": "check", "ru": "Чьё плохое настроение ты чаще всего забираешь себе?", "en": "Whose bad mood do you most often take on as your own?"},
    {"t": "argue", "ru": "А если резкость правда про тебя? Как это понять?", "en": "What if the sharpness really is about you? How do you tell?"}
  ],
  "lead-6": [
    {"t": "check", "ru": "Что у тебя есть своё — то, что останется, даже если кто-то уйдёт?", "en": "What do you have that's yours — that stays even if someone leaves?"},
    {"t": "recall", "ru": "Когда ты слишком подстраивал свою жизнь под одного человека? Что понял?", "en": "When did you bend your life too much around one person? What did you learn?"},
    {"t": "argue", "ru": "Разве в близких отношениях не нормально нуждаться друг в друге?", "en": "Isn't it normal to need each other in a close relationship?"}
  ],
  "lead-7": [
    {"t": "check", "ru": "Какую границу ты давно откладываешь, боясь потерять человека?", "en": "Which boundary have you been putting off for fear of losing someone?"},
    {"t": "recall", "ru": "Вспомни, когда ты ушёл из разговора или ситуации — и стало лучше.", "en": "Remember walking away from a conversation or situation, and it got better."},
    {"t": "argue", "ru": "Когда стоит остаться и разобраться, а не уходить?", "en": "When is it better to stay and work it out rather than walk away?"}
  ],
  "lead-8": [
    {"t": "check", "ru": "Что хорошее ты делаешь в основном ради чужой реакции?", "en": "What good thing do you do mainly for someone's reaction?"},
    {"t": "recall", "ru": "Вспомни поступок, который ты сделал правильно, хотя никто не видел.", "en": "Remember doing the right thing when nobody was watching."},
    {"t": "argue", "ru": "Разве плохо хотеть, чтобы твои старания заметили?", "en": "Is it wrong to want your efforts to be noticed?"}
  ],
  "quiet-1": [
    {"t": "check", "ru": "Какая твоя цель на самом деле пришла из фильмов, ленты или чужих ожиданий?", "en": "Which of your goals really came from films, the feed or others' expectations?"},
    {"t": "recall", "ru": "Вспомни, когда ты добился того, что «положено», а радости не было.", "en": "Remember getting what you were 'supposed' to want, with no joy in it."},
    {"t": "together", "ru": "Какой «успех» вы оба впитали в детстве? Что из этого правда ваше?", "en": "What picture of 'success' did you each absorb as kids? What of it is truly yours?"}
  ],
  "quiet-2": [
    {"t": "check", "ru": "Какое желание уже давно шепчет тебе «а вдруг там лучше»?", "en": "Which desire has long been whispering 'what if it's better there'?"},
    {"t": "recall", "ru": "Что ты попробовал и понял: картинка была красивее реальности?", "en": "What did you try and find the picture prettier than the reality?"},
    {"t": "argue", "ru": "А если попробовать дорого или рискованно? Когда лучше не пробовать?", "en": "What if trying is costly or risky? When is it better not to?"}
  ],
  "quiet-3": [
    {"t": "check", "ru": "Ты больше ждёшь выходных или живёшь своей неделей? Почему?", "en": "Do you mostly wait for the weekend or live your week? Why?"},
    {"t": "recall", "ru": "Какая новая вещь или статус радовали тебя меньше, чем ты ожидал?", "en": "Which new thing or status made you less happy than you expected?"},
    {"t": "argue", "ru": "Разве плохо мечтать об отпуске? Где граница с бегством от жизни?", "en": "Is it bad to look forward to holidays? Where's the line with escaping life?"}
  ],
  "quiet-4": [
    {"t": "check", "ru": "Чем ты доволен в своей жизни сейчас, и к чему большому всё равно хочешь идти?", "en": "What are you content with now, and what big thing do you still want to build?"},
    {"t": "argue", "ru": "Не делает ли довольство ленивым? Когда недовольство полезно?", "en": "Doesn't contentment make you lazy? When is dissatisfaction useful?"},
    {"t": "together", "ru": "Как изменилась ваша мечта за последние годы? Расскажите друг другу.", "en": "How has your dream changed in recent years? Tell each other."}
  ],
  "abundance-1": [
    {"t": "check", "ru": "Где ты сейчас бежишь как газель — из страха, что не хватит?", "en": "Where are you running like a gazelle right now, afraid there won't be enough?"},
    {"t": "recall", "ru": "Вспомни решение, принятое в спешке, о котором потом пожалел.", "en": "Remember a rushed decision you later regretted."},
    {"t": "argue", "ru": "А разве иногда скорость не решает всё? Когда спешить правильно?", "en": "Doesn't speed sometimes decide everything? When is hurrying right?"}
  ],
  "abundance-2": [
    {"t": "check", "ru": "Как ты меришь удачный день: количеством дел или тем, как себя чувствуешь вечером?", "en": "How do you measure a good day: by tasks done or by how you feel in the evening?"},
    {"t": "recall", "ru": "Когда что-то хорошее случилось, пока ты был спокоен, а не гнался?", "en": "When did something good happen while you were calm, not chasing?"},
    {"t": "together", "ru": "Расскажите друг другу о самом спокойном и при этом удачном дне за последнее время.", "en": "Tell each other about a recent day that was both calm and good."}
  ],
  "abundance-3": [
    {"t": "check", "ru": "Что ты сейчас готов схватить, лишь бы не упустить, хотя оно тебе не очень нужно?", "en": "What are you ready to grab just so you don't miss it, though you don't really need it?"},
    {"t": "recall", "ru": "Вспомни, когда ты подождал — и пришло что-то лучше.", "en": "Remember waiting, and something better came."},
    {"t": "argue", "ru": "Как отличить терпеливое ожидание от упущенного шанса?", "en": "How do you tell patient waiting from a missed chance?"}
  ],
  "kabatzinn-1": [
    {"t": "check", "ru": "Что ты сейчас хочешь поменять снаружи, хотя, возможно, дело внутри?", "en": "What do you want to change on the outside right now, though the cause may be inside?"},
    {"t": "recall", "ru": "Вспомни переезд или новое начало. Что из старых проблем приехало вместе с тобой?", "en": "Remember a move or fresh start. Which old problems came along with you?"},
    {"t": "argue", "ru": "Когда сменить место — правда лучшее решение, а не бегство?", "en": "When is changing place truly the right call, not running away?"}
  ],
  "kabatzinn-2": [
    {"t": "check", "ru": "Когда сегодня ты хоть раз остановился, ничего не делая?", "en": "When today did you stop even once, doing nothing?"},
    {"t": "recall", "ru": "Вспомни день, который пролетел на автопилоте. Что ты из него помнишь?", "en": "Remember a day that flew by on autopilot. What do you remember of it?"},
    {"t": "together", "ru": "Договоритесь о сигнале, по которому оба делаете три вдоха. Попробуйте неделю.", "en": "Agree on a signal for both of you to take three breaths. Try it for a week."}
  ],
  "kabatzinn-3": [
    {"t": "check", "ru": "Какую волну ты сейчас пытаешься остановить, а не оседлать?", "en": "Which wave are you trying to stop right now instead of riding it?"},
    {"t": "recall", "ru": "Вспомни перемену, которой ты сопротивлялся, а потом к ней привык.", "en": "Remember a change you resisted, then got used to."},
    {"t": "argue", "ru": "Когда волну всё-таки стоит остановить, а не подстраиваться?", "en": "When is a wave worth stopping rather than adapting to?"}
  ],
  "kabatzinn-4": [
    {"t": "check", "ru": "Какой «банан» ты сейчас держишь так крепко, что не можешь двинуться?", "en": "Which 'banana' are you gripping so tight you can't move?"},
    {"t": "recall", "ru": "Вспомни, как тебе стало легче, когда ты наконец отпустил.", "en": "Remember how much lighter you felt when you finally let go."},
    {"t": "argue", "ru": "Чем «отпустить» отличается от «сдаться»?", "en": "How is letting go different from giving up?"},
    {"t": "together", "ru": "Расскажите друг другу, за что каждый из вас держится дольше, чем стоит.", "en": "Tell each other what you're each holding on to longer than it's worth."}
  ],
  "kabatzinn-5": [
    {"t": "check", "ru": "Какая «погода» сегодня кажется тебе тобой самим?", "en": "Which 'weather' today feels like it's you?"},
    {"t": "recall", "ru": "Вспомни бурю, которую ты пережил и остался собой.", "en": "Remember a storm you went through and stayed yourself."},
    {"t": "argue", "ru": "Не станет ли гора равнодушной ко всему, что с ней происходит?", "en": "Couldn't a mountain become indifferent to everything happening to it?"}
  ],
  "kabatzinn-6": [
    {"t": "check", "ru": "О ком ты думаешь «я его уже знаю» — и, может, ошибаешься?", "en": "Who do you think 'I already know them' about — and might be wrong?"},
    {"t": "recall", "ru": "Вспомни, как привычное вдруг показалось новым. Что тогда изменилось?", "en": "Remember when something familiar suddenly felt new. What changed?"},
    {"t": "together", "ru": "Расскажите друг другу что-то, о чём вы ни разу не говорили.", "en": "Tell each other something you've never talked about."}
  ],
  "kabatzinn-7": [
    {"t": "check", "ru": "Сколько оценок ты вынес за последний час — себе и другим?", "en": "How many verdicts have you passed in the last hour — on yourself and others?"},
    {"t": "recall", "ru": "Вспомни человека, о котором ты сначала подумал плохо, а потом ошибся.", "en": "Remember someone you first judged badly, and were wrong about."},
    {"t": "argue", "ru": "Разве без оценок можно принимать решения?", "en": "Can you even make decisions without judging?"}
  ],
  "kabatzinn-8": [
    {"t": "check", "ru": "Где ты сейчас тянешь цветок за лепестки?", "en": "Where are you pulling a flower by its petals right now?"},
    {"t": "recall", "ru": "Вспомни, что у тебя получилось только потому, что ты не бросил.", "en": "Remember something that worked only because you didn't quit."},
    {"t": "argue", "ru": "Когда терпение — это просто страх что-то менять?", "en": "When is patience really just fear of changing anything?"}
  ],
  "kabatzinn-9": [
    {"t": "check", "ru": "Что ты сейчас даёшь другим, а себе — нет?", "en": "What are you giving others right now but not yourself?"},
    {"t": "recall", "ru": "Вспомни, когда чьё-то полное внимание значило для тебя больше подарка.", "en": "Remember when someone's full attention meant more to you than a gift."},
    {"t": "together", "ru": "Подарите друг другу десять минут полного внимания. Что изменилось?", "en": "Give each other ten minutes of full attention. What changed?"}
  ],
  "kabatzinn-10": [
    {"t": "check", "ru": "От какого хорошего дела стоит отказаться ради главного?", "en": "Which good thing should you drop for the sake of what matters most?"},
    {"t": "recall", "ru": "Вспомни время, когда у тебя было меньше дел — и больше жизни.", "en": "Remember a time with fewer things to do — and more life."},
    {"t": "argue", "ru": "Не упустишь ли ты так возможности, которые бывают раз в жизни?", "en": "Won't you miss once-in-a-lifetime chances this way?"}
  ],
  "kabatzinn-11": [
    {"t": "check", "ru": "Что ты сейчас делаешь только ради того, что будет потом?", "en": "What are you doing right now only for the sake of what comes later?"},
    {"t": "recall", "ru": "Вспомни момент, когда ты ничего не добивался — и было хорошо.", "en": "Remember a moment when you weren't after anything — and it felt good."},
    {"t": "argue", "ru": "Без стремления «куда-то» разве можно чего-то добиться?", "en": "Without striving to get somewhere, can you achieve anything?"}
  ],
  "kabatzinn-12": [
    {"t": "check", "ru": "Какую твою кнопку близкие нажимают чаще всего?", "en": "Which of your buttons do the people close to you press most often?"},
    {"t": "recall", "ru": "Вспомни ссору с близким, из которой ты что-то понял о себе.", "en": "Remember a fight with someone close that taught you something about yourself."},
    {"t": "together", "ru": "Расскажите друг другу, чему каждый научился у другого.", "en": "Tell each other what you've each learned from the other."}
  ],
  "ownership-1": [
    {"t": "check", "ru": "В какой своей проблеме ты сейчас ищешь виноватого снаружи?", "en": "In which of your problems are you looking for someone outside to blame?"},
    {"t": "recall", "ru": "Вспомни, как кто-то честно взял вину на себя. Как ты к нему отнёсся?", "en": "Remember someone honestly taking the blame. How did you see them after?"},
    {"t": "argue", "ru": "Где кончается ответственность и начинается вина за то, что от тебя не зависело?", "en": "Where does ownership end and blaming yourself for what wasn't in your control begin?"}
  ],
  "ownership-2": [
    {"t": "check", "ru": "Где ты называешь людей «плохими», хотя дело может быть в том, как ты ведёшь?", "en": "Where do you call people 'bad' when it may be how you lead?"},
    {"t": "recall", "ru": "Вспомни команду или класс, которые изменились с приходом нового человека.", "en": "Remember a team or class that changed when someone new arrived."},
    {"t": "argue", "ru": "Бывают ли всё-таки люди, которых не вытянет никакой лидер?", "en": "Are there people no leader can lift?"}
  ],
  "ownership-3": [
    {"t": "check", "ru": "Что ты сейчас терпишь, хотя на словах против этого?", "en": "What are you putting up with right now, though you say you're against it?"},
    {"t": "recall", "ru": "Вспомни правило, которое перестало работать после первого исключения.", "en": "Remember a rule that stopped working after the first exception."},
    {"t": "together", "ru": "Назовите одно правило, которое вы оба на деле перестали соблюдать.", "en": "Name one rule you've both quietly stopped following."}
  ],
  "ownership-4": [
    {"t": "check", "ru": "Какое правило ты сейчас выполняешь, не понимая зачем?", "en": "Which rule are you following right now without knowing why?"},
    {"t": "recall", "ru": "Вспомни, как отношение к задаче изменилось, когда ты понял её смысл.", "en": "Remember how you felt about a task change once you understood its point."},
    {"t": "argue", "ru": "Что делать, если разобрался — и всё равно не согласен?", "en": "What if you've understood it — and still disagree?"}
  ],
  "ownership-5": [
    {"t": "check", "ru": "Где ты сейчас защищаешь свой образ, а не результат?", "en": "Where are you protecting your image right now, not the result?"},
    {"t": "recall", "ru": "Вспомни, как ты признал ошибку вслух. Что было потом?", "en": "Remember admitting a mistake out loud. What happened next?"},
    {"t": "argue", "ru": "Без немного раздутого эго разве кто-то рискнёт сделать что-то большое?", "en": "Without a slightly inflated ego, would anyone dare something big?"}
  ],
  "ownership-6": [
    {"t": "check", "ru": "С кем из «своих» ты сейчас соревнуешься, хотя противник снаружи?", "en": "Which of 'your own people' are you competing with, though the real opponent is outside?"},
    {"t": "recall", "ru": "Вспомни, когда помощь другому помогла и тебе.", "en": "Remember when helping someone else helped you too."},
    {"t": "together", "ru": "Подумайте, где каждый из вас мог бы прикрыть другого на этой неделе.", "en": "Think where each of you could cover for the other this week."}
  ],
  "ownership-7": [
    {"t": "check", "ru": "Какой твой план сейчас слишком сложен, чтобы пересказать его за минуту?", "en": "Which of your plans is too complex to explain in a minute?"},
    {"t": "recall", "ru": "Вспомни, как что-то сорвалось, потому что все поняли задачу по-разному.", "en": "Remember something failing because everyone understood the task differently."},
    {"t": "argue", "ru": "Бывают ли задачи, которые нельзя упростить без потерь?", "en": "Are some tasks impossible to simplify without losing something?"}
  ],
  "ownership-8": [
    {"t": "check", "ru": "Что сейчас самое важное в твоём «пожаре» — одно?", "en": "What's the single most important thing in your current 'fire'?"},
    {"t": "recall", "ru": "Вспомни, как паника заставила тебя хвататься за всё сразу.", "en": "Remember panic making you grab at everything at once."},
    {"t": "argue", "ru": "Когда шаг назад — роскошь, на которую нет времени?", "en": "When is stepping back a luxury you don't have time for?"}
  ],
  "ownership-9": [
    {"t": "check", "ru": "Кому ты даёшь инструкции, хотя достаточно объяснить цель?", "en": "Who do you give instructions to when explaining the goal would be enough?"},
    {"t": "recall", "ru": "Вспомни, когда тебе доверили цель, а не список шагов. Как ты справился?", "en": "Remember being trusted with a goal, not a list of steps. How did it go?"},
    {"t": "argue", "ru": "Когда лучше дать чёткую инструкцию, а не свободу?", "en": "When is a clear instruction better than freedom?"}
  ],
  "ownership-10": [
    {"t": "check", "ru": "Кому «наверху» ты пока плохо объяснил, что тебе нужно?", "en": "Who 'above you' haven't you explained your needs to well enough yet?"},
    {"t": "recall", "ru": "Вспомни, как удалось убедить старшего, когда ты зашёл с его стороны.", "en": "Remember winning over someone senior by starting from their side."},
    {"t": "argue", "ru": "Когда проблема правда наверху, и объяснять бесполезно?", "en": "When is the problem really at the top, and explaining won't help?"}
  ],
  "ownership-11": [
    {"t": "check", "ru": "Какое решение ты откладываешь в ожидании полной ясности?", "en": "Which decision are you putting off while waiting for full clarity?"},
    {"t": "recall", "ru": "Вспомни, когда ты решил «на 70%» — и всё получилось.", "en": "Remember deciding at '70% sure' — and it worked out."},
    {"t": "argue", "ru": "Какие решения всё-таки стоит принимать только с полной картиной?", "en": "Which decisions really should wait for the full picture?"}
  ],
  "ownership-12": [
    {"t": "check", "ru": "Какая твоя «свобода» на самом деле держит тебя в плену?", "en": "Which of your 'freedoms' is actually holding you captive?"},
    {"t": "recall", "ru": "Вспомни день, когда ты сделал трудное первым. Каким был остаток дня?", "en": "Remember a day you did the hard thing first. What was the rest of it like?"},
    {"t": "argue", "ru": "Может ли дисциплины быть слишком много?", "en": "Can there be too much discipline?"}
  ],
  "ownership-13": [
    {"t": "check", "ru": "В какую крайность ты сейчас ушёл — с работой, детьми, друзьями?", "en": "Which extreme have you drifted to right now — at work, with kids, with friends?", "ruTeen": "В какую крайность ты сейчас ушёл — с друзьями, в спорте, дома?", "enTeen": "Which extreme have you drifted to right now — with friends, in sport, at home?"},
    {"t": "recall", "ru": "Вспомни, когда тебе было полезно не вести, а следовать.", "en": "Remember when following, not leading, was the right move."},
    {"t": "together", "ru": "Скажите друг другу, какого качества в другом сейчас «слишком много».", "en": "Tell each other which of the other's qualities is 'too much' right now."}
  ],
  "lastman-1": [
    {"t": "check", "ru": "Какое неудобство ты избегаешь, хотя оно, возможно, ведёт к важному?", "en": "Which discomfort are you avoiding that might lead somewhere important?"},
    {"t": "recall", "ru": "Вспомни время, когда было трудно, — но ты чувствовал себя живым.", "en": "Remember a time that was hard — but you felt alive."},
    {"t": "argue", "ru": "Разве плохо просто хотеть спокойной, удобной жизни?", "en": "Is it wrong to simply want a calm, comfortable life?"}
  ],
  "lastman-2": [
    {"t": "check", "ru": "Какая твоя трудность сейчас ничему не служит?", "en": "Which of your current hardships serves nothing?"},
    {"t": "recall", "ru": "Вспомни, что было тяжело, но ты знал зачем. Как это ощущалось?", "en": "Remember something hard you knew the reason for. How did it feel?"},
    {"t": "argue", "ru": "Бывает ли боль, которой не нужен никакой смысл, — её надо просто прекратить?", "en": "Is there pain that needs no meaning — it just needs to stop?"}
  ],
  "lastman-3": [
    {"t": "check", "ru": "За каким удовольствием ты гонишься, хотя оно быстро проходит?", "en": "Which pleasure are you chasing even though it fades fast?"},
    {"t": "recall", "ru": "Вспомни, когда ты был по-настоящему доволен собой. Что было перед этим?", "en": "Remember being truly pleased with yourself. What came before it?"},
    {"t": "together", "ru": "Расскажите друг другу, чему каждый из вас хотел бы «отдать себя».", "en": "Tell each other what you'd each like to give yourself to."}
  ],
  "lastman-4": [
    {"t": "check", "ru": "Из какой своей старой версии ты уже вырос, но всё ещё её держишь?", "en": "Which old version of yourself have you outgrown but still hold on to?"},
    {"t": "recall", "ru": "Вспомни, как ты изменил важное убеждение. Что к этому привело?", "en": "Remember changing an important belief. What led to it?"},
    {"t": "argue", "ru": "Разве постоянство — это не тоже ценность?", "en": "Isn't constancy a value too?"}
  ],
  "lastman-5": [
    {"t": "check", "ru": "Какая часть твоей жизни сейчас ни с чем не связана?", "en": "Which part of your life right now connects to nothing?"},
    {"t": "recall", "ru": "Вспомни период, когда всё в жизни было об одном. Каким ты был тогда?", "en": "Remember a period when everything in your life was about one thing. What were you like?"},
    {"t": "together", "ru": "Попробуйте сказать друг другу в одной фразе, ради чего вы живёте сейчас.", "en": "Try telling each other in one sentence what you're living for right now."}
  ],
  "lastman-6": [
    {"t": "check", "ru": "Какую трудность ты сейчас выбрал сам, а какую тебе назначили?", "en": "Which of your struggles did you choose yourself, and which were assigned to you?"},
    {"t": "recall", "ru": "Вспомни вызов, который ты взял сам. Что он в тебе построил?", "en": "Remember a challenge you took on yourself. What did it build in you?"},
    {"t": "argue", "ru": "Не слишком ли много трудностей и так даёт жизнь, чтобы искать новые?", "en": "Doesn't life give enough struggles already without looking for more?"}
  ],
  "sixmonths-1": [
    {"t": "check", "ru": "Какое убеждение о себе ты ни разу по-настоящему не проверял?", "en": "Which belief about yourself have you never really tested?"},
    {"t": "recall", "ru": "Вспомни, как ты решился попробовать «не своё» — и получилось.", "en": "Remember trying something 'not you' — and it worked."},
    {"t": "argue", "ru": "Не обман ли это — верить в то, что ещё не доказано?", "en": "Isn't it self-deception to believe what isn't proven yet?"}
  ],
  "sixmonths-2": [
    {"t": "check", "ru": "Чего ты сейчас ждёшь — настроения, уверенности, «готовности»?", "en": "What are you waiting for right now — a mood, confidence, 'readiness'?"},
    {"t": "recall", "ru": "Вспомни, как желание пришло уже после того, как ты начал.", "en": "Remember the desire arriving only after you'd started."},
    {"t": "argue", "ru": "Когда всё-таки стоит дождаться чувства, а не действовать?", "en": "When is it worth waiting for the feeling instead of acting?"},
    {"t": "together", "ru": "Назовите друг другу одно дело, которое каждый начнёт сегодня без настроения.", "en": "Name to each other one thing you'll each start today without the mood."}
  ],
  "sixmonths-3": [
    {"t": "check", "ru": "В какой новой роли ты сейчас чувствуешь себя «не настоящим»?", "en": "In which new role do you feel 'not real' right now?"},
    {"t": "recall", "ru": "Вспомни, когда «это не я» однажды превратилось в «это я».", "en": "Remember when 'this isn't me' turned into 'this is me'."},
    {"t": "argue", "ru": "А если неуютно, потому что это правда не твоё?", "en": "What if it feels wrong because it really isn't for you?"}
  ],
  "undergoing-1": [
    {"t": "check", "ru": "В каком состоянии ты сейчас застрял, потому что там удобно?", "en": "Which state are you stuck in right now because it's comfortable?"},
    {"t": "recall", "ru": "Вспомни, как ты ушёл из хорошего, но застывшего периода. Что это дало?", "en": "Remember leaving a good but frozen period. What did it give you?"},
    {"t": "argue", "ru": "Разве плохо хотеть, чтобы хорошее длилось как можно дольше?", "en": "Is it wrong to want the good to last as long as possible?"}
  ],
  "undergoing-2": [
    {"t": "recall", "ru": "Вспомни три вещи, которыми гордишься. Сколько из них далось легко?", "en": "Recall three things you're proud of. How many came easily?"},
    {"t": "check", "ru": "Какой трудный выбор ты сейчас откладываешь ради лёгкого?", "en": "Which hard choice are you postponing for the easy one?"},
    {"t": "argue", "ru": "А не превращает ли это страдание в культ?", "en": "Doesn't this turn suffering into a cult?"},
    {"t": "together", "ru": "Расскажите друг другу о самом трудном, чем каждый гордится.", "en": "Tell each other about the hardest thing you're each proud of."}
  ],
  "aurelius-1": [
    {"t": "recall", "ru": "Вспомни, когда ты ответил тем же — и потом жалел.", "en": "Remember a time you paid someone back in kind — and regretted it."},
    {"t": "argue", "ru": "Когда не ответить — уже не сила, а позволение собой пользоваться?", "en": "When does not hitting back stop being strength and start being a doormat?"},
    {"t": "together", "ru": "Обсудите, как вы обычно отвечаете друг другу, когда обиделись.", "en": "Talk about how you each usually respond when the other has hurt you."}
  ],
  "aurelius-2": [
    {"t": "check", "ru": "На что ты тратишь время так, будто его бесконечно много?", "en": "What are you spending time on as if you had endless amounts of it?"},
    {"t": "recall", "ru": "Вспомни момент, когда понял, что что-то важное уже не повторится.", "en": "Remember a moment you realised something important wouldn't happen again."},
    {"t": "argue", "ru": "Может ли мысль о конечности жизни мешать, а не помогать?", "en": "Can thinking about life being finite get in the way instead of helping?"}
  ],
  "aurelius-3": [
    {"t": "check", "ru": "Какая помеха сейчас может оказаться твоим упражнением?", "en": "Which obstacle in your life right now could be your exercise?"},
    {"t": "recall", "ru": "Вспомни трудность, которая в итоге чему-то тебя научила.", "en": "Remember a difficulty that ended up teaching you something."},
    {"t": "argue", "ru": "Бывают ли препятствия, в которых нечему учиться — их просто надо убрать?", "en": "Are there obstacles with nothing to learn — ones you should just remove?"}
  ],
  "aurelius-4": [
    {"t": "check", "ru": "Какая твоя проблема сейчас кажется больше, чем есть?", "en": "Which of your problems looks bigger right now than it really is?"},
    {"t": "recall", "ru": "Вспомни беду, которая через год оказалась мелочью.", "en": "Remember a disaster that turned out to be minor a year later."},
    {"t": "argue", "ru": "Когда взгляд сверху становится способом не решать проблему?", "en": "When does the view from above become a way to avoid solving the problem?"}
  ],
  "aurelius-5": [
    {"t": "check", "ru": "Чьи мысли о тебе ты сейчас пытаешься угадать?", "en": "Whose thoughts about you are you trying to guess right now?"},
    {"t": "recall", "ru": "Вспомни, когда ты долго гадал — а всё оказалось проще.", "en": "Remember guessing for ages — and it turned out to be simpler."},
    {"t": "together", "ru": "Договоритесь, как прямо спрашивать друг друга, вместо догадок.", "en": "Agree on how you'll ask each other directly instead of guessing."}
  ],
  "aurelius-6": [
    {"t": "recall", "ru": "Вспомни трудность, которую ты думал не выдержать — и выдержал.", "en": "Remember a hardship you thought you couldn't take — and did."},
    {"t": "check", "ru": "Что сейчас тяжелее: сама трудность или страх перед ней?", "en": "What's heavier right now: the hardship itself or your fear of it?"},
    {"t": "argue", "ru": "Когда «потерпеть» — ошибка, и надо срочно что-то менять?", "en": "When is 'just bear it' a mistake, and you need to change something now?"}
  ],
  "aurelius-7": [
    {"t": "recall", "ru": "Вспомни, кто помог тебе, ничего не ожидая взамен.", "en": "Remember someone who helped you expecting nothing back."},
    {"t": "check", "ru": "Где ты помогаешь только тогда, когда это заметят?", "en": "Where do you help only when someone will notice?"},
    {"t": "argue", "ru": "Где граница между помощью и тем, что тобой пользуются?", "en": "Where's the line between helping and being taken advantage of?"}
  ],
  "aurelius-8": [
    {"t": "check", "ru": "Что из твоих тревог сейчас вообще не в твоём списке?", "en": "Which of your worries right now isn't on your list at all?"},
    {"t": "recall", "ru": "Вспомни, как отпустило, когда ты занялся тем, что зависит от тебя.", "en": "Remember the relief when you turned to what was up to you."},
    {"t": "together", "ru": "Разделите одну общую тревогу на «наше» и «не наше».", "en": "Split one shared worry into 'ours' and 'not ours'."}
  ],
  "housel-1": [
    {"t": "check", "ru": "В чём у тебя уже «достаточно», но ты продолжаешь гнаться?", "en": "Where do you already have 'enough' but keep chasing more?"},
    {"t": "argue", "ru": "Когда «мне достаточно» — это мудрость, а когда — страх пробовать?", "en": "When is 'I have enough' wisdom, and when is it fear of trying?"},
    {"t": "together", "ru": "Обсудите, что для вас значит «нам хватает».", "en": "Talk about what 'we have enough' means for you two."}
  ],
  "housel-2": [
    {"t": "check", "ru": "Что ты покупаешь, чтобы это видели другие?", "en": "What do you buy so that others will see it?"},
    {"t": "recall", "ru": "Вспомни, как отложенные деньги однажды тебя выручили.", "en": "Remember a time saved money got you out of a fix."},
    {"t": "argue", "ru": "Когда тратить на видимое — нормально и даже правильно?", "en": "When is spending on things people see fine, even right?"}
  ],
  "housel-3": [
    {"t": "check", "ru": "Где ты сейчас «обязан», потому что нет запаса?", "en": "Where are you 'stuck' right now because you have no reserve?"},
    {"t": "together", "ru": "Обсудите, на какую свободу вы бы копили вместе.", "en": "Talk about what kind of freedom you'd save for together."},
    {"t": "argue", "ru": "Может ли погоня за свободой лишить свободы сегодня?", "en": "Can chasing future freedom cost you freedom today?"}
  ],
  "housel-4": [
    {"t": "check", "ru": "Где у тебя сейчас нет никакого запаса — ни денег, ни времени?", "en": "Where do you have no margin at all right now — no money, no time?"},
    {"t": "recall", "ru": "Вспомни, как запас однажды спас ситуацию — или как его не хватило.", "en": "Remember when a margin saved the day — or when you didn't have one."},
    {"t": "argue", "ru": "Когда запас превращается в оправдание никогда не рисковать?", "en": "When does a safety margin become an excuse to never take a risk?"}
  ],
  "housel-5": [
    {"t": "check", "ru": "Что ты бросаешь как раз тогда, когда оно начинает расти?", "en": "What do you tend to quit just as it starts to grow?"},
    {"t": "recall", "ru": "Вспомни, что у тебя выросло из маленьких, но долгих усилий.", "en": "Remember something that grew from small but long efforts."},
    {"t": "argue", "ru": "Когда пора бросить, а не ждать, что «вот-вот попрёт»?", "en": "When is it time to quit instead of waiting for it to take off?"}
  ],
  "housel-6": [
    {"t": "check", "ru": "Что ты хочешь купить ради того, как это будет выглядеть?", "en": "What do you want to buy for how it will look to others?"},
    {"t": "recall", "ru": "Вспомни человека, которого ты уважаешь. Дело было в его вещах?", "en": "Think of someone you respect. Was it about their things?"},
    {"t": "argue", "ru": "Бывает ли, что вещи правда влияют на то, как к тебе относятся?", "en": "Do things sometimes really change how people treat you?"}
  ],
  "housel-7": [
    {"t": "check", "ru": "Какой свой успех ты целиком приписываешь себе?", "en": "Which of your successes do you credit entirely to yourself?"},
    {"t": "recall", "ru": "Вспомни хорошее решение, которое закончилось плохо.", "en": "Remember a good decision that ended badly."},
    {"t": "together", "ru": "Разберите вместе один чужой успех: где умение, а где удача?", "en": "Pick apart someone's success together: where's the skill, where's the luck?"}
  ],
  "housel-8": [
    {"t": "check", "ru": "Какой твой «идеальный» план постоянно срывается?", "en": "Which of your 'perfect' plans keeps falling apart?"},
    {"t": "recall", "ru": "Вспомни правило, которое ты держишь годами. Почему оно прижилось?", "en": "Remember a rule you've kept for years. Why did it stick?"},
    {"t": "argue", "ru": "Когда «разумно» — это просто оправдание лени?", "en": "When is 'reasonable' just an excuse for being lazy?"}
  ],
  "nvc-1": [
    {"t": "check", "ru": "Кому ты недавно сказал «всегда» или «никогда»?", "en": "Who did you recently say 'always' or 'never' to?"},
    {"t": "recall", "ru": "Вспомни, как тебя назвали ярлыком. Что тебе захотелось сделать?", "en": "Remember being labelled. What did you feel like doing?"},
    {"t": "together", "ru": "Переделайте одну вашу частую претензию из оценки в факт.", "en": "Turn one of your usual complaints from a judgement into a fact."}
  ],
  "nvc-2": [
    {"t": "check", "ru": "Какое «я чувствую, что ты…» ты недавно говорил?", "en": "What 'I feel like you…' have you said recently?"},
    {"t": "recall", "ru": "Вспомни, как разговор смягчился, когда кто-то просто назвал свою боль.", "en": "Remember a talk softening when someone simply named their hurt."},
    {"t": "argue", "ru": "Бывает ли, что назвать чувство — недостаточно, и нужно назвать поступок?", "en": "Is naming the feeling sometimes not enough, and you need to name the act?"}
  ],
  "nvc-3": [
    {"t": "check", "ru": "Какое чувство у тебя повторяется — и какая потребность за ним?", "en": "Which feeling keeps coming back — and what need is behind it?"},
    {"t": "recall", "ru": "Вспомни ссору, которая на деле была о другом.", "en": "Remember an argument that was really about something else."},
    {"t": "together", "ru": "Назовите друг другу по одной потребности, о которой не говорили.", "en": "Each name one need you haven't talked about."}
  ],
  "nvc-4": [
    {"t": "check", "ru": "Какую твою «просьбу» на деле нельзя отклонить?", "en": "Which of your 'requests' can't actually be refused?"},
    {"t": "recall", "ru": "Вспомни, как легко было согласиться, когда можно было отказать.", "en": "Remember how easy it was to say yes when you were free to say no."},
    {"t": "argue", "ru": "Бывают ли ситуации, где нужно именно требовать?", "en": "Are there situations where you really should demand?"}
  ],
  "nvc-5": [
    {"t": "check", "ru": "Кому ты недавно дал совет, когда нужно было выслушать?", "en": "Who did you recently advise when you should have listened?"},
    {"t": "recall", "ru": "Вспомни, когда тебя просто выслушали — и стало легче.", "en": "Remember when someone just listened — and it helped."},
    {"t": "together", "ru": "Договоритесь о фразе, по которой понятно: «мне нужно просто выговориться».", "en": "Agree on a phrase that means 'I just need to vent'."}
  ],
  "nvc-6": [
    {"t": "recall", "ru": "Вспомни свою последнюю вспышку злости. Какое «должен» за ней стояло?", "en": "Remember your last flash of anger. What 'should' was behind it?"},
    {"t": "check", "ru": "На кого ты злишься чаще всего — и чего тебе не хватает рядом с ним?", "en": "Who do you get angry with most — and what are you missing with them?"},
    {"t": "argue", "ru": "Бывает ли злость, которую не нужно разбирать, а нужно просто выразить?", "en": "Is there anger that shouldn't be analysed — just expressed?"}
  ],
  "nvc-7": [
    {"t": "check", "ru": "Какое твоё «я должен» на самом деле никто не требует?", "en": "Which of your 'have to's does nobody actually require?"},
    {"t": "recall", "ru": "Вспомни дело, которое стало легче, когда ты понял, зачем его выбираешь.", "en": "Remember a task that got easier once you knew why you chose it."},
    {"t": "argue", "ru": "Бывают ли вещи, которые правда «надо», без всякого выбора?", "en": "Are there things you truly 'have to' do, with no choice at all?"}
  ],
  "weeks-1": [
    {"t": "check", "ru": "Что ты откладываешь до «свободного периода», которого не будет?", "en": "What are you putting off for a 'free period' that won't come?"},
    {"t": "recall", "ru": "Вспомни год, который пролетел, а ты так и не сделал задуманное.", "en": "Remember a year that flew by without the thing you planned."},
    {"t": "argue", "ru": "Может ли счёт недель сделать жизнь тревожнее, а не яснее?", "en": "Can counting weeks make life more anxious instead of clearer?"}
  ],
  "weeks-2": [
    {"t": "check", "ru": "Что ты сейчас тянешь, хотя честнее было бы отпустить?", "en": "What are you dragging along that it'd be more honest to drop?"},
    {"t": "together", "ru": "Выберите вместе, что вы в этом году сознательно не будете делать.", "en": "Choose together what you deliberately won't do this year."},
    {"t": "argue", "ru": "Как понять, что упускаешь не лишнее, а то, о чём пожалеешь?", "en": "How do you know you're missing the extra, not something you'll regret?"}
  ],
  "weeks-3": [
    {"t": "check", "ru": "Где твоя скорость привела к тому, что тебе дают ещё больше?", "en": "Where has your speed led to being given even more?"},
    {"t": "recall", "ru": "Вспомни, как ты «разгрёб всё» — и что было на следующий день.", "en": "Remember 'clearing everything' — and what happened the next day."},
    {"t": "argue", "ru": "Когда быть быстрым и эффективным — правда стоит того?", "en": "When is being fast and efficient genuinely worth it?"}
  ],
  "weeks-4": [
    {"t": "check", "ru": "Есть ли у тебя занятие, которое ты делаешь без всякой пользы?", "en": "Do you have anything you do with no use at all?"},
    {"t": "recall", "ru": "Вспомни, что ты любил делать просто так, пока не начал «стараться».", "en": "Remember something you loved doing just because, before you started 'trying'."},
    {"t": "together", "ru": "Придумайте занятие, которое вы будете делать вместе просто для радости.", "en": "Come up with something to do together purely for fun."}
  ],
  "weeks-5": [
    {"t": "check", "ru": "С кем у тебя совсем не совпадает свободное время?", "en": "Whose free time never lines up with yours?"},
    {"t": "recall", "ru": "Вспомни общую традицию, которую ты особенно любишь.", "en": "Remember a shared tradition you especially love."},
    {"t": "together", "ru": "Придумайте один общий ритуал, который будете беречь.", "en": "Come up with one shared ritual you'll protect."}
  ],
  "weeks-6": [
    {"t": "check", "ru": "Какая невозможная планка мешает тебе радоваться своей жизни?", "en": "What impossible bar stops you enjoying your own life?"},
    {"t": "recall", "ru": "Вспомни обычного человека, который сильно повлиял на твою жизнь.", "en": "Remember an ordinary person who shaped your life a lot."},
    {"t": "argue", "ru": "Не делает ли эта мысль людей менее амбициозными, чем стоило бы?", "en": "Doesn't this idea make people less ambitious than they should be?"}
  ],
  "faber-1": [
    {"t": "recall", "ru": "Вспомни, когда тебе сказали «да ерунда», а тебе было правда плохо.", "en": "Remember being told 'it's nothing' when you really felt bad."},
    {"t": "check", "ru": "Чьи чувства ты обычно спешишь «исправить»?", "en": "Whose feelings do you usually rush to 'fix'?"},
    {"t": "argue", "ru": "Когда признание чувства только раздувает истерику?", "en": "When does acknowledging a feeling just fuel a tantrum?"}
  ],
  "faber-2": [
    {"t": "check", "ru": "Какую фразу-приказ ты повторяешь дома чаще всего?", "en": "Which order do you repeat most often at home?"},
    {"t": "together", "ru": "Переделайте один частый упрёк в описание и объяснение.", "en": "Turn one common reproach into a description and a reason."},
    {"t": "argue", "ru": "Когда нужно просто прямо сказать «сделай», без объяснений?", "en": "When should you just say 'do it', without explaining?"}
  ],
  "faber-3": [
    {"t": "recall", "ru": "Вспомни наказание, которое ничему тебя не научило.", "en": "Remember a punishment that taught you nothing."},
    {"t": "together", "ru": "Выберите одну повторяющуюся ссору и придумайте решение вместе.", "en": "Pick one recurring fight and come up with a solution together."},
    {"t": "argue", "ru": "Бывают ли проступки, где обсуждение не подходит?", "en": "Are there wrongdoings where talking it through doesn't fit?"}
  ],
  "faber-4": [
    {"t": "check", "ru": "Какой ярлык ты носишь с детства — и подходит ли он сейчас?", "en": "What label have you carried since childhood — does it still fit?"},
    {"t": "recall", "ru": "Вспомни, как кто-то увидел в тебе то, чего не видели другие.", "en": "Remember someone seeing something in you others didn't."},
    {"t": "together", "ru": "Назовите друг другу роль в семье, из которой хочется выйти.", "en": "Name a family role you'd each like to step out of."}
  ],
  "faber-5": [
    {"t": "recall", "ru": "Вспомни похвалу, которую ты помнишь до сих пор. Что в ней было?", "en": "Remember praise you still remember. What was in it?"},
    {"t": "check", "ru": "Кого ты хвалишь одним «молодец», не говоря за что?", "en": "Who do you praise with just 'well done', without saying what for?"},
    {"t": "together", "ru": "Похвалите друг друга за одно конкретное дело этой недели.", "en": "Praise each other for one specific thing from this week."}
  ],
  "faber-6": [
    {"t": "check", "ru": "Где ты ставишь ультиматум, хотя мог бы дать выбор?", "en": "Where do you give an ultimatum when you could offer a choice?"},
    {"t": "recall", "ru": "Вспомни, как тебе дали выбор — и спорить расхотелось.", "en": "Remember being given a choice — and losing the urge to argue."},
    {"t": "argue", "ru": "Когда выбор — это манипуляция, а не уважение?", "en": "When is offering a choice manipulation rather than respect?"}
  ],
  "franco-1": [
    {"t": "check", "ru": "Кого ты давно ждёшь, что он позовёт тебя первым?", "en": "Who have you been waiting to reach out to you first?"},
    {"t": "recall", "ru": "Вспомни дружбу, которая началась с твоего приглашения.", "en": "Remember a friendship that began with your invitation."},
    {"t": "argue", "ru": "Когда инициатива становится навязчивостью?", "en": "When does taking the initiative become being pushy?"}
  ],
  "franco-2": [
    {"t": "recall", "ru": "Вспомни знакомство, после которого ты думал «я ему не понравился» — а вышло иначе.", "en": "Remember thinking 'they didn't like me' after meeting someone — and being wrong."},
    {"t": "check", "ru": "Кому ты не пишешь, потому что решил, что «не зашло»?", "en": "Who aren't you contacting because you decided it 'didn't click'?"},
    {"t": "together", "ru": "Расскажите друг другу, какое было первое впечатление друг о друге.", "en": "Tell each other what your first impression of the other was."}
  ],
  "franco-3": [
    {"t": "check", "ru": "Где ты сейчас заранее ждёшь отказа?", "en": "Where are you expecting rejection in advance right now?"},
    {"t": "recall", "ru": "Вспомни, как твоя настороженность оттолкнула кого-то.", "en": "Remember your guardedness pushing someone away."},
    {"t": "argue", "ru": "Не делает ли такое ожидание человека наивным?", "en": "Doesn't expecting acceptance make a person naive?"}
  ],
  "franco-4": [
    {"t": "check", "ru": "С кем ты общаешься годами, но так и не открылся?", "en": "Who have you known for years but never really opened up to?"},
    {"t": "recall", "ru": "Вспомни момент, после которого вы с кем-то стали по-настоящему близки.", "en": "Remember the moment you and someone became truly close."},
    {"t": "together", "ru": "Расскажите друг другу то, чего раньше не рассказывали.", "en": "Tell each other something you've never shared before."}
  ],
  "franco-5": [
    {"t": "recall", "ru": "Вспомни маленький поступок друга, который ты помнишь до сих пор.", "en": "Remember a small act by a friend you still remember."},
    {"t": "check", "ru": "В какой дружбе ты сейчас больше берёшь, чем даёшь?", "en": "In which friendship are you taking more than giving right now?"},
    {"t": "argue", "ru": "Как понять, что щедрость стала односторонней?", "en": "How do you know when generosity has become one-sided?"}
  ],
  "franco-6": [
    {"t": "check", "ru": "Кому ты давно не говорил, что он для тебя значит?", "en": "Who haven't you told in a long time what they mean to you?"},
    {"t": "recall", "ru": "Вспомни тёплые слова друга, которые ты помнишь до сих пор.", "en": "Remember a friend's kind words you still remember."},
    {"t": "together", "ru": "Скажите друг другу по одной вещи, за которую благодарны.", "en": "Each say one thing you're grateful to the other for."}
  ],
  "franco-7": [
    {"t": "check", "ru": "Где ты бываешь регулярно — и с кем там мог бы подружиться?", "en": "Where do you go regularly — and who there could become a friend?"},
    {"t": "recall", "ru": "Вспомни, где появились твои самые близкие друзья.", "en": "Remember where your closest friends came from."},
    {"t": "together", "ru": "Придумайте встречу, которая будет повторяться каждую неделю.", "en": "Come up with a meet-up that happens every week."}
  ],
  "franco-8": [
    {"t": "recall", "ru": "Вспомни дружбу, которая угасла из-за несказанной обиды.", "en": "Remember a friendship that faded over an unspoken hurt."},
    {"t": "check", "ru": "Какую обиду на друга ты сейчас носишь молча?", "en": "What hurt are you silently carrying about a friend right now?"},
    {"t": "argue", "ru": "Бывают ли обиды, о которых лучше промолчать?", "en": "Are there hurts it's better to keep quiet about?"}
  ],
  "franco-9": [
    {"t": "check", "ru": "Ты чаще тревожишься в дружбе или держишь дистанцию?", "en": "In friendships, do you tend to worry or keep your distance?"},
    {"t": "recall", "ru": "Вспомни, когда ты додумал за друга то, чего не было.", "en": "Remember imagining something about a friend that wasn't true."},
    {"t": "together", "ru": "Расскажите друг другу, что вас тревожит в дружбе.", "en": "Tell each other what makes you anxious in friendships."}
  ],
  "gottman-1": [
    {"t": "check", "ru": "Какой из четырёх разрушителей у тебя самый привычный?", "en": "Which of the four destroyers is your usual one?"},
    {"t": "recall", "ru": "Вспомни ссору, которая испортилась из-за тона, а не из-за темы.", "en": "Remember an argument that went wrong because of tone, not topic."},
    {"t": "together", "ru": "Назовите друг другу свой «любимый» разрушитель — без обид.", "en": "Each name your go-to destroyer — no offence taken."}
  ],
  "gottman-2": [
    {"t": "check", "ru": "Над кем из близких ты стал часто подшучивать?", "en": "Which person close to you have you started teasing a lot?"},
    {"t": "recall", "ru": "Вспомни, что тебя когда-то восхитило в близком человеке.", "en": "Remember what once impressed you about someone close."},
    {"t": "together", "ru": "Назовите друг другу по три качества, которыми восхищаетесь.", "en": "Each name three qualities you admire in the other."}
  ],
  "gottman-3": [
    {"t": "recall", "ru": "Вспомни спор, который испортился с первой фразы.", "en": "Remember an argument ruined by its first sentence."},
    {"t": "check", "ru": "С какой фразы ты обычно начинаешь, когда недоволен?", "en": "What phrase do you usually open with when you're unhappy?"},
    {"t": "together", "ru": "Переделайте вместе одну вашу частую «стартовую» фразу.", "en": "Rewrite together one of your usual opening lines."}
  ],
  "gottman-4": [
    {"t": "check", "ru": "Чьи маленькие заявки ты чаще всего пропускаешь?", "en": "Whose small bids do you miss most often?"},
    {"t": "recall", "ru": "Вспомни, как тебе было, когда на твоё «смотри!» никто не ответил.", "en": "Remember how it felt when nobody answered your 'look!'."},
    {"t": "together", "ru": "Понаблюдайте день: сколько заявок вы делаете друг другу?", "en": "Watch for a day: how many bids do you make to each other?"}
  ],
  "gottman-5": [
    {"t": "check", "ru": "Какое соотношение хорошего и плохого у тебя с близким сейчас?", "en": "What's the ratio of good to bad with someone close right now?"},
    {"t": "recall", "ru": "Вспомни, как запас тёплых моментов помог пережить ссору.", "en": "Remember a store of warm moments helping you get through a fight."},
    {"t": "argue", "ru": "Не превращается ли счёт хорошего в притворство?", "en": "Doesn't counting good moments turn into pretending?"}
  ],
  "gottman-6": [
    {"t": "check", "ru": "Знаешь ли ты, чего твой близкий сейчас больше всего боится?", "en": "Do you know what the person closest to you fears most right now?"},
    {"t": "recall", "ru": "Вспомни, когда ты узнал о близком что-то совсем новое.", "en": "Remember learning something completely new about someone close."},
    {"t": "together", "ru": "Задайте друг другу три вопроса, ответов на которые не знаете.", "en": "Ask each other three questions you don't know the answers to."}
  ],
  "gottman-7": [
    {"t": "check", "ru": "Когда ты последний раз поменял решение из-за мнения близкого?", "en": "When did you last change a decision because of someone close?"},
    {"t": "recall", "ru": "Вспомни, каково было, когда твоё мнение не учли.", "en": "Remember how it felt when your opinion was ignored."},
    {"t": "argue", "ru": "Где граница между гибкостью и тем, чтобы потерять себя?", "en": "Where's the line between being flexible and losing yourself?"}
  ],
  "gottman-8": [
    {"t": "check", "ru": "Какой «вечный» спор у тебя есть с близким?", "en": "What 'eternal' argument do you have with someone close?"},
    {"t": "recall", "ru": "Вспомни спор, который стал легче, когда вы перестали пытаться победить.", "en": "Remember an argument that eased once you stopped trying to win."},
    {"t": "argue", "ru": "Какие разногласия всё-таки нельзя оставлять «вечными»?", "en": "Which disagreements must not be left 'eternal'?"}
  ],
  "gottman-9": [
    {"t": "recall", "ru": "Вспомни, что ты сказал «на взводе» и о чём жалеешь.", "en": "Remember something you said when flooded that you regret."},
    {"t": "check", "ru": "По каким признакам ты понимаешь, что тебя захлестнуло?", "en": "What signs tell you that you're flooded?"},
    {"t": "together", "ru": "Договоритесь о слове, которое будет значить «нужна пауза».", "en": "Agree on a word that means 'I need a break'."}
  ],
  "gottman-10": [
    {"t": "recall", "ru": "Вспомни попытку помириться, которую ты оттолкнул из гордости.", "en": "Remember a repair attempt you rejected out of pride."},
    {"t": "check", "ru": "Как ты обычно пытаешься помириться — и замечают ли это?", "en": "How do you usually try to make up — and do people notice?"},
    {"t": "together", "ru": "Расскажите друг другу, какой жест примирения на вас действует.", "en": "Tell each other which peace-making gesture works on you."}
  ],
  "johnson-1": [
    {"t": "recall", "ru": "Вспомни ссору, которая на деле была про «я тебе важен?».", "en": "Remember a fight that was really about 'do I matter to you?'."},
    {"t": "check", "ru": "Какой вопрос стоит за твоими частыми упрёками близким?", "en": "What question sits behind your frequent complaints to loved ones?"},
    {"t": "together", "ru": "Спросите друг друга: когда ты чувствуешь, что я рядом?", "en": "Ask each other: when do you feel I'm there for you?"}
  ],
  "johnson-2": [
    {"t": "check", "ru": "В каком «танце» ты застрял с кем-то из близких?", "en": "What 'dance' are you stuck in with someone close?"},
    {"t": "recall", "ru": "Вспомни, кто ты обычно в ссоре: тот, кто давит, или тот, кто уходит?", "en": "Remember: in fights, are you usually the pusher or the one who withdraws?"},
    {"t": "together", "ru": "Опишите вместе ваш повторяющийся круг и придумайте ему имя.", "en": "Describe your recurring loop together and give it a name."}
  ],
  "johnson-3": [
    {"t": "recall", "ru": "Вспомни свою злость на близкого. Какой страх был под ней?", "en": "Remember being angry with someone close. What fear was beneath it?"},
    {"t": "check", "ru": "Какое чувство ты прячешь за раздражением?", "en": "What feeling are you hiding behind irritation?"},
    {"t": "argue", "ru": "Бывает ли злость, под которой нет никакого страха?", "en": "Is there anger with no fear underneath at all?"}
  ],
  "johnson-4": [
    {"t": "check", "ru": "В чём тебе сейчас нужна поддержка, о которой ты молчишь?", "en": "What support do you need right now but aren't asking for?"},
    {"t": "recall", "ru": "Вспомни, как чья-то поддержка дала тебе смелость.", "en": "Remember someone's support giving you courage."},
    {"t": "argue", "ru": "Где здоровая опора на другого превращается в зависимость?", "en": "Where does healthy reliance on someone become dependence?"}
  ],
  "johnson-5": [
    {"t": "check", "ru": "Для кого из близких ты сейчас недоступен?", "en": "Who close to you finds you unreachable right now?"},
    {"t": "recall", "ru": "Вспомни, когда кто-то по-настоящему откликнулся на тебя в трудную минуту.", "en": "Remember someone truly responding to you in a hard moment."},
    {"t": "together", "ru": "Спросите друг друга: когда я бываю недоступен для тебя?", "en": "Ask each other: when am I unreachable for you?"}
  ],
  "johnson-6": [
    {"t": "check", "ru": "Чью старую обиду на тебя ты так и не признал по-настоящему?", "en": "Whose old hurt about you have you never truly acknowledged?"},
    {"t": "recall", "ru": "Вспомни извинение, после которого тебе действительно стало легче.", "en": "Remember an apology that truly made you feel better."},
    {"t": "argue", "ru": "Обязан ли человек простить, если перед ним искренне извинились?", "en": "Must you forgive someone who has sincerely apologised?"}
  ],
  "hooks-1": [
    {"t": "check", "ru": "Кого ты любишь на словах больше, чем на деле?", "en": "Who do you love more in words than in deeds?"},
    {"t": "recall", "ru": "Вспомни поступок, в котором ты почувствовал любовь сильнее любых слов.", "en": "Remember an act that showed you love more than any words."},
    {"t": "argue", "ru": "Можно ли любить делом, если чувства уже нет?", "en": "Can you love in deeds when the feeling is gone?"}
  ],
  "hooks-2": [
    {"t": "check", "ru": "Какое обидное поведение ты оправдываешь словами «это же любя»?", "en": "What hurtful behaviour do you excuse with 'it's out of love'?"},
    {"t": "recall", "ru": "Вспомни, когда ты сам обидел близкого и прикрылся своими чувствами.", "en": "Remember hurting someone close and hiding behind your feelings."},
    {"t": "together", "ru": "Обсудите, где для вас граница между заботой и контролем.", "en": "Discuss where you each draw the line between care and control."}
  ],
  "hooks-3": [
    {"t": "check", "ru": "Какую маленькую неправду ты привычно говоришь близким?", "en": "What small untruth do you habitually tell people close to you?"},
    {"t": "recall", "ru": "Вспомни, как честный разговор сблизил тебя с кем-то.", "en": "Remember an honest conversation bringing you closer to someone."},
    {"t": "argue", "ru": "Бывает ли ложь, которая действительно бережёт близость?", "en": "Is there a lie that truly protects closeness?"}
  ],
  "hooks-4": [
    {"t": "check", "ru": "Чего ты ждёшь от других, что мог бы дать себе сам?", "en": "What do you expect from others that you could give yourself?"},
    {"t": "recall", "ru": "Вспомни, как ты относился к себе в трудный момент — как к другу или как к врагу?", "en": "Remember how you treated yourself in a hard moment — like a friend or an enemy?"},
    {"t": "argue", "ru": "Где забота о себе превращается в эгоизм?", "en": "Where does self-care turn into selfishness?"}
  ],
  "hooks-5": [
    {"t": "check", "ru": "На кого одного у тебя сейчас легла вся потребность в близости?", "en": "Who alone carries all your need for closeness right now?"},
    {"t": "recall", "ru": "Вспомни, кто был рядом, когда рухнули важные отношения.", "en": "Remember who was there when an important relationship fell apart."},
    {"t": "together", "ru": "Назовите людей вне вашей пары, которые для вас важны.", "en": "Name people outside the two of you who matter to you."}
  ],
  "hooks-6": [
    {"t": "check", "ru": "От кого ты закрылся, чтобы больше не было больно?", "en": "Who have you closed yourself off from so it won't hurt again?"},
    {"t": "recall", "ru": "Вспомни риск открыться, который того стоил.", "en": "Remember a risk to open up that was worth it."},
    {"t": "argue", "ru": "Когда осторожность в любви — мудрость, а не страх?", "en": "When is caution in love wisdom rather than fear?"}
  ],
  "dunbar-1": [
    {"t": "check", "ru": "Кто сейчас в твоём ближнем круге из пяти?", "en": "Who's in your inner circle of five right now?"},
    {"t": "recall", "ru": "Вспомни, кто был в твоём ближнем круге пять лет назад.", "en": "Remember who was in your inner circle five years ago."},
    {"t": "argue", "ru": "Можно ли дружить по-настоящему с большим числом людей?", "en": "Can you truly be close friends with many more people?"}
  ],
  "dunbar-2": [
    {"t": "recall", "ru": "Вспомни дружбу, которая угасла без всякой ссоры.", "en": "Remember a friendship that faded without any fight."},
    {"t": "check", "ru": "Какая важная дружба сейчас остывает без встреч?", "en": "Which important friendship is cooling for lack of contact?"},
    {"t": "argue", "ru": "Бывает ли дружба, которой не нужны встречи?", "en": "Is there friendship that doesn't need meeting up?"}
  ],
  "dunbar-3": [
    {"t": "check", "ru": "На кого на самом деле уходит твоё время на этой неделе?", "en": "Who really got your time this week?"},
    {"t": "together", "ru": "Посчитайте, сколько времени вы провели вдвоём за месяц.", "en": "Work out how much time you spent together this month."},
    {"t": "argue", "ru": "Можно ли быть близкими, проводя вместе очень мало времени?", "en": "Can you be close while spending very little time together?"}
  ],
  "dunbar-4": [
    {"t": "recall", "ru": "Вспомни, с кем ты сдружился через общий смех или дело.", "en": "Remember someone you bonded with through laughter or a shared activity."},
    {"t": "check", "ru": "Когда ты в последний раз смеялся до слёз в компании?", "en": "When did you last laugh until you cried with friends?"},
    {"t": "together", "ru": "Придумайте, что вы будете делать вместе — петь, готовить, играть.", "en": "Plan something to do together — singing, cooking, playing."}
  ],
  "dunbar-5": [
    {"t": "check", "ru": "Что ты ставишь выше встреч с друзьями — и стоит ли оно того?", "en": "What do you put above seeing friends — and is it worth it?"},
    {"t": "recall", "ru": "Вспомни, как встреча с другом помогла тебе в тяжёлое время.", "en": "Remember a friend helping you through a hard time just by meeting."},
    {"t": "argue", "ru": "Можно ли быть здоровым и счастливым почти без друзей?", "en": "Can you be healthy and happy with almost no friends?"}
  ],
  "dunbar-6": [
    {"t": "check", "ru": "Что общего у тебя с самыми близкими друзьями?", "en": "What do you share with your closest friends?"},
    {"t": "recall", "ru": "Вспомни дружбу с человеком, совсем не похожим на тебя.", "en": "Remember a friendship with someone very unlike you."},
    {"t": "argue", "ru": "Не делает ли дружба только с похожими людей узколобыми?", "en": "Doesn't befriending only similar people make us narrow-minded?"}
  ],
  "dunbar-7": [
    {"t": "recall", "ru": "Вспомни друга, которого ты потерял, когда был влюблён.", "en": "Remember a friend you lost touch with while you were in love."},
    {"t": "check", "ru": "Какую дружбу ты сейчас отодвинул ради чего-то одного?", "en": "Which friendship have you pushed aside for one thing right now?"},
    {"t": "argue", "ru": "Нормально ли, что в начале любви друзья отходят на второй план?", "en": "Is it normal for friends to take a back seat early in love?"}
  ],
  "dunbar-8": [
    {"t": "check", "ru": "Чьё прощение — родных или друзей — ты принимаешь как должное?", "en": "Whose forgiveness — family's or friends' — do you take for granted?"},
    {"t": "recall", "ru": "Вспомни, как семья поддержала тебя после долгой паузы.", "en": "Remember family supporting you after a long silence."},
    {"t": "argue", "ru": "Бывает ли дружба крепче семьи?", "en": "Can a friendship be stronger than family?"}
  ],
  "barker-1": [
    {"t": "recall", "ru": "Вспомни человека, первое впечатление о котором оказалось неверным.", "en": "Remember someone your first impression got completely wrong."},
    {"t": "check", "ru": "О ком ты до сих пор судишь по первой встрече?", "en": "Who are you still judging by your first meeting?"},
    {"t": "argue", "ru": "Бывает ли, что первое впечатление — самое верное?", "en": "Is the first impression sometimes the most accurate one?"}
  ],
  "barker-2": [
    {"t": "recall", "ru": "Вспомни, кто был рядом, когда это было ему неудобно.", "en": "Remember who was there for you when it was inconvenient for them."},
    {"t": "check", "ru": "Для кого ты в последний раз сделал что-то по-настоящему неудобное?", "en": "When did you last do something truly inconvenient for a friend?"},
    {"t": "argue", "ru": "Не превращается ли такая проверка в подсчёт, кто кому должен?", "en": "Doesn't this test turn into counting who owes whom?"}
  ],
  "barker-3": [
    {"t": "recall", "ru": "Вспомни время, когда тебе было одиноко. Как ты тогда видел людей?", "en": "Remember a lonely time. How did you see people then?"},
    {"t": "check", "ru": "Кого ты сейчас подозреваешь в холодности — может, зря?", "en": "Who do you suspect of being cold right now — maybe wrongly?"},
    {"t": "together", "ru": "Расскажите друг другу, когда вам бывает одиноко.", "en": "Tell each other when you feel lonely."}
  ],
  "barker-4": [
    {"t": "check", "ru": "Чьи поступки ты обычно толкуешь не в пользу человека?", "en": "Whose actions do you usually read in the worst light?"},
    {"t": "recall", "ru": "Вспомни, как чья-то вера в тебя помогла стать лучше.", "en": "Remember someone's belief in you helping you become better."},
    {"t": "argue", "ru": "Где граница между щедрым взглядом и самообманом?", "en": "Where's the line between a generous view and self-deception?"}
  ],
  "barker-5": [
    {"t": "check", "ru": "Когда вы с близким в последний раз пробовали что-то новое вместе?", "en": "When did you and someone close last try something new together?"},
    {"t": "recall", "ru": "Вспомни приключение, после которого вы стали ближе.", "en": "Remember an adventure that brought you closer."},
    {"t": "together", "ru": "Составьте список из трёх новых дел, которые попробуете вместе.", "en": "Make a list of three new things you'll try together."}
  ],
  "barker-6": [
    {"t": "check", "ru": "В последнем разговоре ты больше слушал или ждал своей очереди?", "en": "In your last conversation, were you listening or waiting your turn?"},
    {"t": "recall", "ru": "Вспомни человека, рядом с которым ты чувствуешь, что тебя слышат.", "en": "Remember someone who makes you feel truly heard."},
    {"t": "together", "ru": "Поговорите 10 минут, где один только спрашивает, а другой рассказывает.", "en": "Talk for 10 minutes where one only asks and the other only tells."}
  ],
  "barker-7": [
    {"t": "check", "ru": "К какой группе ты по-настоящему принадлежишь сейчас?", "en": "What group do you truly belong to right now?"},
    {"t": "recall", "ru": "Вспомни, когда ты чувствовал себя частью чего-то большего.", "en": "Remember feeling part of something bigger."},
    {"t": "argue", "ru": "Может ли «племя» мешать человеку думать своей головой?", "en": "Can a 'tribe' stop a person from thinking for themselves?"}
  ],
  "evenings-1": [
    {"t": "check", "ru": "Что из сегодняшнего дня стоит запомнить как урок?", "en": "What from today is worth keeping as a lesson?"},
    {"t": "recall", "ru": "Вспомни ошибку, которую ты повторил, потому что не остановился подумать.", "en": "Remember a mistake you repeated because you never stopped to reflect."},
    {"t": "argue", "ru": "Когда разбор дня превращается в бессонное самокопание?", "en": "When does reviewing your day turn into sleepless self-scrutiny?"}
  ],
  "evenings-2": [
    {"t": "check", "ru": "Куда уходят твои вечера на этой неделе?", "en": "Where did your evenings go this week?"},
    {"t": "recall", "ru": "Вспомни навык, который вырос из маленьких регулярных усилий.", "en": "Remember a skill that grew from small, regular effort."},
    {"t": "argue", "ru": "Не нужен ли вечер просто для отдыха, без всякой пользы?", "en": "Isn't the evening for plain rest, with no purpose at all?"}
  ],
  "evenings-3": [
    {"t": "check", "ru": "Чьи мысли ты чаще всего «слушаешь» по вечерам?", "en": "Whose thoughts do you 'listen to' most in the evenings?"},
    {"t": "recall", "ru": "Вспомни книгу, после которой ты стал смотреть на что-то иначе.", "en": "Remember a book that changed how you see something."},
    {"t": "together", "ru": "Посоветуйте друг другу по одной книге, которая на вас повлияла.", "en": "Recommend each other one book that shaped you."}
  ],
  "evenings-4": [
    {"t": "check", "ru": "Есть ли рядом люди, с которыми вы помогаете друг другу расти?", "en": "Do you have people around you who help each other grow?"},
    {"t": "recall", "ru": "Вспомни компанию, рядом с которой ты становился лучше.", "en": "Remember a group that made you better."},
    {"t": "together", "ru": "Придумайте, кого бы вы позвали в свой «круг роста».", "en": "Think about who you'd invite to your own 'growth circle'."}
  ],
  "regret-1": [
    {"t": "check", "ru": "Какое решение ты откладываешь в надежде найти вариант без сожалений?", "en": "Which decision are you putting off, hoping for an option with no regrets?"},
    {"t": "recall", "ru": "Вспомни, о чём ты жалеешь сильнее: о сделанном или несделанном?", "en": "Remember: do you regret more what you did or what you didn't do?"},
    {"t": "argue", "ru": "Бывает ли, что «не сделать» — как раз лучший выбор?", "en": "Is not doing something sometimes the best choice after all?"}
  ],
  "regret-2": [
    {"t": "check", "ru": "Какую непрожитую жизнь ты сейчас романтизируешь?", "en": "Which unlived life are you romanticising right now?"},
    {"t": "recall", "ru": "Вспомни, как то, о чём ты мечтал, оказалось обычным, когда случилось.", "en": "Remember something you dreamed of turning out ordinary once it happened."},
    {"t": "together", "ru": "Расскажите друг другу о «другой жизни», которую иногда представляете.", "en": "Tell each other about the 'other life' you sometimes imagine."}
  ],
  "jung-1": [
    {"t": "check", "ru": "Какое чувство ты в себе стараешься не замечать?", "en": "Which feeling in yourself do you try not to notice?"},
    {"t": "recall", "ru": "Вспомни вспышку из-за мелочи. Что на самом деле было под ней?", "en": "Remember an outburst over something small. What was really underneath?"},
    {"t": "argue", "ru": "Не лучше ли иногда просто не копаться в себе?", "en": "Isn't it sometimes better not to dig into yourself at all?"}
  ],
  "jung-2": [
    {"t": "check", "ru": "Какую свою сторону ты стараешься «отрезать»?", "en": "Which side of yourself are you trying to 'cut off'?"},
    {"t": "recall", "ru": "Вспомни, когда твоя «неправильная» черта вдруг оказалась полезной.", "en": "Remember when a 'wrong' trait of yours suddenly proved useful."},
    {"t": "together", "ru": "Назовите друг другу по одной противоположности, которая в вас уживается.", "en": "Each name one pair of opposites that lives in you."}
  ],
  "jung-3": [
    {"t": "check", "ru": "В какой маске ты ходишь чаще всего — и где?", "en": "Which mask do you wear most often — and where?"},
    {"t": "recall", "ru": "Вспомни, когда ты снял маску и тебя приняли.", "en": "Remember taking off a mask and being accepted."},
    {"t": "argue", "ru": "Может ли маска со временем стать твоим настоящим «я»?", "en": "Can a mask become your real self over time?"}
  ],
  "dispenza-1": [
    {"t": "check", "ru": "Какое твоё желание на самом деле пришло из ленты или от окружающих?", "en": "Which of your wants actually came from a feed or the people around you?"},
    {"t": "recall", "ru": "Вспомни, как ты понял, что живёшь по чужому сценарию.", "en": "Remember realising you were living by someone else's script."},
    {"t": "argue", "ru": "Можно ли вообще знать себя, не оглядываясь на других?", "en": "Can you ever know yourself without looking at others?"}
  ],
  "wiselife-1": [
    {"t": "check", "ru": "Что ты делаешь по инерции, хотя давно не спрашивал себя зачем?", "en": "What are you doing out of inertia without asking why for ages?"},
    {"t": "recall", "ru": "Вспомни, когда вопрос «зачем?» заставил тебя что-то бросить или изменить.", "en": "Remember when asking 'why?' made you drop or change something."},
    {"t": "argue", "ru": "Не мешает ли постоянное «зачем?» просто жить?", "en": "Doesn't constantly asking 'why?' get in the way of simply living?"}
  ],
  "wiselife-2": [
    {"t": "check", "ru": "Кем ты становишься, если судить по тому, что ты делаешь каждый день?", "en": "Judging by what you do every day, who are you becoming?"},
    {"t": "recall", "ru": "Вспомни качество, которое выросло в тебе из повторяющихся поступков.", "en": "Remember a quality that grew in you from repeated actions."},
    {"t": "argue", "ru": "Можно ли поступать смело и при этом оставаться трусом внутри?", "en": "Can you act bravely and still be a coward inside?"}
  ],
  "wiselife-3": [
    {"t": "check", "ru": "Что ты пытаешься понять заранее, вместо того чтобы попробовать?", "en": "What are you trying to figure out in advance instead of trying it?"},
    {"t": "recall", "ru": "Вспомни решение, смысл которого ты понял только спустя время.", "en": "Remember a decision whose meaning you only understood later."},
    {"t": "argue", "ru": "Когда всё же стоит сначала всё обдумать, а потом действовать?", "en": "When is it better to think everything through before acting?"}
  ],
  "wiselife-4": [
    {"t": "check", "ru": "Чего жизнь ждёт от тебя прямо сейчас?", "en": "What is life expecting of you right now?"},
    {"t": "recall", "ru": "Вспомни, когда смысл появился, потому что ты кому-то был нужен.", "en": "Remember finding meaning because someone needed you."},
    {"t": "together", "ru": "Обсудите, какое дело или человек сейчас придаёт смысл вашей жизни.", "en": "Talk about which task or person gives your lives meaning right now."}
  ],
  "wiselife-5": [
    {"t": "check", "ru": "Какой «камень» ты катишь с раздражением, хотя мог бы выбрать его своим?", "en": "Which 'boulder' do you push resentfully that you could choose as your own?"},
    {"t": "recall", "ru": "Вспомни, как рутинное дело вдруг стало приятным, когда ты изменил отношение.", "en": "Remember a routine task becoming enjoyable once your attitude changed."},
    {"t": "argue", "ru": "Не оправдывает ли эта мысль то, что стоило бы изменить?", "en": "Doesn't this idea excuse things that should really be changed?"}
  ]
};
