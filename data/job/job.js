/**
 * Level "Jobsuche" (after B2): one entry per topic. The end of the file turns it into theory chapters (TH.job).
 * Tasks are read by js/core/tasks.js, interview questions by js/views/interview.js.
 *
 * Topic: {id, n German name, tr translation, sub short description, p introduction,
 *   f phrases [German, Ukrainian, English], a sample answer (sentences in the same format), tip, warn,
 *   r rule shown with every task,
 *   i interview questions [German, Ukrainian, English, plan of the answer, sample answer German, Ukrainian, English],
 *   q tasks [German, Ukrainian, English, 'right|wrong|wrong|wrong', reason]}.
 * Texts are [Ukrainian, English, German]. All people and companies are invented: no personal data here.
 */
window.JOB = [
  {
    id: 'jself',
    n: 'Sich vorstellen',
    tr: ['Розповідь про себе', 'Introducing yourself'],
    sub: [
      'Хто ти, твій шлях, чого шукаєш',
      'Who you are, your path, what you are looking for',
      'Wer du bist, dein Weg, was du suchst',
    ],
    p: [
      'Майже кожна співбесіда починається з «Erzählen Sie etwas über sich». Вистачить кількох хвилин і трьох частин: **ким працюєш зараз**, **що було раніше**, **чого шукаєш**. Родину й хобі можна не згадувати.',
      'Almost every interview starts with “Erzählen Sie etwas über sich”. A few minutes and three parts are enough: **what you do now**, **what came before**, **what you are looking for**. Family and hobbies can stay out.',
      'Fast jedes Gespräch beginnt mit „Erzählen Sie etwas über sich“. Wenige Minuten und drei Teile reichen: **was du jetzt machst**, **was vorher war**, **was du suchst**. Familie und Hobbys können wegbleiben.',
    ],
    f: [
      [
        'Ich arbeite seit drei Jahren im Verkauf.',
        'Я працюю в продажах уже три роки.',
        'I have been working in sales for three years.',
      ],
      [
        'Zurzeit bin ich im Kundendienst tätig.',
        'Зараз я працюю в обслуговуванні клієнтів.',
        'At the moment I work in customer service.',
      ],
      [
        'Ursprünglich habe ich Buchhaltung gelernt.',
        'За першим фахом я бухгалтер.',
        'I originally trained in accounting.',
      ],
      [
        'Danach habe ich in die Logistik gewechselt.',
        'Потім я перейшов / перейшла в логістику.',
        'After that I moved into logistics.',
      ],
      [
        'Vor zwei Jahren bin ich nach Deutschland gekommen.',
        'Два роки тому я приїхав / приїхала до Німеччини.',
        'I came to Germany two years ago.',
      ],
      [
        'Seitdem habe ich Deutsch bis zum Niveau B2 gelernt.',
        'Відтоді я вивчив / вивчила німецьку до рівня B2.',
        'Since then I have learned German up to level B2.',
      ],
      [
        'Jetzt suche ich eine Stelle, in der ich mehr Verantwortung übernehmen kann.',
        'Тепер я шукаю роботу, де зможу брати на себе більше відповідальності.',
        'Now I am looking for a job in which I can take on more responsibility.',
      ],
    ],
    a: [
      [
        'Gern. Ich bin gelernte Köchin und arbeite seit fünf Jahren in der Gastronomie.',
        'Залюбки. Я кухарка за фахом і пʼять років працюю в ресторанній сфері.',
        'Of course. I am a trained cook and have worked in catering for five years.',
      ],
      [
        'Zurzeit leite ich die Küche in einem kleinen Restaurant.',
        'Зараз я керую кухнею в невеликому ресторані.',
        'At the moment I run the kitchen of a small restaurant.',
      ],
      [
        'Davor habe ich zwei Jahre in einem Hotel gearbeitet.',
        'До цього я два роки працювала в готелі.',
        'Before that I worked in a hotel for two years.',
      ],
      [
        'Jetzt suche ich eine Stelle, in der ich ein größeres Team führen kann.',
        'Тепер я шукаю роботу, де зможу керувати більшою командою.',
        'Now I am looking for a job in which I can lead a bigger team.',
      ],
    ],
    tip: [
      '**seit** + Präsens: дія триває досі (Ich **arbeite** seit 2023 hier). **vor** + Perfekt: дія вже минула (Vor zwei Jahren **bin** ich gekommen).',
      '**seit** + present tense: it is still going on (Ich **arbeite** seit 2023 hier). **vor** + Perfekt: it is over (Vor zwei Jahren **bin** ich gekommen).',
      '**seit** + Präsens: Es dauert noch an (Ich **arbeite** seit 2023 hier). **vor** + Perfekt: Es ist vorbei (Vor zwei Jahren **bin** ich gekommen).',
    ],
    warn: [
      'Не переказуй увесь Lebenslauf рядок за рядком. Вибери те, що потрібно саме на цій посаді.',
      'Do not read out your whole CV line by line. Choose what matters for this very job.',
      'Lies nicht den ganzen Lebenslauf vor. Wähle aus, was für genau diese Stelle zählt.',
    ],
    r: [
      'Розповідь про себе: зараз, раніше, далі. **seit** з Präsens, **vor** з Perfekt.',
      'Introducing yourself: now, before, next. **seit** with the present tense, **vor** with the Perfekt.',
      'Selbstvorstellung: jetzt, früher, als Nächstes. **seit** mit Präsens, **vor** mit Perfekt.',
    ],
    i: [
      [
        'Erzählen Sie uns bitte etwas über sich.',
        'Розкажіть нам, будь ласка, трохи про себе.',
        'Please tell us a little about yourself.',
        [
          'Ким ти працюєш зараз. Що було раніше. Чого ти шукаєш.',
          'What you do now. What came before. What you are looking for.',
          'Was du jetzt machst. Was vorher war. Was du suchst.',
        ],
        'Ich arbeite seit vier Jahren als Elektriker, zurzeit bei einem Betrieb mit zwanzig Mitarbeitenden. Davor habe ich meine Ausbildung abgeschlossen. Jetzt möchte ich mich auf Solaranlagen spezialisieren.',
        'Я чотири роки працюю електриком, зараз на підприємстві з двадцятьма працівниками. До цього я закінчив навчання. Тепер хочу спеціалізуватися на сонячних установках.',
        'I have worked as an electrician for four years, currently at a company with twenty employees. Before that I completed my training. Now I want to specialise in solar systems.',
      ],
      [
        'Wie sind Sie zu Ihrem Beruf gekommen?',
        'Як Ви прийшли у свою професію?',
        'How did you get into your profession?',
        [
          'З чого все почалося. Що тобі сподобалось. Чому ти й досі тут.',
          'How it began. What you liked. Why you stayed.',
          'Wie es anfing. Was dir gefallen hat. Warum du dabeigeblieben bist.',
        ],
        'In der Schule habe ich ein Praktikum in einer Werkstatt gemacht. Mir hat gefallen, dass man am Abend sieht, was man geschafft hat. Deshalb habe ich danach dort meine Ausbildung begonnen.',
        'У школі я був / була на практиці в майстерні. Мені сподобалось, що ввечері видно результат роботи. Тому потім я почав / почала там навчання.',
        'At school I did an internship in a workshop. I liked that in the evening you can see what you have achieved. So I started my training there afterwards.',
      ],
    ],
    q: [
      [
        'Ich arbeite ___ drei Jahren als Köchin.',
        'Я вже три роки працюю кухаркою.',
        'I have been working as a cook for three years.',
        'seit|vor|für|ab',
        [
          'Робота триває досі: **seit** + Dativ і Präsens. **vor** потрібне для завершеної події.',
          'The work is still going on: **seit** + dative with the present tense. **vor** is for a finished event.',
          'Die Arbeit dauert noch an: **seit** + Dativ mit Präsens. **vor** steht bei einem abgeschlossenen Ereignis.',
        ],
      ],
      [
        '___ zwei Jahren bin ich nach Deutschland gekommen.',
        'Два роки тому я приїхав / приїхала до Німеччини.',
        'I came to Germany two years ago.',
        'Vor|Seit|Für|Ab',
        [
          'Приїзд уже відбувся, дієслово в Perfekt: **vor** + Dativ означає «тому».',
          'The arrival is over and the verb is in the Perfekt: **vor** + dative means “ago”.',
          'Die Ankunft ist abgeschlossen, das Verb steht im Perfekt: **vor** + Dativ.',
        ],
      ],
      [
        'Zurzeit bin ich im Kundendienst ___.',
        'Зараз я працюю в обслуговуванні клієнтів.',
        'At the moment I work in customer service.',
        'tätig|Tätigkeit|getan|tätlich',
        [
          '**tätig sein** означає «працювати», звучить діловіше за arbeiten. Tätigkeit це іменник, а tätlich значить «із застосуванням сили».',
          '**tätig sein** means “to work” and sounds more formal than arbeiten. Tätigkeit is the noun, and tätlich means “physically violent”.',
          '**tätig sein** bedeutet „arbeiten“ und klingt förmlicher. Tätigkeit ist das Nomen, tätlich heißt „mit körperlicher Gewalt“.',
        ],
      ],
      [
        'Ich habe eine Ausbildung ___ Elektriker gemacht.',
        'Я здобув фах електрика.',
        'I trained as an electrician.',
        'zum|am|bei|um',
        [
          'eine Ausbildung **zu** + Dativ: zum Elektriker, zur Köchin.',
          'eine Ausbildung **zu** + dative: zum Elektriker, zur Köchin.',
          'eine Ausbildung **zu** + Dativ: zum Elektriker, zur Köchin.',
        ],
      ],
      [
        '„Erzählen Sie etwas über sich.“ Womit beginnst du am besten?',
        '«Розкажіть трохи про себе». З чого найкраще почати?',
        '“Tell us about yourself.” What is the best way to start?',
        'Gern. Ich arbeite seit fünf Jahren im Verkauf und leite zurzeit eine kleine Filiale.|Ich bin verheiratet, habe zwei Kinder und koche am Wochenende gern für Freunde.|Das steht doch alles schon in meinem Lebenslauf.|Da gibt es viel. Was wollen Sie denn genau wissen?',
        [
          'Почни з роботи: хто ти за фахом і що робиш зараз. Приватне можна не розповідати, а відсилання до Lebenslauf звучить неввічливо.',
          'Start with work: your trade and what you do now. Private matters are optional, and pointing to the CV sounds rude.',
          'Beginne mit der Arbeit: dein Beruf und was du jetzt machst. Privates ist freiwillig, der Verweis auf den Lebenslauf klingt unhöflich.',
        ],
      ],
      [
        'Danach habe ich ___ die Logistik gewechselt.',
        'Потім я перейшов / перейшла в логістику.',
        'After that I moved into logistics.',
        'in|bei|zu|von',
        [
          'wechseln **in** + Akkusativ, коли йдеться про галузь чи відділ: in die Logistik.',
          'wechseln **in** + accusative for a field or department: in die Logistik.',
          'wechseln **in** + Akkusativ bei Branche oder Abteilung: in die Logistik.',
        ],
      ],
      [
        'Ich suche eine Stelle, ___ ich mehr Verantwortung übernehmen kann.',
        'Я шукаю роботу, де зможу брати більше відповідальності.',
        'I am looking for a job in which I can take on more responsibility.',
        'in der|die|in die|deren',
        [
          'Де? На посаді: **in** + Dativ. die Stelle → in **der**. Дієслово в кінці.',
          'Where? In the job: **in** + dative. die Stelle → in **der**. The verb goes to the end.',
          'Wo? In der Stelle: **in** + Dativ. die Stelle → in **der**. Das Verb steht am Ende.',
        ],
      ],
      [
        'Wie lang ist eine gute Selbstvorstellung meistens?',
        'Скільки зазвичай триває хороша розповідь про себе?',
        'How long is a good introduction usually?',
        'wenige Minuten|wenige Sekunden|eine halbe Stunde|eine ganze Stunde',
        [
          'Вистачить кількох хвилин. Далі ставлять запитання, і подробиці розкажеш тоді.',
          'A few minutes are enough. Questions follow, and you can give the details then.',
          'Wenige Minuten reichen. Danach kommen Fragen, und du kannst Einzelheiten erzählen.',
        ],
      ],
    ],
  },
  {
    id: 'jexp',
    n: 'Berufserfahrung',
    tr: ['Досвід', 'Work experience'],
    sub: ['Завдання, результати, приклади', 'Tasks, results, examples', 'Aufgaben, Ergebnisse, Beispiele'],
    p: [
      'Перелік обовʼязків швидко забувають, а приклад запамʼятовують. Розповідай за схемою: **яка була ситуація**, **що ти зробив / зробила**, **що з того вийшло**. Найкраще, коли результат можна порахувати.',
      'A list of duties is soon forgotten, an example is remembered. Follow this pattern: **what the situation was**, **what you did**, **what came of it**. A result you can count is best.',
      'Eine Liste von Aufgaben vergisst man schnell, ein Beispiel bleibt. Erzähl so: **wie die Situation war**, **was du getan hast**, **was dabei herauskam**. Am besten ist ein Ergebnis in Zahlen.',
    ],
    f: [
      [
        'Ich war für den Einkauf zuständig.',
        'Я відповідав / відповідала за закупівлі.',
        'I was responsible for purchasing.',
      ],
      [
        'Zu meinen Aufgaben gehörte die Beratung der Kunden.',
        'До моїх обовʼязків належало консультувати клієнтів.',
        'My tasks included advising customers.',
      ],
      [
        'Ich habe ein Team von sechs Personen geleitet.',
        'Я керував / керувала командою з шести людей.',
        'I led a team of six people.',
      ],
      [
        'Ich habe viel Erfahrung im Umgang mit Kunden.',
        'Я маю великий досвід роботи з клієнтами.',
        'I have a lot of experience in dealing with customers.',
      ],
      [
        'Ein Beispiel: Im letzten Winter fielen drei Kollegen gleichzeitig aus.',
        'Приклад: минулої зими одночасно захворіли троє колег.',
        'An example: last winter three colleagues were off at the same time.',
      ],
      [
        'Ich konnte die Wartezeit um zehn Minuten verkürzen.',
        'Мені вдалося скоротити час очікування на десять хвилин.',
        'I managed to cut the waiting time by ten minutes.',
      ],
      [
        'Dabei habe ich gelernt, ruhig zu bleiben.',
        'При цьому я навчився / навчилася зберігати спокій.',
        'It taught me to stay calm.',
      ],
    ],
    a: [
      [
        'In meiner letzten Stelle war ich für das Lager zuständig.',
        'На останній роботі я відповідав / відповідала за склад.',
        'In my last job I was responsible for the warehouse.',
      ],
      [
        'Am Anfang haben wir oft lange nach Waren gesucht.',
        'Спочатку ми часто довго шукали товари.',
        'At first we often spent a long time looking for goods.',
      ],
      [
        'Deshalb habe ich die Regale neu geordnet und beschriftet.',
        'Тому я по-новому впорядкував / впорядкувала й підписав / підписала полиці.',
        'So I rearranged and labelled the shelves.',
      ],
      [
        'Danach konnten wir Bestellungen am selben Tag verschicken.',
        'Після цього ми змогли надсилати замовлення того самого дня.',
        'After that we were able to ship orders on the same day.',
      ],
    ],
    tip: [
      '**um** показує різницю, **auf** показує результат: **um** zehn Minuten verkürzt (на 10 менше), **auf** zehn Minuten verkürzt (стало 10).',
      '**um** gives the difference, **auf** gives the result: **um** zehn Minuten verkürzt (10 less), **auf** zehn Minuten verkürzt (now 10).',
      '**um** nennt den Unterschied, **auf** das Ergebnis: **um** zehn Minuten verkürzt (10 weniger), **auf** zehn Minuten verkürzt (jetzt 10).',
    ],
    warn: [
      '«Wir haben alles gemacht» не показує твого внеску. Скажи, що зробив / зробила саме ти: Ich habe …',
      '“Wir haben alles gemacht” hides your part. Say what you did yourself: Ich habe …',
      '„Wir haben alles gemacht“ zeigt deinen Anteil nicht. Sag, was du selbst getan hast: Ich habe …',
    ],
    r: [
      'Досвід: ситуація, твоя дія, результат. **zuständig für**, **Erfahrung in / mit**, **ein Team von**.',
      'Experience: situation, your action, result. **zuständig für**, **Erfahrung in / mit**, **ein Team von**.',
      'Erfahrung: Situation, dein Handeln, Ergebnis. **zuständig für**, **Erfahrung in / mit**, **ein Team von**.',
    ],
    i: [
      [
        'Was waren Ihre Aufgaben in Ihrer letzten Stelle?',
        'Якими були Ваші обовʼязки на останній роботі?',
        'What were your tasks in your last job?',
        [
          'Дві чи три головні задачі. Один результат.',
          'Two or three main tasks. One result.',
          'Zwei oder drei Hauptaufgaben. Ein Ergebnis.',
        ],
        'Ich war an der Rezeption eines Hotels tätig. Zu meinen Aufgaben gehörten die Buchungen, die Beratung der Gäste und die Abrechnung. Außerdem habe ich neue Kolleginnen eingearbeitet.',
        'Я працював / працювала на рецепції готелю. До моїх обовʼязків належали бронювання, консультування гостей і розрахунки. Крім того, я вводив / вводила в роботу нових колег.',
        'I worked at the reception of a hotel. My tasks included bookings, advising guests and billing. I also trained new colleagues.',
      ],
      [
        'Können Sie eine schwierige Situation beschreiben, die Sie gelöst haben?',
        'Чи можете описати складну ситуацію, яку Ви розвʼязали?',
        'Can you describe a difficult situation that you resolved?',
        [
          'Ситуація одним реченням. Що ти зробив / зробила. Чим закінчилось.',
          'The situation in one sentence. What you did. How it ended.',
          'Die Situation in einem Satz. Was du getan hast. Wie es ausging.',
        ],
        'Eine Kundin war sehr verärgert, weil ihre Lieferung fehlte. Ich habe ihr zugehört, beim Lager nachgefragt und ihr noch am selben Tag Ersatz geschickt. Sie bestellt bis heute bei uns.',
        'Клієнтка дуже сердилась, бо її замовлення не прийшло. Я вислухав / вислухала її, уточнив / уточнила на складі й того ж дня надіслав / надіслала заміну. Вона й досі замовляє в нас.',
        'A customer was very upset because her delivery was missing. I listened to her, checked with the warehouse and sent a replacement the same day. She still orders from us.',
      ],
    ],
    q: [
      [
        'Ich war ___ die Bestellungen zuständig.',
        'Я відповідав / відповідала за замовлення.',
        'I was responsible for the orders.',
        'für|über|an|auf',
        [
          'zuständig (і verantwortlich) завжди з **für** + Akkusativ.',
          'zuständig (and verantwortlich) always take **für** + accusative.',
          'zuständig (und verantwortlich) stehen immer mit **für** + Akkusativ.',
        ],
      ],
      [
        'Zu meinen Aufgaben ___ die Beratung der Kunden.',
        'До моїх обовʼязків належало консультувати клієнтів.',
        'My tasks included advising customers.',
        'gehörte|gehörten|hörte|gehören',
        [
          'Підмет тут **die Beratung**, це однина: gehörte. З кількома обовʼязками було б gehörten.',
          'The subject is **die Beratung**, singular: gehörte. With several tasks it would be gehörten.',
          'Das Subjekt ist **die Beratung**, also Singular: gehörte. Bei mehreren Aufgaben: gehörten.',
        ],
      ],
      [
        'Ich habe viel Erfahrung ___ Umgang mit Kunden.',
        'Я маю великий досвід спілкування з клієнтами.',
        'I have a lot of experience in dealing with customers.',
        'im|am|zum|vom',
        [
          'Erfahrung **in** + Dativ: im Umgang, im Verkauf, in der Pflege.',
          'Erfahrung **in** + dative: im Umgang, im Verkauf, in der Pflege.',
          'Erfahrung **in** + Dativ: im Umgang, im Verkauf, in der Pflege.',
        ],
      ],
      [
        'Früher warteten die Kunden 30 Minuten, heute 20. Ich konnte die Wartezeit ___ zehn Minuten verkürzen.',
        'Раніше клієнти чекали 30 хвилин, тепер 20. Мені вдалося скоротити час очікування на десять хвилин.',
        'Customers used to wait 30 minutes, now 20. I managed to cut the waiting time by ten minutes.',
        'um|auf|bis|an',
        [
          'Різниця між 30 і 20 це 10: **um**. З auf вийшло б, що чекають лише 10 хвилин.',
          'The difference between 30 and 20 is 10: **um**. With auf they would be waiting only 10 minutes.',
          'Der Unterschied zwischen 30 und 20 ist 10: **um**. Mit auf würde man nur noch 10 Minuten warten.',
        ],
      ],
      [
        '„Was haben Sie dort erreicht?“ Welche Antwort überzeugt am meisten?',
        '«Чого Ви там досягли?» Яка відповідь найпереконливіша?',
        '“What did you achieve there?” Which answer is the most convincing?',
        'Ich habe den Schichtplan neu organisiert. Seitdem gab es viel weniger Überstunden.|Ich habe immer alles gemacht, was gerade nötig war, und nie Nein gesagt.|Alle sagen, dass ich der beste Mitarbeiter war, den sie je hatten.|Meine Aufgaben waren sehr verschieden und immer interessant.',
        [
          'Є твоя дія і результат, який можна перевірити. Інші відповіді загальні або просто хвалять тебе.',
          'It names your action and a result that can be checked. The others are vague or just praise.',
          'Hier stehen dein Handeln und ein überprüfbares Ergebnis. Die anderen Antworten sind allgemein oder nur Eigenlob.',
        ],
      ],
      [
        'Ich habe ein Team ___ sechs Personen geleitet.',
        'Я керував / керувала командою з шести людей.',
        'I led a team of six people.',
        'von|für|über|um',
        [
          'Кількість людей: ein Team **von** sechs Personen.',
          'Number of people: ein Team **von** sechs Personen.',
          'Zahl der Personen: ein Team **von** sechs Personen.',
        ],
      ],
      [
        'Zuerst gab es ein Problem, ___ habe ich mit dem Team eine Lösung gefunden.',
        'Спочатку була проблема, потім ми з командою знайшли рішення.',
        'At first there was a problem, then I found a solution with the team.',
        'dann|denn|als|wenn',
        [
          '**dann** означає «потім», далі одразу дієслово. **denn** означає «бо», і після нього порядок слів не міняється.',
          '**dann** means “then” and the verb follows at once. **denn** means “because” and does not change the word order.',
          '**dann** nennt das Nächste, danach folgt gleich das Verb. **denn** nennt einen Grund und ändert die Wortstellung nicht.',
        ],
      ],
      [
        '___ ich im Lager gearbeitet habe, habe ich den Staplerschein gemacht.',
        'Коли я працював / працювала на складі, я отримав / отримала посвідчення водія навантажувача.',
        'When I worked in the warehouse, I got my forklift licence.',
        'Als|Wann|Ob|Dass',
        [
          'Один період у минулому: **als**. Дієслово першої частини в кінці. **wann** лише для запитань.',
          'One period in the past: **als**. The verb of the first part goes to the end. **wann** is only for questions.',
          'Ein Zeitraum in der Vergangenheit: **als**. Das Verb steht am Ende des Nebensatzes. **wann** steht nur in Fragen.',
        ],
      ],
    ],
  },
  {
    id: 'jwhy',
    n: 'Warum diese Stelle?',
    tr: ['Чому ця робота', 'Why this job?'],
    sub: [
      'Мотивація, компанія, чому ти підходиш',
      'Motivation, company, why you fit',
      'Motivation, Unternehmen, warum du passt',
    ],
    p: [
      'Тут перевіряють, чи ти знаєш, куди прийшов / прийшла. Поєднай три речі: **щось конкретне про компанію**, **що тебе цікавить у роботі**, **що ти вмієш і можеш дати**. Сайт компанії й оголошення прочитай напередодні.',
      'This checks whether you know where you are applying. Combine three things: **something specific about the company**, **what interests you in the job**, **what you can offer**. Read the website and the advert the day before.',
      'Hier zeigt sich, ob du weißt, wo du dich bewirbst. Verbinde drei Dinge: **etwas Konkretes über die Firma**, **was dich an der Arbeit interessiert**, **was du mitbringst**. Lies Website und Anzeige am Tag vorher.',
    ],
    f: [
      [
        'Ihre Anzeige hat mich sofort angesprochen.',
        'Ваше оголошення одразу мене зацікавило.',
        'Your advert appealed to me straight away.',
      ],
      [
        'Ich interessiere mich sehr für diese Stelle.',
        'Мене дуже цікавить ця посада.',
        'I am very interested in this position.',
      ],
      [
        'Ich habe gelesen, dass Sie eine neue Filiale eröffnen.',
        'Я прочитав / прочитала, що Ви відкриваєте нову філію.',
        'I read that you are opening a new branch.',
      ],
      [
        'Meine Erfahrung passt gut zu dieser Aufgabe.',
        'Мій досвід добре підходить для цього завдання.',
        'My experience is a good match for this task.',
      ],
      [
        'Ich bringe Erfahrung in der Pflege mit.',
        'Я маю досвід у догляді за людьми.',
        'I bring experience in nursing care.',
      ],
      [
        'Ich möchte mich beruflich weiterentwickeln.',
        'Я хочу розвиватися професійно.',
        'I want to develop professionally.',
      ],
      [
        'Genau so eine Aufgabe suche ich.',
        'Саме таке завдання я й шукаю.',
        'This is exactly the kind of task I am looking for.',
      ],
    ],
    a: [
      [
        'Auf Ihrer Website habe ich gesehen, dass Sie Ihre Werkstatt ausbauen.',
        'На Вашому сайті я побачив / побачила, що Ви розширюєте майстерню.',
        'On your website I saw that you are expanding your workshop.',
      ],
      [
        'Das interessiert mich, weil ich gern an neuen Maschinen arbeite.',
        'Мені це цікаво, бо я люблю працювати з новими машинами.',
        'That interests me because I like working on new machines.',
      ],
      [
        'Ich bringe drei Jahre Erfahrung in der Montage mit.',
        'Я маю три роки досвіду в монтажі.',
        'I bring three years of experience in assembly.',
      ],
      [
        'Deshalb glaube ich, dass ich gut in Ihr Team passe.',
        'Тому я думаю, що добре впишуся у Вашу команду.',
        'That is why I think I would fit well into your team.',
      ],
    ],
    tip: [
      'Прийменники різні: **sich interessieren für** + Akkusativ, але **interessiert sein an** + Dativ, **Interesse haben an** + Dativ.',
      'Different prepositions: **sich interessieren für** + accusative, but **interessiert sein an** + dative, **Interesse haben an** + dative.',
      'Verschiedene Präpositionen: **sich interessieren für** + Akkusativ, aber **interessiert sein an** + Dativ, **Interesse haben an** + Dativ.',
    ],
    warn: [
      '«Мені потрібна будь-яка робота» може бути правдою, але не пояснює, чому саме вони. Назви хоча б одну причину, що стосується цієї компанії.',
      '“I need any job” may be true, but it does not explain why them. Give at least one reason that concerns this company.',
      '„Ich brauche irgendeine Arbeit“ kann stimmen, erklärt aber nicht, warum diese Firma. Nenne mindestens einen Grund, der zu ihr passt.',
    ],
    r: [
      'Мотивація: компанія, інтерес, твій внесок. **sich interessieren für**, **interessiert sein an**, **passen zu**.',
      'Motivation: company, interest, your contribution. **sich interessieren für**, **interessiert sein an**, **passen zu**.',
      'Motivation: Firma, Interesse, dein Beitrag. **sich interessieren für**, **interessiert sein an**, **passen zu**.',
    ],
    i: [
      [
        'Warum möchten Sie bei uns arbeiten?',
        'Чому Ви хочете працювати в нас?',
        'Why do you want to work for us?',
        [
          'Щось конкретне про компанію. Що тебе цікавить. Що ти даєш.',
          'Something specific about the company. What interests you. What you offer.',
          'Etwas Konkretes über die Firma. Was dich interessiert. Was du mitbringst.',
        ],
        'Mir gefällt, dass Sie viel Wert auf eine gute Einarbeitung legen. Außerdem suchen Sie jemanden für den direkten Kontakt mit Kunden, und genau das mache ich gern. Aus meiner letzten Stelle bringe ich dafür viel Erfahrung mit.',
        'Мені подобається, що Ви приділяєте багато уваги введенню в роботу. Крім того, Ви шукаєте людину для прямого спілкування з клієнтами, а саме це я люблю. З останньої роботи я маю для цього чимало досвіду.',
        'I like that you put a lot of emphasis on good training for new staff. You are also looking for someone to deal with customers directly, and that is exactly what I enjoy. I bring plenty of experience from my last job.',
      ],
      [
        'Warum sollten wir uns für Sie entscheiden?',
        'Чому нам варто вибрати саме Вас?',
        'Why should we choose you?',
        [
          'Дві вимоги з оголошення. До кожної доказ.',
          'Two requirements from the advert. Evidence for each.',
          'Zwei Anforderungen aus der Anzeige. Zu jeder ein Beleg.',
        ],
        'Sie suchen jemanden, der selbstständig arbeitet und flexibel ist. Ich habe zwei Jahre lang allein eine kleine Filiale betreut. Und Schichtarbeit kenne ich aus meiner Zeit in der Produktion.',
        'Ви шукаєте людину, яка працює самостійно й гнучко. Я два роки сам / сама вів / вела невелику філію. А позмінну роботу знаю ще з виробництва.',
        'You are looking for someone who works independently and is flexible. I looked after a small branch on my own for two years. And I know shift work from my time in production.',
      ],
    ],
    q: [
      [
        'Ich interessiere mich sehr ___ diese Stelle.',
        'Мене дуже цікавить ця посада.',
        'I am very interested in this position.',
        'für|an|um|über',
        [
          'Зворотне дієслово: sich interessieren **für** + Akkusativ.',
          'Reflexive verb: sich interessieren **für** + accusative.',
          'Reflexives Verb: sich interessieren **für** + Akkusativ.',
        ],
      ],
      [
        'Ich bin ___ dieser Stelle sehr interessiert.',
        'Я дуже зацікавлений / зацікавлена в цій посаді.',
        'I am very interested in this position.',
        'an|für|bei|um',
        [
          'З sein інший прийменник: interessiert sein **an** + Dativ.',
          'With sein the preposition changes: interessiert sein **an** + dative.',
          'Mit sein wechselt die Präposition: interessiert sein **an** + Dativ.',
        ],
      ],
      [
        'Meine Erfahrung passt gut ___ dieser Aufgabe.',
        'Мій досвід добре підходить для цього завдання.',
        'My experience is a good match for this task.',
        'zu|für|auf|an',
        [
          'passen **zu** + Dativ: zu dieser Aufgabe, zum Team.',
          'passen **zu** + dative: zu dieser Aufgabe, zum Team.',
          'passen **zu** + Dativ: zu dieser Aufgabe, zum Team.',
        ],
      ],
      [
        'Ihre Anzeige hat mich angesprochen, weil ich gern mit Menschen ___.',
        'Ваше оголошення мене зацікавило, бо я люблю працювати з людьми.',
        'Your advert appealed to me because I like working with people.',
        'arbeite|arbeiten|arbeitet|zu arbeiten',
        [
          'Після weil відмінюване дієслово стоїть у кінці й узгоджується з **ich**: arbeite.',
          'After weil the conjugated verb goes to the end and agrees with **ich**: arbeite.',
          'Nach weil steht das konjugierte Verb am Ende und passt zu **ich**: arbeite.',
        ],
      ],
      [
        '„Warum möchten Sie bei uns arbeiten?“ Welche Antwort ist die beste?',
        '«Чому Ви хочете працювати в нас?» Яка відповідь найкраща?',
        '“Why do you want to work for us?” Which answer is best?',
        'Sie bauen gerade Ihren Kundendienst aus. Dort kann ich meine Erfahrung gut einbringen.|Ich brauche dringend eine Arbeit und nehme im Moment jede Stelle an.|Ihre Firma ist sehr bekannt und hat wirklich schöne, moderne Büros.|Meine Wohnung liegt gleich um die Ecke, das wäre sehr praktisch.',
        [
          'Тут є факт про компанію і твій внесок. Решта причин підійшла б будь-якій фірмі або говорить лише про твою зручність.',
          'It has a fact about the company and your contribution. The other reasons fit any firm or only your own convenience.',
          'Hier stehen ein Fakt über die Firma und dein Beitrag. Die anderen Gründe passen zu jeder Firma oder nur zu deiner Bequemlichkeit.',
        ],
      ],
      [
        'Ich möchte mich beruflich ___.',
        'Я хочу розвиватися професійно.',
        'I want to develop professionally.',
        'weiterentwickeln|weiterzuentwickeln|weiterentwickelt|weiterentwickle',
        [
          'Після möchte йде інфінітив без zu: weiterentwickeln.',
          'After möchte comes an infinitive without zu: weiterentwickeln.',
          'Nach möchte steht der Infinitiv ohne zu: weiterentwickeln.',
        ],
      ],
      [
        'Ich ___ Erfahrung in der Pflege und gute Deutschkenntnisse mit.',
        'Я маю досвід у догляді й добре знаю німецьку.',
        'I bring experience in nursing care and good German.',
        'bringe|habe|mache|gebe',
        [
          '**mitbringen** у розмові про роботу означає «мати потрібні вміння». Префікс mit стоїть у кінці.',
          '**mitbringen** in a job context means having the skills that are needed. The prefix mit goes to the end.',
          '**mitbringen** heißt im Bewerbungsgespräch: nötige Fähigkeiten haben. Die Vorsilbe mit steht am Ende.',
        ],
      ],
      [
        'Ich habe auf Ihrer Website gelesen, ___ Sie eine neue Filiale eröffnen.',
        'Я прочитав / прочитала на Вашому сайті, що Ви відкриваєте нову філію.',
        'I read on your website that you are opening a new branch.',
        'dass|das|damit|denn',
        [
          'Зміст прочитаного приєднує сполучник **dass** з двома s. das це артикль або займенник.',
          'What you read is introduced by the conjunction **dass** with double s. das is an article or pronoun.',
          'Den Inhalt leitet die Konjunktion **dass** mit zwei s ein. das ist Artikel oder Pronomen.',
        ],
      ],
    ],
  },
  {
    id: 'jleft',
    n: 'Warum der Wechsel?',
    tr: ['Чому ти йдеш із попередньої роботи', 'Why you are changing jobs'],
    sub: ['Причина, перерва в роботі, без скарг', 'Reason, gaps, no complaints', 'Grund, Lücken, keine Klagen'],
    p: [
      'Відповідай коротко й спокійно: **одна причина**, **щось добре про минуле місце**, **погляд уперед**. Перерву в роботі теж називай прямо й скажи, що ти в той час робив / робила.',
      'Answer briefly and calmly: **one reason**, **something good about the old job**, **a look ahead**. Name a gap in employment openly too, and say what you did in that time.',
      'Antworte kurz und ruhig: **ein Grund**, **etwas Gutes über die alte Stelle**, **ein Blick nach vorn**. Auch eine Lücke nennst du offen und sagst, was du in dieser Zeit gemacht hast.',
    ],
    f: [
      [
        'Mein Vertrag war befristet und endete im Juni.',
        'Мій договір був строковий і закінчився в червні.',
        'My contract was fixed-term and ended in June.',
      ],
      [
        'Die Firma musste Stellen abbauen.',
        'Компанії довелося скорочувати робочі місця.',
        'The company had to cut jobs.',
      ],
      ['Ich habe dort viel gelernt.', 'Я там багато чого навчився / навчилася.', 'I learned a lot there.'],
      ['Jetzt suche ich eine neue Aufgabe.', 'Тепер я шукаю нове завдання.', 'Now I am looking for a new challenge.'],
      [
        'Ich bin umgezogen, und der Weg zur Arbeit war zu weit.',
        'Я переїхав / переїхала, і дорога на роботу стала задовгою.',
        'I moved, and the commute was too long.',
      ],
      [
        'In dieser Zeit habe ich mich um meine Kinder gekümmert.',
        'У той час я доглядав / доглядала дітей.',
        'During that time I looked after my children.',
      ],
      [
        'In diesem Jahr habe ich intensiv Deutsch gelernt.',
        'Того року я посилено вчив / вчила німецьку.',
        'That year I studied German intensively.',
      ],
    ],
    a: [
      [
        'Ich habe in der Firma viel gelernt und mich im Team wohlgefühlt.',
        'У компанії я багато чого навчився / навчилася і добре почувався / почувалася в команді.',
        'I learned a lot at the company and felt comfortable in the team.',
      ],
      [
        'Leider gab es dort keine Möglichkeit, mehr Verantwortung zu übernehmen.',
        'На жаль, там не було змоги брати на себе більше відповідальності.',
        'Unfortunately there was no opportunity to take on more responsibility.',
      ],
      [
        'Deshalb möchte ich jetzt den nächsten Schritt machen.',
        'Тому тепер я хочу зробити наступний крок.',
        'That is why I now want to take the next step.',
      ],
    ],
    tip: [
      'Два різні слова: **kündigen** означає розірвати договір (ich habe gekündigt: я сам / сама), **entlassen werden** означає, що звільнили тебе (ich wurde entlassen).',
      'Two different words: **kündigen** means ending the contract (ich habe gekündigt: I did it myself), **entlassen werden** means being dismissed (ich wurde entlassen).',
      'Zwei verschiedene Wörter: **kündigen** heißt, den Vertrag zu beenden (ich habe gekündigt: ich selbst), **entlassen werden** heißt, dass die Firma es tut (ich wurde entlassen).',
    ],
    warn: [
      'Не критикуй колишнього шефа чи колег, навіть якщо було важко. Слухач подумає, що так само говоритимеш і про нього.',
      'Do not criticise your former boss or colleagues, even if it was hard. The listener will think you would talk about them the same way.',
      'Kritisiere den alten Chef oder das Team nicht, auch wenn es schwierig war. Sonst denkt man, du redest später genauso über die neue Firma.',
    ],
    r: [
      'Причина зміни роботи: коротко, нейтрально, з поглядом уперед. **befristet**, **kündigen**, **Stellen abbauen**.',
      'Reason for the change: short, neutral, looking ahead. **befristet**, **kündigen**, **Stellen abbauen**.',
      'Grund für den Wechsel: kurz, neutral, mit Blick nach vorn. **befristet**, **kündigen**, **Stellen abbauen**.',
    ],
    i: [
      [
        'Warum möchten Sie Ihre jetzige Stelle verlassen?',
        'Чому Ви хочете піти з теперішньої роботи?',
        'Why do you want to leave your current job?',
        [
          'Щось добре про теперішнє місце. Одна причина. Чого хочеш далі.',
          'Something good about the current job. One reason. What you want next.',
          'Etwas Gutes über die jetzige Stelle. Ein Grund. Was du als Nächstes möchtest.',
        ],
        'Ich arbeite gern dort und habe viel gelernt. Aber der Betrieb ist klein, und ich mache seit Jahren die gleichen Aufgaben. Jetzt möchte ich etwas Neues lernen.',
        'Мені там подобається, і я багато чого навчився / навчилася. Але підприємство мале, і я роками виконую ті самі завдання. Тепер хочу навчитися чогось нового.',
        'I like working there and have learned a lot. But the company is small and I have been doing the same tasks for years. Now I want to learn something new.',
      ],
      [
        'In Ihrem Lebenslauf gibt es eine Lücke von einem Jahr. Was haben Sie in dieser Zeit gemacht?',
        'У Вашому резюме є прогалина в один рік. Що Ви робили в цей час?',
        'There is a one-year gap in your CV. What did you do during that time?',
        [
          'Назви причину прямо. Що корисного ти зробив / зробила. Чому тепер готовий / готова.',
          'Give the reason openly. What useful things you did. Why you are ready now.',
          'Nenne den Grund offen. Was du Nützliches gemacht hast. Warum du jetzt bereit bist.',
        ],
        'In diesem Jahr bin ich umgezogen und habe einen Intensivkurs in Deutsch besucht. Danach habe ich ein Praktikum gemacht. Jetzt möchte ich wieder voll arbeiten.',
        'Того року я переїхав / переїхала й ходив / ходила на інтенсивний курс німецької. Потім була практика. Тепер хочу знову працювати повний день.',
        'That year I moved and attended an intensive German course. Then I did an internship. Now I want to work full-time again.',
      ],
    ],
    q: [
      [
        'Mein Vertrag war ___ und endete im Juni.',
        'Мій договір був строковий і закінчився в червні.',
        'My contract was fixed-term and ended in June.',
        'befristet|befreit|beliebt|bestellt',
        [
          '**befristet** означає «на певний строк». Протилежне: unbefristet.',
          '**befristet** means “for a fixed period”. The opposite is unbefristet.',
          '**befristet** heißt „für eine bestimmte Zeit“. Das Gegenteil: unbefristet.',
        ],
      ],
      [
        '„Warum haben Sie die Stelle gewechselt?“ Welche Antwort ist die beste?',
        '«Чому Ви змінили роботу?» Яка відповідь найкраща?',
        '“Why did you change jobs?” Which answer is best?',
        'Ich habe dort viel gelernt. Jetzt möchte ich mehr mit Kunden arbeiten.|Mein Chef war unfair, und die Kollegen haben kaum gearbeitet.|Darüber möchte ich lieber überhaupt nicht sprechen.|Mir war dort einfach jeden Tag schrecklich langweilig.',
        [
          'Добре слово про минуле й погляд уперед. Скарги й відмова говорити насторожують.',
          'A good word about the past and a look ahead. Complaints or refusing to talk raise doubts.',
          'Ein gutes Wort über früher und ein Blick nach vorn. Klagen oder Schweigen machen misstrauisch.',
        ],
      ],
      [
        'Der Firma ging es schlecht. Sie musste Stellen ___.',
        'Справи в компанії йшли погано. Їй довелося скорочувати робочі місця.',
        'The company was doing badly. It had to cut jobs.',
        'abbauen|ausbauen|anbauen|einbauen',
        [
          'Stellen **abbauen** означає скорочувати. ausbauen це, навпаки, розширювати.',
          'Stellen **abbauen** means cutting jobs. ausbauen is the opposite: to expand.',
          'Stellen **abbauen** heißt: weniger Arbeitsplätze. ausbauen bedeutet das Gegenteil.',
        ],
      ],
      [
        'In dieser Zeit habe ich mich ___ meine Kinder gekümmert.',
        'У той час я доглядав / доглядала дітей.',
        'During that time I looked after my children.',
        'um|für|über|auf',
        ['sich kümmern **um** + Akkusativ.', 'sich kümmern **um** + accusative.', 'sich kümmern **um** + Akkusativ.'],
      ],
      [
        'Ich habe die Stelle gewechselt, ___ ich umgezogen bin.',
        'Я змінив / змінила роботу, бо переїхав / переїхала.',
        'I changed jobs because I moved.',
        'weil|denn|deshalb|trotzdem',
        [
          'Дієслово bin стоїть у кінці, отже це підрядне речення з **weil**. Після denn було б: denn ich bin umgezogen.',
          'The verb bin is at the end, so this is a clause with **weil**. After denn it would be: denn ich bin umgezogen.',
          'Das Verb bin steht am Ende, also ist es ein Nebensatz mit **weil**. Nach denn hieße es: denn ich bin umgezogen.',
        ],
      ],
      [
        'Ich habe selbst ___, weil der Weg zur Arbeit zu weit war.',
        'Я сам звільнився / сама звільнилася, бо дорога на роботу була задовга.',
        'I resigned myself because the commute was too long.',
        'gekündigt|gekündet|entlassen|verkündet',
        [
          'Ich habe **gekündigt**: рішення твоє. entlassen вживають, коли звільняє фірма: Ich wurde entlassen.',
          'Ich habe **gekündigt**: it was your decision. entlassen is for the company dismissing you: Ich wurde entlassen.',
          'Ich habe **gekündigt**: Es war deine Entscheidung. entlassen passt, wenn die Firma es tut: Ich wurde entlassen.',
        ],
      ],
      [
        'Wie erklärst du eine Lücke im Lebenslauf am besten?',
        'Як найкраще пояснити прогалину в резюме?',
        'What is the best way to explain a gap in your CV?',
        'In diesem Jahr habe ich Deutsch gelernt und danach ein Praktikum gemacht.|Das ist schon lange her, das weiß ich nicht mehr so genau.|Das ist keine Lücke, da hat sich wohl jemand verschrieben.|In diesem Jahr hatte ich keine große Lust zu arbeiten.',
        [
          'Скажи правду й покажи, що було корисного: навчання, родина, практика.',
          'Tell the truth and show what was useful: studying, family, an internship.',
          'Sag die Wahrheit und zeig, was nützlich war: Lernen, Familie, Praktikum.',
        ],
      ],
      [
        'Ich suche eine neue ___, bei der ich mehr lernen kann.',
        'Я шукаю нове завдання, де зможу більше навчитися.',
        'I am looking for a new task in which I can learn more.',
        'Aufgabe|Aufgeben|Ausgabe|Abgabe',
        [
          'die **Aufgabe** це завдання. Ausgabe означає «витрата» або «видача», Abgabe «здача» або «податок».',
          'die **Aufgabe** is a task. Ausgabe means “expense” or “issue”, Abgabe “submission” or “levy”.',
          'die **Aufgabe** ist das, was man tun soll. Bei einer Ausgabe gibt man Geld aus, bei einer Abgabe gibt man etwas ab.',
        ],
      ],
    ],
  },
  {
    id: 'jstrong',
    n: 'Stärken und Schwächen',
    tr: ['Сильні й слабкі сторони', 'Strengths and weaknesses'],
    sub: [
      'З прикладом, чесно, без крайнощів',
      'With an example, honestly, without extremes',
      'Mit Beispiel, ehrlich, ohne Extreme',
    ],
    p: [
      'До кожної сильної сторони додай доказ із роботи. Слабку сторону вибирай справжню, але не вирішальну для посади, і одразу кажи, **що ти з нею робиш**.',
      'Back up every strength with something from your work. Choose a real weakness that is not decisive for the job, and say straight away **what you do about it**.',
      'Belege jede Stärke mit etwas aus deiner Arbeit. Wähle eine echte Schwäche, die für die Stelle nicht entscheidend ist, und sag gleich, **was du dagegen tust**.',
    ],
    f: [
      [
        'Eine meiner Stärken ist, dass ich ruhig bleibe.',
        'Одна з моїх сильних сторін: я зберігаю спокій.',
        'One of my strengths is that I stay calm.',
      ],
      ['Ich arbeite zuverlässig und genau.', 'Я працюю надійно й ретельно.', 'I work reliably and accurately.'],
      [
        'Meine Kollegen schätzen an mir, dass ich gut zuhören kann.',
        'Колеги цінують, що я вмію слухати.',
        'My colleagues value that I am a good listener.',
      ],
      [
        'Das zeigt sich zum Beispiel, wenn viel los ist.',
        'Це видно, наприклад, коли багато роботи.',
        'You can see that, for example, when things get busy.',
      ],
      [
        'Früher fiel es mir schwer, vor vielen Menschen zu sprechen.',
        'Раніше мені було важко говорити перед багатьма людьми.',
        'I used to find it hard to speak in front of many people.',
      ],
      [
        'Daran arbeite ich, indem ich öfter Vorträge übernehme.',
        'Я працюю над цим: частіше беру на себе доповіді.',
        'I am working on it by giving talks more often.',
      ],
      [
        'Inzwischen gelingt mir das viel besser.',
        'Тепер у мене це виходить значно краще.',
        'I am much better at it now.',
      ],
    ],
    a: [
      [
        'Ich arbeite sehr genau: In der Buchhaltung fallen mir Fehler schnell auf.',
        'Я працюю дуже ретельно: у бухгалтерії швидко помічаю помилки.',
        'I work very accurately: in accounting I spot mistakes quickly.',
      ],
      [
        'Früher habe ich mir manchmal zu viel Zeit für Details genommen.',
        'Раніше я іноді витрачав / витрачала забагато часу на дрібниці.',
        'I used to spend too much time on details now and then.',
      ],
      [
        'Deshalb setze ich mir heute für jede Aufgabe eine feste Zeit.',
        'Тому тепер я визначаю на кожне завдання чіткий час.',
        'So today I set myself a fixed time for every task.',
      ],
      ['Das klappt inzwischen gut.', 'Тепер це добре виходить.', 'That works well now.'],
    ],
    tip: [
      'Після **eine meiner** іменник стоїть у множині, Genitiv: eine meiner Stärk**en**. А присудок в однині: eine meiner Stärken **ist** …',
      'After **eine meiner** the noun is plural, genitive: eine meiner Stärk**en**. But the verb is singular: eine meiner Stärken **ist** …',
      'Nach **eine meiner** steht das Nomen im Genitiv Plural: eine meiner Stärk**en**. Das Verb steht im Singular: eine meiner Stärken **ist** …',
    ],
    warn: [
      '«Я перфекціоніст» і «у мене немає слабких сторін» чули вже сотні разів. Краще маленька, але справжня слабкість.',
      '“I am a perfectionist” and “I have no weaknesses” have been heard hundreds of times. A small but real weakness is better.',
      '„Ich bin Perfektionist“ und „Ich habe keine Schwächen“ hört man ständig. Besser ist eine kleine, aber echte Schwäche.',
    ],
    r: [
      'Сильна сторона плюс доказ. Слабка сторона плюс те, що ти з нею робиш. **eine meiner Stärken**, **es fällt mir schwer, … zu …**, **indem**.',
      'A strength plus evidence. A weakness plus what you do about it. **eine meiner Stärken**, **es fällt mir schwer, … zu …**, **indem**.',
      'Stärke plus Beleg. Schwäche plus das, was du dagegen tust. **eine meiner Stärken**, **es fällt mir schwer, … zu …**, **indem**.',
    ],
    i: [
      [
        'Was sind Ihre Stärken?',
        'Які Ваші сильні сторони?',
        'What are your strengths?',
        [
          'Одна або дві сильні сторони. До кожної приклад із роботи.',
          'One or two strengths. An example from work for each.',
          'Eine oder zwei Stärken. Zu jeder ein Beispiel aus der Arbeit.',
        ],
        'Ich kann gut organisieren. In meiner letzten Stelle habe ich die Termine für fünf Monteure geplant. Außerdem bleibe ich auch dann freundlich, wenn es stressig wird.',
        'Я добре організовую. На останній роботі я планував / планувала зустрічі для пʼятьох монтажників. Крім того, я лишаюся привітним / привітною, навіть коли напружено.',
        'I am good at organising. In my last job I planned the appointments for five fitters. I also stay friendly when things get stressful.',
      ],
      [
        'Und wo sehen Sie Ihre Schwächen?',
        'А які Ваші слабкі сторони?',
        'And where do you see your weaknesses?',
        [
          'Одна справжня слабка сторона. Що ти з нею робиш. Що вже краще.',
          'One real weakness. What you do about it. What has improved.',
          'Eine echte Schwäche. Was du dagegen tust. Was schon besser ist.',
        ],
        'Es fiel mir lange schwer, Aufgaben abzugeben. Heute bespreche ich am Morgen mit dem Team, wer was übernimmt. So kann ich mich besser auf meine eigenen Aufgaben konzentrieren.',
        'Мені довго було важко передавати завдання іншим. Тепер я зранку обговорюю з командою, хто що бере на себе. Так мені легше зосередитися на своїх завданнях.',
        'For a long time I found it hard to delegate. Today I discuss with the team in the morning who does what. That way I can focus better on my own tasks.',
      ],
    ],
    q: [
      [
        'Eine meiner ___ ist, dass ich ruhig bleibe.',
        'Одна з моїх сильних сторін: я зберігаю спокій.',
        'One of my strengths is that I stay calm.',
        'Stärken|Stärke|Starken|Stärker',
        [
          'Одна з багатьох: після eine meiner іде множина, **Stärken**.',
          'One of several: after eine meiner comes the plural, **Stärken**.',
          'Eine von mehreren: Nach eine meiner steht der Plural, **Stärken**.',
        ],
      ],
      [
        'Früher fiel es mir schwer, vor vielen Menschen ___.',
        'Раніше мені було важко говорити перед багатьма людьми.',
        'I used to find it hard to speak in front of many people.',
        'zu sprechen|sprechen|gesprochen|spreche',
        [
          'es fällt mir schwer, … **zu** + інфінітив.',
          'es fällt mir schwer, … **zu** + infinitive.',
          'es fällt mir schwer, … **zu** + Infinitiv.',
        ],
      ],
      [
        'Daran arbeite ich, ___ ich jeden Abend den nächsten Tag plane.',
        'Я працюю над цим: щовечора планую наступний день.',
        'I am working on it by planning the next day every evening.',
        'indem|ob|trotzdem|sondern',
        [
          'Яким чином? **indem** + дієслово в кінці.',
          'In what way? **indem** + verb at the end.',
          'Wie? Auf welche Weise? **indem** + Verb am Ende.',
        ],
      ],
      [
        '„Was ist Ihre größte Schwäche?“ Welche Antwort ist die beste?',
        '«Яка Ваша найбільша слабкість?» Яка відповідь найкраща?',
        '“What is your biggest weakness?” Which answer is best?',
        'Vor Gruppen war ich früher sehr nervös. Ich habe einen Kurs besucht, jetzt geht es besser.|Da fällt mir wirklich nichts ein. Ich glaube, ich habe keine Schwächen.|Ich komme morgens leider oft zu spät, das war schon immer so.|Meine größte Schwäche ist, dass ich einfach zu fleißig und zu perfekt bin.',
        [
          'Справжня слабкість і крок, який уже допоміг. «Немає слабкостей» і «занадто старанний» звучать нещиро.',
          'A real weakness and a step that has already helped. “No weaknesses” and “too hard-working” sound insincere.',
          'Eine echte Schwäche und ein Schritt, der schon geholfen hat. „Keine Schwächen“ und „zu fleißig“ klingen unehrlich.',
        ],
      ],
      [
        'Meine Kollegen schätzen ___ mir, dass ich gut zuhören kann.',
        'Колеги цінують у мені вміння слухати.',
        'My colleagues value my ability to listen.',
        'an|auf|von|für',
        [
          'etwas **an** jemandem schätzen: an + Dativ.',
          'etwas **an** jemandem schätzen: an + dative.',
          'etwas **an** jemandem schätzen: an + Dativ.',
        ],
      ],
      [
        'Welche Antwort belegt eine Stärke mit einem Beispiel?',
        'Яка відповідь підкріплює сильну сторону прикладом?',
        'Which answer backs up a strength with an example?',
        'Ich plane gut: Letztes Jahr habe ich den Umzug unserer Abteilung organisiert.|Ich bin teamfähig, flexibel, motiviert, belastbar und sehr zuverlässig.|Ich glaube, dass ich besser bin als die meisten anderen Bewerber.|Fragen Sie am besten meine Kollegen, die wissen das viel genauer.',
        [
          'Є сильна сторона і випадок, який її доводить. Довгий перелік прикметників нічого не доводить.',
          'There is a strength and a case that proves it. A long list of adjectives proves nothing.',
          'Hier stehen eine Stärke und ein Fall, der sie zeigt. Eine lange Liste von Adjektiven beweist nichts.',
        ],
      ],
      [
        'Unter Zeitdruck ___ ich ruhig.',
        'Коли бракує часу, я зберігаю спокій.',
        'I stay calm under time pressure.',
        'bleibe|lasse|mache|bringe',
        [
          'ruhig **bleiben** означає зберігати спокій.',
          'ruhig **bleiben** means to stay calm.',
          'ruhig **bleiben**: Der Zustand ändert sich nicht.',
        ],
      ],
      [
        'Inzwischen gelingt ___ das viel besser.',
        'Тепер у мене це виходить значно краще.',
        'I am much better at it now.',
        'mir|mich|ich|mein',
        [
          'gelingen + Dativ: es gelingt **mir**. Людина тут не підмет.',
          'gelingen + dative: es gelingt **mir**. The person is not the subject here.',
          'gelingen + Dativ: es gelingt **mir**. Die Person ist hier nicht das Subjekt.',
        ],
      ],
    ],
  },
  {
    id: 'jpay',
    n: 'Gehalt und Starttermin',
    tr: ['Зарплата й дата початку', 'Salary and start date'],
    sub: [
      'Сума brutto, торг, строк звільнення',
      'Gross sum, negotiating, notice period',
      'Summe brutto, Verhandlung, Kündigungsfrist',
    ],
    p: [
      'У Німеччині зазвичай домовляються про **суму brutto на рік**, тобто до податків і внесків. Дізнайся заздалегідь, скільки платять за таку роботу у твоєму регіоні, і назви суму або межі спокійно, без вибачень.',
      'In Germany people usually agree on a **gross yearly sum**, that is before tax and contributions. Find out beforehand what such a job pays in your region, and name a sum or a range calmly, without apologising.',
      'In Deutschland spricht man meist über das **Jahresgehalt brutto**, also vor Steuern und Abgaben. Informiere dich vorher, was so eine Stelle in deiner Region bringt, und nenne eine Summe oder Spanne ruhig und ohne Entschuldigung.',
    ],
    f: [
      [
        'Meine Gehaltsvorstellung liegt bei 40.000 Euro brutto im Jahr.',
        'Я розраховую на 40 000 євро brutto на рік.',
        'My salary expectation is 40,000 euros gross a year.',
      ],
      [
        'Ich stelle mir zwischen 36.000 und 39.000 Euro vor.',
        'Я розраховую на суму від 36 000 до 39 000 євро.',
        'I have between 36,000 and 39,000 euros in mind.',
      ],
      [
        'Das liegt etwas unter meinen Vorstellungen.',
        'Це трохи менше, ніж я очікую.',
        'That is a little below my expectations.',
      ],
      [
        'Gibt es beim Gehalt noch Spielraum?',
        'Чи можна ще обговорити суму?',
        'Is there any room for negotiation on the salary?',
      ],
      ['Ich könnte zum 1. Mai anfangen.', 'Я міг би / могла б почати з 1 травня.', 'I could start on 1 May.'],
      [
        'Meine Kündigungsfrist beträgt vier Wochen.',
        'Мій строк попередження про звільнення: чотири тижні.',
        'My notice period is four weeks.',
      ],
      [
        'Könnte ich mir das bis Freitag überlegen?',
        'Чи можу я подумати до пʼятниці?',
        'Could I think about it until Friday?',
      ],
    ],
    a: [
      [
        'Für diese Stelle stelle ich mir ein Jahresgehalt von 38.000 Euro brutto vor.',
        'За цю роботу я розраховую на 38 000 євро brutto на рік.',
        'For this position I have a gross yearly salary of 38,000 euros in mind.',
      ],
      [
        'Dabei denke ich an meine Erfahrung und an die Schichtarbeit.',
        'Я враховую свій досвід і позмінну роботу.',
        'I am taking my experience and the shift work into account.',
      ],
      ['Über Details können wir gern sprechen.', 'Подробиці залюбки обговоримо.', 'I am happy to discuss the details.'],
    ],
    tip: [
      'За законом працівник зазвичай звільняється з попередженням за **чотири тижні**, до 15-го числа або до кінця місяця (§ 622 BGB). У випробувальний строк вистачає двох тижнів. У договорі строк може бути довший, тож спершу подивись туди.',
      'By law an employee usually gives **four weeks’** notice, to the 15th or the end of a month (§ 622 BGB). During probation two weeks are enough. Your contract may set a longer period, so check it first.',
      'Nach dem Gesetz kündigen Arbeitnehmer meist mit **vier Wochen** Frist zum 15. oder zum Monatsende (§ 622 BGB). In der Probezeit reichen zwei Wochen. Im Vertrag kann eine längere Frist stehen, also schau zuerst dort nach.',
    ],
    warn: [
      'Не називай суму netto: вона залежить від податкового класу й родини, і роботодавець її не знає. Кажи **brutto** й уточнюй, це на рік чи на місяць.',
      'Do not give a net sum: it depends on your tax class and family, and the employer does not know it. Say **brutto**, and whether it is per year or per month.',
      'Nenne keine Nettosumme: Sie hängt von Steuerklasse und Familie ab, der Arbeitgeber kennt sie nicht. Sag **brutto** und ob du Jahr oder Monat meinst.',
    ],
    r: [
      'Зарплата: сума brutto, на рік чи на місяць. **liegen bei**, **sich etwas vorstellen**, дата **zum** 1. Mai.',
      'Salary: gross sum, per year or month. **liegen bei**, **sich etwas vorstellen**, date **zum** 1. Mai.',
      'Gehalt: Summe brutto, pro Jahr oder Monat. **liegen bei**, **sich etwas vorstellen**, Datum **zum** 1. Mai.',
    ],
    i: [
      [
        'Welche Gehaltsvorstellung haben Sie?',
        'На яку зарплату Ви розраховуєте?',
        'What are your salary expectations?',
        [
          'Сума або межі, brutto на рік. Коротке пояснення. Готовність поговорити.',
          'A sum or range, gross per year. A short reason. Openness to talk.',
          'Summe oder Spanne, brutto im Jahr. Eine kurze Begründung. Bereitschaft zum Gespräch.',
        ],
        'Ich stelle mir ein Gehalt zwischen 38.000 und 41.000 Euro brutto im Jahr vor. Ich bringe vier Jahre Erfahrung mit und kann mich schnell einarbeiten. Wie passt das zu Ihrem Rahmen?',
        'Я розраховую на зарплату від 38 000 до 41 000 євро brutto на рік. Я маю чотири роки досвіду й швидко ввійду в роботу. Чи вписується це у Ваші межі?',
        'I have a salary between 38,000 and 41,000 euros gross a year in mind. I bring four years of experience and can settle in quickly. How does that fit your budget?',
      ],
      [
        'Wann könnten Sie bei uns anfangen?',
        'Коли Ви могли б почати в нас?',
        'When could you start with us?',
        [
          'Твій строк звільнення. Найближча дата.',
          'Your notice period. The earliest date.',
          'Deine Kündigungsfrist. Der früheste Termin.',
        ],
        'Meine Kündigungsfrist beträgt vier Wochen zum Monatsende. Ich könnte also zum 1. April anfangen. Vielleicht ist es auch früher möglich, das müsste ich mit meinem Arbeitgeber klären.',
        'Мій строк попередження: чотири тижні до кінця місяця. Отже, я міг би / могла б почати з 1 квітня. Можливо, вийде й раніше, це треба зʼясувати з роботодавцем.',
        'My notice period is four weeks to the end of the month. So I could start on 1 April. It may be possible earlier, I would have to check with my employer.',
      ],
    ],
    q: [
      [
        'Meine Gehaltsvorstellung liegt ___ 40.000 Euro brutto im Jahr.',
        'Я розраховую на 40 000 євро brutto на рік.',
        'My salary expectation is 40,000 euros gross a year.',
        'bei|an|für|zu',
        [
          'Про суму кажуть: liegt **bei** 40.000 Euro.',
          'For a sum you say: liegt **bei** 40.000 Euro.',
          'Bei einer Summe sagt man: liegt **bei** 40.000 Euro.',
        ],
      ],
      [
        'Was ist das Bruttogehalt?',
        'Що таке Bruttogehalt?',
        'What is the Bruttogehalt?',
        'das Gehalt vor Abzug von Steuern und Sozialabgaben|das Geld, das am Ende auf dem Konto ankommt|das Gehalt mit allen bezahlten Überstunden|das Gehalt nach dem Ende der Probezeit',
        [
          '**Brutto** це сума до податків і внесків. Те, що приходить на рахунок, це **netto**.',
          '**Brutto** is before tax and contributions. What arrives in your account is **netto**.',
          '**Brutto** ist vor Steuern und Abgaben. Was auf dem Konto ankommt, ist **netto**.',
        ],
      ],
      [
        'Ich könnte ___ 1. Mai anfangen.',
        'Я міг би / могла б почати з 1 травня.',
        'I could start on 1 May.',
        'zum|im|um|beim',
        [
          'Дата початку роботи чи договору: **zum** 1. Mai. Можна й am 1. Mai.',
          'Start date of a job or contract: **zum** 1. Mai. am 1. Mai also works.',
          'Beginn einer Stelle oder eines Vertrags: **zum** 1. Mai. Auch am 1. Mai ist möglich.',
        ],
      ],
      [
        'Ich muss meinem jetzigen Arbeitgeber rechtzeitig Bescheid geben. Meine ___ beträgt vier Wochen.',
        'Я маю вчасно попередити теперішнього роботодавця. Строк: чотири тижні.',
        'I have to tell my current employer in good time. My notice period is four weeks.',
        'Kündigungsfrist|Probezeit|Arbeitszeit|Lieferfrist',
        [
          'die **Kündigungsfrist** це час між заявою про звільнення й останнім днем. Probezeit це випробувальний строк.',
          'die **Kündigungsfrist** is the time between giving notice and the last day. Probezeit is the probation period.',
          'die **Kündigungsfrist** ist die Zeit zwischen Kündigung und letztem Tag. In der Probezeit prüfen beide Seiten, ob es passt.',
        ],
      ],
      [
        'Das Angebot ist niedriger als erwartet. Wie reagierst du höflich?',
        'Пропонують менше, ніж очікувалося. Як відреагувати ввічливо?',
        'The offer is lower than expected. How do you react politely?',
        'Das liegt etwas unter meinen Vorstellungen. Gibt es noch Spielraum?|Das ist aber wirklich lächerlich wenig für so viel Arbeit!|Na gut, dann eben so. Hauptsache, ich habe eine Arbeit.|Andere Firmen zahlen das Doppelte, das sollten Sie wissen.',
        [
          'Спокійно називаєш проблему й питаєш, чи є запас. Образа чи погроза зіпсує розмову, а згода одразу забирає шанс на більше.',
          'You name the problem calmly and ask about room to negotiate. Insults or threats spoil the talk, and agreeing at once gives your chance away.',
          'Du nennst das Problem ruhig und fragst nach. Beleidigung oder Drohung schadet, und wer sofort zustimmt, verschenkt die Chance.',
        ],
      ],
      [
        'Ich ___ mir ein Jahresgehalt von 38.000 Euro vor.',
        'Я розраховую на 38 000 євро на рік.',
        'I have a yearly salary of 38,000 euros in mind.',
        'stelle|denke|mache|gebe',
        [
          '**sich etwas vorstellen**: уявляти, розраховувати. Займенник у Dativ: mir. vor стоїть у кінці.',
          '**sich etwas vorstellen**: to imagine, to have in mind. The pronoun is dative: mir. vor goes to the end.',
          '**sich etwas vorstellen**: Das Pronomen steht im Dativ: mir. Die Vorsilbe vor steht am Ende.',
        ],
      ],
      [
        'Könnte ich mir das Angebot bis Freitag ___?',
        'Чи можу я подумати над пропозицією до пʼятниці?',
        'Could I think about the offer until Friday?',
        'überlegen|überlegt|zu überlegen|überlege',
        [
          'Після könnte йде інфінітив без zu. Так можна ввічливо взяти час на роздуми.',
          'After könnte comes an infinitive without zu. This is a polite way to ask for time.',
          'Nach könnte steht der Infinitiv ohne zu. So bittest du höflich um Bedenkzeit.',
        ],
      ],
      [
        '„Welche Gehaltsvorstellung haben Sie?“ Welche Antwort ist die beste?',
        '«На яку зарплату Ви розраховуєте?» Яка відповідь найкраща?',
        '“What are your salary expectations?” Which answer is best?',
        'Ich stelle mir zwischen 36.000 und 39.000 Euro brutto im Jahr vor.|Natürlich so viel wie möglich, das will doch jeder, oder?|Das ist mir eigentlich egal, Geld ist für mich nicht wichtig.|Ungefähr 2.000 Euro, aber brutto oder netto weiß ich nicht.',
        [
          'Чіткі межі, brutto, на рік. З такою відповіддю можна вести розмову.',
          'A clear range, gross, per year. That gives you something to talk about.',
          'Eine klare Spanne, brutto, pro Jahr. Damit kann man verhandeln.',
        ],
      ],
    ],
  },
  {
    id: 'jask',
    n: 'Meine Fragen an den Arbeitgeber',
    tr: ['Мої питання до роботодавця', 'My questions for the employer'],
    sub: ['Завдання, команда, наступні кроки', 'Tasks, team, next steps', 'Aufgaben, Team, nächste Schritte'],
    p: [
      'Наприкінці майже завжди питають: «Haben Sie noch Fragen?» Підготуй **три-чотири питання** й запиши їх, папірець на співбесіді не заважає. Почни з роботи й команди, а відпустку залиш на кінець.',
      'At the end you will almost always hear “Haben Sie noch Fragen?” Prepare **three or four questions** and write them down, notes are fine in an interview. Start with the work and the team, leave holidays for last.',
      'Am Ende kommt fast immer: „Haben Sie noch Fragen?“ Bereite **drei bis vier Fragen** vor und schreib sie auf, ein Zettel ist im Gespräch in Ordnung. Beginne mit Arbeit und Team, der Urlaub kommt zuletzt.',
    ],
    f: [
      [
        'Wie sieht ein typischer Arbeitstag aus?',
        'Який вигляд має звичайний робочий день?',
        'What does a typical working day look like?',
      ],
      [
        'Wie groß ist das Team, in dem ich arbeiten würde?',
        'Наскільки велика команда, у якій я працював / працювала б?',
        'How big is the team I would work in?',
      ],
      ['Wie läuft die Einarbeitung ab?', 'Як відбувається введення в роботу?', 'How does the induction work?'],
      [
        'Welche Möglichkeiten zur Weiterbildung gibt es?',
        'Які є можливості підвищити кваліфікацію?',
        'What training opportunities are there?',
      ],
      [
        'Mich würde interessieren, ob es Schichtarbeit gibt.',
        'Мені цікаво, чи є позмінна робота.',
        'I would be interested to know whether there is shift work.',
      ],
      ['Wie geht es nach diesem Gespräch weiter?', 'Що буде після цієї розмови?', 'What happens after this interview?'],
      [
        'Bis wann kann ich mit einer Antwort rechnen?',
        'Коли мені чекати на відповідь?',
        'By when can I expect an answer?',
      ],
    ],
    a: [
      [
        'Ja, gern. Wie läuft die Einarbeitung in den ersten Wochen ab?',
        'Так, залюбки. Як відбувається введення в роботу в перші тижні?',
        'Yes, please. How does the induction work in the first weeks?',
      ],
      [
        'Mit wem würde ich am meisten zusammenarbeiten?',
        'З ким я працював / працювала б найбільше?',
        'Who would I work with the most?',
      ],
      [
        'Und bis wann kann ich mit einer Antwort rechnen?',
        'І коли мені чекати на відповідь?',
        'And by when can I expect an answer?',
      ],
    ],
    tip: [
      'Непряме питання звучить ввічливіше, але дієслово йде в кінець: Wie viele Personen **arbeiten** hier? → Können Sie mir sagen, wie viele Personen hier **arbeiten**?',
      'An indirect question sounds more polite, but the verb goes to the end: Wie viele Personen **arbeiten** hier? → Können Sie mir sagen, wie viele Personen hier **arbeiten**?',
      'Eine indirekte Frage klingt höflicher, das Verb steht dann am Ende: Wie viele Personen **arbeiten** hier? → Können Sie mir sagen, wie viele Personen hier **arbeiten**?',
    ],
    warn: [
      'Не питай про те, що є на сайті чи в оголошенні. «Чим займається Ваша фірма?» показує, що підготовки не було.',
      'Do not ask about things that are on the website or in the advert. “What does your company do?” shows you did not prepare.',
      'Frag nicht nach Dingen, die auf der Website oder in der Anzeige stehen. „Was macht Ihre Firma?“ zeigt, dass du nicht vorbereitet bist.',
    ],
    r: [
      'Твої питання: робота, команда, наступні кроки. У непрямому питанні дієслово в кінці, без питального слова потрібне **ob**.',
      'Your questions: work, team, next steps. In an indirect question the verb goes to the end, and without a question word you need **ob**.',
      'Deine Fragen: Arbeit, Team, nächste Schritte. In der indirekten Frage steht das Verb am Ende, ohne Fragewort braucht man **ob**.',
    ],
    i: [
      [
        'Haben Sie noch Fragen an uns?',
        'Чи маєте Ви ще питання до нас?',
        'Do you have any questions for us?',
        [
          'Питання про роботу. Питання про команду. Коли чекати на відповідь.',
          'A question about the work. One about the team. When to expect an answer.',
          'Eine Frage zur Arbeit. Eine zum Team. Wann du eine Antwort bekommst.',
        ],
        'Ja, sehr gern. Wie sieht ein typischer Arbeitstag in dieser Abteilung aus? Und wie groß ist das Team? Zum Schluss würde mich interessieren, bis wann ich mit einer Antwort rechnen kann.',
        'Так, залюбки. Який вигляд має звичайний робочий день у цьому відділі? І наскільки велика команда? Насамкінець мені цікаво, коли чекати на відповідь.',
        'Yes, gladly. What does a typical working day in this department look like? And how big is the team? Finally, I would be interested to know by when I can expect an answer.',
      ],
      [
        'Was ist Ihnen an einem Arbeitsplatz wichtig?',
        'Що для Вас важливо на роботі?',
        'What is important to you in a workplace?',
        [
          'Дві речі, важливі для тебе. Чому. Запитання у відповідь.',
          'Two things that matter to you. Why. A question in return.',
          'Zwei Dinge, die dir wichtig sind. Warum. Eine Rückfrage.',
        ],
        'Mir ist wichtig, dass man offen miteinander spricht und sich gegenseitig hilft. So lernt man am schnellsten. Wie arbeitet das Team bei Ihnen zusammen?',
        'Для мене важливо, щоб усі говорили відверто й допомагали одне одному. Так вчишся найшвидше. А як співпрацює команда у Вас?',
        'It is important to me that people talk openly and help each other. That is how you learn fastest. How does the team work together here?',
      ],
    ],
    q: [
      [
        'Bis wann kann ich ___ einer Antwort rechnen?',
        'Коли мені чекати на відповідь?',
        'By when can I expect an answer?',
        'mit|auf|an|für',
        [
          'rechnen **mit** + Dativ: очікувати чогось.',
          'rechnen **mit** + dative: to expect something.',
          'rechnen **mit** + Dativ: etwas erwarten.',
        ],
      ],
      [
        'Können Sie mir sagen, wie viele Personen im Team ___?',
        'Чи можете Ви сказати, скільки людей працює в команді?',
        'Can you tell me how many people work in the team?',
        'arbeiten|arbeiten sie|zu arbeiten|gearbeitet',
        [
          'Непряме питання: відмінюване дієслово в самому кінці.',
          'Indirect question: the conjugated verb goes to the very end.',
          'Indirekte Frage: Das konjugierte Verb steht ganz am Ende.',
        ],
      ],
      [
        'Wie ___ die Einarbeitung ab?',
        'Як відбувається введення в роботу?',
        'How does the induction work?',
        'läuft|macht|kommt|steht',
        [
          '**ablaufen**: відбуватися крок за кроком. Префікс ab у кінці.',
          '**ablaufen**: to proceed step by step. The prefix ab goes to the end.',
          '**ablaufen**: Schritt für Schritt passieren. Die Vorsilbe ab steht am Ende.',
        ],
      ],
      [
        '„Haben Sie noch Fragen?“ Welche Reaktion ist die beste?',
        '«Чи маєте Ви ще питання?» Яка реакція найкраща?',
        '“Do you have any questions?” Which reaction is best?',
        'Ja, gern. Wie sieht ein typischer Arbeitstag in der Abteilung aus?|Nein, ich glaube, alles ist klar. Dann gehe ich jetzt.|Ja: Wie viele Urlaubstage habe ich und wann kann ich sie nehmen?|Ja, eine Frage: Was macht Ihre Firma eigentlich genau?',
        [
          'Питання про роботу показує інтерес. Без питань ти здаєшся байдужим, відпустка першою справляє дивне враження, а про фірму треба знати заздалегідь.',
          'A question about the work shows interest. No questions looks indifferent, starting with holidays looks odd, and you should already know what the company does.',
          'Eine Frage zur Arbeit zeigt Interesse. Keine Frage wirkt gleichgültig, Urlaub als erste Frage ungünstig, und was die Firma macht, solltest du schon wissen.',
        ],
      ],
      [
        'Mich würde interessieren, ___ es Schichtarbeit gibt.',
        'Мені цікаво, чи є позмінна робота.',
        'I would be interested to know whether there is shift work.',
        'ob|dass|denn|als',
        [
          'Питання з відповіддю «так» чи «ні» стає непрямим через **ob**.',
          'A yes-or-no question becomes indirect with **ob**.',
          'Eine Ja-Nein-Frage wird mit **ob** indirekt.',
        ],
      ],
      [
        'Welche Möglichkeiten ___ Weiterbildung gibt es?',
        'Які є можливості підвищити кваліфікацію?',
        'What training opportunities are there?',
        'zur|beim|um|vom',
        [
          'Möglichkeiten **zu** + Dativ: zur Weiterbildung, zum Aufstieg.',
          'Möglichkeiten **zu** + dative: zur Weiterbildung, zum Aufstieg.',
          'Möglichkeiten **zu** + Dativ: zur Weiterbildung, zum Aufstieg.',
        ],
      ],
      [
        'Wie ___ ein typischer Arbeitstag aus?',
        'Який вигляд має звичайний робочий день?',
        'What does a typical working day look like?',
        'sieht|zeigt|macht|lässt',
        [
          '**aussehen**: мати вигляд. Префікс aus у кінці.',
          '**aussehen**: to look like. The prefix aus goes to the end.',
          '**aussehen**: trennbar, die Vorsilbe aus steht am Ende.',
        ],
      ],
      [
        'Wie geht es nach dem Gespräch ___?',
        'Що буде після розмови?',
        'What happens after the interview?',
        'weiter|weit|vorbei|hinaus',
        [
          '**Wie geht es weiter?** Так питають про наступний крок.',
          '**Wie geht es weiter?** This is how you ask about the next step.',
          '**Wie geht es weiter?** So fragt man nach dem nächsten Schritt.',
        ],
      ],
    ],
  },
  {
    id: 'jcall',
    n: 'Telefonat mit dem Recruiter',
    tr: ['Телефонна розмова з рекрутером', 'Phone call with a recruiter'],
    sub: ['Почати, перепитати, домовитися', 'Starting, asking again, arranging', 'Beginnen, nachfragen, vereinbaren'],
    p: [
      'По телефону не видно обличчя, тож рятують готові фрази. Назви своє імʼя, **не бійся перепитати** й попроси **записати домовленість у листі**. Якщо незручно говорити, запропонуй передзвонити.',
      'On the phone you cannot see a face, so ready phrases help. Say your name, **do not be afraid to ask again**, and ask to **have the appointment confirmed by e-mail**. If it is a bad moment, offer to call back.',
      'Am Telefon sieht man kein Gesicht, da helfen fertige Sätze. Nenne deinen Namen, **frag ruhig nach** und bitte um eine **Bestätigung per E-Mail**. Wenn es gerade nicht passt, biete einen Rückruf an.',
    ],
    f: [
      ['Guten Tag, hier spricht Anna Berger.', 'Добрий день, це Анна Бергер.', 'Hello, this is Anna Berger speaking.'],
      ['Sie hatten versucht, mich zu erreichen.', 'Ви намагалися мені додзвонитися.', 'You tried to reach me.'],
      [
        'Ich bin gerade unterwegs. Kann ich Sie in einer Stunde zurückrufen?',
        'Я зараз у дорозі. Чи можу я передзвонити Вам за годину?',
        'I am on the go right now. Can I call you back in an hour?',
      ],
      ['Entschuldigung, die Verbindung ist schlecht.', 'Вибачте, поганий звʼязок.', 'Sorry, the connection is bad.'],
      [
        'Könnten Sie bitte etwas langsamer sprechen?',
        'Чи не могли б Ви говорити трохи повільніше?',
        'Could you please speak a little more slowly?',
      ],
      [
        'Könnten Sie mir den Termin bitte per E-Mail bestätigen?',
        'Чи не могли б Ви підтвердити зустріч листом?',
        'Could you please confirm the appointment by e-mail?',
      ],
      [
        'Vielen Dank für Ihren Anruf. Auf Wiederhören!',
        'Дуже дякую за дзвінок. До побачення!',
        'Thank you very much for your call. Goodbye!',
      ],
    ],
    a: [
      [
        'Guten Tag, hier spricht Anna Berger. Sie hatten versucht, mich zu erreichen.',
        'Добрий день, це Анна Бергер. Ви намагалися мені додзвонитися.',
        'Hello, this is Anna Berger. You tried to reach me.',
      ],
      [
        'Ja, ich habe weiterhin großes Interesse an der Stelle.',
        'Так, ця посада мене й далі дуже цікавить.',
        'Yes, I am still very interested in the position.',
      ],
      [
        'Donnerstag um zehn Uhr passt mir sehr gut.',
        'Четвер о десятій мені дуже зручно.',
        'Thursday at ten suits me very well.',
      ],
      [
        'Könnten Sie mir die Adresse bitte per E-Mail schicken?',
        'Чи не могли б Ви надіслати мені адресу листом?',
        'Could you please send me the address by e-mail?',
      ],
    ],
    tip: [
      'Повтори домовленість уголос: «Also am Donnerstag um zehn Uhr, richtig?» Так одразу видно, чи ти все зрозумів / зрозуміла.',
      'Repeat the arrangement aloud: “Also am Donnerstag um zehn Uhr, richtig?” That shows at once whether you got everything.',
      'Wiederhole den Termin laut: „Also am Donnerstag um zehn Uhr, richtig?“ So merkst du gleich, ob du alles verstanden hast.',
    ],
    warn: [
      'Не кажи «ja», якщо не зрозумів / зрозуміла. Краще: «Entschuldigung, das habe ich akustisch nicht verstanden».',
      'Do not say “ja” if you did not understand. Better: “Entschuldigung, das habe ich akustisch nicht verstanden”.',
      'Sag nicht „ja“, wenn du etwas nicht verstanden hast. Besser: „Entschuldigung, das habe ich akustisch nicht verstanden.“',
    ],
    r: [
      'Телефон: імʼя, причина, домовленість, підтвердження. **hier spricht**, **zurückrufen**, **per E-Mail**, **Auf Wiederhören**.',
      'Phone: name, reason, arrangement, confirmation. **hier spricht**, **zurückrufen**, **per E-Mail**, **Auf Wiederhören**.',
      'Telefon: Name, Grund, Termin, Bestätigung. **hier spricht**, **zurückrufen**, **per E-Mail**, **Auf Wiederhören**.',
    ],
    i: [
      [
        'Guten Tag, ich rufe wegen Ihrer Bewerbung an. Passt es gerade?',
        'Добрий день, телефоную щодо Вашої заявки. Зручно говорити?',
        'Hello, I am calling about your application. Is this a good time?',
        [
          'Подякуй за дзвінок. Скажи, чи зручно. Якщо ні, назви час.',
          'Thank them for calling. Say whether it is a good time. If not, name one.',
          'Bedank dich für den Anruf. Sag, ob es passt. Wenn nicht, nenne eine Uhrzeit.',
        ],
        'Guten Tag und vielen Dank für Ihren Anruf. Ich bin gerade unterwegs, und es ist sehr laut. Kann ich Sie heute um 15 Uhr zurückrufen?',
        'Добрий день і дуже дякую за дзвінок. Я зараз у дорозі, тут дуже гучно. Чи можу я передзвонити Вам сьогодні о 15:00?',
        'Hello, and thank you very much for calling. I am on the go right now and it is very loud. Can I call you back at 3 p.m. today?',
      ],
      [
        'Wir würden Sie gern persönlich kennenlernen. Haben Sie nächste Woche Zeit?',
        'Ми хотіли б познайомитися з Вами особисто. Чи маєте Ви час наступного тижня?',
        'We would like to meet you in person. Do you have time next week?',
        [
          'Подякуй. Назви день і час. Попроси підтвердження.',
          'Say thank you. Name a day and time. Ask for confirmation.',
          'Bedank dich. Nenne Tag und Uhrzeit. Bitte um eine Bestätigung.',
        ],
        'Vielen Dank für die Einladung, das freut mich sehr. Am Dienstag habe ich ab 14 Uhr Zeit. Könnten Sie mir den Termin und die Adresse bitte per E-Mail bestätigen?',
        'Дуже дякую за запрошення, мені дуже приємно. У вівторок я маю час після 14:00. Чи не могли б Ви підтвердити час і адресу листом?',
        'Thank you very much for the invitation, I am delighted. On Tuesday I am free from 2 p.m. Could you please confirm the appointment and the address by e-mail?',
      ],
    ],
    q: [
      [
        'Guten Tag, hier ___ Anna Berger.',
        'Добрий день, це Анна Бергер.',
        'Hello, this is Anna Berger speaking.',
        'spricht|sagt|redet|ruft',
        [
          'По телефону кажуть: hier **spricht** + імʼя, або просто hier ist.',
          'On the phone you say: hier **spricht** + name, or simply hier ist.',
          'Am Telefon sagt man: hier **spricht** + Name oder einfach hier ist.',
        ],
      ],
      [
        'Welche Verabschiedung passt speziell zum Telefon?',
        'Яке прощання властиве саме телефонній розмові?',
        'Which way of saying goodbye belongs to the phone?',
        'Auf Wiederhören!|Auf Wiedersehen!|Mach’s gut!|Schönen Gruß!',
        [
          'По телефону одне одного чують, а не бачать: Auf Wieder**hören**. Звучить формально.',
          'On the phone you hear each other instead of seeing: Auf Wieder**hören**. It sounds formal.',
          'Am Telefon hört man sich und sieht sich nicht: Auf Wieder**hören**. Das klingt förmlich.',
        ],
      ],
      [
        'Eine Recruiterin ruft an, aber du sitzt im vollen Bus. Was sagst du?',
        'Телефонує рекрутерка, а ти в повному автобусі. Що сказати?',
        'A recruiter calls, but you are on a crowded bus. What do you say?',
        'Vielen Dank für Ihren Anruf. Kann ich Sie in einer Stunde zurückrufen?|Jetzt geht es nicht. Rufen Sie bitte ein anderes Mal wieder an!|Ich höre Sie kaum, aber sprechen Sie einfach weiter, das geht schon.|Wer ist da? Woher haben Sie eigentlich meine Nummer?',
        [
          'Дякуєш і сам / сама пропонуєш час. Говорити там, де нічого не чути, ризиковано: пропустиш важливе.',
          'You say thank you and suggest a time yourself. Talking where you cannot hear is risky: you may miss something important.',
          'Du bedankst dich und schlägst selbst eine Zeit vor. Bei Lärm weiterzusprechen ist riskant: Du verpasst vielleicht etwas Wichtiges.',
        ],
      ],
      [
        'Könnten Sie bitte etwas langsamer ___?',
        'Чи не могли б Ви говорити трохи повільніше?',
        'Could you please speak a little more slowly?',
        'sprechen|gesprochen|zu sprechen|sprecht',
        [
          'Після könnten йде інфінітив без zu в кінці.',
          'After könnten comes an infinitive without zu, at the end.',
          'Nach könnten steht der Infinitiv ohne zu am Ende.',
        ],
      ],
      [
        'Ich rufe ___ Ihrer Stellenanzeige an.',
        'Я телефоную з приводу Вашого оголошення.',
        'I am calling about your job advert.',
        'wegen|für|um|durch',
        [
          'Причина дзвінка: **wegen** + Genitiv, wegen Ihrer Anzeige.',
          'Reason for the call: **wegen** + genitive, wegen Ihrer Anzeige.',
          'Grund des Anrufs: **wegen** + Genitiv, wegen Ihrer Anzeige.',
        ],
      ],
      [
        'Könnten Sie mir den Termin bitte ___ E-Mail bestätigen?',
        'Чи не могли б Ви підтвердити зустріч листом?',
        'Could you please confirm the appointment by e-mail?',
        'per|im|aus|bei',
        [
          'Засіб звʼязку без артикля: **per** E-Mail, per Post.',
          'Means of communication without an article: **per** E-Mail, per Post.',
          'Kommunikationsweg ohne Artikel: **per** E-Mail, per Post.',
        ],
      ],
      [
        'Sie ___ versucht, mich zu erreichen.',
        'Ви намагалися мені додзвонитися.',
        'You tried to reach me.',
        'hatten|waren|wurden|sind',
        [
          'versuchen утворює минулий час із **haben**: Sie hatten versucht.',
          'versuchen forms the past with **haben**: Sie hatten versucht.',
          'versuchen bildet die Vergangenheit mit **haben**: Sie hatten versucht.',
        ],
      ],
      [
        'Der Termin am Dienstag ___ mir sehr gut.',
        'Зустріч у вівторок мені дуже зручна.',
        'The appointment on Tuesday suits me very well.',
        'passt|macht|kommt|nimmt',
        [
          'passen + Dativ: der Termin **passt** mir.',
          'passen + dative: der Termin **passt** mir.',
          'passen + Dativ: der Termin **passt** mir.',
        ],
      ],
    ],
  },
];

// theory chapters in the common format, see data/theory/theory-b1a.js
window.TH.job = window.JOB.map((x) => ({
  id: x.id,
  n: [...x.tr, x.n],
  sub: x.sub,
  go: [x.id],
  b: [
    ['p', x.p],
    ['h', ['Готові фрази', 'Ready phrases', 'Fertige Sätze']],
    ['say', x.f],
    ['h', ['Зразок відповіді', 'Sample answer', 'Musterantwort']],
    ['say', x.a],
    ['tip', x.tip],
    ['warn', x.warn],
  ],
}));
