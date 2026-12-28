// 主課程。單字行：英文|詞性|中文|例句|例句中文　測驗行：題目|正解|誤答|誤答|解說　對話行：人名|英文|中文
const LEVELS = [
  { n: 0, cefr: 'Pre-A1', name: '起步', can: '看到字母就能唸出聲音，不必死背拼字' },
  { n: 1, cefr: 'A1', name: '入門', can: '介紹自己、點餐、說明日常作息' },
  { n: 2, cefr: 'A2', name: '基礎', can: '談過去與計畫、購物、問路、看醫生' },
  { n: 3, cefr: 'B1', name: '進階', can: '出國旅行與工作溝通，完整講一件事' },
  { n: 4, cefr: 'B2', name: '流利', can: '開會討論、寫報告、推測與說服' },
  { n: 5, cefr: 'C1', name: '精通', can: '用語精準得體，簡報與談判都能掌握分寸' }
];
const UNITS = [];
const row = s => s.trim().split('\n').map(l => l.trim().split('|'));
const U = (lv, id, t, en, goal, words, gt, gb, gx, gq, talk, ask, write) => UNITS.push({
  lv, id, t, en, goal,
  words: row(words).map(([w, p, z, e, ez]) => ({ w, p, z, e, ez })),
  g: { t: gt, b: gb.trim().split('\n').map(s => s.trim()), x: row(gx), q: row(gq) },
  talk: row(talk).map(([who, e, z]) => ({ who, e, z })),
  ask: row(ask)[0], write
});

/* ───── 第 0 級：發音 ───── */
U(0, 'p1', '短母音：五個基本聲音', 'Short vowels', '看到 a e i o u 就能唸出短音', `
cat|n.|貓|The cat is on the mat.|貓在墊子上。
bed|n.|床|My bed is red.|我的床是紅色的。
fish|n.|魚|This fish is big.|這條魚很大。
hot|adj.|熱的|The pot is hot.|鍋子很燙。
cup|n.|杯子|The cup is full.|杯子是滿的。
map|n.|地圖|Look at the map.|看地圖。
ten|num.|十|I have ten pens.|我有十枝筆。
bus|n.|公車|Run to the bus!|快跑去搭公車！`, '短母音 a e i o u', `
英文字母有「名字」也有「聲音」。拼字時用的是聲音。
「子音＋一個母音＋子音」的短字，母音幾乎都唸短音：cat、bed、fish、hot、cup。
a 嘴巴張大往兩側拉；e 嘴巴半開；i 短促放鬆，介於「一」和「ㄝ」之間；o 嘴巴張開；u 像輕輕的「ㄜ」。
最常混淆的是 bad／bed：唸 bad 時下巴要掉得更低。`, `
bad / bed|壞的／床：a 嘴巴張得更大
ship / sheep|船／綿羊：i 短而放鬆，ee 長而緊
cap / cup|帽子／杯子：a 嘴扁開，u 嘴放鬆`, `
哪個字的母音和 cat 相同？|map|cake|car|map 和 cat 都是短音 a。cake 是長音，car 是捲舌音。
哪個字的母音和 bus 相同？|cup|blue|use|cup 和 bus 都是短音 u。
哪個字「不是」短母音？|ride|hit|pen|ride 字尾有 e，i 唸成字母的名字。`, `
Ben|Is this your cat?|這是你的貓嗎？
Pam|Yes. Her name is Dot.|是的，牠叫 Dot。
Ben|She is on my bag!|牠在我的包包上！
Pam|Sorry. She likes bags.|抱歉，牠喜歡包包。
Ben|It is OK. She is a fun cat.|沒關係，牠是隻有趣的貓。`, `
Where is the cat?|On the bag|On the bed|In a box|Ben 說 She is on my bag.`, '用 cat、bed、hot、cup 其中三個字，各寫一個短句。');

U(0, 'p2', '長母音：字尾 e 的魔法', 'Long vowels', '分得出 hop／hope、kit／kite', `
cake|n.|蛋糕|I like this cake.|我喜歡這個蛋糕。
name|n.|名字|My name is Kate.|我的名字是 Kate。
bike|n.|腳踏車|I ride my bike to work.|我騎腳踏車上班。
home|n.|家|I am at home.|我在家。
use|v.|使用|Can I use your phone?|我可以用你的電話嗎？
rain|n.|雨|The rain is cold.|雨很冷。
tea|n.|茶|I drink green tea.|我喝綠茶。
boat|n.|船|The boat is slow.|那艘船很慢。`, 'Magic e 與母音搭檔', `
字尾的 e 不發音，卻會讓前面的母音唸出「字母自己的名字」：cap → cape、kit → kite、hop → hope、cut → cute。
兩個母音並排時，通常第一個唸長音，第二個不出聲：rain、tea、boat。
這是規律，不是鐵律。have、give、love、bread 都是常見例外，遇到時直接記。`, `
cap → cape|帽子 → 披風
hop → hope|單腳跳 → 希望
kit → kite|工具組 → 風箏`, `
在 cut 後面加 e，會變成什麼？|cute（可愛的）|cutie|coat|u 從短音變成長音，唸作 /kjuːt/。
哪個字和 boat 押韻？|note|hot|out|oa 與 o…e 都唸長音 o。
哪個字「不照」magic e 規則唸？|have|cake|like|have 是例外，a 仍唸短音。`, `
Kate|Hi! Is this seat free?|嗨，這個位子有人坐嗎？
Mike|Yes, please take it.|沒人，請坐。
Kate|Is that green tea?|那是綠茶嗎？
Mike|Yes, and I have cake. Do you like cake?|對，我還有蛋糕。你喜歡蛋糕嗎？
Kate|I love it!|我超愛！`, `
What does Mike have?|Tea and cake|Coffee and cake|Only tea|他有綠茶，也有蛋糕。`, '寫三句話，每句至少用一個長母音的字，例如 name、bike、home。');

U(0, 'p3', '中文沒有的聲音：th、v、r、l', 'Tricky consonants', '把台灣人最容易唸錯的子音唸對', `
think|v.|想；認為|I think so.|我覺得是這樣。
three|num.|三|I have three cats.|我有三隻貓。
this|pron.|這個|This is my room.|這是我的房間。
very|adv.|非常|It is very good.|這非常好。
right|adj.|對的；右邊的|You are right.|你說得對。
light|n.|燈；光|Turn on the light.|把燈打開。
world|n.|世界|Hello, world!|世界，你好！
voice|n.|聲音|She has a nice voice.|她的聲音很好聽。`, 'th、v、r／l 與字尾子音', `
th：舌尖輕輕放在上下齒之間送氣。think 是無聲，this 是有聲。不要唸成「ㄙ」或「ㄗ」。
v：上排牙齒輕碰下唇，喉嚨要震動。very 不是「威蕊」，也不是 berry。
r：舌頭往後縮，不碰到任何地方，嘴唇微圓。l：舌尖頂住上排牙齒後方。
字尾子音要收住，不要多加母音：good 不是「咕的」，like 不是「賴克」。`, `
think / sink|想／水槽
very / berry|非常／莓果
right / light|右邊、對的／燈`, `
唸 very 的 v 時，哪裡會碰在一起？|上排牙齒和下唇|上下嘴唇|舌頭和牙齒|兩片嘴唇相碰會變成 b。
哪個字的 th 是「有聲」的？|this|think|three|this 發音時喉嚨會震動。
唸 r 時，舌尖應該怎麼做？|不碰到任何地方|頂住牙齒後方|伸出齒間|頂住牙齒後方是 l，伸出齒間是 th。`, `
Ruth|Is this the right road?|這條路對嗎？
Leo|I think so. Turn left at the light.|我想是的，在紅綠燈左轉。
Ruth|Left or right?|左轉還是右轉？
Leo|Left. It is very close.|左轉，非常近。
Ruth|Thank you very much!|非常謝謝你！`, `
Which way should Ruth turn?|Left|Right|Go straight|Leo 說 Turn left at the light.`, '寫三句話，用到 think、very、right，寫完大聲唸三遍。');

/* ───── 第 1 級 A1 ───── */
U(1, 'a11', '自我介紹', 'Nice to meet you', '說出姓名、來自哪裡、做什麼工作', `
meet|v.|認識；見面|Nice to meet you.|很高興認識你。
from|prep.|來自|I am from Taiwan.|我來自台灣。
live|v.|居住|I live in Taoyuan.|我住在桃園。
job|n.|工作|What is your job?|你的工作是什麼？
engineer|n.|工程師|She is an engineer.|她是工程師。
company|n.|公司|My company is small.|我的公司很小。
colleague|n.|同事|He is my colleague.|他是我的同事。
married|adj.|已婚的|Are you married?|你結婚了嗎？`, 'be 動詞：am / is / are', `
中文說「我很累」，英文一定要有動詞：I am tired.，不能說 I tired.。
I 配 am；he、she、it 和單數名詞配 is；you、we、they 和複數名詞配 are。
否定直接加 not：I am not a student. / She isn't busy.
問句把 be 動詞搬到最前面：Are you from Japan?`, `
I am tired.|我很累。
She is not at work.|她不在公司。
Are they your friends?|他們是你的朋友嗎？`, `
My parents ___ teachers.|are|is|am|parents 是複數，用 are。
___ your brother at home?|Is|Are|Do|your brother 是單數，be 動詞移到句首。
哪一句正確？|I am hungry.|I hungry.|I am hungry am.|形容詞前面需要 be 動詞。`, `
Anna|Hi, I'm Anna. Nice to meet you.|嗨，我是 Anna，很高興認識你。
Wei|Nice to meet you too. I'm Wei.|我也很高興認識你，我是 Wei。
Anna|Where are you from?|你來自哪裡？
Wei|I'm from Taiwan. I live in Taichung.|我來自台灣，住在台中。
Anna|What do you do?|你做什麼工作？
Wei|I'm an engineer. My company makes phones.|我是工程師，我們公司做手機。`, `
What does Wei do?|He is an engineer.|He is a teacher.|He sells phones.|他說 I'm an engineer.`, '用 4 到 5 句介紹你自己：姓名、來自哪裡、住哪裡、工作，還有一件你喜歡的事。');

