// 分級閱讀、看懂生活英文、發音對比、歌唱、程度測驗、文法總表
const erow = s => s.trim().split('\n').map(l => l.trim().split('|'));
const READS = [], R = (lv, id, t, zt, text, ask, gloss) => READS.push({ lv, id, t, zt, text: text.trim().split('\n').map(s => s.trim()), ask: erow(ask), gloss: erow(gloss) });

R(1, 'r1', 'Mr. Lin\'s Small Shop', '林先生的小店', `
Mr. Lin has a small breakfast shop. It is next to a school. He gets up at four every morning and makes soy milk.
The shop opens at six. Students come before class. They usually buy egg rolls and tea. Mr. Lin knows all their names.
The shop closes at eleven. Then Mr. Lin cleans the kitchen and goes home. He sleeps in the afternoon. He is often tired, but he loves his job.`, `
What time does the shop open?|Six|Four|Eleven|The shop opens at six；四點是起床時間。
Who usually comes to the shop?|Students|Doctors|Tourists|Students come before class。
How does Mr. Lin feel about his job?|He loves it.|He hates it.|He finds it easy.|tired, but he loves his job。`, `
soy milk|豆漿
usually|通常
often|常常`);
R(1, 'r2', 'A New Pet', '新寵物', `
Mia wants a dog. Her apartment is small, and she works all day. Her friend says, "A dog needs time. How about a cat?"
On Saturday, Mia visits an animal shelter. There are many cats. One gray cat sits on her bag and does not move.
"I think she likes you," says the worker. Mia smiles. Now the cat lives with Mia. Her name is Bag.`, `
Why does Mia's friend suggest a cat?|A dog needs time.|Cats are cheap.|Mia is afraid of dogs.|Mia 整天上班，而 A dog needs time。
Where does Mia meet the cat?|At a shelter|At work|At a pet shop|visits an animal shelter。
Why is the cat's name Bag?|She sat on Mia's bag.|She is black.|Mia sells bags.|gray cat sits on her bag。`, `
apartment|公寓
animal shelter|動物收容所
gray|灰色的`);
R(2, 'r3', 'The Wrong Suitcase', '拿錯行李箱', `
Last summer, Peter flew to Rome for a holiday. He was tired, so he took a black suitcase quickly and went to his hotel.
When he opened it, he found children's clothes and three toy dinosaurs. It was not his suitcase! He called the airport at once.
A family was also looking for their bag. They met Peter at a café the next morning. The little boy was so happy to see his dinosaurs that he gave one to Peter.
Peter still has it. Now he always ties a yellow ribbon to his suitcase.`, `
Why did Peter take the wrong bag?|He was tired and in a hurry.|Someone gave it to him.|He wanted the toys.|tired, took … quickly。
What did the boy do?|He gave Peter a toy.|He cried.|He kept Peter's bag.|he gave one to Peter。
Why does Peter use a yellow ribbon now?|To recognize his suitcase|Because he likes yellow|For the little boy|避免再拿錯。`, `
suitcase|行李箱
at once|立刻
ribbon|緞帶`);
R(2, 'r4', 'Why We Forget Names', '為什麼會忘記名字', `
You meet someone at a party. She tells you her name. Ten seconds later, it is gone. Don't worry. This happens to almost everyone.
Names are hard to remember because they often have no clear meaning. If someone says, "I'm a baker," you can picture bread. But "Baker" as a name gives you no picture.
There are some easy ways to do better. Say the name again: "Nice to meet you, Emma." Connect it to a picture or a person you already know. Finally, use the name once more when you say goodbye.`, `
Why are names hard to remember?|They often have no clear meaning.|They are too long.|People speak quickly.|they often have no clear meaning。
What is the point of the "baker" example?|Jobs create pictures; names don't.|Bakers have good memories.|Bread helps memory.|職業能引發畫面，姓氏不能。
Which tip is NOT mentioned?|Writing the name down|Repeating it|Connecting it to a picture|文中沒提到寫下來。`, `
picture|（動詞）想像
connect|連結
finally|最後`);
R(3, 'r5', 'The Town That Turned Off Its Lights', '關掉路燈的小鎮', `
When the town council first suggested turning off the street lights after midnight, most residents were against it. They were worried about safety, and shop owners thought fewer visitors would come.
The council decided to try it for three months. While the lights were off, volunteers walked the streets and recorded any problems. To everyone's surprise, the number of accidents stayed the same.
Something else happened, too. People began to notice the stars. Families brought blankets to the park, and a teacher started a free astronomy class. By the end of the summer, visitors were coming to the town because it was dark.
The council had wanted to save electricity. What it gained was a new identity.
(An original story written for this app.)`, `
How did residents feel at first?|They opposed the idea.|They were excited.|They didn't care.|most residents were against it。
What happened to accidents?|The number didn't change.|They increased.|They stopped completely.|stayed the same。
What does the last sentence suggest?|The unexpected benefit mattered more.|The plan failed.|Electricity became expensive.|本來想省電，卻得到新的特色。`, `
council|議會
resident|居民
volunteer|志工
identity|身分；特色`);
R(3, 'r6', 'Learning to Fail Well', '學會好好失敗', `
Most people who give up on a language do not stop because it is too difficult. They stop because they feel embarrassed.
Children do not have this problem. If a child says "I goed," nobody laughs. The adult simply replies, "Oh, you went?" and the conversation continues. The mistake is useful because it is corrected while the child is trying to say something real.
Adults can learn the same way, but only if they are willing to make mistakes that other people can hear. One useful habit is to set a goal for errors instead of avoiding them: make ten mistakes a day. If you reach your goal, it means that you have been speaking.`, `
According to the writer, why do many people quit?|They feel embarrassed.|Languages are too hard.|They have no time.|They stop because they feel embarrassed。
Why does the adult say "Oh, you went?"|To correct the child naturally|To ask a real question|To tease the child|用正確形式自然回應。
What does making ten mistakes prove?|You have been speaking.|You need a new teacher.|You should study grammar.|it means that you have been speaking。`, `
give up|放棄
reply|回應
be willing to|願意`);
R(4, 'r7', 'The Hidden Cost of Free', '免費的隱藏成本', `
Few words attract customers as reliably as "free." When something costs nothing, we tend to stop comparing. We queue for forty minutes to receive a sample we would never have bought, and we add an unnecessary item to our basket simply to qualify for free delivery.
The problem is not that people are foolish. It is that a price of zero removes the feeling of risk. If you pay ten dollars for a bad lunch, you have lost something. If the lunch was free, it seems as though nothing could have gone wrong, even though you may have given up time, attention or personal data.
This does not mean that every free offer should be refused. Rather, it is worth asking one question before accepting: if this cost one dollar, would I still want it? If the answer is no, then what you were attracted to was probably not the product but the price.`, `
What effect does a price of zero have?|It removes the feeling of risk.|It improves quality.|It makes people compare more.|removes the feeling of risk。
What might people give up for something free?|Time, attention or data|Only money|Nothing|文中列出三項。
What is the purpose of the "one dollar" question?|To test real interest in the product|To calculate delivery fees|To bargain with the seller|檢驗你要的是產品還是「免費」。`, `
reliably|可靠地
qualify for|符合資格
rather|相反地；而是`);
R(4, 'r8', 'Should Machines Say Sorry?', '機器該道歉嗎？', `
"We're sorry for the inconvenience." Anyone who has missed a train has heard this sentence from a loudspeaker. It is polite, it is clear, and it means almost nothing, because nobody is actually sorry.
Some designers argue that automatic apologies are nevertheless useful. They signal that a problem has been recognized, which can reduce frustration. Others believe that they do harm: if we hear insincere apologies every day, we may become less sensitive to real ones.
Perhaps the more practical question is what should follow the apology. Travelers who are told why a train is late, and when the next one will arrive, are likely to be far more patient than those who hear only regret. Information, it seems, is the sincerest apology a machine can make.`, `
Why does the writer say the announcement "means almost nothing"?|No one actually feels sorry.|It is hard to hear.|The train is never late.|because nobody is actually sorry。
What is the argument against automatic apologies?|They may make us less sensitive to real ones.|They cost too much.|They confuse travelers.|less sensitive to real ones。
What does the writer consider most valuable?|Useful information|A polite voice|A refund|Information … is the sincerest apology。`, `
inconvenience|不便
nevertheless|儘管如此
insincere|不真誠的
frustration|挫折；惱怒`);
R(5, 'r9', 'In Defense of Boredom', '為無聊辯護', `
Seldom has boredom been so easy to avoid. A generation ago, waiting for a bus meant staring at the road; now it means a screen, and with it an endless supply of small distractions. On the face of it, this is progress. Who, after all, would campaign for more boredom?
Yet something is arguably lost when every idle minute is filled. It is in unoccupied moments that the mind begins to wander, linking a half-forgotten conversation with an unsolved problem. What looks like emptiness may in fact be a kind of maintenance: quiet, unglamorous and easily overlooked until it stops being done.
None of this is an argument for throwing away our phones. It is, rather, a plea for leaving a few gaps. A walk without headphones, a queue without a screen: such things cost nothing and feel, at first, faintly uncomfortable. That discomfort may be precisely the point.`, `
What is the writer's main claim?|Some empty time is valuable.|Phones should be banned.|Buses should be faster.|a plea for leaving a few gaps。
Why is boredom compared to "maintenance"?|It is useful but only noticed when missing.|It is expensive.|It requires tools.|easily overlooked until it stops being done。
"On the face of it" signals that the writer will…|question the first impression|agree completely|change the topic|「表面上看來」，後面通常會反駁。`, `
idle|閒置的
unglamorous|不起眼的
plea|懇求；呼籲
precisely|正是`);
R(5, 'r10', 'The Map Is Not the City', '地圖不是城市', `
Every organization runs on simplifications. A dashboard reduces thousands of conversations to a satisfaction score; a budget reduces a year of effort to a single line. Without such reductions, no one could make a decision. The danger lies not in using them but in forgetting that they are there.
Consider a call center that rewards short calls. The average falls, the chart improves, and managers congratulate themselves. What the chart does not show is that customers are now calling twice. Only when complaints reach the board does anyone ask what the number was supposed to represent in the first place.
The remedy is not to abandon measurement, which would merely replace one blindness with another. It is to treat every figure as the beginning of an inquiry. Behind each number stands a choice about what to count, and therefore also a choice about what to ignore.`, `
What went wrong at the call center?|Short calls hid unsolved problems.|Staff worked too slowly.|The chart was never updated.|customers are now calling twice。
What does the writer recommend?|Questioning what numbers leave out|Abandoning measurement|Rewarding longer calls|treat every figure as the beginning of an inquiry。
What does the title mean?|A model is not the reality.|Cities need better maps.|Managers should travel more.|簡化的模型不等於真實。`, `
simplification|簡化
remedy|補救辦法
abandon|放棄
inquiry|探究`);

