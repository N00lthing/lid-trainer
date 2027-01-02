/**
 * Fields of work of the level "Jobsuche": what to prepare in eight fields, in five stages each.
 * Facts with their sources and check dates: docs/job-research.md (checked on 2027-01-02). General information, no legal advice.
 *
 * JOB_ITEMS: points of the checklists, id -> [Ukrainian, English, German]. The id is saved in the progress (P.jk), so never
 *   rename one; a point used in several fields is ticked once for all of them.
 * JOB_LINKS: official pages, id -> [title, text, address].
 * JOB_STAGES: the stages every field has: {n name, m points that are needed, b points that help, say phrases, l links}.
 * JOB_TRACKS: {id, n name, s examples, p is a licence needed, g five stages: additions to JOB_STAGES, q interview questions}.
 * Phrases and questions are [German, Ukrainian, English]. All people and companies are invented.
 */
window.JOB_ITEMS = {
  /* 1. permission and recognition */
  finder: [
    'Знайди свою професію в Anerkennungs-Finder. Там видно, чи потрібен дозвіл і хто його дає.',
    'Look up your occupation in the Recognition Finder. It shows whether you need a licence and who grants it.',
    'Such deinen Beruf im Anerkennungs-Finder. Dort siehst du, ob du eine Erlaubnis brauchst und wer sie gibt.',
  ],
  title: [
    'Перевір, що написано про роботу у твоєму дозволі на проживання.',
    'Check what your residence title says about work.',
    'Prüf, was in deinem Aufenthaltstitel zur Arbeit steht.',
  ],
  stateoffice: [
    'Подай заяву на визнання до установи тієї землі, де хочеш працювати.',
    'Apply for recognition at the office of the state where you want to work.',
    'Stell den Antrag auf Anerkennung bei der Behörde des Landes, in dem du arbeiten willst.',
  ],
  statelang: [
    'Спитай там, який рівень німецької потрібен і який сертифікат приймають.',
    'Ask there which level of German you need and which certificate they accept.',
    'Frag dort, welches Deutschniveau nötig ist und welches Zertifikat gilt.',
  ],
  caregap: [
    'Якщо диплом визнали не повністю, обери сам / сама: іспит (Kenntnisprüfung) чи навчання на робочому місці (Anpassungslehrgang).',
    'If your training is not fully recognised, you choose: a knowledge test (Kenntnisprüfung) or an adaptation course (Anpassungslehrgang).',
    'Wird deine Ausbildung nicht ganz anerkannt, wählst du selbst: Kenntnisprüfung oder Anpassungslehrgang.',
  ],
  helper: [
    'Спитай роботодавця, чи можна почати помічником / помічницею, поки триває визнання.',
    'Ask the employer whether you can start as an assistant while the recognition is under way.',
    'Frag den Arbeitgeber, ob du während der Anerkennung als Hilfskraft anfangen kannst.',
  ],
  hwk: [
    'Виріши, чи порівнювати диплом у Handwerkskammer. Це добровільно, але роботодавцю так зрозуміліше.',
    'Decide whether to have your training compared by the Handwerkskammer. It is voluntary, but it helps employers understand it.',
    'Entscheide, ob du deinen Abschluss bei der Handwerkskammer vergleichen lässt. Das ist freiwillig, hilft aber dem Arbeitgeber.',
  ],
  ownshop: [
    'Хочеш власну справу? Спершу спитай у Handwerkskammer про Handwerksrolle.',
    'Do you want your own business? Ask the Handwerkskammer about the Handwerksrolle first.',
    'Du willst dich selbstständig machen? Frag zuerst bei der Handwerkskammer nach der Handwerksrolle.',
  ],
  fosa: [
    'Виріши, чи порівнювати диплом через IHK FOSA. Це добровільно.',
    'Decide whether to have your training compared by IHK FOSA. It is voluntary.',
    'Entscheide, ob du deinen Abschluss bei der IHK FOSA vergleichen lässt. Das ist freiwillig.',
  ],
  licence: [
    'Потрібне авто? Спитай у Führerscheinstelle, чи треба обміняти твої права.',
    'Do you need to drive? Ask the driving licence office whether you have to exchange your licence.',
    'Musst du fahren? Frag bei der Führerscheinstelle, ob du deinen Führerschein umschreiben musst.',
  ],
  truck: [
    'Вантажівка чи автобус: крім прав потрібна кваліфікація водія (Berufskraftfahrerqualifikation).',
    'Lorry or bus: besides the licence you need the driver qualification (Berufskraftfahrerqualifikation).',
    'Lkw oder Bus: Neben dem Führerschein brauchst du die Berufskraftfahrerqualifikation.',
  ],
  health: [
    'Працюватимеш із продуктами? Запишися в Gesundheitsamt на інструктаж до першого дня.',
    'Will you work with food? Book the instruction at the Gesundheitsamt before your first day.',
    'Arbeitest du mit Lebensmitteln? Mach vor dem ersten Tag einen Termin für die Belehrung beim Gesundheitsamt.',
  ],
  zab: [
    'Маєш диплом вишу? Знайди його в базі anabin або замов Zeugnisbewertung.',
    'Do you have a university degree? Look it up in the anabin database or order a Zeugnisbewertung.',
    'Hast du einen Hochschulabschluss? Such ihn in der Datenbank anabin oder beantrage eine Zeugnisbewertung.',
  ],
  engtitle: [
    'Звання «Ingenieur/in» захищене. Спитай палату своєї землі, перш ніж писати його в резюме.',
    'The title “Ingenieur/in” is protected. Ask the chamber of your state before you put it in your CV.',
    'Die Bezeichnung „Ingenieur/in“ ist geschützt. Frag die Kammer deines Landes, bevor du sie in den Lebenslauf schreibst.',
  ],
  skills: [
    'Запиши свої технології й біля кожної приклад: що зробив / зробила саме ти.',
    'List your technologies with an example for each: what exactly did you do?',
    'Schreib deine Technologien auf und zu jeder ein Beispiel: Was hast genau du gemacht?',
  ],

  /* 2. papers */
  cv: [
    'Lebenslauf: таблиця в одну колонку, останнє місце роботи першим.',
    'CV (Lebenslauf): a table in one column, your latest job first.',
    'Lebenslauf: tabellarisch in einer Spalte, die letzte Stelle zuerst.',
  ],
  certs: [
    'Дипломи й свідоцтва разом із перекладом німецькою.',
    'Diplomas and certificates with a German translation.',
    'Zeugnisse und Abschlüsse mit deutscher Übersetzung.',
  ],
  onepdf: [
    'Один PDF з усіма документами й зрозумілою назвою файла.',
    'One PDF with all documents and a clear file name.',
    'Ein PDF mit allen Unterlagen und einem klaren Dateinamen.',
  ],
  reference: [
    'Arbeitszeugnis або інше підтвердження попередньої роботи.',
    'A reference (Arbeitszeugnis) or other proof of your previous work.',
    'Arbeitszeugnis oder ein anderer Nachweis über deine frühere Arbeit.',
  ],
  langcert: ['Мовний сертифікат.', 'A language certificate.', 'Sprachzertifikat.'],
  measles: [
    'Доказ щеплення від кору або імунітету, якщо ти народився / народилася після 1970 року.',
    'Proof of measles vaccination or immunity if you were born after 1970.',
    'Nachweis über Masernimpfung oder Immunität, wenn du nach 1970 geboren bist.',
  ],
  conduct: [
    'Erweitertes Führungszeugnis. Спитай роботодавця, коли його замовити.',
    'Extended certificate of conduct (erweitertes Führungszeugnis). Ask the employer when to order it.',
    'Erweitertes Führungszeugnis. Frag den Arbeitgeber, wann du es beantragen sollst.',
  ],
  workphotos: [
    'Фото своїх робіт. Без людей, адрес і номерів машин.',
    'Photos of your work, without people, addresses or number plates.',
    'Fotos deiner Arbeiten, ohne Personen, Adressen und Kennzeichen.',
  ],
  forklift: [
    'Staplerschein, якщо в оголошенні є навантажувач. Спитай, чи фірма оплатить курс.',
    'A forklift certificate (Staplerschein) if the advert mentions one. Ask whether the company pays for the course.',
    'Staplerschein, wenn in der Anzeige ein Stapler vorkommt. Frag, ob die Firma den Kurs bezahlt.',
  ],
  programs: [
    'Список програм, з якими ти працював / працювала, і твій рівень.',
    'A list of programs you have worked with and how well you know them.',
    'Liste der Programme, mit denen du gearbeitet hast, und wie gut du sie kennst.',
  ],
  deadline: [
    'Державна служба: усі папери з оголошення мають надійти до останнього дня подачі.',
    'Public service: every paper named in the advert must arrive by the closing date.',
    'Öffentlicher Dienst: Alle Unterlagen aus der Anzeige müssen bis zum Ende der Frist da sein.',
  ],
  projects: [
    'Два-три проєкти: завдання, твоя частина, результат.',
    'Two or three projects: the task, your part, the result.',
    'Zwei bis drei Projekte: Aufgabe, dein Anteil, Ergebnis.',
  ],
  secrets: [
    'Прибери з прикладів дані клієнтів і таємниці колишньої фірми.',
    'Remove customer data and secrets of your former company from your examples.',
    'Entferne Kundendaten und Geheimnisse der früheren Firma aus deinen Beispielen.',
  ],

  /* 3. searching and applying */
  adway: [
    'Знайди в оголошенні, як подаватися: пошта, сайт чи дзвінок.',
    'Find out from the advert how to apply: e-mail, website or phone.',
    'Such in der Anzeige, wie du dich bewerben sollst: E-Mail, Website oder Anruf.',
  ],
  search: [
    'Пошукай на сайті Агентства з праці й збережи вдалі оголошення.',
    'Search the job board of the employment agency and save good adverts.',
    'Such in der Jobsuche der Agentur für Arbeit und speichere passende Anzeigen.',
  ],
  tailored: [
    'Напиши Anschreiben саме під це місце: дві вимоги й твій приклад до кожної.',
    'Write a cover letter for this very job: two requirements and your example for each.',
    'Schreib das Anschreiben genau für diese Stelle: zwei Anforderungen und je ein Beispiel von dir.',
  ],
  applist: [
    'Веди список заявок: фірма, дата, що відповіли.',
    'Keep a list of applications: company, date, answer.',
    'Führ eine Liste deiner Bewerbungen: Firma, Datum, Antwort.',
  ],
  nearby: [
    'Подивися сторінки з вакансіями в закладах поруч, не лише великі сайти.',
    'Look at the job pages of places near you, not only at the big boards.',
    'Schau auf die Stellenseiten von Einrichtungen in deiner Nähe, nicht nur auf große Portale.',
  ],
  callfirm: [
    'Подзвони двом-трьом фірмам поруч і спитай, чи вони шукають людей.',
    'Call two or three companies near you and ask whether they are hiring.',
    'Ruf zwei oder drei Betriebe in der Nähe an und frag, ob sie jemanden suchen.',
  ],
  agency: [
    'Zeitarbeit: спитай, хто твій роботодавець, скільки платять і де ти працюватимеш.',
    'Temporary work (Zeitarbeit): ask who your employer is, what the pay is and where you will work.',
    'Zeitarbeit: Frag, wer dein Arbeitgeber ist, was du verdienst und wo du arbeitest.',
  ],
  walkin: [
    'Зайди особисто, коли там спокійно, і залиш Lebenslauf.',
    'Drop in when it is quiet and leave your CV.',
    'Geh zu einer ruhigen Zeit persönlich vorbei und gib deinen Lebenslauf ab.',
  ],
  interamt: [
    'Державна служба: переглянь Interamt і сайт свого міста.',
    'Public service: look at Interamt and your city’s website.',
    'Öffentlicher Dienst: Schau bei Interamt und auf der Website deiner Stadt.',
  ],
  profile: [
    'Онови професійний профіль в інтернеті, щоб він збігався з резюме.',
    'Update your professional profile online so that it matches your CV.',
    'Aktualisiere dein berufliches Profil im Netz, damit es zum Lebenslauf passt.',
  ],

  /* 4. selection and interview */
  intro: [
    'Розкажи про себе вголос за дві хвилини.',
    'Introduce yourself aloud in two minutes.',
    'Stell dich laut in zwei Minuten vor.',
  ],
  company: [
    'Прочитай сайт роботодавця й запиши, що тебе там зацікавило.',
    'Read the employer’s website and note what interests you there.',
    'Lies die Website des Arbeitgebers und notiere, was dich dort interessiert.',
  ],
  myquestions: [
    'Підготуй три свої запитання.',
    'Prepare three questions of your own.',
    'Bereite drei eigene Fragen vor.',
  ],
  hospit: [
    'Запросили на Hospitation? Дізнайся час, одяг і до кого звернутися.',
    'Invited to a Hospitation (a day of looking on)? Ask about the time, the clothes and whom to report to.',
    'Zur Hospitation eingeladen? Klär Uhrzeit, Kleidung und Ansprechperson.',
  ],
  trial: [
    'Перед Probearbeiten спитай письмово: скільки годин, чи платять, чи ти застрахований / застрахована.',
    'Before a trial day (Probearbeiten) ask in writing: how many hours, is it paid, are you insured?',
    'Vor dem Probearbeiten schriftlich klären: wie viele Stunden, ob bezahlt und ob du versichert bist.',
  ],
  benefits: [
    'Отримуєш допомогу? Перед пробним днем попередь Jobcenter або Агентство з праці.',
    'Do you receive benefits? Tell the Jobcenter or the employment agency before a trial day.',
    'Du bekommst Leistungen? Sag vor dem Probetag dem Jobcenter oder der Agentur für Arbeit Bescheid.',
  ],
  concept: [
    'Прочитай Konzept закладу: як там працюють із дітьми чи людьми.',
    'Read the concept (Konzept) of the place: how they work with children or people.',
    'Lies das Konzept der Einrichtung: Wie arbeitet sie mit Kindern oder Menschen?',
  ],
  structured: [
    'Державна служба: усім ставлять однакові запитання. Підготуй приклад до кожної вимоги з оголошення.',
    'Public service: everybody gets the same questions. Prepare an example for each requirement in the advert.',
    'Öffentlicher Dienst: Alle bekommen die gleichen Fragen. Bereite zu jeder Anforderung der Anzeige ein Beispiel vor.',
  ],
  roleplay: [
    'Прочитай запрошення: там має бути, чи чекає на тебе рольова гра або презентація.',
    'Read the invitation: it should say whether a role play or a presentation awaits you.',
    'Lies die Einladung: Dort steht, ob ein Rollenspiel oder eine Präsentation auf dich wartet.',
  ],
  testtask: [
    'Спитай заздалегідь, чи буде тестове завдання, яке саме і скільки на нього часу.',
    'Ask beforehand whether there is a test task, what kind and how much time you get.',
    'Frag vorher, ob es eine Testaufgabe gibt, welche und wie viel Zeit du hast.',
  ],
  explain: [
    'Поясни один свій проєкт так, щоб зрозуміла людина не з твоєї галузі.',
    'Explain one of your projects so that someone outside your field understands it.',
    'Erklär eines deiner Projekte so, dass es auch Fachfremde verstehen.',
  ],

  /* 5. contract and start */
  terms: [
    'Знайди в договорі: зарплата, години, відпустка, Probezeit, місце роботи.',
    'Find in the contract: pay, hours, holiday, probation (Probezeit), place of work.',
    'Such im Vertrag: Gehalt, Arbeitszeit, Urlaub, Probezeit, Arbeitsort.',
  ],
  notice: [
    'Перевір, за скільки тижнів треба попередити про звільнення. Під час Probezeit це зазвичай два тижні.',
    'Check the notice period. During probation it is usually two weeks.',
    'Prüf die Kündigungsfrist. In der Probezeit sind es meist zwei Wochen.',
  ],
  salary: [
    'Порівняй зарплату в Entgeltatlas.',
    'Compare the pay in the Entgeltatlas.',
    'Vergleich das Gehalt im Entgeltatlas.',
  ],
  time: [
    'Візьми договір додому й прочитай спокійно. Незрозуміле спитай письмово.',
    'Take the contract home and read it calmly. Ask in writing about anything unclear.',
    'Nimm den Vertrag mit nach Hause und lies ihn in Ruhe. Unklares frag schriftlich nach.',
  ],
  firstday: [
    'Підготуй на перший день: податковий номер, номер соціального страхування, назву страхової каси, IBAN.',
    'Have ready for the first day: tax ID, social insurance number, name of your health insurer, IBAN.',
    'Halt für den ersten Tag bereit: Steuer-ID, Sozialversicherungsnummer, Krankenkasse, IBAN.',
  ],
  shifts: [
    'Спитай про зміни: коли дають графік, чи є ночі й вихідні, яка за них доплата.',
    'Ask about shifts: when you get the roster, whether there are nights and weekends and what extra they pay.',
    'Frag nach den Schichten: Wann kommt der Dienstplan, gibt es Nächte und Wochenenden, welche Zuschläge?',
  ],
  paperwork: [
    'Дізнайся, чи підготовка й документація входять у робочий час.',
    'Find out whether preparation and paperwork count as working time.',
    'Klär, ob Vorbereitung und Dokumentation zur Arbeitszeit zählen.',
  ],
  tools: [
    'Спитай, хто платить за робочий одяг та інструмент і чи є виїзди.',
    'Ask who pays for work clothes and tools and whether you have to travel.',
    'Frag, wer Arbeitskleidung und Werkzeug bezahlt und ob es auf Montage geht.',
  ],
  homeoffice: [
    'Домовся про Homeoffice письмово: скільки днів і яка техніка.',
    'Agree on working from home in writing: how many days and which equipment.',
    'Vereinbare Homeoffice schriftlich: wie viele Tage und welche Technik.',
  ],
  grade: [
    'Державна служба: спитай про Entgeltgruppe і Stufe, від них залежить зарплата.',
    'Public service: ask about the pay group (Entgeltgruppe) and step (Stufe); they set your pay.',
    'Öffentlicher Dienst: Frag nach Entgeltgruppe und Stufe, davon hängt das Gehalt ab.',
  ],
  oncall: [
    'Спитай про чергування, понаднормові й чи можна мати власні проєкти.',
    'Ask about on-call duty, overtime and whether you may have projects of your own.',
    'Frag nach Bereitschaft, Überstunden und ob eigene Projekte erlaubt sind.',
  ],
  travel: [
    'Спитай про відрядження: як часто, куди й що оплачують.',
    'Ask about business trips: how often, where and what is paid.',
    'Frag nach Dienstreisen: wie oft, wohin und was bezahlt wird.',
  ],
};