U(1, 'a12', '我的家人', 'My family', '介紹家庭成員和他們的樣子', `
parents|n.|父母|My parents live with me.|我父母跟我一起住。
daughter|n.|女兒|Their daughter is five.|他們的女兒五歲。
son|n.|兒子|His son is tall.|他的兒子很高。
older|adj.|年紀較大的|I have an older sister.|我有一個姊姊。
grandmother|n.|祖母；外婆|My grandmother cooks well.|我奶奶很會煮飯。
kind|adj.|親切的|She is a kind person.|她是個親切的人。
quiet|adj.|安靜的|My brother is quiet.|我弟弟很安靜。
together|adv.|一起|We eat dinner together.|我們一起吃晚餐。`, 'have / has 與所有格', `
「有」用 have。主詞是 he、she、it 時用 has：She has two sons.
所有格放在名詞前：my、your、his、her、its、our、their。
人名加 's 表示「某人的」：Amy's car、my father's name。
中文的「他」和「她」同音，英文要分清楚 he／she、his／her。`, `
He has a big family.|他有個大家庭。
This is my sister's room.|這是我姊姊的房間。
Our house is old.|我們的房子很舊。`, `
My uncle ___ three children.|has|have|is|my uncle 等於 he，用 has。
Lisa loves ___ mother.|her|his|she|Lisa 是女性，所有格用 her。
「我爸爸的車」怎麼說？|my father's car|my father car|car my father|人名或稱謂加 's。`, `
Tom|Is this your family?|這是你的家人嗎？
Mei|Yes. This is my husband and these are my children.|是的，這是我先生，這些是我的孩子。
Tom|How old is your daughter?|你女兒幾歲？
Mei|She's nine. Her brother is six.|她九歲，她弟弟六歲。
Tom|She has your eyes!|她的眼睛像你！
Mei|Everyone says that.|大家都這麼說。`, `
How old is Mei's son?|Six|Nine|Five|女兒九歲，her brother is six。`, '介紹兩位家人：他們是誰、幾歲、做什麼、個性如何。');

U(1, 'a13', '一天的作息', 'Daily routine', '說出每天做什麼、多久做一次', `
wake up|phr.|醒來|I wake up at six.|我六點醒來。
breakfast|n.|早餐|He eats breakfast at home.|他在家吃早餐。
leave|v.|離開；出發|She leaves home at eight.|她八點出門。
start|v.|開始|Work starts at nine.|九點開始上班。
finish|v.|結束；完成|I finish work at six.|我六點下班。
usually|adv.|通常|I usually take the bus.|我通常搭公車。
never|adv.|從不|He never drinks coffee.|他從不喝咖啡。
exercise|v.|運動|We exercise on Sundays.|我們每週日運動。`, '現在簡單式：習慣與事實', `
每天、每週會重複的事，用動詞原形：I work in Taipei.
主詞是 he、she、it 時，動詞要加 s 或 es：She works. / He watches TV.
否定與問句請 do／does 幫忙，後面的動詞變回原形：He doesn't work here. / Does she like tea?
頻率副詞 always、usually、often、sometimes、never 放在一般動詞前、be 動詞後。`, `
She gets up at seven.|她七點起床。
I don't eat meat.|我不吃肉。
Does he often work late?|他常加班嗎？`, `
My sister ___ in a hospital.|works|work|working|主詞是 she，動詞加 s。
He doesn't ___ coffee.|drink|drinks|drinking|doesn't 後面接原形。
___ they live near here?|Do|Does|Are|they 配 do；live 是一般動詞，不用 are。`, `
Joe|What time do you get up?|你幾點起床？
Lin|I usually get up at six thirty.|我通常六點半起床。
Joe|That's early! Why?|好早！為什麼？
Lin|I exercise before work. Then I have breakfast.|我上班前運動，然後吃早餐。
Joe|I never exercise in the morning.|我從不在早上運動。
Lin|Try it! It feels great.|試試看！感覺很棒。`, `
What does Lin do before work?|She exercises.|She reads.|She sleeps.|她說 I exercise before work.`, '寫 5 句說明你平日的一天，至少用兩個頻率副詞，例如 usually、sometimes。');

U(1, 'a14', '點餐與食物', 'Food and ordering', '在餐廳看菜單、點餐、結帳', `
menu|n.|菜單|Can I see the menu?|我可以看菜單嗎？
order|v.|點餐|Are you ready to order?|您準備好點餐了嗎？
chicken|n.|雞肉|I'd like the chicken, please.|我要點雞肉，謝謝。
vegetable|n.|蔬菜|This soup has many vegetables.|這碗湯有很多蔬菜。
spicy|adj.|辣的|Is it spicy?|這個會辣嗎？
delicious|adj.|美味的|The noodles are delicious.|麵很好吃。
bill|n.|帳單|Can we have the bill?|可以幫我們結帳嗎？
without|prep.|沒有；不要|Coffee without sugar, please.|咖啡不加糖，謝謝。`, '可數、不可數與 some / any', `
數得出來的名詞可數：an egg、two eggs。數不出來的不可數：rice、water、bread、meat，不加 s。
單數可數名詞前要有 a、an 或 the；母音「發音」開頭用 an：an apple、an hour。
肯定句多用 some，否定句和一般問句多用 any。
請對方給東西或提供東西時，問句仍用 some：Can I have some water?
How many 接可數複數，How much 接不可數。`, `
I need some rice and two eggs.|我需要一些米和兩顆蛋。
We don't have any milk.|我們沒有牛奶了。
How much water do you drink?|你喝多少水？`, `
How ___ sugar do you want?|much|many|any|sugar 不可數，用 much。
There isn't ___ bread.|any|some|a|否定句用 any，bread 不可數不能用 a。
She eats ___ apple every day.|an|a|some|apple 以母音發音開頭。`, `
Waiter|Good evening. Are you ready to order?|晚安，準備好點餐了嗎？
Yu|Yes. I'd like the chicken noodles, please.|好了，我要雞肉麵，謝謝。
Waiter|Would you like it spicy?|要做辣的嗎？
Yu|A little, please. And can I have some water?|一點點就好。可以給我一些水嗎？
Waiter|Of course. Anything else?|當然，還需要什麼嗎？
Yu|No, thank you. That's all.|不用了，謝謝，這樣就好。`, `
How does Yu want the noodles?|A little spicy|Very spicy|Not spicy|她說 A little, please.`, '寫一段你和服務生的對話，至少點一道主餐、一杯飲料，並提出一個特別要求。');

U(1, 'a15', '時間與地點', 'When and where', '約時間、說明東西和人在哪裡', `
appointment|n.|預約；約會（看診、洽公）|I have an appointment at two.|我兩點有預約。
between|prep.|在兩者之間|The bank is between two shops.|銀行在兩間店中間。
behind|prep.|在後面|The parking lot is behind the hotel.|停車場在飯店後面。
next to|prep.|在旁邊|Sit next to me.|坐我旁邊。
floor|n.|樓層；地板|The office is on the third floor.|辦公室在三樓。
weekend|n.|週末|What do you do on the weekend?|你週末做什麼？
noon|n.|正午|Let's meet at noon.|我們中午見。
station|n.|車站|I am at the station.|我在車站。`, '介系詞 in / on / at', `
時間由大到小：in 用在月、年、季節、早上（in May、in 2026、in the morning）；on 用在日期與星期（on Monday）；at 用在幾點（at 7:30、at noon、at night）。
地點也一樣：in 是空間裡（in Taipei、in the box）；on 是表面或路上（on the table、on the second floor）；at 是一個點（at the station、at home）。
last、next、this、every 前面不加介系詞：I'll see you next Monday.`, `
My birthday is in July.|我生日在七月。
The meeting is on Friday at ten.|會議在週五十點。
Your keys are on the desk.|你的鑰匙在桌上。`, `
See you ___ Tuesday.|on|in|at|星期用 on。
We open ___ 9 a.m.|at|on|in|幾點用 at。
哪一句正確？|I went there last week.|I went there in last week.|I went there on last week.|last 前面不加介系詞。`, `
Ray|Are you free on Saturday?|你星期六有空嗎？
Ivy|Yes, in the afternoon.|有，下午有空。
Ray|Let's meet at the station at two.|我們兩點在車站見吧。
Ivy|Which exit?|哪個出口？
Ray|Exit 3. There's a coffee shop next to it.|三號出口，旁邊有間咖啡店。
Ivy|Great. See you there!|太好了，到時見！`, `
Where will they meet?|At the station|At the bank|At Ivy's home|Ray 說 meet at the station at two.`, '寫訊息約朋友見面：說明星期幾、幾點、在哪裡、那個地點旁邊有什麼。');

U(1, 'a16', '我會做、我正在做', 'Abilities and right now', '說能力、提出請求、描述眼前的事', `
swim|v.|游泳|I can swim.|我會游泳。
drive|v.|開車|Can you drive?|你會開車嗎？
speak|v.|說（語言）|She can speak three languages.|她會說三種語言。
carefully|adv.|小心地|Please drive carefully.|請小心開車。
wear|v.|穿；戴|He is wearing a blue shirt.|他穿著藍色襯衫。
wait|v.|等待|They are waiting for the bus.|他們正在等公車。
borrow|v.|借入|Can I borrow your pen?|我可以跟你借筆嗎？
busy|adj.|忙碌的|Sorry, I'm busy right now.|抱歉，我現在很忙。`, 'can 與現在進行式', `
can 後面接動詞原形，任何主詞都不變：She can cook.，不是 cans 或 can cooks。
現在正在發生：am／is／are ＋ 動詞ing。I am cooking.
習慣用現在簡單式，當下用進行式：I work in a bank, but today I'm working at home.
know、like、want、need、understand 這類「狀態動詞」平常不用進行式：I want it.，不是 I'm wanting it.`, `
Can you help me?|你可以幫我嗎？
It's raining outside.|外面正在下雨。
I understand now.|我現在懂了。`, `
She can ___ very fast.|run|runs|running|can 後面接原形。
Be quiet. The baby ___.|is sleeping|sleeps|sleep|當下正在發生，用進行式。
I ___ your idea.|like|am liking|likes|like 是狀態動詞，不用進行式。`, `
Sam|Hi, are you busy?|嗨，你在忙嗎？
Fei|I'm cooking dinner. What's up?|我在煮晚餐，怎麼了？
Sam|Can you help me with my computer?|你可以幫我弄電腦嗎？
Fei|Sure. What is it doing?|當然，它現在怎麼了？
Sam|It's making a strange sound.|它發出奇怪的聲音。
Fei|OK, I can come in an hour.|好，我一小時後可以過去。`, `
What is Fei doing?|Cooking dinner|Fixing a computer|Eating lunch|她說 I'm cooking dinner.`, '寫三件你會做的事、一件你不會做的事，再描述你現在正在做什麼。');