/* 看：生活中的真實英文。k 決定外觀 */
const SEES = [
  { id: 's1', k: 'sign', lv: 1, t: '警告標誌', lines: ['CAUTION', 'WET FLOOR'], z: ['小心', '地面濕滑'], ask: 'What should you do?|Walk carefully|Wash the floor|Run|caution 是「小心」，wet floor 是「地板濕滑」。'.split('|') },
  { id: 's2', k: 'pass', lv: 1, t: '登機證', lines: ['BOARDING PASS', 'LIN / WEI-TING', 'TPE  →  NRT', 'Gate B7   Seat 23A', 'Boarding 08:40', 'Gate closes 15 minutes before departure'], z: ['登機證', '姓名', '桃園 → 成田', '登機門 B7，座位 23A', '登機時間 08:40', '登機門於起飛前 15 分鐘關閉'], ask: 'What happens at 08:40?|Passengers start getting on the plane|The plane takes off|The gate closes|Boarding 是「開始登機」，不是起飛（departure）。'.split('|') },
  { id: 's3', k: 'paper', lv: 1, t: '咖啡店菜單', lines: ['Latte  hot / iced', 'Oat milk  + $1', 'Refills are free', 'Today only: buy one, get one half price', 'Cash only'], z: ['拿鐵，熱／冰', '燕麥奶加 1 元', '免費續杯', '今日限定：買一杯，第二杯半價', '只收現金'], ask: 'Can you pay by card here?|No|Yes|Only for refills|Cash only 表示只收現金。'.split('|') },
  { id: 's4', k: 'sign', lv: 2, t: '停車標誌', lines: ['NO PARKING', '8 AM – 6 PM', 'MON – FRI', 'VIOLATORS WILL BE TOWED'], z: ['禁止停車', '早上 8 點到晚上 6 點', '週一至週五', '違者拖吊'], ask: 'Can you park here on Sunday?|Yes|No|Only after 6 PM|禁停只限週一至週五。'.split('|') },
  { id: 's5', k: 'paper', lv: 2, t: '洗衣標籤', lines: ['100% WOOL', 'Hand wash cold', 'Do not tumble dry', 'Lay flat to dry', 'Do not bleach'], z: ['100% 羊毛', '冷水手洗', '不可烘乾', '平放晾乾', '不可漂白'], ask: 'How should you dry it?|Lay it flat|Use a dryer|Hang it in the sun|Lay flat to dry，不能用烘衣機（tumble dry）。'.split('|') },
  { id: 's6', k: 'screen', lv: 2, t: '手機系統訊息', lines: ['Storage almost full', 'You can free up space by deleting items you no longer need.', 'Manage storage     Not now'], z: ['儲存空間即將用完', '刪除不再需要的項目即可釋出空間', '管理儲存空間　稍後再說'], ask: '「free up space」是什麼意思？|騰出空間|免費空間|購買空間|這裡的 free 是動詞「釋放」。'.split('|') },
  { id: 's7', k: 'paper', lv: 3, t: '租屋條款', lines: ['Rent is due on the 1st of each month.', 'Utilities are not included.', 'Tenants must give 30 days\' notice before moving out.', 'The deposit is refundable, minus any repair costs.'], z: ['每月 1 日繳房租', '不含水電瓦斯', '搬離前 30 天須告知', '押金可退，扣除修繕費用'], ask: 'What do tenants pay besides rent?|Water and electricity|Nothing|A moving fee|utilities 指水、電、瓦斯等費用。'.split('|') },
  { id: 's8', k: 'screen', lv: 3, t: '可疑簡訊', lines: ['Your parcel could not be delivered.', 'Confirm your card details within 24 hours to avoid return:', 'post-parcel-check.example'], z: ['您的包裹無法投遞', '請於 24 小時內確認卡片資料以免退回', '（可疑網址）'], ask: 'What is the safest thing to do?|Don\'t tap it; check the official site yourself|Enter your card details quickly|Reply with your address|催促加上索取卡片資料，是典型詐騙（phishing）。'.split('|') },
  { id: 's9', k: 'paper', lv: 4, t: '訂閱條款', lines: ['Your free trial ends on June 30.', 'Unless cancelled at least 24 hours beforehand, your plan will renew automatically.', 'Fees already charged are non-refundable.'], z: ['免費試用至 6 月 30 日', '除非至少提前 24 小時取消，否則將自動續訂', '已收取的費用恕不退還'], ask: 'What happens if you do nothing?|You will be charged.|The trial simply ends.|You get a refund.|renew automatically，會自動續訂並收費。'.split('|') }
];

