// Words by theme for the "Words" section. A set starts with "#id|level|name UA|name EN|name DE".
// Lines: verb  inf(·sep)|er Präsens|er Präteritum|Partizip II|h/s|UA|EN|DE meaning|example|example UA|example EN|pictures
//        noun  der Wort|die Plural|UA|EN|DE meaning|example|example UA|example EN|pictures
//        other word|UA|EN|DE meaning|example|example UA|example EN|pictures       (pictures: one or two names from pics.js)
window.WORDS=String.raw`
#w_gruss|A1|Перші слова|First words|Erste Wörter
hallo|привіт|hello|so grüßt man Freunde|Hallo, wie geht es dir?|Привіт, як справи?|Hello, how are you?|waving-hand
tschüs|бувай|bye|so sagt man am Ende|Tschüs, bis morgen!|Бувай, до завтра!|Bye, see you tomorrow!|person-raising-hand
danke|дякую|thank you|das sagt man für Hilfe|Danke für deine Hilfe.|Дякую за твою допомогу.|Thanks for your help.|folded-hands
bitte|будь ласка|please|das höfliche Wort|Einen Tee, bitte.|Чай, будь ласка.|A tea, please.|palms-up-together
gern|охоче, залюбки|gladly|mit Freude|Ich helfe dir gern.|Я залюбки тобі допоможу.|I am glad to help you.|smiling-face-with-hearts
leider|на жаль|unfortunately|es tut mir leid, aber|Ich kann leider nicht kommen.|На жаль, я не можу прийти.|Unfortunately I cannot come.|pensive-face
vielleicht|можливо|maybe|es ist möglich|Vielleicht regnet es morgen.|Можливо, завтра буде дощ.|Maybe it will rain tomorrow.|person-shrugging
natürlich|звичайно|of course|ganz klar, ja|Natürlich komme ich mit.|Звичайно, я піду з вами.|Of course I am coming along.|thumbs-up
genau|точно, саме так|exactly|richtig, so ist es|Genau, das meine ich.|Саме так, це я й маю на увазі.|Exactly, that is what I mean.|bullseye
#w_adj1|A1|Який? Прості прикметники|What is it like? Simple adjectives|Wie ist es? Einfache Adjektive
gut|добрий, добре|good|so wie man es möchte|Das Essen ist gut.|Їжа добра.|The food is good.|thumbs-up
schlecht|поганий, погано|bad|gar nicht in Ordnung|Das Wetter ist schlecht.|Погода погана.|The weather is bad.|thumbs-down
groß|великий|big|hat viel Platz oder Höhe|Berlin ist sehr groß.|Берлін дуже великий.|Berlin is very big.|elephant
klein|малий|small|mit wenig Platz oder Höhe|Unser Bad ist klein.|Наша ванна кімната маленька.|Our bathroom is small.|mouse
neu|новий|new|gerade erst gekauft oder gemacht|Das Handy ist neu.|Телефон новий.|The phone is new.|sparkles
alt|старий|old|gibt es schon lange|Das Haus ist sehr alt.|Будинок дуже старий.|The house is very old.|old-key
jung|молодий|young|noch nicht alt|Meine Lehrerin ist jung.|Моя вчителька молода.|My teacher is young.|seedling
schön|гарний|beautiful|angenehm für die Augen|Der Garten ist schön.|Сад гарний.|The garden is beautiful.|rose
billig|дешевий|cheap|kostet wenig|Das Brot ist billig.|Хліб дешевий.|The bread is cheap.|coin
teuer|дорогий|expensive|kostet viel|Die Wohnung ist zu teuer.|Квартира надто дорога.|The flat is too expensive.|gem-stone money-with-wings
kalt|холодний|cold|mit niedriger Temperatur|Heute ist es kalt.|Сьогодні холодно.|It is cold today.|cold-face
warm|теплий|warm|angenehm, nicht kühl|Die Jacke ist warm.|Куртка тепла.|The jacket is warm.|sun-with-face
heiß|гарячий, спекотний|hot|mit sehr hoher Temperatur|Vorsicht, der Tee ist heiß!|Обережно, чай гарячий!|Careful, the tea is hot!|hot-face
schnell|швидкий, швидко|fast|in kurzer Zeit|Der Zug ist schnell.|Потяг швидкий.|The train is fast.|rocket
langsam|повільний, повільно|slow|braucht viel Zeit|Bitte sprechen Sie langsam.|Будь ласка, говоріть повільно.|Please speak slowly.|snail
laut|гучний, гучно|loud|man hört es sehr gut|Die Musik ist zu laut.|Музика надто гучна.|The music is too loud.|loudspeaker
leise|тихий, тихо|quiet|man hört es kaum|Sprich bitte leise.|Говори, будь ласка, тихо.|Please speak quietly.|shushing-face
leicht|легкий|light, easy|wiegt wenig oder macht wenig Mühe|Die Tasche ist leicht.|Сумка легка.|The bag is light.|feather
schwer|важкий|heavy, difficult|wiegt viel oder macht viel Mühe|Der Koffer ist schwer.|Валіза важка.|The suitcase is heavy.|person-lifting-weights
müde|втомлений|tired|man möchte schlafen|Ich bin heute müde.|Я сьогодні почуваюся втомлено.|I am tired today.|yawning-face
krank|хворий|ill|man hat zum Beispiel Fieber|Mein Kind ist krank.|Моя дитина хвора.|My child is ill.|face-with-thermometer
gesund|здоровий|healthy|dem Körper geht es gut|Mein Kind ist wieder gesund.|Моя дитина знову здорова.|My child is healthy again.|green-apple flexed-biceps
voll|повний|full|es passt nichts mehr hinein|Der Bus ist voll.|Автобус повний.|The bus is full.|battery
leer|порожній|empty|es ist nichts drin|Der Kühlschrank ist leer.|Холодильник порожній.|The fridge is empty.|low-battery
sauber|чистий|clean|gerade geputzt|Die Küche ist sauber.|Кухня чиста.|The kitchen is clean.|soap sparkles
schmutzig|брудний|dirty|muss gewaschen werden|Die Schuhe sind schmutzig.|Взуття брудне.|The shoes are dirty.|pig
früh|рано, ранній|early|am Anfang des Tages|Ich stehe früh auf.|Я встаю рано.|I get up early.|sunrise
spät|пізно, пізній|late|am Ende des Tages|Es ist schon spät.|Уже пізно.|It is already late.|night-with-stars
#w_farbe|A1|Кольори|Colours|Farben
rot|червоний|red|wie eine Tomate|Der Apfel ist rot.|Яблуко червоне.|The apple is red.|red-circle red-apple
blau|синій, блакитний|blue|wie der Himmel|Das Meer ist blau.|Море синє.|The sea is blue.|blue-circle water-wave
grün|зелений|green|wie das Gras|Die Ampel ist grün.|На світлофорі зелений.|The traffic light is green.|green-circle leafy-green
gelb|жовтий|yellow|wie eine Zitrone|Die Post ist in Deutschland gelb.|Пошта в Німеччині жовта.|The post office is yellow in Germany.|yellow-circle lemon
schwarz|чорний|black|wie die Nacht|Ich trinke Kaffee schwarz.|Я пʼю чорну каву.|I drink my coffee black.|black-circle black-cat
weiß|білий|white|wie Milch|Der Schnee ist weiß.|Сніг білий.|The snow is white.|white-circle snowflake
grau|сірий|grey|wie ein Elefant|Der Himmel ist heute grau.|Небо сьогодні сіре.|The sky is grey today.|grey-heart elephant
braun|коричневий|brown|wie Schokolade|Der Tisch ist braun.|Стіл коричневий.|The table is brown.|brown-circle bear
bunt|різнобарвний|colourful|mit vielen Farben|Die Blumen sind bunt.|Квіти різнобарвні.|The flowers are colourful.|rainbow
hell|світлий|bright|mit viel Licht|Das Zimmer ist hell.|Кімната світла.|The room is bright.|sun
dunkel|темний|dark|ohne Licht|Im Winter wird es früh dunkel.|Узимку рано темніє.|In winter it gets dark early.|new-moon
#w_zeit|A1|Час: коли і як часто|Time: when and how often|Zeit: wann und wie oft
heute|сьогодні|today|an diesem Tag|Heute habe ich frei.|Сьогодні в мене вихідний.|I have the day off today.|tear-off-calendar
morgen|завтра|tomorrow|am nächsten Tag|Morgen habe ich einen Termin.|Завтра в мене зустріч.|I have an appointment tomorrow.|calendar right-arrow
gestern|учора|yesterday|am Tag vor heute|Gestern war Montag.|Учора був понеділок.|Yesterday was Monday.|calendar left-arrow
jetzt|зараз|now|in diesem Moment|Ich muss jetzt gehen.|Мені зараз треба йти.|I have to go now.|stopwatch
immer|завжди|always|jedes Mal|Er kommt immer zu spät.|Він завжди запізнюється.|He always comes late.|infinity
oft|часто|often|viele Male|Wir kochen oft zusammen.|Ми часто готуємо разом.|We often cook together.|repeat-button
manchmal|інколи|sometimes|nicht jedes Mal|Manchmal fahre ich mit dem Rad.|Інколи я їжджу велосипедом.|Sometimes I go by bike.|sun-behind-cloud
selten|рідко|rarely|nur wenige Male|Ich esse selten Fleisch.|Я рідко їм мʼясо.|I rarely eat meat.|four-leaf-clover
nie|ніколи|never|kein einziges Mal|Sie trinkt nie Kaffee.|Вона ніколи не пʼє кави.|She never drinks coffee.|prohibited
schon|вже|already|früher als gedacht|Bist du schon zu Hause?|Ти вже вдома?|Are you at home already?|check-mark-button
noch|ще|still|bis jetzt und weiter|Ich bin noch bei der Arbeit.|Я ще на роботі.|I am still at work.|hourglass-not-done
bald|незабаром|soon|es dauert nicht mehr lange|Der Sommer kommt bald.|Незабаром літо.|Summer is coming soon.|soon-arrow
der Tag|die Tage|день|day|24 Stunden|Der Tag beginnt früh.|День починається рано.|The day starts early.|sun
die Nacht|die Nächte|ніч|night|dann schlafen die meisten|Die Nacht ist kurz.|Ніч коротка.|The night is short.|crescent-moon
die Woche|die Wochen|тиждень|week|sieben Tage|Die Woche hat sieben Tage.|У тижні сім днів.|A week has seven days.|spiral-calendar
der Monat|die Monate|місяць|month|etwa 30 Tage|Der Kurs dauert einen Monat.|Курс триває місяць.|The course takes one month.|calendar
das Jahr|die Jahre|рік|year|zwölf Monate|Ich wohne seit einem Jahr hier.|Я живу тут рік.|I have lived here for a year.|fireworks
die Stunde|die Stunden|година|hour|60 Minuten|Die Fahrt dauert eine Stunde.|Поїздка триває годину.|The trip takes an hour.|mantelpiece-clock
#w_ort|A1|Де це? Місце й напрямок|Where is it? Place and direction|Wo ist das? Ort und Richtung
hier|тут|here|an diesem Ort|Ich wohne hier.|Я живу тут.|I live here.|round-pushpin
dort|там|there|an einem anderen Ort|Dort ist die Haltestelle.|Там зупинка.|The stop is over there.|right-arrow telescope
links|ліворуч|on the left|auf der Seite des Herzens|Die Bank ist links.|Банк ліворуч.|The bank is on the left.|left-arrow
rechts|праворуч|on the right|nicht auf der Seite des Herzens|Gehen Sie nach rechts.|Ідіть праворуч.|Go to the right.|right-arrow
oben|угорі|at the top|in der Höhe|Die Wohnung ist oben.|Квартира вгорі.|The flat is upstairs.|up-arrow
unten|унизу|at the bottom|in der Tiefe|Der Keller ist unten.|Підвал унизу.|The cellar is downstairs.|down-arrow
geradeaus|прямо|straight ahead|weiter in dieselbe Richtung|Gehen Sie immer geradeaus.|Ідіть весь час прямо.|Keep going straight ahead.|motorway up-arrow
draußen|надворі|outside|nicht im Haus|Die Kinder spielen draußen.|Діти граються надворі.|The children are playing outside.|national-park
#w_verb1|A1|Дієслова на щодень|Everyday verbs|Verben für jeden Tag
machen|macht|machte|gemacht|h|робити|do, make|etwas tun|Was machst du heute?|Що ти сьогодні робиш?|What are you doing today?|hammer-and-wrench
arbeiten|arbeitet|arbeitete|gearbeitet|h|працювати|work|einen Job haben|Sie arbeitet im Krankenhaus.|Вона працює в лікарні.|She works in a hospital.|construction-worker
lernen|lernt|lernte|gelernt|h|вчити, вчитися|learn|neues Wissen bekommen|Ich lerne Deutsch.|Я вчу німецьку.|I am learning German.|books
wohnen|wohnt|wohnte|gewohnt|h|жити, мешкати|live|sein Zuhause haben|Wir wohnen in Stuttgart.|Ми живемо в Штутгарті.|We live in Stuttgart.|house-with-garden
kaufen|kauft|kaufte|gekauft|h|купувати|buy|für Geld bekommen|Er kauft Brot und Milch.|Він купує хліб і молоко.|He buys bread and milk.|shopping-cart
kochen|kocht|kochte|gekocht|h|варити, готувати|cook|warmes Essen machen|Heute koche ich Suppe.|Сьогодні я варю суп.|I am cooking soup today.|cooking
spielen|spielt|spielte|gespielt|h|грати, гратися|play|etwas zum Spaß machen|Die Kinder spielen Fußball.|Діти грають у футбол.|The children play football.|soccer-ball
hören|hört|hörte|gehört|h|чути, слухати|hear, listen|mit den Ohren aufnehmen|Ich höre gern Musik.|Я люблю слухати музику.|I like listening to music.|headphone
fragen|fragt|fragte|gefragt|h|питати|ask|etwas wissen wollen und es sagen|Darf ich etwas fragen?|Можна щось запитати?|May I ask something?|red-question-mark
antworten|antwortet|antwortete|geantwortet|h|відповідати|answer|auf eine Frage reagieren|Sie antwortet schnell.|Вона швидко відповідає.|She answers quickly.|speech-balloon
suchen|sucht|suchte|gesucht|h|шукати|look for|etwas finden wollen|Ich suche meinen Schlüssel.|Я шукаю свій ключ.|I am looking for my key.|magnifying-glass-tilted-left
brauchen|braucht|brauchte|gebraucht|h|потребувати|need|ohne das geht es nicht|Ich brauche deine Hilfe.|Мені потрібна твоя допомога.|I need your help.|sos-button
lieben|liebt|liebte|geliebt|h|любити, кохати|love|sehr gern haben|Ich liebe meine Familie.|Я люблю свою родину.|I love my family.|red-heart
lachen|lacht|lachte|gelacht|h|сміятися|laugh|das macht man bei einem Witz|Wir lachen viel.|Ми багато сміємося.|We laugh a lot.|face-with-tears-of-joy
warten|wartet|wartete|gewartet|h|чекати|wait|bleiben, bis etwas passiert|Ich warte auf den Bus.|Я чекаю на автобус.|I am waiting for the bus.|hourglass-done
bezahlen|bezahlt|bezahlte|bezahlt|h|платити|pay|Geld für etwas geben|Ich möchte bitte bezahlen.|Я хочу розрахуватися.|I would like to pay, please.|credit-card
öffnen|öffnet|öffnete|geöffnet|h|відчиняти, відкривати|open|das Gegenteil von schließen|Können Sie das Fenster öffnen?|Можете відчинити вікно?|Can you open the window?|unlocked
zeigen|zeigt|zeigte|gezeigt|h|показувати|show|sehen lassen|Zeigen Sie mir bitte den Weg.|Покажіть мені, будь ласка, дорогу.|Please show me the way.|index-pointing-up world-map
putzen|putzt|putzte|geputzt|h|прибирати, чистити|clean|den Schmutz wegmachen|Am Samstag putze ich das Bad.|У суботу я прибираю ванну.|On Saturday I clean the bathroom.|broom
auf·räumen|räumt auf|räumte auf|aufgeräumt|h|наводити лад|tidy up|alles an seinen Platz legen|Räum bitte dein Zimmer auf.|Наведи, будь ласка, лад у своїй кімнаті.|Please tidy up your room.|basket
reisen|reist|reiste|gereist|s|подорожувати|travel|andere Orte besuchen|Wir reisen gern nach Italien.|Ми любимо подорожувати до Італії.|We like travelling to Italy.|world-map
tanzen|tanzt|tanzte|getanzt|h|танцювати|dance|sich zur Musik bewegen|Tanzt du gern?|Ти любиш танцювати?|Do you like dancing?|woman-dancing
bekommen|bekommt|bekam|bekommen|h|отримувати|get, receive|zum Beispiel einen Brief oder ein Geschenk|Sie bekommt viele Briefe.|Вона отримує багато листів.|She gets many letters.|wrapped-gift
heißen|heißt|hieß|geheißen|h|зватися|be called|einen Namen haben|Wie heißen Sie?|Як вас звати?|What is your name?|name-badge
bitten|bittet|bat|gebeten|h|просити|ask for|höflich etwas haben wollen|Er bittet um Hilfe.|Він просить про допомогу.|He asks for help.|pleading-face
riechen|riecht|roch|gerochen|h|пахнути, нюхати|smell|mit der Nase aufnehmen|Der Kaffee riecht gut.|Кава гарно пахне.|The coffee smells good.|nose
überweisen|überweist|überwies|überwiesen|h|переказувати (гроші)|transfer (money)|Geld von Konto zu Konto schicken|Ich überweise die Miete.|Я переказую орендну плату.|I am transferring the rent.|euro-banknote right-arrow
#w_modal|A1|Модальні дієслова|Modal verbs|Modalverben
können|kann|konnte|gekonnt|h|могти, вміти|can, be able to|die Fähigkeit haben|Ich kann gut schwimmen.|Я добре вмію плавати.|I can swim well.|flexed-biceps
müssen|muss|musste|gemusst|h|мусити|must, have to|es geht nicht anders|Wir müssen früh aufstehen.|Ми мусимо рано вставати.|We have to get up early.|red-exclamation-mark
dürfen|darf|durfte|gedurft|h|мати дозвіл|be allowed to|es ist erlaubt|Hier darf man nicht rauchen.|Тут не можна палити.|You are not allowed to smoke here.|check-mark-button
wollen|will|wollte|gewollt|h|хотіти|want|einen festen Wunsch haben|Sie will Ärztin werden.|Вона хоче стати лікаркою.|She wants to become a doctor.|shooting-star
sollen|soll|sollte|gesollt|h|мати (за дорученням)|be supposed to|jemand anders möchte das so|Ich soll viel Wasser trinken.|Мені сказали пити багато води.|I am supposed to drink a lot of water.|index-pointing-up
mögen|mag|mochte|gemocht|h|любити, подобатися|like|etwas gut finden|Ich mag Schokolade.|Мені подобається шоколад.|I like chocolate.|chocolate-bar red-heart
#w_tisch|A1|За столом|At the table|Am Tisch
das Wasser|die Wasser|вода|water|es kommt aus dem Hahn|Ein Glas Wasser, bitte.|Склянку води, будь ласка.|A glass of water, please.|droplet
der Kaffee|die Kaffees|кава|coffee|er macht am Morgen wach|Der Kaffee ist stark.|Кава міцна.|The coffee is strong.|hot-beverage
der Tee|die Tees|чай|tea|heißes Getränk aus Blättern|Der Tee ist noch heiß.|Чай ще гарячий.|The tea is still hot.|teacup-without-handle
der Saft|die Säfte|сік|juice|Getränk aus Obst|Der Saft ist süß.|Сік солодкий.|The juice is sweet.|beverage-box
der Kuchen|die Kuchen|пиріг|cake|süß und aus dem Ofen|Der Kuchen schmeckt lecker.|Пиріг смачний.|The cake tastes delicious.|shortcake
das Fleisch||мʼясо|meat|es kommt vom Tier|Sie isst kein Fleisch.|Вона не їсть мʼяса.|She does not eat meat.|cut-of-meat
der Fisch|die Fische|риба|fish|er lebt im Wasser|Freitags gibt es Fisch.|По пʼятницях у нас риба.|We have fish on Fridays.|fish
der Reis||рис|rice|kleine weiße Körner aus Asien|Der Reis ist fertig.|Рис готовий.|The rice is ready.|cooked-rice
der Salat|die Salate|салат|salad|kaltes Essen mit Gemüse|Ich nehme einen Salat.|Я візьму салат.|I will have a salad.|green-salad
die Suppe|die Suppen|суп|soup|man isst sie mit dem Löffel|Die Suppe ist zu salzig.|Суп надто солоний.|The soup is too salty.|pot-of-food
die Butter||масло|butter|man streicht sie aufs Brot|Die Butter ist im Kühlschrank.|Масло в холодильнику.|The butter is in the fridge.|butter
der Zucker||цукор|sugar|er macht den Tee süß|Nehmen Sie Zucker?|Ви пʼєте з цукром?|Do you take sugar?|candy
das Salz|die Salze|сіль|salt|weiß, aus dem Meer, nicht süß|In der Suppe fehlt Salz.|У супі бракує солі.|The soup needs salt.|salt
die Banane|die Bananen|банан|banana|krummes gelbes Obst|Die Banane ist reif.|Банан стиглий.|The banana is ripe.|banana
die Tomate|die Tomaten|помідор|tomato|rot und rund, für den Salat|Die Tomaten sind frisch.|Помідори свіжі.|The tomatoes are fresh.|tomato
die Zwiebel|die Zwiebeln|цибуля|onion|beim Schneiden weint man|Schneide bitte die Zwiebel.|Наріж, будь ласка, цибулю.|Please cut the onion.|onion
das Eis||морозиво, лід|ice cream, ice|kalt und süß im Sommer|Möchtest du ein Eis?|Хочеш морозива?|Would you like an ice cream?|soft-ice-cream
der Löffel|die Löffel|ложка|spoon|damit isst man Suppe|Ich brauche einen Löffel.|Мені потрібна ложка.|I need a spoon.|spoon
die Gabel|die Gabeln|виделка|fork|damit isst man Nudeln|Die Gabel liegt links.|Виделка лежить ліворуч.|The fork is on the left.|fork-and-knife
das Messer|die Messer|ніж|knife|damit schneidet man|Das Messer ist scharf.|Ніж гострий.|The knife is sharp.|kitchen-knife
der Teller|die Teller|тарілка|plate|darauf liegt das Essen|Der Teller ist leer.|Тарілка порожня.|The plate is empty.|fork-and-knife-with-plate
das Glas|die Gläser|склянка|glass|daraus trinkt man Wasser|Das Glas ist voll.|Склянка повна.|The glass is full.|tumbler-glass
#w_moebel|A2|Меблі й дім|Furniture and home|Möbel und Haus
der Schrank|die Schränke|шафа|wardrobe|darin hängen die Kleider|Die Jacke hängt im Schrank.|Куртка висить у шафі.|The jacket is in the wardrobe.|coat door
das Sofa|die Sofas|диван|sofa|weich, für zwei oder drei Personen|Das Sofa ist bequem.|Диван зручний.|The sofa is comfortable.|couch-and-lamp
die Lampe|die Lampen|лампа|lamp|sie macht Licht|Die Lampe ist kaputt.|Лампа зламана.|The lamp is broken.|light-bulb
das Regal|die Regale|полиця|shelf|darin stehen Bücher|Das Buch steht im Regal.|Книжка стоїть на полиці.|The book is on the shelf.|books
der Teppich|die Teppiche|килим|carpet|er liegt weich auf dem Boden|Der Teppich ist neu.|Килим новий.|The carpet is new.|yarn house
der Kühlschrank|die Kühlschränke|холодильник|fridge|er hält das Essen kalt|Die Milch ist im Kühlschrank.|Молоко в холодильнику.|The milk is in the fridge.|glass-of-milk snowflake
der Herd|die Herde|плита|stove|darauf kocht man|Ist der Herd aus?|Плита вимкнена?|Is the stove off?|fire cooking
die Waschmaschine|die Waschmaschinen|пральна машина|washing machine|sie macht Kleidung sauber|Die Waschmaschine läuft.|Пральна машина працює.|The washing machine is running.|t-shirt bubbles
der Spiegel|die Spiegel|дзеркало|mirror|darin sieht man sich selbst|Der Spiegel hängt im Bad.|Дзеркало висить у ванній.|The mirror hangs in the bathroom.|mirror
die Dusche|die Duschen|душ|shower|Wasser von oben im Bad|Die Dusche ist frei.|Душ вільний.|The shower is free.|shower
der Aufzug|die Aufzüge|ліфт|lift|er fährt im Haus nach oben|Der Aufzug ist außer Betrieb.|Ліфт не працює.|The lift is out of order.|elevator
die Treppe|die Treppen|сходи|stairs|viele Stufen im Haus|Die Treppe ist steil.|Сходи круті.|The stairs are steep.|house up-right-arrow
der Garten|die Gärten|сад, город|garden|dort wachsen Blumen am Haus|Wir sitzen im Garten.|Ми сидимо в саду.|We are sitting in the garden.|house-with-garden tulip
der Keller|die Keller|підвал|cellar|Raum unter dem Haus|Das Fahrrad steht im Keller.|Велосипед стоїть у підвалі.|The bike is in the cellar.|house down-arrow
#w_wetter|A2|Погода й природа|Weather and nature|Wetter und Natur
die Sonne|die Sonnen|сонце|sun|sie scheint am Tag|Die Sonne scheint.|Світить сонце.|The sun is shining.|sun
der Regen||дощ|rain|Wasser aus den Wolken|Der Regen hört nicht auf.|Дощ не вщухає.|The rain does not stop.|cloud-with-rain
der Schnee||сніг|snow|weiß und kalt im Winter|In den Bergen liegt Schnee.|У горах лежить сніг.|There is snow in the mountains.|snowman
der Wind|die Winde|вітер|wind|Luft in Bewegung|Der Wind ist heute stark.|Вітер сьогодні сильний.|The wind is strong today.|wind-face
die Wolke|die Wolken|хмара|cloud|daraus fällt der Regen|Am Himmel ist keine Wolke.|На небі ні хмарини.|There is not a cloud in the sky.|cloud
das Gewitter|die Gewitter|гроза|thunderstorm|mit Blitz und Donner|Das Gewitter kommt näher.|Гроза наближається.|The thunderstorm is getting closer.|cloud-with-lightning-and-rain
der Himmel||небо|sky|blau über uns|Der Himmel ist blau.|Небо блакитне.|The sky is blue.|sun-behind-small-cloud
der Baum|die Bäume|дерево|tree|große Pflanze mit Blättern|Der Baum ist hundert Jahre alt.|Дереву сто років.|The tree is a hundred years old.|deciduous-tree
die Blume|die Blumen|квітка|flower|bunt, sie riecht gut|Die Blume braucht Wasser.|Квітка потребує води.|The flower needs water.|sunflower
der Wald|die Wälder|ліс|forest|viele Bäume zusammen|Wir gehen im Wald spazieren.|Ми гуляємо в лісі.|We are walking in the forest.|evergreen-tree deer
der Berg|die Berge|гора|mountain|sehr hoch, manchmal mit Schnee|Der Berg ist sehr hoch.|Гора дуже висока.|The mountain is very high.|mountain
der Fluss|die Flüsse|річка|river|Wasser auf dem Weg zum Meer|Der Fluss heißt Neckar.|Річка зветься Неккар.|The river is called the Neckar.|canoe water-wave
der See|die Seen|озеро|lake|Wasser mit Land rundherum|Im Sommer baden wir im See.|Улітку ми купаємося в озері.|In summer we swim in the lake.|duck water-wave
das Meer|die Meere|море|sea|sehr viel salziges Wasser|Wir fahren ans Meer.|Ми їдемо на море.|We are going to the sea.|beach-with-umbrella
der Stern|die Sterne|зірка|star|er leuchtet in der Nacht|Ein Stern leuchtet hell.|Зірка яскраво світить.|A star shines brightly.|glowing-star
#w_tier|A2|Тварини|Animals|Tiere
der Hund|die Hunde|собака|dog|er bellt|Der Hund schläft.|Собака спить.|The dog is sleeping.|dog
die Katze|die Katzen|кішка|cat|sie fängt Mäuse|Die Katze trinkt Milch.|Кішка пʼє молоко.|The cat is drinking milk.|cat
der Vogel|die Vögel|птах|bird|er hat Flügel und singt|Der Vogel singt.|Птах співає.|The bird is singing.|bird
das Pferd|die Pferde|кінь|horse|darauf kann man reiten|Das Pferd ist braun.|Кінь коричневий.|The horse is brown.|horse
die Kuh|die Kühe|корова|cow|sie gibt Milch|Die Kuh frisst Gras.|Корова їсть траву.|The cow is eating grass.|cow
das Schwein|die Schweine|свиня|pig|rosa Tier auf dem Bauernhof|Das Schwein ist rosa.|Свиня рожева.|The pig is pink.|pig
das Huhn|die Hühner|курка|chicken|es legt Eier|Das Huhn legt ein Ei.|Курка несе яйце.|The chicken lays an egg.|chicken
die Maus|die Mäuse|миша|mouse|klein, grau, mag Käse|Die Maus ist schnell.|Миша швидка.|The mouse is fast.|mouse-face
die Biene|die Bienen|бджола|bee|sie macht Honig|Die Biene fliegt zur Blume.|Бджола летить до квітки.|The bee flies to the flower.|honeybee
der Bär|die Bären|ведмідь|bear|groß, stark, schläft im Winter|Der Bär schläft im Winter.|Ведмідь узимку спить.|The bear sleeps in winter.|bear
#w_reise|A2|Подорож і транспорт|Travel and transport|Reise und Verkehr
das Flugzeug|die Flugzeuge|літак|plane|es fliegt|Das Flugzeug landet pünktlich.|Літак сідає вчасно.|The plane lands on time.|airplane
der Flughafen|die Flughäfen|аеропорт|airport|dort starten und landen Maschinen|Wir fahren zum Flughafen.|Ми їдемо в аеропорт.|We are going to the airport.|airplane-departure office-building
das Hotel|die Hotels|готель|hotel|dort schläft man auf Reisen|Das Hotel liegt am Meer.|Готель стоїть біля моря.|The hotel is by the sea.|hotel
der Pass|die Pässe|паспорт|passport|Dokument für die Grenze|Mein Pass ist noch gültig.|Мій паспорт ще дійсний.|My passport is still valid.|passport-control
das Gepäck||багаж|luggage|alle Koffer und Taschen|Das Gepäck ist schwer.|Багаж важкий.|The luggage is heavy.|luggage
die Reise|die Reisen|подорож|trip|man fährt weit weg|Die Reise war lang.|Подорож була довга.|The trip was long.|globe-showing-europe-africa luggage
der Bus|die Busse|автобус|bus|großes Auto für viele Leute|Der Bus kommt gleich.|Автобус зараз приїде.|The bus is coming soon.|bus
das Fahrrad|die Fahrräder|велосипед|bicycle|es hat zwei Räder|Das Fahrrad ist kaputt.|Велосипед зламаний.|The bicycle is broken.|bicycle
das Schiff|die Schiffe|корабель|ship|es fährt auf dem Wasser|Das Schiff fährt nach Hamburg.|Корабель іде до Гамбурга.|The ship is going to Hamburg.|passenger-ship
der Stadtplan|die Stadtpläne|карта міста|city map|darauf sieht man alle Straßen|Haben Sie einen Stadtplan?|У вас є карта міста?|Do you have a city map?|world-map cityscape
die Kreuzung|die Kreuzungen|перехрестя|crossroads|dort treffen sich zwei Straßen|An der Kreuzung gehen Sie links.|На перехресті йдіть ліворуч.|Turn left at the crossroads.|motorway multiply
die Ampel|die Ampeln|світлофор|traffic light|rot, gelb, grün|Die Ampel ist rot.|На світлофорі червоний.|The traffic light is red.|vertical-traffic-light
die Abfahrt|die Abfahrten|відправлення|departure|dann fährt der Zug los|Die Abfahrt ist um acht Uhr.|Відправлення о восьмій.|Departure is at eight.|station stopwatch
#w_hobby|A2|Вільний час|Free time|Freizeit
das Buch|die Bücher|книжка|book|darin liest man|Das Buch ist spannend.|Книжка захоплива.|The book is exciting.|open-book
die Musik||музика|music|man hört sie im Radio|Die Musik gefällt mir.|Музика мені подобається.|I like the music.|musical-notes
der Film|die Filme|фільм|film|den sieht man im Kino|Der Film beginnt um acht.|Фільм починається о восьмій.|The film starts at eight.|clapper-board
das Spiel|die Spiele|гра|game|mit Regeln und viel Spaß|Das Spiel dauert 90 Minuten.|Гра триває 90 хвилин.|The game lasts 90 minutes.|game-die
der Ball|die Bälle|мʼяч|ball|rund, für viele Sportarten|Der Ball ist im Tor.|Мʼяч у воротах.|The ball is in the goal.|soccer-ball goal-net
das Lied|die Lieder|пісня|song|das singt man|Das Lied ist sehr bekannt.|Пісня дуже відома.|The song is very well known.|musical-score
das Bild|die Bilder|картина, зображення|picture|es hängt an der Wand|Das Bild hängt über dem Sofa.|Картина висить над диваном.|The picture hangs above the sofa.|framed-picture
das Geschenk|die Geschenke|подарунок|present|man bekommt es zum Geburtstag|Danke für das Geschenk!|Дякую за подарунок!|Thank you for the present!|wrapped-gift
der Geburtstag|die Geburtstage|день народження|birthday|einmal im Jahr mit Kuchen|Wann hast du Geburtstag?|Коли в тебе день народження?|When is your birthday?|birthday-cake
das Fest|die Feste|свято|celebration|viele Leute feiern|Das Fest war toll.|Свято було чудове.|The celebration was great.|party-popper
das Handy|die Handys|мобільний телефон|mobile phone|Telefon für die Tasche|Mein Handy ist leer.|Мій телефон розрядився.|My phone is dead.|mobile-phone
der Computer|die Computer|компʼютер|computer|Maschine für E-Mails und Internet|Der Computer ist langsam.|Компʼютер повільний.|The computer is slow.|desktop-computer
die Zeitung|die Zeitungen|газета|newspaper|Nachrichten auf Papier|Er liest jeden Tag Zeitung.|Він щодня читає газету.|He reads the newspaper every day.|newspaper
#w_schule|A2|Навчання|Learning|Lernen
der Lehrer|die Lehrer|вчитель|teacher (man)|er unterrichtet|Der Lehrer erklärt die Regel.|Вчитель пояснює правило.|The teacher explains the rule.|man-teacher
die Lehrerin|die Lehrerinnen|вчителька|teacher (woman)|sie unterrichtet|Die Lehrerin ist geduldig.|Вчителька терпляча.|The teacher is patient.|woman-teacher
der Schüler|die Schüler|учень|pupil|Kind im Unterricht|Der Schüler macht Hausaufgaben.|Учень робить домашнє завдання.|The pupil is doing homework.|backpack
der Kurs|die Kurse|курс|course|Unterricht für einige Wochen|Der Kurs beginnt im Mai.|Курс починається у травні.|The course starts in May.|graduation-cap
das Heft|die Hefte|зошит|exercise book|darin schreibt man im Unterricht|Schreib das bitte ins Heft.|Запиши це, будь ласка, в зошит.|Please write it in your exercise book.|notebook
der Stift|die Stifte|ручка, олівець|pen|damit schreibt man|Hast du einen Stift?|У тебе є ручка?|Do you have a pen?|pen
die Aufgabe|die Aufgaben|завдання|task|das muss man machen|Die Aufgabe ist leicht.|Завдання легке.|The task is easy.|clipboard
der Fehler|die Fehler|помилка|mistake|etwas ist falsch|Aus jedem Fehler lernt man etwas.|На кожній помилці чогось навчаєшся.|You learn something from every mistake.|cross-mark
die Prüfung|die Prüfungen|іспит|exam|Test am Ende eines Kurses|Die Prüfung ist im Juni.|Іспит у червні.|The exam is in June.|memo
das Wort|die Wörter|слово|word|es besteht aus Buchstaben|Wie schreibt man das Wort?|Як пишеться це слово?|How do you spell the word?|input-latin-letters
die Sprache|die Sprachen|мова|language|damit spricht man miteinander|Deutsch ist eine schöne Sprache.|Німецька — гарна мова.|German is a beautiful language.|speaking-head globe-with-meridians
die Frage|die Fragen|питання|question|am Ende steht ein ?|Ich habe eine Frage.|У мене є питання.|I have a question.|red-question-mark speech-balloon
die Antwort|die Antworten|відповідь|answer|sie kommt nach der Frage|Die Antwort ist richtig.|Відповідь правильна.|The answer is correct.|check-mark speech-balloon
der Satz|die Sätze|речення|sentence|viele Wörter mit einem Punkt am Ende|Der Satz ist zu lang.|Речення задовге.|The sentence is too long.|writing-hand
das Beispiel|die Beispiele|приклад|example|es macht die Regel klar|Können Sie ein Beispiel geben?|Можете навести приклад?|Can you give an example?|light-bulb speech-balloon
#w_koerper|A2|Тіло|Body|Körper
der Arm|die Arme|рука (уся)|arm|von der Schulter bis zur Hand|Mein Arm tut weh.|У мене болить рука.|My arm hurts.|flexed-biceps
das Bein|die Beine|нога (уся)|leg|damit läuft man|Er hat sich das Bein gebrochen.|Він зламав ногу.|He broke his leg.|leg
der Rücken|die Rücken|спина|back|hinten, vom Hals bis zum Po|Der Rücken tut mir weh.|У мене болить спина.|My back hurts.|person-getting-massage
die Nase|die Nasen|ніс|nose|damit riecht man|Meine Nase läuft.|У мене тече з носа.|My nose is running.|nose
der Mund|die Münder|рот|mouth|damit isst und spricht man|Bitte öffnen Sie den Mund.|Відкрийте, будь ласка, рот.|Please open your mouth.|mouth
das Ohr|die Ohren|вухо|ear|damit hört man|Mein linkes Ohr tut weh.|У мене болить ліве вухо.|My left ear hurts.|ear
das Herz|die Herzen|серце|heart|es schlägt in der Brust|Das Herz schlägt schnell.|Серце бʼється швидко.|The heart beats fast.|anatomical-heart
der Finger|die Finger|палець (руки)|finger|fünf an jeder Hand|Der Finger blutet.|Палець кровить.|The finger is bleeding.|backhand-index-pointing-up
der Hals|die Hälse|шия, горло|neck, throat|zwischen Kopf und Schultern|Ich habe Schmerzen im Hals.|У мене болить горло.|I have a sore throat.|giraffe
das Haar|die Haare|волосся, волосина|hair|es wächst auf dem Kopf|Ihre Haare sind lang.|У неї довге волосся.|Her hair is long.|person-getting-haircut
#w_frage|A1|Питальні слова|Question words|Fragewörter
wer|хто|who|Frage nach einer Person|Wer ist das?|Хто це?|Who is that?|bust-in-silhouette red-question-mark
was|що|what|Frage nach einer Sache|Was kostet das?|Скільки це коштує?|What does it cost?|package red-question-mark
wo|де|where|Frage nach dem Ort|Wo ist die Toilette?|Де туалет?|Where is the toilet?|round-pushpin red-question-mark
wohin|куди|where to|Frage nach dem Ziel|Wohin fährst du?|Куди ти їдеш?|Where are you going?|compass right-arrow
woher|звідки|where from|Frage nach dem Anfang des Weges|Woher kommen Sie?|Звідки ви?|Where are you from?|globe-showing-europe-africa red-question-mark
wann|коли|when|Frage nach der Zeit|Wann beginnt der Kurs?|Коли починається курс?|When does the course start?|alarm-clock red-question-mark
warum|чому|why|Frage nach dem Grund|Warum lernst du Deutsch?|Чому ти вчиш німецьку?|Why are you learning German?|thinking-face
wie|як|how|Frage nach der Art|Wie geht es Ihnen?|Як ваші справи?|How are you?|gear red-question-mark
#w_gefuehl|B1|Почуття й характер|Feelings and character|Gefühle und Charakter
glücklich|щасливий|happy|sehr zufrieden mit dem Leben|Sie sieht glücklich aus.|Вона виглядає щасливою.|She looks happy.|beaming-face-with-smiling-eyes
traurig|сумний|sad|man möchte weinen|Warum bist du so traurig?|Чому тобі так сумно?|Why are you so sad?|crying-face
wütend|лютий, розгніваний|furious|sehr böse auf jemanden|Der Kunde ist wütend.|Клієнт розлючений.|The customer is furious.|pouting-face
nervös|знервований|nervous|unruhig vor einer Prüfung|Vor der Prüfung bin ich nervös.|Перед іспитом я нервуюся.|I am nervous before the exam.|anxious-face-with-sweat
stolz|гордий|proud|froh über den eigenen Erfolg|Wir sind stolz auf dich.|Ми пишаємося тобою.|We are proud of you.|peacock
neugierig|допитливий|curious|man will alles wissen|Kinder sind neugierig.|Діти допитливі.|Children are curious.|face-with-monocle
enttäuscht|розчарований|disappointed|es war nicht so gut wie gehofft|Er ist von dem Film enttäuscht.|Він розчарований фільмом.|He is disappointed with the film.|disappointed-face
überrascht|здивований|surprised|das hat man nicht erwartet|Ich bin überrascht.|Я здивований.|I am surprised.|astonished-face
einsam|самотній|lonely|ohne Freunde und traurig darüber|In der neuen Stadt fühlt sie sich einsam.|У новому місті вона почувається самотньо.|She feels lonely in the new city.|desert-island
freundlich|привітний|friendly|nett zu anderen|Die Nachbarn sind freundlich.|Сусіди привітні.|The neighbours are friendly.|smiling-face-with-smiling-eyes
höflich|ввічливий|polite|mit guten Manieren|Bleiben Sie bitte höflich.|Залишайтеся, будь ласка, ввічливими.|Please stay polite.|person-bowing
ehrlich|чесний|honest|man sagt die Wahrheit|Sei bitte ehrlich zu mir.|Будь ласка, будь зі мною чесним.|Please be honest with me.|smiling-face-with-halo
fleißig|старанний|hard-working|man arbeitet viel und gern|Die Schülerin ist fleißig.|Учениця старанна.|The pupil is hard-working.|ant
faul|ледачий|lazy|man will nichts tun|Am Sonntag bin ich faul.|У неділю я ледарюю.|I am lazy on Sundays.|sloth
geduldig|терплячий|patient|man kann ruhig warten|Der Arzt ist sehr geduldig.|Лікар дуже терплячий.|The doctor is very patient.|turtle
mutig|сміливий|brave|ohne Angst|Die Feuerwehrfrau ist mutig.|Пожежниця смілива.|The firefighter is brave.|lion
die Angst|die Ängste|страх|fear|Gefühl bei Gefahr|Sie hat Angst vor Hunden.|Вона боїться собак.|She is afraid of dogs.|fearful-face
die Freude|die Freuden|радість|joy|schönes Gefühl|Das Lernen macht mir Freude.|Навчання приносить мені радість.|I enjoy learning.|smiling-face-with-smiling-eyes sparkles
die Liebe||любов|love|das stärkste Gefühl|Liebe braucht Zeit.|Любов потребує часу.|Love takes time.|two-hearts
die Hoffnung|die Hoffnungen|надія|hope|der Glaube, dass es gut wird|Gib die Hoffnung nicht auf!|Не втрачай надії!|Do not give up hope!|seedling rainbow
#w_umwelt|B1|Довкілля|Environment|Umwelt
die Umwelt||довкілля|environment|Luft, Wasser, Pflanzen, Tiere|Plastik schadet der Umwelt.|Пластик шкодить довкіллю.|Plastic harms the environment.|globe-showing-europe-africa green-heart
die Energie|die Energien|енергія|energy|Kraft für Licht und Maschinen|Wind liefert Energie.|Вітер дає енергію.|Wind supplies energy.|high-voltage
der Strom||струм, електрика|electricity|er kommt aus der Steckdose|Der Strom ist teurer geworden.|Електрика подорожчала.|Electricity has become more expensive.|electric-plug
die Luft||повітря|air|die atmet man ein|Die Luft im Wald ist frisch.|Повітря в лісі свіже.|The air in the forest is fresh.|leaf-fluttering-in-wind
der Abfall|die Abfälle|відходи|waste|das wirft man weg|Der Abfall kommt in die Tonne.|Відходи йдуть у бак.|The waste goes in the bin.|wastebasket
die Pflanze|die Pflanzen|рослина|plant|sie braucht Wasser und Licht|Die Pflanze steht am Fenster.|Рослина стоїть біля вікна.|The plant stands by the window.|potted-plant
das Klima||клімат|climate|Wetter über viele Jahre|Das Klima ändert sich.|Клімат змінюється.|The climate is changing.|thermometer globe-with-meridians
schützen|schützt|schützte|geschützt|h|захищати|protect|vor Gefahr bewahren|Wir müssen die Natur schützen.|Ми мусимо захищати природу.|We must protect nature.|shield
sparen|spart|sparte|gespart|h|заощаджувати|save|weniger verbrauchen oder ausgeben|So sparen wir Wasser.|Так ми заощаджуємо воду.|This is how we save water.|money-bag
trennen|trennt|trennte|getrennt|h|розділяти, сортувати|separate|Dinge nach Sorten teilen|In Deutschland trennt man den Müll.|У Німеччині сортують сміття.|In Germany people separate their rubbish.|recycling-symbol
werfen|wirft|warf|geworfen|h|кидати|throw|mit der Hand durch die Luft schicken|Er wirft das Papier in den Müll.|Він кидає папір у смітник.|He throws the paper in the bin.|flying-disc
gießen|gießt|goss|gegossen|h|поливати, лити|water, pour|Wasser auf Pflanzen geben|Ich gieße jeden Abend die Blumen.|Я щовечора поливаю квіти.|I water the flowers every evening.|tulip sweat-droplets
#w_medien|B1|Медіа й техніка|Media and technology|Medien und Technik
die Nachricht|die Nachrichten|новина, повідомлення|news, message|eine neue Information|Ich schicke dir eine Nachricht.|Я надішлю тобі повідомлення.|I will send you a message.|envelope-with-arrow
das Internet||інтернет|internet|Netz für die ganze Welt|Das Internet funktioniert nicht.|Інтернет не працює.|The internet is not working.|globe-with-meridians laptop
die Datei|die Dateien|файл|file|gespeicherte Information am PC|Die Datei ist zu groß.|Файл завеликий.|The file is too big.|page-facing-up
der Drucker|die Drucker|принтер|printer|er bringt Texte auf Papier|Der Drucker hat kein Papier.|У принтері немає паперу.|The printer has no paper.|printer
das Passwort|die Passwörter|пароль|password|geheim, für das Konto|Ich habe mein Passwort vergessen.|Я не памʼятаю свій пароль.|I have forgotten my password.|locked-with-key
der Bildschirm|die Bildschirme|екран|screen|darauf sieht man alles am PC|Der Bildschirm bleibt schwarz.|Екран лишається чорним.|The screen stays black.|desktop-computer eyes
speichern|speichert|speicherte|gespeichert|h|зберігати (дані)|save (data)|Daten sicher ablegen|Speichern Sie bitte den Text.|Збережіть, будь ласка, текст.|Please save the text.|floppy-disk
löschen|löscht|löschte|gelöscht|h|видаляти, гасити|delete, put out|ganz entfernen|Kann ich die Mail löschen?|Можна видалити лист?|Can I delete the email?|wastebasket cross-mark
drucken|druckt|druckte|gedruckt|h|друкувати|print|auf Papier bringen|Können Sie das Formular drucken?|Можете надрукувати бланк?|Can you print the form?|printer page-facing-up
senden|sendet|sandte|gesandt|h|надсилати|send|auf den Weg zu jemandem bringen|Bitte senden Sie uns die Unterlagen.|Будь ласка, надішліть нам документи.|Please send us the documents.|outbox-tray
laden|lädt|lud|geladen|h|заряджати, вантажити|charge, load|Strom oder Ware hineinbringen|Ich muss mein Handy laden.|Мені треба зарядити телефон.|I need to charge my phone.|electric-plug battery
die Werbung||реклама|advertising|sie will etwas verkaufen|Im Fernsehen kommt viel Werbung.|По телевізору багато реклами.|There is a lot of advertising on TV.|megaphone
#w_stark1|B1|Сильні дієслова, частина 1|Strong verbs, part 1|Starke Verben, Teil 1
beißen|beißt|biss|gebissen|h|кусати|bite|mit den Zähnen packen|Der Hund beißt nicht.|Собака не кусається.|The dog does not bite.|crocodile
beraten|berät|beriet|beraten|h|консультувати|advise|jemandem Tipps geben|Die Verkäuferin berät den Kunden.|Продавчиня консультує клієнта.|The shop assistant advises the customer.|office-worker information
beschließen|beschließt|beschloss|beschlossen|h|вирішувати, ухвалювати|decide|einen festen Plan fassen|Der Bundestag beschließt Gesetze.|Бундестаг ухвалює закони.|The Bundestag passes laws.|judge check-mark
beschreiben|beschreibt|beschrieb|beschrieben|h|описувати|describe|sagen, wie etwas aussieht|Beschreiben Sie bitte das Bild.|Опишіть, будь ласка, картинку.|Please describe the picture.|framed-picture speech-balloon
besitzen|besitzt|besaß|besessen|h|володіти|own|etwas gehört einem|Sie besitzt ein kleines Haus.|Вона володіє невеликим будинком.|She owns a small house.|house key
betrügen|betrügt|betrog|betrogen|h|обманювати, шахраювати|cheat|jemanden für Geld belügen|Der Mann hat viele Kunden betrogen.|Цей чоловік обманув багатьох клієнтів.|The man cheated many customers.|disguised-face
beweisen|beweist|bewies|bewiesen|h|доводити|prove|zeigen, dass es wahr ist|Können Sie das beweisen?|Ви можете це довести?|Can you prove that?|detective
bieten|bietet|bot|geboten|h|давати, пропонувати|offer|möglich machen, geben wollen|Die Stadt bietet viele Kurse.|Місто пропонує багато курсів.|The city offers many courses.|palm-up-hand
brechen|bricht|brach|gebrochen|h|ламати|break|kaputt in zwei Teile machen|Er bricht das Brot in zwei Teile.|Він ламає хліб на дві частини.|He breaks the bread in two.|broken-chain
brennen|brennt|brannte|gebrannt|h|горіти|burn|in Flammen stehen|Das Licht brennt noch.|Світло ще горить.|The light is still on.|candle
erschrecken|erschrickt|erschrak|erschrocken|s|злякатися|be startled|plötzlich Angst bekommen|Das Kind erschrickt vor dem Hund.|Дитина лякається собаки.|The child is startled by the dog.|face-screaming-in-fear
fangen|fängt|fing|gefangen|h|ловити|catch|aus der Luft nehmen und halten|Fang den Ball!|Лови мʼяч!|Catch the ball!|fishing-pole
fliehen|flieht|floh|geflohen|s|утікати|flee|schnell vor Gefahr weglaufen|Viele Menschen fliehen vor dem Krieg.|Багато людей тікають від війни.|Many people flee from war.|person-running dashing-away
fließen|fließt|floss|geflossen|s|текти|flow|sich wie Wasser bewegen|Der Rhein fließt in die Nordsee.|Рейн тече до Північного моря.|The Rhine flows into the North Sea.|water-wave right-arrow
fressen|frisst|fraß|gefressen|h|їсти (про тварин)|eat (animals)|das tun Tiere mit ihrem Futter|Die Kuh frisst Gras.|Корова їсть траву.|The cow eats grass.|cow-face herb
heben|hebt|hob|gehoben|h|піднімати|lift|nach oben bewegen|Der Koffer ist zu schwer zum Heben.|Валіза заважка, щоб її підняти.|The suitcase is too heavy to lift.|person-lifting-weights up-arrow
klingen|klingt|klang|geklungen|h|звучати|sound|so hört es sich an|Das klingt gut.|Це звучить добре.|That sounds good.|bell
messen|misst|maß|gemessen|h|міряти|measure|die Größe herausfinden|Der Arzt misst das Fieber.|Лікар міряє температуру.|The doctor takes the temperature.|straight-ruler
nennen|nennt|nannte|genannt|h|називати|name, call|einen Namen sagen|Nennen Sie bitte drei Beispiele.|Назвіть, будь ласка, три приклади.|Please name three examples.|label
raten|rät|riet|geraten|h|радити, вгадувати|advise, guess|sagen, was jemand tun soll; oder ohne Wissen antworten|Was raten Sie mir?|Що ви мені порадите?|What do you advise me?|thinking-face light-bulb
#w_stark2|B1|Сильні дієслова, частина 2|Strong verbs, part 2|Starke Verben, Teil 2
reiten|reitet|ritt|geritten|s|їздити верхи|ride (a horse)|auf einem Pferd sitzen|Sie reitet jeden Samstag.|Вона щосуботи їздить верхи.|She goes riding every Saturday.|horse-racing
rennen|rennt|rannte|gerannt|s|бігти, мчати|run|sehr schnell laufen|Er rennt zum Bus.|Він біжить до автобуса.|He runs to the bus.|person-running
schieben|schiebt|schob|geschoben|h|штовхати, сунути|push|von hinten bewegen|Sie schiebt den Kinderwagen.|Вона штовхає дитячий візок.|She is pushing the pram.|shopping-cart dashing-away
schießen|schießt|schoss|geschossen|h|стріляти, бити (мʼяч)|shoot|mit Kraft wegschicken, zum Beispiel einen Ball|Er schießt ein Tor.|Він забиває гол.|He scores a goal.|bow-and-arrow
schlagen|schlägt|schlug|geschlagen|h|бити|hit, beat|hart mit der Hand treffen|Mein Herz schlägt schnell.|Моє серце швидко бʼється.|My heart is beating fast.|boxing-glove
schreien|schreit|schrie|geschrien|h|кричати|shout, scream|sehr laut rufen|Das Baby schreit.|Немовля кричить.|The baby is screaming.|megaphone face-with-open-mouth
schweigen|schweigt|schwieg|geschwiegen|h|мовчати|be silent|nichts sagen|Alle schweigen.|Усі мовчать.|Everyone is silent.|zipper-mouth-face
stechen|sticht|stach|gestochen|h|колоти, жалити|sting, prick|mit einer Spitze verletzen|Die Mücke hat mich gestochen.|Мене вкусив комар.|The mosquito bit me.|mosquito
stehlen|stiehlt|stahl|gestohlen|h|красти|steal|nehmen, was einem nicht gehört|Jemand hat mein Fahrrad gestohlen.|Хтось украв мій велосипед.|Someone has stolen my bike.|ninja money-bag
stoßen|stößt|stieß|gestoßen|h|вдаряти, штурхати|bump, push|kurz und hart berühren|Stoß dir nicht den Kopf!|Не вдарся головою!|Do not bump your head!|collision
treiben|treibt|trieb|getrieben|h|займатися (спортом), гнати|do (sport), drive|zum Beispiel Sport machen|Treiben Sie Sport?|Ви займаєтеся спортом?|Do you do any sport?|person-bouncing-ball
treten|tritt|trat|getreten|h|наступати, копати ногою|step, kick|mit dem Fuß berühren|Er tritt gegen den Ball.|Він бʼє ногою по мʼячу.|He kicks the ball.|footprints
unterscheiden|unterscheidet|unterschied|unterschieden|h|розрізняти|distinguish|sehen, was anders ist|Ich kann die Zwillinge nicht unterscheiden.|Я не можу розрізнити близнюків.|I cannot tell the twins apart.|red-apple green-apple
vermeiden|vermeidet|vermied|vermieden|h|уникати|avoid|etwas nicht passieren lassen|So vermeiden Sie Fehler.|Так ви уникнете помилок.|This is how you avoid mistakes.|warning left-arrow-curving-right
verschwinden|verschwindet|verschwand|verschwunden|s|зникати|disappear|plötzlich nicht mehr da sein|Mein Schlüssel ist verschwunden.|Мій ключ зник.|My key has disappeared.|ghost
wenden|wendet|wendete|gewendet|h|перевертати, розвертати|turn|auf die andere Seite drehen|Bitte wenden!|Переверніть, будь ласка!|Please turn over!|counterclockwise-arrows-button
ziehen|zieht|zog|gezogen|h|тягнути|pull|zu sich her bewegen|An der Tür steht: Ziehen.|На дверях написано: на себе.|The door says: pull.|sled
hängen|hängt|hing|gehangen|h|висіти|hang|oben fest sein, unten frei|Das Bild hängt schief.|Картина висить криво.|The picture is hanging crooked.|framed-picture hook
backen|backt|backte|gebacken|h|пекти|bake|im Ofen machen|Oma backt einen Kuchen.|Бабуся пече пиріг.|Grandma is baking a cake.|pie
braten|brät|briet|gebraten|h|смажити|fry, roast|in heißem Öl garen|Er brät zwei Eier.|Він смажить два яйця.|He is frying two eggs.|cooking fire
scheiden|scheidet|schied|geschieden|h|розлучати|divorce|eine Ehe beenden|Meine Nachbarn lassen sich scheiden.|Мої сусіди розлучаються.|My neighbours are getting divorced.|broken-heart ring
#w_konn|B1|Маленькі слова, що звʼязують думки|Small words that link ideas|Kleine Wörter, die Gedanken verbinden
trotzdem|попри це, все одно|nevertheless|es gibt ein Aber, doch man tut es|Es regnet, trotzdem gehe ich raus.|Іде дощ, але я все одно вийду.|It is raining, but I am going out anyway.|umbrella-with-rain-drops person-walking
deshalb|тому|therefore|aus diesem Grund|Ich bin krank, deshalb bleibe ich zu Hause.|Я хворію, тому лишаюся вдома.|I am ill, therefore I am staying at home.|right-arrow light-bulb
außerdem|крім того|besides|und noch etwas dazu|Die Wohnung ist klein und außerdem teuer.|Квартира мала і, крім того, дорога.|The flat is small and also expensive.|plus
obwohl|хоча|although|auch wenn etwas dagegen spricht|Obwohl er müde ist, arbeitet er weiter.|Хоча він утомлений, він працює далі.|Although he is tired, he keeps working.|yin-yang
während|під час, поки|while, during|in derselben Zeit|Während ich koche, liest du vor.|Поки я готую, ти читаєш уголос.|While I cook, you read aloud.|cooking open-book
bevor|перш ніж|before|wenn das andere noch nicht passiert ist|Wasch dir die Hände, bevor du isst.|Помий руки, перш ніж їсти.|Wash your hands before you eat.|last-track-button
nachdem|після того як|after|wenn das andere fertig ist|Nachdem ich gegessen habe, gehe ich spazieren.|Після того як поїм, я йду гуляти.|After I have eaten, I go for a walk.|next-track-button
sobald|щойно, як тільки|as soon as|gleich, wenn es so weit ist|Ruf mich an, sobald du da bist.|Подзвони мені, щойно будеш на місці.|Call me as soon as you are there.|stopwatch check-mark
sondern|а (не те, а інше)|but rather|nicht das eine, das andere|Er kommt nicht heute, sondern morgen.|Він прийде не сьогодні, а завтра.|He is not coming today but tomorrow.|cross-mark check-mark-button
eigentlich|власне, загалом|actually|wenn man genau ist|Eigentlich habe ich keine Zeit.|Власне, у мене немає часу.|Actually I have no time.|thought-balloon
wahrscheinlich|мабуть, імовірно|probably|fast sicher|Wahrscheinlich kommt der Bus später.|Мабуть, автобус запізниться.|The bus will probably be late.|crystal-ball
hoffentlich|сподіваюся|hopefully|so wünscht man es sich|Hoffentlich bestehe ich die Prüfung.|Сподіваюся, я складу іспит.|Hopefully I will pass the exam.|crossed-fingers
plötzlich|раптом|suddenly|ganz schnell und ohne Warnung|Plötzlich ging das Licht aus.|Раптом згасло світло.|Suddenly the light went out.|high-voltage red-exclamation-mark
ungefähr|приблизно|approximately|nicht ganz genau|Der Weg dauert ungefähr zehn Minuten.|Дорога займає приблизно десять хвилин.|The journey takes about ten minutes.|wavy-dash
mindestens|щонайменше|at least|nicht weniger als|Sie brauchen mindestens 60 Punkte.|Вам треба щонайменше 60 балів.|You need at least 60 points.|chart-increasing
höchstens|щонайбільше|at most|nicht mehr als|Das dauert höchstens eine Stunde.|Це триває щонайбільше годину.|It takes an hour at most.|chart-decreasing
sofort|негайно, одразу|immediately|ohne zu warten|Kommen Sie bitte sofort!|Прийдіть, будь ласка, негайно!|Please come immediately!|rocket stopwatch
endlich|нарешті|finally|nach langem Warten|Endlich ist Wochenende!|Нарешті вихідні!|It is finally the weekend!|chequered-flag
fast|майже|almost|nicht ganz, aber nah dran|Ich bin fast fertig.|У мене майже все готово.|I am almost done.|hundred-points minus
#w_staat|B1|Держава й суспільство|State and society|Staat und Gesellschaft
der Staat|die Staaten|держава|state|Land mit einer Regierung|Der Staat hilft Familien.|Держава допомагає родинам.|The state helps families.|classical-building
die Demokratie|die Demokratien|демократія|democracy|das Volk entscheidet|Deutschland ist eine Demokratie.|Німеччина є демократією.|Germany is a democracy.|ballot-box-with-ballot people-hugging
die Wahl|die Wahlen|вибори, вибір|election, choice|man gibt seine Stimme ab|Die Wahl ist am Sonntag.|Вибори в неділю.|The election is on Sunday.|ballot-box-with-ballot
die Partei|die Parteien|партія|political party|politische Gruppe|Welche Partei hat gewonnen?|Яка партія перемогла?|Which party won?|triangular-flag busts-in-silhouette
die Regierung|die Regierungen|уряд|government|sie leitet das Land|Die Regierung plant ein neues Gesetz.|Уряд планує новий закон.|The government is planning a new law.|classical-building briefcase
der Bürger|die Bürger|громадянин|citizen|er gehört zu einem Land|Jeder Bürger hat Rechte.|Кожен громадянин має права.|Every citizen has rights.|identification-card
die Freiheit|die Freiheiten|свобода|freedom|man darf selbst entscheiden|Freiheit ist ein hohes Gut.|Свобода є великою цінністю.|Freedom is a great good.|dove
die Verfassung|die Verfassungen|конституція|constitution|das wichtigste Gesetz im Land|Das Grundgesetz ist die deutsche Verfassung.|Основний закон є німецькою конституцією.|The Basic Law is the German constitution.|scroll
das Gericht|die Gerichte|суд, страва|court, dish|dort arbeitet ein Richter|Das Gericht entscheidet morgen.|Суд вирішить завтра.|The court decides tomorrow.|balance-scale
der Richter|die Richter|суддя|judge|er entscheidet im Prozess|Der Richter ist unabhängig.|Суддя незалежний.|The judge is independent.|judge
die Steuer|die Steuern|податок|tax|Geld für den Staat|Die Steuer wird vom Lohn abgezogen.|Податок вираховують із зарплати.|The tax is taken from the wage.|euro-banknote classical-building
die Polizei||поліція|police|man ruft sie unter 110|Bitte rufen Sie die Polizei!|Викличте, будь ласка, поліцію!|Please call the police!|police-car
der Krieg|die Kriege|війна|war|Kampf zwischen Ländern|Der Krieg dauerte sechs Jahre.|Війна тривала шість років.|The war lasted six years.|military-helmet
der Frieden||мир|peace|Zeit ohne Kampf|Wir wünschen uns Frieden.|Ми бажаємо миру.|We wish for peace.|peace-symbol
die Grenze|die Grenzen|кордон, межа|border|Linie zwischen zwei Ländern|An der Grenze gab es eine Kontrolle.|На кордоні була перевірка.|There was a check at the border.|customs
die Religion|die Religionen|релігія|religion|Glaube an Gott oder Götter|Die Religion ist Privatsache.|Релігія є приватною справою.|Religion is a private matter.|place-of-worship
die Meinung|die Meinungen|думка|opinion|was man über etwas denkt|Meiner Meinung nach ist das richtig.|На мою думку, це правильно.|In my opinion that is right.|thought-balloon speaking-head
die Mehrheit|die Mehrheiten|більшість|majority|mehr als die Hälfte|Die Mehrheit ist dafür.|Більшість за.|The majority is in favour.|bar-chart busts-in-silhouette
das Bundesland|die Bundesländer|федеральна земля|federal state|Deutschland hat 16 davon|Baden-Württemberg ist ein Bundesland.|Баден-Вюртемберг є федеральною землею.|Baden-Württemberg is a federal state.|puzzle-piece
wählen|wählt|wählte|gewählt|h|вибирати, голосувати|choose, vote|sich für eines entscheiden|Ab 18 darf man den Bundestag wählen.|З 18 років можна обирати бундестаг.|From 18 you may vote for the Bundestag.|ballot-box-with-ballot check-mark
#w_geld|B1|Гроші й покупки|Money and shopping|Geld und Einkaufen
das Geld|die Gelder|гроші|money|damit bezahlt man|Ich habe kein Geld dabei.|У мене немає з собою грошей.|I have no money with me.|euro-banknote
die Bank|die Banken|банк|bank|dort hat man sein Konto|Die Bank schließt um vier.|Банк зачиняється о четвертій.|The bank closes at four.|bank
der Preis|die Preise|ціна, приз|price, prize|so viel kostet es|Der Preis ist gestiegen.|Ціна зросла.|The price has gone up.|label coin
die Quittung|die Quittungen|квитанція|receipt|Papier nach dem Bezahlen|Brauchen Sie eine Quittung?|Вам потрібна квитанція?|Do you need a receipt?|receipt
der Rabatt|die Rabatte|знижка|discount|man zahlt weniger|Heute gibt es zehn Prozent Rabatt.|Сьогодні десять відсотків знижки.|There is a ten percent discount today.|label chart-decreasing
die Größe|die Größen|розмір|size|zum Beispiel S, M oder L|Haben Sie das in Größe 40?|Це є у вас у розмірі 40?|Do you have this in size 40?|t-shirt straight-ruler
der Kredit|die Kredite|кредит|loan|geliehenes Geld von der Bank|Wir zahlen den Kredit zurück.|Ми виплачуємо кредит.|We are paying back the loan.|bank euro-banknote
bestellen|bestellt|bestellte|bestellt|h|замовляти|order|sagen, was man haben will|Ich möchte einen Kaffee bestellen.|Я хочу замовити каву.|I would like to order a coffee.|bellhop-bell fork-and-knife
um·tauschen|tauscht um|tauschte um|umgetauscht|h|обмінювати (товар)|exchange|zurückgeben und etwas anderes nehmen|Kann ich die Hose umtauschen?|Можна обміняти ці штани?|Can I exchange these trousers?|jeans counterclockwise-arrows-button
aus·geben|gibt aus|gab aus|ausgegeben|h|витрачати|spend|Geld für Dinge zahlen|Sie gibt viel Geld für Kleidung aus.|Вона витрачає багато грошей на одяг.|She spends a lot of money on clothes.|money-with-wings
günstig|вигідний, недорогий|good value|guter Preis|Das ist ein günstiges Angebot.|Це вигідна пропозиція.|That is a good-value offer.|coin thumbs-up
kostenlos|безкоштовний|free of charge|man zahlt nichts|Der Eintritt ist kostenlos.|Вхід безкоштовний.|Admission is free.|free-button
#w_gesund2|B1|Здоровʼя: хвороби й допомога|Health: illness and help|Gesundheit: Krankheit und Hilfe
der Unfall|die Unfälle|нещасний випадок, аварія|accident|zum Beispiel zwei Autos stoßen zusammen|Auf der Autobahn gab es einen Unfall.|На автобані сталася аварія.|There was an accident on the motorway.|automobile collision
die Verletzung|die Verletzungen|травма|injury|zum Beispiel eine Wunde|Die Verletzung ist nicht schlimm.|Травма не страшна.|The injury is not serious.|face-with-head-bandage
der Husten||кашель|cough|laut aus dem Hals, bei Erkältung|Der Husten wird besser.|Кашель слабшає.|The cough is getting better.|lungs
der Schnupfen||нежить|cold, runny nose|die Nase läuft|Ich habe Schnupfen.|У мене нежить.|I have a runny nose.|sneezing-face
die Tablette|die Tabletten|таблетка|tablet, pill|kleine runde Medizin|Nehmen Sie eine Tablette am Abend.|Приймайте одну таблетку ввечері.|Take one tablet in the evening.|pill
die Untersuchung|die Untersuchungen|обстеження|examination|der Arzt prüft den Körper|Die Untersuchung dauert zehn Minuten.|Обстеження триває десять хвилин.|The examination takes ten minutes.|stethoscope
die Grippe|die Grippen|грип|flu|Krankheit mit hohem Fieber|Im Winter haben viele die Grippe.|Узимку багато хто хворіє на грип.|Many people have the flu in winter.|microbe face-with-thermometer
der Notfall|die Notfälle|невідкладний випадок|emergency|dann wählt man 112|Im Notfall rufen Sie 112 an.|У разі нагальної потреби дзвоніть 112.|In an emergency call 112.|ambulance
die Salbe|die Salben|мазь|ointment|Creme aus der Apotheke|Die Salbe hilft gegen Schmerzen.|Мазь допомагає від болю.|The ointment helps with pain.|lotion-bottle
das Pflaster|die Pflaster|пластир|plaster|man klebt es auf eine Wunde|Hast du ein Pflaster?|У тебе є пластир?|Do you have a plaster?|adhesive-bandage
untersuchen|untersucht|untersuchte|untersucht|h|обстежувати, досліджувати|examine|genau prüfen|Die Ärztin untersucht das Kind.|Лікарка оглядає дитину.|The doctor examines the child.|stethoscope magnifying-glass-tilted-right
atmen|atmet|atmete|geatmet|h|дихати|breathe|Luft holen|Atmen Sie bitte ruhig und tief.|Дихайте, будь ласка, спокійно й глибоко.|Please breathe calmly and deeply.|wind-face nose
#w_buero|B2|В офісі|At the office|Im Büro
der Arbeitsplatz|die Arbeitsplätze|робоче місце|workplace|dort verdient man sein Geld|Mein Arbeitsplatz ist im zweiten Stock.|Моє робоче місце на третьому поверсі.|My workplace is on the second floor.|laptop chair
das Protokoll|die Protokolle|протокол|minutes|schriftlicher Text über eine Sitzung|Wer schreibt heute das Protokoll?|Хто сьогодні веде протокол?|Who is taking the minutes today?|memo clipboard
die Tagesordnung|die Tagesordnungen|порядок денний|agenda|Liste der Themen einer Sitzung|Das steht heute auf der Tagesordnung.|Це сьогодні в порядку денному.|That is on the agenda today.|spiral-notepad
die Unterlage|die Unterlagen|документ (робочий)|document|wichtiges Papier für die Arbeit|Bitte schicken Sie uns alle Unterlagen.|Надішліть нам, будь ласка, усі документи.|Please send us all the documents.|file-folder
der Ansprechpartner|die Ansprechpartner|контактна особа|contact person|ihn kann man fragen|Wer ist mein Ansprechpartner?|Хто моя контактна особа?|Who is my contact person?|telephone-receiver bust-in-silhouette
der Vorschlag|die Vorschläge|пропозиція|suggestion|eine Idee für andere|Ich habe einen Vorschlag.|У мене є пропозиція.|I have a suggestion.|light-bulb raising-hands
die Rückmeldung|die Rückmeldungen|відгук, відповідь|feedback|Antwort auf eine Arbeit oder Anfrage|Vielen Dank für Ihre Rückmeldung.|Дуже дякую за ваш відгук.|Thank you very much for your feedback.|left-speech-bubble left-arrow
die Schulung|die Schulungen|навчання, тренінг|training|Unterricht für Mitarbeiter|Die Schulung findet online statt.|Тренінг проходить онлайн.|The training takes place online.|teacher office-building
das Projekt|die Projekte|проєкт|project|Arbeit mit Ziel und Ende|Das Projekt läuft bis März.|Проєкт триває до березня.|The project runs until March.|building-construction
die Zusammenarbeit||співпраця|cooperation|viele tun etwas gemeinsam|Wir freuen uns auf die Zusammenarbeit.|Ми раді майбутній співпраці.|We look forward to working together.|handshake
vereinbaren|vereinbart|vereinbarte|vereinbart|h|домовлятися|agree, arrange|gemeinsam festlegen|Ich möchte einen Termin vereinbaren.|Я хочу домовитися про зустріч.|I would like to arrange an appointment.|handshake calendar
erledigen|erledigt|erledigte|erledigt|h|виконувати, залагоджувати|deal with, get done|eine Aufgabe fertig machen|Ich erledige das bis morgen.|Я зроблю це до завтра.|I will get it done by tomorrow.|check-box-with-check
beantragen|beantragt|beantragte|beantragt|h|подавати заяву на|apply for|offiziell um etwas bitten|Er beantragt Elternzeit.|Він подає заяву на батьківську відпустку.|He is applying for parental leave.|page-with-curl fountain-pen
verhandeln|verhandelt|verhandelte|verhandelt|h|вести переговори|negotiate|über Bedingungen sprechen|Wir verhandeln über den Preis.|Ми ведемо переговори про ціну.|We are negotiating the price.|speech-balloon balance-scale
kündigen|kündigt|kündigte|gekündigt|h|звільнятися, розривати договір|give notice|einen Vertrag beenden|Sie will ihre Stelle kündigen.|Вона хоче звільнитися з роботи.|She wants to quit her job.|broken-chain page-facing-up
ein·stellen|stellt ein|stellte ein|eingestellt|h|наймати, налаштовувати|hire, set|jemandem Arbeit geben|Die Firma stellt neue Leute ein.|Фірма наймає нових людей.|The company is hiring new people.|busts-in-silhouette plus
#w_verb2|B2|Дієслова для роботи|Verbs for work|Verben für den Beruf
berücksichtigen|berücksichtigt|berücksichtigte|berücksichtigt|h|враховувати|take into account|an etwas denken und es einplanen|Bitte berücksichtigen Sie die Kosten.|Врахуйте, будь ласка, витрати.|Please take the costs into account.|abacus
durch·führen|führt durch|führte durch|durchgeführt|h|проводити, здійснювати|carry out|etwas Geplantes wirklich machen|Wir führen eine Umfrage durch.|Ми проводимо опитування.|We are carrying out a survey.|play-button clipboard
beauftragen|beauftragt|beauftragte|beauftragt|h|доручати|commission|jemandem eine Arbeit geben|Wir beauftragen eine andere Firma.|Ми доручаємо це іншій фірмі.|We are commissioning another company.|index-pointing-at-the-viewer briefcase
gewährleisten|gewährleistet|gewährleistete|gewährleistet|h|забезпечувати, гарантувати|ensure|dafür sorgen, dass es sicher ist|Wir gewährleisten eine pünktliche Lieferung.|Ми гарантуємо вчасну доставку.|We ensure punctual delivery.|shield check-mark
hin·weisen|weist hin|wies hin|hingewiesen|h|звертати увагу на|point out|auf etwas aufmerksam machen|Ich möchte auf die Frist hinweisen.|Я хочу звернути увагу на строк.|I would like to point out the deadline.|right-arrow warning
nach·weisen|weist nach|wies nach|nachgewiesen|h|підтверджувати, доводити|prove, document|mit einem Dokument belegen|Sie müssen Ihre Kenntnisse nachweisen.|Ви маєте підтвердити свої знання.|You have to prove your skills.|graduation-cap page-facing-up
beeinflussen|beeinflusst|beeinflusste|beeinflusst|h|впливати на|influence|eine Wirkung haben|Das Wetter beeinflusst den Verkauf.|Погода впливає на продаж.|The weather influences sales.|magnet
ermöglichen|ermöglicht|ermöglichte|ermöglicht|h|уможливлювати|make possible|die Chance dazu geben|Homeoffice ermöglicht mehr Freizeit.|Робота з дому дає більше вільного часу.|Working from home makes more free time possible.|key door
vermitteln|vermittelt|vermittelte|vermittelt|h|передавати (знання), бути посередником|convey, mediate|zwischen zwei Seiten helfen|Das Jobcenter vermittelt Stellen.|Центр зайнятості допомагає знайти роботу.|The job centre helps people find jobs.|bridge-at-night
erläutern|erläutert|erläuterte|erläutert|h|розʼяснювати|explain in detail|genau erklären|Können Sie das kurz erläutern?|Можете це коротко розʼяснити?|Can you briefly explain that?|teacher speech-balloon
entwickeln|entwickelt|entwickelte|entwickelt|h|розробляти, розвивати|develop|etwas Neues schaffen|Das Team entwickelt eine App.|Команда розробляє застосунок.|The team is developing an app.|technologist
verbessern|verbessert|verbesserte|verbessert|h|покращувати|improve|die Qualität erhöhen|Ich möchte mein Deutsch verbessern.|Я хочу покращити свою німецьку.|I want to improve my German.|chart-increasing sparkles
verringern|verringert|verringerte|verringert|h|зменшувати|reduce|kleiner oder weniger machen|Wir müssen die Kosten verringern.|Нам треба зменшити витрати.|We have to reduce costs.|chart-decreasing coin
erhöhen|erhöht|erhöhte|erhöht|h|підвищувати|increase|größer oder mehr machen|Die Firma erhöht die Löhne.|Фірма підвищує зарплати.|The company is raising wages.|chart-increasing coin
überprüfen|überprüft|überprüfte|überprüft|h|перевіряти|check|noch einmal genau ansehen|Bitte überprüfen Sie Ihre Daten.|Перевірте, будь ласка, свої дані.|Please check your data.|magnifying-glass-tilted-left check-mark
um·setzen|setzt um|setzte um|umgesetzt|h|втілювати|implement|aus der Idee wird Wirklichkeit|Wir setzen den Plan sofort um.|Ми одразу втілюємо план.|We are implementing the plan at once.|light-bulb building-construction
zu·stimmen|stimmt zu|stimmte zu|zugestimmt|h|погоджуватися|agree|Ja dazu sagen|Ich stimme Ihnen zu.|Я з вами погоджуюся.|I agree with you.|thumbs-up handshake
ab·lehnen|lehnt ab|lehnte ab|abgelehnt|h|відхиляти, відмовляти|reject|Nein dazu sagen|Das Amt hat den Antrag abgelehnt.|Установа відхилила заяву.|The office rejected the application.|person-gesturing-no
teil·nehmen|nimmt teil|nahm teil|teilgenommen|h|брати участь|take part|dabei sein und mitmachen|Zehn Personen nehmen am Kurs teil.|У курсі беруть участь десять осіб.|Ten people are taking part in the course.|person-raising-hand busts-in-silhouette
werben|wirbt|warb|geworben|h|рекламувати|advertise|Kunden gewinnen wollen|Die Firma wirbt für ein neues Produkt.|Фірма рекламує новий продукт.|The company is advertising a new product.|megaphone shopping-bags
#w_stark3|B2|Сильні дієслова, частина 3|Strong verbs, part 3|Starke Verben, Teil 3
biegen|biegt|bog|gebogen|h|гнути|bend|krumm machen|Der Wind biegt die Bäume.|Вітер гне дерева.|The wind bends the trees.|palm-tree wind-face
binden|bindet|band|gebunden|h|вʼязати|tie, bind|mit einer Schnur festmachen|Kannst du dir die Schuhe binden?|Ти вмієш завʼязувати шнурки?|Can you tie your shoes?|knot
gleichen|gleicht|glich|geglichen|h|бути схожим на|resemble|fast genauso aussehen|Der Sohn gleicht dem Vater.|Син схожий на батька.|The son resembles the father.|mirror busts-in-silhouette
graben|gräbt|grub|gegraben|h|копати|dig|ein Loch in die Erde machen|Der Hund gräbt ein Loch.|Собака копає яму.|The dog is digging a hole.|hole
kriechen|kriecht|kroch|gekrochen|s|повзти|crawl|sich ganz unten am Boden bewegen|Die Schnecke kriecht langsam.|Равлик повільно повзе.|The snail crawls slowly.|snail
meiden|meidet|mied|gemieden|h|триматися подалі від|shun, stay away from|nicht in die Nähe gehen|Ich meide laute Orte.|Я тримаюся подалі від гучних місць.|I stay away from noisy places.|prohibited footprints
schwören|schwört|schwor|geschworen|h|присягати, клястися|swear|feierlich die Wahrheit versprechen|Ich schwöre, das ist wahr.|Клянуся, це правда.|I swear it is true.|raised-hand
weisen|weist|wies|gewiesen|h|вказувати (шлях)|point, show|die Richtung zeigen|Das Schild weist den Weg.|Табличка вказує шлях.|The sign shows the way.|compass
#w_adj2|B2|Прикметники для роботи|Adjectives for work|Adjektive für den Beruf
zuverlässig|надійний|reliable|man kann ihm vertrauen|Sie ist eine zuverlässige Kollegin.|Вона надійна колега.|She is a reliable colleague.|anchor
belastbar|стресостійкий, витривалий|resilient|auch bei Stress stark|Wir suchen belastbare Mitarbeiter.|Ми шукаємо стресостійких працівників.|We are looking for resilient employees.|rock flexed-biceps
selbstständig|самостійний|independent|ohne Hilfe von anderen|Er arbeitet sehr selbstständig.|Він працює дуже самостійно.|He works very independently.|person-standing star
flexibel|гнучкий|flexible|kann sich leicht anpassen|Unsere Arbeitszeiten sind flexibel.|Наш робочий час гнучкий.|Our working hours are flexible.|person-cartwheeling
erforderlich|необхідний|required|man braucht es unbedingt|Eine Anmeldung ist erforderlich.|Потрібна реєстрація.|Registration is required.|red-exclamation-mark clipboard
verbindlich|обовʼязковий, зобовʼязальний|binding|fest zugesagt|Das ist eine verbindliche Zusage.|Це тверда обіцянка.|That is a binding commitment.|linked-paperclips
vorläufig|попередній, тимчасовий|provisional|noch nicht endgültig|Das ist ein vorläufiges Ergebnis.|Це попередній результат.|That is a provisional result.|construction
dringend|терміновий|urgent|es muss gleich passieren|Es ist dringend!|Це терміново!|It is urgent!|police-car-light
zuständig|відповідальний (за щось)|responsible, in charge|es ist seine Aufgabe|Wer ist dafür zuständig?|Хто за це відповідає?|Who is in charge of this?|bust-in-silhouette clipboard
ausreichend|достатній|sufficient|genug|Das ist nicht ausreichend.|Цього недостатньо.|That is not sufficient.|ok-hand
erheblich|значний|considerable|ziemlich groß|Es gab erhebliche Probleme.|Були значні проблеми.|There were considerable problems.|elephant warning
nachhaltig|сталий, екологічний|sustainable|gut für die Zukunft der Natur|Die Firma produziert nachhaltig.|Фірма виробляє екологічно.|The company produces sustainably.|recycling-symbol seedling
sachlich|діловий, обʼєктивний|objective, factual|ohne Gefühle, nur Fakten|Bleiben wir bitte sachlich.|Лишаймося, будь ласка, в діловому тоні.|Let us please stay factual.|neutral-face memo
sorgfältig|ретельний|careful, thorough|genau und ohne Eile|Lesen Sie den Vertrag sorgfältig.|Прочитайте договір ретельно.|Read the contract carefully.|magnifying-glass-tilted-right memo
angemessen|відповідний, прийнятний|appropriate|es passt zur Situation|Das ist ein angemessener Preis.|Це прийнятна ціна.|That is a reasonable price.|balance-scale thumbs-up
vertraulich|конфіденційний|confidential|geheim, nicht für alle|Diese Daten sind vertraulich.|Ці дані конфіденційні.|These data are confidential.|locked-with-pen
voraussichtlich|очікуваний, імовірно|expected|so sieht der Plan aus|Die Arbeiten enden voraussichtlich im Mai.|Роботи, імовірно, завершаться у травні.|The work is expected to end in May.|crystal-ball calendar
befristet|строковий (на певний час)|temporary, fixed-term|nur bis zu einem Datum|Mein Vertrag ist auf ein Jahr befristet.|Мій договір укладено на один рік.|My contract is limited to one year.|hourglass-done page-facing-up
unbefristet|безстроковий|permanent|ohne Enddatum|Sie bekommt einen unbefristeten Vertrag.|Вона отримує безстроковий договір.|She is getting a permanent contract.|infinity page-facing-up
#w_sicher|B2|Безпека на роботі|Safety at work|Sicherheit bei der Arbeit
die Gefahr|die Gefahren|небезпека|danger|etwas Schlimmes kann passieren|Hier besteht keine Gefahr.|Тут немає небезпеки.|There is no danger here.|skull-and-crossbones
der Helm|die Helme|шолом, каска|helmet|er schützt den Kopf|Auf der Baustelle trägt man einen Helm.|На будові носять каску.|You wear a helmet on the building site.|rescue-workers-helmet
der Handschuh|die Handschuhe|рукавиця, рукавичка|glove|er wärmt oder schützt die Finger|Tragen Sie bitte Handschuhe.|Носіть, будь ласка, рукавиці.|Please wear gloves.|gloves
die Vorschrift|die Vorschriften|припис, правило|regulation|offizielle Regel|Das ist Vorschrift.|Такі правила.|Those are the regulations.|scroll warning
die Maßnahme|die Maßnahmen|захід|measure|etwas, das man für ein Ziel tut|Wir brauchen neue Maßnahmen.|Нам потрібні нові заходи.|We need new measures.|hammer-and-wrench clipboard
der Arbeitsschutz||охорона праці|occupational safety|Regeln für die Sicherheit im Job|Der Arbeitsschutz ist Pflicht.|Охорона праці обовʼязкова.|Occupational safety is mandatory.|safety-vest
der Feuerlöscher|die Feuerlöscher|вогнегасник|fire extinguisher|rotes Gerät gegen Flammen|Der Feuerlöscher hängt im Flur.|Вогнегасник висить у коридорі.|The fire extinguisher hangs in the corridor.|fire-extinguisher
der Notausgang|die Notausgänge|запасний вихід|emergency exit|Tür für die Flucht|Der Notausgang muss frei bleiben.|Запасний вихід має бути вільним.|The emergency exit must be kept clear.|door person-running
die Anweisung|die Anweisungen|вказівка|instruction|das sagt der Chef, man macht es|Folgen Sie den Anweisungen.|Виконуйте вказівки.|Follow the instructions.|index-pointing-up memo
das Risiko|die Risiken|ризик|risk|es kann schiefgehen|Das Risiko ist gering.|Ризик невеликий.|The risk is low.|game-die warning
das Werkzeug|die Werkzeuge|інструмент|tool|zum Beispiel ein Hammer|Legen Sie das Werkzeug zurück.|Покладіть інструмент на місце.|Put the tool back.|toolbox
die Maschine|die Maschinen|машина, верстат|machine|sie arbeitet mit Strom oder Motor|Die Maschine ist aus.|Машина вимкнена.|The machine is off.|gear factory
vorsichtig|обережний|careful|man passt gut auf|Seien Sie bitte vorsichtig!|Будьте, будь ласка, обережні!|Please be careful!|warning eyes
beachten|beachtet|beachtete|beachtet|h|дотримуватися, зважати на|observe, pay attention to|daran denken und danach handeln|Beachten Sie die Regeln.|Дотримуйтеся правил.|Observe the rules.|eyes scroll
#w_idee|B2|Аргументи й розвиток|Arguments and development|Argumente und Entwicklung
der Vorteil|die Vorteile|перевага|advantage|das Gute an einer Sache|Der Vorteil ist der kurze Weg.|Перевага в тому, що дорога коротка.|The advantage is the short distance.|plus thumbs-up
der Nachteil|die Nachteile|недолік|disadvantage|das Schlechte an einer Sache|Der Nachteil ist der hohe Preis.|Недолік у високій ціні.|The disadvantage is the high price.|minus thumbs-down
die Ursache|die Ursachen|причина|cause|deshalb ist es passiert|Die Ursache ist noch unklar.|Причина ще незрозуміла.|The cause is still unclear.|bomb red-question-mark
die Folge|die Folgen|наслідок|consequence|das passiert danach|Das hat schlimme Folgen.|Це має погані наслідки.|This has bad consequences.|right-arrow collision
die Entwicklung|die Entwicklungen|розвиток|development|Veränderung Schritt für Schritt|Die Entwicklung geht schnell.|Розвиток іде швидко.|The development is fast.|hatching-chick
der Einfluss|die Einflüsse|вплив|influence|Kraft, etwas zu ändern|Medien haben großen Einfluss.|Медіа мають великий вплив.|The media have great influence.|magnet busts-in-silhouette
die Herausforderung|die Herausforderungen|виклик|challenge|schwere, aber spannende Aufgabe|Die neue Stelle ist eine Herausforderung.|Нова посада є викликом.|The new job is a challenge.|person-climbing
die Lösung|die Lösungen|розвʼязання|solution|die Antwort auf ein Problem|Wir finden eine Lösung.|Ми знайдемо розвʼязання.|We will find a solution.|puzzle-piece check-mark
der Zweck|die Zwecke|призначення|purpose|dafür ist es da|Was ist der Zweck dieser Regel?|Для чого це правило?|What is the purpose of this rule?|bullseye red-question-mark
das Ziel|die Ziele|ціль|goal|dorthin will man kommen|Mein Ziel ist das B2-Zertifikat.|Моя ціль: сертифікат B2.|My goal is the B2 certificate.|bullseye chequered-flag
die Fähigkeit|die Fähigkeiten|здібність, уміння|ability|was man gut kann|Diese Fähigkeit ist wichtig im Beruf.|Це вміння важливе в роботі.|This ability is important at work.|person-juggling
die Bedingung|die Bedingungen|умова|condition|ohne sie geht es nicht|Die Bedingung steht im Vertrag.|Умова записана в договорі.|The condition is in the contract.|clipboard linked-paperclips
die Nachfrage||попит|demand|viele wollen es kaufen|Die Nachfrage steigt.|Попит зростає.|Demand is rising.|shopping-cart chart-increasing
der Fortschritt|die Fortschritte|прогрес|progress|es wird immer besser|Sie macht große Fortschritte.|Вона досягає великих успіхів.|She is making great progress.|chart-increasing footprints
der Zusammenhang|die Zusammenhänge|звʼязок (між речами)|connection, context|Verbindung zwischen zwei Dingen|Ich sehe hier keinen Zusammenhang.|Я не бачу тут звʼязку.|I see no connection here.|link
die Digitalisierung||цифровізація|digitalisation|vom Papier zum Computer|Die Digitalisierung verändert die Arbeit.|Цифровізація змінює роботу.|Digitalisation is changing work.|page-facing-up laptop
der Wettbewerb|die Wettbewerbe|конкуренція, конкурс|competition|jeder will der Beste sein|Der Wettbewerb ist hart.|Конкуренція жорстка.|The competition is tough.|trophy
die Umfrage|die Umfragen|опитування|survey|viele Leute sagen ihre Meinung|Die Umfrage zeigt ein klares Ergebnis.|Опитування показує чіткий результат.|The survey shows a clear result.|bar-chart clipboard
`;