/* ───── 第 2 級 A2 ───── */
U(2, 'a21', '昨天發生的事', 'Yesterday', '說出過去做了什麼', `
ago|adv.|之前|I moved here two years ago.|我兩年前搬來這裡。
arrive|v.|抵達|We arrived late.|我們遲到了。
forget|v.|忘記|I forgot my umbrella.|我忘了帶傘。
visit|v.|拜訪；參觀|They visited Tainan last month.|他們上個月去了台南。
crowded|adj.|擁擠的|The market was crowded.|市場很擁擠。
enjoy|v.|享受；喜歡|Did you enjoy the trip?|這趟旅行玩得開心嗎？
suddenly|adv.|突然|Suddenly, the lights went out.|突然燈全滅了。
tired|adj.|疲倦的|I was tired after the trip.|旅行後我很累。`, '過去簡單式', `
過去某個時間做完的事，用過去式。規則動詞加 ed：work → worked、study → studied。
常用動詞多半不規則：go → went、have → had、see → saw、buy → bought。
be 動詞的過去式是 was（I／he／she／it）和 were（you／we／they）。
否定與問句請 did 幫忙，後面動詞變回原形：I didn't go. / Did you see it?`, `
We went to Hualien last weekend.|我們上週末去了花蓮。
She wasn't at the party.|她沒有在派對上。
Did you call him?|你打給他了嗎？`, `
I ___ a new phone yesterday.|bought|buyed|buy|buy 的過去式是不規則的 bought。
He didn't ___ to work.|come|came|comes|didn't 後面接原形。
Where ___ you last night?|were|was|did|you 的過去式 be 動詞是 were。`, `
Nina|How was your weekend?|週末過得如何？
Hao|It was great. We went to the beach.|很棒，我們去了海邊。
Nina|Was it crowded?|人多嗎？
Hao|Yes, but the water was beautiful. Then it suddenly rained.|多，但海水很美。後來突然下雨。
Nina|Oh no! What did you do?|糟了！那你們怎麼辦？
Hao|We ran to a small restaurant and ate seafood.|我們跑進一間小餐廳吃海鮮。`, `
What happened at the beach?|It rained.|They lost a bag.|It was closed.|Hao 說 it suddenly rained。`, '寫 5 到 6 句描述上個週末：去了哪裡、和誰、做了什麼、感覺如何。');

U(2, 'a22', '計畫與預測', 'Plans and predictions', '談未來的安排、決定和猜測', `
plan|n.|計畫|Do you have any plans tonight?|你今晚有計畫嗎？
probably|adv.|可能；大概|It will probably rain.|大概會下雨。
book|v.|預訂|I'll book the tickets.|我來訂票。
abroad|adv.|在國外|She is going to study abroad.|她打算出國念書。
save|v.|存（錢）；節省|We're going to save money.|我們打算存錢。
decide|v.|決定|I can't decide.|我無法決定。
promise|v.|承諾|I promise I'll call you.|我保證會打給你。
soon|adv.|不久；很快|See you soon.|很快再見。`, 'will、be going to 與現在進行式', `
be going to：說話前已經有打算，或有跡象看得出來。Look at those clouds. It's going to rain.
will：說話當下才決定、承諾、一般預測。The phone is ringing. I'll get it.
現在進行式：已經約好時間地點的安排。I'm meeting Lisa at six.
when、if、before、after 帶出的子句用現在式代替未來：I'll call you when I arrive.`, `
I'm going to change jobs next year.|我打算明年換工作。
Don't worry. I'll help you.|別擔心，我會幫你。
We're flying to Osaka on Friday.|我們週五飛大阪。`, `
A: It's hot in here. B: I ___ open the window.|will|am going to|am|當下才決定，用 will。
I'll text you when I ___ home.|get|will get|got|when 子句用現在式表未來。
She ___ start a new job in May. She signed the contract.|is going to|will to|going to|已經決定的計畫；will 後面不加 to。`, `
Amy|What are you doing this summer?|你今年夏天要做什麼？
Kai|I'm going to travel around Japan.|我打算環遊日本。
Amy|Nice! Are you going alone?|真好！你一個人去嗎？
Kai|No, my cousin is coming with me. We're flying on July 3rd.|不，我表弟跟我去，我們七月三日飛。
Amy|You'll love it. It will probably be hot, though.|你會喜歡的，不過大概會很熱。
Kai|I know. I'll take a hat!|我知道，我會帶頂帽子！`, `
Who is Kai travelling with?|His cousin|Nobody|Amy|他說 my cousin is coming with me。`, '寫下你接下來三個月的計畫：兩件確定要做的事、一件可能會發生的事。');

U(2, 'a23', '購物與比較', 'Shopping and comparing', '比較商品、詢問尺寸、要求退換', `
price|n.|價格|The price is too high.|價格太高了。
expensive|adj.|昂貴的|This one is more expensive.|這個比較貴。
cheap|adj.|便宜的|Do you have a cheaper one?|有便宜一點的嗎？
size|n.|尺寸|What size are you?|你穿幾號？
try on|phr.|試穿|Can I try on this jacket?|我可以試穿這件外套嗎？
discount|n.|折扣|Is there a discount?|有折扣嗎？
receipt|n.|收據|Keep your receipt.|請保留收據。
refund|n.|退款|I'd like a refund, please.|我想要退款。`, '比較級與最高級', `
短的形容詞加 er／est：cheap → cheaper → the cheapest。
長的形容詞用 more／most：expensive → more expensive → the most expensive。
不規則：good → better → best；bad → worse → worst；far → farther → farthest。
比較對象用 than：This is lighter than mine. 一樣用 as…as：It's as big as yours.
不要雙重比較：more cheaper 是錯的。想加強語氣用 much cheaper。`, `
This bag is lighter than that one.|這個包比那個輕。
It's the best price in town.|這是全城最好的價格。
My phone isn't as new as yours.|我的手機沒有你的新。`, `
This shop is ___ than the other one.|cheaper|more cheap|more cheaper|短形容詞加 er。
It's ___ restaurant in the city.|the best|the better|best|最高級前要有 the。
Today is as ___ as yesterday.|hot|hotter|hottest|as…as 中間用原級。`, `
Clerk|Can I help you?|需要幫忙嗎？
Jin|Yes, I'm looking for a rain jacket.|是的，我在找雨衣外套。
Clerk|This one is our most popular.|這件是我們最熱賣的。
Jin|It's nice, but do you have anything cheaper?|不錯，但有便宜一點的嗎？
Clerk|This blue one is cheaper, and it's lighter too.|這件藍色的比較便宜，也比較輕。
Jin|Can I try it on in a medium?|我可以試穿 M 號嗎？`, `
Why does the clerk suggest the blue jacket?|It is cheaper and lighter.|It is the most popular.|It is a medium.|藍色那件 cheaper，而且 lighter too。`, '比較你用過的兩支手機、兩家餐廳或兩台車，寫 5 句，至少三個比較級和一個最高級。');

U(2, 'a24', '問路與交通', 'Getting around', '問路、指路、搭乘大眾運輸', `
straight|adv.|直直地|Go straight for two blocks.|直走兩個街區。
corner|n.|轉角|Turn right at the corner.|在轉角右轉。
across from|prep.|在對面|The bank is across from the park.|銀行在公園對面。
platform|n.|月台|The train leaves from platform 4.|火車從第四月台出發。
ticket|n.|票|I bought a return ticket.|我買了來回票。
transfer|v.|轉乘|Transfer to the red line here.|在這裡轉乘紅線。
traffic|n.|交通；車流|There is a lot of traffic today.|今天車很多。
miss|v.|錯過；想念|Hurry, or we'll miss the train.|快點，不然會錯過火車。`, '祈使句與 There is / are', `
指示和請求直接用動詞原形開頭：Turn left. / Take the second right. 加 please 比較客氣。
否定用 Don't：Don't cross here.
「某處有某物」用 There is／are，不是 have：There is a bank on this street.
問路先客氣開場：Excuse me, how do I get to the station?`, `
Take bus 307 and get off at City Hall.|搭 307 公車在市政府下車。
There are two exits.|有兩個出口。
Is there a restroom near here?|這附近有洗手間嗎？`, `
「街角有一間藥局。」|There is a pharmacy on the corner.|Have a pharmacy on the corner.|The corner has there a pharmacy.|「某處有」用 There is。
___ any taxis outside?|Are there|Is there|Have|taxis 是複數。
___ use your phone while driving.|Don't|No|Not|否定祈使句用 Don't。`, `
Visitor|Excuse me, how do I get to the night market?|不好意思，夜市怎麼走？
Local|Go straight and turn left at the second light.|直走，在第二個紅綠燈左轉。
Visitor|Is it far?|遠嗎？
Local|No, it's about ten minutes on foot.|不遠，走路大約十分鐘。
Visitor|Is there a bus?|有公車嗎？
Local|Yes, but walking is faster. There's a lot of traffic now.|有，但走路比較快，現在車很多。`, `
Why does the local suggest walking?|Because of the traffic|Because there is no bus|Because it is raining|現在 a lot of traffic，走路比較快。`, '寫一段說明，告訴外國朋友怎麼從最近的車站走到你家或公司。');