/* 發音對比 */
const PAIRS = erow(`
ship|sheep|船|綿羊|i 短而放鬆；ee 拉長，嘴角往兩側
bad|bed|壞的|床|a 下巴掉得更低；e 嘴巴半開
think|sink|想|水槽|th 舌尖放在齒間；s 舌尖在齒後
very|berry|非常|莓果|v 上齒碰下唇；b 雙唇緊閉
right|light|右邊|燈|r 舌頭不碰任何地方；l 舌尖頂上齒後方
full|fool|滿的|傻瓜|u 短而放鬆；oo 嘴唇更圓、更長
walk|work|走路|工作|al 嘴巴張圓；or 在這裡捲舌唸 er
rice|lice|米飯|頭蝨|r 與 l 唸錯，餐廳裡會很尷尬
want|won't|想要|將不會|want 嘴巴張開；won't 是長音 o
coat|caught|外套|抓住（過去式）|oa 嘴唇由大收圓；augh 嘴巴維持張開
back|bag|背後|包包|字尾 k 短促無聲；字尾 g 有聲，前面母音較長
price|prize|價格|獎品|字尾 s 無聲；字尾 z 有聲
`).map(([a, b, za, zb, tip]) => ({ a, b, za, zb, tip }));

/* 朗讀與跟讀句，依難度 */
const SPEAK = erow(`
1|Can I have a glass of water, please?|可以給我一杯水嗎？
1|What time does the shop open?|店幾點開？
1|I'd like to pay by card.|我想刷卡。
2|Could you speak a little more slowly?|可以說慢一點嗎？
2|I've been learning English for three months.|我學英文三個月了。
2|Let's meet at the station at half past six.|我們六點半在車站見。
3|I was wondering if you could help me with this form.|不知道您能否幫我填這張表格。
3|The restaurant we went to last night was fully booked.|我們昨晚去的餐廳客滿。
3|If the weather is good, we'll have dinner outside.|天氣好的話我們在戶外吃晚餐。
4|We should have checked the schedule before we left.|我們出發前應該先看時刻表。
4|Although the results are promising, we need more data.|雖然結果看好，我們仍需要更多數據。
4|Let me walk you through the main points of the proposal.|讓我帶您看一遍提案重點。
5|What concerns me most is the lack of a clear timeline.|我最擔心的是缺乏明確時程。
5|Not only did costs fall, but customer satisfaction also improved.|不只成本下降，顧客滿意度也提升了。
5|I see where you're coming from, but I'm not entirely convinced.|我懂你的意思，但我還沒完全被說服。
`).map(([lv, e, z]) => ({ lv: +lv, e, z }));

