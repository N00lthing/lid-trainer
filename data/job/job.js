/**
 * Job search (after B2): the plan of a section that gets its content later. Shown by js/views/job.js.
 *
 * Topic: {id, n German name, tr translation [Ukrainian, English], p parts to be written, each [Ukrainian, English, German]}.
 * Only general content here: no personal data of learners.
 */
window.JOB = [
  {
    id: 'self',
    n: 'Sich vorstellen',
    tr: ['Розповідь про себе', 'Introducing yourself'],
    p: [
      ['Хто ти й чим займаєшся зараз', 'Who you are and what you do now', 'Wer du bist und was du gerade machst'],
      ['Твій шлях за дві хвилини', 'Your path in two minutes', 'Dein Weg in zwei Minuten'],
      ['Чим це корисно для посади', 'Why it matters for the position', 'Was das für die Stelle bedeutet'],
    ],
  },
  {
    id: 'exp',
    n: 'Berufserfahrung',
    tr: ['Досвід', 'Work experience'],
    p: [
      ['Завдання й обовʼязки', 'Tasks and duties', 'Aufgaben und Zuständigkeiten'],
      ['Результати з цифрами', 'Results with figures', 'Ergebnisse mit Zahlen'],
      ['Приклад складної ситуації', 'Example of a difficult situation', 'Beispiel für eine schwierige Situation'],
    ],
  },
  {
    id: 'why',
    n: 'Warum diese Stelle?',
    tr: ['Чому ця робота', 'Why this job?'],
    p: [
      ['Що приваблює в роботі', 'What attracts you to the job', 'Was dich an der Arbeit reizt'],
      ['Що ти знаєш про компанію', 'What you know about the company', 'Was du über das Unternehmen weißt'],
      ['Чому ти підходиш', 'Why you are a good match', 'Warum du gut passt'],
    ],
  },
  {
    id: 'left',
    n: 'Warum der Wechsel?',
    tr: ['Чому пішов / пішла з попередньої', 'Why you left your last job'],
    p: [
      ['Нейтрально назвати причину', 'Giving the reason neutrally', 'Den Grund neutral nennen'],
      ['Без скарг на колишню роботу', 'No complaints about the old job', 'Nicht über die alte Stelle klagen'],
      ['Пояснити перерву в роботі', 'Explaining a gap in employment', 'Eine Lücke im Lebenslauf erklären'],
    ],
  },
  {
    id: 'strong',
    n: 'Stärken und Schwächen',
    tr: ['Сильні й слабкі сторони', 'Strengths and weaknesses'],
    p: [
      ['Сильна сторона з прикладом', 'A strength with an example', 'Eine Stärke mit Beispiel'],
      ['Слабка сторона, над якою працюєш', 'A weakness you are working on', 'Eine Schwäche, an der du arbeitest'],
      ['Чого краще не казати', 'What is better left unsaid', 'Was du besser nicht sagst'],
    ],
  },
  {
    id: 'pay',
    n: 'Gehalt und Starttermin',
    tr: ['Зарплата й дата початку', 'Salary and start date'],
    p: [
      ['Назвати бажану суму brutto на рік', 'Naming your gross yearly salary', 'Das gewünschte Jahresgehalt brutto nennen'],
      ['Відповісти, якщо пропонують менше', 'Responding to a lower offer', 'Auf ein niedrigeres Angebot reagieren'],
      ['Дата початку й строк звільнення', 'Start date and notice period', 'Starttermin und Kündigungsfrist'],
    ],
  },
  {
    id: 'ask',
    n: 'Meine Fragen an den Arbeitgeber',
    tr: ['Мої питання до роботодавця', 'My questions for the employer'],
    p: [
      ['Про завдання й команду', 'About the tasks and the team', 'Zu Aufgaben und Team'],
      ['Про введення в роботу', 'About the first weeks', 'Zur Einarbeitung'],
      ['Про наступні кроки', 'About the next steps', 'Zu den nächsten Schritten'],
    ],
  },
  {
    id: 'call',
    n: 'Telefonat mit dem Recruiter',
    tr: ['Телефонна розмова з рекрутером', 'Phone call with a recruiter'],
    p: [
      ['Почати розмову й назвати себе', 'Starting the call and saying who you are', 'Das Gespräch beginnen und sich melden'],
      ['Перепитати, якщо погано чути', 'Asking again when the line is bad', 'Nachfragen, wenn man schlecht hört'],
      ['Домовитися про співбесіду', 'Arranging an interview', 'Ein Vorstellungsgespräch vereinbaren'],
    ],
  },
];