U(2, 'a25', '健康與建議', 'Health and advice', '描述症狀、給建議、說明規定', `
headache|n.|頭痛|I have a headache.|我頭痛。
fever|n.|發燒|He has a high fever.|他發高燒。
cough|v.|咳嗽|She is coughing a lot.|她咳得很厲害。
hurt|v.|疼痛；受傷|My back hurts.|我背痛。
rest|v.|休息|You should rest today.|你今天應該休息。
medicine|n.|藥|Take this medicine after meals.|這個藥飯後吃。
pharmacy|n.|藥局|There's a pharmacy next door.|隔壁有藥局。
better|adj.|好轉的|I hope you feel better soon.|希望你早日好轉。`, 'should、must 與 have to', `
should 是建議：You should see a doctor.
must 和 have to 是「必須」：must 語氣強，常見於規定；have to 是日常最常用的說法。
否定意思完全不同：mustn't 是「禁止」，don't have to 是「不必」。
情態動詞後面接原形，且不加 s：She should rest. / She has to rest.`, `
You should drink more water.|你應該多喝水。
You mustn't smoke here.|這裡禁止吸菸。
You don't have to come tomorrow.|你明天不必來。`, `
It's free. You ___ pay.|don't have to|mustn't|shouldn't to|免費，所以「不必」付。
You look tired. You ___ go to bed early.|should|should to|must to|should 後面直接接原形。
You ___ touch that wire. It's dangerous!|mustn't|don't have to|have to|危險，是「禁止」。`, `
Doctor|What seems to be the problem?|哪裡不舒服？
Lee|I have a sore throat and a headache.|我喉嚨痛，也頭痛。
Doctor|How long have you felt like this?|這樣多久了？
Lee|Since Monday. I also cough at night.|從星期一開始，晚上也會咳。
Doctor|You should rest and drink warm water.|你應該休息、多喝溫水。
Lee|Do I have to take medicine?|我需要吃藥嗎？`, `
When did the problem start?|On Monday|Last night|A week ago|Lee 說 Since Monday.`, '朋友說他睡不好。寫一則訊息給他 4 個建議，用上 should、shouldn\'t 和 don\'t have to。');

U(2, 'a26', '人生經驗', 'Have you ever…?', '談去過哪裡、做過什麼、持續多久', `
ever|adv.|曾經|Have you ever eaten snails?|你吃過蝸牛嗎？
already|adv.|已經|I've already finished.|我已經做完了。
yet|adv.|還（沒）；已經（問句）|Have you eaten yet?|你吃了嗎？
since|prep.|自從|I've lived here since 2015.|我從 2015 年住到現在。
experience|n.|經驗|She has a lot of experience.|她很有經驗。
once|adv.|一次；曾經|I've been there once.|我去過一次。
foreign|adj.|外國的|He speaks two foreign languages.|他會說兩種外語。
change|v.|改變|The city has changed a lot.|這城市變了很多。`, '現在完成式', `
have／has ＋ 過去分詞。把過去和「現在」連在一起。
經驗：I've been to Korea.（去過，時間不重要）
持續到現在：I've worked here for five years. for 接一段時間，since 接起點。
剛完成且影響現在：I've lost my key.（所以現在進不去）
有明確的過去時間就用過去式：I went to Korea in 2019.，不能說 I have gone in 2019.`, `
Have you ever tried surfing?|你試過衝浪嗎？
I haven't finished yet.|我還沒做完。
He's been to Spain twice.|他去過西班牙兩次。`, `
I have known her ___ ten years.|for|since|from|ten years 是一段時間，用 for。
She ___ to Paris last year.|went|has been|has gone|last year 是明確的過去時間，用過去式。
Have you finished ___?|yet|already yet|since|問句句尾用 yet。`, `
Zoe|Have you ever been to New Zealand?|你去過紐西蘭嗎？
Dan|Yes, I have. I went there in 2018.|去過，我 2018 年去的。
Zoe|What was it like?|怎麼樣？
Dan|Amazing. I've never seen so many stars.|太棒了，我從沒看過那麼多星星。
Zoe|I've always wanted to go.|我一直很想去。
Dan|You should. I still have the maps if you need them.|你該去的，需要的話我地圖還留著。`, `
When did Dan go to New Zealand?|In 2018|Last year|He has never been.|他說 I went there in 2018.`, '寫出你做過的三件特別的事（用現在完成式），再挑一件用過去式補上細節。');

/* ───── 第 3 級 B1 ───── */
U(3, 'b11', '把故事講完整', 'Telling a story', '用背景＋事件的方式講一段經歷', `
while|conj.|當…的時候|I fell asleep while I was reading.|我看書看到睡著了。
notice|v.|注意到|I noticed a strange smell.|我注意到一股怪味。
realize|v.|意識到；發現|I realized I was on the wrong train.|我發現自己搭錯車了。
luckily|adv.|幸運地|Luckily, nobody was hurt.|幸好沒有人受傷。
eventually|adv.|最後；終於|Eventually, we found the hotel.|最後我們找到了飯店。
embarrassed|adj.|感到尷尬的|I was so embarrassed.|我超尷尬。
stranger|n.|陌生人|A stranger helped me.|一個陌生人幫了我。
happen|v.|發生|What happened next?|接下來發生什麼事？`, '過去進行式 vs. 過去簡單式', `
過去進行式（was／were ＋ ing）畫出背景；過去簡單式推動劇情。
長動作被短動作打斷：I was cooking when the phone rang.
while 後面多接進行式，when 後面多接簡單式。
講故事的骨架：背景 → 突發事件 → 反應 → 結果。用 at first、then、suddenly、eventually 串起來。`, `
It was raining when we left.|我們離開時正在下雨。
While she was driving, a dog ran out.|她開車時，一隻狗衝出來。
What were you doing at nine?|你九點時在做什麼？`, `
I ___ a shower when the power went out.|was taking|took|have taken|停電打斷了正在進行的動作。
While we were waiting, it ___ to snow.|started|was starting|has started|突然發生的短動作用簡單式。
哪個字適合接在故事結尾？|Eventually|While|At first|eventually 表示經過一番波折後「最後」。`, `
Eva|You won't believe what happened this morning.|你不會相信今早發生什麼事。
Max|What happened?|怎麼了？
Eva|I was walking to work when I noticed my shoes didn't match.|我走路上班時，發現兩隻鞋子不一樣。
Max|No way! What did you do?|不會吧！那你怎麼辦？
Eva|At first I was embarrassed. Then I realized nobody was looking.|起初我很尷尬，後來發現根本沒人在看。
Max|So you kept them on all day?|所以你就穿了一整天？
Eva|I did. And my boss said they were stylish!|對啊，我老闆還說很有型！`, `
How did Eva's boss react?|He thought the shoes were stylish.|He was angry.|He didn't notice.|老闆說 they were stylish。`, '寫一段 80 字左右的故事：一次尷尬、驚險或好笑的經歷。交代背景、發生什麼事、結果如何。');

U(3, 'b12', '如果…就…', 'If things happen', '談條件、後果與規則', `
unless|conj.|除非|I won't go unless you come.|除非你來，不然我不去。
otherwise|adv.|否則|Hurry, otherwise we'll be late.|快點，否則會遲到。
warn|v.|警告；提醒|He warned me about the road.|他提醒我那條路的狀況。
avoid|v.|避免|Avoid driving at rush hour.|避免在尖峰時間開車。
cause|v.|造成|Stress can cause headaches.|壓力可能造成頭痛。
result|n.|結果|We got a good result.|我們得到好結果。
reduce|v.|減少|We need to reduce waste.|我們需要減少浪費。
environment|n.|環境|Plastic harms the environment.|塑膠危害環境。`, '零條件句與第一條件句', `
零條件句說永遠成立的事：If＋現在式，現在式。If you heat ice, it melts.
第一條件句說未來可能發生的事：If＋現在式，will＋原形。If it rains, we'll stay home.
if 子句裡不放 will，這是最常見的錯誤。
主句也可以用 can、may、should 或祈使句：If you see him, tell him to call me.
unless 等於 if…not，後面不要再加 not。`, `
If you press this, the door opens.|按下這個，門就會開。
We'll miss the flight if we don't leave now.|現在不走會錯過班機。
Unless you try, you'll never know.|除非你試試，否則永遠不會知道。`, `
If it ___ tomorrow, we'll cancel the picnic.|rains|will rain|rained|if 子句用現在式。
You won't pass ___ you study.|unless|if|otherwise|「除非你讀書」。
If you mix blue and yellow, you ___ green.|get|will got|getting|永遠成立的事實，用零條件句。`, `
Ruby|If we take the highway, we'll get there by noon.|走高速公路的話中午前會到。
Owen|Not if there's an accident. There usually is on Sundays.|有車禍就不行了，週日通常都有。
Ruby|Fine. What do you suggest?|好吧，你建議怎麼走？
Owen|Let's leave at seven. Otherwise we'll sit in traffic for hours.|我們七點出發，否則會塞好幾小時。
Ruby|Seven? I won't be awake unless you make coffee.|七點？除非你煮咖啡，不然我醒不來。
Owen|Deal.|成交。`, `
What does Ruby want before leaving at seven?|Coffee|A map|More sleep|她說 unless you make coffee。`, '寫一段話談你的城市面臨的一個問題。如果不處理會怎樣？如果大家做一件小事，會有什麼改變？');