window.JOB_LINKS = {
  finder: [
    ['Anerkennungs-Finder', 'Recognition Finder', 'Anerkennungs-Finder'],
    [
      'Знайди професію й установу, яка визнає диплом',
      'Find your occupation and the office that recognises it',
      'Beruf und zuständige Stelle finden',
    ],
    'https://www.anerkennung-in-deutschland.de/de/interest/finder/profession',
  ],
  recognition: [
    ['Як проходить визнання', 'How recognition works', 'So läuft die Anerkennung ab'],
    ['Офіційний портал Make it in Germany', 'Official portal Make it in Germany', 'Offizielles Portal Make it in Germany'],
    'https://www.make-it-in-germany.com/de/visum-anerkennung/anerkennung',
  ],
  nurse: [
    ['Закон про визнання в догляді', 'The law on recognition in nursing', 'Anerkennung in der Pflege: Gesetz'],
    ['§ 40 Pflegeberufegesetz', '§ 40 Pflegeberufegesetz', '§ 40 Pflegeberufegesetz'],
    'https://www.gesetze-im-internet.de/pflbg/__40.html',
  ],
  forklift: [
    ['Навантажувач: що потрібно', 'Forklifts: what you need', 'Gabelstapler: Das brauchst du'],
    ['Офіційний портал про визнання', 'Official portal on recognition', 'Offizielles Portal zur Anerkennung'],
    'https://www.anerkennung-in-deutschland.de/html/de/11533.php',
  ],
  fosa: [
    ['IHK FOSA українською', 'IHK FOSA in Ukrainian', 'IHK FOSA auf Ukrainisch'],
    [
      'Порівняння дипломів у торгівлі, готелях, офісі, техніці',
      'Comparing qualifications in trade, hotels, offices, technology',
      'Vergleich von Abschlüssen in Handel, Hotel, Büro, Technik',
    ],
    'https://www.ihk-fosa.de/ua/',
  ],
  applying: [
    ['Як подаватися в Німеччині', 'How to apply in Germany', 'So bewirbst du dich in Deutschland'],
    ['Папери, фото, співбесіда', 'Papers, photo, interview', 'Unterlagen, Foto, Gespräch'],
    'https://www.make-it-in-germany.com/de/arbeiten-in-deutschland/jobsuche-bewerbung/bewerbung',
  ],
  jobs: [
    ['Пошук роботи Агентства з праці', 'Job board of the employment agency', 'Jobsuche der Agentur für Arbeit'],
    ['Безкоштовно, без реєстрації', 'Free, no account needed', 'Kostenlos, ohne Anmeldung'],
    'https://www.arbeitsagentur.de/jobsuche/',
  ],
  interamt: [
    ['Interamt', 'Interamt', 'Interamt'],
    ['Вакансії державної служби', 'Jobs in the public service', 'Stellen im öffentlichen Dienst'],
    'https://interamt.de/',
  ],
  munich: [
    ['Як відбирають у міській службі', 'How a city selects its staff', 'So wählt eine Stadt aus'],
    ['Приклад Мюнхена', 'The example of Munich', 'Beispiel München'],
    'https://stadt.muenchen.de/infos/karriere-bewerbungsverfahren.html',
  ],
  pay: [
    ['Entgeltatlas', 'Entgeltatlas', 'Entgeltatlas'],
    ['Скільки платять за професією і регіоном', 'Pay by occupation and region', 'Gehälter nach Beruf und Region'],
    'https://web.arbeitsagentur.de/entgeltatlas/',
  ],
  terms: [
    ['Що роботодавець має дати письмово', 'What the employer must put in writing', 'Was der Arbeitgeber schriftlich geben muss'],
    ['§ 2 Nachweisgesetz', '§ 2 Nachweisgesetz', '§ 2 Nachweisgesetz'],
    'https://www.gesetze-im-internet.de/nachwg/__2.html',
  ],
  food: [
    ['Інструктаж для роботи з продуктами', 'Instruction for work with food', 'Belehrung für die Arbeit mit Lebensmitteln'],
    ['§ 43 Infektionsschutzgesetz', '§ 43 Infektionsschutzgesetz', '§ 43 Infektionsschutzgesetz'],
    'https://www.gesetze-im-internet.de/ifsg/__43.html',
  ],
};