/* 日常寫作題目 */
const WRITES = erow(`
1|便利貼|你要晚點回家。寫三句話留給家人：你在哪裡、幾點回來、冰箱裡有什麼。
1|明信片|你在旅行。告訴朋友你在哪裡、天氣如何、你喜歡什麼。
2|餐廳評論|寫一則 60 字評論：食物、服務、價格，會不會再去。
2|道歉訊息|你忘了和朋友的約。道歉、解釋原因、提出新的時間。
3|投訴信|你網購的商品壞了。說明問題、你做過什麼、希望對方怎麼處理。
3|意見短文|手機對小孩是好還是壞？寫出立場與兩個理由。
4|會議摘要|把最近一次會議整理成英文摘要：決議、負責人、期限。
4|說服信|寫信給主管，說服他讓團隊試辦遠端工作一個月。
5|評論文章|「效率被高估了。」同意或反對？寫 150 到 200 字，包含一個反方觀點。
5|執行摘要|為你熟悉的專案寫一頁執行摘要：背景、發現、建議、風險。
`).map(([lv, t, p], i) => ({ lv: +lv, t, p, id: 'w' + i }));

/* 歌唱：皆為公有領域歌曲。s 音節（- 接續同一字、_ 延長前一音節）；n 音符:拍數 */
const SONGS = [
  { id: 'twinkle', lv: 0, t: 'Twinkle, Twinkle, Little Star', zt: '小星星', src: '歌詞 Jane Taylor，1806；法國傳統旋律', bpm: 100, tip: 'little 的 tt 在美式口語裡唸得像輕彈的 d。star 與 are 押韻，字尾都要捲舌。', lines: [
    ['Twin- kle, twin- kle, lit- tle star,', 'C4 C4 G4 G4 A4 A4 G4:2', '一閃一閃小星星'],
    ['How I won- der what you are!', 'F4 F4 E4 E4 D4 D4 C4:2', '我好想知道你是什麼'],
    ['Up a- bove the world so high,', 'G4 G4 F4 F4 E4 E4 D4:2', '高高掛在世界之上'],
    ['Like a dia- mond in the sky.', 'G4 G4 F4 F4 E4 E4 D4:2', '像天空中的鑽石'],
    ['Twin- kle, twin- kle, lit- tle star,', 'C4 C4 G4 G4 A4 A4 G4:2', '一閃一閃小星星'],
    ['How I won- der what you are!', 'F4 F4 E4 E4 D4 D4 C4:2', '我好想知道你是什麼']] },
  { id: 'mary', lv: 1, t: 'Mary Had a Little Lamb', zt: '瑪莉有隻小綿羊', src: '歌詞 Sarah Josepha Hale，1830', bpm: 116, tip: 'had 是 have 的過去式。lamb 字尾的 b 不發音。', lines: [
    ['Ma- ry had a lit- tle lamb,', 'E4 D4 C4 D4 E4 E4 E4:2', '瑪莉有隻小綿羊'],
    ['Lit- tle lamb, lit- tle lamb,', 'D4 D4 D4:2 E4 G4 G4:2', '小綿羊，小綿羊'],
    ['Ma- ry had a lit- tle lamb, its', 'E4 D4 C4 D4 E4 E4 E4 E4', '瑪莉有隻小綿羊，牠的'],
    ['Fleece was white as snow.', 'D4 D4 E4 D4 C4:4', '羊毛像雪一樣白']] },
  { id: 'row', lv: 1, t: 'Row, Row, Row Your Boat', zt: '划船歌', src: '美國傳統歌曲，1852', bpm: 200, tip: 'row 的 r 要把舌頭縮起來。merrily 連唱四次，是練 r 音最好的繞口令。', lines: [
    ['Row, row, row your boat,', 'C4:3 C4:3 C4:2 D4 E4:3', '划呀划，划你的船'],
    ['Gent- ly down the stream.', 'E4:2 D4 E4:2 F4 G4:6', '輕輕順流而下'],
    ['Mer- ri- ly, mer- ri- ly, mer- ri- ly, mer- ri- ly,', 'C5 C5 C5 G4 G4 G4 E4 E4 E4 C4 C4 C4', '快樂地，快樂地'],
    ['Life is but a dream.', 'G4:2 F4 E4:2 D4 C4:6', '人生不過是一場夢']] },
  { id: 'bonnie', lv: 2, t: 'My Bonnie Lies Over the Ocean', zt: '我的邦妮', src: '蘇格蘭傳統民謠，1881 年已出版', bpm: 132, tip: 'lies over 要連音，唸成 lie-zover。這裡的 lies 是「位在」，不是「說謊」。', lines: [
    ['My Bon- nie lies o- ver the o- cean,', 'G4 E5 D5 C5 D5 C5 A4 G4 E4:4', '我的邦妮在海的那一邊'],
    ['My Bon- nie lies o- ver the sea,', 'G4 E5 D5 C5 C5 B4 C5 D5:5', '我的邦妮在大海彼岸'],
    ['My Bon- nie lies o- ver the o- cean,', 'G4 E5 D5 C5 D5 C5 A4 G4 E4:4', '我的邦妮在海的那一邊'],
    ['O bring back my Bon- nie to me.', 'G4 A4 D5 C5 B4 A4 B4 C5:5', '喔，把我的邦妮帶回來']] },
  { id: 'jingle', lv: 2, t: 'Jingle Bells', zt: '聖誕鈴聲', src: 'James Lord Pierpont，1857', bpm: 184, tip: 'what fun it is to ride 是感嘆句語序：what＋名詞＋主詞＋動詞。', lines: [
    ['Jin- gle bells, jin- gle bells,', 'E4 E4 E4:2 E4 E4 E4:2', '叮叮噹，叮叮噹'],
    ['Jin- gle all the way!', 'E4 G4 C4:1.5 D4:0.5 E4:4', '一路響叮噹'],
    ['Oh, what fun it is to ride', 'F4 F4 F4:1.5 F4:0.5 F4 E4 E4', '乘車多麼有趣'],
    ['In a one-- horse o- pen sleigh, hey!', 'E4:0.5 E4:0.5 E4 D4 D4 E4 D4:2 G4:2', '坐著單馬敞篷雪橇'],
    ['Jin- gle bells, jin- gle bells,', 'E4 E4 E4:2 E4 E4 E4:2', '叮叮噹，叮叮噹'],
    ['Jin- gle all the way!', 'E4 G4 C4:1.5 D4:0.5 E4:4', '一路響叮噹'],
    ['Oh, what fun it is to ride', 'F4 F4 F4:1.5 F4:0.5 F4 E4 E4', '乘車多麼有趣'],
    ['In a one-- horse o- pen sleigh!', 'E4:0.5 E4:0.5 G4 G4 F4 D4 C4:4', '坐著單馬敞篷雪橇']] },
  { id: 'grace', lv: 4, t: 'Amazing Grace', zt: '奇異恩典', src: '歌詞 John Newton，1779', bpm: 84, tip: '慢歌適合練長母音：grace、saved、sweet 要唱滿。once was 和 now am 是漂亮的過去與現在對照。', lines: [
    ['A- maz- ing _ grace, how sweet the sound', 'D4 G4:2 B4:0.5 G4:0.5 B4:2 A4 G4:2 E4 D4:2', '奇異恩典，多麼甘美的聲音'],
    ['That saved a _ wretch like me!', 'D4 G4:2 B4:0.5 G4:0.5 B4:2 A4 D5:5', '拯救了像我這樣的可憐人'],
    ['I once was _ lost, but now am found,', 'B4 D5:2 B4:0.5 G4:0.5 B4:2 A4 G4:2 E4 D4:2', '我曾迷失，如今尋回'],
    ['Was blind, but _ now I see.', 'D4 G4:2 B4:0.5 G4:0.5 B4:2 A4 G4:5', '曾經盲目，如今看見']] },
  { id: 'auld', lv: 5, t: 'Auld Lang Syne', zt: '友誼萬歲（驪歌）', src: '歌詞 Robert Burns，1788', bpm: 96, tip: 'auld lang syne 是蘇格蘭語，意思是「往日時光」，syne 唸 sine。Should…be forgot 是一種古老的倒裝問句。', lines: [
    ['Should auld ac- quaint- ance be for- got,', 'C4 F4:1.5 F4:0.5 F4 A4 G4:1.5 F4:0.5 G4', '故友豈應遺忘'],
    ['And nev- er brought to mind?', 'A4 F4:1.5 F4:0.5 A4 C5 D5:3', '永不再想起？'],
    ['Should auld ac- quaint- ance be for- got,', 'D5 C5:1.5 A4:0.5 A4 F4 G4:1.5 F4:0.5 G4', '故友豈應遺忘'],
    ['And days of auld lang syne?', 'A4 F4:1.5 D4:0.5 D4 C4 F4:3', '還有那往日時光？'],
    ['For auld _ lang _ syne, my dear,', 'D5 C5:1.5 A4:0.5 A4 F4 G4:1.5 F4:0.5 G4', '為了往日時光，親愛的'],
    ['For auld _ lang _ syne,', 'D5 C5:1.5 A4:0.5 A4 C5 D5:3', '為了往日時光'],
    ['We\'ll take a cup of kind- ness yet,', 'D5 C5:1.5 A4:0.5 A4 F4 G4:1.5 F4:0.5 G4', '讓我們再乾一杯溫情'],
    ['For auld _ lang _ syne.', 'A4 F4:1.5 D4:0.5 D4 C4 F4:3', '為了往日時光']] }
];