U(3, 'b13', '把話說得更具體', 'Describing precisely', '用關係子句補充人、事、物的資訊', `
device|n.|裝置|It's a device that measures heat.|這是測量熱度的裝置。
useful|adj.|有用的|That was a useful tip.|那個提示很有用。
purpose|n.|目的|What is the purpose of this button?|這個按鈕的用途是什麼？
describe|v.|描述|Can you describe the man?|你能描述那位男士嗎？
material|n.|材料|The material is waterproof.|這材料防水。
owner|n.|主人；業主|The owner lives upstairs.|屋主住樓上。
neighborhood|n.|社區；鄰近地區|It's a quiet neighborhood.|這是個安靜的社區。
invent|v.|發明|Who invented the telephone?|誰發明了電話？`, '關係子句 who / which / that / where', `
用一個子句形容前面的名詞。人用 who，物用 which，兩者都可用 that，地點用 where，「誰的」用 whose。
中文把形容放前面（我昨天買的書），英文放後面：the book that I bought yesterday。
關係代名詞當受詞時可以省略：the book I bought。當主詞時不能省：the man who called。
有逗號的是補充說明，不能用 that：My brother, who lives in Tainan, is a chef.`, `
The woman who runs the shop is my aunt.|經營那家店的女士是我阿姨。
This is the café where we met.|這是我們認識的咖啡館。
I need a phone that lasts all day.|我需要一支能撐一整天的手機。`, `
The engineer ___ fixed it was very young.|who|which|where|形容人且當主詞，用 who。
That's the town ___ I grew up.|where|which|who|「在那裡」長大，用 where。
My car, ___ is ten years old, still runs well.|which|that|who|有逗號的補充說明不用 that。`, `
Ada|What's that thing on your desk?|你桌上那個東西是什麼？
Theo|It's a device that turns off the lights when I leave.|那是我離開時會自動關燈的裝置。
Ada|Did you buy it?|買的嗎？
Theo|No, I built it with a friend who studies electronics.|不是，我和一個念電子的朋友一起做的。
Ada|I need something that reminds me to stand up.|我需要會提醒我站起來的東西。
Theo|You have that already. It's called a cat.|你早就有了，那叫做貓。`, `
Who helped Theo build the device?|A friend who studies electronics|A friend who sells lights|Ada|他說 a friend who studies electronics。`, '不說出名稱，用 4 到 5 句描述一個物品、地點或人，讓別人猜得出來。至少用三個關係子句。');

U(3, 'b14', '東西是怎麼做的', 'How things are made', '描述流程、產品與新聞事件', `
produce|v.|生產|The factory produces 500 bikes a day.|工廠一天生產 500 台腳踏車。
deliver|v.|運送|The parcel was delivered today.|包裹今天送達。
damage|v.|損壞|The roof was damaged by the storm.|屋頂被暴風雨損壞。
inspect|v.|檢查|Each item is inspected by hand.|每件都經人工檢查。
ingredient|n.|原料；食材|All ingredients are listed here.|所有成分都列在這裡。
process|n.|過程；流程|The process takes three hours.|這個流程要三小時。
pack|v.|包裝|The boxes are packed at night.|箱子在夜間包裝。
require|v.|需要；要求|A password is required.|需要密碼。`, '被動語態', `
重點在「東西被怎麼樣」而不是「誰做的」時用被動：be ＋ 過去分詞。
時態由 be 表現：is made、was made、has been made、will be made、is being made、can be made。
要交代是誰做的，加 by：It was designed by a student.
happen、arrive、appear、die 沒有被動，不能說 was happened。
中文常省略「被」：「信寄出去了」＝ The letter was sent.`, `
This bridge was built in 1998.|這座橋建於 1998 年。
The report has been finished.|報告已完成。
Your order will be delivered on Monday.|您的訂單將於週一送達。`, `
The window ___ last night.|was broken|broke by|is broke|過去的被動：was＋過去分詞。
Tea ___ in Nantou.|is grown|grows by|is growing by|茶「被種植」，用 is grown。
哪一句正確？|The accident happened at noon.|The accident was happened at noon.|The accident was happen at noon.|happen 沒有被動。`, `
Guide|Welcome. This is where the beans are roasted.|歡迎，這裡是烘豆的地方。
Visitor|How long are they roasted for?|要烘多久？
Guide|About twelve minutes. Then they are cooled quickly.|大約十二分鐘，然後快速冷卻。
Visitor|Are they packed here too?|也在這裡包裝嗎？
Guide|Yes. Every bag is checked before it is sent out.|是的，每一袋出貨前都會檢查。
Visitor|Where are most of them sold?|大部分賣到哪裡？
Guide|About half are exported to Japan.|大約一半出口到日本。`, `
What happens right after the beans are roasted?|They are cooled.|They are packed.|They are exported.|Then they are cooled quickly.`, '描述一樣你熟悉的東西如何製作（一道菜、一個產品都可以），依步驟寫，至少用四個被動句。');

U(3, 'b15', '喜好、目標與動作', 'Likes, goals and habits', '分清楚 to do 和 doing', `
suggest|v.|建議|She suggested taking a taxi.|她建議搭計程車。
manage|v.|設法做到；管理|I managed to fix it.|我總算把它修好了。
refuse|v.|拒絕|He refused to pay.|他拒絕付款。
keep|v.|持續；保持|Keep trying.|繼續試。
improve|v.|改善；進步|I want to improve my English.|我想讓英文進步。
goal|n.|目標|My goal is to run ten kilometers.|我的目標是跑十公里。
look forward to|phr.|期待|I look forward to meeting you.|期待與您見面。
used to|phr.|過去常常|I used to smoke.|我以前抽菸。`, '動名詞 vs. 不定詞', `
有些動詞後面接 ing：enjoy、finish、avoid、suggest、keep、mind、practice。
有些接 to＋原形：want、decide、hope、plan、manage、refuse、agree、learn。
介系詞後面一律接 ing：good at cooking、before leaving。look forward to 的 to 是介系詞，所以接 ing。
意思會變的：stop smoking（戒菸）／stop to smoke（停下來抽菸）；remember to lock（記得要鎖）／remember locking（記得鎖過了）。
used to do 是「以前常做」，be used to doing 是「習慣做」。`, `
I enjoy cooking for friends.|我喜歡為朋友下廚。
We decided to wait.|我們決定等。
I'm used to getting up early.|我習慣早起。`, `
I look forward to ___ from you.|hearing|hear|heard|這裡的 to 是介系詞，接 ing。
Would you mind ___ the door?|closing|to close|close|mind 後面接 ing。
Remember ___ the lights when you leave.|to turn off|turning off|turn off|提醒「要去做」，用 to。`, `
Coach|Why did you decide to join?|你為什麼決定參加？
Bo|I used to run every day, but I stopped exercising after I got this job.|我以前每天跑步，但換了這份工作後就沒運動了。
Coach|What's your goal?|你的目標是什麼？
Bo|I want to finish a half marathon.|我想跑完半馬。
Coach|I suggest starting with three short runs a week.|我建議從每週三次短跑開始。
Bo|I'm not good at getting up early, though.|不過我不太會早起。
Coach|Then keep running in the evening. Just don't give up.|那就維持晚上跑，別放棄就好。`, `
What does the coach suggest?|Three short runs a week|Running every morning|A half marathon next week|starting with three short runs a week。`, '寫一段話談你學英文的目標：為什麼想學、以前怎麼學、打算改變什麼。用上 want to、enjoy、used to。');

U(3, 'b16', '禮貌地開口', 'Polite questions', '用得體的方式詢問、請求和婉拒', `
wonder|v.|想知道|I wonder what time it starts.|我想知道幾點開始。
available|adj.|有空的；可取得的|Is the manager available?|經理有空嗎？
convenient|adj.|方便的|Is Tuesday convenient for you?|週二您方便嗎？
appreciate|v.|感激|I really appreciate your help.|非常感謝你的幫忙。
unfortunately|adv.|很遺憾|Unfortunately, we are full tonight.|很遺憾，今晚客滿。
instead|adv.|改為；作為替代|Could we meet on Friday instead?|可以改約週五嗎？
confirm|v.|確認|I'd like to confirm my booking.|我想確認訂位。
apologize|v.|道歉|I apologize for the delay.|很抱歉延誤了。`, '間接問句', `
直接問 Where is the station? 沒有錯，但對陌生人或客戶，先加一段緩衝更客氣。
Could you tell me…、Do you know…、I was wondering…、Would you mind telling me…
重點：後面的語序變回「主詞＋動詞」。Could you tell me where the station is?，不是 where is the station。
do／does／did 也要拿掉：Do you know when it opens?
是非問句用 if 或 whether 接：I was wondering if you could help me.`, `
Could you tell me how much this costs?|可以告訴我這個多少錢嗎？
I was wondering if you're free on Monday.|不知道您週一是否有空。
Do you know whether he has left?|你知道他離開了沒嗎？`, `
Could you tell me where ___?|the elevator is|is the elevator|does the elevator|間接問句用「主詞＋動詞」。
Do you know what time the bank ___?|opens|does open|open|去掉 does，動詞恢復加 s。
I was wondering ___ you could help me.|if|that|what|是非問句用 if 連接。`, `
Caller|Good morning. I was wondering if I could speak to Ms. Chen.|早安，不知道能否請陳小姐聽電話。
Staff|I'm afraid she's in a meeting. Could you tell me what it's about?|她恐怕在開會，方便告訴我是什麼事嗎？
Caller|I'd like to confirm Thursday's appointment.|我想確認週四的約。
Staff|Let me check. Unfortunately, she's away on Thursday.|我查一下。很遺憾，她週四不在。
Caller|Would Friday be convenient instead?|那改週五方便嗎？
Staff|Friday at ten is available. Shall I book it?|週五十點可以，要幫您預約嗎？
Caller|Yes, please. I appreciate your help.|好的，麻煩你，謝謝幫忙。`, `
What happens to the Thursday appointment?|It moves to Friday.|It is confirmed.|It is cancelled for good.|最後改到 Friday at ten。`, '寫一封短信給飯店：詢問是否可延後退房、早餐幾點開始、機場接送多少錢。全部用間接問句。');