window.JOB_STAGES = [
  {
    n: ['Дозвіл і визнання', 'Licence and recognition', 'Erlaubnis und Anerkennung'],
    m: ['finder', 'title'],
    b: [],
    say: [
      [
        'Brauche ich für diese Stelle eine Anerkennung?',
        'Чи потрібне мені для цієї роботи визнання диплома?',
        'Do I need recognition for this job?',
      ],
    ],
    l: ['finder'],
  },
  {
    n: ['Папери', 'Papers', 'Unterlagen'],
    m: ['cv', 'certs', 'onepdf'],
    b: ['reference', 'langcert'],
    say: [
      [
        'Welche Unterlagen brauchen Sie von mir?',
        'Які документи Вам від мене потрібні?',
        'Which documents do you need from me?',
      ],
      [
        'Das Zeugnis reiche ich gern nach.',
        'Свідоцтво я залюбки надішлю пізніше.',
        'I will be happy to send the certificate later.',
      ],
    ],
    l: ['applying'],
  },
  {
    n: ['Де шукати і як податися', 'Where to look and how to apply', 'Wo suchen und wie bewerben'],
    m: ['adway', 'search', 'tailored', 'applist'],
    b: [],
    say: [
      [
        'Ich habe Ihre Anzeige gelesen. Ist die Stelle noch frei?',
        'Я прочитав / прочитала Ваше оголошення. Місце ще вільне?',
        'I have read your advert. Is the job still open?',
      ],
      [
        'An wen darf ich meine Bewerbung schicken?',
        'Кому можна надіслати мою заявку?',
        'To whom may I send my application?',
      ],
    ],
    l: ['jobs'],
  },
  {
    n: ['Відбір і співбесіда', 'Selection and interview', 'Auswahl und Gespräch'],
    m: ['intro', 'company', 'myquestions'],
    b: [],
    say: [
      [
        'Wie geht es nach dem Gespräch weiter?',
        'Що буде далі після співбесіди?',
        'What happens after the interview?',
      ],
    ],
    l: [],
  },
  {
    n: ['Договір і початок', 'Contract and start', 'Vertrag und Start'],
    m: ['terms', 'notice', 'time', 'firstday'],
    b: ['salary'],
    say: [
      [
        'Ich möchte den Vertrag gern in Ruhe zu Hause lesen.',
        'Я хотів / хотіла б спокійно прочитати договір удома.',
        'I would like to read the contract at home in peace.',
      ],
      [
        'Bis wann brauchen Sie meine Antwort?',
        'До якого дня Вам потрібна моя відповідь?',
        'By when do you need my answer?',
      ],
    ],
    l: ['pay', 'terms'],
  },
];