/* 程度測驗：每級 3 題 */
const PLACE = erow(`
1|She ___ a teacher.|is|are|am
1|He ___ coffee every morning.|drinks|drink|drinking
1|My birthday is ___ May.|in|on|at
2|I ___ my keys yesterday.|lost|have lost|lose
2|This bag is ___ than that one.|lighter|more light|lightest
2|I've lived here ___ 2018.|since|for|from
3|If it ___ tomorrow, we'll stay home.|rains|will rain|rained
3|The bridge ___ in 1998.|was built|built|has built
3|I look forward to ___ you.|meeting|meet|met
4|If I had known, I ___ you.|would have called|would call|had called
4|She must ___ the train. She's never late.|have missed|missed|miss
4|___ the heavy rain, the match continued.|Despite|Although|However
5|Not only ___ the exam, but he also won a prize.|did he pass|he passed|he did pass
5|I recommend that she ___ a specialist.|see|sees|saw
5|___ surprised me most was the silence.|What|That|It
`).map(([lv, q, a, b, c]) => ({ lv: +lv, q, a, opts: [a, b, c] }));

/* 十二時態總覽 */
const TENSES = erow(`
現在簡單|I work.|習慣、事實|She works in Tainan.
現在進行|I am working.|此刻、近期|She is working from home today.
現在完成|I have worked.|經驗、結果影響現在|She has worked in three countries.
現在完成進行|I have been working.|持續到現在的過程|She has been working since six.
過去簡單|I worked.|過去某時做完|She worked late last night.
過去進行|I was working.|過去的背景動作|She was working when I called.
過去完成|I had worked.|過去的過去|She had worked there before we met.
過去完成進行|I had been working.|過去某刻之前的持續|She had been working for hours when it broke.
未來簡單|I will work.|決定、承諾、預測|She will work on Sunday.
未來進行|I will be working.|未來某刻正在進行|She will be working at noon tomorrow.
未來完成|I will have worked.|到某時點前完成|She will have finished by Friday.
未來完成進行|I will have been working.|到某時點持續多久|By June she will have been working here for ten years.`);