/* ───── 第 4 級 B2 ───── */
U(4, 'b21', '假如當初…', 'What if…', '談不真實的情況與遺憾', `
regret|v.|後悔|I regret selling that house.|我後悔賣掉那間房子。
opportunity|n.|機會|It was a great opportunity.|那是很好的機會。
hesitate|v.|猶豫|Don't hesitate to call me.|別猶豫，儘管打給我。
consequence|n.|後果|Every choice has consequences.|每個選擇都有後果。
assume|v.|假設；以為|I assumed you knew.|我以為你知道。
risk|n.|風險|It's worth the risk.|值得冒這個險。
impact|n.|影響；衝擊|That choice had a huge impact on me.|那個選擇對我影響很大。
hindsight|n.|事後回顧|In hindsight, it was a mistake.|事後看來，那是個錯誤。`, '第二與第三條件句', `
第二條件句談「現在或未來不太可能」的事：If＋過去式，would＋原形。If I had more time, I would learn piano.
be 動詞在正式用法中一律用 were：If I were you, I'd wait.
第三條件句談「過去已成定局」的事：If＋had＋過去分詞，would have＋過去分詞。If I had left earlier, I would have caught the train.
混合型：過去的原因影響現在。If I had studied medicine, I would be a doctor now.
用過去式不是因為時間，而是為了表示「離現實有距離」。`, `
If I won the lottery, I'd keep working.|就算中樂透，我還是會繼續工作。
If you had told me, I would have helped.|你要是告訴我，我就會幫忙了。
If I were you, I wouldn't sign it.|我要是你就不會簽。`, `
If I ___ his number, I would call him.|knew|know|had known|談現在的不真實情況，用過去式。
If she ___ harder, she would have passed.|had studied|studied|would study|談過去已成定局的事。
If we had taken the job, we ___ in London now.|would be|would have been|will be|過去原因影響「現在」，用混合型。`, `
Vera|Do you ever regret leaving the bank?|你後悔過離開銀行嗎？
Colin|Sometimes. If I had stayed, I'd be a manager by now.|有時候。要是留下來，我現在該當經理了。
Vera|But would you be happier?|但你會比較快樂嗎？
Colin|Probably not. I wouldn't have started this company.|大概不會，我也就不會創立這家公司。
Vera|What would you do differently?|如果重來你會改變什麼？
Colin|I'd save more money first. In hindsight, I took a big risk.|我會先多存點錢。事後看來，我冒了很大的險。
Vera|If you hadn't taken it, we would never have met.|你要是沒冒這個險，我們就不會認識了。`, `
What would Colin do differently?|Save more money before starting|Stay at the bank|Hire a manager|他說 I'd save more money first。`, '寫一個你人生中的重要決定。如果當初選了另一條路，過去會有什麼不同？現在又會如何？（約 120 字）');

U(4, 'b22', '轉述別人的話', 'Reporting what people said', '在會議與報告中準確轉述', `
claim|v.|聲稱|He claims he never received it.|他聲稱從未收到。
mention|v.|提到|She mentioned a new project.|她提到一個新專案。
deny|v.|否認|They denied making a mistake.|他們否認犯錯。
remind|v.|提醒|Please remind me to call him.|請提醒我打給他。
announce|v.|宣布|The CEO announced a new plan.|執行長宣布新計畫。
according to|prep.|根據|According to the report, sales rose.|根據報告，銷售成長了。
statement|n.|聲明|The company released a statement.|公司發表了聲明。
admit|v.|承認|He admitted he was wrong.|他承認自己錯了。`, '間接引述', `
轉述時，時態通常往過去退一步："I am busy." → He said (that) he was busy. "I will come." → She said she would come.
代名詞和時間地點也跟著換：today → that day、tomorrow → the next day、here → there。
如果說的事情現在仍成立，可以不改時態：She said the office opens at nine.
say 後面不直接接人，tell 一定要接人：He said that… / He told me that…
問句轉述用直述語序：She asked where I lived. 命令用 tell／ask 某人 to do。`, `
He told me he had finished.|他告訴我他做完了。
She asked if I was coming.|她問我是否會來。
They told us not to worry.|他們叫我們別擔心。`, `
She ___ me that she was tired.|told|said|said to that|後面有人，用 told。
He asked me where I ___.|worked|did work|was work|轉述問句用直述語序。
The doctor told him ___ smoking.|to stop|stop|stopping|tell 某人 to do。`, `
Hana|You missed the meeting. Want the short version?|你錯過會議了，要聽重點嗎？
Pete|Please. What did Mark say about the budget?|拜託。Mark 預算怎麼說？
Hana|He said it had been approved, but he warned us not to overspend.|他說預算通過了，但警告我們別超支。
Pete|Did anyone ask about the deadline?|有人問期限嗎？
Hana|Yes. Rita asked if we could have two more weeks.|有，Rita 問能不能多給兩週。
Pete|And?|結果呢？
Hana|He told her he would check with the client.|他說會跟客戶確認。`, `
What was decided about the deadline?|Nothing yet; Mark will ask the client.|They got two more weeks.|It was moved earlier.|he would check with the client，還沒定案。`, '回想最近一次會議或談話，用間接引述寫出三個人各說了什麼，並寫出結論。');

U(4, 'b23', '時間線的層次', 'Layers of time', '清楚表達先後順序與持續過程', `
by the time|conj.|到…的時候|By the time I arrived, it had ended.|我到的時候已經結束了。
recently|adv.|最近|Have you seen her recently?|你最近見過她嗎？
previous|adj.|先前的|My previous job was stressful.|我上一份工作壓力很大。
progress|n.|進展|We're making good progress.|我們進展順利。
gradually|adv.|逐漸地|Prices have gradually increased.|價格逐漸上漲。
postpone|v.|延後|The launch was postponed.|上市延後了。
meanwhile|adv.|同時|Meanwhile, costs kept rising.|同時，成本持續上升。
deadline|n.|截止期限|We met the deadline.|我們趕上了期限。`, '過去完成式與完成進行式', `
過去完成式 had＋過去分詞：兩件過去的事，用它標出「更早」的那件。The train had left when we got there.
如果先後順序已經很清楚（before、after、then），用過去簡單式就夠了。
現在完成進行式 have been＋ing：強調過程持續到現在，或剛停下但看得到痕跡。I've been waiting for an hour.
完成式問結果，完成進行式問過程：I've written three emails. / I've been writing emails all morning.
未來完成式 will have＋過去分詞：到某時點前會完成。We'll have finished by Friday.`, `
She had never flown before that trip.|那趟旅行前她從未搭過飛機。
They've been working on it since March.|他們從三月做到現在。
By June, I'll have saved enough.|到六月我就存夠了。`, `
When I got home, everyone ___ to bed.|had gone|has gone|goes|比 got home 更早發生。
You're all wet! ___ outside?|Have you been running|Did you ran|Had you run|剛停下且看得到痕跡，用完成進行式。
By next month, we ___ the project.|will have completed|have completed|completed|到未來某時點前完成。`, `
Boss|How is the website going?|網站做得如何？
Iris|We've been testing it all week. We've fixed twenty bugs so far.|我們測了一整週，目前修了二十個錯誤。
Boss|Had the team found those before I left?|這些在我出差前就發現了嗎？
Iris|No, most of them appeared after the update.|沒有，大部分是更新後才出現的。
Boss|Will it be ready by Friday?|週五能好嗎？
Iris|We'll have finished testing by Thursday. I'd rather not postpone it again.|週四前會測完，我不想再延期了。`, `
When did most of the bugs appear?|After the update|Before the boss left|On Thursday|most of them appeared after the update。`, '寫一份簡短的進度報告：之前已完成什麼、最近一直在做什麼、到什麼時候會完成什麼。');

U(4, 'b24', '推測與判斷', 'Making deductions', '依照證據說出把握程度', `
evidence|n.|證據|There is no evidence of that.|沒有證據顯示如此。
likely|adj.|很可能的|It's likely to rain.|很可能會下雨。
obvious|adj.|明顯的|The answer is obvious.|答案很明顯。
explanation|n.|解釋|There must be an explanation.|一定有個解釋。
suspect|v.|懷疑（有）；猜想|I suspect he's hiding something.|我猜他在隱瞞什麼。
doubt|v.|懷疑（不信）|I doubt he'll come.|我懷疑他不會來。
clue|n.|線索|The police found a clue.|警方找到一條線索。
possibility|n.|可能性|We can't rule out that possibility.|我們不能排除那個可能。`, '情態動詞的推測用法', `
把握程度由高到低：must（一定）→ should（應該）→ may／might／could（可能）→ can't（不可能）。
「一定不是」是 can't，不是 mustn't：He can't be at home. The lights are off.
推測過去：情態動詞＋have＋過去分詞。She must have forgotten. / They might have missed the bus.
should have done 是「早該做卻沒做」：You should have told me.
suspect 是「猜想有」，doubt 是「懷疑沒有」，方向相反。`, `
You must be tired after that flight.|搭完那班飛機你一定很累。
He can't have finished already.|他不可能已經做完了。
We should have booked earlier.|我們早該預訂的。`, `
The lights are off. They ___ be home.|can't|mustn't|must|推測「不可能」用 can't。
The ground is wet. It ___ last night.|must have rained|must rain|should rained|推測過去：must have＋過去分詞。
I'm lost. I ___ a map.|should have brought|must bring|should bring|早該帶卻沒帶。`, `
Lena|Raj isn't answering. He's never late.|Raj 沒接電話，他從不遲到的。
Will|He might be on the subway.|他可能在捷運上。
Lena|At ten? He should have arrived an hour ago.|十點了耶，他一小時前就該到了。
Will|He can't have forgotten. We talked about it yesterday.|他不可能忘記，我們昨天才談過。
Lena|Wait, there's an email. His flight was cancelled.|等等，有一封信，他的班機取消了。
Will|He must be exhausted. Let's start without him.|他一定累壞了，我們先開始吧。`, `
Why is Raj late?|His flight was cancelled.|He forgot.|The subway stopped.|email 說 his flight was cancelled。`, '你回到家，發現門開著、桌上有一杯還溫的茶，但沒有人在。寫出你的推測（約 100 字），用至少四種不同把握程度的說法。');

