/**
 * Applications with free AI: eight steps, each with an explanation, ready prompts and points to check.
 * Sources and check dates: docs/job-research.md (checked on 2027-01-02). The app only shows text and copies it: it sends nothing.
 *
 * Step: {id, n name, s short text, b blocks as in data/guides/prep.js, q prompts [German text, explanation], c points to check,
 *   l links}. Texts are [Ukrainian, English, German]. A point is [id, text]; the id is saved in the progress (P.jk): never rename it.
 * Square brackets in a prompt mark the places the learner fills in. All people and companies are invented.
 */
window.JOB_AI = [
  {
    id: 'privacy',
    n: ['Спершу приватність', 'Privacy first', 'Zuerst der Datenschutz'],
    s: [
      'Чого не писати в чат і як вимкнути навчання',
      'What to keep out of the chat and how to switch off training',
      'Was nicht in den Chat gehört und wie du das Training abschaltest',
    ],
    b: [
      [
        'warn',
        [
          'Вставити в чат увесь Lebenslauf. Не пиши туди **імʼя, адресу, дату народження, телефон, пошту, назви фірм і шкіл**. Фото, дипломи й чужі дані теж не завантажуй.',
          'Pasting your whole CV into the chat. Leave out your **name, address, date of birth, phone, e-mail, names of companies and schools**. Do not upload photos, certificates or other people’s data either.',
          'Den ganzen Lebenslauf in den Chat kopieren. Lass **Name, Adresse, Geburtsdatum, Telefon, E-Mail, Namen von Firmen und Schulen** weg. Lade auch keine Fotos, Zeugnisse und Daten anderer hoch.',
        ],
      ],
      [
        'p',
        [
          'Пиши замість них заміну: «Max Mustermann», «Firma A», «Stadt B». Справжні дані впишеш у готовий файл на своєму компʼютері.',
          'Use placeholders instead: “Max Mustermann”, “Firma A”, “Stadt B”. Put your real data into the finished file on your own computer.',
          'Nimm Platzhalter: „Max Mustermann“, „Firma A“, „Stadt B“. Deine echten Daten trägst du erst in die fertige Datei auf deinem Computer ein.',
        ],
      ],
      [
        'p',
        [
          'Підійде будь-який безкоштовний чат. Ось три приклади й де в них вимкнути навчання на твоїх розмовах. Назви кнопок можуть змінитися, безкоштовні ліміти теж.',
          'Any free chat will do. Here are three examples and where to switch off training on your conversations. Button names may change, and so may the free limits.',
          'Jeder kostenlose Chat ist geeignet. Hier sind drei Beispiele und wo du das Training mit deinen Gesprächen abschaltest. Namen von Knöpfen und kostenlose Limits können sich ändern.',
        ],
      ],
      [
        'ul',
        [
          [
            '**ChatGPT:** Settings, Data controls, вимкни «Improve the model for everyone».',
            '**ChatGPT:** Settings, Data controls, switch off “Improve the model for everyone”.',
            '**ChatGPT:** Settings, Data controls, „Improve the model for everyone“ ausschalten.',
          ],
          [
            '**Gemini:** вимкни «Gemini History». Чати все одно певний час зберігаються.',
            '**Gemini:** switch off “Gemini History”. Chats are still kept for a while.',
            '**Gemini:** „Gemini History“ ausschalten. Chats bleiben trotzdem eine Zeit lang gespeichert.',
          ],
          [
            '**Mistral (Vibe):** у застосунку Settings, Data & Account Controls, вимкни «Enable data sharing».',
            '**Mistral (Vibe):** in the app Settings, Data & Account Controls, switch off “Enable data sharing”.',
            '**Mistral (Vibe):** in der App Settings, Data & Account Controls, „Enable data sharing“ ausschalten.',
          ],
        ],
      ],
    ],
    c: [
      [
        'ai-off',
        [
          'Я вимкнув / вимкнула навчання на моїх розмовах.',
          'I have switched off training on my conversations.',
          'Ich habe das Training mit meinen Gesprächen ausgeschaltet.',
        ],
      ],
      [
        'ai-names',
        [
          'Я знаю, які дані не пишу в чат.',
          'I know which data I keep out of the chat.',
          'Ich weiß, welche Daten ich nicht in den Chat schreibe.',
        ],
      ],
    ],
    l: [
      [
        ['Поради Агентства з праці', 'Advice from the employment agency', 'Tipps der Agentur für Arbeit'],
        ['Як подаватися за допомогою ШІ', 'Applying with the help of AI', 'Bewerben mit KI'],
        'https://www.arbeitsagentur.de/bildung/bewerbung/bewerben-mit-ki',
      ],
      [
        ['Поради захисту споживачів', 'Advice from the consumer centre', 'Tipps der Verbraucherzentrale'],
        ['Чат-боти й твої дані', 'Chatbots and your data', 'Chatbots und deine Daten'],
        'https://www.verbraucherzentrale.de/wissen/digitale-welt/apps-und-software/kichatbots-im-ueberblick-was-sie-ueber-chatgpt-gemini-copilot-wissen-sollten-89125',
      ],
    ],
  },
  {
    id: 'profile',
    n: ['Твій профіль без імен', 'Your profile without names', 'Dein Profil ohne Namen'],
    s: [
      'Один текст, з якого робиш усі заявки',
      'One text for all your applications',
      'Ein Text für alle Bewerbungen',
    ],
    b: [
      [
        'p',
        [
          'Дай ШІ розпитати тебе про досвід. Відповідай правду, можна українською. Готовий профіль збережи у файл на компʼютері: він знадобиться для кожної заявки.',
          'Let the AI ask you about your experience. Answer truthfully, in your own language if you like. Save the finished profile in a file on your computer: you need it for every application.',
          'Lass dich von der KI zu deiner Erfahrung befragen. Antworte ehrlich, gern in deiner Sprache. Speichere das fertige Profil in einer Datei auf deinem Computer: Du brauchst es für jede Bewerbung.',
        ],
      ],
    ],
    q: [
      [
        'Du hilfst mir, ein berufliches Profil zu schreiben. Stell mir nacheinander Fragen zu Ausbildung, Arbeit, Aufgaben, Ergebnissen, Sprachen und Programmen. Immer nur eine Frage. Ich antworte vielleicht auf Ukrainisch. Frag nach, wenn etwas unklar ist. Ich nenne keine Namen: Schreib „Firma A“, „Schule B“. Schreib am Ende ein Profil auf Deutsch in Stichpunkten. Nimm nur, was ich gesagt habe. Erfinde nichts.',
        [
          'ШІ ставить по одному запитанню, а тоді складає твій профіль німецькою без назв і вигадок.',
          'The AI asks one question at a time and then writes your profile in German, without names or inventions.',
          'Die KI stellt eine Frage nach der anderen und schreibt dann dein Profil ohne Namen und ohne Erfundenes.',
        ],
      ],
    ],
    c: [
      [
        'ai-true',
        [
          'У профілі лише те, що я справді робив / робила.',
          'The profile contains only what I have really done.',
          'Im Profil steht nur, was ich wirklich gemacht habe.',
        ],
      ],
      [
        'ai-saved',
        ['Профіль збережено на моєму компʼютері.', 'The profile is saved on my computer.', 'Das Profil ist auf meinem Computer gespeichert.'],
      ],
    ],
  },
  {
    id: 'advert',
    n: ['Розібрати оголошення', 'Read the advert', 'Die Anzeige verstehen'],
    s: ['Що обовʼязково, а що лише бажано', 'What is required and what is a plus', 'Was muss sein, was ist nur gewünscht'],
    b: [
      [
        'p',
        [
          'Скопіюй текст оголошення. Прибери з нього імʼя, телефон і пошту контактної особи. Встав у чат разом із запитом.',
          'Copy the text of the advert. Remove the name, phone and e-mail of the contact person. Paste it into the chat together with the prompt.',
          'Kopier den Text der Anzeige. Entferne Name, Telefon und E-Mail der Ansprechperson. Füg ihn zusammen mit dem Prompt in den Chat ein.',
        ],
      ],
    ],
    q: [
      [
        'Lies die Stellenanzeige unten. Mach drei Listen: 1. Was ist Pflicht? 2. Was ist nur gewünscht? 3. Was ist unklar? Zitiere zu jedem Punkt die Stelle aus der Anzeige. Erfinde nichts. Stellenanzeige: [Text ohne Namen und Kontaktdaten]',
        [
          'Просиш три списки: обовʼязкове, бажане, незрозуміле. До кожного пункту ШІ наводить цитату.',
          'You ask for three lists: required, a plus, unclear. The AI quotes the advert for each point.',
          'Du bittest um drei Listen: Pflicht, gewünscht, unklar. Zu jedem Punkt zitiert die KI die Anzeige.',
        ],
      ],
      [
        'Vergleiche die Anzeige mit meinem Profil. Welche Anforderungen erfülle ich, mit welchem Beispiel? Welche erfülle ich nicht? Sei ehrlich und mach mein Profil nicht besser, als es ist. Profil: [dein Profil ohne Namen]',
        [
          'ШІ порівнює оголошення з твоїм профілем і чесно каже, чого бракує.',
          'The AI compares the advert with your profile and says honestly what is missing.',
          'Die KI vergleicht die Anzeige mit deinem Profil und sagt ehrlich, was fehlt.',
        ],
      ],
    ],
    c: [
      [
        'ai-quote',
        [
          'Кожна цитата справді є в оголошенні.',
          'Every quotation is really in the advert.',
          'Jedes Zitat steht wirklich in der Anzeige.',
        ],
      ],
      [
        'ai-way',
        [
          'Я знаю, як вони хочуть отримати заявку й до якого дня.',
          'I know how they want to receive the application and by when.',
          'Ich weiß, wie und bis wann sie die Bewerbung haben wollen.',
        ],
      ],
    ],
  },
  {
    id: 'write',
    n: ['Anschreiben і Lebenslauf', 'Cover letter and CV', 'Anschreiben und Lebenslauf'],
    s: ['Чернетка саме під це місце', 'A draft for this very job', 'Ein Entwurf für genau diese Stelle'],
    b: [
      [
        'p',
        [
          'Продовжуй у тому самому чаті, де вже є оголошення й профіль. Проси короткий текст простими словами: на співбесіді ти маєш уміти все це сказати сам / сама. Потім перепиши кілька речень по-своєму.',
          'Stay in the chat that already has the advert and your profile. Ask for a short text in plain words: you must be able to say all of it yourself in the interview. Then rewrite some sentences in your own way.',
          'Bleib in dem Chat, in dem Anzeige und Profil schon stehen. Bitte um einen kurzen Text in einfachen Worten: Im Gespräch musst du das alles selbst sagen können. Schreib danach einige Sätze um, wie du sie sagen würdest.',
        ],
      ],
      [
        'tip',
        [
          'Для Lebenslauf вистачить простої таблиці в одну колонку. Програми фірм погано читають колонки й картинки.',
          'A plain table in one column is enough for the CV. Company software reads columns and graphics badly.',
          'Für den Lebenslauf reicht eine schlichte Tabelle in einer Spalte. Programme der Firmen lesen Spalten und Grafiken schlecht.',
        ],
      ],
    ],
    q: [
      [
        'Schreib ein Anschreiben für die Stelle oben, höchstens 200 Wörter, in einfachem, höflichem Deutsch. Nimm zwei Anforderungen aus der Anzeige und zu jeder ein Beispiel aus meinem Profil. Keine Floskeln wie „hochmotiviert“ oder „teamfähig“ ohne Beispiel. Benutze Platzhalter für Namen und Adressen. Wenn dir eine Angabe fehlt, frag mich.',
        [
          'Просиш короткий лист: дві вимоги, два твої приклади, без порожніх слів.',
          'You ask for a short letter: two requirements, two examples of yours, no empty words.',
          'Du bittest um ein kurzes Anschreiben: zwei Anforderungen, zwei Beispiele von dir, keine leeren Wörter.',
        ],
      ],
      [
        'Ordne mein Profil als tabellarischen Lebenslauf für diese Stelle. Die letzte Stelle steht zuerst. Zu jeder Stelle zwei bis drei Aufgaben, die zur Anzeige passen. Ändere keine Zeiten und keine Aufgaben. Markiere Lücken mit [FEHLT].',
        [
          'ШІ впорядковує твій досвід у таблицю й позначає, де чогось бракує.',
          'The AI arranges your experience as a table and marks where something is missing.',
          'Die KI ordnet deine Erfahrung als Tabelle und markiert, wo etwas fehlt.',
        ],
      ],
    ],
    c: [
      [
        'ai-own',
        [
          'Кожне речення я можу пояснити німецькою.',
          'I can explain every sentence in German.',
          'Ich kann jeden Satz auf Deutsch erklären.',
        ],
      ],
    ],
  },
  {
    id: 'facts',
    n: ['Знайти вигадане', 'Find what is invented', 'Erfundenes finden'],
    s: ['Перевірка фактів перед відправкою', 'Checking the facts before sending', 'Fakten prüfen vor dem Abschicken'],
    b: [
      [
        'p',
        [
          'ШІ часом додає те, чого ти не казав / не казала: зайвий рік досвіду, програму, сертифікат. За заявку відповідаєш ти, тож порівняй усе з профілем.',
          'AI sometimes adds things you never said: an extra year of experience, a program, a certificate. You are responsible for the application, so compare everything with your profile.',
          'KI fügt manchmal etwas hinzu, das du nie gesagt hast: ein Jahr Erfahrung, ein Programm, ein Zertifikat. Für die Bewerbung bist du verantwortlich, also vergleich alles mit deinem Profil.',
        ],
      ],
    ],
    q: [
      [
        'Prüfe deinen Text Satz für Satz. Mach eine Tabelle: Satz, Beleg aus meinem Profil oder aus der Anzeige, ja oder nein. Markiere alles, was ich nicht gesagt habe. Verbessere noch nichts.',
        [
          'ШІ сам шукає речення без підтвердження. Це допомагає, але твоєї перевірки не замінює.',
          'The AI looks for sentences without proof. This helps, but it does not replace your own check.',
          'Die KI sucht selbst nach Sätzen ohne Beleg. Das hilft, ersetzt aber deine eigene Prüfung nicht.',
        ],
      ],
    ],
    c: [
      [
        'ai-dates',
        [
          'Дати, посади й рівень мови збігаються з моїми документами.',
          'Dates, job titles and language level match my documents.',
          'Daten, Positionen und Sprachniveau stimmen mit meinen Unterlagen überein.',
        ],
      ],
      [
        'ai-human',
        [
          'Текст прочитала людина, яка добре знає німецьку.',
          'Someone with good German has read the text.',
          'Jemand mit gutem Deutsch hat den Text gelesen.',
        ],
      ],
    ],
  },
  {
    id: 'send',
    n: ['Лист і PDF', 'The e-mail and the PDF', 'E-Mail und PDF'],
    s: ['Тема, короткий текст, назва файла', 'Subject, short text, file name', 'Betreff, kurzer Text, Dateiname'],
    b: [
      [
        'p',
        [
          'Тепер у файлі на компʼютері заміни «Max Mustermann» та інші заміни справжніми даними. Збережи все одним PDF. Якщо в оголошенні написано інакше, роби, як там.',
          'Now replace “Max Mustermann” and the other placeholders with your real data in the file on your computer. Save everything as one PDF. If the advert says otherwise, follow the advert.',
          'Ersetz jetzt in der Datei auf deinem Computer „Max Mustermann“ und die anderen Platzhalter durch deine echten Daten. Speichere alles als ein PDF. Steht in der Anzeige etwas anderes, halte dich daran.',
        ],
      ],
      [
        'say',
        [
          [
            'Betreff: Bewerbung um die Stelle im Lager, Referenznummer 1234',
            'Тема: Заявка на місце на складі, номер 1234',
            'Subject: Application for the warehouse job, reference 1234',
          ],
          [
            'Sehr geehrte Damen und Herren, anbei erhalten Sie meine Bewerbung als PDF.',
            'Шановні пані й панове, надсилаю Вам свою заявку у форматі PDF.',
            'Dear Sir or Madam, please find my application attached as a PDF.',
          ],
          [
            'Ich freue mich auf Ihre Rückmeldung.',
            'Радо чекатиму на Вашу відповідь.',
            'I look forward to your reply.',
          ],
          ['Mit freundlichen Grüßen', 'З повагою', 'Kind regards'],
        ],
      ],
      [
        'tip',
        [
          'Назва файла: «Bewerbung_Mustermann_Lager.pdf», тільки зі своїм прізвищем. Кожній фірмі надсилай окремий лист.',
          'File name: “Bewerbung_Mustermann_Lager.pdf”, but with your own surname. Send each company its own e-mail.',
          'Dateiname: „Bewerbung_Mustermann_Lager.pdf“, aber mit deinem Nachnamen. Schick jeder Firma eine eigene E-Mail.',
        ],
      ],
    ],
    c: [
      [
        'ai-noplace',
        [
          'У PDF не лишилося «Mustermann», «Firma A» чи [FEHLT].',
          'No “Mustermann”, “Firma A” or [FEHLT] is left in the PDF.',
          'Im PDF steht nirgends mehr „Mustermann“, „Firma A“ oder [FEHLT].',
        ],
      ],
      [
        'ai-right',
        [
          'Назва фірми, адреса пошти й вкладення правильні.',
          'The company name, the e-mail address and the attachment are correct.',
          'Firmenname, E-Mail-Adresse und Anhang stimmen.',
        ],
      ],
    ],
  },
  {
    id: 'track',
    n: ['Список заявок і нагадування', 'Your list and a reminder', 'Liste und Nachfrage'],
    s: ['Кому, коли, що відповіли', 'To whom, when, what they answered', 'An wen, wann, welche Antwort'],
    b: [
      [
        'p',
        [
          'Веди просту таблицю в себе: у зошиті або в будь-якій програмі для таблиць. Вистачить пʼяти колонок.',
          'Keep a simple table of your own: in a notebook or any spreadsheet program. Five columns are enough.',
          'Führ eine einfache Tabelle für dich: im Heft oder in einem Tabellenprogramm. Fünf Spalten reichen.',
        ],
      ],
      [
        'ul',
        [
          ['Фірма й посада', 'Company and job', 'Firma und Stelle'],
          ['Коли й куди надіслано', 'When and where you sent it', 'Wann und wohin geschickt'],
          [
            'Посилання або збережене оголошення: сторінку можуть видалити',
            'Link or a saved copy of the advert: the page may disappear',
            'Link oder gespeicherte Anzeige: Die Seite kann verschwinden',
          ],
          ['Відповідь', 'Answer', 'Antwort'],
          ['Наступний крок і дата', 'Next step and date', 'Nächster Schritt und Datum'],
        ],
      ],
      [
        'p',
        [
          'Немає відповіді? Якщо в оголошенні не вказано іншого, приблизно за два тижні ввічливо нагадай про себе. Один раз.',
          'No answer? Unless the advert says otherwise, send a polite reminder after about two weeks. Once.',
          'Keine Antwort? Wenn in der Anzeige nichts anderes steht, frag nach etwa zwei Wochen höflich nach. Einmal.',
        ],
      ],
      [
        'say',
        [
          [
            'Guten Tag, am 4. Mai habe ich mich bei Ihnen beworben. Können Sie mir sagen, wie der Stand ist?',
            'Добрий день, 4 травня я надіслав / надіслала Вам заявку. Чи можете Ви сказати, на якому вона етапі?',
            'Hello, I applied to you on 4 May. Could you tell me how things stand?',
          ],
        ],
      ],
    ],
    c: [
      ['ai-list', ['Таблиця заявок готова.', 'My table of applications is ready.', 'Meine Bewerbungsliste ist fertig.']],
    ],
  },
  {
    id: 'practice',
    n: ['Репетиція співбесіди', 'Practise the interview', 'Das Gespräch üben'],
    s: ['ШІ питає по одному запитанню', 'The AI asks one question at a time', 'Die KI stellt eine Frage nach der anderen'],
    b: [
      [
        'p',
        [
          'Продовжуй у тому самому чаті. Відповідай уголос, а потім запиши відповідь у чат. Без імен і назв фірм. Для запитань із цього рівня є «Пробна співбесіда» в застосунку.',
          'Stay in the same chat. Answer aloud, then type your answer into the chat. No names, no companies. For questions from this level there is the “Mock interview” in the app.',
          'Bleib im selben Chat. Antworte laut und schreib die Antwort dann in den Chat. Ohne Namen und Firmen. Für Fragen aus diesem Niveau gibt es das „Probegespräch“ in der App.',
        ],
      ],
    ],
    q: [
      [
        'Du führst mit mir ein Vorstellungsgespräch für die Stelle oben. Sprich mich mit „Sie“ an. Stell immer nur eine Frage und warte auf meine Antwort. Sag mir nach jeder Antwort kurz: Was war gut? Was war unklar? Welchen Satz kann ich auf Niveau B2 natürlicher sagen? Stell insgesamt acht Fragen, davon drei zum Fach.',
        [
          'ШІ грає роботодавця: вісім запитань, після кожної відповіді короткий відгук.',
          'The AI plays the employer: eight questions, with short feedback after each answer.',
          'Die KI spielt den Arbeitgeber: acht Fragen und nach jeder Antwort eine kurze Rückmeldung.',
        ],
      ],
    ],
    c: [
      [
        'ai-aloud',
        [
          'Я відповів / відповіла вголос на всі запитання.',
          'I have answered all the questions aloud.',
          'Ich habe alle Fragen laut beantwortet.',
        ],
      ],
    ],
  },
];
