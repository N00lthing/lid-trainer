/** Achievements. Adding one here is enough: the profile screen and checkAch() read this list. */

// Achievements: [id, name, condition, icon, () => [current, target]]; secret ones show only a hint until earned.
const ACH = [
  [
    'Шлях',
    [
      ['station', 'Перша станція', 'Пройди одну тему', 'flag', () => [doneAll(), 1]],
      [
        'step',
        'Перший крок',
        'Пройди весь крок 1 у будь-якому розділі',
        'flag',
        () => KS.map((c) => stepDone(c, 0)).sort((a, b) => b[0] / b[1] - a[0] / a[1])[0],
      ],
      ['change', 'Пересадка', 'Пройди B1 і LiD', 'repeat', () => [['b1', 'lid'].filter(courseDone).length, 2]],
      [
        'end',
        'Кінцева',
        'Пройди A1–A2, B1, Leben in Deutschland і B2',
        'cup2',
        () => [['a1', 'b1', 'lid', 'b2'].filter(courseDone).length, 4],
      ],
    ],
  ],
  [
    'Стрік',
    [3, 7, 30, 100].map((n) => [
      'd' + n,
      n === 3 ? '3 дні' : n + ' днів',
      n === 3 ? 'Займайся 3 дні поспіль' : `Займайся ${n} днів поспіль`,
      'fire',
      () => [Math.max(P.best || 0, streak()), n],
    ]),
  ],
  [
    'Помилки',
    [
      ['fix', 'Друга спроба', 'Виправ 10 помилок', 'ok', () => [P.fix || 0, 10]],
      ['clear', 'Чиста колія', 'Виправ усі помилки в черзі', 'repeat', () => [P.clear ? 1 : 0, 1]],
    ],
  ],
  [
    'Слова',
    [
      ['w50', '50 слів', 'Натренуй 50 слів', 'word', () => [wordsKnown(), 50]],
      ['w250', '250 слів', 'Натренуй 250 слів', 'word', () => [wordsKnown(), 250]],
      ['wl100', 'Кишеньковий словник', 'Знай 100 слів упевнено', 'book', () => [learned(), 100]],
      ['r1000', 'Тисяча карток', 'Зроби 1000 повторень слів', 'repeat', () => [P.reps || 0, 1000]],
    ],
  ],
  [
    'Пасхалки',
    [
      ['night', 'Нічний експрес', 'Заняття після 23:00', 'moon', () => [P.night ? 1 : 0, 1]],
      ['ride', 'Безбілетник', 'Їдь без квитка', 'cup2', () => [P.ride ? 1 : 0, 1], 1],
      ['off', 'Поза мережею', 'Немає мережі? Їдь далі', 'cloud', () => [P.off ? 1 : 0, 1], 1],
      ['logo', 'Друг машиніста', 'Лого любить увагу', 'ok', () => [P.logo ? 1 : 0, 1], 1],
    ],
  ],
];