U(4, 'b25', '把論點串起來', 'Connecting ideas', '用轉折與因果寫出有邏輯的段落', `
although|conj.|雖然|Although it was late, we kept working.|雖然很晚，我們仍繼續工作。
despite|prep.|儘管|Despite the rain, we went out.|儘管下雨，我們還是出門了。
therefore|adv.|因此|Costs rose; therefore, prices increased.|成本上升，因此價格提高。
whereas|conj.|而；反之|He likes tea, whereas I prefer coffee.|他喜歡茶，而我偏好咖啡。
furthermore|adv.|此外|Furthermore, it saves time.|此外，它節省時間。
benefit|n.|好處|The benefits are clear.|好處很明顯。
drawback|n.|缺點|The main drawback is the cost.|主要缺點是成本。
overall|adv.|整體而言|Overall, I support the idea.|整體而言我支持這個想法。`, '連接詞、介系詞與轉折副詞', `
中文「雖然…但是…」成對出現，英文只留一個：Although it was cold, we swam.，不要再加 but。because 和 so 也一樣。
although／because 後面接完整句子；despite／because of 後面接名詞或 ing。
however、therefore、furthermore 是副詞，不能只用逗號連接兩個句子。用句號或分號：It is cheap. However, it breaks easily.
段落骨架：主張 → 理由 → 例子 → 讓步 → 結論。`, `
Although he's young, he's experienced.|他雖然年輕，但很有經驗。
Because of the typhoon, the flight was cancelled.|因為颱風，班機取消。
It's expensive. However, it lasts for years.|它很貴，不過可以用很多年。`, `
___ the high price, it sold well.|Despite|Although|However|後面是名詞片語，用 despite。
哪一句正確？|Although I was tired, I finished it.|Although I was tired, but I finished it.|I was tired, although, I finished it.|although 和 but 只能用一個。
The test failed. ___, we have to start again.|Therefore|Because|Whereas|後句是結果。`, `
Moderator|Should employees work from home?|員工該在家工作嗎？
Lucy|Overall, yes. People save commuting time, and furthermore, companies spend less on offices.|整體來說應該。大家省下通勤時間，而且公司辦公室花費更少。
Grant|I see the benefits. However, new staff learn more slowly at home.|我了解好處，不過新人在家學得比較慢。
Lucy|That's a fair point. Although training is harder, it isn't impossible.|說得有理。訓練雖然比較難，但並非不可能。
Grant|What about teamwork?|那團隊合作呢？
Lucy|We could meet twice a week, whereas now we commute every day.|我們可以一週碰面兩次，而不是像現在每天通勤。`, `
What drawback does Grant mention?|New staff learn more slowly.|Offices are expensive.|Commuting takes too long.|new staff learn more slowly at home。`, '寫一段 120 到 150 字的短文：「公司是否應該實施每週四天工作制？」包含主張、理由、例子、讓步與結論。');

U(4, 'b26', '母語者天天用的片語動詞', 'Phrasal verbs at work', '聽懂並使用口語中的片語動詞', `
figure out|phr.|弄清楚；想出|I can't figure out this form.|我搞不懂這張表格。
put off|phr.|拖延；延後|Stop putting off the call.|別再拖著不打那通電話。
come up with|phr.|想出（點子）|She came up with a solution.|她想出了解決辦法。
run out of|phr.|用完|We've run out of paper.|我們的紙用完了。
look into|phr.|調查；研究|I'll look into the problem.|我會去查這個問題。
get along with|phr.|與…相處融洽|I get along with my team.|我和團隊處得很好。
carry out|phr.|執行|They carried out a survey.|他們做了一項調查。
turn down|phr.|拒絕；調小|He turned down the offer.|他拒絕了那個提議。`, '片語動詞的位置規則', `
片語動詞＝動詞＋介副詞，意思往往無法從字面猜到。
可分開的：受詞是名詞時放中間或後面都行，turn down the offer／turn the offer down。
受詞是代名詞時一定放中間：turn it down，不能說 turn down it。
不可分開的：look into it、run out of it、get along with her。
正式書面常改用單字：put off → postpone、look into → investigate、carry out → conduct。`, `
I'll figure it out.|我會想辦法弄清楚。
We're looking into it.|我們正在調查。
Can you turn the music down?|你可以把音樂關小聲嗎？`, `
It was a good offer, but she ___.|turned it down|turned down it|turned down|代名詞受詞放中間，而且這裡需要受詞。
We've ___ time.|run out of|run out|run out off|後面有受詞要加 of。
正式報告中，put off 可以換成哪個字？|postpone|investigate|conduct|put off 是延後。`, `
Mia|We've run out of ideas for the campaign.|我們的行銷活動沒點子了。
Jon|Let's not put it off. The client is calling at four.|別再拖了，客戶四點會打來。
Mia|Did Sue come up with anything?|Sue 有想到什麼嗎？
Jon|She suggested a survey, but the client turned it down.|她提議做問卷，但客戶拒絕了。
Mia|I'll look into what their competitors are doing.|我去研究一下他們的對手在做什麼。
Jon|Good. We'll figure something out.|好，我們會想出辦法的。`, `
What did the client reject?|A survey|A phone call|A competitor|the client turned it down，it 指 survey。`, '用至少五個片語動詞，寫一段你在工作上解決問題的經過。寫完把其中兩個改成正式單字。');

/* ───── 第 5 級 C1 ───── */
U(5, 'c11', '倒裝：讓句子有力量', 'Inversion for emphasis', '在演講與正式文章中製造強調', `
seldom|adv.|很少|Seldom do we see such talent.|我們很少見到這樣的才華。
remarkable|adj.|非凡的|It was a remarkable recovery.|那是非凡的復原。
compromise|v.|妥協；損害|We will not compromise on safety.|我們不會在安全上妥協。
circumstance|n.|情況|Under no circumstances should you sign.|無論如何你都不該簽。
unprecedented|adj.|史無前例的|The demand was unprecedented.|需求史無前例。
undermine|v.|逐漸削弱|Rumors undermine trust.|謠言會侵蝕信任。
resilient|adj.|有韌性的|The economy proved resilient.|經濟展現了韌性。
pivotal|adj.|關鍵的|She played a pivotal role.|她扮演關鍵角色。`, '否定副詞倒裝', `
把否定或限制性的字放到句首，後面的主詞和助動詞要對調，像問句一樣。
常見開頭：Never、Seldom、Rarely、Not only、No sooner、Under no circumstances、Only when、Little。
Not only does it save money, but it also saves time.
Only when／Only after 帶子句時，倒裝發生在「主句」：Only when I left did I understand.
條件句也能省略 if 倒裝：Had I known… / Should you need… / Were it not for…
這是正式、強調的語氣。日常聊天用太多會像在演講。`, `
Never have I seen such a crowd.|我從沒看過這麼多人。
Only after the audit did we find the error.|稽核後我們才發現錯誤。
Should you have any questions, please call me.|如有任何問題，請來電。`, `
Not only ___ late, but he also forgot the files.|was he|he was|he is|Not only 在句首，主詞與 be 對調。
Only when she called ___ the truth.|did I learn|I learned|I did learn|倒裝發生在主句。
___ I known, I would have acted sooner.|Had|If|Have|省略 if 的第三條件句倒裝。`, `
Host|Your company nearly failed in 2020. What changed?|貴公司 2020 年差點倒閉，後來有何轉變？
Founder|Not until we lost our largest client did we question our model.|直到失去最大客戶，我們才質疑自己的模式。
Host|That must have been painful.|那一定很痛苦。
Founder|It was. But rarely does a comfortable team reinvent itself.|是的，但安逸的團隊很少會自我改造。
Host|What was the pivotal decision?|關鍵決定是什麼？
Founder|We closed two offices and retrained everyone. Under no circumstances were we going to cut people first.|我們關掉兩間辦公室並重新培訓所有人，無論如何都不會先裁員。`, `
What triggered the change?|Losing the largest client|Closing two offices|Hiring new people|Not until we lost our largest client…`, '寫一段 100 字左右的演講開場，主題自選，至少使用三種不同的倒裝句。');

U(5, 'c12', '假設語氣與願望', 'Wishes and the subjunctive', '表達遺憾、建議與正式要求', `
insist|v.|堅持|They insist that he attend.|他們堅持要他出席。
recommend|v.|建議；推薦|I recommend that she see a specialist.|我建議她看專科醫師。
essential|adj.|必要的|It is essential that everyone be informed.|務必讓每個人都知情。
hypothetical|adj.|假設的|That's a purely hypothetical question.|那純屬假設性問題。
feasible|adj.|可行的|Is the plan feasible?|這計畫可行嗎？
reluctant|adj.|不情願的|He was reluctant to agree.|他不太願意同意。
ambitious|adj.|有野心的；艱鉅的|It's an ambitious schedule.|這時程很有挑戰性。
alternative|n.|替代方案|We need an alternative.|我們需要替代方案。`, 'wish、if only 與原形假設', `
對現在的遺憾：wish＋過去式。I wish I spoke Spanish.
對過去的遺憾：wish＋had＋過去分詞。I wish I had bought it.
希望別人改變：wish＋would。I wish you would listen.
It's (high) time＋過去式：早該做了。It's time we left.
suggest、recommend、insist、demand、it is essential that 後面的 that 子句用原形，任何主詞都不加 s：I suggest that he be present.
英式英語常改用 should：I suggest that he should be present.`, `
I wish I had more time.|真希望我時間多一點。
If only we had known!|要是我們早知道就好了！
The board demanded that he resign.|董事會要求他辭職。`, `
I wish I ___ taller.|were|am|will be|對現在的願望用過去式，be 用 were。
She suggested that he ___ a lawyer.|consult|consults|consulted to|suggest that 後面用原形。
It's high time we ___ this problem.|addressed|address to|have address|It's high time＋過去式。`, `
Director|I wish we had started recruiting earlier.|真希望我們早點開始招募。
HR|So do I. I'd recommend that the deadline be extended.|我也是。我建議延長截止日。
Director|Is that feasible? The client insisted that we launch in May.|可行嗎？客戶堅持五月上線。
HR|Then it's essential that two contractors join this month.|那這個月務必有兩名外包加入。
Director|I'm reluctant to rely on contractors.|我不太願意依賴外包。
HR|I understand. If only there were an alternative.|我了解，要是有替代方案就好了。`, `
What does HR first recommend?|Extending the deadline|Hiring contractors|Launching in May|the deadline be extended。`, '寫一封正式信給管理階層：指出一個現況的遺憾，提出三項建議，用上 recommend that、essential that 和 wish。');