window.JOB_TRACKS = [
  {
    id: 'care',
    n: ['Догляд і медицина', 'Care and health', 'Pflege und Gesundheit'],
    s: [
      'Лікарня, дім для літніх, практика лікаря',
      'Hospital, nursing home, doctor’s surgery',
      'Krankenhaus, Pflegeheim, Arztpraxis',
    ],
    p: [
      'Медсестрі й медбрату так: спершу визнання диплома, потім робота за фахом. Багато інших медичних професій теж потребують дозволу. Для помічників правила різні, їх встановлює кожна земля.',
      'For nurses, yes: first the recognition, then work in the profession. Many other health professions need a licence too. For assistants the rules differ from state to state.',
      'Für Pflegefachkräfte ja: erst die Anerkennung, dann die Arbeit im Beruf. Viele andere Gesundheitsberufe brauchen ebenfalls eine Erlaubnis. Für Hilfskräfte gelten je nach Bundesland andere Regeln.',
    ],
    g: [
      {
        m: ['stateoffice', 'statelang'],
        b: ['caregap', 'helper'],
        say: [
          [
            'Meine Anerkennung als Pflegefachkraft läuft noch.',
            'Визнання мого диплома з догляду ще триває.',
            'My recognition as a nurse is still in progress.',
          ],
        ],
        l: ['nurse'],
      },
      { m: ['measles'] },
      {
        b: ['nearby'],
        say: [
          [
            'Kann ich bei Ihnen einen Tag hospitieren?',
            'Чи можна прийти до Вас на один день подивитися на роботу?',
            'May I come and see the work for a day?',
          ],
        ],
      },
      {
        m: ['hospit'],
        b: ['benefits'],
        say: [
          [
            'Ich frage nach, wenn ich etwas nicht verstanden habe.',
            'Я перепитую, якщо чогось не зрозумів / не зрозуміла.',
            'I ask again if I have not understood something.',
          ],
        ],
      },
      {
        m: ['shifts'],
        b: ['paperwork'],
        say: [
          [
            'Wann bekomme ich den Dienstplan?',
            'Коли я отримаю графік змін?',
            'When will I get the roster?',
          ],
        ],
      },
    ],
    q: [
      [
        'Warum haben Sie sich für die Pflege entschieden?',
        'Чому Ви обрали догляд?',
        'Why did you choose care work?',
      ],
      [
        'Wie reagieren Sie, wenn ein Patient die Hilfe ablehnt?',
        'Що Ви робите, якщо пацієнт відмовляється від допомоги?',
        'How do you react when a patient refuses help?',
      ],
      [
        'Was ist Ihnen bei der Übergabe wichtig?',
        'Що для Вас важливо під час передачі зміни?',
        'What matters to you at the handover?',
      ],
      [
        'Können Sie im Schichtdienst arbeiten?',
        'Чи можете Ви працювати позмінно?',
        'Can you work shifts?',
      ],
    ],
  },
  {
    id: 'edu',
    n: ['Діти, освіта, соціальна робота', 'Children, education, social work', 'Kinder, Bildung, Soziales'],
    s: ['Kita, школа, підтримка родин', 'Nursery, school, family support', 'Kita, Schule, Familienhilfe'],
    p: [
      'Вихователю / виховательці зазвичай так: потрібне державне визнання. Правила й рівень німецької встановлює кожна земля, у Берліні це C1. Учителям державних шкіл теж потрібен дозвіл.',
      'For nursery teachers usually yes: you need state recognition. Each state sets its own rules and level of German; in Berlin it is C1. Teachers at state schools need a licence too.',
      'Für Erzieherinnen und Erzieher meist ja: Du brauchst die staatliche Anerkennung. Regeln und Deutschniveau legt jedes Bundesland fest, in Berlin ist es C1. Auch Lehrkräfte an staatlichen Schulen brauchen eine Erlaubnis.',
    ],
    g: [
      {
        m: ['stateoffice', 'statelang'],
        b: ['helper'],
        say: [
          [
            'Kann ich während der Anerkennung schon als Hilfskraft arbeiten?',
            'Чи можу я вже працювати помічником / помічницею, поки триває визнання?',
            'Can I already work as an assistant while the recognition is under way?',
          ],
        ],
        l: ['recognition'],
      },
      { m: ['measles', 'conduct'] },
      { b: ['nearby', 'interamt'] },
      {
        m: ['hospit', 'concept'],
        b: ['benefits'],
        say: [
          [
            'Ich habe Ihr Konzept gelesen. Besonders gefällt mir die Arbeit im Freien.',
            'Я прочитав / прочитала Ваш Konzept. Мені особливо подобається робота на свіжому повітрі.',
            'I have read your concept. I especially like the work outdoors.',
          ],
        ],
      },
      {
        m: ['paperwork'],
        b: ['grade'],
        say: [
          [
            'Wie viele Kinder sind in der Gruppe?',
            'Скільки дітей у групі?',
            'How many children are in the group?',
          ],
        ],
      },
    ],
    q: [
      [
        'Wie gehen Sie mit einem Streit zwischen Kindern um?',
        'Як Ви дієте, коли діти сваряться?',
        'How do you deal with a quarrel between children?',
      ],
      [
        'Wie sprechen Sie mit Eltern über ein Problem?',
        'Як Ви говорите з батьками про проблему?',
        'How do you talk to parents about a problem?',
      ],
      [
        'Welche Altersgruppe liegt Ihnen besonders?',
        'З дітьми якого віку Вам працюється найкраще?',
        'Which age group suits you best?',
      ],
      [
        'Was machen Sie, wenn ein Kind nicht mitspielen möchte?',
        'Що Ви робите, якщо дитина не хоче гратися з усіма?',
        'What do you do when a child does not want to join in?',
      ],
    ],
  },
  {
    id: 'craft',
    n: ['Ремесло й будівництво', 'Crafts and building', 'Handwerk und Bau'],
    s: [
      'Електрика, сантехніка, авто, ремонт',
      'Electrics, plumbing, cars, renovation',
      'Elektro, Sanitär, Kfz, Renovierung',
    ],
    p: [
      'Найманому працівнику / працівниці зазвичай ні: ремісничі професії з Gesellenprüfung не регульовані. Для власної справи в багатьох ремеслах потрібен запис у Handwerksrolle.',
      'For employees usually not: craft occupations with a Gesellenprüfung are not regulated. Your own business needs an entry in the Handwerksrolle in many trades.',
      'Für Angestellte meist nicht: Handwerksberufe mit Gesellenprüfung sind nicht reglementiert. Für den eigenen Betrieb brauchst du in vielen Gewerken einen Eintrag in die Handwerksrolle.',
    ],
    g: [
      {
        b: ['hwk', 'ownshop', 'licence'],
        say: [
          [
            'Ich habe den Beruf in der Ukraine gelernt und acht Jahre darin gearbeitet.',
            'Я вивчив / вивчила цю професію в Україні й працював / працювала вісім років.',
            'I learned the trade in Ukraine and worked in it for eight years.',
          ],
        ],
        l: ['recognition'],
      },
      {
        b: ['workphotos'],
        say: [
          [
            'Ich kann Ihnen Fotos von meinen Arbeiten zeigen.',
            'Можу показати Вам фото своїх робіт.',
            'I can show you photos of my work.',
          ],
        ],
      },
      { b: ['callfirm'] },
      {
        m: ['trial'],
        b: ['benefits'],
        say: [
          [
            'Wird das Probearbeiten bezahlt und bin ich versichert?',
            'Чи оплачують пробний день і чи я застрахований / застрахована?',
            'Is the trial day paid, and am I insured?',
          ],
        ],
      },
      {
        m: ['tools'],
        say: [
          [
            'Zählt die Fahrt zur Baustelle als Arbeitszeit?',
            'Чи входить дорога на обʼєкт у робочий час?',
            'Does the drive to the building site count as working time?',
          ],
        ],
      },
    ],
    q: [
      [
        'Welche Arbeiten können Sie selbstständig ausführen?',
        'Які роботи Ви можете виконувати самостійно?',
        'Which jobs can you do on your own?',
      ],
      [
        'Mit welchen Werkzeugen und Maschinen haben Sie gearbeitet?',
        'З якими інструментами й машинами Ви працювали?',
        'Which tools and machines have you worked with?',
      ],
      [
        'Was tun Sie, wenn Sie auf der Baustelle eine Gefahr sehen?',
        'Що Ви робите, якщо бачите на обʼєкті небезпеку?',
        'What do you do when you see a danger on the site?',
      ],
      [
        'Wie erklären Sie einem Kunden, dass es länger dauert?',
        'Як Ви поясните клієнтові, що робота триватиме довше?',
        'How do you explain to a customer that it will take longer?',
      ],
    ],
  },
  {
    id: 'log',
    n: ['Склад, виробництво, транспорт', 'Warehouse, production, transport', 'Lager, Produktion, Transport'],
    s: [
      'Комплектування, навантажувач, вантажівка',
      'Picking, forklift, lorry',
      'Kommissionierung, Stapler, Lkw',
    ],
    p: [
      'На складі й виробництві зазвичай ні. Для навантажувача потрібен Staplerschein: курс або навчання, вік від 18 років і придатність за здоровʼям. Для вантажівки й автобуса потрібні права й кваліфікація водія.',
      'In warehouses and production usually not. For a forklift you need a Staplerschein: a course or instruction, being at least 18 and fit for it. Lorries and buses need a licence and the driver qualification.',
      'Im Lager und in der Produktion meist nicht. Für den Stapler brauchst du einen Staplerschein: Lehrgang oder Unterweisung, mindestens 18 Jahre und gesundheitliche Eignung. Für Lkw und Bus sind Führerschein und Berufskraftfahrerqualifikation nötig.',
    ],
    g: [
      {
        b: ['licence', 'truck'],
        say: [
          [
            'Muss ich meinen Führerschein umschreiben lassen?',
            'Чи треба мені обміняти свої права?',
            'Do I have to exchange my driving licence?',
          ],
        ],
        l: ['forklift'],
      },
      {
        b: ['forklift'],
        say: [
          [
            'Ich habe noch keinen Staplerschein, möchte ihn aber gern machen.',
            'У мене ще немає Staplerschein, але я хочу його отримати.',
            'I do not have a forklift certificate yet, but I would like to get one.',
          ],
        ],
      },
      { b: ['callfirm', 'agency'] },
      {
        m: ['trial'],
        b: ['benefits'],
        say: [
          [
            'Ich arbeite zügig, aber sicher.',
            'Я працюю швидко, але безпечно.',
            'I work quickly but safely.',
          ],
        ],
      },
      {
        m: ['shifts'],
        b: ['tools'],
        say: [
          [
            'Wie hoch ist der Zuschlag für die Nachtschicht?',
            'Яка доплата за нічну зміну?',
            'How much extra do you pay for the night shift?',
          ],
        ],
      },
    ],
    q: [
      [
        'Haben Sie schon mit einem Scanner gearbeitet?',
        'Чи працювали Ви вже зі сканером?',
        'Have you worked with a scanner before?',
      ],
      [
        'Wie vermeiden Sie Fehler beim Kommissionieren?',
        'Як Ви уникаєте помилок під час комплектування?',
        'How do you avoid mistakes when picking?',
      ],
      [
        'Können Sie früh, spät und nachts arbeiten?',
        'Чи можете Ви працювати в ранкову, вечірню й нічну зміну?',
        'Can you work early, late and at night?',
      ],
      [
        'Wie kommen Sie zur Arbeit?',
        'Як Ви діставатиметеся на роботу?',
        'How will you get to work?',
      ],
    ],
  },
  {
    id: 'serv',
    n: ['Магазин, кухня, готель', 'Shops, kitchens, hotels', 'Verkauf, Gastronomie, Hotel'],
    s: ['Каса, зал, кухня, рецепція', 'Till, service, kitchen, reception', 'Kasse, Service, Küche, Rezeption'],
    p: [
      'Ні, диплом визнавати не обовʼязково. Якщо працюєш із відкритими продуктами, до першого дня потрібна довідка про інструктаж із Gesundheitsamt. На початку роботи їй має бути не більше трьох місяців.',
      'No, recognition is not required. If you work with open food, you need the certificate of instruction from the Gesundheitsamt before your first day. It must not be older than three months when you start.',
      'Nein, eine Anerkennung ist nicht nötig. Wenn du mit offenen Lebensmitteln arbeitest, brauchst du vor dem ersten Tag die Bescheinigung über die Belehrung beim Gesundheitsamt. Sie darf beim Start nicht älter als drei Monate sein.',
    ],
    g: [
      {
        m: ['health'],
        b: ['fosa'],
        say: [
          [
            'Ich habe die Belehrung vom Gesundheitsamt schon gemacht.',
            'Я вже пройшов / пройшла інструктаж у Gesundheitsamt.',
            'I have already had the instruction from the health office.',
          ],
        ],
        l: ['food', 'fosa'],
      },
      {},
      {
        b: ['walkin'],
        say: [
          [
            'Suchen Sie zurzeit Verstärkung?',
            'Чи шукаєте Ви зараз людей у команду?',
            'Are you looking for more staff at the moment?',
          ],
        ],
      },
      {
        m: ['trial'],
        b: ['benefits'],
        say: [
          [
            'Auch wenn viel los ist, bleibe ich freundlich.',
            'Навіть коли багато людей, я лишаюся привітним / привітною.',
            'Even when it is busy, I stay friendly.',
          ],
        ],
      },
      {
        m: ['shifts'],
        b: ['tools'],
        say: [
          [
            'Wie viele Wochenenden im Monat arbeite ich?',
            'Скільки вихідних на місяць я працюватиму?',
            'How many weekends a month will I work?',
          ],
        ],
      },
    ],
    q: [
      [
        'Was machen Sie, wenn ein Gast unzufrieden ist?',
        'Що Ви робите, якщо гість незадоволений?',
        'What do you do when a guest is unhappy?',
      ],
      [
        'Haben Sie Erfahrung mit der Kasse?',
        'Чи маєте Ви досвід роботи з касою?',
        'Do you have experience with a till?',
      ],
      [
        'Wie behalten Sie den Überblick, wenn es voll ist?',
        'Як Ви встигаєте за всім, коли багато людей?',
        'How do you keep track when it is full?',
      ],
      [
        'Können Sie am Wochenende und an Feiertagen arbeiten?',
        'Чи можете Ви працювати у вихідні та свята?',
        'Can you work at weekends and on public holidays?',
      ],
    ],
  },
  {
    id: 'office',
    n: ['Офіс, фінанси, установи', 'Office, finance, public service', 'Büro, Finanzen, Verwaltung'],
    s: [
      'Бухгалтерія, асистенція, державна служба',
      'Accounting, assistance, public service',
      'Buchhaltung, Assistenz, öffentlicher Dienst',
    ],
    p: [
      'Для роботи в офісі зазвичай ні. У державній службі дивляться на вимоги в оголошенні: якщо там потрібен диплом, іноземний може знадобитися визнати.',
      'For office work usually not. The public service goes by the requirements in the advert: if a degree is needed, a foreign one may have to be recognised.',
      'Für Büroarbeit meist nicht. Im öffentlichen Dienst zählen die Anforderungen der Anzeige: Wird ein Abschluss verlangt, muss ein ausländischer eventuell anerkannt werden.',
    ],
    g: [
      {
        b: ['zab', 'fosa'],
        say: [
          [
            'Mein Abschluss ist mit einem deutschen Abschluss vergleichbar.',
            'Мій диплом порівнянний із німецьким.',
            'My qualification is comparable to a German one.',
          ],
        ],
        l: ['recognition', 'fosa'],
      },
      {
        m: ['programs'],
        b: ['deadline'],
        say: [
          [
            'Mit Excel arbeite ich täglich.',
            'З Excel я працюю щодня.',
            'I work with Excel every day.',
          ],
        ],
      },
      { b: ['interamt', 'profile'], l: ['interamt'] },
      {
        b: ['structured', 'roleplay'],
        say: [
          [
            'Darf ich mir kurz Notizen machen?',
            'Можна мені занотувати?',
            'May I take some notes?',
          ],
        ],
        l: ['munich'],
      },
      {
        m: ['homeoffice'],
        b: ['grade'],
        say: [
          [
            'Ist Homeoffice möglich, und wenn ja, an wie vielen Tagen?',
            'Чи можна працювати з дому, і якщо так, скільки днів?',
            'Is working from home possible, and if so, on how many days?',
          ],
        ],
      },
    ],
    q: [
      [
        'Wie ordnen Sie Ihre Aufgaben, wenn alles dringend ist?',
        'Як Ви впорядковуєте завдання, коли все термінове?',
        'How do you organise your tasks when everything is urgent?',
      ],
      [
        'Mit welchen Programmen arbeiten Sie?',
        'З якими програмами Ви працюєте?',
        'Which programs do you work with?',
      ],
      [
        'Wie gehen Sie mit vertraulichen Daten um?',
        'Як Ви поводитеся з конфіденційними даними?',
        'How do you handle confidential data?',
      ],
      [
        'Was reizt Sie an unserer Abteilung?',
        'Що Вас приваблює в нашому відділі?',
        'What attracts you to our department?',
      ],
    ],
  },
  {
    id: 'it',
    n: ['IT', 'IT', 'IT'],
    s: [
      'Розробка, підтримка, тестування, дані',
      'Development, support, testing, data',
      'Entwicklung, Support, Test, Daten',
    ],
    p: [
      'Ні, дозвіл на професію не потрібен. Важливо показати, що ти вмієш: проєкти, технології, досвід.',
      'No, you do not need a licence for the job. What counts is showing what you can do: projects, technologies, experience.',
      'Nein, für den Beruf brauchst du keine Erlaubnis. Wichtig ist, dass du dein Können zeigst: Projekte, Technologien, Erfahrung.',
    ],
    g: [
      { m: ['skills'], b: ['zab'], l: ['recognition'] },
      {
        m: ['projects', 'secrets'],
        say: [
          [
            'In diesem Projekt war ich für die Tests zuständig.',
            'У цьому проєкті я відповідав / відповідала за тести.',
            'In this project I was responsible for the tests.',
          ],
        ],
      },
      { b: ['profile'] },
      {
        m: ['testtask', 'explain'],
        say: [
          [
            'Das habe ich noch nicht benutzt, aber ich würde so vorgehen.',
            'Цим я ще не користувався / не користувалася, але діяв / діяла б так.',
            'I have not used that yet, but this is how I would go about it.',
          ],
          [
            'Darf ich laut denken?',
            'Можна я міркуватиму вголос?',
            'May I think out loud?',
          ],
        ],
      },
      {
        m: ['homeoffice'],
        b: ['oncall'],
        say: [
          [
            'In welcher Sprache arbeitet das Team?',
            'Якою мовою працює команда?',
            'Which language does the team work in?',
          ],
        ],
      },
    ],
    q: [
      [
        'Erzählen Sie von einem Fehler, den Sie lange gesucht haben.',
        'Розкажіть про помилку, яку Ви довго шукали.',
        'Tell us about a bug you spent a long time looking for.',
      ],
      [
        'Welche Technologie haben Sie zuletzt gelernt und wie?',
        'Яку технологію Ви вивчили останньою і як?',
        'Which technology did you learn last, and how?',
      ],
      [
        'Wie erklären Sie ein technisches Problem jemandem ohne Vorwissen?',
        'Як Ви пояснюєте технічну проблему людині без знань у цій темі?',
        'How do you explain a technical problem to someone without prior knowledge?',
      ],
      [
        'Was machen Sie, wenn Sie bei einer Aufgabe nicht weiterkommen?',
        'Що Ви робите, коли застрягли на завданні?',
        'What do you do when you are stuck on a task?',
      ],
    ],
  },
  {
    id: 'eng',
    n: ['Інженерія й техніка', 'Engineering and technology', 'Ingenieurwesen und Technik'],
    s: [
      'Проєктування, машини, контроль якості',
      'Design, machines, quality control',
      'Konstruktion, Maschinen, Qualitätskontrolle',
    ],
    p: [
      'Працювати за наймом можна й без дозволу, наприклад в інженерному бюро. Але називати себе «Ingenieur/in» можна лише з дозволом: це захищене звання, його дає установа твоєї землі.',
      'You can work as an employee without a licence, for example in an engineering office. But you may call yourself “Ingenieur/in” only with permission: the title is protected and is granted by an office of your state.',
      'Als Angestellte oder Angestellter kannst du ohne Erlaubnis arbeiten, zum Beispiel in einem Ingenieurbüro. „Ingenieur/in“ darfst du dich aber nur mit Genehmigung nennen: Die Bezeichnung ist geschützt, zuständig ist eine Stelle deines Bundeslandes.',
    ],
    g: [
      {
        m: ['engtitle'],
        b: ['zab'],
        say: [
          [
            'Ich habe Maschinenbau studiert und die geschützte Berufsbezeichnung schon beantragt.',
            'Я вивчав / вивчала машинобудування і вже подав / подала заяву на захищене звання.',
            'I studied mechanical engineering and have already applied for the protected title.',
          ],
        ],
        l: ['recognition'],
      },
      {
        m: ['projects', 'secrets'],
        b: ['programs'],
        say: [
          [
            'Ich habe die Anlage geplant und in Betrieb genommen.',
            'Я спроєктував / спроєктувала установку й запустив / запустила її.',
            'I planned the plant and put it into operation.',
          ],
        ],
      },
      { b: ['nearby', 'profile'] },
      {
        m: ['explain'],
        b: ['testtask'],
        say: [
          [
            'Ich zeige es Ihnen gern an einer Skizze.',
            'Залюбки покажу на ескізі.',
            'I am happy to show you in a sketch.',
          ],
        ],
      },
      {
        m: ['travel'],
        b: ['homeoffice'],
        say: [
          [
            'Wie oft bin ich auf Dienstreise?',
            'Як часто в мене будуть відрядження?',
            'How often will I be on business trips?',
          ],
        ],
      },
    ],
    q: [
      [
        'Beschreiben Sie ein Projekt von der Idee bis zum Ergebnis.',
        'Опишіть проєкт від ідеї до результату.',
        'Describe a project from the idea to the result.',
      ],
      [
        'Mit welchen Normen haben Sie gearbeitet?',
        'З якими нормами Ви працювали?',
        'Which standards have you worked with?',
      ],
      [
        'Wie gehen Sie vor, wenn ein Termin nicht zu halten ist?',
        'Що Ви робите, якщо дотриматися терміну неможливо?',
        'What do you do when a deadline cannot be met?',
      ],
      [
        'Wie arbeiten Sie mit der Fertigung zusammen?',
        'Як Ви співпрацюєте з виробництвом?',
        'How do you work together with production?',
      ],
    ],
  },
];