/* 不規則動詞 */
const IRREG = erow(`
be|was / were|been|是
become|became|become|變成
begin|began|begun|開始
break|broke|broken|打破
bring|brought|brought|帶來
build|built|built|建造
buy|bought|bought|買
catch|caught|caught|抓住
choose|chose|chosen|選擇
come|came|come|來
cost|cost|cost|花費
cut|cut|cut|切
do|did|done|做
drink|drank|drunk|喝
drive|drove|driven|駕駛
eat|ate|eaten|吃
fall|fell|fallen|掉落
feel|felt|felt|感覺
find|found|found|找到
fly|flew|flown|飛
forget|forgot|forgotten|忘記
get|got|got / gotten|得到
give|gave|given|給
go|went|gone|去
grow|grew|grown|成長
have|had|had|有
hear|heard|heard|聽見
hold|held|held|握住
keep|kept|kept|保持
know|knew|known|知道
leave|left|left|離開
lose|lost|lost|失去
make|made|made|製作
meet|met|met|遇見
pay|paid|paid|付款
put|put|put|放
read|read|read|讀（過去式唸 red）
run|ran|run|跑
say|said|said|說
see|saw|seen|看見
sell|sold|sold|賣
send|sent|sent|寄送
sit|sat|sat|坐
sleep|slept|slept|睡
speak|spoke|spoken|說話
spend|spent|spent|花費
take|took|taken|拿取
teach|taught|taught|教
tell|told|told|告訴
think|thought|thought|想
understand|understood|understood|理解
wear|wore|worn|穿戴
win|won|won|贏
write|wrote|written|寫`);
if (typeof module !== 'undefined') module.exports = { READS, SEES, PAIRS, SPEAK, WRITES, SONGS, PLACE, TENSES, IRREG };