U(5, 'c13', '正式文體：名詞化', 'Formal style', '把口語想法改寫成報告等級的文字', `
implementation|n.|實施|Implementation will take six months.|實施需要六個月。
significant|adj.|顯著的|We saw a significant increase.|我們看到顯著增加。
substantial|adj.|大量的；可觀的|It requires substantial investment.|這需要大量投資。
facilitate|v.|促進；使便利|Software can facilitate cooperation.|軟體能促進合作。
subsequently|adv.|隨後|He subsequently resigned.|他隨後辭職。
allocate|v.|分配|Funds were allocated to training.|資金分配給了培訓。
comprehensive|adj.|全面的|A comprehensive review is needed.|需要全面檢視。
constraint|n.|限制|Time is our main constraint.|時間是我們主要的限制。`, '名詞化與語域轉換', `
口語靠動詞，正式書面靠名詞。We decided to expand, and this surprised investors. → Our decision to expand surprised investors.
常見轉換：decide → decision、analyze → analysis、fail → failure、grow → growth、improve → improvement。
同時換掉口語字：get → obtain、a lot of → substantial、so → consequently、look into → investigate。
正式文體避免縮寫（don't → do not）與過多的 I think。
適可而止。名詞化堆太多會難讀，好的報告在清楚和正式之間取得平衡。`, `
Prices rose quickly. → The rapid rise in prices…|價格快速上漲 → 價格的快速上漲…
We need to look into it. → Further investigation is required.|我們得查一下 → 需要進一步調查。
They failed because… → The failure resulted from…|他們失敗因為… → 失敗肇因於…`, `
「We analyzed the data」最適合改寫成？|Analysis of the data|The data analyzing of|Analyze data|動詞 analyze 名詞化為 analysis。
哪個字最適合正式報告？|obtain|get|grab|obtain 是 get 的正式說法。
哪一句語氣最正式？|Further discussion is required.|We gotta talk more.|Let's talk about it some more.|名詞化加被動，語氣客觀。`, `
Editor|This section reads like a chat message.|這一段讀起來像聊天訊息。
Writer|Which part?|哪個部分？
Editor|"We looked into it and it got a lot better."|「我們查了一下，結果好很多。」
Writer|How about "The investigation led to a significant improvement"?|改成「調查帶來顯著改善」如何？
Editor|Much better. Just don't overdo it. Readers still need verbs.|好多了，但別過頭，讀者還是需要動詞。
Writer|Understood. I'll revise the whole summary.|了解，我會修改整篇摘要。`, `
What does the editor warn against?|Overusing formal nouns|Using any verbs|Writing a summary|Just don't overdo it.`, '先用口語寫三句說明工作上的一個改變，再把它改寫成正式報告段落（約 80 字）。');

U(5, 'c14', '說話留餘地', 'Hedging and diplomacy', '委婉表達異議、不確定與壞消息', `
arguably|adv.|可以說是|It is arguably the best option.|這可以說是最好的選項。
tend to|phr.|傾向於|Meetings tend to run late.|會議往往會拖延。
somewhat|adv.|有點|I'm somewhat concerned.|我有點擔心。
concern|n.|顧慮|I have one concern.|我有一個顧慮。
perspective|n.|觀點|From my perspective, it's risky.|從我的角度看，有風險。
acknowledge|v.|承認；肯定|I acknowledge your effort.|我肯定你的努力。
reservation|n.|保留意見；預訂|I have some reservations about it.|我對此持保留態度。
constructive|adj.|有建設性的|Thanks for the constructive feedback.|謝謝你有建設性的回饋。`, '緩和語氣的工具', `
學術與商務英文很少把話說死。用 seem to、appear to、tend to、may、it is likely that 降低絕對性。
用過去式拉開距離：I was hoping… / I wanted to ask…，比現在式更客氣。
否定＋正面字比直接用負面字溫和：That's not ideal.（其實不好） It isn't quite ready.（還沒好）
反對三步驟：先肯定 → 提出顧慮 → 給出方向。I see your point. My concern is the timeline. Could we…?
聽懂弦外之音：英式的 That's interesting 或 With respect… 常代表不同意。`, `
The results appear to support this view.|結果似乎支持這個看法。
I'm not entirely convinced.|我不是完全信服（＝我不同意）。
Perhaps we could consider another approach.|或許我們可以考慮別的做法。`, `
哪一句反對得最得體？|I see your point, but I have some reservations.|You're wrong.|That is a bad idea.|先肯定，再提出保留。
The data ___ suggest a link, though more research is needed.|appears to|definitely|must to|後半句說還需研究，前面應該保留。
「That's not ideal.」通常代表？|這其實不好|這非常好|無所謂|用「否定＋正面字」委婉表達負面。`, `
Priya|Thanks for sharing the draft. I can see a lot of work went into it.|謝謝分享草稿，看得出來下了很多工夫。
Hugo|Thank you. Any concerns?|謝謝，有什麼顧慮嗎？
Priya|One, perhaps. The timeline seems somewhat ambitious.|或許有一點，時程似乎有點趕。
Hugo|You think we'll miss it?|你覺得我們趕不上？
Priya|I'm not entirely convinced we have enough testers.|我不太確定測試人力足夠。
Hugo|Fair enough. What would you suggest?|有道理，你建議怎麼做？
Priya|Would it be possible to release it in two stages?|有沒有可能分兩階段發布？`, `
What is Priya really saying?|The schedule is unrealistic.|The draft is perfect.|She refuses to help.|somewhat ambitious、not entirely convinced 都是委婉說法。`, '同事提出一個你不贊成的方案。寫一封 100 字左右的回信，肯定優點、提出顧慮、給出替代方向。');

U(5, 'c15', '聚焦重點：分裂句', 'Cleft sentences', '簡報與論述時抓住聽眾注意力', `
emphasize|v.|強調|I'd like to emphasize one thing.|我想強調一件事。
overlook|v.|忽略|This detail is often overlooked.|這個細節常被忽略。
underlying|adj.|潛在的；根本的|What is the underlying cause?|根本原因是什麼？
compelling|adj.|有說服力的|She made a compelling case.|她提出有說服力的論點。
trend|n.|趨勢|The trend is clear.|趨勢很清楚。
shift|n.|轉變|There has been a shift in demand.|需求出現轉變。
priority|n.|優先事項|Safety is our top priority.|安全是我們的首要之務。
takeaway|n.|重點；啟示|What's the key takeaway?|關鍵重點是什麼？`, 'It is… that 與 What… is', `
把一句話切成兩半，將焦點推到台前。
It is／was＋焦點＋that：It was the price that surprised me.（不是別的，是價格）
What＋子句＋is：What we need is time.
The reason (why)…is that… / The thing is… / All I want is…
簡報常用來轉場：What this chart shows is a shift in demand.
搭配語調：焦點字要唸重、放慢，後面稍作停頓。`, `
It was Lin who solved it.|解決它的人是 Lin。
What matters is how we respond.|重要的是我們如何回應。
The reason we lost is that we were slow.|我們輸是因為太慢。`, `
___ I need is a quiet room.|What|That|It|What 子句當主詞。
It was in 2019 ___ the company was founded.|that|what|which|It was…that 強調時間。
The reason he left is ___ he was bored.|that|because of|what|正式用法是 the reason … is that。`, `
Presenter|What this chart shows is that repeat orders doubled.|這張圖顯示回購訂單倍增。
Manager|Was it the discount that drove that?|是折扣帶動的嗎？
Presenter|Interestingly, no. It was faster delivery that made the difference.|有趣的是，不是，真正造成差異的是更快的配送。
Manager|That's a compelling point. What's the takeaway?|很有說服力，那重點是？
Presenter|What customers value most is reliability, and we've been overlooking that.|顧客最看重的是可靠，而我們一直忽略了。
Manager|Then that's our priority for next quarter.|那就是我們下一季的優先事項。`, `
What caused repeat orders to double?|Faster delivery|A discount|A new chart|It was faster delivery that made the difference.`, '為一份簡報寫三張投影片的口說稿，每張用一個分裂句點出重點，最後給出 takeaway。');

U(5, 'c16', '道地搭配與慣用語', 'Collocations and idioms', '從「文法正確」走到「聽起來自然」', `
on the same page|idiom|有共識|Let's make sure we're on the same page.|確認一下我們有共識。
bottom line|n.|底線；最重要的結論|The bottom line is that we need funding.|總之我們需要資金。
in the long run|idiom|長遠來看|It pays off in the long run.|長遠來看是值得的。
think outside the box|idiom|跳脫框架思考|We need to think outside the box.|我們需要跳脫框架思考。
get the ball rolling|idiom|開始進行|Let's get the ball rolling.|我們開始吧。
a steep learning curve|n.|很難上手的過程|The job has a steep learning curve.|這工作很難上手。
touch base|idiom|簡短聯繫|Let's touch base next week.|我們下週再聯絡一下。
cut corners|idiom|偷工減料|Never cut corners on safety.|安全絕不能偷工減料。`, '搭配詞：字和字的默契', `
每個字都對，合起來卻不自然，通常是搭配錯了。要整組記，不要單字記。
make：make a decision、make progress、make an effort、make a mistake。
do：do research、do business、do the dishes、do your best。
take：take a break、take notes、take responsibility。 have：have a meeting、have an impact。
heavy rain（不是 big rain）、strong coffee（不是 thick）、fast food（不是 quick food）。
慣用語點到為止。國際會議中若有非母語者，直白的說法反而更專業。`, `
We made a difficult decision.|我們做了艱難的決定。
It had a strong impact on sales.|這對銷售有很大影響。
We had heavy rain all week.|整週都下大雨。`, `
We need to ___ a decision today.|make|do|take on|make a decision。
There was ___ rain last night.|heavy|big|strong|大雨是 heavy rain。
She ___ a lot of research on this.|did|made|took|do research。`, `
Tess|Can we touch base about the launch?|我們可以聊一下上市的事嗎？
Omar|Sure. I want to make sure we're on the same page.|當然，我想確認我們有共識。
Tess|The bottom line is we can't cut corners on testing.|總之測試絕不能偷工減料。
Omar|Agreed. There's a steep learning curve with the new tool, though.|同意，不過新工具不太好上手。
Tess|It'll pay off in the long run.|長遠來看會值得的。
Omar|Then let's get the ball rolling on Monday.|那我們週一就開始吧。`, `
What does Tess refuse to do?|Reduce the quality of testing|Launch the product|Learn the new tool|can't cut corners on testing。`, '寫一段 120 字左右的文章，談你在專業領域學到最重要的一課。用至少四組自然搭配詞和一個慣用語。');
if (typeof module !== 'undefined') module.exports = { LEVELS, UNITS };
