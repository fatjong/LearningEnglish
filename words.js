// 常用單字庫，依常用程度排序。每行：英文|詞性|中文|例句|例句中文
// 中文釋義為本 APP 編寫；例句選自 Tatoeba（tatoeba.org，CC BY 2.0 FR），中譯經繁體與台灣用語轉換。
// 選字參考 ECDICT（MIT）與 wordfreq。
const WORDS = `
the|art.|這、那（特定的）|You must return the book to him.|這本書你該還給他。
to|prep.|到、向|We look forward to seeing you again.|我們期望能再見到你。
and|conj.|和、而且|We saw this movie and we loved it.|我們看了這部電影，而且還很喜歡。
of|prep.|…的|You may make use of his library.|你可以利用他的圖書館。
a|art.|一（個）|You should pay the doctor a visit.|您應該去看看醫生。
in|prep.|在…裡面|You should have stayed in the car.|你該留在車裡。
I|pron.|我|You remember it better than I do.|你比我記得好。
for|prep.|為了、給|She gave up everything for her children.|為了孩子們她放棄了一切。
that|pron.|那個|We got a good price for that.|我們得到了一個很好的價格買那個東西。
you|pron.|你、你們|You should have completed it long ago.|你們很久前就應該完成了。
it|pron.|它|Write it down before you forget it.|在你忘記之前把它寫下來。
on|prep.|在…上面|Whose key is that on the table?|桌上的鑰匙是誰的呀？
with|prep.|和…一起、用|What did you do with your camera?|你用你的照相機做了什麼？
this|pron.|這個|You will have heard this story before.|你以前應該聽過這個故事。
be|v.|是|Tomorrow's going to be a big day.|明天是個大日子。
as|conj.|當…時、因為|As it is, I can not pay you.|正因為如此，我不能付錢給你。
have|v.|有|You have every reason to say so.|你有很好的理由這樣說。
at|prep.|在（某點）|You should drive at a safe speed.|你應該以安全速度駕駛。
he|pron.|他|You and he are both very kind.|你和他都很友好。
not|adv.|不|You must not be late for school.|你上學不可以遲到。
by|prep.|被、藉由、在…旁|I cheered myself up by listening to music.|我藉由聽音樂來鼓舞我自己。
but|conj.|但是|We are poor, but we are happy.|我們窮，但是很快樂。
from|prep.|從、來自|Do you know where they come from?|你知道他們來自哪裡嗎？
my|pron.|我的|You are one of my best friends.|你是我最好的朋友之一。
or|conj.|或者|You or I will be chosen.|你或者我會被選中。
we|pron.|我們|Where can we make a phone call?|我們能在哪裡打電話？
your|pron.|你的、你們的|Is that your boss by the window?|站在窗口的是你們的老闆嗎？
all|pron.|全部|Not all of us can speak English.|我們並不是全部都會講英語。
so|adv.|這麼、所以|Why did you get up so early?|你為什麼這麼早起？
his|pron.|他的|You must pay attention to his advice.|你一定要注意他的建議。
they|pron.|他們|Why would they need to do that?|為什麼他們會需要那麼做呢？
me|pron.|我（受格）|You say this to me a lot.|你經常對我說這個。
if|conj.|如果、是否|You can go if you want to.|如果你要你可以去。
one|num.|一|They have two sons and one daughter.|他們有兩個兒子和一個女兒。
can|aux.|能、會、可以|You can use this computer any time.|你可以隨時使用這台電腦。
will|aux.|將、會|You will understand it as time passes.|總有一天你會明白的。
just|adv.|只是、剛剛|This is just between you and me.|這只是我們之間的秘密。
like|v.|喜歡|You will soon get to like him.|你很快就會開始喜歡他的。
about|prep.|關於|This is a book about public policy.|這是一本關於公共政策的書。
up|adv.|向上|You must get up a little earlier.|你該早一點起床。
out|adv.|向外、出去|She went out to buy some food.|她出去買些食物了。
what|pron.|什麼|You know what I want to hear.|你知道我想聽什麼。
when|adv.|什麼時候、當…時|When would you like to see him?|你想要什麼時候見他？
more|pron.|更多|I have nothing more to do today.|我今天沒有更多的事要做的了。
do|v.|做|You need not do it at once.|你沒必要馬上去做。
no|adv.|不、沒有|We have no choice but to go.|我們除了走之外沒有其它選擇。
who|pron.|誰|Who's the man who spoke to you?|跟你說話的男人是誰？
their|pron.|他們的|They make good use of their rooms.|他們好好地利用他們的房間。
there|adv.|那裡|You had better not go there again.|你最好不要再去那裡。
her|pron.|她、她的|You had better not see her now.|你最好不要再見她了。
which|pron.|哪一個|Which is the heavier of the two?|兩者之中哪一個比較重？
time|n.|時間、次數|Where will you be this time tomorrow?|你明天這個時間會在什麼地方？
get|v.|得到、變得|What did you get for Christmas?|你耶誕節得到了什麼？
would|aux.|會、願意|Would you like to dance with me?|你願意和我跳舞嗎？
she|pron.|她|Why did she go to the station?|為什麼她去了車站？
new|adj.|新的|She is interested in learning new ideas.|她有興趣學習新的想法。
people|n.|人們|Why do people not always tell the truth?|為什麼人們不總是講真話？
how|adv.|如何、多麼|He knows how to make a radio.|他知道如何做收音機。
some|pron.|一些|Would you like some of those pictures?|你想要那些照片中的一些嗎？
also|adv.|也|I also drink two cups of tea.|我也喝兩杯茶。
them|pron.|他們（受格）|When do you want to meet them?|你想什麼時候見他們？
now|adv.|現在|You need to go home right now.|你需要現在就回家。
other|adj.|其他的|Do you have any other questions?|你有任何其他的問題嗎？
its|pron.|它的|Heating water does not change its chemical composition.|把水加熱不改變它的化學成分。
our|pron.|我們的|We will visit our teacher next week.|下週我們要去看望我們的老師。
than|conj.|比|We can do more than they can.|我們能比他們做得多。
good|adj.|好的|This film is very good to watch.|這部電影很好看。
only|adv.|只、僅|You have only to practice every day.|你只要每天練習就可以了。
after|prep.|在…之後|Would you please look after the children?|你可以照顧一下孩子們嗎？
first|adj.|第一的|What time does the first train leave?|第一班火車什麼時候出發？
him|pron.|他（受格）|Your words made him feel much better.|你對他說的話讓他感覺好多了。
into|prep.|進入|You are always to knock before you come into my room.|你進入我的房間之前都要敲門。
know|v.|知道、認識|You can never know what will happen.|你永遠不知道會發生什麼。
see|v.|看見、明白|Who did you see at the station?|你在車站看見了誰？
two|num.|二|No man can serve two masters.|沒有人可以共侍二主。
make|v.|製作、使得|Can you make yourself understood in English?|別人聽得懂你說的英語嗎？
over|prep.|在…上方、超過|I have been walking for over four hours.|我已經走了超過四個小時。
think|v.|想、認為|What do you think she can do?|您認為她會做什麼？
any|pron.|任何|You may choose any book you like.|你可以選擇任何你喜歡的書。
then|adv.|然後、那時|He told me that he was busy then.|他告訴我他那時很忙。
could|aux.|能夠、可以|Is there someone who could help me?|有誰可以幫我嗎？
back|adv.|回來、在後面|She will be back within a week.|她一週之內會回來。
these|pron.|這些|These are boys and those are girls.|這些是男孩和那些是女孩。
us|pron.|我們（受格）|Would you like to eat with us?|你想和我們一起吃嗎？
want|v.|想要|What kind of book do you want?|你想要什麼類型的書？
because|conj.|因為|That is because I got up late.|那是因為我很晚起床。
go|v.|去|You have to go to the meeting.|你必須去會議。
well|adv.|很好地|You did well to keep the secret.|你很好地守住了秘密。
way|n.|方法、路|There's no other way than this now.|現在只剩下這個方法了。
most|pron.|最多、大多數|I guess most of them went home.|我猜他們大多數回家了。
much|adv.|許多、非常|The child missed his mother very much.|這孩子非常想念他的母親。
very|adv.|非常|This is the very book you wanted.|這是你非常想要的書。
where|adv.|哪裡|Where would you like to go next?|你下一步想去哪裡？
even|adv.|甚至、連|Some national parks offer showers and even baby-sitting services.|有些國家公園設有淋浴間，甚至還會提供託兒服務。
should|aux.|應該|You should talk to the teacher yourself.|你應該自己跟老師說。
may|aux.|可能、可以|You may have read this book already.|你可能已經看過這本書。
here|adv.|這裡|You can stay here if you like.|你要是願意就留在這裡。
need|v.|需要|Yes, you need to practice every day.|是的，你需要每天練習。
really|adv.|真的、非常|They are having a really good time.|他們正玩得非常開心。。
right|adj.|對的、右邊的|Turn the key to the right.|往右邊轉動鑰匙。
work|v.|工作、運作|What time do you go to work?|什麼時間你去工作？
year|n.|年|With you it's summer all year round.|和你在一起，全年都是夏天。
day|n.|天、日子|I think it was a good day.|我認為那是個好日子。
too|adv.|太、也|This table takes up too much space.|這張桌子太佔空間了。
before|prep.|在…之前|You should put safety before everything else.|你應該把安全放在其他一切之上。
off|adv.|離開、關掉|There's no way off the island.|沒有辦法離開這個島。
why|adv.|為什麼|Why would you appear in my unit?|你為什麼會出現在我工作單位？
still|adv.|仍然、還|It is still fresh in my memory.|我仍然記憶猶新。
take|v.|拿、帶、花費|English will take you a long time to master.|要精通英語將會花費你很長的時間。
many|adj.|許多|Many friends came to see me off.|許多朋友來為我送行。
never|adv.|從不|I never say what is not true.|我從不說謊。
those|pron.|那些|What did you do with those books?|你用那些書做什麼？
life|n.|生活、生命|They believe in a life after death.|他們相信死後的生命。
say|v.|說|You can say whatever you want to.|你可以說你想說的話。
world|n.|世界|Within hours, the world knew the news.|消息在數小時內就傳遍了全世界。
down|adv.|向下|Would you mind turning down the radio?|可以把收音機的音量調低一點嗎？
great|adj.|很棒的、偉大的|In short, it was a great party.|總之它是個很棒的派對。
through|prep.|穿過、透過|There is a path through the wood.|有一個穿過樹林的小路。
while|conj.|當…時、然而|We go fishing once in a while.|我們偶爾去釣魚。
such|adj.|這樣的|Why did you say such a thing?|你為什麼說了這樣的事？
love|v.|愛|Love is seeing her in your dreams.|愛便是在你的夢中夢見她。
man|n.|男人|Well do I remember the man's name.|這個男人的名字我記得很清楚。
home|n.|家|You have to leave home at six.|你必須在六點鐘時從家中出發。
long|adj.|長的、久的|We will know the truth before long.|我們不久將知道真相。
look|v.|看、看起來|You look just like your older brother.|你看起來很像你的哥哥。
something|pron.|某事、某物|You and I have something in common.|你和我有一些共同點。
use|v.|使用|What did you use your camera for?|你用相機做了什麼？
same|adj.|相同的|You and I have the same idea.|你和我有相同的想法。
used|adj.|二手的、用過的|He should have bought a used car.|他應該買一輛二手車的。
both|pron.|兩者都|We are both in the same class.|我們兩個同班。
every|adj.|每一個|Humans live in every corner of the world.|人類居住在世界的每一個角落。
come|v.|來|You may as well come with me.|你不如跟我一起來。
part|n.|部分|They were for the most part young people.|大部分是年輕人。
state|n.|狀態、州|There are fifty states in the United States.|美國有50個州。
three|num.|三|We want to stay for three nights.|我們要住三晚。
around|prep.|在…周圍、大約|That hat cost around fifty dollars.|那頂帽子花費了大約五十美元。
between|prep.|在…之間|We have a door between our offices.|我們的辦公室之間有扇門。
always|adv.|總是|The girl was always following her mother.|女孩總是跟隨在母親背後。
find|v.|找到、發現|What will I find in the box?|看看我會在盒子裡找到什麼？
help|v.|幫助|We should always try to help others.|我們應該盡力幫助他人。
high|adj.|高的|My brother is a high school student.|我哥哥是個高中生。
little|adj.|小的、少的|What are you looking at, little one?|你這個小東西在看什麼？
old|adj.|老的、舊的|The old man passed away this morning.|老男人今天早上去世了。
since|prep.|自從|My father has been in good shape since his operation.|自從手術後，我父親一直處於良好的狀態。
another|adj.|另一個|We are waiting for him to make another decision.|我們在等他做另一個決定。
own|adj.|自己的|I want to have my own room.|我想要有我自己的房間。
under|prep.|在…下面|He got out from under the car.|他從車子底下出來了。
during|prep.|在…期間|Do not talk to others during class!|在上課時不要與他人講話。
game|n.|遊戲、比賽|The game will probably be called off.|這場比賽將可能被取消。
thing|n.|事物、東西|Money is the last thing he wants.|錢是他想要的最後的東西。
give|v.|給|Please give me something hot to drink.|請給我一些熱的東西喝。
house|n.|房子|This is the house where he lives.|這是他住的房子。
place|n.|地方|What place were you just talking about?|你剛說的是什麼地方？
school|n.|學校|You did not come to school yesterday.|你昨天沒來學校。
again|adv.|再一次|I would like to talk with you again.|我希望能再一次和你交談。
next|adj.|下一個|We need to take the next right.|我們得在下一個路口右拐。
each|adj.|每個|I asked each boy three questions.|我問了每個男孩三個問題。
without|prep.|沒有|I can do it without your help.|沒有你的幫忙我也能做。
against|prep.|反對、靠著|Are you for or against the plan?|你贊成還是反對這個計劃？
end|n.|結束、末端|Please wait until the end of this month.|本月結束之前請等待。
must|aux.|必須、一定|You must study five pages per day.|你每天必須學習五頁。
show|v.|展示、顯示|Can you show me on the map?|可以在地圖上展示給我看嗎？
big|adj.|大的|Yesterday's board meeting was a big success.|昨天的董事會會議是一個大成功。
feel|v.|感覺|I feel bad about lying to him.|對他撒謊我感覺很糟。
sure|adj.|確定的|Are you sure that's what you want?|你確定那是你想要的嗎？
team|n.|團隊|We have a great team.|我們有個好極了的團隊。
ever|adv.|曾經|Do you ever study in the library?|你曾經在圖書館讀書嗎？
family|n.|家庭、家人|The family is watching a movie together.|這一家人一起看電影。
keep|v.|保持、保留|You must always keep your hands clean.|你應該一直讓手保持乾淨。
might|aux.|可能、也許|I had a feeling this might happen.|我早就有感覺到這可能會發生。
please|adv.|請|Would you please wait for a minute?|請你等一下好嗎？
put|v.|放|Tell me where to put these books.|告訴我這些書要放在哪裡。
money|n.|錢|What do you need this money for?|你需要這些錢做什麼？
free|adj.|免費的、自由的、有空的|I will be free in ten minutes.|我十分鐘後有空。
second|adj.|第二的|Our friend finished the race in second place.|我們的朋友完成了比賽，得了第二名。
someone|pron.|某人|I know what it's like to lose someone.|我知道這看起來像是失去了某人。
away|adv.|離開、遠離|He went away without saying a word.|他沒說一句話就離開了。
number|n.|數字、號碼|I have written down his phone number.|我記下了他的電話號碼。
city|n.|城市|The population of the city is about 100,000.|這座城市的人口約有100000。
lot|n.|許多|He's changed a lot in his looks.|他的容貌改變了許多。
name|n.|名字|What is the name of this river?|這條河叫什麼名字？
night|n.|夜晚|He used to read at night.|他以前都在夜晚看書。
play|v.|玩、演奏、播放|I play in a band.|我在一個樂團裡演奏。
until|prep.|直到|Let's wait here until he comes back.|讓我們在這裡等他直到他回來。
company|n.|公司|She used to work for our company.|她以前在我們公司工作。
few|adj.|很少的|There are so few things like this.|這樣的東西很少。
let|v.|讓|Will you please let me go now?|可否請你現在讓我走？
real|adj.|真的|Please write about your real experience.|請你把你的真實體驗寫下來。
different|adj.|不同的|It's really different from what I expected.|這真的跟我所預期的不同。
set|v.|設定、放置|You've got to set the alarm clock before you go to bed.|在你上床睡覺之前，你必須把鬧鐘設定好。
however|adv.|然而|However, I have no money.|但是，我沒有錢。
government|n.|政府|The government clearly stated its intention to lower taxes.|政府明確宣佈了降稅的意圖。
group|n.|團體、組|Which group do you want to join?|你想加入哪一組？
public|adj.|公共的|He made fun of me in public.|他在公共場合取笑了我。
top|n.|頂端|A car passed by at top speed.|一輛車全速經過。
business|n.|生意、商業|We are doing business with many countries.|我們和很多國家有生意來往。
care|v.|在乎、照顧|Why should I care what you think?|為什麼我應該在乎你怎麼想？
start|v.|開始|When to start is the main problem.|什麼時候開始是主要問題。
week|n.|星期|Yesterday was what day of the week?|昨天星期幾？
already|adv.|已經|When you returned, I had already left.|你回來的時候，我已經走了。
anything|pron.|任何事物|No one had anything left to say.|沒有人有話可說。
nothing|pron.|沒有東西|Without water, nothing could live on this earth.|沒有水，沒有東西能生活在這個地球上。
person|n.|人|Who's the funniest person in your class?|你班上最幽默的人是誰？
today|adv.|今天|Why do you want to leave today?|你們為什麼想今天走？
change|v.|改變|What made him change his mind?|什麼讓他改變了心意？
enough|adj.|足夠的|There is enough light to read by.|有足夠的光線讀書。
everything|pron.|每件事|Don't believe everything you hear.|不要相信你聽到的每件事。
full|adj.|滿的|Life is full of ups and downs.|人生充滿了高低起伏。
live|v.|居住、活著|We eat so we can live.|我們吃是為了活著。
point|n.|重點、分數|You have a point there.|喔！你提到一個重點了。
read|v.|閱讀|The boy has learned to read.|男孩學會了閱讀。
yet|adv.|還（沒）|I have heard nothing from him yet.|我沒有他的任何消息。
bad|adj.|壞的|I guess it was our bad luck.|我猜這是我們的運氣壞。
four|num.|四|There are four seasons in this country.|這個國家有四個季節。
hard|adj.|困難的、硬的|Life is hard, but I am harder.|生活很困難，但我更堅強。
mean|v.|意思是|I have no idea what you mean.|我不明白你的意思是什麼。
once|adv.|一次、曾經|Would you mind saying that once more?|你可以再說一次嗎？
tell|v.|告訴|Would you please tell me the way?|請你告訴我路怎麼走好嗎？
music|n.|音樂|What kind of music do you like?|你喜歡什麼風格的音樂？
stop|v.|停止|I wish they would stop fighting.|我希望他們會停止戰鬥。
water|n.|水|There was no water in the well.|這口井裡沒有水。
believe|v.|相信|I know that it's hard to believe.|我知道，要相信這件事很難。
call|v.|打電話、稱呼|When do you want me to call?|你要我什麼時候打電話？
head|n.|頭|He hit his head against a rock.|他的頭撞倒了一塊岩石。
national|adj.|國家的、全國的|A flag is a national symbol.|旗是國家象徵。
small|adj.|小的|The girl is small for her age.|就她的年齡來說，這個女孩算是矮小的。
white|adj.|白色的|That white dress looks good on you.|你穿那件白色的衣服很好看。
being|n.|存在、生物|You say Nessie is an imaginary being, but I think she exists.|你說尼斯湖水怪是虛構的，但我覺得它真實存在。
far|adv.|遠|The station is not far from here.|火車站離這裡不遠。
job|n.|工作、職務|You can trust him with any job.|任何工作你都可以放心的交給他。
side|n.|邊、側|He went over to the other side.|他到另一邊去了。
though|conj.|雖然|Though it was very cold, I went out.|雖然天氣很冷，但我還是出去了。
try|v.|嘗試|Anyone can do it if they try.|如果進行嘗試，任何人都可以做。
yes|adv.|是、對|Yes, it happens from time to time.|是的，這經常發生。
line|n.|線、隊伍|Draw a line on your paper.|在你的紙上畫一條線。
order|v.|點餐、訂購、命令|He ordered me to go to bed early.|他命令我早點上床睡覺。
party|n.|派對、政黨|Will you go to the party tonight?|你今晚會去派對嗎？
run|v.|跑、經營|My father runs a restaurant.|我的父親經營一家餐館。
service|n.|服務|They give good service at that restaurant.|那家餐館提供良好的服務。
country|n.|國家、鄉下|What languages are spoken in your country?|在您的國家說什麼語言？
open|v.|打開|She told me to open the window.|她告訴我把窗戶打開。
season|n.|季節|Which season do you like the best?|您最喜歡哪個季節？
thank|v.|感謝|Thank you very much for your help.|非常感謝你幫忙。
everyone|pron.|每個人|Everyone in the town knows about it.|鎮上的每個人都知道它。
general|adj.|一般的|In general, consumers prefer quantity to quality.|一般來說，消費者喜歡數量勝於質量。
area|n.|地區、面積|Everyone around the area works hard.|這個地區的人工作很勤奮。
black|adj.|黑色的|She is always dressed in black.|她總是穿著黑色的衣服。
law|n.|法律|He got a master's degree in law.|他得到了法律碩士學位。
together|adv.|一起|I want us to do it together.|我想讓我們一起做。
war|n.|戰爭||
whole|adj.|整個的|The whole country was covered in snow.|整個國家被大雪覆蓋了。
car|n.|汽車|That dog was hit by a car.|那條狗被汽車撞到了。
face|n.|臉|The boy had a red face.|這個男孩有一張紅潤的臉。
five|num.|五|We have to leave in five minutes.|我們必須在五分鐘之內離開。
kind|n.|種類|He wants no kind of flowers.|他不想要任何種類的花。
maybe|adv.|也許|Maybe we should give them a hand.|也許我們應該幫他們一下。
president|n.|總統、總裁|Later he wrote to the president.|他後來寫信給總統。
story|n.|故事|This story was written by my friend.|這個故事是我朋友寫的。
course|n.|課程|This year we offer the same language course as last year.|今年我們提供與去年相同的語言課程。
health|n.|健康|Eating fish is good for your health.|吃魚有益於你的健康。
hope|v.|希望|We hope you will enjoy the show.|我們希望你喜歡這個表演。
important|adj.|重要的|The information is very important to us.|這些資訊對我們非常重要。
least|pron.|最少|Out of everyone there, I spoke the least.|所有人裡，我說話最少。
news|n.|新聞、消息|I heard the news on the radio.|我從收音機聽到了這個消息。
able|adj.|能夠的|Enjoy your life while you are able to.|能夠的時候就好好享受人生吧。
book|n.|書|What did you do with that book?|你用那本書做什麼？
early|adv.|早|Why did you come here so early?|你為什麼這麼早來這裡？
information|n.|資訊|We want to get more information.|我們想要更多資訊。
post|v.|張貼、發布|There is a post office close by.|附近有一間郵局。
video|n.|影片|I am really enjoying watching your video.|我真的很喜歡看你的影片。
young|adj.|年輕的|Tell me; who is this young man?|告訴我，這個年輕人是誰？
ago|adv.|…以前|She left the hospital an hour ago.|她一小時前離開了醫院。
social|adj.|社會的、社交的|They were busy working for social reforms.|他們忙於社會改革。
talk|v.|談話|I wish I could talk to you.|我希望能與你談話。
fact|n.|事實|The fact is, I think, very important.|我認為這個事實很重要。
half|n.|一半|The job is half done.|這項工作已經完成了一半。
hand|n.|手|The couple is walking hand in hand.|這對夫妻手牽手走路。
last|adj.|最後的、上一個|Yesterday was the last day of school.|昨天是最後一天上學。
level|n.|程度、層級||
mind|n.|心智、想法|That thought crossed my mind.|這應證了我的想法。
often|adv.|經常|I have often listened to the music.|我經常聽音樂。
single|adj.|單一的、單身的|Married people sometimes wish they were single.|已婚的人有時候希望他們是單身，。
become|v.|變成|Her daughter has become a beautiful woman.|她的女兒已經變成一個漂亮的女人。
body|n.|身體|Please take care of your body.|請多保重身體。
control|v.|控制|You should learn how to control yourself.|您應該學會控制自己。
death|n.|死亡|He is afraid of death.|他害怕死亡。
food|n.|食物|This food does not agree with me.|這食物不適合我。
office|n.|辦公室|That is the office where he works.|那是他工作的辦公室。
pay|v.|付錢|I will pay you the money tomorrow.|我明天會付錢給你。
problem|n.|問題|We want to clear up this problem.|我們像澄清這個問題。
south|n.|南方|My house looks to the south.|我的家坐北向南。
true|adj.|真實的|This is not true love.|這不是真實的愛情。
almost|adv.|幾乎|She was almost hit by a car.|她幾乎被車撞到。
history|n.|歷史|This is a turning point in history.|這是一個歷史的轉折點。
large|adj.|大的|This size is too large for me.|這個碼對我來說太大了。
research|n.|研究|He should spend more time on this piece of research.|他應該花更多時間在這個研究上。
room|n.|房間、空間|You are not to leave this room.|你不可以離開這個房間。
several|adj.|幾個的|I need help from several people.|我需要幾個人幫我。
university|n.|大學|I have two children away at university.|我有兩個出去上大學的孩子。
win|v.|贏|Which team do you think will win?|你覺得哪支球隊會贏？
wrong|adj.|錯的|You are doing it the wrong way.|你這樣做是錯的。
along|prep.|沿著|We took a walk along the river.|我們沿著河散步。
anyone|pron.|任何人|It's not something anyone can do.|這不是任何人都能做的事。
else|adv.|其他、另外|Is there anyone else who can answer?|有沒有其他人可以回答？
girl|n.|女孩|Who is the girl standing over there?|站在那兒的女孩是誰？
pretty|adj.|漂亮的|His daughter has become a pretty woman.|他的女兒已經成為了一個漂亮的女人。
remember|v.|記得|I remember that man's name very well.|他的名字我記得很清楚。
air|n.|空氣|I feel like getting some fresh air.|我想要呼吸一些新鮮空氣。
friend|n.|朋友|Would you like to be my friend?|你想做我的朋友嗎？
hit|v.|打、撞|The dog was hit by a car.|狗被車撞了。
nice|adj.|好的、親切的|That old guy is really nice.|那個老人非常親切。
probably|adv.|可能|He said that it would probably rain.|他說很可能會下雨。
understand|v.|了解|I did not understand him at all.|我完全聽不懂他說的話。
class|n.|班級、課|My brother and I are in the same class.|我的兄弟和我在一個班級。
close|v.|關閉|I want to close the door.|我想關閉門。
idea|n.|主意、想法|Are you for or against his idea?|您贊成還是反對他的想法？
international|adj.|國際的|English has become an international language.|英語成為了一門國際語言。
past|n.|過去|He seems to know all about her past.|他對她的過去似乎瞭如指掌。
possible|adj.|可能的|Do this work by tomorrow if possible.|如果可能的話，在明天前做好這個工作。
cause|v.|造成|The storm caused a lot of damage.|暴風雨造成了很大的損害。
happy|adj.|快樂的|She said that she had been happy.|她說她以前很快樂。
human|n.|人類|The library is the meeting place of all human dreams.|圖書館是人類的所有夢想交匯的地方。
move|v.|移動、搬家|Would you mind my moving your car?|你介意我移動你的車嗎？
question|n.|問題|What to do next is the question.|問題是下一步要做什麼。
wait|v.|等待|Wait for a moment outside the room.|在房間外面等待片刻。
woman|n.|女人|There is a man and a woman.|有一個男人和一個女人。
ask|v.|問、要求|She asked us to leave her alone.|她要求我們別吵她。
late|adj.|遲的、晚的|Why did you come home so late?|你為什麼這麼晚回家？
leave|v.|離開、留下|Why did you leave the class yesterday?|您昨天為什麼離開教室？
special|adj.|特別的|Are you doing anything special?|你在做什麼特別的事嗎？
watch|v.|觀看|They are watching what's happening closely.|他們在仔細觀看發生了什麼。
either|pron.|兩者之一|Either you or I am right.|不是你對的，就是我。
future|n.|未來|Without science, there is no future.|沒有科學就沒有未來。
light|n.|光、燈|You forgot to turn off the light.|你忘了關燈。
low|adj.|低的|She always speaks in a low voice.|她總是低聲地說話。
morning|n.|早上|Why did you come here this morning?|今天早上你為什麼來這裡？
police|n.|警察|There's a police officer at the door.|門口有位警察。
short|adj.|短的、矮的|In a word, life is short.|總而言之，生命是很短的。
stay|v.|停留、保持|I hope we stay in touch.|我希望我們能保持聯繫。
age|n.|年齡|His mother looks young for her age.|他媽媽看起來比實際年齡年輕。
buy|v.|買|What did she buy at the shop?|她在店裡買了什麼？
deal|v.|處理、交易|This is really difficult to deal with.|這件事真難處理。
rather|adv.|相當、寧可|I would rather not go there alone.|我寧可不要單獨去那裡。
reason|n.|理由|He has no reason to be late.|他遲到沒有理由。
red|adj.|紅色的|The red dress looked good on her.|她穿這套紅色的洋裝很好看。
report|n.|報告|Would you please look over my report?|你可以仔細檢查一下我的報告嗎？
soon|adv.|很快、不久|I think the train will come soon.|我想火車很快就會來了。
third|adj.|第三的|At best he may take third place.|他最多能拿到第三名。
turn|v.|轉、轉彎|Turn left at the first light.|在第一個紅綠燈左轉。
whether|conj.|是否|Let us know whether you can come.|讓我們知道你是否能來。
among|prep.|在…之中|She is very popular among the students.|她在學生中很受歡迎。
better|adj.|更好的|Try and do better next time.|嘗試在下一次做得更好。
check|v.|檢查|You should check it out.|你應該檢查一下。
development|n.|發展、開發|Do they all enjoy such high speed development?|他們都享受那麼快的發展嗎？
form|n.|表格、形式|Please help me fill out this form.|請幫我填這張表格。
heart|n.|心、心臟|He's going to have a heart attack.|他的心臟病要發作了。
myself|pron.|我自己|I walked in the woods by myself.|我自己走進了樹林裡。
yourself|pron.|你自己|You chose this job yourself, right?|你自己選擇了這份工作，是嗎？
act|v.|行動、表演|Time is short, we must act NOW.|時間不多，我們必須馬上行動。
although|conj.|雖然|Although it is snowing, I must go.|雖然正在下雪，但是我也非去不可。
child|n.|小孩|That child who spoke is my brother.|那個說話的小孩是我弟弟(哥哥)。
fire|n.|火、火災|There was a big fire last night.|昨晚發生了一場很大的火災。
fun|adj.|有趣的|What do you two do for fun?|你們兩個做了什麼有趣的事情呢？
phone|n.|電話|I had a phone call from him.|我接到了他打來的電話。
art|n.|藝術|I took an art class last year.|我去年上了一堂藝術課。
behind|prep.|在…後面|One of the girls was left behind.|這些女孩當中其中一個被留下來了。
building|n.|建築物|This building will be built in the city.|這座建築物將在城市建。
easy|adj.|容易的|It is not easy to train dogs.|訓練狗是不容易的。
market|n.|市場|We have a 20% share of the market.|我們的市場佔有率為20%。
near|prep.|在…附近|There is a school near my house.|我家附近有一所學校。
plan|n.|計畫|What do you think of this plan?|你覺得這個計畫如何？
quite|adv.|相當|So far we have been quite successful.|到目前為止，我們還是相當成功的。
six|num.|六|We got to the station at six.|我們六點鐘到了車站。
west|n.|西方|The sun rises in the east and sets in the west.|太陽在東方升起，西方落下。
available|adj.|可取得的、有空的|Miss, are there any available rooms for tonight?|小姐，今天晚上有沒有空房間？
education|n.|教育|He gave his children a good education.|他給了他的孩子們良好的教育。
final|adj.|最後的|We left the final decision to him.|我們讓他做最後的決定。
front|n.|前面|We met in front of the school.|我們在學校前面見面了。
list|n.|清單|She went over the list to see if her name was there.|她走過去看看她的名字是否在清單上。
ready|adj.|準備好的|When will you get ready to leave?|你什麼時候才會準備好出發？
sometimes|adv.|有時候|Sometimes things that happen do not make sense.|有時候，發生的事情並不是合情合理的。
son|n.|兒子|She has a son and two daughters.|她有一個兒子和兩個女兒。
street|n.|街道|My room looks out on the street.|從我的房間望出去是街道。
bring|v.|帶來|Did you bring a hair dryer?|你吹風機帶來了嗎？
college|n.|大學、學院|He's saving up to go to college.|他在攢錢上大學。
example|n.|例子|You gave a bad example.|你舉了一個不好的例子。
experience|n.|經驗|He has not only learning but experience.|他不僅有學識還有經驗。
meet|v.|遇見、見面|Thank you for coming to meet me.|謝謝你來跟我見面。
baby|n.|嬰兒|Who will take care of the baby?|誰將照顧這個嬰兒？
chance|n.|機會|There is little chance of his winning.|他贏的機會極小。
father|n.|父親|My father works for a power company.|我父親在電力公司工作。
march|v.|行進|We marched under a hail of bullets.|我們在槍林彈雨之下行進。
song|n.|歌曲|They love that song.|他們非常喜歡那首歌曲。
study|v.|讀書、研究|There's no need for you to study.|你沒有讀書的必要。
word|n.|字、話|What is the meaning of this word?|這個字是什麼意思？
across|prep.|橫越、在對面|We saw him walking across the street.|我們看見他正在過馬路。。
action|n.|行動|Now is the time for action.|現在是行動的時候了。
clear|adj.|清楚的|The law is quite clear.|法律很清楚。
himself|pron.|他自己|Did he draw this picture by himself?|他自己畫這幅畫的嗎？
month|n.|月份|I think this photo was taken five months ago.|我覺得這張照片是五月份拍的。
outside|prep.|在外面|Could we have a table outside?|我們在外面可以有一張桌子嗎？
board|n.|板子、董事會|He sat in on some of the board's policy-making meetings.|他參加了董事會的一些決策會議。
cost|v.|花費|The camera will cost at least $500.|這台相機至少要花費500美元。
cut|v.|切、剪|Where did you get your hair cut?|你在哪裡剪頭髮？
field|n.|田野、領域|What's your major field?|你專攻什麼領域？
instead|adv.|作為替代、反而|I saw him instead of his father.|我代替他的父親看過他了。
main|adj.|主要的|His main object in life was to become rich.|他主要的人生目標就是成為一個有錢人。
moment|n.|片刻、時刻|This is a great moment.|這是一個偉大的時刻。
mother|n.|母親|She looks a lot like her mother.|她非常像她的母親。
road|n.|道路|She told us the road was closed.|她告訴我們道路被封閉了。
town|n.|城鎮|The town developed into the center of the economy.|這座城鎮發展成為了一個經濟中心。
energy|n.|能量、精力|Heat is a form of energy.|熱是一種能量。
fight|v.|打架、奮鬥|Are they going to fight?|它們會去打架嗎？
fine|adj.|好的、沒問題的|It is likely to be fine tomorrow.|明天天氣可能很好。
force|n.|力量、武力|May the force be with you.|願力量與你同在。
hear|v.|聽見|I can hear the sound in your mind.|我可以聽見你心裡的聲音。
price|n.|價格|The price does not include the box.|這個價格不包含這個箱子。
rest|v.|休息|They had a rest for a while.|他們休息了一會兒。
space|n.|空間、太空|The bed took up a lot of space.|床佔了很多空間。
summer|n.|夏天|The summer was over in no time.|夏天很快過去了。
term|n.|術語、期限|I'm not familiar with that term.|我對那個術語不熟悉。
wife|n.|妻子|She will make him a good wife.|她會是他的好妻子。
beautiful|adj.|美麗的|She was beautiful when she was young.|她年輕時很美麗。
date|n.|日期、約會|I forgot the date of the meeting.|我忘了會議的日期。
land|n.|土地|He bought land for the purpose of building a house.|他買土地的目的是要造房子。
miss|v.|想念、錯過|I will miss you all so much.|我會很想念你們的。
strong|adj.|強壯的、強的|He appears to be strong and healthy.|他看起來健康強壯。
especially|adv.|尤其|You should especially not drink on an empty stomach.|你尤其不該空腹喝酒。
include|v.|包括|Is breakfast included?|包括早飯嗎？
period|n.|期間、時期|What do you have the first period?|你第一節課上什麼？
position|n.|位置、職位|There is a position available for a secretary.|有一個做秘書的空缺職位。
record|n.|紀錄、唱片|She told me that she has bought a record.|她跟我說她買了唱片。
similar|adj.|相似的|Your problem is similar to mine.|你的問題和我的相似。
total|adj.|總共的|The total comes to 3,000 yen.|總共是3000日元。
above|prep.|在…上方|A plane is flying above the city.|一架飛機在這個城市上空飛行。
club|n.|俱樂部、社團|Sometimes I see him at the club.|我偶爾會在俱樂部碰到他。
common|adj.|常見的、共同的|She and I have nothing in common.|我和她沒有共同之處。
film|n.|電影、底片|Did you enjoy the film you saw?|妳電影看得還開心嗎？
lead|v.|帶領、導致|Carelessness can lead to a serious accident.|粗心大意可能導致嚴重的事故。
perfect|adj.|完美的|The plane made a perfect landing.|這架飛機完美的著陸了。
personal|adj.|個人的|She got her daughter a personal computer.|她給她的女兒買了一台個人電腦。
share|v.|分享|Lastly, is there anything else to share with the group ?|最後，還有其他要和大家分享的嗎？
April|n.|四月|April is the time to plant trees.|四月是種樹的時候。
couple|n.|一對、情侶|I couple this song with his name.|我一聽這首歌就會想起他的名字。
dead|adj.|死的||
English|n.|英文|Why do you study English every day?|你為什麼每天讀英文？
happen|v.|發生|What he said would happen has happened.|他說會發生的事情已經發生了。
hold|v.|握住、舉行|The two sides hold talks this week.|雙方本週舉行會談。
industry|n.|產業、工業|There are many jobs available in the computer industry.|電腦產業能夠提供相當多的就業崗位。
inside|prep.|在…裡面|I opened the box and looked inside.|我打開盒子看看裡面。
private|adj.|私人的|She takes private piano lessons.|她上私人鋼琴課。
return|v.|返回、歸還|The lost fishing boat made a safe return to harbour.|迷路的漁船安全地返回了港口。
sense|n.|感覺、道理|What you said does not make sense.|你說的沒有道理。
star|n.|星星、明星|Not a star was to be seen.|星星沒有被看到。
test|n.|測驗|Of course she passed the test.|當然，她通過了測驗。
break|v.|打破、弄壞|When did she break the window?|她什麼時候打破了窗戶？
hour|n.|小時|They kept me waiting for an hour.|他們讓我等了一個小時。
member|n.|成員、會員|He became a member of this club five years ago.|他在五年前成為了這個俱樂部的成員。
middle|n.|中間|A truck was standing in the middle of the road.|路中間有一輛卡車。
present|n.|禮物、現在|The present time is a good time.|現在正是好時候。
result|n.|結果|His success is the result of hard work.|他的成功是努力的結果。
sorry|adj.|抱歉的、難過的|You have nothing to be sorry about.|你沒什麼可抱歉的。
training|n.|訓練|Training will be provided.|會有訓練。
wish|v.|希望、祝福|I wish you were close to me.|我希望你在我身邊。
answer|n.|答案|Tell me the right answer to it.|告訴我正確的答案。
boy|n.|男孩|The teacher let the boy go home.|老師讓這個男孩回家。
gold|n.|黃金|Which is heavier, lead or gold?|哪個比較重，鉛還是黃金？
guess|v.|猜|I guess that would be all right.|我猜那應該可以的。
interest|n.|興趣、利息|I have little interest in history.|我對歷史沒有什麼興趣。
king|n.|國王|He acts as if he were a king.|他做得好像自己是國王一樣。
learn|v.|學習|It's fun to learn about foreign cultures.|學習外國文化是件有趣的事。
policy|n.|政策|He had decided on a new policy.|他已經決定了新的政策。
society|n.|社會|We want to protect both society and the environment.|我們要做好社會的環保，也要做好內心的環保。
alone|adj.|獨自的|He was too young to live alone.|他太年輕了無法獨自生活。
bank|n.|銀行|She put the money in the bank.|她把錢放在銀行裡。
certain|adj.|確定的、某些的|It is by no means certain.|這根本不是確定的。
church|n.|教堂|We can see a church over there.|我們可以看到那裡的教堂。
east|n.|東方|The sun always rises in the east.|太陽總是從東方升起。
hot|adj.|熱的、辣的|She gave him something hot to drink.|她給他熱的東西喝。
medical|adj.|醫療的|Can I use my medical insurance?|我可以使用我的醫療保險嗎？
movie|n.|電影|We saw a funny movie last Sunday.|我們上星期天看了一場很有趣的電影。
park|n.|公園|We used to play in the park.|我們過去常在公園玩。
role|n.|角色|Must the woman always play the secondary role?|女性永遠只能扮演次要角色嗎？
themselves|pron.|他們自己|We should tell children how to protect themselves.|我們應該告訴孩子怎麼保護自己。
worth|adj.|值得的|This movie is worth seeing again.|這部電影值得再看一遍。
bill|n.|帳單|Put it on one bill, please.|請記在一張帳單上。
cool|adj.|涼爽的、酷的|It is getting cooler and cooler.|最近的天氣愈來愈涼爽了。
director|n.|主任、導演|Who is your favourite director?|誰是您最喜歡的導演？
meeting|n.|會議|The meeting will take place next Sunday.|會議將在下週日召開。
provide|v.|提供|I will provide you all the necessary information.|我會把所有有用的資訊提供給您的。
September|n.|九月|He got into this school in September last year.|他去年九月進了這所學校。
sound|n.|聲音|Not a sound was heard in the room.|房間裡靜悄悄的，聽不到一絲聲音。
value|n.|價值|This is a city of real historical value.|這是一個具有歷史價值的城市。
follow|v.|跟隨、遵守|You have to follow the rules.|你必須遵守規則。
round|adj.|圓的|The teacher said that the earth is round.|老師說地球是圓的。
save|v.|節省、拯救、存|Using a computer can save your time.|電腦可以節省您的時間。
stand|v.|站立|The teacher told me to stand up.|老師叫我站起來。
whatever|pron.|無論什麼|You can do whatever you want to.|你可以做任何你想做的事。
drive|v.|開車|My older brother knows how to drive.|我哥哥會開車。
eat|v.|吃|What would you all like to eat?|你們想吃什麼？
fall|v.|掉落、跌倒|Leaves begin to fall in October.|樹葉在十月開始掉落下來。
fast|adj.|快的|It is dangerous to drive so fast.|車開得這麼快很危險。
feeling|n.|感覺、感情|How are you feeling this morning?|你今天早上感覺如何？
green|adj.|綠色的|Wait until the light changes to green.|等到燈變為綠色。
match|n.|比賽、火柴|Our team lost the first match.|我們隊輸了第一場比賽。
model|n.|模型、模特兒|She is said to have been a model.|據說她曾經是一個模特兒。
picture|n.|圖畫、照片|Who is the girl in this picture?|這張照片裡的女孩是誰？
size|n.|尺寸、大小|Do you have this in a bigger size?|你有比這個再大一點的尺寸嗎？
step|n.|步驟、腳步|Studying is a step-by-step process.|學習是一個循序漸進的過程。
trust|v.|信任|All you can do is trust one another.|你們除了信任對方，沒什麼要做的了。
forward|adv.|向前|One step forward is a step towards civility.|向前一步，走向文明。
key|n.|鑰匙、關鍵|Where is the key to this room?|這房間的鑰匙在哪裡？
mom|n.|媽媽|I want to give Mom a plant.|我要給我媽媽一個卉。
page|n.|頁|Please make three copies of each page.|請把每一頁複印三份。
review|v.|複習、評論|Many of the user reviews on Amazon are fake.|亞馬遜網站上的許多用戶評論都是虛假的。
science|n.|科學|Science brought about many changes in our lives.|科學為我們的生活帶來了許多的改變。
trade|n.|貿易|The two nations have strong trade ties.|這兩個國家有強大的貿易關係。
upon|prep.|在…之上|There's no chair to sit upon.|沒有椅子坐。
attention|n.|注意|You should pay attention to what he says.|你得注意他說的話。
brother|n.|兄弟|I have one brother and two sisters.|我有一個兄弟和兩個姐妹。
cup|n.|杯子|There is a cup on the table.|桌上有個杯子。
football|n.|足球、美式足球|The football game is now on the air.|現在電視台正在播放足球賽。
hate|v.|討厭、恨|I hate people that cut in lines.|我討厭插隊的人。
natural|adj.|自然的|I think the sentence would sound more natural like that.|我覺得像這樣句子聽起來更自然。
October|n.|十月|It's the third of October.|是十月三日。
send|v.|寄、傳送|Please send me a picture of yourself.|請寄給我一張你的照片。
system|n.|系統、制度|They changed the system.|他們改變了制度。
blood|n.|血||
case|n.|情況、案件、盒子|The police will look into the case.|警察會調查這起案件。
complete|v.|完成|We must work hard to complete the project.|要努力完成計劃。
dog|n.|狗|My brother takes care of our dog.|我弟弟照顧我們的狗。
itself|pron.|它自己|That matter will take care of itself.|船到橋頭自然直。
language|n.|語言|Whatever language you study, it takes time.|學習語言永遠不是一朝一夕的事。
November|n.|十一月|Was last month November?|上個月是十一月嗎？
oil|n.|油、石油|The world is running out of oil.|世界上的石油快用完了。
serious|adj.|嚴重的、認真的|Were you serious about that?|你對那是認真的嗎？
add|v.|加、增加|All these things serve to add to our happiness.|所有這些都有助於增加我們的幸福。
article|n.|文章|This is a well-written article.|這是篇寫得很好的文章。
decision|n.|決定|Let's leave the decision to our teacher.|我們還是讓老師決定吧。
enjoy|v.|享受、喜愛|He loved to laugh and enjoy life.|他愛笑以及享受生活。
January|n.|一月|January is the first month of the year.|一月是一年之中的頭一個月。
kill|v.|殺死||
perhaps|adv.|也許|Perhaps it will rain in the afternoon.|也許下午會下雨。
poor|adj.|貧窮的、可憐的|Poor as he is, he is happy.|他貧窮但幸福。
situation|n.|情況|What should they do in this situation?|在這種情況下，他們該做什麼？
technology|n.|科技|Japan is highly competitive in high technology industries.|日本在高科技產業方面的競爭力很強。
website|n.|網站|What can I find on this website?|我在這個網站上能找到什麼？
choice|n.|選擇|We have no choice but to risk it.|我們別無選擇只能冒著危險。
continue|v.|繼續|We have to continue to do our jobs.|我們要繼續我們的工作。
cover|v.|覆蓋、涵蓋|The mountain was covered with snow.|這座山被雪覆蓋著。
door|n.|門|Would you leave the door open, please?|請你讓門開著好嗎？
foreign|adj.|外國的|I have many friends in foreign countries.|我有很多外國朋友。
hair|n.|頭髮|I saw a girl with long hair.|我看見一個長頭髮的女生。
increase|v.|增加|They want to increase food production by growing new kinds of rice.|他們想栽培新品種的米來增加糧食生產。
lose|v.|失去、輸掉|One who has everything can lose everything.|擁有一切的人可能會失去一切。
pick|v.|挑選、摘|She picked me an apple.|她給我摘了一個蘋果。
race|n.|賽跑、種族|I ran a race with him.|我和他比賽跑步。
seem|v.|似乎|Some of them seem to be too difficult.|其中一些似乎太難了。
seven|num.|七|She got to the station at seven.|她七點鐘到車站。
simple|adj.|簡單的|Driving a car is really very simple.|開車真的非常簡單。
support|v.|支持|Thank you for your strong support.|感謝你的鼎力支持。
walk|v.|走路|Their baby is able to walk already.|他們的小嬰孩已經會走路了。
bed|n.|床|Which bed do you want to use?|你想睡哪張床？
crazy|adj.|瘋狂的|Stephen Colbert is a pretty crazy guy.|史蒂芬·科拜爾是一個好瘋狂的傢伙。
daily|adj.|每天的|Do you go running daily?|你每天跑步嗎？
daughter|n.|女兒|My daughter sleeps eight hours a day.|我女兒每天睡八個鐘頭。
December|n.|十二月|December is the last month of the year.|十二月是一年的最後一個月。
die|v.|死亡|The survivors were found on an island, dying of starvation.|倖存者在一個島上被找到了，正因飢餓頻臨死亡。
difficult|adj.|困難的|Speaking English is very difficult for me.|說英語對我來說很困難。
hospital|n.|醫院|You have to go to the hospital.|你必須去醫院。
modern|adj.|現代的|He has a liking for modern music.|他喜歡現代音樂。
paper|n.|紙、報告|You should turn in your term papers by the end of April.|請在四月底之前交上你的學期報告。
popular|adj.|受歡迎的|Soccer is the most popular of all sports.|足球是所有體育運動中最受歡迎的。
safe|adj.|安全的|Once across the river, you are safe.|一旦過了河，你就安全了。
voice|n.|聲音、嗓音|Her voice is very pretty.|她的聲音很好聽。
whose|pron.|誰的|Whose idea was it to call the police?|想報警的是誰？
power|n.|力量、權力、電力|Knowledge is power.|知識就是力量。
army|n.|軍隊|A great number of citizens went into the army.|許多老百姓加入了軍隊。
earth|n.|地球、泥土|The earth is smaller than the sun.|地球比太陽小。
forget|v.|忘記|Never forget to put out the fire.|永遠不要忘記關火。
huge|adj.|巨大的|That's a huge challenge.|這是一個巨大的挑戰。
listen|v.|聽|I listen to the radio every night.|我每晚都聽收音機。
practice|v.|練習|When do you practice the piano?|你什麼時候練習彈鋼琴？
sea|n.|海|She has a house by the sea.|她在海邊有所房子。
sir|n.|先生|Sir, you have left your lighter on the table.|先生，您把您的打火機留在桌子上了。
success|n.|成功|We are sure of his success.|我們肯定他會成功。
below|prep.|在…下方|It is ten degrees below zero now.|現在是零下十度。
deep|adj.|深的|The lake is deep here.|這個湖在這個地方很深。
mark|n.|記號、分數|He is an easy mark at cards.|他打牌很容易被騙。
offer|v.|提供、提議|Why did you turn down his offer?|你為什麼拒絕了他的提議？
pass|v.|通過、傳遞|This bill is safe to pass.|這項法案安全的通過。
risk|n.|風險|The risk is too great.|風險太大。
sleep|v.|睡覺|We have to go to sleep now.|我們現在要去睡覺。
table|n.|桌子、表格|There is a computer on the table.|桌子上有一台電腦。
ten|num.|十|Today, I bought ten books in all.|我今天總共買了十本書。
truth|n.|真相|We should have told him the truth.|我們應該告訴他真相的。
ball|n.|球|He threw the ball against the wall.|他把球擲向牆上。
box|n.|盒子|He found the box under the table.|他在桌子底下發現了這個盒子。
build|v.|建造|He likes to build model planes.|他喜歡建造模型飛機。
card|n.|卡片|Thank you for sending me a nice card.|謝謝你寄給我的一張漂亮的卡片。
dark|adj.|黑暗的|Even the darkest night will end and the sun will rise.|就連最黑暗的夜晚都會結束，太陽仍會照常升起。
later|adv.|之後|He came ten minutes later.|他十分鐘之後來。
less|pron.|較少|She has no less than ten children.|她的孩子不少於10個。
note|n.|筆記、便條|I need to take notes.|我需要作筆記。
percent|n.|百分之…||
piece|n.|一片、一塊|May I have another piece of cake?|我可以再吃一塊蛋糕嗎？
recent|adj.|最近的|This a recent photo?|這張照片是最近拍的嗎？
visit|v.|拜訪、參觀|I visit my father twice a year.|我每年拜訪我父親兩次。
wall|n.|牆|There is a picture on the wall.|牆上有一幅畫。
culture|n.|文化|The students are talking about language and culture.|學生們在探討語言和文化。
February|n.|二月|It's very cold here in February.|這裡在二月時非常冷。
officer|n.|軍官、官員|What does the police officer do?|這位警察在做什麼？
river|n.|河|What is the name of that river?|這條河叫什麼名字？
rock|n.|岩石、搖滾樂|A rock fell from above.|一塊岩石從上面落下。
shall|aux.|將、應|How shall we deal with this matter?|我們應該怎麼處理這個問題呢？
speak|v.|說話|Who do you want to speak to?|你想跟誰說話？
standard|n.|標準|I would like to learn standard English.|我想學標準的英語。
tonight|adv.|今晚|What are you going to do tonight?|你今晚要做什麼？
write|v.|寫|Wait for me until I write you.|等我一到就寫信給你。
century|n.|世紀|One hundred years is called a century.|一百年叫做一個世紀。
cold|adj.|冷的|We have got used to the cold.|我們已經習慣寒冷了。
create|v.|創造|The best way to predict the future is to create it yourself.|預知未來的最好方法就是自己創造未來。
eight|num.|八|We will take the train at eight.|我們八點鐘時坐火車走。
except|prep.|除了…之外|Except for one person, everybody went home.|除了一人，大家都回家了。
eye|n.|眼睛|The dog is blind in one eye.|這隻狗的一隻眼睛瞎了。
funny|adj.|好笑的|Do you think leaving this kind of message is funny?|你覺得留那種言很好笑嗎？
peace|n.|和平、平靜|Why is there no world peace?|為什麼沒有世界和平？
store|n.|商店|There's only one store on the island.|在這個島上只有一家商店。
student|n.|學生|My brother is a first-year student.|我弟弟是個一年級的學生。
tomorrow|adv.|明天|Would you mind leaving it until tomorrow?|明天再說可以嗎？
weight|n.|重量|The ice on the lake is too thin to bear your weight.|湖上的冰太薄了，承受不了你的重量。
allow|v.|允許|I do not allow sleeping in class.|我不允許有人在課上睡覺。
beat|v.|打敗、敲打|He'll never beat me.|他永遠不會打敗我的。
brown|adj.|棕色的|Who's the woman in the brown coat?|那個穿棕色大衣的女人是誰？
capital|n.|首都、資本、大寫|Write your name in capital letters.|寫下你名字的大寫字母。
conference|n.|會議、研討會|The conference will end tomorrow.|會議明天就結束了。
difference|n.|差異|The difference is striking.|差異驚人。
double|adj.|雙倍的|Do you have a double room?|您有雙人房嗎？
expect|v.|預期、期待|I expect your help.|我期待你的幫助。
following|adj.|接下來的|I made sure no one was following me.|我確定沒人跟蹤我。
island|n.|島|How long did you live on the island?|你在島上住了多久？
normal|adj.|正常的|The man's body temperature is higher than normal.|這個男人的體溫高於正常體溫。
population|n.|人口|The city has a large population.|這個城市人口眾多。
radio|n.|收音機、廣播|Will you please turn down the radio?|請你把收音機關小聲一點好嗎？
station|n.|車站|They went to the station by car.|他們坐車去車站。
text|n.|文字、簡訊|She sent a text.|她發了一條簡訊。
treatment|n.|治療、對待|You should stay in the hospital for treatment.|你應該留在醫院，接受治療。
western|adj.|西方的||
cross|v.|穿越、橫過|The cross was moved to the church.|十字架被搬到了教堂。
husband|n.|丈夫|She phoned her husband to come immediately.|她打電話給他丈夫，讓他立刻過來。
ice|n.|冰|Her hands were as cold as ice.|她雙手冰冷。
interesting|adj.|有趣的|We got an interesting piece of information.|我們得到了一份有趣的情報。
join|v.|加入|You are welcome to join us.|歡迎你加入我們。
message|n.|訊息|Would you like to leave a message for him?|你想留個訊息給他嗎？
nearly|adv.|將近|I have already waited nearly half an hour.|我已經等了將近半個小時。
per|prep.|每…|How much is the tour per person?|一個人的旅費多少錢？
sort|n.|種類|You understand more than me about this sort of thing.|這件事，你知道得比我清楚。
speed|n.|速度|The train is going at a speed of 50 miles per hour.|火車以每小時50英里的速度前行。
travel|v.|旅行|Flying is the quickest way to travel.|搭飛機是最快的旅行方式。
consider|v.|考慮|You must consider what kind of work you want to do.|你一定要考慮清楚你想做怎麼樣的工作。
drop|v.|掉落、放下|That boy used to drop in on me.|那男孩兒來訪過我家。
fair|adj.|公平的|The law is not always fair.|法律並不總是公平的。
kid|n.|小孩|I brought up two kids all on my own.|我一個人把兩個小孩扶養長大。
sale|n.|銷售、特價|Sales fell off in the third quarter.|在第三季時銷售跌了下來。
tour|n.|旅遊、巡迴|Would you like a tour?|你想去旅遊嗎？
welcome|v.|歡迎|We had a welcome party for her.|我們為她舉辦了一個歡迎會。
within|prep.|在…之內|Within two hours the sun had set.|兩個小時內太陽就下山了。
beyond|prep.|超出|It is beyond my power to build my own house.|蓋我自己的房子超出了我的能力範圍。
immediately|adv.|立刻|The doctor came immediately.|醫生立刻就到了。
minute|n.|分鐘|I asked her to wait a minute.|我讓她等了一分鐘。
nature|n.|自然、本質|I like taking walks in nature.|我喜歡在大自然中散步。
quick|adj.|快速的|She gave my shoes a quick brush.|她快速地刷了下我的鞋子。
sell|v.|賣|Will you sell your car to me?|你可以把你的車賣給我嗎？
unless|conj.|除非|He did not speak unless spoken to.|除非有人跟他說話，他不說話。
local|adj.|當地的|This newspaper office is famous in local people.|這家報社在當地知名度頗高。
oh|int.|喔|Oh, you are early this morning.|喔，你今天來早了。
agree|v.|同意|I agree with you on this point.|我同意你這一點。
clean|v.|清理|While cleaning, we saw some of his things.|清理的時候，我們看到了些他的東西。
computer|n.|電腦|Is your family's computer on the table?|你家的電腦在桌子上嗎？
manager|n.|經理|The company manager decided on the work plan.|公司的經理確定了工作計劃。
photo|n.|照片|There are five people in this photo.|這張照片有五個人。
safety|n.|安全|Safety is the most important thing.|安全是最重要的事情。
spend|v.|花費|How much does he spend per month?|他一個月花費多少？
sun|n.|太陽|The sun sets earlier in the winter.|在冬天，太陽下山比往常更早。
ability|n.|能力|I think he's a man of ability.|我覺得他是一個有能力的人。
coach|n.|教練|She liked tennis and became a tennis coach.|她喜歡網球併成為了一個網球教練。
court|n.|法院、球場|The court adjudged that the will was valid.|法院判決了那個遺言是有效的。
Friday|n.|星期五|I hope to see you this Friday.|我要在你這星期五。
gun|n.|槍|They armed themselves with guns.|他們用槍武裝自己。
heavy|adj.|重的|The box is too heavy to carry.|這個箱子太重了無法攜帶。
knowledge|n.|知識|A little knowledge is a dangerous thing.|只有一點點的知識是危險的事。
search|v.|搜尋|The police is searching for an escaped prisoner.|警方正在搜尋一名逃犯。
train|n.|火車|How far away is the train stopping?|火車要在這裡停多久？
wide|adj.|寬的|The sea is very wide.|海非常寬。
dad|n.|爸爸|I lost the watch dad gave me.|我把爸爸給我的表弄丟了。
fear|n.|害怕、恐懼|The boy feared the dark.|這個男孩害怕黑夜。
fit|v.|合身、適合|I think this coat should fit you.|我認為這外套應該適合你。
hotel|n.|飯店|We want to go to the hotel.|我們要去飯店。
lady|n.|女士|He helped the lady into the car.|他幫助這位女士上車。
leader|n.|領導者|I am the leader of this team.|我是該隊的領導者。
letter|n.|信、字母|Sentences begin with a capital letter.|句子以一個大寫字母開頭。
nobody|pron.|沒有人|Nobody knows why he turns down my help.|沒有人知道他為何拒絕我幫忙。
secretary|n.|秘書|His secretary seems to know the truth.|他的秘書好像瞭解真相。
sister|n.|姊妹|She's my sister.|她是我的姊妹。
unit|n.|單位、單元|Phrases are syntactical units.|短語是句法單位。
brain|n.|大腦|He still has springtime on the brain.|他的大腦仍然很活躍。
degree|n.|程度、度數、學位|She received a doctor's degree.|她取得了博士學位。
floor|n.|地板、樓層|He tried to sleep on the floor.|他試著在地板上睡覺。
hurt|v.|受傷、疼痛|I know your feelings are hurt.|我知道你的感情受傷了。
reach|v.|到達、伸手拿|Given good weather, we will reach there tomorrow.|如果天氣好的話，我們明天就會到達了。
rule|n.|規則|Will you explain the rule to me?|你能幫我說明一下規則嗎？
stupid|adj.|笨的||
successful|adj.|成功的|The party was, on the whole, successful.|這個派對真成功。
active|adj.|活躍的|My mother is active.|我母親很活躍。
cancer|n.|癌症|Research on the causes of cancer is very expensive.|有關癌症成因的研究耗費頗巨。
dance|v.|跳舞|We are going to a dance tomorrow.|我們明天要去跳舞。
direction|n.|方向、指示|You have no sense of direction.|你一點方向感都沒有。
master|v.|精通|It is not easy to master English.|要精通英語不容易。
matter|v.|要緊、重要|For him, this is a serious enough matter.|對於他來說，這是一件十分重要的事情。
none|pron.|沒有任何|Sorry, that was none of my business.|對不起，那不關我的事。
ship|n.|船|Which goes faster, a ship or a train?|船和火車哪個跑得快？
weekend|n.|週末|What did you do over the weekend?|你整個週末做了什麼？
wonder|v.|想知道|I wonder which way is the shortest.|我想知道哪一條路是最短的。
beach|n.|海灘|Children really like playing on the beach.|孩子們非常喜歡在海灘上玩耍。
effort|n.|努力|We made every effort to help him.|我們盡了一切努力來幫助他。
fan|n.|粉絲、風扇|I am your fan.|我是你的粉絲。
imagine|v.|想像|Today no one can imagine a life without television.|今天沒有人能想像一個沒有電視的生活。
operation|n.|操作、手術|Doctors refused to perform a second operation.|醫生們拒絕做第二次手術。
protect|v.|保護|I was just trying to protect you.|我只是試著保護你。
saying|n.|諺語|I can understand what she is saying.|我能瞭解她在說什麼。
secret|n.|秘密|This is secret between you and me.|這是我們之間的秘密。
spring|n.|春天、彈簧、泉水|Winter is over and spring has come.|冬天結束了春天已經來了。
Sunday|n.|星期日|They go to church on Sunday morning.|他們每星期日都去教堂做禮拜。
wear|v.|穿、戴|I have no idea what to wear.|我不知道要穿什麼。
address|n.|地址|I wrote down the address for you.|我給你寫下了地址。
anyway|adv.|無論如何|Makes no difference anyway.|反正一樣。
choose|v.|選擇|I can choose between tea and coffee.|我可以在茶和咖啡之間做個選擇。
Christmas|n.|聖誕節|Did you buy her something for Christmas?|你聖誕節買東西給她了嗎？
competition|n.|競爭、比賽|We won 6-2 in today's competition.|今天的比賽我們六比二贏了。
direct|adj.|直接的|I admit, my wording is a bit direct.|我承認，我的用詞有點直接。
dream|n.|夢、夢想|She had to give up her dream.|她不得不放棄夢想。
finish|v.|完成|I will finish it by tomorrow afternoon.|明天下午之前我會把它完成。
luck|n.|運氣|I may win if I have luck.|如果我運氣夠好的話，說不定會贏。
marriage|n.|婚姻|My father objected to our marriage.|我的父親反對我們的婚姻。
necessary|adj.|必要的|I will go with you if necessary.|如果必要的話，我會和你一起去。
rich|adj.|有錢的、豐富的|Rich as she is, she is not happy.|她很有錢，生活卻過得不快樂。
sweet|adj.|甜的|I want something sweet to eat.|我想要吃甜的東西。
touch|v.|觸摸|Can I touch this one too?|我可以觸摸這個嗎？
yesterday|adv.|昨天|Yesterday I spent the whole day working.|昨天我一整天都在工作。
disease|n.|疾病|You may get a serious disease.|你也許會染上疾病。
doctor|n.|醫生、博士|The doctor works from morning until night.|醫生從早到晚都在工作。
doubt|v.|懷疑|I do not doubt it in the least.|我對這個一點都不懷疑。
drink|v.|喝|Stay and have a drink with us.|留下來和我們一起喝酒吧。
fish|n.|魚|The big fish eats the little fish.|大魚吃小魚。
glad|adj.|高興的|I am glad to have her company.|我很高興有她的陪伴。
grow|v.|成長、種植|Children grow up so quickly.|孩子的成長快得令人吃驚。
machine|n.|機器|This is how I made the machine.|我就是這樣把機器造出來的。
notice|v.|注意到|Did you notice anything strange?|你注意到奇怪的地方了嗎？
sit|v.|坐|She will sometimes sit still for hours.|她有時會一動不動的坐上好幾個小時。
trip|n.|旅行|I feel like going on a trip.|我想去旅行。
due|adj.|到期的、應付的|Let me remind you again that March 31st is the due date.|讓我再次提醒你3月31日是到期日。
basic|adj.|基本的|It's a basic human right.|它是基本人權。
captain|n.|船長、隊長|They made him captain of the team.|他們要他作隊長。
carry|v.|攜帶、搬運|It's against the law to carry weapons.|攜帶武器是違法的。
data|n.|資料、數據|This data isn't accurate at all.|這個數據一點也不準確。
explain|v.|解釋|Would you like me to explain it?|你要我解釋一下嗎？
plant|n.|植物、工廠|All plants need water and light.|所有的植物都需要陽光和水。
winter|n.|冬天|Does the heating work in the winter?|冬天暖氣熱不熱？
advice|n.|建議、忠告|He gave her a piece of advice.|他給了她一個忠告。
agreement|n.|協議、同意|We made an agreement to meet exactly at ten.|我們彼此同意在十點整見面。
million|num.|百萬|The loss amounts to a million dollars.|損失高達一百萬美元。
primary|adj.|主要的、初級的|Honesty is the primary reason for his success.|誠實是他成功的主要原因。
purpose|n.|目的|What is the purpose of your visit?|你此行的目的是什麼？
shop|n.|商店|Is this a duty-free shop?|這是一間免稅商店嗎？
sick|adj.|生病的|It looks as if he were sick.|他看起來似乎生病了。
teacher|n.|老師|The teacher told us a funny story.|老師跟我們說了一個有趣的故事。
avoid|v.|避免|Try to avoid making any more trouble.|盡量避免製造任何更多的麻煩。
camera|n.|相機|What she bought there was a camera.|她在那裡買的是一台照相機。
catch|v.|接住、抓住、趕上|You have enough time to catch the train.|你有足夠的時間趕上車。
coast|n.|海岸|The students were for the most part from the West Coast.|大部分的學生來自西海岸。
drug|n.|藥物、毒品|The drug problem is international.|毒品是國際性的問題。
environment|n.|環境|They live in a good environment.|他們的生活環境很好。
foot|n.|腳、英尺|I am six feet tall.|我六英尺高。
hall|n.|大廳、走廊|The number of the chairs in the hall is 80.|大廳裡有八十張椅子。
meaning|n.|意義|Tell me the meaning of life.|告訴我人生的意義。
nine|num.|九|Can we meet tomorrow morning at nine?|我們明天早上九點見好嗎？
pop|n.|流行音樂|I like listening to pop music.|我想要聽流行音樂。
Saturday|n.|星期六|I went to the park last Saturday.|上個星期六我去了公園。
weather|n.|天氣|What is the weather like next Sunday?|上個星期天天氣怎麼樣？
activity|n.|活動|Every month at our company, they run a community activity.|在我們公司每月都會舉辦社團活動。
coffee|n.|咖啡|Would you like to have some coffee?|你要喝點咖啡嗎？
condition|n.|狀況、條件|His condition got worse every day.|他的身體狀況每況愈下。
evening|n.|傍晚、晚上|What does she do in the evening?|她晚上做什麼？
heat|n.|熱、高溫|The sun gives us light and heat.|太陽提供我們光和熱。
interview|n.|面試、訪談|How did your interview go?|你的面試怎麼樣？
library|n.|圖書館|There is a library in our city.|我們的城裡有一座圖書館。
murder|n.|謀殺||
queen|n.|女王、皇后|She makes people feel like queens.|她給人一種女王的感覺。
accept|v.|接受|Will you accept this job?|你會接受這份工作嗎？
appear|v.|出現、似乎|Stars began to appear in the sky.|星星開始在天空中出現。
fat|adj.|肥胖的||
glass|n.|玻璃、玻璃杯|The glass is full of milk.|玻璃杯內裝滿了牛奶。
living|n.|生計|During droughts, farmers are barely able to eke out a living.|發生旱災的時候，農民很難維持生計。
major|adj.|主要的|We toured all the major cities.|我們遊覽了所有主要城市。
media|n.|媒體||
northern|adj.|北方的|Southern men, Northern women.|南男北女。
receive|v.|收到|You may be surprised to receive this letter.|你收到這封信可能會有點驚訝。
ride|v.|騎、搭乘|I want to ride a horse.|我想騎馬。
screen|n.|螢幕|The screen is giving off green light.|螢幕閃著綠色的光。
serve|v.|服務、供應|Can I serve you?|我能為您服務嗎？
slow|adj.|慢的|Your watch is ten minutes slow.|你的錶慢了10分鐘。
speech|n.|演講|His speech was short and to the point.|他的演講簡短且切中要害。
traffic|n.|交通|There's probably been a traffic accident.|可能是發生交通事故了吧。
tree|n.|樹|There are some boys under the tree.|樹下有一些男孩。
whom|pron.|誰（受格）|To whom did you give the book?|你把書給誰了？
wonderful|adj.|美好的|Thank you for the wonderful dinner.|為這美好的晚餐謝謝你。
airport|n.|機場|We saw her off at the airport.|我們在機場為她送行。
begin|v.|開始|You should begin with easier questions.|你應該先從最簡單的問題開始。
bottom|n.|底部|There is sand at the bottom of the ocean.|海洋底部有沙子。
everybody|pron.|每個人|Everybody says I look like my father.|每個人都說我看起來像我爸爸。
famous|adj.|有名的|Wine made here is very famous.|這裡製造的葡萄酒非常有名。
lie|v.|說謊、躺|It is wrong to tell a lie.|說謊是錯誤的。
political|adj.|政治的|His political career has ended.|他的政治生涯完蛋了。
sad|adj.|難過的|I feel sad every now and then.|我不時地覺得難過。
southern|adj.|南方的|Our restaurant is near the southern bus station.|我們的飯店在汽車南站的附近。
square|n.|正方形、廣場|A square has four sides.|正方形有四條邊。
traditional|adj.|傳統的|Their traditional life style no longer exists.|他們傳統的生活方式不再存在。
twice|adv.|兩次|The meeting is held twice a month.|一個月開兩次會。
wind|n.|風|The wind is really strong outside.|外邊風颳得很大。
worry|v.|擔心|You worry too much about your weight.|你太擔心您的體重了。
bus|n.|公車|Where can I take the public bus?|哪裡坐公車？
cent|n.|一分錢||
count|v.|數、計算|Close your eyes, and count to ten.|閉上你的眼睛，然後數到十。
former|adj.|前任的||
fourth|adj.|第四的|Write your surname on the fourth line.|在第四行寫下您的姓。
fresh|adj.|新鮮的|Take a good look, it's really fresh!|你仔細看看，太新鮮啦！
lake|n.|湖|This lake is deepest at this point.|這裡是湖最深的地方。
mouth|n.|嘴巴|Open your mouth and close your eyes.|張開嘴巴閉上眼睛。
owner|n.|擁有者|Who is the owner of this house?|誰是這間房子的主人？
remain|v.|保持、剩下|I thought it best to remain silent.|我想最好還是保持沉默。
score|n.|分數、得分|He got a better score than us.|他得到了比我們還高的分數。
separate|adj.|分開的|You cannot separate the milk from the coffee once you put it in.|你一把它放進去，就不能把牛奶和咖啡分開了。
smart|adj.|聰明的|You seem like a very smart person.|你看起來像一個聰明人。
surface|n.|表面|The surface of the earth is 70% water.|地球的表面有七成是水。
throw|v.|丟|Throw the ball back to me.|把球丟還給我。
hill|n.|小山|We came in sight of the hill.|我們看見了小山。
metal|n.|金屬|I have a metal table.|我有一張金屬桌子。
pull|v.|拉|He caught my hand and pulled me to the second floor.|他拉著我走到了二樓。
push|v.|推|We gave the car a push.|我們推了車。
seat|n.|座位|Can you save this seat for me?|你可以幫我保留這個座位嗎？
village|n.|村莊|There is a village beyond the hill.|山那邊有一個村莊。
type|n.|類型|Do you like watching that type of film?|你想看哪種類型的電影？
animal|n.|動物|This animal is bigger than that one.|這隻動物比那隻大。
draw|v.|畫、抽出|Maybe you could draw me a picture.|你可以給我畫張畫。
enter|v.|進入|We saw the children enter the room.|我們看到了孩子們進入這個房間。
memory|n.|記憶|I wish I had a better memory.|但願我有好一點的記憶力。
process|n.|過程、流程|I explained the process to him.|我向他解釋了這個過程。
ring|n.|戒指、鈴聲|I will find you your lost ring.|我會幫你把戒指找回來的。
rise|v.|上升|The sun rose from the sea.|太陽從海上升起了。
silver|n.|銀|Speech is silver, but silence is golden.|雄辯如銀，沉默如金。
spread|v.|散布、塗抹|The news of his death spread around.|他去世的消息傳遍各地。
supply|v.|供應|There is close relationship between supply and demand.|供應和需求之間的關係十分密切。
waste|v.|浪費|It's a waste of time and money.|這是在浪費時間和金錢。
chairman|n.|主席、董事長|They made him the chairman of a club.|他們選他做俱樂部主席。
grade|n.|成績、年級|I got a good grade in English.|我的英文得到了好成績。
healthy|adj.|健康的|She gave birth to a healthy baby.|她生下了一個健康的嬰兒。
method|n.|方法|This is by far the best method.|這絕對是最好的方法。
Monday|n.|星期一|The shop is open from Monday to Saturday.|這家店從星期一到星期六都營業。
prison|n.|監獄|There used to be a prison here.|這裡以前有一座監獄。
self|n.|自己、自我|Could you give a simple self-introduction?|你可以簡單地做一下自我介紹嗎？
somebody|pron.|某人|Jane is talking with somebody.|珍正在和某人交談。
stone|n.|石頭|He threw a stone at the dog.|他朝著狗扔了塊石頭。
window|n.|窗戶|Who do you think broke the window?|你認為是誰打破了窗戶？
winner|n.|贏家|It is good to be a winner.|做個贏家很好。
actually|adv.|事實上|He is actually not the manager.|事實上他並不是主管。
bag|n.|袋子、包包|What have you done with my bag?|你用我的袋子做了什麼？
camp|n.|營地|I went camping with my family.|我和家人去露營。
correct|adj.|正確的|Which one do you think is correct?|你認為哪一個是正確的？
dangerous|adj.|危險的|It is dangerous to drink too much.|酒喝太多很危險。
improve|v.|改善|I made efforts to improve my grades.|我努力的改善我的成績。
prevent|v.|預防、阻止|Nobody can prevent this plan from being carried out.|誰也不能阻止這個計劃的實行。
spirit|n.|精神|What he did really shows the right spirit!|他做的這件事真是精神可嘉！
television|n.|電視|There is a television in this room.|這個房間裡有個電視機。
thinking|n.|思考|I like your way of thinking.|我喜歡你思考的方法。
till|prep.|直到|Stay put till I get to you.|待在原地，直到我找到你。
trouble|n.|麻煩|The plan gave rise to much trouble.|這個計劃帶來了很多麻煩。
advantage|n.|優點、優勢|It is an advantage to be able to use a computer.|懂得用電腦是一種優勢。
cat|n.|貓|There is a cat under the table.|桌子下面有一隻貓。
decide|v.|決定|Let's draw lots to decide who goes first.|來抽籤決定誰先走吧。
department|n.|部門|He is the chief of my department.|他是我部門的主管。
dinner|n.|晚餐|Do you often have fish for dinner?|你常常晚餐吃魚嗎？
fifth|adj.|第五的|The toy department is on the fifth floor.|玩具部門在第五層。
gift|n.|禮物、天賦|To thank you, here is a gift.|為了感謝您，這裡有份禮物。
herself|pron.|她自己|She went there by herself.|她自己來那兒。
impossible|adj.|不可能的|You ask me to do the impossible.|你讓我做不可能做到的事情。
influence|n.|影響|Such magazines have a great influence on children.|這些雜誌對小孩的影響很大。
nor|conj.|也不|She knows neither me nor you.|她不認識我，也不認識你。
produce|v.|生產|I can produce several pieces a day if I'm lucky.|如果運氣好的話，我一天可以生產好幾件。
progress|n.|進步、進展|She is making progress with her English.|她的英語正在進步中。
proud|adj.|驕傲的|She was very proud of her father.|她為她的父親感到非常驕傲。
require|v.|需要、要求|They require me to work harder.|他們要求我更努力地工作。
shut|v.|關上|Shut the door on your way out.|出去的時候把門關上。
wood|n.|木頭|This toy is made of wood.|這玩具是用木頭做的。
background|n.|背景|There is a castle in the background of the picture.|圖片的背景是一座城堡。
birth|n.|出生|No one can have three different birth dates.|三個不同的出生日期誰也不可能有。
bridge|n.|橋|This bridge was built two years ago.|這座橋是在兩年前建造的。
copy|v.|複製、抄寫|Copy-and-paste is very useful.|複製/粘貼是很有用的。
dear|adj.|親愛的|Please serve the guests some coffee, dear.|親愛的，給客人端點咖啡吧。
garden|n.|花園|She found a ball in the garden.|她在花園裡發現了一顆球。
lucky|adj.|幸運的|What a lucky person he is!|他是多麼幸運的人啊！
neither|pron.|兩者都不|Neither team played well in the game.|兩組在比賽中的表現都不太好。
patient|n.|病人|The patient got better little by little.|病人逐漸康復了。
project|n.|專案、計畫|We organized a project team.|我們組織了一個專案團隊。
prove|v.|證明|He believes that he can prove it.|他相信他能證明它。
sex|n.|性別、性||
account|n.|帳戶|How can I deactivate my account on this site?|我要怎麼停用我在這個網站上的帳戶？
alive|adj.|活著的|She believes her son is still alive.|她相信自己的兒子還活著。
apple|n.|蘋果|There is an apple on the table.|桌上有個蘋果。
birthday|n.|生日|Her birthday party will be tomorrow evening.|她的生日宴會將在明天晚上。
boss|n.|老闆|Who is the boss of this company?|這家公司的老闆是誰？
dress|n.|洋裝|My mother made me a white dress.|我媽媽為我做了一件白色的洋裝。
horse|n.|馬|I am going to water the horse.|我要去飲馬。
magic|n.|魔法||
map|n.|地圖|There is a map on the wall.|牆上有張地圖。
stick|n.|棍子|Tom wrote his name in the sand with a stick.|湯姆用棍子在沙上寫了他的名字。
vehicle|n.|車輛||
wake|v.|醒來|Be quiet, or the baby will wake up.|安靜，否則嬰兒會醒來。
busy|adj.|忙碌的|He has been very busy this week.|他這個星期一直很忙碌。
conversation|n.|對話|An old man broke into our conversation.|一位老人打斷了我們的談話。
corner|n.|角落、轉角|The accident took place at that corner.|事故發生在轉角。
develop|v.|發展、開發|The world is developing too quickly.|世界正在發展得太快。
driver|n.|司機|The driver increased his speed.|司機加了速。
farm|n.|農場|We worked on a farm last summer.|我們去年夏天在一個農場上工作。
fix|v.|修理|He fixed the watch for me.|他幫我把手錶修理好了。
fly|v.|飛|Can you teach me to fly?|你能教我飛嗎？
likely|adj.|可能的|He is likely to win the game.|他有可能贏得比賽。
raise|v.|舉起、提高、養育|Raise your hand when I call your name.|我叫你的名字的時候，請你把手舉起來。
security|n.|安全、保全|No security system is foolproof.|沒有防傻的安全系統。
suggest|v.|建議|Who do you suggest we talk to?|你建議我們跟誰講話？
surprise|n.|驚喜、驚訝|This really is a nice surprise!|真是個驚喜！
yours|pron.|你的（東西）|Play or study - the choice is yours.|玩樂還是讀書，全在你一念之間。
dry|adj.|乾的|Please pick up my dry cleaning.|請取回我乾洗的衣服。
edge|n.|邊緣|Will you please hold this edge?|能不能請你拿著這端？
iron|n.|鐵、熨斗|I was burnt by the iron.|我被熨斗燙傷了。
lovely|adj.|可愛的、美好的|There are four lovely children in this photo.|這張照片上有四個可愛的孩子。
mad|adj.|生氣的、發瘋的|Why are you so mad?|你為什麼這麼生氣？
magazine|n.|雜誌|She put the magazine on the table.|她把雜誌放在桌上。
player|n.|選手、播放器|He is the best player on our team.|他是我們隊上最優秀的選手。
somewhere|adv.|某處|His house is somewhere about here.|他家在這兒某處。
view|n.|景色、看法|It is a nice view from here.|從這兒看景色很美。
wine|n.|葡萄酒|What kind of wine do you have?|您有什麼樣的葡萄酒？
arm|n.|手臂|She carried the box under her arm.|她把箱子挾在手臂下。
excellent|adj.|優秀的|Her husband is an excellent cook.|她丈夫是個優秀的廚師。
guard|n.|警衛||
honest|adj.|誠實的|To be always honest is not easy.|要一直誠實是不容易的。
medicine|n.|藥、醫學|Why are you taking so much medicine?|為什麼喝那麼多藥？
mention|v.|提到|He made no mention of her request.|他沒有提到她的請求。
mountain|n.|山|We reached the top of the mountain.|我們到達了山頂。
solid|adj.|固體的、堅固的|Water becomes solid when it freezes.|水結冰後成為固體。
sport|n.|運動|He likes sports as well as music.|他喜歡運動，也喜歡音樂。
taste|v.|嚐起來|This cake has a cheesy taste.|這塊蛋糕嚐起來有奶酪的味道。
tea|n.|茶|Would you like some tea or coffee?|你想喝點兒咖啡或茶嗎？
victory|n.|勝利|The biggest victory is to win over yourself.|最大的勝利是戰勝自己。
event|n.|事件、活動|On the whole, the event was successful.|整體而言，這個事件是成功的。
afternoon|n.|下午|We met at two in the afternoon.|我們今天下午兩點見得面。
clothes|n.|衣服|We provided food and clothes for them.|我們為他們提供了食物和衣服。
design|v.|設計|He designed the new building.|他設計了新建築。
electric|adj.|電的|It's warm, so I turned on the electric fan.|天氣熱，我就把電風扇打開了。
festival|n.|節慶|They helped one another to make the school festival a success.|他們互幫互助，把校慶搞得很成功。
flat|adj.|平的|They believed that the earth was flat.|他們以為地球是平的。
hello|int.|哈囉|Say hello to your sister for me.|代我問候你妹妹。
ill|adj.|生病的|I was often ill as a child.|我小時候經常生病。
kick|v.|踢|He kicked the ball into the goal.|他把球踢進了球門。
mail|n.|郵件|Is there any mail for me today?|今天有給我的郵件嗎？
pair|n.|一雙、一對|I need a new pair of shoes.|我需要一雙新鞋。
plane|n.|飛機|They are going off by plane tomorrow.|他們明天就乘飛機走了。
plenty|pron.|充足、大量|He has plenty of money in the bank.|他在銀行裡有大量錢財。
proper|adj.|適當的||
quarter|n.|四分之一、一刻鐘|It happened at a quarter past eleven.|它發生在十一點一刻。
shape|n.|形狀|That cloud is in the shape of a fish.|那片雲是魚的形狀。
sky|n.|天空|The sky is clear almost every day.|天空幾乎每天是晴朗的。
toward|prep.|朝向|Who is that boy running toward us?|那個朝我們跑過來的男孩是誰？
useful|adj.|有用的|None of his advice was very useful.|他的意見都不是非常有用。
accident|n.|意外、事故|The accident was due to bad driving.|發生意外是因為司機的駕駛技術差。
anywhere|adv.|任何地方|Did you go anywhere for the summer?|你夏天去了任何地方嗎？
average|adj.|平均的|At worst, I will get an average mark.|再不濟我也能拿個平均分。
boat|n.|小船|He crossed the river in a small boat.|他乘小船過河。
cheap|adj.|便宜的|He stayed at a cheap hotel.|他住進了一家很便宜的旅館。
discussion|n.|討論|We had a heated discussion about it.|我們激烈的討論了這個問題。
duty|n.|責任、職務|It was my duty to do that.|做那事是我的責任。
fantastic|adj.|極好的|The rocks are weathered into fantastic forms.|岩石經過風化後，形成了各種奇特的形狀。
hundred|num.|百|A hundred years is called a century.|一百年叫做一個世紀。
museum|n.|博物館|My brother took me to the museum.|我哥哥帶我去博物館。
path|n.|小路、途徑|We hacked a path through the forest.|我們開出了一條穿過森林的小路。
performance|n.|表演、表現|What time is the next performance?|下一場表演在幾點鐘？
press|v.|按、壓|Press the bell twice.|按兩下鈴。
promise|v.|承諾|We must not break our promise.|我們不能違揹我們的承諾。
rain|n.|雨|We may well have rain this evening.|晚上可能會下雨。
steel|n.|鋼|Steel is a key industry.|鋼鐵是重點產業。
terrible|adj.|糟糕的|It was a terrible day.|這是糟糕的一天。
tired|adj.|疲倦的|You look tired.|你看起來很疲倦。
warm|adj.|溫暖的|It's warm here all the year round.|這裡一年四季很溫暖。
afraid|adj.|害怕的|Are you afraid to go to sleep?|你害怕睡著嗎？
enemy|n.|敵人|I think it is my enemy.|我認為它是我的敵人。
exactly|adv.|確切地、正是|This is exactly what I need.|這正是我需要的東西。
forest|n.|森林|I walk in the forest every day.|我每天都去森林散步。
guy|n.|傢伙、男生|This guy looks like a fox.|這傢伙像個狐狸。
moon|n.|月亮|They like the beautiful stars and moon.|他們喜歡美麗的星星和月亮。
ocean|n.|海洋|The Pacific is the largest ocean in the world.|太平洋是世界上最大的海洋。
relationship|n.|關係|We had a great relationship.|我們的關係非常好。
usually|adv.|通常|Young people are usually full of energy.|年輕人通常都是充滿活力的。
chair|n.|椅子|That's the chair that I really like.|那是我真的很喜歡的椅子。
expensive|adj.|昂貴的|That dress seems to be very expensive.|那條裙子看起來很昂貴。
jump|v.|跳|See how high you can jump.|看看你能跳多高。
yellow|adj.|黃色的|The door of the office is yellow.|辦公室的門是黃色的。
evidence|n.|證據|I need evidence.|我需要證據。
official|adj.|官方的|Now it is official.|現在它是官方的。
production|n.|生產|Mass production reduced the price of many goods.|大量生產降低許多商品的價格。
rate|n.|比率、速率|At any rate, we have no means of helping him.|無論如何，我們也幫不了他。
reading|n.|閱讀|I spend all my free time reading.|我把空閒時間全都花在閱讀上。
tax|n.|稅|This amount includes tax.|這個價格含了稅。
amount|n.|數量、金額|The bill amounted to 100 dollars.|帳單金額高達100美元。
ancient|adj.|古代的|My father is interested in ancient history.|我父親對古代歷史有興趣。
blue|adj.|藍色的|The blue phone is on the table.|藍色的電話在桌子上。
communication|n.|溝通、通訊|English is a means of communication.|英語是一種溝通的手段。
email|n.|電子郵件|I just wanted to check my email.|我只想查一下我的電子郵件。
exercise|n.|運動、練習|I get two hour's exercise every day.|我每天做兩個小時的練習。
express|v.|表達|You can express the sentence this way.|你可以用這種方式表達這句話。
hero|n.|英雄|He's not a hero.|他不是英雄。
joke|n.|笑話|What is the meaning of this joke?|這個笑話的意思是什麼？
league|n.|聯盟|Tom is out of your league.|湯姆不在你的聯盟裡。
planet|n.|行星|What planet are you from?|你來自哪個行星？
restaurant|n.|餐廳|It must be a very expensive restaurant!|它一定是一家很貴的餐廳。
soft|adj.|柔軟的|A clear conscience is an extraordinarily soft pillow.|問心無愧是一個非常柔軟的枕頭。
sugar|n.|糖|We have run out of sugar.|我們的糖用完了。
central|adj.|中央的|Is there central heating in this building?|這棟樓裡面有中央暖氣系統嗎？
feed|v.|餵|Did you feed the dog this morning?|你今天早上餵過狗了嗎？
golden|adj.|金色的|He received a golden watch as a prize.|他被獎勵了一塊金錶。
hey|int.|嘿|Hey, what are you guys looking at?|嘿，你們這些傢伙看什麼呢？
mistake|n.|錯誤|Who do you think made the mistake?|你認為誰是錯誤的？
pool|n.|水池、游泳池|Everybody jumped into the pool.|每個人都跳進了游泳池。
range|n.|範圍||
smoke|v.|抽菸||
teach|v.|教|There's nothing more I can teach you.|我能夠教你的就這麼多了。
various|adj.|各種的|I like learning various languages.|我喜歡學習各種各樣的語言。
angry|adj.|生氣的|You have good reason to be angry.|你有充分的理由生氣。
character|n.|角色、個性|Who's your favorite character in this book?|你最喜歡這本書中的哪個角色？
chief|adj.|主要的||
comfortable|adj.|舒適的|I found the bed quite comfortable.|我覺得這張床相當地舒適。
discuss|v.|討論|We still have many other things to discuss.|我們還有許多別的事情要討論。
everywhere|adv.|到處|New buildings are being built here, there and everywhere.|到處都是新建造的樓房。
fox|n.|狐狸|The fox and the bear lived together.|這隻狐狸和這隻熊一起生活了。
hole|n.|洞|How deep is the hole?|這個洞多深？
holiday|n.|假日|Why is the summer holiday not here already!|暑假怎麼還不快點來啊。
laugh|v.|笑|We must not laugh at the poor.|我們不能嘲笑窮人。
leg|n.|腿|My leg was broken in a traffic accident.|我在一場交通意外中折斷了腿。
lunch|n.|午餐|What will you have for lunch today?|你今天午餐吃什麼？
milk|n.|牛奶|Please give me a glass of milk.|請給我一杯牛奶。
quality|n.|品質|These products are of the same quality.|這些產品質量同等。
snow|n.|雪|We have had little snow this winter.|今年冬天我們這裡雪下得不多。
storm|n.|暴風雨|We were caught in a storm.|我們被暴風雨襲擊了。
style|n.|風格|The living room furniture was modern in style.|臥室的家具是現代風格。
vote|v.|投票|I'll definitely vote for Tom.|我一定要給湯姆投票。
weak|adj.|虛弱的|I feel weak.|我感到虛弱。
cook|v.|煮|Do you know how to cook meat?|你知道怎麼煮肉嗎？
kitchen|n.|廚房|This room is used as a kitchen.|這房間是當廚房用的。
quiet|adj.|安靜的|The teacher told us to be quiet.|老師告訴我們要安靜。
task|n.|任務|I must go through the task by tomorrow.|我必須在明天之前完成任務。
twenty|num.|二十|Our class has more than twenty students.|我們班有二十多個學生。
amazing|adj.|驚人的、很棒的|I've found something amazing!|我發現了一件驚人的事！
series|n.|系列|They gave a series of concerts.|他們辦了一系列的音樂會。
stage|n.|舞台、階段|He made me sing on the stage.|他讓我在舞台上唱歌。
title|n.|標題、頭銜|It's a misleading title.|這是一個誤導性的標題。
attack|v.|攻擊|The first attack missed the target.|第一次攻擊錯過了目標。
community|n.|社區、社群|Do you take part in any community activities?|你參加社團活動嗎？
entire|adj.|整個的|The entire world desires peace.|整個世界都需要和平。
fill|v.|填滿|Fill it up.|把它填滿。
friendly|adj.|友善的|People like him because he is friendly.|人們喜歡他，因為他很友善。
smile|v.|微笑|But he did not often smile.|但是他不常微笑。
strange|adj.|奇怪的|I had a strange dream last night.|我昨晚做了一個奇怪的夢。
temperature|n.|溫度|Keep it at a lower temperature.|保持在較低的溫度。
thousand|num.|千|He has more than a thousand books.|他有一千多本書。
truck|n.|卡車|The dog was hit by a truck.|狗被卡車撞了。
besides|adv.|此外|There was no one there besides me.|那兒除了我，一個人都沒有。
bird|n.|鳥|What is the name of that bird?|那隻鳥叫什麼名字？
bowl|n.|碗|The dog is sitting by the bowl.|狗坐在碗旁邊。
chicken|n.|雞、雞肉|She cooks chicken the way I like.|她用我喜歡的方式烹調雞肉。
legal|adj.|合法的、法律的|Is this legal?|這樣合法嗎？
meat|n.|肉|I eat meat three times a week.|我每週吃肉三次。
neck|n.|脖子|My neck still hurts.|我的脖子還疼。
shirt|n.|襯衫|He had his shirt on inside out.|他把他的襯衫穿反了。
sign|n.|標誌、跡象|The rain shows no sign of stopping.|這雨沒有要停的跡象。
simply|adv.|僅僅、簡單地|Doing that is simply out of the question.|根本不可能做那件事。
staff|n.|員工|We need more staff.|我們需要更多員工。
super|adj.|超級的||
Tuesday|n.|星期二|Today is Tuesday, what day is it tomorrow?|今天是星期二，明天是星期幾？
union|n.|工會、聯盟|The union and the company have agreed upon a new contract.|工會和企業一致同意了一份新的合同。
whenever|conj.|每當|Whenever I see you, I feel happy.|當我看到你時，我感到很開心。
zero|num.|零|Zero comes before one.|零在一前面。
figure|n.|數字、人物|These figures don't add up.|這些數字總數不符。
loss|n.|損失|You must make up for the loss.|您必須彌補損失。
orange|n.|柳橙|May I eat this orange?|我可以吃這個柳橙嗎？
ourselves|pron.|我們自己|We did it ourselves.|我們自己做的。
stream|n.|小溪、串流|He sat next to the stream.|他坐在河邊。
Thursday|n.|星期四|Yesterday was Thursday.|昨天是星期四。
tiny|adj.|極小的|He came from a tiny mountain town.|他來自一個小山城。
usual|adj.|平常的|I went to bed later than usual.|我比平常睡得晚。
version|n.|版本|The input method also works with this version.|此輸入法也適用於這個版本。
writing|n.|寫作|Keep a good heart and go on writing.|別氣餒，繼續寫作吧。
breakfast|n.|早餐|I went for a walk after breakfast.|早餐後我去散步了。
bright|adj.|明亮的|The sky is getting brighter.|天空逐漸明亮了起來。
fail|v.|失敗|Without his help, I will fail.|沒有他的幫助，我會失敗。
ticket|n.|票、罰單|You bought the ticket for the train?|你買火車票了吧？
wing|n.|翅膀|If I had wings, I would fly to you.|如果我有翅膀的話，真想馬上飛到你的身邊。
goal|n.|目標|They have already reached the goal.|他們已經達到了目標。
access|n.|使用權、通道|She gave me access to her records.|她允許了我對她的訪問紀錄。
base|n.|基礎、基地|What do you base your theory on?|你的理論是以什麼為基礎？
hang|v.|懸掛|His pictures were hung on the wall.|他的畫被懸掛在牆上。
newspaper|n.|報紙|Is this a newspaper or a magazine?|這是報紙還是雜誌？
row|n.|一排|The charge for a front row seats is 5 dollars.|第一排的座位5美元。
salt|n.|鹽|Would you pass me the salt, please?|請你把鹽遞給我好嗎？
bell|n.|鈴、鐘|In case of fire, ring the bell.|萬一發生火災，按鈴。
blow|v.|吹|The wind is blowing from the east.|風從東方吹來。
careful|adj.|小心的|Please be careful not to get hurt.|請小心不要受傷了。
cry|v.|哭|They looked as if they would cry.|他們看起來好像要哭了。
danger|n.|危險|We were in danger of losing our lives.|我們曾有失去生命的危險。
district|n.|地區、行政區|There are many hotels in the city's business district.|城裡的商業區有很多旅館。
dollar|n.|美元|I spent no more than three dollars.|我只花了三美元。
empty|adj.|空的|The box he found was empty.|他找到的箱子是空的。
mile|n.|英里|I walked three-fourths of a mile.|我走了四分之三英里。
mine|pron.|我的（東西）|Your watch is more expensive than mine.|你的手錶比我的貴。
minister|n.|部長|He made his way to the minister.|他設法當上了部長。
pacific|adj.|太平洋的、和平的|We are only separated by the Pacific Ocean.|我們之間不只隔著太平洋。
prize|n.|獎品|The teacher gave John a prize.|老師給了約翰一個獎品。
straight|adv.|直直地|I went to his place straight away.|我直接到他那裡去。
Wednesday|n.|星期三|Will you be here on Wednesday?|星期三在嗎？
flag|n.|旗子|This flag is very beautiful.|這杆旗子很漂亮。
growth|n.|成長|More money for education will spur economic growth.|更多投資在教育的錢將會刺激經濟成長。
guest|n.|客人|She was the last guest.|她是最後一個客人。
heaven|n.|天堂|How can I get to heaven?|我要怎麼上天堂？
kiss|v.|親吻||
married|adj.|已婚的|I am married and have two children.|我已婚，有兩個孩子。
pain|n.|疼痛|The pain has gone.|疼痛消失了。
respect|v.|尊重|My parents told me that I need to respect old people.|我的父母告訴我，必須尊重老年人。
sentence|n.|句子|There is a mistake in the sentence.|句子裡有一個錯誤。
specific|adj.|特定的、具體的|Can you be more specific?|可以更具體些嗎？
achieve|v.|達成|Achieve your dreams.|實現你的夢想吧。
afford|v.|負擔得起|I'm not sure I can afford it.|我不知道我能不能負擔得起。
bottle|n.|瓶子|There is no water left in the bottle.|瓶子裡面已經沒有水了。
cheese|n.|起司|I spread cheese on bread.|我把起司塗在麵包上。
fruit|n.|水果|Which fruit do you like the best?|你最喜愛的水果是什麼？
parent|n.|父母之一||
pleasure|n.|愉快、樂趣|Her only pleasure is listening to music.|她唯一的樂趣就是聽音樂。
yard|n.|院子、碼|There are three trees in the yard.|院子裡有三棵樹。
album|n.|專輯、相簿|Will you show me your photo album?|你能讓我看看你的相簿嗎？
charge|v.|收費、充電|Who was in charge of today's party?|誰負責今天的派對？
current|adj.|目前的|The boat is going against the current.|船逆流航行。
effect|n.|效果、影響|It has had no effect on him.|這對他沒有影響。
network|n.|網路|Hackers find new ways of infiltrating private or public networks.|駭客們找到滲透私人或公共網路的新方法。
program|n.|節目、程式|What's your favorite television program?|你最喜歡的電視節目是什麼？
track|n.|軌道、曲目|The express train is moving down the track.|特快火車正駛進軌道。
united|adj.|聯合的|Where is the United Airlines check-in counter?|聯合航空公司辦理登機手續的櫃檯在哪裡？
via|prep.|經由|He went to London via Paris.|他經由巴黎去了倫敦。
addition|n.|增加、加法|My boy can't do addition properly yet.|我的兒子還不懂加法。
ahead|adv.|在前面|The shopping center is one mile ahead.|這個購物中心在前面一英里遠的地方。
anybody|pron.|任何人|It's not good for anybody.|這對任何人都不好。
association|n.|協會|The association counts thirty members.|這個協會有三十個會員。
basketball|n.|籃球|Basketball is very fun to play.|打籃球很有趣。
committee|n.|委員會|The committee meets twice a month.|委員會一個月召開兩次。
describe|v.|描述|Can you describe the situation you were in?|你可以描述一下當時的處境嗎？
excuse|n.|藉口|To make an excuse for having stayed out late.|為晚歸找個藉口。
gas|n.|瓦斯、汽油|We ran out of gas.|沒汽油了。
object|n.|物體|This microscope magnifies objects by 100 times.|這台顯微鏡能把物體放大一百倍。
potential|n.|潛力|She is full of potential.|她充滿潛力。
pressure|n.|壓力|I work best under pressure.|我在壓力之下工作表現最好。
suppose|v.|猜想、假定|You could be right, I suppose.|我猜想你可能是對的。
tool|n.|工具|A computer is a type of modern tool.|電腦是一種現代工具。
beginning|n.|開始|Our plan went wrong from the beginning.|我們的計劃從一開始就出錯了。
campaign|n.|活動、競選活動||
certainly|adv.|當然|Certainly she is correct.|當然，她是正確的。
circle|n.|圓圈|Please circle the right answer.|請把正確答案圈出來。
concert|n.|演唱會、音樂會|There will be a concert next Sunday.|下週日將有一場音樂會。
content|n.|內容|What were the contents of the letter?|信的內容是什麼？
credit|n.|信用、學分|May I pay with a credit card?|我能用信用卡支付嗎？
dirty|adj.|髒的|We must wash all these dirty plates.|我們必須把這些髒盤子全部洗掉。
factory|n.|工廠|There is no factory in this village.|這座村裡沒有工廠。
female|adj.|女性的|Only sixteen percent of the teachers at the school are female.|這所學校的老師只有百分之十六是女性。
focus|v.|專注|I kind of lost my focus.|我有點不能集中注意力。
hi|int.|嗨|Hi, I'd like a deep-fried pizza roll.|嗨，我要一個炸披薩卷。
joy|n.|喜悅|At last, they experienced the joy of victory.|最後，他們感受到了勝利的喜悅。
leading|adj.|領先的|He is leading an easy life in the country.|他在鄉村裡過著無憂無慮的生活。
noise|n.|噪音|The noise is getting louder and louder.|噪音愈來愈大。
particular|adj.|特定的|She is particular about what she wears.|她穿衣服很講究。
plate|n.|盤子|When eating, the largest plate is always the table.|吃飯的時候，最大的盤子永遠是桌子。
prepare|v.|準備|You should prepare for the worst.|你應該作最壞的準備。
rice|n.|米、飯|The price of rice has come down.|米價下跌了。
section|n.|部分、區塊|Who's in charge of this section?|誰負責這個部門？
shame|n.|羞愧、可惜的事|It is a shame not to keep your promise.|不遵守承諾是可恥的。
baseball|n.|棒球|We watched a baseball game on television.|我們看了電視上的棒球比賽。
bathroom|n.|浴室、洗手間|His mother made him clean the bathroom.|他母親要他把浴室打掃乾淨。
hide|v.|躲藏、隱藏|Why are you trying to hide your feelings?|為什麼你要試圖隱藏自己的情感？
link|n.|連結|Here are some interesting links.|這裡有些有趣的連結。
manage|v.|管理、設法做到|You should be able to manage it.|你應該能解決。
print|v.|列印||
sight|n.|視力、景象|We were surprised at the sight.|我們被那景象嚇了一跳。
sing|v.|唱歌|If you can sing, that's good enough.|如果你會唱歌就好了。
throughout|prep.|遍及、從頭到尾|She cried throughout the night.|她哭了一整晚。
wet|adj.|濕的|The road was wet from the rain.|這條路因為下雨所以是濕的。
bike|n.|腳踏車|Your bike is better than mine.|你的腳踏車比我的好。
burn|v.|燃燒、燒傷|The house is burning.|這房子正在燃燒著。
cake|n.|蛋糕|Would you care for some more cake?|再來點蛋糕嗎？
extra|adj.|額外的|My wife's part-time job brings in a little extra money.|我太太兼職的工作賺進了一些額外的錢。
hardly|adv.|幾乎不|It is hardly worth discussing.|這幾乎不值得討論。
hat|n.|帽子|My father bought this hat for me.|這頂帽子是爸爸買給我的。
height|n.|高度、身高|The teacher lined the children up in order of height.|老師按照身高給孩子們排隊。
issue|n.|議題、問題|I agree with you on this issue.|我同意你對這問題的看法。
loud|adj.|大聲的|There's no need to speak so loud.|沒有必要說話這麼大聲。
blind|adj.|失明的|He went blind in the accident.|他在這次事故中失明瞭。
breath|n.|呼吸|How long can you hold your breath?|你能屏住呼吸多久？
chest|n.|胸部|You have a small chest.|你的胸很小。
construction|n.|建設、施工|A new road is under construction.|一條新的馬路正在修建中。
income|n.|收入|His income is three times larger than mine.|他的收入比我多三倍。
introduction|n.|介紹|I came to work here though his introduction.|通過他的介紹，我來到這裡工作。
justice|n.|正義|He wants justice.|他想要正義。
license|n.|執照|May I see your driver's license, sir?|先生，我可以看看你的駕駛執照嗎？
movement|n.|運動、動作|Your son took part in the student movement, I hear.|聽說你兒子參與了學生運動。
paint|v.|油漆、繪畫|The paint was coming off the wall.|油漆從牆上脫落。
pilot|n.|飛行員|My dream is to become a pilot.|我的夢想是成為一名飛行員。
pink|adj.|粉紅色的|Who is the woman dressed in pink?|那個穿粉紅色衣服的女人是誰？
scene|n.|場景|I like this scene in particular.|我特別喜歡這一幕。
site|n.|地點、網站|This is the site of a castle.|這是城堡的場地。
statement|n.|聲明|She acknowledged that my statement was true.|她承認我的聲明是真實的。
tall|adj.|高的|You are as tall as I am.|你和我一樣高。
cap|n.|鴨舌帽、蓋子|The cap is too small for me.|這頂帽子對我來說太小了。
collection|n.|收藏|I would like to have a look at your collection of stamps.|我想看看您的郵票收藏。
lock|v.|鎖上|Never forget to lock the door.|永遠不要忘記把門鎖上。
nose|n.|鼻子|You have a big nose.|你有一個大鼻子。
plastic|n.|塑膠|This plastic chair is very cheap.|這把塑膠椅子很便宜。
subject|n.|科目、主題|What subject do you like best?|你最喜歡哪一個科目？
tie|v.|綁|They tied the thief to the tree.|他們把小偷綁到了樹上。
wealth|n.|財富|Health is more important than wealth.|健康比財富重要。
wise|adj.|有智慧的|He is very wise.|他很有智慧。
author|n.|作者|Who is the author of this story?|這本小說的作者是誰？
bread|n.|麵包|Would you like some bread for lunch?|你午飯想吃麵包嗎？
engineer|n.|工程師|He is going to be an engineer.|他將成為一名工程師。
judge|v.|判斷、審判|Don't judge a man by his clothes.|不要以穿著來判斷一個人。
lift|v.|舉起|Can you lift this stone?|你能舉起這塊石頭嗎？
material|n.|材料|She is collecting material for a book.|她為一本書收集材料。
military|adj.|軍事的|There is a military base near here.|這附近有一個軍事基地。
plus|prep.|加上|One plus two is equal to three.|一加二等於三。
product|n.|產品|This product claims to help you lose weight.|這個產品稱它能幫助你減肥。
regular|adj.|規律的、一般的|Do you want dry cleaning or regular wash?|你要乾洗還是溼洗？
reply|v.|回覆|The reply came after three days.|我在三天之後收到了回覆。
shoulder|n.|肩膀|I got hurt in the shoulder.|我肩膀受了傷。
shower|n.|淋浴、陣雨|James was caught in a shower.|詹姆士遇上了陣雨。
tower|n.|塔|The tower can be seen from here.|從這裡可以見到那座塔。
wheel|n.|輪子、方向盤|The wheel began to roll slowly.|輪子開始慢慢轉動。
annual|adj.|每年的||
bar|n.|酒吧、棒條|My friends and I often go to the bar.|我跟我朋友常常去酒吧。
battle|n.|戰役|This battle left Napoleon master of Europe.|這場戰役讓拿破崙稱霸了整個歐洲。
celebrate|v.|慶祝|We celebrate Christmas every year.|我們每年都慶祝聖誕節。
chocolate|n.|巧克力|What chocolate do you like to eat?|你喜歡吃什麼巧克力？
coal|n.|煤|Coal and natural gas are natural fuels.|煤和天然氣是天然燃料。
county|n.|郡、縣||
inch|n.|英寸|He's three inches taller than I am.|他比我高三英寸。
insurance|n.|保險|What's the name of your insurance company?|你的保險公司叫什麼名字？
majority|n.|大多數|The majority of people marry sooner or later.|大部分人遲早要結婚。
opening|n.|開幕、職缺|I missed the opening ceremony of the Olympics.|我錯過了奧運會的開幕式。
opinion|n.|意見|Your opinion is very important to us.|您的意見對我們很重要。
physical|adj.|身體的、實體的|Mental health is as important as physical health.|精神的健康和身體的健康一樣重要。
pride|n.|自豪|I choose to take pride in my work.|我為自己選擇的這份工作自豪。
repeat|v.|重複|The teacher made us repeat the word.|老師要我們重複這個字。
smell|v.|聞起來|Do you even know how to smell the flowers?|你還知道花聞起來是怎樣的嗎？
speaker|n.|演講者、喇叭|I studied English for four years with a native speaker.|我跟英語母語者學了四年英語。
finger|n.|手指|Cool the burned finger in running water.|用水沖洗灼傷的手指。
guitar|n.|吉他|She played the guitar and he sang.|她彈吉他，他唱歌。
meal|n.|一餐|She cooked us a wonderful meal.|她為我們煮了豐盛的一餐。
pocket|n.|口袋|There's an apple in this boy's pocket.|這男孩的口袋裡有個蘋果。
rush|v.|匆忙、衝|There is no need for you to rush.|您沒有必要這麼匆忙。
administration|n.|行政、管理||
approach|v.|接近|The president is difficult to approach.|總統很難接近。
civil|adj.|公民的、民事的||
independent|adj.|獨立的|Those young men are independent of their parents.|那些年輕人脫離父母獨立。
awesome|adj.|超讚的|That's awesome, right?|很棒，不是嗎？
band|n.|樂團|A brass band is marching along the street.|一個管弦樂團沿著路前進。
cash|n.|現金|I would like to pay with cash.|我想付現金。
clearly|adv.|清楚地|It is too dark to see clearly.|太暗了，沒法看得清楚。
everyday|adj.|日常的|In order to make life happy, you must love the everyday trifles.|熱愛生活中的日常瑣事，人生才會快樂。
finally|adv.|終於、最後|She finally gave me a call yesterday.|她終於在昨天給我打了電話。
gate|n.|大門、登機門|I painted the gate blue.|我把大門漆成了藍色的。
lack|n.|缺乏|The firm went under due to lack of capital.|公司由於缺乏資本倒閉了。
lesson|n.|課、教訓|He wants to teach him a lesson.|他想給他點教訓。
mirror|n.|鏡子|She stood in front of the mirror.|她站在鏡子前。
organization|n.|組織|The organization is not connected with any political parties.|這個組織跟任何政黨沒有聯繫。
senior|adj.|資深的、年長的|He is my senior by two years.|他比我大兩歲。
thin|adj.|瘦的、薄的|This woman is very thin.|這個女人很瘦。
yeah|int.|對啊|Then, let's go and eat, yeah?|那，我們去吃飯，好嗎？
analysis|n.|分析|We have to make a close analysis of the accident.|我們要詳細地分析一下意外發生的前因後果。
bedroom|n.|臥室|We live in a three-bedroom house.|我們住在一棟有三間臥室的房子。
cloud|n.|雲|There's not a cloud in the sky.|天上一朵雲也沒有。
easily|adv.|容易地|Food goes bad easily in this season.|這個季節食物很容易變壞。
egg|n.|蛋|It's about the size of an egg.|它的大小就像雞蛋。
grand|adj.|宏偉的|Please take me to the Grand Hotel.|請帶我到大飯店。
original|adj.|原本的、原創的|That's an original idea.|那是原創的想法。
package|n.|包裹、包裝|He held a package under his arm.|他把一個包裹挾在腋下。
railway|n.|鐵路|The red lines on the map represent a railway.|地圖上的紅線代表鐵路。
silence|n.|沉默、寂靜|There was complete silence.|一片寂靜無聲。
skin|n.|皮膚|Wet clothes stick to your skin.|濕衣服貼著你的皮膚。
soldier|n.|士兵|The soldier gave water to me.|士兵給了我水。
thick|adj.|厚的、濃的|Have you seen that thick book?|你有沒有看那本厚厚的書？
thus|adv.|因此|Thus I tell you don't just go alone.|因此我跟你說，你不要一個人去。
wash|v.|洗|You still need to wash your clothes.|你還是得洗你的衣服。
compare|v.|比較|Compare your answers with the teacher's.|把你的答案和老師的比較一下。
damage|n.|損害|The storm brought about much damage.|暴風雨帶來了許多損害。
discovery|n.|發現|This discovery will be recorded in history.|這個發現將會在歷史上留下光輝的一頁。
encourage|v.|鼓勵|Learning should not be forced, but rather encouraged.|學習不該被強迫，而是該被鼓勵。
gay|adj.|同性戀的||
hungry|adj.|飢餓的|The hungry baby did nothing but cry.|飢餓的嬰兒只是哭。
math|n.|數學|There will be a math test tomorrow.|明天有一個數學測驗。
palace|n.|皇宮|The palace was heavily guarded.|皇宮警衞森嚴。
pet|n.|寵物|My pet is sick.|我的寵物生病了。
professor|n.|教授|He's a professor at the National University.|他是國立大學的一名教授。
silent|adj.|沉默的|Not knowing what to say, he remained silent.|因為不知道該說什麼，他保持沉默。
source|n.|來源|Don't add sentences from copyrighted sources.|請勿由享有版權的來源添加句子。
uncle|n.|叔叔、伯伯、舅舅|My uncle made a will last year.|我叔叔去年立下了遺囑。
sand|n.|沙|I got some sand in my eye.|我的眼睛進了些沙。
tape|n.|膠帶、錄音帶||
thread|n.|線、討論串|Which is better, red thread or white thread?|哪個更好，紅線呢還是白線？
crime|n.|犯罪|I have nothing to do with this crime.|這個犯罪和我一點關係都沒有。
male|adj.|男性的||
reality|n.|現實|Your opinions are out of touch with reality.|你這些想法是與現實脫節的。
spot|n.|地點、斑點|The lake is deepest at this spot.|這裡是湖最深的地方。
stuff|n.|東西|Today we bought some good stuff.|今天我們買了好多東西。
award|n.|獎||
block|n.|街區、積木|Walk two blocks, and turn left.|走過兩個街區，然後左轉。
boring|adj.|無聊的|It's boring to wait for a train.|等火車很無聊。
challenge|n.|挑戰|We accept your challenge.|我們接受你們的挑戰。
clock|n.|時鐘|There is a clock on the wall.|牆壁上掛著一個時鐘。
comment|n.|評論|This is my comment.|這是我的評論。
desk|n.|書桌|This desk is better than that one.|這張書桌比那張好。
ear|n.|耳朵|He listened with his ear to the door.|他把耳朵貼在門上聽。
equipment|n.|設備|This hospital has a lot of new equipment.|這間醫院有很多新設備。
eventually|adv.|最後、終於||
federal|adj.|聯邦的|The Federal Republic of Germany was established in 1949.|德意志聯邦共和國建立於1949年。
gym|n.|健身房|Are you going to the gym today?|你今天去不去健身房？
helpful|adj.|有幫助的|He may be clever, but he is not very helpful.|他很聰明，但卻不太幫得上忙。
holy|adj.|神聖的|Nothing is holy.|沒有什麼是神聖的。
management|n.|管理|Management of a company is different from ownership of a company.|管理一家公司和擁有一家公司是捷然不同的。
nation|n.|國家|He gave his life for the nation.|他把他的生命給了國家。
otherwise|adv.|否則|Go at once, otherwise you will be late.|立刻走，否則你會遲到。
plain|adj.|樸素的、明白的|The clothes she wears are always plain.|她穿的衣服總是很樸素。
swimming|n.|游泳|Who's the boy that's swimming over there?|在那邊游泳的男孩是誰？
theory|n.|理論|It is difficult to understand his theory.|他的理論很難懂。
worker|n.|工人|He lets his workers eat meals in the office.|他讓他的工人在辦公室吃飯。
agency|n.|機構、代理商|I work in a travel agency.|我在旅行社工作。
cell|n.|細胞|Human tissue is made up of cells.|人體的組織是由細胞構成的。
flower|n.|花|She has a flower in her hand.|她手上有一朵花。
lab|n.|實驗室||
mass|n.|大量、質量|There is a mass of dark clouds in the sky.|空中有一大片烏雲。
nervous|adj.|緊張的|Let me be nervous about this.|這個讓我緊張。
politics|n.|政治|Sometimes politics is really hard to avoid.|有時候，政治真的很難逃避。
skill|n.|技巧、技能|To control a class calls for all your skills as a teacher.|控制一個班級需要你做老師的所有技能。
status|n.|狀態、地位||
stomach|n.|胃、肚子|My stomach is growling.|我的肚子在咕咕叫。
therefore|adv.|因此|I think, therefore I am.|我思故我在。
trial|n.|試驗、審判|The truth finally came out at his trial.|在他的裁判下，真相終於大白。
truly|adv.|真正地|I truly do not understand the question.|我真的不懂這個問題。
ugly|adj.|醜的||
application|n.|申請、應用程式|Please fill in this application form.|請填好這張申請表。
complex|adj.|複雜的|Life today is fast-moving and complex.|今日的生活是迅息萬變和複雜的。
cousin|n.|堂表兄弟姊妹|He went to stay with his cousin.|他去和他的表弟待在一起了。
division|n.|部門、除法|The children haven't studied division yet.|孩子們還沒上過除法。
flight|n.|班機、飛行|I'd like to take a 9:30 flight.|我想乘九時三十分的那班機。
freedom|n.|自由|All I want is my freedom.|我只要自由。
illness|n.|疾病|The doctor is looking for medicine that is effective for this illness.|醫生正尋找對這疾病有效的藥。
knife|n.|刀|She cut the apple with a knife.|她用刀子切蘋果。
property|n.|財產、房地產|He passed his property on to his son.|他把他的財產傳給了他兒子。
repair|v.|修理|I got him to repair my car.|我讓他修理我的車子。
steal|v.|偷|He is the last man to steal.|他是最後一個偷東西的人。
telephone|n.|電話|The man is making a telephone call.|男人正在用座機打電話。
butter|n.|奶油|We make milk into cheese and butter.|我們把牛奶製成乳酪和奶油。
marry|v.|結婚|Who cares when she will marry?|誰管她什麼時候要結婚？
nurse|n.|護理師|Can I speak to the head nurse?|我能跟護士長說話嗎？
smooth|adj.|平滑的、順利的|Her skin is smooth.|她的皮膚光滑。
sudden|adj.|突然的|There was a sudden change of plan.|計劃突然改變。
vacation|n.|假期|The vacation is close to an end.|假期快要結束了。
actual|adj.|實際的|To date nobody knows the actual size of the cosmos.|宇宙的實際大小至今無人知道。
attempt|v.|嘗試|I made no attempt to make friends with her.|我沒嘗試和她交朋友。
channel|n.|頻道、海峽|He is the only American who has swum the English Channel.|他是唯一一個遊過英吉利海峽的美國人。
distance|n.|距離|They are separated by a great distance.|他們之間隔著很遠的距離。
economic|adj.|經濟的|The economic situation grew worse.|經濟情況惡化。
exchange|v.|交換|Could you exchange rooms with me?|可以跟我交換房間嗎？
hell|n.|地獄||
lord|n.|領主、上帝|The lord held absolute power over his subjects.|領主對他的臣民有絕對權力。
mobile|adj.|可移動的|Most young people have a mobile phone.|年輕人幾乎都有手機。
powerful|adj.|強大的|Love is more powerful than death.|愛情比死亡更強大。
protection|n.|保護|He did not think he needed their protection.|他認為他不需要他們的保護。
religious|adj.|宗教的|He is not religious.|他不信教。
royal|adj.|皇家的|Sue checked in at the Royal Hotel.|蘇在皇家飯店登記投宿。
abroad|adv.|在國外|My uncle lived abroad for many years.|我叔叔住在國外很多年了。
bye|int.|再見|I must say good-bye to you.|我要和你說再見了。
demand|n.|需求、要求|Prices depend on supply and demand.|價格取決於供給和需求。
discover|v.|發現|Call me if you discover anything.|如果你發現什麼，請打給我。
engine|n.|引擎|He knows how to cut the engine.|他知道怎麼關掉引擎。
friendship|n.|友誼|Your friendship means a lot to me.|你的友誼對我來說意義重大。
partner|n.|夥伴|I don't have a partner.|我沒有夥伴。
physics|n.|物理學|He does well in physics.|他的物理學得很好。
refuse|v.|拒絕|Why did you refuse to do that?|你為什麼拒絕做？
release|v.|釋放、發行|Is death the only release?|死是唯一的解脫嗎？
silly|adj.|傻的|He often asks silly questions.|他常常問些傻問題。
arrive|v.|到達|The train is to arrive on time.|電車將準點到達。
brand|n.|品牌|Have you bought a brand-new car?|您新買的是輛嶄新的車嗎？
code|n.|密碼、程式碼|In this secret code, each number stands for a letter of the alphabet.|在這個密碼裡，每個數字取代了一個字母。
connect|v.|連接|This road connects Tokyo with Osaka.|這條路連接東京和大阪。
council|n.|議會|You should run for city council.|你應該去競選城市委員會。
digital|adj.|數位的|My cell phone has a built-in digital camera.|我的手機有內建的數位相機。
election|n.|選舉|Does he have a chance in winning the election?|他有機會贏得選舉嗎？
experiment|n.|實驗|That experiment was a failure.|實驗失敗了。
financial|adj.|財務的||
grass|n.|草|Some children are playing on the grass.|有些小孩在草地上玩。
mental|adj.|心理的|His trouble was chiefly mental.|他主要是心理的問題。
passenger|n.|乘客|The train was full of passengers.|火車裡擠滿了乘客。
pen|n.|筆|What have you done with my pen?|你把我的筆怎麼了？
rapid|adj.|迅速的|The development of the computer industry has been very rapid.|電腦產業的發展一日千里。
sixth|adj.|第六的||
thirty|num.|三十|It is thirty years since we married.|我們結婚已經有三十年了。
totally|adv.|完全地|He is not totally wrong.|他並不完全是錯的。
wedding|n.|婚禮|The wedding will take place on Saturday.|婚禮會在星期六舉行。
benefit|n.|好處、福利|Doing things in this way has no benefit.|這麼做沒什麼好處。
budget|n.|預算|We are traveling on a tight budget.|我們用少的預算旅行。
career|n.|職業生涯|She is certainly a career woman.|她真是個女強人。
click|v.|點擊|Did you hear the click?|你聽到了點擊聲嗎？
collect|v.|收集|I collect foreign coins.|我收集外國硬幣。
faith|n.|信念、信仰|A person without faith is frightening.|一個沒有信仰的人是可怕的。
generation|n.|世代|He's the leader of the next generation.|他是下一代人的領袖。
hearing|n.|聽力、聽證會|She looks happy on hearing the news.|當聽到這個消息她看起來高興。
introduce|v.|介紹|Let me introduce you to my parents.|讓我介紹我父母給你認識。
monitor|v.|監控||
regret|v.|後悔|I regret having said that to him.|我很後悔和他說了那番話。
spell|v.|拼字|How do you spell your family name?|你的姓怎麼拼？
target|n.|目標|No matter how low the target, always aim higher.|無事掘小，小事掘大。
tongue|n.|舌頭|A woman's strength is in her tongue.|女人的力量在她的舌頭。
understanding|n.|理解|It's good for our understanding of other cultures.|它有利於我們理解其他文化。
asleep|adj.|睡著的|While reading a book, I fell asleep.|我看書的時候睡著了。
coat|n.|外套、大衣|This coat is nice, but too expensive.|這件外套挺不錯，但是太貴了。
juice|n.|果汁|I would like fruit juice.|我想要果汁。
regard|v.|視為|They regarded him as the best doctor in town.|他們把他視為城裡最好的醫生。
agent|n.|代理人、特務|In case of an emergency, get in touch with my agent.|萬一有緊急情況，聯繫我的代理人。
apply|v.|申請、應用|In order to apply, you have to go in person.|要申請的話，你得親自去。
authority|n.|權力、當局|He submits to authority.|他向權力屈服。
basis|n.|基礎|Your theory has no scientific basis.|你的理論並沒有科學根據。
gain|v.|獲得|They tried very hard to gain an advantage over one another.|他們很努力地超過對方獲得優勢。
okay|adj.|可以的、還好的|It's okay to take it easy sometimes.|有時可以放輕鬆一下。
soul|n.|靈魂|Do you think animals have a soul?|你認為動物有靈魂嗎？
towards|prep.|朝向|I was very cold towards her.|我對她很冷淡。
adult|n.|成人|I need something for an adult.|我需要一些成人的東西。
artist|n.|藝術家|Not everybody can be an artist.|不是所有人都能當藝術家的。
chemistry|n.|化學|I majored in chemistry at the university.|我在大學主修化學。
cotton|n.|棉花|Someday I'll buy a cotton candy machine.|有一天我買了一台棉花糖機。
dozen|n.|一打|I finished buying a dozen eggs.|我把一打雞蛋買好了。
edition|n.|版本|Which is more complete, the first edition or the second?|第一還是第二的版本比較齊全？
institute|n.|學院、研究所|A new classroom building was built in our institute last year.|去年我們學院建了一個新教學樓。
knock|v.|敲|I heard a knock at the door.|我聽到了敲門聲。
professional|adj.|專業的|My son wants to become a professional golf player.|我的兒子想成為一個專業高爾夫球手。
strength|n.|力氣、優點|I don't have the strength to keep trying.|我沒力氣繼續嘗試了。
tennis|n.|網球|She used to play tennis on Sunday.|她以前在週日打網球。
twelve|num.|十二|There are twelve months in a year.|一年有十二個月。
wild|adj.|野生的|Wild animals live in the forest.|野生動物住在森林裡。
wolf|n.|狼|The boy said a wolf would come.|這個男孩說會來一條狼。
cast|n.|演員陣容、石膏|His leg was put in a cast.|他的腿打了石膏。
delicious|adj.|美味的|My father made me a delicious lunch.|我父親為我做了一頓美味的午餐。
extremely|adv.|極度地|Your clothes are extremely beautiful.|你的衣服太漂亮了。
firm|n.|公司|I feel happy in her firm.|在她的公司裡，我感覺很好。
handle|v.|處理|Let me handle this.|讓我來處理。
indeed|adv.|的確|Life is indeed a good thing.|生命確實是好的東西。
swing|v.|搖擺||
tail|n.|尾巴|A rabbit has long ears and a short tail.|兔子有長耳朵和短尾巴。
apart|adv.|分開|He is living apart from his wife.|他和老婆分居。
aware|adj.|意識到的|He was not aware of the danger.|他沒有意識到自己有危險。
brave|adj.|勇敢的|We know him to be a brave man.|我們知道他是個勇敢的人。
composition|n.|作文、組成|Your composition has a few mistakes.|你的作文有一些錯誤。
difficulty|n.|困難|I had difficulty working out the problem.|我在解決這個問題上有困難。
eastern|adj.|東方的||
function|n.|功能|The function of the brake is to stop the car.|剎車的功能是使車停下。
intention|n.|意圖|I made known my intentions to my parents.|我把我的意圖告訴了我父母。
knee|n.|膝蓋|I played with the baby on my knee.|我在膝蓋上跟嬰兒玩。
response|n.|回應|His response was contrary to our expectations.|他的回應出乎我們的意料。
shake|v.|搖晃|The buildings shook in the earthquake.|建築物在地震中搖晃。
shooting|n.|射擊、拍攝|The shooting started around noon.|拍攝是在中午十二時左右開始。
courage|n.|勇氣|You must build up your courage.|你一定要鼓起勇氣。
jacket|n.|夾克|This jacket is a little too big.|這件夾克有點太大了。
pound|n.|磅、英鎊|I bet five pounds on the horse.|我在這匹馬上押五英鎊的賭注。
purple|adj.|紫色的|My beautiful ballpoint pen is purple.|我漂亮的原子筆是紫色的。
underground|adj.|地下的|Where's the nearest underground station?|最近的地鐵站在哪裡？
concept|n.|概念|I really like the concept of this website.|我覺得這個網站的概念非常好。
host|n.|主人、主持人||
length|n.|長度|Her hair grew back to it's original length.|她的頭髮長回原來的長度了。
onto|prep.|到…之上|This child jumped onto the bed.|這個孩子跳上了床。
rare|adj.|稀有的|It's rare to meet nice people like you.|很少能見到像你那麼好的人。
recently|adv.|最近|It's been raining all the time recently.|最近經常下雨。
software|n.|軟體|My data-burning software is showing an error message.|我的刻錄軟體顯示了一個錯誤資訊。
tough|adj.|困難的、堅韌的||
balance|n.|平衡、餘額|I think there's a balance to be had.|我認為要保持平衡。
connection|n.|連接、關聯|There is no connection between them.|兩者沒有關聯。
dare|v.|敢|Dare you ask him about the accident?|你敢問他有關事故的問題嗎？
fellow|n.|夥伴、傢伙|Fred is a lazy fellow.|弗雷德是一個懶惰的傢伙。
laboratory|n.|實驗室||
mouse|n.|老鼠、滑鼠|The mouse ran into the hole.|這隻老鼠跑進洞裡。
net|n.|網子|He is using a fishing net to fish.|他在用漁網捕魚。
piano|n.|鋼琴|Who is the man playing the piano?|那個正在彈鋼琴的男人是誰？
praise|v.|稱讚|I cannot praise them too highly.|不管我怎麼稱讚他們，都不會過分。
relation|n.|關係|The timing of the announcement hurts the public relations of the police.|聲明的時間損害了警察的公共關係。
request|n.|請求|They granted his request.|他們批准了他的請求。
symbol|n.|象徵、符號|I don't know what this symbol stands for.|我不知道這個符號代表什麼意思。
toilet|n.|馬桶、廁所|I have to go to the toilet.|我需要去廁所。
aid|n.|援助|Doctor, please give this child first aid.|醫生，請給這孩子急救。
beauty|n.|美麗|She has an eye for beauty.|她有一雙美麗的眼睛。
billion|num.|十億|There's around 6 billion people in the world.|世界上的人口60億左右。
completely|adv.|完全地|To tell the truth, I completely forgot.|說實話，我完全忘了。
criminal|n.|罪犯|The police were able to find the criminal.|警方能夠找到罪犯。
despite|prep.|儘管|Despite his riches, he's not contented.|儘管他很富有，他還是不滿足。
file|n.|檔案|I forgot to save the file before switching off.|我關機前忘了存盤。
goodbye|int.|再見|He left the house without saying goodbye.|他沒說再見就離開了房子。
guide|n.|指南、導遊|I'll act as a guide for you.|我為你充當導遊。
individual|n.|個人|Each individual is different.|每個人都是不同的。
invite|v.|邀請|Thanks for the invite.|謝謝你的邀請。
previous|adj.|先前的|I met him on the previous day.|我前一天遇見了他。
region|n.|地區|Each time he escaped, he returned to this region.|他每次逃跑都回到這個地區。
responsibility|n.|責任|He has a strong sense of responsibility.|他有強烈的責任感。
roll|v.|滾動|That child is eating a roll.|那個孩子在吃麵包。
technical|adj.|技術的||
tiger|n.|老虎|This is not a tiger.|這不是老虎。
toy|n.|玩具|She bought a toy for her child.|她買了一個玩具給她的孩子。
treat|v.|對待、治療、請客|Today is my treat.|今天是我請客。
unique|adj.|獨特的|These flowers have a unique smell.|這些花有一種獨特的氣味。
variety|n.|多樣性、種類|We talked about a variety of topics.|我們談了各種話題。
violence|n.|暴力|Violence is the cancer of our society.|暴力是社會的癌症。
youth|n.|青春、年輕人|Youth has its own culture.|年輕人有自己的文化。
appreciate|v.|感激、欣賞|We really appreciate their effort.|我們真的感激他們的努力。
beef|n.|牛肉|Would you like some more beef?|你想再來些牛肉嗎？
candy|n.|糖果|She knows how to make candy.|她會做糖果。
center|n.|中心|Our school is in the center of the town.|我們學校在市中心。
contact|v.|聯絡|Have you been in contact with him recently?|你最近有沒有和他聯絡？
dialogue|n.|對話||
fifty|num.|五十|You only gave me fifty cents.|你只給了我五十美分。
forever|adv.|永遠|I want to be with you forever.|我想永遠跟你在一起。
furniture|n.|家具|There was no furniture in that room.|那個房間裡沒有家具。
injury|n.|受傷|Not all of the passengers escaped injury.|並非所有的乘客都免於受傷。
online|adj.|線上的|When will you be online?|你什麼時候會在線上？
positive|adj.|正面的、陽性的|I am positive that he is wrong.|我確定他是錯的。
reference|n.|參考|Anonymity or detailed reference are both fine.|不留名或詳細的參考什麼都可以。
relax|v.|放鬆|Take a deep breath and then relax.|深呼吸，然後放鬆。
religion|n.|宗教|In your view, can we judge other people's religion or not?|對你來說，我們可不可以評判別人的宗教？
succeed|v.|成功|Work harder if you plan to succeed.|如果你計劃要成功，就要更加努力地工作。
tale|n.|故事|This fairy tale is easy enough for a seven-year-old child to read.|這個童話故事很淺白，七歲的小孩也看得懂。
ton|n.|公噸||
web|n.|網、網路|Keep in touch with friends on the web at an Internet café.|在網吧用網路與朋友們保持聯繫。
absolutely|adv.|絕對、完全|It is absolutely impossible to do so.|絕對不可能這樣做的。
additional|adj.|額外的||
audience|n.|觀眾|The audience was very large.|觀眾人數龐大。
bay|n.|海灣||
description|n.|描述|The beauty of the scene was beyond description.|那裡的景色美得無法以筆墨形容。
exist|v.|存在|Men can not exist without air.|沒有空氣，人無法存在。
nuclear|adj.|核能的|We are in the age of nuclear energy.|我們身處核能時代。
port|n.|港口|Kobe is famous as a port city.|科比是一個著名的港口城市。
reduce|v.|減少|Reduce to pulp by boiling.|藉由煮沸以減少黏漿狀物質。
shoot|v.|射擊、拍攝|I will shoot him.|我要把他射下來。
significant|adj.|重大的、顯著的|As everyone knows, today is a very significant day for us.|大家知道，今天對我們來說是一個很有意義的日子。
spare|adj.|備用的|We have plenty of time to spare.|我們還剩下很多時間。
stranger|n.|陌生人|She started talking with a stranger.|她開始和一個陌生人交談。
stress|n.|壓力|I exercise to relieve stress.|我通過運動來緩解壓力。
assistant|n.|助理|He made me his own assistant.|他讓我做他的助理。
classic|adj.|經典的|Root beer is considered a classic American carbonated soft drink.|麥根沙士被視為一種經典的美式碳酸飲品。
emergency|n.|緊急情況|In case of emergency, call the police.|在緊急情況下，打電話報警。
episode|n.|一集、事件||
failure|n.|失敗|He is to blame for the failure.|失敗的責任在他。
favorite|adj.|最喜歡的|What's your favorite season of the year?|一年之中，你最喜歡哪個季節？
fuel|n.|燃料|This heating equipment uses diesel as fuel.|這個取暖裝置用柴油作為燃料。
initial|adj.|最初的||
passage|n.|段落、通道|This is the passage to the sea.|這是通往大海的通道。
session|n.|會議、一段時間||
upper|adj.|上面的||
valley|n.|山谷|A beautiful valley lies behind the hill.|小山後面有個美麗的山谷。
willing|adj.|願意的|I am willing to take your offer.|我願意接受你的報價。
zone|n.|區域|That's a no-entry zone.|那一帶是禁區。
alternative|n.|替代方案||
autumn|n.|秋天|Which do you like better, spring or autumn?|春天和秋天，你更喜歡哪個？
bear|v.|忍受|I can not bear this noise any more.|我無法再忍受那噪音了。
breathe|v.|呼吸|I want to breathe some fresh air.|我想呼吸一下新鮮空氣。
climate|n.|氣候|What's the climate there like?|那裡的氣候怎麼樣？
definitely|adv.|肯定地|He'll definitely go to the U.S.|他肯定要去美國。
exam|n.|考試|I made several mistakes in the exam.|在這次考試中我犯了幾個錯誤。
examination|n.|考試、檢查|He is sure of passing the examination.|他很確信他可以通過考試。
menu|n.|菜單、選單|Can I have the menu again, please?|麻煩讓我再看看菜單好嗎？
mix|v.|混合|Oil and water don't mix.|油和水不能混合。
particularly|adv.|特別地|This new word is particularly important for us.|這些生詞對我們特別重要。
purchase|v.|購買|They are saving their money for the purchase of a house.|他們在儲錢買房子。
remove|v.|移除||
vice|n.|惡習||
beer|n.|啤酒|Could I have another glass of beer?|我可以再喝一杯啤酒嗎？
border|n.|邊界|This is a small border town.|這是一座邊境小城。
claim|v.|聲稱|Masaru claims that he is innocent.|勝聲稱他是無辜的。
command|n.|命令|I learned to use a command block today.|我今天學會用命令方塊了。
crew|n.|全體船員、工作人員|Modern ships only need a small crew.|現代船隻只需要一小組的船員。
crowd|n.|人群|They made their way through the crowd.|他們從人群中擠過去了。
generally|adv.|一般來說|Generally speaking, women live longer than men.|一般來說，女人活得比男人久。
global|adj.|全球的|As global warming increases, sea levels get higher and higher.|海面隨著全球變暖的加劇而越來越高。
intelligence|n.|智力、情報||
limit|n.|限制|Even jokes have a limit.|連笑話也有限制。
lion|n.|獅子|I was surprised to see a lion.|我很驚訝竟然看到了獅子。
lonely|adj.|寂寞的|I feel very lonely these days.|我最近很寂寞。
opportunity|n.|機會|We made the most of the opportunity.|我們盡力地利用了這個機會。
poem|n.|詩|This poem was written last night.|這首詩是昨晚寫的。
profit|n.|利潤||
seventh|adj.|第七的|India is the seventh largest country in the world.|印度是世界第七大的國家。
suit|n.|西裝|I made his son a new suit.|我給他的兒子做了一套新西裝。
appearance|n.|外表、出現|His sudden appearance surprised us all.|他的突然出現，讓我們都感到驚訝。
contract|n.|合約|They made him sign the contract.|他們讓他簽約了。
debt|n.|債務|I must repay the debt.|我必須償還債務。
grandfather|n.|祖父、外公|My grandfather usually eats breakfast at six.|我的祖父通常在六點鐘吃早餐。
habit|n.|習慣|Keeping a diary is a good habit.|寫日記是一個好習慣。
image|n.|影像、形象|He completely destroyed the image of the country.|他們完全損壞了國家的形象。
lazy|adj.|懶惰的|He is very hard on lazy people.|他對懶惰的人很嚴厲。
minimum|n.|最低限度||
native|adj.|本地的、母語的|English is not my native language.|英語不是我的母語。
ray|n.|光線|The x-ray showed two broken fingers.|X光片顯示兩根手指斷了。
robot|n.|機器人|The robot went out of control.|這個機器人失控了。
seriously|adv.|認真地、嚴重地|His little brother takes studying very seriously.|他的弟弟很認真學習。
shoe|n.|鞋子|You must take off your shoes here.|在這裡，你一定要脫掉鞋子。
supreme|adj.|最高的|Cyber activists want to meet with the Supreme Leader.|網路積極分子想跟最高領袖見面。
user|n.|使用者|Would you like to become a trusted user?|你要不要成為可信賴用戶？
brush|v.|刷|It's already time to brush your teeth!|這已經是你該刷牙的時間了。
photograph|n.|照片|My grandfather's photograph is on the wall.|我祖父的照片在牆上掛著。
rubber|n.|橡膠|Rubber is not hard: it gives way to pressure.|橡皮不硬，在壓力下會變形。
snake|n.|蛇|The year of the snake has begun.|蛇年開始了。
strict|adj.|嚴格的|There is no need to be so strict.|用不著這麼嚴格。
suggestion|n.|建議|What do you think of his suggestion?|你覺得他的建議怎樣？
download|v.|下載|If you do not have this program, you can download it now.|假如你沒有這個程序，你現在就可以去下載。
ending|n.|結局|This story has a sad ending.|這個故事有一個悲慘的結局。
flow|v.|流動||
illegal|adj.|違法的|It's illegal to park your car here.|把車停在這裡是違法的。
shopping|n.|購物|If you have time, let's go shopping.|要是你有空的話，我們就去購物吧。
stock|n.|庫存、股票|Stock prices plunged to a record low.|股票價格跌至歷史新低。
transport|n.|運輸|This truck transports fresh food from Aomori to Tokyo.|這輛卡車從青森運輸新鮮食品到東京。
appeal|v.|吸引、呼籲|We made an appeal for support.|我們提出了請求支持的呼籲。
appropriate|adj.|適當的|Local people can give appropriate advice.|當地人可以給予適切的建議。
climb|v.|爬|We are going to climb that mountain.|我們將要去爬那座山。
commercial|n.|廣告||
dig|v.|挖|You are always digging at me about my clothes.|你總是挖苦我的著裝。
entry|n.|進入、參賽作品||
fever|n.|發燒|I had a little fever this morning.|今天上午我有一點兒發燒。
handsome|adj.|英俊的|She said that he was handsome.|她說他很英俊。
impact|n.|衝擊、影響|They have no impact on the environment.|它們對環境一點都沒有影響。
lawyer|n.|律師|His son wants to be a lawyer.|他兒子想當律師。
leaf|n.|葉子|Meg found a four leaf clover.|梅格發現了四片葉子的三葉草。
multiple|adj.|多重的||
platform|n.|平台、月台|The train for Cambridge leaves from Platform 5.|前往劍橋的列車將於五號月台開出。
pleasant|adj.|令人愉快的|I had a pleasant dream last night.|我昨晚作了一個好夢。
schedule|n.|時間表、行程|What's your schedule for tomorrow?|你明天的行程安排是什麼？
scientific|adj.|科學的|There is no scientific basis for these claims.|這些主張沒有科學的根據。
abuse|v.|濫用、虐待|We can only abuse of things that are good.|我們只能濫用善良的。
bitter|adj.|苦的|Good medicine is bitter to the mouth.|良藥苦口。
candidate|n.|候選人|He was the strongest candidate for the position.|他是那個職位最有希望的候選人。
cannot|aux.|不能|As I am busy, I cannot go.|我很忙，所以我不能去了。
clever|adj.|聰明的|She is as clever as she is beautiful.|她不但漂亮，而且聰明。
color|n.|顏色|What color do you think she likes?|你認為她喜歡什麼顏色？
commission|n.|佣金、委員會|How much is the commission?|手續費是多少？
concern|n.|關心、擔憂|My primary concern is your safety.|我最關心的是你的安全。
dish|n.|盤子、菜餚|My job is to wash dishes.|我的工作是洗盤子。
duck|n.|鴨子|It looks like a duck.|它看起來像一隻鴨子。
pack|v.|打包|She helped me pack my suitcase.|她幫我打包我的手提箱。
perform|v.|表演、執行|There, pandas have been trained to perform dozens of items.|在那裡，人們把熊貓訓練得能表演許多節目。
scientist|n.|科學家|You will never become a computer scientist.|你永遠也成為不了電腦科學家。
strike|v.|打擊、罷工|They already called off the strike.|他們已經取消了罷工。
studio|n.|工作室||
swim|v.|游泳|Your sister cannot swim well, can she?|你的姐姐游泳得不好，是不是？
actor|n.|演員|I have never heard of this actor.|我從沒聽說過這個演員。
advance|v.|前進|Our plans are to advance toward the city.|我們的計劃是向都市前進。
apartment|n.|公寓|My apartment is on the fourth floor.|我的公寓在四樓。
chain|n.|鏈子、連鎖店||
chapter|n.|章節|We will deal with this problem in Chapter Three.|我們在第三章討論這個問題。
communicate|v.|溝通|Pilots communicate with the airport by radio.|飛行員用無線電與機場溝通。
congress|n.|國會||
depend|v.|依靠、取決於|You may depend on him to help you.|你或許可以依靠他來幫助你。
directly|adv.|直接地|I got the information from him directly.|我直接從他那裡得到訊息。
eighth|adj.|第八的|Neptune is the eighth planet of the solar system.|海王星是太陽系第八個行星。
equal|adj.|相等的、平等的|All men are equal under the law.|法律之前人人平等。
finance|n.|財務、金融|He claimed to be an expert in finance.|他自稱為金融專家。
forty|num.|四十|There are forty students in our class.|我們班有四十個學生。
identity|n.|身分||
journey|n.|旅程|Life is often compared to a journey.|我們常常把人生比作一場旅程。
measure|v.|測量|Measure thrice, cut once.|三次測量，一次切除。
overall|adj.|整體的||
prisoner|n.|囚犯|The prisoner was brought before a judge.|這個囚犯被帶到法官面前。
split|v.|分開、分攤|Your turn to split!|到你切了！
tourist|n.|觀光客|The tourists were fascinated with the exquisite scenery.|觀光客被獨特的景緻所吸引。
urban|adj.|都市的|Traffic is a major urban problem.|交通是都市的一個主要問題。
August|n.|八月|We went camping in August.|我們八月去了露營。
beside|prep.|在…旁邊|What he said was beside the point.|他說的話跑題了。
coin|n.|硬幣|Do I need to put a coin in first?|我需要先放一枚硬幣嗎？
pie|n.|派|I made an apple pie for you.|我做了一個蘋果派給你。
sheep|n.|綿羊|Draw me a sheep.|給我畫只綿羊。
taxi|n.|計程車|She went to the museum by taxi.|她搭計程車去博物館了。
aircraft|n.|飛機、飛行器||
approximately|adv.|大約|Approximately thirty young people attended.|約有三十個年輕人到了。
argument|n.|爭論、論點|I saw Tom having an argument with Mary.|我見湯姆跟瑪麗爭論。
conflict|n.|衝突|There are often border conflicts between these two countries.|這兩個國家經常發生邊境衝突。
damn|int.|該死||
debate|n.|辯論|I believe that the debate should be carried on.|我相信辯論會繼續進行。
effective|adj.|有效的|This is a fast and effective way of communication.|這是快速且有效的交流方式。
escape|v.|逃脫|They gave him a chance to escape.|他們給了他逃脫的機會。
fault|n.|過錯、故障|They told me it was your fault.|他們告訴我這是你的錯。
highly|adv.|高度地、非常|This is a highly developed civilisation.|這是一個高度發展的文明。
properly|adv.|適當地|Are you brushing your teeth properly?|你正確地刷牙嗎？
pure|adj.|純的|This apple juice is pure.|這個蘋果汁是純的。
secure|adj.|安全的|I feel secure with him.|我和他在一起時很有安全感。
talent|n.|才能、天賦|She is very proud of her talent.|她對自己的才能很自豪。
blame|v.|責怪|He only blames other people, and never himself.|他只是責怪別人，從不自責。
cancel|v.|取消|Should I cancel the call?|我該取消通話嗎？
ceiling|n.|天花板|There's a big fly on the ceiling.|有一隻大蒼蠅在天花板上。
currently|adv.|目前|He and his sisters are currently living in Tokyo.|他和他的姐妹們目前都住在東京。
determine|v.|決定、查明|Young children cannot determine what is right and what is wrong.|小孩子不能判斷什麼是對的，什麼是錯的。
examine|v.|檢查|The doctor is examining the foot.|醫生在檢查腳。
false|adj.|錯誤的、假的|The truth is that nothing is totally true or false.|真相是沒有什麼完全正確或錯誤。
ministry|n.|（政府的）部||
novel|n.|小說|Yesterday, he read the most interesting novel.|他昨天看了一部最有趣的小說。
obvious|adj.|明顯的|It seems obvious that he is sick.|似乎很明顯他病了。
responsible|adj.|負責任的|I'm not responsible for what Tom did.|我不必對湯姆所做的事負責任。
soap|n.|肥皂|They wash their hands with soap.|他們用肥皂洗手。
stadium|n.|體育場|There were lots of people in the stadium.|體育場裡人山人海。
worried|adj.|擔心的|I was worried about his health.|我擔心他的健康。
champion|n.|冠軍|Everyone is anxious to know what has become of the former champion.|大家都渴望知道前冠軍得主發生了什麼。
cinema|n.|電影院|I want to go to the cinema.|我想去電影院。
cream|n.|鮮奶油、乳霜|I put some cream in my coffee.|我在我的咖啡裡放了一些奶油。
economy|n.|經濟|I hope the economy picks up soon.|我希望經濟很快復甦起來。
editor|n.|編輯|You don't want to be an editor?|你不想做編輯？
executive|n.|主管|One must be an executive in some company.|我們在任何公司都應該是執行者。
grammar|n.|文法|Your grammar is better than your breath.|你的文法比你的呼吸好。
kingdom|n.|王國|Why are you visiting the United Kingdom?|你為何走訪英國？
literature|n.|文學|He majored in literature at the university.|他在大學主修文學。
mission|n.|任務|I am charged with an important mission.|我身負一個重要的任務。
opposite|adj.|相反的、對面的|The result is opposite to what we expected.|結果與我們預期的相反。
rat|n.|老鼠|The cat ate the rat.|貓吃了老鼠。
shine|v.|發光|He talked with his eyes shining.|他雙眼發光地說著。
signal|n.|信號|He gave us the signal to begin.|他給了我們信號讓我們開始。
struggle|v.|掙扎、奮鬥|I struggle for my family.|我為我家人奮鬥。
theme|n.|主題|What is the theme of his latest novel?|他最後一本小說的主題是什麼？
treasure|n.|寶藏|It happened that he found the treasure.|他碰巧發現了寶藏。
unfortunately|adv.|不幸地|Unfortunately the telephone was out of order.|不幸的是電話壞了。
wave|n.|波浪|Waves crashing against the coast.|波浪拍打著海岸。
alcohol|n.|酒精|I could smell the alcohol on his breath.|我能聞到他呼吸中的酒精味。
aunt|n.|阿姨、姑姑|My aunt sent me a birthday present.|我阿姨送了我一個生日禮物。
customer|n.|顧客|The customer is always right.|顧客永遠是對的。
desire|n.|渴望|She is the woman of my desires.|她是我所渴望的女人。
draft|n.|草稿|I am writing a draft of the speech.|我在寫演講的草稿。
familiar|adj.|熟悉的|I am familiar with the author's name.|我對這位作者的名字很熟悉。
gentleman|n.|紳士|I know that gentleman only by name.|我只知道那個紳士的名字。
guilty|adj.|有罪的、內疚的|You make me feel so guilty.|你讓我感到很內疚。
location|n.|位置|Give me your location.|給我你的位置。
medium|adj.|中等的|You only need a medium size.|您只要中號就夠了。
ours|pron.|我們的（東西）|Your team is stronger than ours.|你們的隊伍比我們的強。
recommend|v.|推薦|I cannot recommend her as a secretary.|我不能推薦她作秘書。
relevant|adj.|相關的|Comments must be relevant to the topic.|評論要與主題相關。
seek|v.|尋求|Perhaps you will seek his aid.|你也許要尋求他的幫助。
shy|adj.|害羞的|He is too shy to talk to girls.|他很害羞，都不敢和女孩子說話。
unable|adj.|不能的|Yoko is unable to buy a computer.|洋子不能買電腦。
upset|adj.|難過的、不高興的|I know you're upset.|我知道你難過。
classroom|n.|教室|He's still here in the classroom studying.|他仍然還在教室裡學習。
farmer|n.|農夫|But the farmer smiled at him.|但是農夫對他笑了。
mathematics|n.|數學|We had an examination in mathematics today.|今天，我們有一個數學的考試。
salad|n.|沙拉|Would you like a little more salad?|請問您要多來點兒沙拉嗎？
soup|n.|湯|There's too much salt in this soup.|這湯裡鹽放多了。
bomb|n.|炸彈||
cycle|n.|週期、循環|Usually I cycle or get the bus to work.|我通常騎腳踏車或乘公車去上班。
entertainment|n.|娛樂|She just bought two entertainment magazines.|她剛剛買了兩本娛樂雜誌。
extreme|adj.|極端的|Regarding education, he has extreme opinions.|關於教育，他持極端意見。
goods|n.|商品|Their goods are of the highest quality.|他們的貨品有著最高的品質。
maximum|n.|最大值|Note that the maximum doesn't always exist.|注意，最大值不總是存在的。
painting|n.|畫作|This is the picture of his own painting.|這是一幅他自己畫的畫。
prior|adj.|先前的||
republic|n.|共和國|The United States is a republic.|美國是一個共和國。
reserve|v.|預訂、保留|I'd like to reserve a single room.|我想預訂一間單人房。
species|n.|物種|There are many endangered species.|有許多瀕危物種。
statistics|n.|統計|The aviation expert analyzed the statistics in detail.|航空專家詳細分析了統計數據。
switch|n.|開關|She groped for the light switch in the dark.|她摸黑摸不到燈的開關。
accent|n.|口音|What accent have I got?|我有什麼口音？
affect|v.|影響|An increase in the number of cars will affect the urban environment.|車輛增多會影響到城市的環境。
aside|adv.|在旁邊|Joking aside, how are things going?|玩笑歸玩笑，事情進展得怎麼樣了？
assistance|n.|協助|Do you need our assistance?|你需要我們的協助嗎？
awake|adj.|醒著的|Why are you awake?|你為什麼醒著？
bond|n.|債券、連結||
corporation|n.|大公司||
cow|n.|母牛|There is a cow in the village.|村裡有一頭母牛。
deserve|v.|應得|You deserve to succeed.|你的成功是應得的。
fifteen|num.|十五|My father is only fifteen years old.|我爸爸只有十五歲。
grandmother|n.|祖母、外婆|She was brought up by her grandmother.|她是由她的祖母帶大的。
hurry|v.|趕快|I ran away in a hurry.|我趕快跑走了。
instruction|n.|指示|He gave me precise instructions to do the job.|他給我的工作作出了明確指示。
investment|n.|投資|In our opinion, solar panels are a good investment.|在我們看來，太陽能電池是一項很好的投資。
pig|n.|豬|I used to eat like a pig.|我曾經像豬一樣吃。
reasonable|adj.|合理的|He is reasonable in his demands.|他的要求很合理。
register|v.|登記、註冊|You need to register by Monday.|你需要在星期一前註冊。
solution|n.|解決辦法、溶液|She thought of a good solution.|她想到了一個好的解決辦法。
stairs|n.|樓梯|My house has two flights of stairs.|我的房子有兩座樓梯。
structure|n.|結構|The structure of the brain is complicated.|頭腦的結構很複雜。
typical|adj.|典型的|This is typical.|這是典型的。
universe|n.|宇宙|How was the universe formed?|宇宙是怎樣形成的？
warning|n.|警告|I warned him, but he ignored the warning.|我警告過他，但他不理會警告。
zoo|n.|動物園|Let's take the children to the zoo.|讓我們帶孩子們去動物園。
admit|v.|承認|You are honest to admit your mistake.|你很誠實地承認了你的錯誤。
attitude|n.|態度|He has the opposite attitude to me.|她的態度是反對我。
branch|n.|樹枝、分公司|I cut a branch from the tree.|我從樹上砍下了一根樹枝。
critical|adj.|批評的、關鍵的|I can't understand why you are so critical of him.|我不明白為什麼你這麼批評他。
drawing|n.|圖畫|Thank you for drawing a bird for me.|謝謝你為我畫鳥。
homework|n.|家庭作業|This homework is difficult for me.|這個家庭作業對我來說很困難。
independence|n.|獨立|India gained independence from Britain in 1947.|印度於1947年脫離英國獲得獨立。
load|v.|裝載、載入|This truck has a maximum load of 5 tons.|這輛卡車最大的載重量是5噸。
mostly|adv.|大多|Tom mostly kept to himself.|湯姆大多一個人獨處。
plot|n.|情節|Plot is important!|策劃很重要。
possibility|n.|可能性|He is exploring the possibility of all escapes.|他探索一切逃走的可能性。
previously|adv.|先前|Previously people believed the earth was flat.|以前的人以為地球是平的。
random|adj.|隨機的|Why are people always called Tom in random sentences?|為什麼隨機句子中的人總是叫湯姆？
realize|v.|意識到|The day will come when you will realize it.|有一天你會意識到它。
rent|v.|租|You should pay your rent in advance.|你應該提前付租金。
replace|v.|取代|Do you think that e-books will replace paper books?|你認為電子書會取代紙質書嗎？
represent|v.|代表|The blue lines on the map represent rivers.|地圖上的藍線代表河流。
sandwich|n.|三明治|What kind of sandwich do you want?|你要什麼樣的三明治？
scale|n.|規模、刻度|It seems the rural area will be developed on a large scale.|農村好像要大規模發展了。
academic|adj.|學術的|Academic fraud is more common than you might think.|學術造假比你想象的普遍。
academy|n.|學院||
assume|v.|假定|Let's assume that'll happen.|讓我們假定那會發生。
bunch|n.|一束、一群|He dropped a bunch of hard tasks on me.|他把那麼難做的活兒丟給我。
category|n.|類別||
chat|v.|聊天|They are having a chat.|他們正在聊天。
chemical|n.|化學物質|This trash bag does not contain any dangerous chemicals.|這個垃圾袋不含任何有害化學物質。
cruel|adj.|殘忍的|That's very cruel.|太殘忍了。
diet|n.|飲食|It's important to follow a strict diet.|重要的是要遵循嚴格的飲食控制。
divide|v.|分割、除|Six divided by two is three.|六除以二得三。
eleven|num.|十一|You’ve had eleven bottles of beer!|你喝了十一瓶啤酒了！
estate|n.|地產||
fashion|n.|時尚|She knows a lot about the latest fashions.|她很瞭解最新的時尚趨勢。
feature|n.|特色、功能||
fund|n.|基金|He was arrested for abusing public funds.|他因濫用公共基金而被捕。
ham|n.|火腿|I think you should eat a ham sandwich.|我認為你該吃火腿三明治。
mess|n.|混亂|The situation in Kyrgyzstan is a real mess.|吉爾吉斯斯坦的情況十分混亂。
navy|n.|海軍|I went into the navy.|我加入了海軍。
permanent|adj.|永久的|Please give me your permanent address.|請給我你的永久地址。
personally|adv.|就個人而言||
prefer|v.|比較喜歡|Which do you prefer, tea or coffee?|你比較喜歡哪一個，茶還是咖啡？
representative|n.|代表|He attended the meeting as the company representative.|他代表我們公司出席了會議。
sexual|adj.|性的||
storage|n.|儲存||
tank|n.|水槽、坦克|The fuel tank in the car is full.|汽車油箱是滿的。
tend|v.|傾向|Women tend to live longer than men.|女人往往比男人活得更長。
tight|adj.|緊的|She's wearing tights.|她穿緊身褲。
unlike|prep.|不像|It's unlike him to get so angry.|這麼生氣不像他。
weekly|adj.|每週的||
sales|n.|銷售額|Who's in charge of the sales section?|誰負責銷售部門？
drum|n.|鼓|I sent this drum to my father.|我送了個長鼓給我父親。
freeze|v.|結冰、冷凍|It may freeze next week.|下週可能會結冰。
grandma|n.|奶奶、外婆|Sometimes, Grandma is more dangerous than the KGB.|有時候外婆比克格勃還危險。
keyboard|n.|鍵盤|The Swiss keyboard doesn't have a ß.|瑞士的鍵盤沒有「ß」這個符號。
noon|n.|中午|You are at home today noon time.|今天中午你在家。
potato|n.|馬鈴薯|Medium-rare and a potato, please.|麻煩牛排三分熟和一份馬鈴薯。
silk|n.|絲綢|Silk is very precious.|絲綢是很珍貴的。
stamp|n.|郵票、印章|I need to get a stamp.|我需要一張郵票。
button|n.|按鈕、鈕扣|You have only to push the button.|您只要按下按鈕就行了。
constitution|n.|憲法|Freedom of thought is guaranteed by the constitution.|思想自由為憲法所保障。
counter|n.|櫃檯|There are also lots of counters over there.|還有那邊櫃檯裡也有很多呢。
expert|n.|專家|He is an expert at fishing.|他是個釣魚專家。
foundation|n.|基礎、基金會|Mathematics are the foundation of all sciences.|數學是所有科學的基礎。
golf|n.|高爾夫球|Is there a golf course near here?|這裡附近有沒有高爾夫球場？
importance|n.|重要性|He placed emphasis on the importance of education.|他強調了教育的重要性。
latter|adj.|後者的||
pattern|n.|圖案、模式|I noticed a pattern.|我注意到一個圖案。
personnel|n.|全體人員||
pregnant|adj.|懷孕的|She's completely sure that she's not pregnant.|她很確定她沒懷孕。
premier|n.|總理||
prime|adj.|首要的|He is the prime minister of this country.|他是這個國家的總理。
promote|v.|促進、晉升|She was promoted.|她晉升了。
revolution|n.|革命|The revolution has brought about many changes.|這場革命已經帶來了很多改變。
severe|adj.|嚴重的|Japan is confronted with severe economic problems.|日本正面臨著嚴重的經濟問題。
tournament|n.|錦標賽|We have to win seven times in a row to win this tournament.|我們要連勝七局，才能在這場錦標賽中奪得冠軍。
turkey|n.|火雞|This turkey tastes good.|這隻火雞味道很好。
victim|n.|受害者|She is the victim of this incident.|她是這件事的受害者。
arrest|v.|逮捕|She was arrested by the police.|她被警方逮捕了。
attend|v.|參加|I am willing to attend the meeting.|我願意參加這場會議。
ban|v.|禁止|We should ban advertising aimed towards children.|我們應該禁止針對兒童的廣告。
brilliant|adj.|傑出的|How can one achieve such brilliant results?|這樣輝煌的成績，是如何取得的？
carbon|n.|碳|Trees give off oxygen and absorb carbon dioxide.|樹木排出氧氣，吸收二氧化碳。
crash|v.|撞毀、當機|The plane crash was only last week.|上個星期這架飛機墜毀了。
deliver|v.|遞送|We can deliver within a week.|一週時間內，我們就可以送貨。
depth|n.|深度|What is the depth of the lake?|這個湖有多深？
electronic|adj.|電子的|The first electronic computer was produced in our country in 1941.|我們的國家1941年設計了第一台電子電腦。
engineering|n.|工程學||
error|n.|錯誤|Correct the errors if there are any.|如有錯誤，請改正。
existence|n.|存在||
expression|n.|表達、表情|He saw my expression change.|他看到我臉色變了。
manner|n.|方式、禮貌|It's bad manners to point at people.|用手指點別人不禮貌。
nearby|adj.|附近的|Excuse me, is there a toilet nearby?|請問這兒附近有沒有廁所？
obviously|adv.|顯然|Someone is obviously telling a lie.|顯然有人在撒謊。
option|n.|選項|You only have two options.|你只有兩個選項。
origin|n.|起源|This word is also French in origin.|這個字也是由法語衍生出來的。
quickly|adv.|快速地|The news quickly spread.|消息快速地傳了開去。
relief|n.|放心、緩解||
roof|n.|屋頂|The roof was damaged by the storm.|屋頂被暴風雨損壞了。
tip|n.|小費、訣竅|Did you leave a tip?|你們給了小費嗎？
absolute|adj.|絕對的|I have absolute trust in you.|我絕對信任你。
advise|v.|建議、勸告|I advise you to change clothes.|我建議你換衣服。
bee|n.|蜜蜂|You are always as busy as a bee.|你總是跟蜜蜂一樣地忙碌。
bet|v.|打賭|I bet he will get mad.|我打賭他會生氣。
calm|adj.|冷靜的|Calm down and explain it from the beginning.|你冷靜下來，從頭開始跟我說。
constant|adj.|持續的|Change is the only constant.|凡事都會改變。
diary|n.|日記|She has kept a diary for 3 years.|她已經寫了三年的日記。
empire|n.|帝國|They increased the territory of the empire.|他們擴闊了帝國的領土。
heavily|adv.|沉重地、大量地|It has been raining heavily for three hours.|下了三小時大雨。
incident|n.|事件|He backed us up during that incident.|他在那個事件期間支持我們。
jeans|n.|牛仔褲|I got a hole in my jeans.|我的牛仔褲破了一個洞。
negative|adj.|負面的、陰性的|Having a competitive mentality can give rise to negative emotions.|攀比心理會讓人產生負面情緒。
quit|v.|放棄、辭職|Why did you quit?|你為什麼辭職？
servant|n.|僕人|Even his servants despised him.|連他的僕人都鄙視他。
worldwide|adj.|全世界的||
anniversary|n.|週年紀念|Anniversaries are important.|週年紀念很重要。
attractive|adj.|有吸引力的|I think Mary is very attractive.|我認為瑪麗很有吸引力。
broad|adj.|寬廣的|Broad safety measures were put into effect.|廣泛的安全措施實施了。
elephant|n.|大象|An elephant has a long nose.|大象有長鼻子。
motor|n.|馬達|The number of motor vehicles in the city has increased.|城市裡的機動車數量增加了。
pale|adj.|蒼白的|He's pale because he's sick.|他病了，所以臉色顯得蒼白。
raw|adj.|生的、未加工的|Are there dogs that eat raw fish?|有吃生魚的狗嗎？
reform|n.|改革|I am against political reform.|我反對政治改革。
respond|v.|回應|Our bodies respond to our feelings.|我們的身體會對我們的感情做出反應。
solar|adj.|太陽的|The problem is that solar energy costs too much.|問題是，太陽能太貴了。
suffering|n.|痛苦|My father is suffering from a cold.|我父親感冒了。
tooth|n.|牙齒|You have something stuck in your teeth.|牙齒卡了點東西。
unknown|adj.|未知的|Fear comes from the unknown.|恐懼來源於未知。
van|n.|廂型車|That red car hit the blue van.|那輛紅色的汽車撞到了藍色的卡車。
basket|n.|籃子|There is a basket under the table.|桌子底下有一個籃子。
ink|n.|墨水|The sale prices are written in red ink.|售價用紅墨水寫。
monkey|n.|猴子|The monkey's bottom is not staying still.|猴子屁股坐不住。
motorcycle|n.|機車|I wish I could buy a motorcycle.|但願我能買一輛摩托車。
ninth|adj.|第九的||
penny|n.|一分錢|A penny saved is a penny earned.|省下了一分錢，就等於賺了一分錢。
shorts|n.|短褲|Khaki shorts with cargo pockets do not make you an adventurer.|有外口袋的卡其短褲不能把你變成冒險家。
sunny|adj.|晴朗的|The feeling of the first time is like sunny.|這是初次的感覺，好像天空般晴朗。
battery|n.|電池|This battery is going to run out.|這電池快要沒電了。
brief|adj.|簡短的|He gave his reasons in brief.|他簡單地闡述了他的理由。
conduct|v.|進行、實施|They conducted a series of experiments under zero gravity.|他們在無重力狀態下進行了一連串的實驗。
decade|n.|十年|We have experienced many changes over the last decade.|我們最近十年經歷了很多變化。
destroy|v.|摧毀|If you want to be free, destroy your television set.|你想成為自由就摧毀你的電視。
fantasy|n.|幻想|Reality and fantasy are hard to distinguish.|現實和幻想是很難區分的。
immediate|adj.|立即的|They needed to make a decision - an immediate decision.|需要決定，即刻作出決定。
journal|n.|期刊、日誌|My dad keeps a journal every day.|我爸爸每天都記日記。
leadership|n.|領導力||
possibly|adv.|可能地|My father will possibly come on the next train.|我父親可能會乘下一列火車來。
singer|n.|歌手|Many a young girl likes the singer.|許多年輕女孩喜歡這個歌手。
smoking|n.|抽菸||
steam|n.|蒸氣|Steam is coming out of the engine.|蒸汽從發動機冒了出來。
survive|v.|存活|Without water, we can not survive.|沒有水，我們無法生存。
witness|n.|目擊者、證人|Have you ever served as a witness in a court case?|你曾是一宗司法案件的證人？
ad|n.|廣告||
aim|v.|瞄準、致力於|He aimed, but missed.|他瞄準了，卻沒命中。
cheat|v.|作弊、欺騙|It is wrong to cheat at cards.|玩牌作弊是錯誤的。
cheer|v.|歡呼|The situation is improving, so cheer up!|情況正在改善，所以振作起來！
childhood|n.|童年|This song reminds me of my childhood.|這首歌勾起了我童年的回憶。
comedy|n.|喜劇|We were all amused with the comedy.|我們都被這出喜劇逗樂了。
defeat|v.|擊敗|To those who would tear the world down: we will defeat you.|那些想要顛覆這個世界的人們，我們將擊敗你們。
doll|n.|洋娃娃|My sister is playing with a doll.|我妹妹正在玩洋娃娃。
elder|adj.|年長的|My elder brother finished his homework very quickly.|我哥哥很快就把功課做完了。
exact|adj.|精確的|Can you explain the exact meaning of this word?|你能否說出這個詞的精確意思？
fee|n.|費用|What's the daily fee?|每天費用多少？
musical|adj.|音樂的|Musical talent can be developed if it's properly trained.|如果訓練得當的話，音樂才能是可以培養出來的。
rope|n.|繩子|I let go of the rope.|我放開了繩子。
shout|v.|大叫|I heard someone shout outside the window.|我聽到窗外有人大叫。
suspect|v.|懷疑|We suspect him of telling a lie.|我們懷疑他在說謊。
swear|v.|發誓|I could swear there's something inside this box.|我能發誓這箱子裡有東西。
trend|n.|趨勢||
valuable|adj.|有價值的|Real friendship is more valuable than money.|真正的友誼比金錢更有價值。
volume|n.|音量、體積|Could you turn the volume down?|你可以把音量調低一點嗎？
contain|v.|包含|What does it contain?|它包含了什麼？
document|n.|文件|He was forced to sign the document.|他被迫在文件上簽字。
fairly|adv.|相當地|It's fairly warm today.|今天相當暖和。
frank|adj.|坦白的|Let's be frank in this question.|咱們一起坦誠地談談這個問題吧。
graduate|v.|畢業|When did you graduate from high school?|你什麼時候中學畢業？
investigation|n.|調查|The investigation is under way.|相關調查正在進行中。
lamp|n.|檯燈|He hung a lamp from the ceiling.|他把一盞燈掛在了天花板上。
operate|v.|操作|Do you know how to operate a computer?|你知道怎麼操作電腦嗎？
outstanding|adj.|傑出的|We express our gratitude for Mr Smith's outstanding, challenging speech.|我們對史密斯先生傑出的，給人啟發的講話表示感激。
passport|n.|護照|Will you show me your passport, please?|能否請您給我看一下您的護照？
permission|n.|許可|We got permission to park here.|我們有在這裡停車的許可。
rabbit|n.|兔子|That cloud looks like a rabbit to me.|那朵雲對我來說像一隻兔子。
rid|v.|擺脫|You must rid yourself of bad habits.|你該擺脫你的壞習慣。
slightly|adv.|稍微|You may be right, but we have a slightly different opinion.|也許你是對的，但我們的意見稍微有所不同。
tent|n.|帳篷|It took us half an hour to set up the tent.|搭帳篷花了我們半小時。
tradition|n.|傳統|We must have respect for tradition.|我們要尊重傳統文化。
visual|adj.|視覺的||
airline|n.|航空公司|How is this airline?|這個航空公司的飛機怎麼樣？
appointment|n.|預約、約會|She had an appointment with the doctor.|她跟醫生預約看診了。
bush|n.|灌木叢|A bird in the hand is worth two in the bush.|一鳥在手勝過二鳥在林。
contemporary|adj.|當代的|He studies contemporary literature.|他學習現代文學。
evil|adj.|邪惡的|Money is the root of all evil.|金錢是一切罪惡之源。
gallery|n.|畫廊|They are often together, and go to the opera or visit art galleries.|他們經常在一塊兒，去看歌劇或者瀏覽畫廊。
highway|n.|高速公路|I enjoyed driving on the new highway.|我很喜歡在新的高速公路上開車。
hunt|v.|打獵|His uncle likes hunting.|他的伯父很喜歡打獵。
invention|n.|發明|The washing machine is a wonderful invention.|洗衣機是個絕妙的發明。
junior|adj.|資淺的、較年輕的|I'm not a junior high school student.|我不是個初中生。
parliament|n.|國會||
rough|adj.|粗糙的、粗略的|The surface of the object is fairly rough.|這件物件的表面頗為粗糙。
settlement|n.|和解、定居地||
strategy|n.|策略|Hope is not a strategy.|希望不是一種策略。
topic|n.|主題|Our topic of the week is: _____.|我們這周的主題是：_____。
universal|adj.|普遍的|English is a kind of universal language.|英語是一種世界語言。
vast|adj.|巨大的||
consistent|adj.|一致的|His daily behavior is not consistent with his principles.|他的日常行為並不和他的原則相一致。
democratic|adj.|民主的|The United States of America is a democratic country.|美國是一個民主國家。
earn|v.|賺取|How much does he earn per month?|他一個月賺多少？
fork|n.|叉子|A fork fell off the table.|叉子從桌上掉了下來。
ignore|v.|忽視|She ignored all my warnings.|她忽視了我所有的警告。
insist|v.|堅持|They insist that he should go.|他們堅持讓他走。
meanwhile|adv.|同時|Meanwhile, Jiang Qin distracted Jiang Feng's older brother Yan Daxia.|與此同時江琴分散了江楓的哥哥燕大俠的注意力。
percentage|n.|百分比||
pork|n.|豬肉|I don't eat pork, beef or eggs.|豬肉，牛肉，雞蛋我都不吃。
practical|adj.|實用的|She gave me some practical advice.|她給了我一些實用的建議。
presence|n.|出席、存在|The red flag indicated the presence of danger.|紅旗代表存在危險。
reaction|n.|反應|What kind of reaction did you have when he came looking for you?|他來找你的時候，當時你是什麼反應？
regardless|adv.|不管怎樣|He says what he thinks regardless of other people's feelings.|他說話從來不理別人的感受。
relative|n.|親戚|The poor man has no relatives.|窮人無親戚。
rescue|v.|救援|He came to my rescue.|他拯救了我。
sharp|adj.|銳利的|The boy was very sharp at physics.|這個男孩兒精通物理學。
soccer|n.|足球|Soccer players make a lot of money.|足球運動員可以掙很多錢。
stable|adj.|穩定的|A stable economy is the aim of every government.|經濟繁榮穩定，是每個政府都想達到的目標。
temporary|adj.|暫時的|They said the situation was only temporary.|他們說情況只是暫時的。
trick|n.|把戲、訣竅|Monkeys can learn a lot of tricks.|猴子能學會很多把戲。
defense|n.|防禦|Attack is the best form of defense.|進攻是最好的防禦。
bone|n.|骨頭|Tom broke some bones in his arm and hand.|湯姆的手臂和手斷了些骨頭。
chart|n.|圖表||
circuit|n.|電路||
clothing|n.|衣物|This piece of clothing is really pretty.|這件衣服真漂亮。
defend|v.|防衛|To defend ourselves, we had to tell a lie.|為了保護自己，我們只好說謊。
dictionary|n.|字典|You can keep this dictionary if necessary.|有必要的話，你就留著這本字典吧。
format|n.|格式||
fridge|n.|冰箱|Take the oranges out of the fridge.|把橙子從冰箱裡拿出來。
goat|n.|山羊|Horse, lion, dog, goat: these are animals.|馬、獅、犬、羊：這些是動物。
harm|n.|傷害|I don't wish to harm you.|我不想傷害你。
immigration|n.|移民||
lamb|n.|羔羊|I like beef more than lamb.|比起羊肉我更喜歡牛肉。
massive|adj.|巨大的|This is the most massive structure I have ever seen.|這是我所見過的最大型的構造了。
occur|v.|發生|That did occur to me.|那就發生在我身上。
parking|n.|停車|The parking lot is free of charge.|停車場是免費的。
prince|n.|王子|The prince was lost in the woods.|王子在森林中迷了路。
province|n.|省||
reputation|n.|名聲|He has a good reputation.|他名聲很好。
shelf|n.|架子|Put the book on the top shelf.|把書放在最上面的架子上。
shortly|adv.|不久|Shortly after the accident, the police came.|事故發生後不久，警察來了。
technique|n.|技術、技巧||
transfer|v.|轉移、轉乘、轉帳|Do I need to transfer?|我需要換乘嗎？
warn|v.|警告|Doctors warn us of a possible danger.|醫生們警告我們可能的危險。
adventure|n.|冒險|Each page is an adventure.|每一頁都是冒險。
argue|v.|爭論|Why are you arguing with the manager?|你為什麼要和經理爭論？
assessment|n.|評估||
atmosphere|n.|氣氛、大氣|This place has a mysterious atmosphere.|這個地方有一種神秘的氣氛。
awful|adj.|糟糕的|The service here is awful.|這裡的服務很糟糕。
belief|n.|信念|His behavior is contrary to his belief.|他的行為和他的信念背道而馳。
capacity|n.|容量、能力|Man has a great capacity to adapt to environmental changes.|人類適應環境變化的能力很強。
extension|n.|延長、分機|Grace goes upstairs to the extension telephone.|格雷斯去樓上的分機電話。
governor|n.|州長|Everybody wished he had been elected governor.|每個人都希望他當選州長。
industrial|adj.|工業的|Many people work in industrial towns.|許多人在工業城市工作。
joint|n.|關節|My joints ache when it gets cold.|當天氣變冷的時候，我的關節疼痛。
literally|adv.|真的、照字面地|He took it literally.|他按照字面上的意思。
loose|adj.|鬆的|She wore a long, loose coat.|她穿了一件寬鬆的長外套。
moral|adj.|道德的|Moral evil is the result of ignorance.|道德上的惡乃是無知的後果。
ridiculous|adj.|荒謬的|It would be ridiculous to spend all their money.|花光他們所有的錢會很荒謬。
sail|v.|航行|They sailed along the west coast of Africa.|他們沿著非洲西岸航行了。
sensitive|adj.|敏感的|Is this tooth sensitive to cold food?|這顆牙對冷的食物敏感嗎？
shock|n.|震驚|She got over the shock of her father's death.|她從她父親過世的震驚中恢復了。
superior|adj.|較優越的|Father has now got a superior position in his office.|現在父親在他的辦公室已經得到了一個上級的地位。
violent|adj.|暴力的||
visitor|n.|訪客|The visitor sat across from me.|訪客坐在我的對面。
wheat|n.|小麥|Bread is made from wheat.|麵包是用小麥做成的。
acid|n.|酸|Acid acts on things which contain metal.|酸性會腐蝕含有金屬的物質。
actress|n.|女演員|It's said that she's a well-known actress.|據說她是個知名的女演員。
alongside|prep.|在…旁邊、和…一起||
anxiety|n.|焦慮|She has anxiety for your safety.|她擔心你的安全。
banana|n.|香蕉|Have you ever eaten a banana pie?|你吃過香蕉派嗎？
bonus|n.|獎金||
borrow|v.|借入|Can I borrow your digital camera tonight?|我今晚能借你的數碼相機嗎？
castle|n.|城堡|This castle is more beautiful than that.|這座城堡比那座漂亮。
curious|adj.|好奇的|She was so curious that she opened the box.|她太過好奇，以至於打開了盒子。
ensure|v.|確保||
flash|n.|閃光|The flash wasn't working, so he couldn't take a picture in the dark.|因為閃光燈壞了，他不能在黑暗中拍照。
innocent|adj.|無辜的、天真的|We believed him to be innocent.|我們相信他是無辜的。
proof|n.|證據|There is no video proof.|沒有錄像證據。
refer|v.|提到、參考|Refer to the dictionary as often as possible.|儘可能多點查字典。
select|v.|選擇||
suffer|v.|受苦|Do you really want Tom to suffer?|你真想讓湯姆受苦嗎？
temple|n.|寺廟|When was this temple built?|這個寺廟是何時造的？
unusual|adj.|不尋常的|Did you see anything unusual lately?|最近你有看見什麼不尋常的事嗎？
arrival|n.|到達|Upon arrival, the firefighters discovered the house in flames.|到達前，消防員們發現了起火的房子。
badly|adv.|嚴重地、差勁地|The last three coaches of the train were badly damaged.|火車的尾三節車廂損壞得很嚴重。
bath|n.|洗澡|She is giving the baby a bath.|她正在給嬰兒洗澡。
behavior|n.|行為|Your behavior leaves much to be desired.|你的行為離要求的太遠了。
concrete|n.|混凝土||
deaf|adj.|耳聾的|Helen Keller was blind, deaf and dumb.|海倫凱勒眼盲，耳聾，又啞。
deeply|adv.|深深地|We were deeply moved by her story.|我們被她的故事深深的感動了。
domestic|adj.|國內的、家庭的||
explanation|n.|解釋|There is no time for explanation.|沒時間解釋。
fiction|n.|小說、虛構|This is a science fiction book.|這是一部科學幻想小說。
guarantee|v.|保證|We guarantee our products for one year.|我們保證我們的產品一年。
happiness|n.|快樂、幸福|When happiness comes knocking at your door.|當幸福來敲門的時候。
historical|adj.|歷史的|Many important historical events took place 7000 years B.C.|公元前七千年中發生了很多重要的歷史事件。
horrible|adj.|可怕的|I just wish we could leave this horrible place.|我只是希望我們能離開這個可怕的地方。
launch|v.|推出、發射|My uncle's company launched a new product last month.|舅舅的公司上個月推出了一項新產品。
pleased|adj.|高興的|I am very pleased to meet them.|我很高興能和他們會面。
procedure|n.|程序|You don't understand the procedure.|你不明白程序。
rank|n.|等級|He is immediately above me in rank.|他的軍階比我高一級。
shadow|n.|影子|He is afraid of his own shadow.|他怕自己的影子。
suddenly|adv.|突然地|This event suddenly happened on its own.|這件事突然自己發生的。
survey|n.|調查||
wage|n.|工資|The workers didn't get their basic wage.|工人拿不到基本工資。
weigh|v.|秤重|Can you weigh this, please?|請你稱一下這個的重量好嗎？
writer|n.|作家|The writer is working on a new book.|那個作家正在寫新書。
fully|adv.|完全地|I fully agree with your point of view.|我完全贊成你的觀點。
absent|adj.|缺席的|She has been absent since last Wednesday.|從上週三起，她一直缺席。
avenue|n.|大道|I like shopping on Fifth Avenue in New York.|我喜歡在紐約第五大街購物。
bicycle|n.|腳踏車|The bicycle under the tree is mine.|那輛在樹下的腳踏車是我的。
commitment|n.|承諾、投入||
confident|adj.|有自信的|We are confident of victory.|我們有信心獲勝。
custom|n.|習俗|Every country has its own customs.|每個國家都有自己的習俗。
electricity|n.|電|She thought that he was wasting electricity.|她認為他是在浪費電。
geography|n.|地理|He likes geography and history.|他喜歡地理和歷史。
loan|n.|貸款|He wants to pay off his loan.|他想還清貸款。
output|n.|產量、輸出||
pity|n.|可惜、同情|It is a pity you cannot come.|真可惜你不能來！
pond|n.|池塘|There is little water in the pond.|這個池塘裡的水很少。
satisfy|v.|使滿意|She was satisfied with the new dress.|那條新裙子讓她很滿意。
welfare|n.|福利|He works at the welfare office.|他在福利辦事處上班。
whale|n.|鯨魚|I never saw so big a whale.|我從沒見過一條那麼大的鯨魚。
wire|n.|電線、金屬線|Wires are used to convey electricity.|電線被用來運送電力。
anger|n.|憤怒|Fear quickly turned into anger.|恐懼很快變成憤怒。
architecture|n.|建築|I call architecture frozen music.|我將建築稱作被凍結的音樂。
assist|v.|協助|He will assist this project.|他將協助這個計劃。
behalf|n.|代表|On behalf of the company, I welcome you.|我代表公司歡迎你的來臨。
belt|n.|皮帶|Fasten your seat belt at all times.|無論何時都要扣好安全帶。
ceremony|n.|典禮|The ceremony will take place tomorrow.|明天舉行典禮。
device|n.|裝置|You should have shown him the device.|你應該給他看看這裝置。
diamond|n.|鑽石|This may not be a real diamond.|這可能不是一顆真的鑽石。
drama|n.|戲劇|They made the novel into a drama.|他們把這本小說變成戲劇。
electrical|adj.|電的|Keep away from the electrical equipment.|遠離電器設備。
era|n.|時代|The invention of the transistor marked a new era.|晶體管的發明標誌著一個新時代的開始。
factor|n.|因素|Several factors operated to help prices go up.|物價上漲是多方因素造成的。
grant|v.|授予、同意||
headache|n.|頭痛|He was suffering from a bad headache.|他正遭受嚴重頭痛的困擾。
hers|pron.|她的（東西）|Our problems are nothing compared to hers.|我們的問題和她的比起來不算什麼。
ordinary|adj.|普通的|Koko is not an ordinary gorilla.|可可不是一隻普通的猩猩。
participate|v.|參與|I did not participate in the dialog.|我沒有參與對話。
prayer|n.|祈禱||
route|n.|路線|Luckily, we found an escape route.|幸運的是，我們找到了逃生通道。
soil|n.|土壤|Nothing seems to grow in this soil.|這個土壤似乎長不出任何東西來。
suck|v.|吸|Suck my dick.|吸我的雞巴。
sweep|v.|掃|I made him sweep the floor.|我讓他掃地了。
virus|n.|病毒|Ebola is one of the most virulent viruses known to man.|埃博拉是人類已知的最致命的病毒之一。
aspect|n.|方面|Only some students understand that aspect.|只有幾個學生懂那個方面。
comfort|n.|舒適、安慰|She lives in comfort.|她生活得很舒適。
dust|n.|灰塵|The table had been covered with dust.|桌子被灰塵覆蓋。
emotional|adj.|情緒的|It is not good for a scientist to get emotional.|對一個科學家來說，情緒化是不好的。
evolution|n.|演化|We associate Darwin with the theory of evolution.|一提到進化論，我們就會想起達爾文。
flu|n.|流行性感冒|I've got a touch of the flu.|我有點流感。
institution|n.|機構||
internal|adj.|內部的||
lately|adv.|最近|It's been raining all the time lately.|最近總是下雨。
liberal|adj.|自由的、開明的||
memorial|n.|紀念碑||
minority|n.|少數|April is the national minority health month.|四月是全國弱勢團體醫療月。
payment|n.|付款||
rail|n.|欄杆、鐵軌|His bike ran into a guard-rail.|他的腳踏車撞上了欄杆。
relatively|adv.|相對地|This chair is relatively small.|這把椅子比較小的。
remote|adj.|遙遠的、遠端的|We sat talking about the remote past.|我們坐著談很久以前的事。
root|n.|根|Pull the plant up by the roots.|從根部把植物拔出來。
skirt|n.|裙子|My aunt made me a new skirt.|我姑姑做了一條新裙子給我。
theirs|pron.|他們的（東西）|My opinion is the same as theirs.|我和他們意見一致。
bid|v.|出價|How much did you bid?|你出價多少？
conclusion|n.|結論|How did you arrive at this conclusion?|你們怎麼得出這個結論的？
confidence|n.|信心|He has what I lack; confidence.|他有我所缺乏的東西：信心。
confirm|v.|確認|I want to quickly confirm my flight again.|我想要再確認一下我的航班。
cough|v.|咳嗽|Love and cough cannot be hidden.|愛和咳嗽是無法隱藏的。
decline|v.|下降、婉拒|I should've declined.|我本應婉拒。
delay|v.|延誤|The schedule is only slightly affected by this delay.|日程表只受到了這次延誤的輕微影響。
desert|n.|沙漠|There is an oasis in the desert.|沙漠中有綠洲。
downtown|n.|市中心|Traffic downtown is all backed up.|市中心的交通都堵塞了。
hire|v.|雇用||
maintain|v.|維持、維護|It is hard to maintain one's reputation.|維持一個人的聲譽是很難的。
nowhere|adv.|沒有地方|Tom had nowhere to stay.|湯姆沒有地方住。
numerous|adj.|許多的|I have numerous books on my bookshelf.|我有大量的書在我的書架上。
obtain|v.|獲得|Knowledge can only be obtained by study.|只有學習才能獲得知識。
ownership|n.|所有權||
pencil|n.|鉛筆|This pencil is better than that one.|這支鉛筆比那隻好。
pot|n.|鍋子、壺|I found a pot in which there were several old coins.|我找到一個裝有幾枚古錢幣的鍋子。
pray|v.|祈禱|Let's just pray it never happens again.|我們一起祈禱這樣的事別再發生了。
punish|v.|處罰|You do such a thing once too often and get punished.|你一錯再錯，當然會被處罰。
purse|n.|女用錢包|She found her purse under the desk.|她在桌子底下找到了她的錢包。
rugby|n.|橄欖球|He was once a rugby player.|他曾是個英式橄欖球運動員。
sheet|n.|一張、床單|Please give me a sheet of paper.|請給我一張紙。
sixteen|num.|十六|I'll be sixteen in September.|九月我將滿十六歲。
spiritual|adj.|精神的||
string|n.|細繩|A string of disasters struck the region.|一連串的災難襲擊這個地區。
associate|v.|聯想|No wonder we associate bats with dark places.|難怪我們會把蝙蝠和黑暗的地方聯想在一起了。
bench|n.|長椅|He is still sitting on the bench.|他還坐在長椅上。
broadcast|v.|廣播|We broadcast news on the hour.|我們正點播報新聞。
chess|n.|西洋棋|We had a good time playing chess.|我們下棋玩得很開心。
citizen|n.|公民|I'm a citizen of the world.|我是世界公民。
compete|v.|競爭|I competed with him for the championship.|我和他競爭冠軍。
disaster|n.|災難|That was a disaster.|那是災難。
distribution|n.|分配||
entrance|n.|入口|Where is the entrance to the museum?|博物館的入口在哪？
hobby|n.|嗜好|My hobby is making model planes.|我的嗜好是做模型飛機。
lifetime|n.|一生||
liquid|n.|液體|You should drink a lot of liquid.|你應該喝大量的液體。
medal|n.|獎牌|He's been awarded a gold medal once.|他曾經被授予金牌。
narrow|adj.|狹窄的|The angle would be too narrow.|這個角度會過於狹窄。
pan|n.|平底鍋|Take the pan off the fire.|把平底鍋離火。
phase|n.|階段|The first phase of construction has been completed.|工程的第一階段已經完成了。
reflect|v.|反映|The manners and customs of a country reflect its culture.|一個國家的風俗習慣反映了它的文化。
revenue|n.|收入、營收||
towel|n.|毛巾|He dried himself with a towel.|他用毛巾弄乾自己。
translation|n.|翻譯|Translation is a kind of special skill.|翻譯是一門學問。
vegetable|n.|蔬菜|What do you call this vegetable in English?|這種蔬菜英語叫什麼名字？
angle|n.|角度|An angle of 90 degrees is called a right angle.|90度的角叫直角。
basically|adv.|基本上||
belong|v.|屬於|Which club do you belong to?|你屬於哪個社團？
bishop|n.|主教||
butterfly|n.|蝴蝶|There is a butterfly in the kitchen.|有隻蝴蝶在廚房裡。
display|v.|展示|A variety of books are displayed there.|那裡展示著各種各樣的書。
enterprise|n.|企業||
journalist|n.|記者|I want to be a journalist.|我想成為記者。
mode|n.|模式||
pace|n.|步調|His pace was slower.|他的腳步慢下來了。
possession|n.|擁有物|The ball is that boy's prized possession.|這個球是那個男孩的寶貝。
regulation|n.|規定|Some beaches had failed to comply with environmental regulations.|一些海灘沒能遵守環保規定。
sixty|num.|六十|This wooden chair costs sixty pounds.|這張木製的椅子六十英鎊。
slowly|adv.|慢慢地|She walked slowly so she wouldn't slip.|她慢慢地走，這樣她就不會滑倒了。
spin|v.|旋轉||
suitable|adj.|適合的|It's not a suitable topic for discussion.|它不是一個適合討論的主題。
surgery|n.|手術|Do I need surgery?|我需要做手術嗎？
translate|v.|翻譯|Can you translate this song for me?|你能為我翻譯這首歌嗎？
valid|adj.|有效的|It's valid until March thirty-first, nineteen-ninety-seven.|有效期到1997年3月31日為止。
vision|n.|視力、願景|My vision is getting worse these days.|這些天我的視力正在變差。
vital|adj.|極重要的||
agriculture|n.|農業|Agriculture consumes a great amount of water.|農業需要消耗的大量水。
airplane|n.|飛機|I have never travelled in an airplane.|我從來都沒有乘過飛機。
countryside|n.|鄉間|There are lots of trees in the countryside.|鄉間有很多樹。
crisis|n.|危機|His company didn't survive the crisis.|他的公司沒有從危機中倖存。
currency|n.|貨幣||
exhibition|n.|展覽|Did you go to the art exhibition?|你去看藝術展覽了嗎？
funeral|n.|葬禮|I will definitely attend your funeral.|我一定會去參加你的葬禮的。
giant|adj.|巨大的||
honey|n.|蜂蜜|This region's beekeepers produce honey particularly well.|這個區域的養蜂人產得蜂蜜特別好。
hook|n.|鉤子|Hang your coat on the hook.|把你的外套掛在鉤子上。
hunter|n.|獵人|Man is the hunter, woman is his game.|男人是獵人而女人就是他的獵物。
jack|n.|千斤頂、插孔|Was it Jack that broke the window?|是傑克打破窗戶的嗎？
jail|n.|監獄|How long were you in jail?|你在監獄裡呆了多久？
lend|v.|借出|Would you please lend me some money?|你能借我些錢嗎？
mayor|n.|市長|He is going to run for mayor.|他將競選市長。
merely|adv.|僅僅|Optimism is merely a lack of information.|樂觀主義僅僅是一種資訊的匱乏的產物。
minor|adj.|次要的|He played a minor part in the play.|他在劇中演了一個小角色。
polite|adj.|有禮貌的|You should try to be more polite.|你應該試著更有禮貌。
profile|n.|個人簡介、側面||
remind|v.|提醒|In case I forget, please remind me.|如果我忘記了請提醒我。
routine|n.|例行公事|Such questioning is routine police business.|這樣訊問只是警察例行公事。
seed|n.|種子||
selection|n.|選擇||
settle|v.|解決、定居|They made a great effort to settle the problem.|為了解決問題，他們盡了很大努力。
summary|n.|摘要|The following is a summary of the President's speech.|下面是總統講話的概要。
survival|n.|生存|I gave up all hope of survival.|我放棄了所有生存的希望。
sword|n.|劍|This sword has a strange history.|此劍際遇不凡。
tenth|adj.|第十的|School begins on April the tenth.|學校在四月十日開學。
ward|n.|病房||
achievement|n.|成就|The moon landing was a monumental achievement.|登月是一項里程碑式的成就。
assembly|n.|集會、組裝|Where is the assembly point?|集合地點是哪兒？
automatic|adj.|自動的||
capable|adj.|有能力的|He is capable of teaching Spanish.|他有能力教授西班牙文。
combination|n.|組合|Here you can see beautiful colour combinations.|這裡你可以看到漂亮的顏色組合。
divorce|n.|離婚|She told him she wanted a divorce.|她告訴他說，她想要離婚。
essential|adj.|必要的|The camera was essential for me.|攝像機對我而言是必需品。
extraordinary|adj.|非凡的|The iPhone is an extraordinary cell phone.|蘋果是非凡的手機。
glory|n.|榮耀|Onwards, to glory!|走向前去，為榮耀！
hometown|n.|家鄉|My hometown is very pretty.|我的家鄉非常漂亮。
largely|adv.|主要地|The audience was largely made up of very young children.|大部分觀眾是年幼的兒童。
perfectly|adv.|完美地|All that you say is perfectly correct.|你說得完全正確。
pioneer|n.|先驅||
salary|n.|薪水|His low salary prevents him from buying the house.|他的低薪水讓他買不了房。
tube|n.|管子|We still have an old tube television.|我們還有個老式電視機。
weird|adj.|奇怪的|I had a really weird dream yesterday.|我昨晚做了一個很奇怪的夢。
ambassador|n.|大使|I have spoken with the Polish ambassador.|我和波蘭大使說了話。
apparently|adv.|顯然、似乎|Apparently, there is nothing that cannot happen today.|顯然，今天什麼事都有可能發生。
balloon|n.|氣球|The balloon was caught in the tree.|這顆氣球被樹絆住了。
breast|n.|乳房、胸部||
creative|adj.|有創意的||
discount|n.|折扣|Can you give me a discount?|你可以給我折扣嗎？
exit|n.|出口|Where is the emergency exit?|緊急出口在哪裡？
expand|v.|擴展|That market has been rapidly expanding.|那個市場一直在急速擴展。
facility|n.|設施||
fancy|adj.|花俏的|A dragon is a creature of fancy.|龍是人幻想出來的動物。
gesture|n.|手勢|She gave me a hand gesture I didn't understand.|她給我打了一個看不懂的手勢。
grateful|adj.|感激的|I am grateful to them.|我很感激他們。
impression|n.|印象|What's your impression of that person like?|你對他的印象怎麼樣？
indicate|v.|指出、表示|Smiles do not always indicate pleasure.|微笑並不一定表示高興。
leather|n.|皮革|They were made of rough brown leather.|它們是用粗糙的褐色皮革製成的。
mainly|adv.|主要地|That company deals mainly in imported goods.|這公司主要做進口貨物的生意。
ought|aux.|應該|You ought to have come here earlier.|你應該早點來的。
outcome|n.|結果|Regardless what you may do, the outcome will still be the same.|不管你怎麼做，結果都一樣。
reporter|n.|記者|I want to be a sport reporter.|我想當體育記者。
rob|v.|搶劫|Have you ever been robbed?|你被搶劫過嗎？
tear|n.|眼淚|The fiction reduced girls to tears.|這本小說使無數女孩流下了眼淚。
territory|n.|領土|The armed forces occupied the entire territory.|軍隊佔領了整片領土。
threat|n.|威脅|We thought his threat was only a joke.|我們覺得他的威脅只是一個玩笑。
absence|n.|缺席|How do you account for your absence?|你怎麼解釋你缺席的原因？
agricultural|adj.|農業的|Portugal was once an agricultural country.|葡萄牙曾經是一個農業國。
contribute|v.|貢獻|And everyone has the ability to contribute.|每個人都有能力作貢獻。
contribution|n.|貢獻||
delivery|n.|遞送|The pizza delivery guy hasn't come by yet.|送比薩的人還沒來。
ease|n.|容易、自在|I feel at ease around him.|有他在身邊我感覺很自在。
flood|n.|洪水|The flood caused a lot of damage.|洪水造成了很大的損害。
frog|n.|青蛙|I have a frog in my throat.|我的喉嚨裡有一隻青蛙。
instance|n.|例子||
instant|adj.|立即的||
liberty|n.|自由|They fought for their liberty.|他們為自由而戰。
motion|n.|動作、移動|They showed the scene in slow motion.|他們用慢動作把那一幕播了出來。
principle|n.|原則|Everyone will accept that idea in principle.|每個人都將在原則上同意那個想法。
punishment|n.|處罰||
resolution|n.|決心、解析度|My resolution dissolved at the last moment.|到了最後的一刻，我的決心突然動搖了。
rural|adj.|鄉村的|Asia has many rural villages.|亞洲有許多鄉村。
thirteen|num.|十三|When she was thirteen, she ran away from home.|她十三歲的時候離家出走了。
twin|n.|雙胞胎之一|His wife gave birth to twin boys.|他的妻子生下了一對雙胞胎男孩。
umbrella|n.|雨傘|Someone left their umbrella in the hall.|有人把他們的雨傘落在走道里。
boom|n.|繁榮、轟隆聲|He amassed a fortune in stock trading during the last boom.|他在上個景氣時期炒股攢下了一筆錢。
candle|n.|蠟燭|The candle went out instead of having been put out.|蠟燭出去，而不必被撲滅。
commit|v.|犯（罪）、承諾||
conservation|n.|保育||
crossing|n.|行人穿越道|Please be careful when crossing the street.|過馬路時請小心。
definition|n.|定義|I find words with concise definitions to be the easiest to remember.|我發現有明確定義的詞最容易記住。
favor|n.|恩惠、幫忙|I asked him for a favor.|我請他幫忙。
fourteen|num.|十四|Fourteen people live here.|這裡住著14個人。
frame|n.|框架|The frame itself is worth more than the picture.|畫框比畫還值錢。
fundamental|adj.|基本的|Needless to say, fundamental human rights should be respected.|無須多言，基本人權應當被尊重。
guidance|n.|指導|Under the teacher's guidance, I took big strides with my studies.|在老師的指導下，我的學習有了很大的進步。
marketing|n.|行銷|He is the manager of the marketing department.|他是營銷部的負責人。
precious|adj.|珍貴的|Nothing is as precious as love.|沒有什麼東西是跟愛一樣珍貴的。
pretend|v.|假裝|He pretended that he was a lawyer.|他假裝是一位律師。
recovery|n.|恢復|There is no hope of his recovery.|他沒有希望痊癒了。
reward|n.|獎賞|Let's split the reward fifty-fifty.|讓我們平分這個報酬吧。
satellite|n.|衛星|The moon is the earth's only satellite.|月球是地球唯一的衛星。
shore|n.|岸邊|Now, get off the boat and swim to shore.|現在下船，游到岸邊。
sour|adj.|酸的|The fruit is still too sour to eat.|這果子還太酸，沒法吃。
spoon|n.|湯匙|He dipped his spoon into the soup.|他把他的湯匙浸入湯裡。
trap|n.|陷阱|I know how to set a trap.|我知道怎麼設陷阱。
uniform|n.|制服|The girl in a white uniform took my temperature.|有個穿白色制服的女孩幫我量了體溫。
wildlife|n.|野生動物||
wooden|adj.|木製的|My wooden bed is actually quite heavy.|我的木床實在很笨重。
accurate|adj.|準確的|Most important of all a clock has to be accurate.|一個時鐘最重要的是準確。
aggressive|adj.|積極的、有攻擊性的|He is an aggressive person.|他是個咄咄逼人的的人。
apparent|adj.|明顯的||
bang|n.|砰的一聲||
competitive|adj.|競爭的|Sometimes hockey players get so competitive that fights break out.|有時候冰球運動員相互挑釁得太厲害以至於會引發鬥毆。
component|n.|零件、成分||
cure|v.|治癒|What hope is there of a cure?|治癒的希望有多大？
desperate|adj.|絕望的、迫切的|Desperate times call for desperate measures.|非常時期需要非常措施。
detail|n.|細節|The interpreter tries to give the most detail and information possible.|翻譯正在試圖給儘可能多的細節和消息。
fighter|n.|戰士、戰鬥機||
index|n.|索引、指數||
item|n.|項目、物品|Did you check all the items on the shopping list?|你檢查購物單上所有的項目了嗎？
lane|n.|車道、巷|Are there any bike lanes in Algiers?|阿爾及爾有腳踏車道嗎？
normally|adv.|通常|This verb is normally used only in the third person.|這個動詞通常只用在第三人稱。
nursing|n.|護理||
operator|n.|操作員、接線生||
painful|adj.|疼痛的|There's nothing more painful than losing one's child.|沒有比失去孩子更讓人悲傷的事。
preparation|n.|準備|We failed due to a lack of preparation.|我們因缺乏準備而失敗了。
rubbish|n.|垃圾|Put it in the rubbish.|給丟到垃圾桶裡去。
scheme|n.|計畫、方案|Your help is indispensable for the success of the scheme.|沒有你幫忙，計劃就不能成功了。
seventeen|num.|十七|She will be seventeen next year.|她明年將滿十七歲。
shift|n.|輪班、轉變||
tissue|n.|衛生紙、組織|We're out of tissue paper, so I've got to go buy some.|衛生紙用完了，我必須去買。
transportation|n.|交通運輸|This place isn't convenient to public transportation.|這地方交通不方便。
ultimately|adv.|最終|Her line of reasoning is attractive, but ultimately fallacious.|她說理的主線引人注目，但從根本上是靠不住的。
upstairs|adv.|在樓上|My room is upstairs on the left.|我的房間在樓上的左邊。
wounded|adj.|受傷的|Many thousands on both sides had been wounded.|雙方都有幾千人受傷。
labor|n.|勞動、勞工|I'm not fit for physical labor.|我不能做體力勞動。
announcement|n.|公告、宣布||
ant|n.|螞蟻|There's a row of ants coming in and out of the kitchen.|有一排螞蟻在廚房裡進進出出。
bite|v.|咬|She took a bite of the apple.|她咬了一口蘋果。
consumer|n.|消費者|Europeans are the world's largest consumers of alcohol.|歐洲人是世界上最大的酒精消費者。
crown|n.|皇冠|The Queen's crown was made of gold.|皇后的后冠是用黃金鑄成的。
database|n.|資料庫||
dentist|n.|牙醫|You had better go to the dentist's.|你最好去看牙醫。
depression|n.|憂鬱、不景氣|She sometimes goes into a mood of depression.|她偶爾有憂鬱的心情。
discrimination|n.|歧視|He fought against racial discrimination.|他反對種族歧視。
dynamic|adj.|有活力的、動態的||
employment|n.|就業、雇用|They guaranteed regular employment to their workers.|他們對他們的員工保證就業。
exclusive|adj.|獨家的、專屬的||
explore|v.|探索||
frequently|adv.|經常|She was frequently late for school.|她經常上學遲到。
grace|n.|優雅|Grace has not come yet.|葛蕾絲還沒有來。
identify|v.|辨認、確認|The interviewer identifies his interviewees.|這名採訪者確認了他的採訪對象。
jazz|n.|爵士樂|I'm very interested in jazz.|我對爵士樂很有興趣。
literary|adj.|文學的||
lively|adj.|活潑的|He's a bit lively.|他有點活潑。
mask|n.|口罩、面具|That man was wearing a tiger mask.|那個男人戴著一個老虎的面具。
midnight|n.|午夜|It's almost midnight here.|這裡已經是午夜了。
perspective|n.|觀點、角度||
presentation|n.|簡報、呈現||
psychology|n.|心理學||
rocket|n.|火箭|The rocket was launched into space.|火箭發射進入太空。
ruin|v.|毀壞|There is an important ruin hidden under this gym.|這種體育館下藏著一個重要的遺址。
slave|n.|奴隸||
steady|adj.|穩定的|There was a steady increase in population.|人口穩定地增加。
terminal|n.|航廈、終點站||
yourselves|pron.|你們自己|You people can't help yourselves.|你們這些人幫不了自己。
affair|n.|事務、事件|We must study the affair as a whole.|我們必須總體地研究這事件。
agenda|n.|議程|Let's proceed with the items on the agenda.|讓我們繼續進行議程上的項目。
bat|n.|球棒、蝙蝠||
bow|v.|鞠躬|In Japan, it is polite to bow when one meets someone.|在日本，遇到人鞠躬是有禮貌的表現。
concerned|adj.|擔心的|He is concerned about his father's illness.|他擔心他父親的身體。
cultural|adj.|文化的|Furthermore, I still don't think this a huge cultural difference.|而且，我還是認為這準不是個巨大的文化區別。
darkness|n.|黑暗|The darkness will work to my advantage.|黑暗對我有利。
deputy|n.|副手|He will be my deputy while I am away.|我不在的時候，他將是我的代理人。
dismiss|v.|解散、解雇||
fortune|n.|財富、運氣|He left his son a large fortune.|他留給了他的兒子一大筆財富。
grandson|n.|孫子|My grandson is still a baby.|我的孫子還是個嬰兒。
interior|n.|內部|He made over the interior of his house.|他把屋子重新裝修了。
legislation|n.|立法、法規||
maintenance|n.|維護、保養||
mate|n.|夥伴|I cannot understand my school mate's Cantonese.|我聽不懂同學說的粵語。
panel|n.|面板、專家小組|A panel of experts discussed the plan.|一個專家小組討論這個計劃。
partly|adv.|部分地|What you say is partly true.|你說的有幾分是真實的。
personality|n.|個性|There are a lot of things you don't know about my personality.|你對我的個性還不太清楚。
phrase|n.|片語|What is the meaning of this phrase?|這個片語是什麼意思？
racial|adj.|種族的|People are concerned about racial problems.|人們有關心種族問題。
resistance|n.|抵抗、電阻||
retail|n.|零售||
sauce|n.|醬料|I'd like the sauce on the side.|我想要醬料放在旁邊。
seal|v.|密封||
slide|v.|滑動||
somewhat|adv.|有點|She seemed somewhat unsure of herself.|她似乎對自己有點不確定。
surely|adv.|想必、當然|That is a criminal offense, and you will surely be punished!|那是犯罪行為，你肯定會受到懲罰的！
throat|n.|喉嚨|My throat feels dry and raw and scratchy.|我的喉嚨又乾又紅、又痛又癢。
tomato|n.|番茄|She grows tomatoes in her garden.|她在她花園裡種番茄。
volleyball|n.|排球|Some people like volleyball, others enjoy tennis.|有些人喜歡排球，其他人喜歡網球。
wisdom|n.|智慧|Philosophy is the love of wisdom.|哲學就是愛智慧。
advertisement|n.|廣告|Advertisements urge us to buy luxuries.|廣告慫恿我們買奢侈品。
awkward|adj.|尷尬的、笨拙的|The girl made an awkward bow.|這個女孩做了一把不稱手的弓。
beast|n.|野獸|The wild beasts all gather.|野獸都聚在了一起。
cable|n.|電纜、纜線|Unplug all the cables.|拔下所有的電纜。
carrier|n.|運輸公司、帶原者||
celebration|n.|慶祝|Customs include food, celebrations and dancing.|風俗習慣包括食物，慶祝和舞蹈。
certificate|n.|證書||
clay|n.|黏土|Tom worked the clay into a vase.|湯姆把黏土塑成了一個花瓶。
disabled|adj.|身心障礙的||
drag|v.|拖||
dumb|adj.|愚蠢的|Despite everything he is still playing dumb.|他竟然還給我裝傻。
excited|adj.|興奮的|I'm too excited to eat anything.|我興奮得吃不下任何東西。
exciting|adj.|令人興奮的|Cities are exciting places, but also stressful.|城市是令人興奮的地方，但也會讓人產生壓力。
expansion|n.|擴張|The expansion of the building's west end is being studied.|西面大樓的擴建在研究中。
fool|n.|傻瓜|Only a fool would do something like that.|傻瓜才會那麼幹。
framework|n.|架構||
goose|n.|鵝|Our goose is cooked.|我們完蛋了。
jet|n.|噴射機|He has a private jet.|他有私人飛機。
recover|v.|恢復、康復|Will it take long to recover?|要很長的時間才能恢復嗎？
reliable|adj.|可靠的|You're the most reliable friend I have.|你是我最可靠的朋友。
rely|v.|依賴|Never rely too much upon others.|不要太依賴別人。
ruler|n.|尺、統治者||
sacrifice|v.|犧牲|He sacrificed his life and betrayed the organization.|他犧牲生命，出賣組織。
weapon|n.|武器|He used his umbrella as a weapon.|他用他的雨傘當作武器。
widely|adv.|廣泛地|English is by far the most widely-spoken language in the world.|英語是目前在世界上使用最廣泛的語言。
worthy|adj.|值得的|Your proposal is worthy of being considered.|你的提議值得考慮。
alarm|n.|警報、鬧鐘|Father set the alarm for six o'clock.|父親把鬧鐘調到六時。
blog|n.|部落格|Have you ever written a blog?|你寫過博客嗎？
closely|adv.|密切地|Dutch is closely related to German.|荷蘭語與德語關係密切。
consideration|n.|考慮|I gave careful consideration to the problem.|我仔細地考慮了這個問題。
contest|n.|比賽|She got first prize in the eating contest.|她在吃東西比賽裡得了一等獎。
globe|n.|地球儀、全球|In geography class, the teacher showed a globe to the students.|地理課上，老師向同學們展示了地球儀。
marine|adj.|海洋的|Tom is studying to become a marine biologist.|湯姆正在學習以成為海洋生物學家。
mature|adj.|成熟的||
peaceful|adj.|和平的、寧靜的|I want your peaceful appearance.|我喜歡你安靜的樣子。
peak|n.|山頂、高峰||
photographer|n.|攝影師|Who is your favorite photographer?|誰是你最喜歡的攝影師？
pin|n.|別針、大頭針||
portion|n.|部分、一份|He finished the steak, then ordered another portion.|他吃完肉排又點了一份。
princess|n.|公主|She dreamed that she was a princess.|她夢見她是一個公主。
printing|n.|印刷|In what year was printing invented?|印刷術是哪年發明的？
protein|n.|蛋白質||
publicly|adv.|公開地||
pump|n.|幫浦||
sample|n.|樣品||
secondary|adj.|次要的、中等的|He works in a secondary school.|他在一所中學工作。
slip|v.|滑倒|Don't slip on the ice.|不要在冰上滑倒啊。
somehow|adv.|不知怎麼地|We have to have fun somehow.|我們總得找點樂子。
specialist|n.|專家、專科醫師|He's a specialist in economics.|他是經濟學的專家。
submit|v.|提交|Your order has been submitted.|您的訂單已經提交了。
tap|n.|水龍頭|The tap is running.|水龍頭在滴水。
tourism|n.|觀光業|English is useful in diplomacy and tourism.|英語在外交和旅遊業方面很有用。
ultimate|adj.|最終的|What is the ultimate purpose of education?|教育的最終目的到底是什麼？
volunteer|n.|志工||
automatically|adv.|自動地|My computer shut down automatically.|我電腦自動關機了。
challenging|adj.|有挑戰性的||
chaos|n.|混亂||
dawn|n.|黎明|We must get up at dawn.|黎明時我們必須起床。
entirely|adv.|完全地|I am entirely incapable of accepting this minister's arguments.|我完全無法接受這位公使的言論。
external|adj.|外部的|Save it on the external hard drive.|把它保存在外接式硬碟。
frequent|adj.|頻繁的|They make frequent trips to Europe.|他們經常去歐洲。
opera|n.|歌劇||
overcome|v.|克服|You have to overcome the difficulties.|你必須克服困難。
parallel|adj.|平行的|The two streets run parallel to one another.|兩條街道互相平行。
pardon|v.|原諒|Pardon me, but that is my racket.|抱歉，這是我的球拍。
principal|n.|校長|The principal wants to talk to you.|校長想跟你談話。
radiation|n.|輻射||
recognize|v.|認出、認可|I didn't recognize him at first.|起初我沒認出他來。
regional|adj.|地區的||
regularly|adv.|定期地|She used to visit me regularly.|她以前定期來看我。
tune|n.|曲調|She played a tune on the piano.|她在鋼琴上彈了一首曲子。
weed|n.|雜草|He pulled up the weed and threw it away.|他拔起雜草就扔掉。
wherever|conj.|無論在哪裡|Wherever you go, I will go too.|無論你去了哪裡，我將永伴你身。
acquisition|n.|取得、收購||
announce|v.|宣布||
campus|n.|校園|She showed me around the campus.|她帶我參觀了校園。
classical|adj.|古典的|I relax while listening to classical music.|我放鬆時會聽古典樂。
commander|n.|指揮官||
comparison|n.|比較|In comparison, taking the train is cheaper.|坐火車去比較便宜。
convince|v.|說服|She was asked to convince him to paint the house.|她被要求說服他油漆房子。
democracy|n.|民主|Individual freedom is the soul of democracy.|個人自由是民主的精髓。
eighteen|num.|十八|We graduate from high school at eighteen.|我們在十八歲的時候從高中畢業了。
equality|n.|平等||
instrument|n.|樂器、儀器|My favourite musical instrument is the electric guitar.|我最喜歡的樂器是電吉他。
oral|adj.|口頭的||
panic|v.|恐慌|There was widespread panic after the earthquake.|地震後人們普遍覺得恐慌。
pupil|n.|小學生、瞳孔|Two thousand pupils attend school.|有兩千小學生到校。
quote|v.|引用|He often quotes from Shakespeare.|他經常引用莎士比亞。
requirement|n.|要求、必要條件|Could you tell me what your specific requirements are?|可以說說您的具體要求嗎？
sofa|n.|沙發|This sofa takes up too much space.|這張沙發佔了太多空間。
terror|n.|恐怖||
approval|n.|批准、贊同|He gave me his stamp of approval.|他給了我正式批准。
arrangement|n.|安排|Arrangements have already been made.|已經安排好了。
brick|n.|磚塊||
convention|n.|大會、慣例||
conventional|adj.|傳統的|Plastics have taken the place of many conventional materials.|塑膠代替了許多傳統的原料。
emperor|n.|皇帝|The Emperor's Birthday fell on Sunday.|皇帝的生日在星期日。
employee|n.|員工|He is getting along with his employees.|他和他的員工相處。
environmental|adj.|環境的|We had a lecture on environmental pollution.|我們有一節關於環境汙染的講座。
equivalent|adj.|等同的|One dollar is equivalent to 110 yen.|1美元相當於110日元。
forgive|v.|原諒|I can on no condition forgive her.|我絕不能原諒她。
gang|n.|幫派|My father is Li Gang!|我爸是李剛！
garage|n.|車庫、修車廠|She backed her car into the garage.|她倒車進車庫。
inner|adj.|內部的|Politicians never tell us their inner thoughts.|政治家從來不告訴我們他們的別有用心。
mercy|n.|仁慈|In the name of mercy, stop crying.|行行好，別哭了。
monthly|adj.|每月的|How much is your monthly gas bill?|你每個月的瓦斯費多少錢？
neighborhood|n.|鄰近地區|He is getting along with his neighborhood.|他和他的鄰居相處。
outer|adj.|外部的|Have you ever been to outer space?|你去過外層空間嗎？
oxygen|n.|氧氣|Love is like oxygen.|愛就像氧氣。
picnic|n.|野餐|We'll go on a picnic next Sunday.|我們下週六將去野餐。
pipe|n.|管子、菸斗|Something is stuck in the pipe.|有東西卡在管子裡。
powder|n.|粉末|The table is covered with powder.|桌上佈滿了粉末。
rude|adj.|粗魯的|You really are rude, aren't you?|你真的很粗魯，不是嗎？
sausage|n.|香腸|I often go to Chongqing to eat sausages.|我經常去重慶吃香腸。
shelter|n.|避難所|We're going to set up shelters.|我們要建立避難所。
signature|n.|簽名||
abortion|n.|墮胎|Are you for or against abortion?|你支持還是反對墮胎？
accuracy|n.|準確度|I began to doubt the accuracy of his statement.|我開始懷疑他陳述的準確性。
artificial|adj.|人造的|No artificial colours, preservatives or flavours.|不含香料、防腐劑及人造色素。
attorney|n.|律師||
barely|adv.|勉強、幾乎不|I was barely able to work.|我幾乎不能工作了。
beneath|prep.|在…之下|The money was hidden beneath the floorboards.|那些錢藏了在地板下面。
cabinet|n.|櫥櫃、內閣|The tablecloth is in the cabinet.|桌布在櫥櫃裡。
criticism|n.|批評|You are too sensitive to criticism.|你對批評太敏感了。
deposit|n.|押金、存款|You have to give three months' rent as a deposit.|你必須付三個月的房租作為押金。
destination|n.|目的地|They made straight for their destination.|他們直奔目的地。
dirt|n.|泥土、髒汙|The children were playing in the dirt.|孩子們在塵土裡遊戲。
diverse|adj.|多樣的||
export|v.|出口|Exports in January were up 20% over the same period of last year.|一月的出口量比去年同期上升了兩成。
extensive|adj.|廣泛的||
formation|n.|形成||
gather|v.|聚集、收集|You must gather further information.|你們應該收集進一步的資訊。
honestly|adv.|老實說、誠實地|It is a matter of principle with him to answer your questions honestly.|誠實地回答你的問題對他來說是個原則問題。
honor|n.|榮譽||
improvement|n.|改善|Actually, the present method has plenty of room for improvement.|其實現時的方法還有很大的改善空間。
jury|n.|陪審團|The jury's guilty verdict gave rise to widespread debate.|陪審團作出的犯罪判決激起了很大的爭論。
noble|adj.|高尚的、貴族的||
originally|adv.|原本|This poem was originally written in French.|這首詩本來是用法文寫的。
philosophy|n.|哲學|I majored in philosophy at my university.|我在大學主修哲學。
playground|n.|遊樂場|A group of young men are playing handball in the playground.|一群年輕人在操場上打手球。
relate|v.|相關、有共鳴|English and German are two related languages.|英語和德語是兩種相關的語言。
sacred|adj.|神聖的|The guards are sacred and inviolable.|衛兵神聖，不可侵犯。
spy|n.|間諜|One of them is a spy.|他們其中一人是間諜。
suspension|n.|暫停、停職||
tone|n.|語氣、音調|Did you pick up on that strange tone in his voice?|你有沒有發現他說話的語氣有點古怪？
update|v.|更新|This update will be released at 10 o'clock this morning.|這個更新會在今天上午10點發布。
auto|n.|汽車||
burden|n.|負擔|That responsibility is a burden to him.|那個責任對他是個負擔。
casual|adj.|休閒的、隨意的||
chef|n.|主廚|Our chef is very busy today.|我們的廚師今天很忙。
civilian|n.|平民||
controversial|adj.|有爭議的|This theory is very controversial.|z這個理論很有爭議。
disgusting|adj.|噁心的|Don't be so disgusting.|不要這麼噁心。
essay|n.|短文、論說文|Tom is reading an essay.|湯姆在讀一篇短文。
expense|n.|費用|That's enough money to cover the expenses.|那些錢足夠支付費用。
naturally|adv.|自然地|This forest fire was naturally caused.|這場森林大火是自然引起的。
necessarily|adv.|必然|This work is not necessarily easy.|這項工作未必容易。
pants|n.|長褲|I want to buy a pair of pants.|我想買條褲子。
primarily|adv.|主要地||
pub|n.|酒館|I suspect they water down the beer in that pub.|我懷疑那家酒館的啤酒兌水了。
reception|n.|接待處、歡迎會|My cell phone doesn't have any reception.|我手機沒信號。
recipe|n.|食譜||
drawer|n.|抽屜|I found this in your desk drawer.|我在你的桌子抽屜裡找到了這個。
girlfriend|n.|女朋友|You've never had a girlfriend, have you?|你從沒有女朋友，不是麼？
seventy|num.|七十|The temperature today is seventy degrees Fahrenheit.|今天氣溫是華氏七十度。
supermarket|n.|超級市場|I looked for him in the supermarket.|我在超級市場裡找他。
sweater|n.|毛衣|What do you think of this sweater?|你覺得這件毛衣怎麼樣？
amateur|adj.|業餘的|I was still an amateur at that time.|我那時還是個外行。
audio|n.|音訊||
biology|n.|生物學|He's a professor of biology at Harvard.|他是哈佛大學的生物學教授。
canal|n.|運河|The ship sailed through the Suez Canal.|船開過蘇伊士運河。
chamber|n.|房間、議院||
complicated|adj.|複雜的|Life is so complicated.|生活多麼複雜！
delete|v.|刪除|You can delete that now.|你現在可以刪除它。
departure|n.|出發、離開|Due to the worsening weather, the departure was delayed.|由於天氣變差，出發延遲了。
extent|n.|程度、範圍|To what extent can he be trusted?|可以相信他到什麼程度？
folk|n.|人們、民眾||
gap|n.|縫隙、差距|The gap between them has narrowed.|兩人之間的距離已拉近。
household|n.|家庭|How many people are in your household?|他家裡有幾口人？
impressive|adj.|令人印象深刻的|I find her very impressive.|我對她有很深刻的印象。
lightning|n.|閃電|I was scared by the lightning.|我被閃電嚇到了。
motivation|n.|動力、動機||
mount|v.|登上、安裝|She is going to Mount Tate.|她將去立山。
pension|n.|退休金||
permit|v.|允許|Will you permit me to go there?|您允許我去嗎？
proposal|n.|提案、求婚|She turned down his proposal.|她拒絕了他的求婚。
recognition|n.|認可、辨識|She gave me a smile of recognition.|她給了我一個認可的微笑。
slight|adj.|輕微的|I had a slight headache last night.|我昨晚有輕微的頭痛。
socialist|n.|社會主義者|This politician is a typical champagne socialist.|這個政客是典型的香檳社會主義者。
squad|n.|小隊||
strongly|adv.|強烈地||
tension|n.|緊張||
twist|v.|扭轉||
unemployment|n.|失業|What is the unemployment rate at the moment?|目前的失業率是多少？
useless|adj.|無用的|Nothing in nature is useless.|自然中沒有什麼是無用的。
advocate|v.|提倡|I'm just playing the devil's advocate.|我在給魔鬼當辯護士。
clinic|n.|診所|She went to the Takasu clinic.|她去了高須診所。
contrast|n.|對比|The picture is colorful in contrast with this one.|和這幅比起上來，那幅畫的色彩鮮艷多了。
detective|n.|偵探|I am halfway through this detective story.|這本偵探小說我才看到一半。
disability|n.|身心障礙||
element|n.|元素、要素|Self-confidence is the principal element of any great endeavor.|自信是偉大事業的第一要素。
elsewhere|adv.|在別處||
establish|v.|建立||
fence|n.|圍欄|Two children are sitting on the fence.|兩個孩子在柵欄上坐著。
gear|n.|齒輪、裝備|Do you have rain gear with you?|你有沒有帶雨具？
gradually|adv.|逐漸地|The sky has gradually clouded over.|烏雲逐漸佈滿了整個天空。
gravity|n.|重力|Gravity brings everything down to Earth.|重力將一切帶下地球表面。
nail|n.|指甲、釘子|A nail penetrated the car tyre.|車胎被釘子刺穿了。
poet|n.|詩人|I would like to become a poet.|我想要成為詩人。
poverty|n.|貧窮|I've had enough of your anti-science poverty.|我受夠了你的反科學貧窮。
sector|n.|部門、產業||
sink|n.|水槽|Keiko deftly piles up the dishes and takes them to the sink.|惠子巧妙地把碗碟迭起再拿到水槽。
skip|v.|跳過|You definitely should not skip this step.|無論如何都不要跳過這一步。
slavery|n.|奴隸制度|America did away with slavery in 1863.|美國在一八六三年廢除了奴隸制度。
wealthy|adj.|富有的|She's quite wealthy.|她挺富有。
angel|n.|天使|This morning, I saw an angel.|我今晨看見了一個天使。
attract|v.|吸引|He was attracted by her smile.|他被她的笑容吸引住了。
bored|adj.|感到無聊的|If you're bored, I suggest you to go to the cinema.|如果你感到無聊，我建議你去電影院。
cave|n.|洞穴|There are three men trapped in the cave.|共有三人被困洞中。
charity|n.|慈善機構||
cute|adj.|可愛的|My brother gave me a cute doll.|我哥哥給了我一個可愛的娃娃。
eighty|num.|八十|She is now eighty-one years old.|她現在八十一歲了。
fake|adj.|假的|These must be fake.|這些一定是假的。
flesh|n.|肉、肉體|The flesh is mortal.|肉體終有一死。
formal|adj.|正式的|How formal is this ceremony?|這個典禮有多正式？
formula|n.|公式、配方|The chemical formula for water is H-O-H.|水的化學式為H-O-H。
generous|adj.|慷慨的|Mother Nature is generous.|大自然很慷慨。
gray|adj.|灰色的|That gray building?|那棟灰色的大樓嗎？
gross|adj.|總的、噁心的|He is gross, man!|他是個粗魯的人。
laser|n.|雷射|This clinic is doing laser surgery.|這個診所正在做雷射手術。
mentally|adv.|心理上||
mystery|n.|謎、神祕|As the story advances, the mystery unravels.|隨著故事的進行，謎題揭開了。
occupation|n.|職業|What's your occupation?|您的職業是什麼？
patience|n.|耐心|Patience is sometimes the most effective weapon.|耐心有時候是最有效的武器。
pollution|n.|汙染|This village is free from air pollution.|這座村沒有空氣汙染。
privilege|n.|特權|Diplomats are allowed various privileges.|外交官有多種特權。
protest|v.|抗議|What are they protesting against?|她們在抗議啥呀？
publication|n.|出版品||
resist|v.|抵抗|Nothing can resist me to yearn for freedom.|沒有什麼可以阻擋，我對自由的嚮往。
respectively|adv.|分別地||
specifically|adv.|明確地、特別地||
successfully|adv.|成功地|He was extremely happy at having successfully solved the problem.|成功地解決了這個問題，對此他感到十分高興。
trail|n.|小徑、蹤跡||
adopt|v.|採用、領養|If you can't have children, you could always adopt.|如果你不能有孩子，你總能領養。
boot|n.|靴子|I would like to purchase some boots.|我想買些靴子。
chase|v.|追逐||
corn|n.|玉米|I bought a bag of frozen corn.|我買了一包冰凍玉米。
distant|adj.|遙遠的|Today we can go to distant countries easily by plane.|現在我們很容易就能乘飛機去遙遠的國度。
exposure|n.|暴露、曝光||
ideal|adj.|理想的|He's making it clear that he's an ideal husband.|他表明自己是一個理想的丈夫。
legend|n.|傳說|Myths and legends should be handed down from generation to generation.|神話和傳說應該一代一代的傳承下去。
lieutenant|n.|中尉||
mood|n.|心情|He is rarely in a good mood.|他很少心情很好。
muscle|n.|肌肉|The cat didn't move a muscle.|小貓一動也不動。
nod|v.|點頭|My grandfather often nods over his newspaper.|祖父常常邊看報紙邊點頭。
notebook|n.|筆記本|The man is writing in the notebook.|男人正在筆記本上寫東西。
passion|n.|熱情|I love passion fruit juice.|我愛百香果汁。
policeman|n.|男警察|The policeman didn't tow your car away.|警察沒有拖走你的車。
poster|n.|海報|Where are those posters now?|那些海報現在都到哪裡去了？
preserve|v.|保存|They have preserved the building.|他們保存了這建築。
rainy|adj.|下雨的|He said that he was afraid it would be rainy.|他說他怕天會下雨。
skate|v.|溜冰|Can we roller-skate in this park?|我們可以在這個公園裡玩四輪溜冰嗎？
supper|n.|晚餐|You can watch TV after supper.|晚餐之後你才可以看電視。
tag|n.|標籤|I attached my name-tag to my baggage, but it soon came off.|我在我的行李上附上了有我名字的標籤，但是它很快就剝落了。
thirsty|adj.|口渴的|Some foods make you thirsty.|有些食物令人口渴。
tobacco|n.|菸草|Today is World No Tobacco Day.|今天是世界無煙日。
uncomfortable|adj.|不舒服的|Where do you feel uncomfortable?|你哪兒不舒服？
violin|n.|小提琴|Who is the man playing the violin?|那個正在拉小提琴的男人是誰？
weakness|n.|弱點|Human pride is human weakness.|驕傲是人類的弱點。
widespread|adj.|普遍的||
corporate|adj.|企業的|Corporate earnings in the first quarter improved sharply.|企業第一季度收益大幅增長。
accessible|adj.|易到達的、可使用的|Those records are not accessible to the public.|這些記錄不對公眾開放。
acknowledge|v.|承認、致謝|You should acknowledge your failure.|你應該承認自己的失敗。
bare|adj.|赤裸的||
basement|n.|地下室|They cleaned everything, from the basement to the attic.|他們從地下室到閣樓都打掃了。
carpet|n.|地毯|I don't want to buy this carpet.|我不想買這張地毯。
context|n.|上下文、背景|No context, no text.|沒有上下文就沒有詞義。
coverage|n.|報導、涵蓋範圍||
endless|adj.|無止盡的|I cannot bear her endless love.|我受不了她沒完沒了的愛。
garbage|n.|垃圾|Don't forget to take out the garbage.|別忘了把垃圾拿出去。
glove|n.|手套|She left her gloves in the car.|她把她的手套留在車上了。
grain|n.|穀物、顆粒|Waste not a single grain of rice!|一粒米都不要浪費！
horror|n.|恐怖|My brother likes horror movies.|我哥哥喜歡恐怖電影。
identification|n.|身分證明、辨識||
incredible|adj.|難以置信的|It's incredible that your mother speaks six languages!|你母親說六種語言真是讓人難以置信！
label|n.|標籤|The contents of the box are listed on the label.|箱子的內容在標籤上面寫著。
lap|n.|大腿、一圈||
mixture|n.|混合物|Air is a mixture of various gases.|空氣是由許多種氣體組成的混合物。
naked|adj.|赤裸的||
patent|n.|專利||
physician|n.|內科醫師|He saw a physician.|他看到了一位內科醫師。
pitch|v.|投擲、推銷|This is a good place to pitch a tent.|這是搭帳篷的好地方。
rear|n.|後面|The rear-view mirror fell off.|後視鏡跌了下來。
reveal|v.|揭露|Such secrets are always eventually revealed.|這種秘密總有一天會被揭露的。
romantic|adj.|浪漫的|He's a very romantic boyfriend who brings me flowers each night.|他是個非常浪漫的男友，每晚都給我帶花。
runner|n.|跑者|I am the fastest runner.|我是最快的跑者。
significance|n.|重要性|I don't understand its significance.|我沒有領會這個意義。
spray|v.|噴灑|Mary carries pepper spray in her purse.|瑪麗的包裡有胡椒噴劑。
strategic|adj.|策略的||
suite|n.|套房||
bless|v.|祝福||
boxing|n.|拳擊|Boxing is not always a rough sport.|拳擊並不總是一種粗暴的運動。
capture|v.|捕捉|To be honest, we came to capture you.|老實說，我們是來抓你們的。
contrary|adj.|相反的|And yet, the contrary is always true as well.|然而，相反的理論往往也是真的。
dam|n.|水壩||
decrease|v.|減少|My income has decreased ten percent.|我的收入減少了百分之十。
downstairs|adv.|在樓下|Wait for me downstairs.|在樓下等我。
economics|n.|經濟學|He studies economics at university.|他在大學讀經濟學。
efficient|adj.|有效率的|As people get older, their brain cells become less efficient.|隨著人們年齡的增長，其腦細胞就變得比較沒有效率。
establishment|n.|機構、建立||
gentle|adj.|溫和的|She gave the door a gentle push.|她輕輕地推了門。
ghost|n.|鬼|This castle also has a ghost.|這個城堡也有一個鬼。
jam|n.|果醬、堵塞|She used apples to do the jam.|她用蘋果做了果醬。
newly|adv.|新近|Why on earth did you sell your newly-built house?|你到底為什麼把你新建的房子賣了？
odd|adj.|奇怪的、奇數的|One, three, and five are odd numbers.|１、３、５都是奇數。
rarely|adv.|很少|You rarely ever wake up this early.|你很少有這麼早起床。
solve|v.|解決|We have our own problems to solve.|我們有自己的問題要解決。
strawberry|n.|草莓|This ice cream is not strawberry flavoured.|這個冰淇淋不是草莓味的。
substitute|n.|代替品||
suicide|n.|自殺||
typically|adv.|通常、典型地||
unfair|adj.|不公平的|You should've rejected such an unfair proposal.|你本該拒絕一個那麼不公平的提議。
whoever|pron.|無論誰|You may bring whoever wants to come.|誰想來你就帶誰來。
apologize|v.|道歉|Pinocchio, apologize for that, or look out!|匹諾曹，快道歉，不然就小心！
ash|n.|灰燼|The fire reduced the house to ashes.|房子被大火燒成了灰燼。
boost|v.|提升||
bureau|n.|局、處||
colonel|n.|上校||
crack|n.|裂縫|A sharp crack of thunder split the sky.|一道閃電劃破天空。
creature|n.|生物|Without water, no creature could live.|沒有水，沒有生物能夠存活。
deck|n.|甲板|She stood on the deck with her long hair waving in the wind.|她坐在甲板上，長頭髮隨風飛舞。
determination|n.|決心|He made a determination to be a doctor.|他下定了決心要做醫生。
dragon|n.|龍|The year of the dragon has ended.|龍年結束了。
dramatic|adj.|戲劇性的||
hammer|n.|鐵鎚|Where is the hammer?|錘子在哪裡？
litter|n.|垃圾|A lot of people climb the railing, and even litter.|很多人跳過欄杆，還丟垃圾。
marathon|n.|馬拉松|We will take part in the marathon.|我們將參加馬拉松。
ninety|num.|九十|My grandfather lived to be ninety.|我的祖父活到了九十歲。
politician|n.|政治人物|He is an author and a politician.|他是作家，還是政治人物。
priority|n.|優先事項||
react|v.|反應|Tom was the first to react.|湯姆是最先作出反應的。
recorder|n.|錄音機|The teacher played music using a recorder.|老師用錄音機放音樂。
satisfaction|n.|滿意||
scratch|v.|抓、刮||
shade|n.|陰涼處、陰影|We had a rest in the shade.|我們在樹蔭下休息。
solo|adj.|單獨的|I hope you practiced your flute solo!|我希望你練習了你的長笛獨奏！
sunshine|n.|陽光|The lake was gleaming in the bright sunshine.|湖水在耀眼的陽光下閃閃發亮。
whereas|conj.|然而||
admission|n.|入學許可、入場費|The admission is ten dollars a person.|入場費一個人10美元。
bacon|n.|培根||
barrier|n.|障礙||
burst|v.|爆裂|The young girl burst into tears.|這個年輕的女孩淚流滿面。
cattle|n.|牛群|Look after the cattle.|照顧好那些牛！
compromise|v.|妥協|We tried to compromise with them.|我們試著和他們妥協。
convenient|adj.|方便的|When would it be convenient for you?|您什麼時候方便？
crop|n.|農作物|Through genetic modification, we can improve crops.|通過遺傳修飾，我們可以改良農作物。
crystal|n.|水晶||
decent|adj.|像樣的、得體的|Please keep your language decent while my parents are here.|我父母在的時候，請你言語注意分寸。
earthquake|n.|地震|There was a big earthquake last night.|昨晚有一場大地震。
forth|adv.|向前||
grape|n.|葡萄|I like grape jelly best.|我最喜歡吃葡萄果凍。
inform|v.|通知|Please inform me when to start.|請通知我何時開始。
layer|n.|層||
organic|adj.|有機的|Tom and Mary own a small organic farm.|湯姆和瑪麗擁有一個小型的有機農場。
poetry|n.|詩歌|He prefers poetry to fiction.|比起小說，他更喜歡詩歌。
recall|v.|回想、召回|I can't recall the last time we met.|我想不起來我們上次見面的情況了。
sake|n.|緣故|My father doesn't drink too much sake.|我爸爸不喝太多的燒酒。
scholarship|n.|獎學金|He won a scholarship to study in Germany.|他贏取了一份去德國留學的獎學金。
southeast|n.|東南方||
swift|adj.|迅速的|The stream is not very swift.|水流不是很急。
trousers|n.|長褲|I bought two pairs of trousers.|我買了兩條褲子。
urgent|adj.|緊急的|There is an urgent message for you.|你有一個緊急的訊息。
vertical|adj.|垂直的||
wallet|n.|皮夾|She is looking for her missing wallet.|她正在找她不見了的皮夾。
educational|adj.|教育的|I found the field trip very educational.|我發現實地考察很有教育意義。
scared|adj.|害怕的|I get scared just walking past him.|只是從他旁邊走過去我就覺得害怕。
aboard|adv.|在船上、在飛機上|The passengers all went aboard the ship.|乘客全都登上了船。
abstract|adj.|抽象的|Some abstract art is difficult to understand.|一些抽象藝術是很難理解的。
beam|n.|光束、橫梁|This lamp sends out a powerful beam.|這盞燈發出了一個強大的光束。
blank|adj.|空白的|I asked him point-blank.|我直接地問了他。
boyfriend|n.|男朋友|She got a present from her boyfriend.|她的男朋友送了一份禮物給她。
chalk|n.|粉筆|Please bring me two pieces of chalk.|給我拿兩根粉筆來，謝謝。
corrupt|adj.|貪汙的|The file is corrupt.|文件已損壞。
cricket|n.|蟋蟀、板球|That's not a cricket, that's a grasshopper.|那不是蟋蟀。是螞蚱！
gender|n.|性別||
intense|adj.|強烈的|How are you keeping off this intense heat?|你是怎麼避開這酷暑的？
invitation|n.|邀請|Unfortunately I must decline your invitation.|很遺憾我無法接受您的邀請。
lecture|n.|演講、講課|That lecture was a waste of time.|聽這場演講真是浪費時間。
missile|n.|飛彈||
northwest|n.|西北方||
occasionally|adv.|偶爾|The mother occasionally reread her son's letter.|這位母親偶爾會重溫她的兒子的信件。
organ|n.|器官、風琴|Are you able to play organ?|你能演奏管風琴嗎？
pepper|n.|胡椒、甜椒|Pass me the salt and pepper, please.|請把鹽和胡椒粉拿給我。
pile|n.|一堆||
plug|n.|插頭|Have you pulled the plug out?|你拔了插頭了嗎？
reduction|n.|減少||
resource|n.|資源|The one resource more precious than any other was land.|唯一比無論什麼資源都珍貴的是土地。
scream|v.|尖叫|I heard someone scream.|我聽到尖叫聲。
shell|n.|殼、貝殼|I found a beautiful shell on the shore.|我在海灘上發現了一個漂亮的貝殼。
subsequent|adj.|隨後的||
sweat|v.|流汗|The sweat was dripping off my brow.|汗水從我的額頭上滴落。
thunder|n.|雷聲|The thunder scared the children.|雷聲嚇到孩子了。
visible|adj.|看得見的|The shadow of the stick is visible.|立竿見影。
acquire|v.|獲得|They sent their son to Europe to acquire culture.|他們送他們的兒子到歐洲去學習文化。
alike|adj.|相像的|Those two are exactly alike.|那兩個是一模一樣的。
arrow|n.|箭、箭頭|Time flies like an arrow; fruit flies like a banana.|光陰飛逝如箭；果蠅喜歡香蕉。
bend|v.|彎曲|I can't bend my right arm.|我無法彎曲我的右手臂。
boundary|n.|界線||
cage|n.|籠子|She set the bird free from the cage.|她把小鳥從籠子裡釋放出來。
clone|v.|複製||
combine|v.|結合||
commonly|adv.|通常||
companion|n.|同伴|His dog is his good companion.|他的狗是他的好伴侶。
consultant|n.|顧問||
eagle|n.|老鷹|The eagle does not catch flies.|老鷹不會去抓蒼蠅。
efficiency|n.|效率||
embassy|n.|大使館|He has access to the American Embassy.|他有權出入美國大使館。
flexible|adj.|有彈性的||
goodness|n.|善良|Oh my goodness!|我的女神啊！
greeting|n.|問候||
helicopter|n.|直升機|They were rescued by helicopter.|他們被直升機解救。
hence|adv.|因此|Hence, we have to take care of ourselves.|因此，我們必須自己照顧自己。
increasingly|adv.|越來越||
lip|n.|嘴唇|You've got something on your lip.|你的嘴唇上有東西。
mill|n.|磨坊、工廠||
mud|n.|泥巴|He scraped the mud off his boots.|他刮下靴子上的泥巴。
occasion|n.|場合|Tom only wears a suit on special occasions.|湯姆只在特殊場合穿西裝。
owe|v.|欠|How much money do I owe you?|我欠你多少錢？
phenomenon|n.|現象|A rainbow is a natural phenomenon.|彩虹是一種自然現象。
precise|adj.|精確的|The more precise the calculations, the stronger the friendship.|算帳愈是精確，友誼愈是堅定。
profession|n.|專業、職業|He is a doctor by profession.|他的職業是醫生。
resident|n.|居民|How many residents live within this city?|這個城市裡有多少居民？
scarf|n.|圍巾|You're coughing, better bring a scarf.|你咳嗽了，最好帶一條圍巾。
senator|n.|參議員||
separation|n.|分離|One day apart seems like a separation of three years.|一日不見如隔三秋。
ski|v.|滑雪|We went to the mountains to ski.|我們去山上滑雪。
skilled|adj.|熟練的|Skilled soldiers know how to use their environment as a weapon.|熟練的士兵知道怎麼以他們的環境為武器。
sleepy|adj.|想睡的|Brush your teeth, however sleepy you are.|無論你多麼想睡，還是要刷牙。
surgeon|n.|外科醫師|My father is an expert surgeon.|我父親是一名外科專家。
theft|n.|竊盜||
visa|n.|簽證|How long is this visa good for?|這個簽證的有效期限是多久？
appreciation|n.|感謝、欣賞||
athletic|adj.|運動的|The athletic meeting will be put off.|運動會要延期舉行。
commerce|n.|商業|Osaka is the center of commerce in Japan.|大坂是日本的商業中心。
curriculum|n.|課程||
deadline|n.|截止日期|Can they finish this before the deadline?|他們能不能在最後期限之前完成這項工作？
deer|n.|鹿|I followed the deer's tracks.|我跟著鹿的蹤跡。
dive|v.|潛水、跳水|Have you ever tried scuba diving?|你曾試過用水肺潛水嗎？
genuine|adj.|真正的|This might not be a genuine diamond.|這可能不是真的鑽石。
jewelry|n.|珠寶|They broke into the jewelry shop.|他們闖進了珠寶店。
jungle|n.|叢林|The children got lost in the jungle.|孩子們在叢林中迷路了。
log|n.|原木、紀錄|The writer is living in a log cabin.|那個作家生活在小木屋中。
opposition|n.|反對|In the teeth of their strong opposition, we carried out our plan.|雖然受到他們的強烈反對，但我們還是實行了我們的計劃。
ratio|n.|比例||
resort|n.|度假村|Karuizawa is famous as a summer resort.|輕井澤是著名的避暑勝地。
reverse|v.|倒轉、倒車||
sin|n.|罪|Is it always a sin to tell a lie?|說謊總是一種罪嗎？
unfortunate|adj.|不幸的|She is rich, but unfortunate.|她很有錢卻很不幸。
athlete|n.|運動員|That athlete won three times in a row in this tournament.|那位選手在這次比賽中取得了三連勝。
attraction|n.|吸引力、景點|The coral reef is the region's prime attraction.|珊瑚礁是這個地區的主要景點。
comprehensive|adj.|全面的||
consent|n.|同意|We will only consent on that condition.|我們只會在那樣的條件下同意。
destruction|n.|毀滅||
engage|v.|參與、吸引||
fate|n.|命運|She had to accept her fate.|她該接受她的命運。
frequency|n.|頻率|The recent frequency of earthquakes makes us nervous.|最近頻繁的地震讓我們很焦慮。
gene|n.|基因|Some diseases are caused by a defective gene.|一些疾病的產生原因是基因缺陷。
handful|n.|一把、少數|He grabbed a handful of rice.|他抓了一把米。
happily|adv.|快樂地|The two young girls smiled happily.|兩個年輕的女孩高興地微笑了。
harmony|n.|和諧|We must learn to live in harmony with nature.|我們必須學會與自然和諧共處。
headquarters|n.|總部|There was a different kind of atmosphere in the headquarters.|隊部裡，是另外一種空氣。
initiative|n.|主動性、倡議|The initiative measurably improved quality of life for the villagers.|計劃使村民的生活改善了不少。
logic|n.|邏輯|Do you not understand basic logic?|你不懂基本邏輯嗎？
mild|adj.|溫和的|This country has a mild climate.|這個國家的氣候很溫和。
nowadays|adv.|現今|Without an air conditioner, people nowadays cannot live.|現今人們沒有冷氣無法生活。
objective|n.|目標|In the end he achieved his objective.|他終於完成了他的目標。
preference|n.|偏好||
pronounce|v.|發音|This word is difficult to pronounce.|這個字很難發音。
residence|n.|住所||
roughly|adv.|大約|Asia is roughly four times the size of Europe.|亞洲的大小約四倍於歐洲。
selfish|adj.|自私的|Perhaps you are right, I have been selfish.|也許你說得對。我一直都很自私。
strip|n.|長條||
urge|v.|力勸、催促|Lawyers will urge the parents to take further legal action.|律師們會力勸家長們採取進一步的法律行動。
combat|n.|戰鬥||
creation|n.|創作、創造|Love is what gives joy to all creation.|愛把喜悅帶給所有的生命。
manufacturing|n.|製造業|We are planning changes to the manufacturing process.|我們算計著改革生產流程。
bamboo|n.|竹子|There's bamboo growing in the garden.|花園裡有竹子在生長。
belly|n.|肚子|I hit him in the belly.|我打了他的肚子。
booth|n.|攤位、亭子|Where's the nearest telephone booth?|最近的電話亭在哪裡？
consensus|n.|共識||
consumption|n.|消耗、消費|Limit the consumption of white sugar and salt.|限制白糖和鹽的消費。
distinction|n.|區別||
exception|n.|例外|This is an exception to the rule.|這是一個例外。
facial|adj.|臉部的||
fetch|v.|去拿來|Can you fetch the children from school?|你能去學校接小孩嗎？
hunger|n.|飢餓|Hunger urged him to steal.|飢餓促使他偷竊。
hurricane|n.|颶風||
import|v.|進口|We import tea from India.|我們從印度進口茶葉。
input|n.|輸入、意見||
laughter|n.|笑聲|A day without laughter is a day wasted.|沒有笑聲的一天肯定是最為虛度的一天。
lemon|n.|檸檬|This salad tastes of lemon.|這個沙拉有檸檬的味道。
lung|n.|肺|He is afraid of getting lung cancer.|他怕得到肺癌。
luxury|n.|奢侈||
nutrition|n.|營養|She is careful about her child's nutrition.|她很關心孩子的營養問題。
panda|n.|熊貓|Have you ever seen a panda?|你見過熊貓嗎？
pine|n.|松樹|A garden planted with pine trees.|植有松樹的庭院。
poll|n.|民意調查||
pour|v.|倒（液體）||
publish|v.|出版|He had a book on physics published.|他有一本關於物理學的書被出版了。
removal|n.|移除|Early removal of the placenta is very dangerous.|胎盤早剝很危險。
sequence|n.|順序||
shark|n.|鯊魚|Sharks are sensitive to electrical impulses as well as sound.|鯊魚對電子信號和噪音很敏感。
southwest|n.|西南方||
stretch|v.|伸展|On the border, there is a stretch of agricultural land.|邊境上有一片農業區。
advertising|n.|廣告業|He works for an advertising agency.|他為一家廣告公司工作。
anxious|adj.|焦慮的|He was very anxious on the eve of the exam.|考試前夕，他特別焦慮。
bull|n.|公牛|He likes to throw the bull.|他喜歡吹牛。
camel|n.|駱駝|A camel is, so to speak, a ship on the desert.|駱駝，這麼說吧，也就是沙漠中的船。
championship|n.|冠軍賽||
client|n.|客戶|The investor stole the capital of his client.|投資者把他客戶的資金竊取了。
delighted|adj.|高興的|I am delighted to meet you.|很高興認識你。
deny|v.|否認|Do you deny that you went there?|你否認你去了那裡嗎？
disagree|v.|不同意|I disagree with you.|我不同意你的看法。
disappear|v.|消失|I could disappear at any time.|我隨時可以消失。
drill|n.|鑽頭、演練|We had a fire drill yesterday.|我們昨天進行了火警演習。
extend|v.|延長|She extended her stay by five days.|她延長停留五天。
fame|n.|名聲|I don't care for wealth and fame.|我不關心財富和名聲。
forecast|n.|預測、預報|Tomorrow there is a forecast of snow.|明天預報有雪。
genetic|adj.|遺傳的||
hug|v.|擁抱|Someone among them wants to hug you.|他們中有一個人想要擁抱你。
intend|v.|打算|I intend to study abroad next year.|我打算明年出國留學。
leak|v.|漏|Every time it rains, the roof leaks.|每次下雨屋頂就漏水。
progressive|adj.|進步的||
rapidly|adv.|迅速地|World population has rapidly increased.|世界人口急劇增長。
reader|n.|讀者|These books are not fit for young readers.|這本書不是給年輕讀者看的。
receiver|n.|接收器|I put the receiver to my ear.|我把聽筒放到了耳邊。
significantly|adv.|顯著地||
statue|n.|雕像|Their wish is engraved on the base of the statue.|他們的願望被刻在雕像的底座上。
sum|n.|總和|The sum of 5 and 3 is 8.|五和三的總和是八。
Bible|n.|聖經|The novel takes its title from the Bible.|這本小說的名字出自《聖經》。
alert|adj.|警覺的|The tsunami alert was cancelled.|海嘯的警報解除了。
approve|v.|批准|That four-year plan has to be approved.|那個四年計劃必須獲得批准。
architect|n.|建築師|Despite adversity, the architect achieved worldwide fame.|儘管有逆境，建築師還是獲得了享譽全球的榮譽。
basin|n.|盆地、盆||
beneficial|adj.|有益的|Regular exercise is beneficial to good health.|多運動有益健康。
bride|n.|新娘|The bride seems to be very pretty.|新娘好像非常漂亮。
cartoon|n.|卡通||
chick|n.|小雞|The newborn chicks still have not opened their eyes.|剛出生的小雞還沒有睜開眼睛。
column|n.|專欄、圓柱||
constantly|adv.|不斷地|The Red Cross constantly supplies food to the disaster areas.|紅十字會不斷地給災區提供食物援助。
density|n.|密度||
elementary|adj.|初級的|I went to elementary school in Nagoya.|我在名古屋讀的小學。
fleet|n.|艦隊、車隊||
fold|v.|摺疊|Do not fold!|請勿摺疊！
genius|n.|天才|He thought that he was a genius.|他認為他是個天才。
greatly|adv.|大大地|Compared to before, it's already improved greatly.|和以前相比，已經進步了很多。
mechanical|adj.|機械的||
merchant|n.|商人|Merchants only look at the profits.|商人們只看中利益。
officially|adv.|正式地||
poison|n.|毒藥|This poison is very effective in getting rid of roaches.|這毒藥用來治蟑螂很有效。
predict|v.|預測|Einstein predicted that the Sun's gravity would bend light.|愛因斯坦預測太陽的引力會彎曲光線。
priest|n.|神父|My brother has become a priest.|我的兄弟已經成為了牧師。
prominent|adj.|著名的、顯眼的||
radical|adj.|激進的、徹底的|What's radical today may be cliché tomorrow.|今天的激進也許是明天的老生常談。
retirement|n.|退休|You should think about your retirement.|你應該想想你退休。
seldom|adv.|很少|I can seldom find time for reading.|我很少能抽出時間看書。
separately|adv.|分開地|This question must be discussed separately from that one.|這個問題必須分開討論。
substantial|adj.|大量的||
trainer|n.|訓練師|Suddenly the lion came at his trainer.|獅子突然向訓練員撲了過去。
transmission|n.|傳輸、變速箱|Can you drive a manual transmission?|你會開手排車嗎？
unbelievable|adj.|難以置信的||
warehouse|n.|倉庫|Who was it that forgot to lock the door of the warehouse?|是誰忘了把倉庫的門鎖上？
adjust|v.|調整|I can't adjust myself to the climate here.|我不能讓自己適應這裡的氣候。
altogether|adv.|總共、完全|He doesn't altogether trust me.|他並不完全信任我。
assess|v.|評估||
assumption|n.|假設|What is the basis of your assumptions?|您的假設是根據什麼？
beard|n.|鬍子|I know that German with a long beard.|我認識那位長鬍子德國人。
blanket|n.|毯子|The blanket is still wet.|這個毯子還是溼的。
blast|n.|爆炸|News of the recent blast is all over the radio.|收音機廣播充斥著有關最近爆炸的新聞。
bucket|n.|水桶|He collected an entire bucket of water.|他打了一整桶水。
complaint|n.|抱怨、投訴|There is no cause for complaint.|沒有理由抱怨。
concentrate|v.|專心|He concentrated on his studies.|他專心於學習。
consequence|n.|後果|I'm prepared to accept the consequences.|我準備好了承擔後果。
continent|n.|大陸、洲|Africa is a continent, but Greenland isn't.|非洲是一個大陸，而格陵蘭不是。
cookie|n.|餅乾|Take as many cookies as you want.|想吃多少餅乾就吃多少。
eve|n.|前夕|He worries excessively on the eve of exams.|考試前夕，他特別焦慮。
faculty|n.|全體教師||
feedback|n.|回饋|The company welcomes feedback from consumers who use their products.|公司歡迎消費者對他們產品的反饋。
flame|n.|火焰|Sulfur burns with a blue flame.|硫磺燃燒著藍色的火焰。
graduation|n.|畢業|I've been really busy with my graduation dissertation recently.|我最近真忙於我的畢業論文。
inn|n.|小旅館|A fire broke out at the inn where they were staying.|火警發生在他們住的旅館。
invest|v.|投資|He invested his money in stocks.|他把錢投資於股票。
manual|n.|說明書|Such manuals should be written in simpler language.|這種說明書應該寫得簡單易懂一點。
nationwide|adj.|全國的||
nest|n.|巢|Little by little, the bird made his nest.|鳥一點一點地築巢。
punch|v.|用拳打||
quantity|n.|數量|Quality is more important than quantity.|數量不如質量。
railroad|n.|鐵路|The railroad is parallel to the road.|鐵路與公路平行。
rainbow|n.|彩虹|How long is the Rainbow Bridge?|彩虹橋有多長？
scan|v.|掃描||
scare|v.|使害怕|He was scared you would shoot him.|他害怕你會開槍打他。
sufficient|adj.|足夠的|I have not yet collected sufficient materials to write a book.|我還沒有收集到足夠的材料來寫一本書。
virtual|adj.|虛擬的||
grab|v.|抓取|Grab a hold of the rope.|抓住繩子。
therapy|n.|治療||
accommodation|n.|住宿||
ambulance|n.|救護車|Do you need an ambulance?|你需要救護車嗎？
ashamed|adj.|感到羞愧的|He is not ashamed of being poor.|他不因貧窮而感到羞愧。
cigarette|n.|香菸||
clinical|adj.|臨床的|Not all clinical studies are hypothesis-driven.|不是所有的臨床研究都是假設驅動的。
define|v.|定義||
disorder|n.|失調、混亂|His room was in disorder.|他的房間亂七八糟。
fried|adj.|油炸的|I ate fried rice and drank some beer.|我吃了炒飯，也喝了啤酒。
grave|n.|墳墓|She carried that habit to her grave.|她到死都改不了那個習慣。
investigate|v.|調查|A committee was constituted to investigate prices.|為了調查物價，成立了一個委員會。
laundry|n.|待洗衣物|Where should I put my laundry?|我應該把我要洗的衣服放在哪裡？
northeast|n.|東北方||
observe|v.|觀察|The doctor continued to observe the patient's behavior.|醫生繼續觀察病人的一舉一動。
pulse|n.|脈搏|The doctor is taking the patient's pulse.|醫生正在量病人的脈搏。
stability|n.|穩定||
treaty|n.|條約|The treaty was not a success.|談判沒有成功。
unhappy|adj.|不快樂的|Even with all his money, he's unhappy.|儘管他有那麼多錢，他並不快樂。
unlikely|adj.|不太可能的|That would be unlikely.|那不太可能。
accomplish|v.|完成|How did you accomplish this?|你怎麼完成的？
adequate|adj.|足夠的|This meal is adequate for three.|這飯足夠三個人吃。
apology|n.|道歉|You owe me an apology for that.|關於那件事你欠我一個道歉。
beg|v.|乞求|I beg you, give me a visa.|拜託您，請給我一張簽證。
bowling|n.|保齡球|At night, we usually go bowling.|我們經常在夜晚打保齡球。
calendar|n.|日曆|She hung the calendar on the wall.|她把日曆掛在牆上了。
careless|adj.|粗心的|A careless person is apt to make mistakes.|粗心大意的人很容易犯錯。
chant|v.|反覆喊唱||
collective|adj.|集體的|He is making use of the collective's name for his own profit.|他在利用集體的名義，為自己謀利。
craft|n.|工藝||
declare|v.|宣布、申報|Do you have anything to declare?|你有任何要申報的東西嗎？
devil|n.|魔鬼|The man sold his soul to the devil.|這男人把他的靈魂賣給魔鬼。
dip|v.|浸、沾||
disturbing|adj.|令人不安的|Please refrain from disturbing me.|請不要打擾我。
dot|n.|點|She bought two pairs of polka dot stockings.|她買了兩雙波點絲襪。
enable|v.|使能夠|This bird's large wings enable it to fly very fast.|那隻鳥憑藉自己巨大的翅膀能飛得很快。
freezing|adj.|極冷的|The temperature has been below freezing for several days.|零度以下的氣溫持續了好幾天。
granddaughter|n.|孫女||
graph|n.|圖表||
hardware|n.|硬體||
humorous|adj.|幽默的|The writer is very humorous.|作家很有幽默感。
intellectual|adj.|智力的||
retire|v.|退休|His decision to retire surprised all of us.|他要退休的決定讓我們都感到吃驚。
savage|adj.|野蠻的||
shield|n.|盾牌||
similarly|adv.|同樣地||
slim|adj.|苗條的||
stem|n.|莖||
summit|n.|山頂、高峰會||
withdraw|v.|提款、撤回|You may as well withdraw from the club right away.|你還不如立刻退出這個俱樂部。
authentic|adj.|道地的、真正的||
collar|n.|衣領||
distinct|adj.|明顯不同的|Those two ideas are quite distinct.|這完全是兩個不同的觀點。
effectively|adv.|有效地||
estimate|v.|估計|At a rough estimate, I would say the job will take two weeks.|我想這工作粗略估計得花上兩個星期的時間。
historic|adj.|有歷史意義的|There are many famous historic buildings in Kyoto.|京都有很多有名的古建築。
initially|adv.|起初|It was much worse than we initially thought.|事情比我們最初想象的更嚴重。
intelligent|adj.|聰明的|The dolphin is a very intelligent animal.|海豚是十分聰明的動物。
interaction|n.|互動||
loop|n.|環、迴圈||
madam|n.|女士||
monster|n.|怪物|A huge monster is coming down the mountain.|從山上走來一隻巨大的怪物。
nineteen|num.|十九||
nut|n.|堅果、螺帽|This squirrel is allergic to nuts.|這隻松鼠對堅果過敏。
overseas|adv.|在海外|I'd like to make an overseas call.|我想打個國際電話。
recreation|n.|休閒娛樂||
remarkable|adj.|非凡的|He has a remarkable aptitude for music.|他有非凡的音樂天份。
shallow|adj.|淺的|Between you and me, he's a shallow thinker.|他思想膚淺，這個我們知道就好。
sole|adj.|唯一的|That's my sole concern.|這是我唯一關心的。
sponsor|n.|贊助商|Prospectuses must be signed by two sponsor representatives.|招股說明書必須由兩名保薦代表人簽字。
strengthen|v.|加強|It will also help to strengthen the city's economy.|它也會促進城市的經濟發展。
sunset|n.|日落|Even after sunset there was little moderation in the temperature.|甚至在日落之後，氣溫也不見降低。
transform|v.|使轉變||
workplace|n.|職場||
worship|v.|崇拜|The Greeks used to worship several gods.|希臘人以前是信奉多神的民族。
arctic|adj.|北極的|A few months later they return to their breeding grounds in the Arctic.|數月後，牠們回到了北極的繁殖地。
cloth|n.|布|She cut up the cloth to make bandages.|她裁布做繃帶。
container|n.|容器、貨櫃|These containers are airtight.|這些容器是密封的。
crucial|adj.|關鍵的|This is a crucial point.|這是一個關鍵點。
dependent|adj.|依賴的|This is obviously dependent on the relationship...|這明顯就是靠關係。
differ|v.|不同|We differ from them in some respects.|我們有某些地方和他們不同。
eager|adj.|渴望的|She is eager to live in Australia.|她渴望住在澳洲。
elect|v.|選舉|A person like that would have no trouble getting elected president.|像他那樣的人，很容易贏總統選舉。
experimental|adj.|實驗的||
filter|n.|過濾器|He has no filter for what he says.|他說話很沒分寸。
fur|n.|毛皮|Fur coats are on sale.|毛皮大衣在打折。
gulf|n.|海灣||
harvest|n.|收成|Who seeds wind, shall harvest storm.|播種風，收成暴風。
headline|n.|標題||
involve|v.|牽涉、包含||
junk|n.|垃圾、廢物||
ladder|n.|梯子|He placed the ladder against the fence.|他把梯子倚著柵欄放。
mineral|n.|礦物|That country is rich in mineral resources.|那個國家擁有豐富的礦物資源。
modest|adj.|謙虛的|Try to be a bit more modest.|謙虛一點。
orbit|n.|軌道|Many moons orbit around Saturn.|許多衛星繞著土星運行。
paragraph|n.|段落|This paragraph is vague.|這一個段落是模糊不清的。
partnership|n.|合作關係|We have reached a partnership agreement.|我們達成了合夥協議。
passive|adj.|被動的|Watching TV is a passive activity.|看電視是一種被動的活動。
pill|n.|藥丸||
rape|n.|強暴||
reject|v.|拒絕|Many people rejected the invitation to the welcome party.|許多人拒絕了歡迎會的邀請。
revenge|n.|報復||
tin|n.|錫、罐頭|Can you tell silver and tin apart?|你能分辨銀和錫嗎？
trunk|n.|樹幹、後車廂|The woodpecker is pecking the tree trunk vigorously.|啄木鳥正在使勁地啄樹幹。
abandon|v.|放棄、拋棄|We have to abandon the plan.|我們必須放棄這個計劃。
acceptable|adj.|可接受的||
arch|n.|拱門||
bounce|v.|彈跳|You'll bounce back.|你會東山再起的。
concentration|n.|專注、濃度||
confused|adj.|困惑的|I was very confused by his questions.|我對他的問題感到很困惑。
convenience|n.|便利|The convenience store ran out of business.|便利店出兌。
copper|n.|銅|Copper and silver are both metals.|銅和銀都是金屬。
deliberately|adv.|故意地|He deliberately exposed her to danger.|他故意令她陷入險境。
dignity|n.|尊嚴|Your action has offended his dignity.|你的行為已經冒犯了他的尊嚴。
dimension|n.|尺寸、維度||
dispute|n.|爭議||
ferry|n.|渡輪|There were not more than one hundred passengers on board the ferry.|渡輪上的乘客不多於一百人。
handwriting|n.|筆跡|She has very nice-looking handwriting.|她的筆跡很美。
healthcare|n.|醫療保健||
helmet|n.|安全帽|You need to wear a helmet.|你需要戴安全帽。你需要戴頭盔。
invent|v.|發明|The telephone was invented in 1876 by Bell.|電話於1876年由貝爾所發明。
keeper|n.|看守人|He's a goal keeper.|他是守門員。
killer|n.|殺手||
margin|n.|邊緣、利潤||
membership|n.|會員資格|I applied for membership in the association.|我申請成為協會會員。
moderate|adj.|適度的|Moderate exercise is necessary for good health.|適度運動對身體健康是必要的。
pit|n.|坑||
possess|v.|擁有|My uncle is possessed of great wealth.|我叔叔擁有很多的財富。
psychological|adj.|心理的||
stroke|n.|中風、筆畫||
subscribe|v.|訂閱|Do you subscribe to any magazines?|你有訂閱任何雜誌嗎？
tire|n.|輪胎|My bicycle has a flat tire.|我的腳踏車輪胎沒氣了。
utility|n.|公用事業、效用||
vessel|n.|船、容器||
windy|adj.|風大的|It has been windy for two days.|已經颳風兩天了。
adaptation|n.|適應、改編||
bold|adj.|大膽的||
carefully|adv.|小心地|My mother opened the door very carefully.|我媽媽小心翼翼地打開門。
civilization|n.|文明|Imagination is the root of all civilization.|想像力是一切文明的根源。
delicate|adj.|精緻的、脆弱的|He was a weak and delicate child.|他以前是個柔弱的小孩。
disappointment|n.|失望|Tom couldn't conceal his disappointment.|湯姆不能掩飾他的失望。
disturb|v.|打擾|You were considerate not to disturb us.|你考慮周到，沒有打擾我們。
encounter|v.|遭遇|His encounter with her is enriching his inner life.|與她的相遇豐富了他的精神生活。
evaluate|v.|評估||
founder|n.|創辦人||
hen|n.|母雞|Our hens laid a lot of eggs yesterday.|我們養的母雞昨天生了很多蛋。
hip|n.|臀部||
infrastructure|n.|基礎建設||
insert|v.|插入||
lover|n.|愛人||
musician|n.|音樂家|He was destined to become a great musician.|他命中註定要成為偉大的音樂家。
mutual|adj.|互相的|They have mutual respect.|他們互相尊重。
nephew|n.|姪子、外甥||
offensive|adj.|冒犯的|The speaker's comments were highly offensive.|發言人的評論極有攻擊性。
pursue|v.|追求|Some people pursue only pleasure.|有些人只追求快樂。
scope|n.|範圍|This is beyond the scope of my imagination.|這超出了我的想像範圍。
segment|n.|部分、片段||
server|n.|伺服器、服務生|Should we change the server?|是不是應該換個伺服器？
sympathy|n.|同情|Everybody showed sympathy toward the prisoner.|每個人都對囚犯表示同情。
theoretical|adj.|理論的|The Greeks invented a theoretical model of geometry.|希臘人建立了幾何學的理論模型。
transition|n.|過渡、轉變||
transparent|adj.|透明的||
venture|n.|創業、冒險|Who will provide capital for the venture?|誰來為風險投資提供資金？
virtually|adv.|幾乎、虛擬地||
voluntary|adj.|自願的||
wipe|v.|擦|Wipe the sweat from your brow.|擦掉你額頭上的汗。
wrist|n.|手腕|That man grabbed the young girl's wrist.|那個男人抓住了這個年輕女孩的手腕。
acute|adj.|急性的、敏銳的|He's suffering from acute pain in his life.|他一生為急性疼痛所苦。
administrative|adj.|行政的|Who is the Administrative Assistant?|誰是行政助理？
arrange|v.|安排|Can you arrange for a night tour bus?|你能安排一個晚上坐觀光巴士嗎？
behave|v.|表現、守規矩|Sometimes adults behave like children.|有時候成人表現得像兒童。
cabbage|n.|高麗菜|The price of cabbage fell because of overproduction.|由於產量過剩，捲心菜的價格下降了。
clerk|n.|店員、職員|I'm a bank clerk.|我是一名銀行職員。
cloudy|adj.|多雲的|All of a sudden, it became cloudy.|忽然天氣轉為多雲。
considerable|adj.|相當大的|A considerable amount of time and effort have been spent already.|已經花費了很多的時間和精力。
cottage|n.|小屋|There is a cottage beyond the bridge.|橋對面有一間小屋。
dash|v.|急奔|His record is a new world record in the 100-meter dash.|他刷新了百米短跑的世界紀錄。
duke|n.|公爵||
enormous|adj.|巨大的|This will have enormous implications for Algeria.|這將會對阿爾及利亞產生巨大的影響。
firmly|adv.|堅定地|He clutched her arm firmly.|他牢牢地抓住了她的手臂。
flour|n.|麵粉|Mix the flour with two eggs.|把麵粉和兩顆雞蛋混合。
fort|n.|堡壘|Patience is not my forté.|耐心不是我的強項。
inquiry|n.|詢問||
inspire|v.|激勵、啟發|His speech inspired all the boys.|他的演說激勵了所有的男孩。
kindness|n.|善意|I was greatly moved by her kindness.|我深深地被她的仁慈所感動。
kite|n.|風箏|He flew a kite with his son.|他和他的兒子放風箏了。
minus|prep.|減去|How many is nine minus six?|九減六等於多少？
nevertheless|adv.|儘管如此|I am tired; nevertheless, I must finish my homework.|我很累，然而，我必須完成我的回家作業。
oneself|pron.|自己||
pause|v.|暫停|He spoke for ten minutes without a pause.|他不停頓地說了十分鐘。
penalty|n.|處罰|Is the incurrence of this penalty correct?|這個點球的判罰正確嗎？
photography|n.|攝影|I participated in a photography competition.|我參加了一個攝影比賽。
prescription|n.|處方|I'll give you a prescription.|我會給你開個藥方。
screw|n.|螺絲||
slice|n.|薄片|Cut the meat into thin slices.|把肉切成薄片。
spelling|n.|拼字|She made a lot of spelling mistakes.|她犯了很多拼寫錯誤。
spider|n.|蜘蛛|She shrieked whenever she saw a spider.|她一看到蜘蛛就尖叫。
telegraph|n.|電報|Do you know who invented the telegraph?|你知道誰發明瞭電報機嗎？
vary|v.|變化、不同|The price varies with demand.|價格根據需求變化。
assault|n.|攻擊||
awareness|n.|意識|Language is awareness.|語言就是意識。
bullet|n.|子彈|The dog bolted away like a bullet.|那隻狗像子彈飛走了。
cathedral|n.|大教堂|I met her at 8:30p.m at the cathedral.|我和她約了今晚八點半在大教堂見。
clap|v.|鼓掌|We gave the performer a clap.|我們為表演者鼓掌。
conversion|n.|轉換||
evident|adj.|明顯的|It is evident that he has made a mistake.|很明顯的是他犯了錯。
exclusively|adv.|專門地、僅僅||
expectation|n.|期望|Other people's expectations affect how we behave.|其他人的期望會影響我們的行為。
jealous|adj.|嫉妒的|I suppose I felt a little jealous.|我想我感到有點嫉妒。
naval|adj.|海軍的||
neat|adj.|整齊的|She has very neat handwriting.|她的字體很整齊。
negotiate|v.|談判||
neutral|adj.|中立的|Switzerland is a neutral country.|瑞士是一箇中立的國家。
pat|v.|輕拍|I felt somebody pat me on the shoulder.|我感覺有人拍了拍我的肩。
producer|n.|製作人、生產者|Australia is the world's fifth-largest coal producer.|澳大利亞是世界第五大煤炭產地。
replacement|n.|替代、替換品|History develops through the replacement of the old by the new.|新事物取代舊事物推動歷史發展。
roller|n.|滾輪|The shop's roller door is already shut.|商店的卷簾門已經關上了。
sailing|n.|帆船運動|I often go sailing on weekends.|我經常在週末去航海。
steep|adj.|陡峭的|The path zigzagged up the steep slope.|這條小路沿著陡峭的斜坡蜿蜒而上。
straw|n.|吸管、稻草||
tunnel|n.|隧道|Where is the longest tunnel in Japan?|日本最長的隧道在哪裡？
uncertain|adj.|不確定的|The father is always uncertain.|父親總是不確定。
complain|v.|抱怨|I have nothing to complain about.|我沒有什麼可抱怨的。
discipline|n.|紀律|Translation is a scholarly discipline.|翻譯是一門學問。
furthermore|adv.|此外||
instantly|adv.|立刻||
invasion|n.|入侵||
outdoor|adj.|戶外的|Children like outdoor activities.|孩子們喜歡戶外活動。
palm|n.|手掌、棕櫚|How tall do most palm trees grow?|棕櫚樹最高是多高？
shed|n.|棚子|You need to shed some pounds.|你需要甩掉幾磅。
substance|n.|物質|Water and ice are the same substance in different forms.|水和冰雖然形態不同，但其實是同一種物質。
usage|n.|用法、使用量||
adapt|v.|適應|He has the problem of adapting to a new way of life.|他在適應新的生活方式上有問題。
bean|n.|豆子|What's your favorite way to cook beans?|你最喜歡用什麼方法煮豆子？
circus|n.|馬戲團|That is a circus!|那是個馬戲團！
colleague|n.|同事|Our colleague's mother passed away.|我們同事的母親過世了。
commissioner|n.|委員、局長||
construct|v.|建造|After reading his books I feel I can construct a house.|讀完他的書後，我覺得我可以構建一棟房子。
crowded|adj.|擁擠的|It seems less crowded during the week.|平日似乎比較不擁擠。
expose|v.|使暴露|Skin shouldn't be exposed to sunlight for too long.|不要把皮膚長時間暴露在陽光裡。
hydrogen|n.|氫|Water is made up of oxygen and hydrogen.|氧和氫組成了水。
jaw|n.|下巴|He got a broken jaw and lost some teeth.|他磕碎了下巴，掉了幾顆牙。
needle|n.|針|My hands were shaking too much to thread the needle.|我的手抖得太厲害，沒法穿針了。
oval|adj.|橢圓形的||
porter|n.|搬運工||
tidy|adj.|整潔的|The cottage was clean and tidy.|小屋乾淨又整潔。
admire|v.|欽佩|Visitors to Switzerland admire the Alps.|遊客到瑞士欣賞阿爾卑斯山。
afterwards|adv.|之後|Afterwards, he set off for Villain Valley.|然後他出發去了惡人谷。
ankle|n.|腳踝|She twisted her ankle while she was doing exercise.|她鍛鍊時扭傷了腳踝。
bachelor|n.|學士、單身漢||
caution|n.|謹慎|Caution, dangerous dog!|小心惡犬！
characteristic|n.|特徵|I got over the difficulty with my characteristic tenacity.|我憑韌性克服了困難。
comic|n.|漫畫|I found the comic book very interesting.|我發現這本漫畫書非常有趣。
delight|n.|欣喜|Tom was delighted by the idea.|湯姆為這個想法欣喜。
designer|n.|設計師|She hopes to become a designer.|她希望成為一名設計師。
disappointed|adj.|失望的|I was disappointed with his speech.|我對他的演說感到失望。
employer|n.|雇主||
essentially|adv.|本質上|It is essentially a question of time.|它本質上是一個時間的問題。
explosion|n.|爆炸|What was the cause of the explosion?|爆炸的原因是什麼？
fluid|n.|液體||
fortunate|adj.|幸運的|You are very fortunate that you have such friends.|你們很幸運有這樣的朋友們。
frontier|n.|邊境、尖端||
generate|v.|產生|An electric current can generate magnetism.|電流可以產生磁性。
grasp|v.|抓緊、理解|The drowning man grasped at the rope.|那個溺水的男人抓緊了繩子。
handy|adj.|便利的|It really comes in handy.|這真的能派上用場。
harmful|adj.|有害的|This medicine doesn't have any harmful side effects.|這個藥沒有有害的副作用效果。
imagination|n.|想像力|Imagination affects every part of our lives.|想像力影響著我們生活的各個方面。
interpretation|n.|解釋、詮釋|It is subject to interpretation.|這件事靠個人的立場來解釋。
kit|n.|工具組|Don't forget to take the first-aid kit.|別忘了帶上急救箱。
nasty|adj.|令人討厭的|She gives me a nasty look every time she sees me.|她每次看見我都給露出厭惡的眼神。
portable|adj.|可攜式的|The device is portable.|設備是便攜的。
portrait|n.|肖像||
productive|adj.|有生產力的|You are really very productive today.|你今天真的很有生產力。
resign|v.|辭職|Is there any chance that he'll resign?|他有可能辭職嗎？
safely|adv.|安全地|The boat was piloted safely into harbor.|船被安全地領入港口。
steak|n.|牛排|How would you like your steak?|您的牛排要幾分熟？
thorough|adj.|徹底的||
trash|n.|垃圾|Don't throw trash here.|別在這兒扔垃圾。
unity|n.|團結|Unity, justice and freedom are the pledge of fortune.|團結、公正和自由是幸福的保證。
aloud|adv.|出聲地||
cheek|n.|臉頰|Tears ran down Alice's cheeks.|淚水沿著愛麗絲的臉頰流下來。
coincidence|n.|巧合|It could be just a coincidence.|可能只是巧合。
conscience|n.|良心||
continuous|adj.|連續的|But your function isn't Lipschitz continuous!|可是你的函數不符合利普希茨條件！
employ|v.|雇用|His age didn't enter into our decision not to employ him.|我們決定不錄用他時，並沒有考慮他的年齡問題。
excess|n.|過量|The load of the truck was in excess of three tons.|貨車的載貨量超過了三噸。
explicit|adj.|明確的||
highlight|v.|強調||
identical|adj.|完全相同的|No two words are identical in meaning.|每一個字的意思都是獨特的。
inspiration|n.|靈感|My mother was an angel and an inspiration to me.|我的母親是一位天使，也是我的靈感來源。
manufacturer|n.|製造商||
marble|n.|大理石||
mum|n.|媽媽|Say hello to your mum for me.|代我問候你媽媽。
nonsense|n.|胡說|What nonsense are you talking now?|你胡說什麼呢？
operational|adj.|運作中的||
pillow|n.|枕頭|Could I have a pillow and blanket?|給我一個枕頭和毛毯好嗎？
preview|n.|預覽、預告||
promotion|n.|升遷、促銷|Recently T Mall has had a sales promotion on cell phones.|最近天貓上有手機促銷活動。
pronunciation|n.|發音|Your pronunciation is more or less correct.|你的發音差不多對了。
puzzle|n.|拼圖、謎題|Have you worked the puzzle out?|你解開謎團了嗎？
repeatedly|adv.|反覆地||
scholar|n.|學者|He is very much of a scholar.|他是一位非常了不起的學者。
snap|v.|啪地折斷|Sorry, I didn't mean to snap at you.|對不起，我並不想對你發火。
superb|adj.|極好的||
tendency|n.|傾向|It seems to me that she has a tendency to exaggerate.|在我看來，她有一種誇張的傾向。
toast|n.|吐司、敬酒|Keiko, do you have any buttered toast?|惠子，你有奶油吐司嗎？
transformation|n.|轉變||
underwear|n.|內衣褲|My underwear is dirty.|我的內衣髒了。
veteran|n.|退伍軍人、老手||
waist|n.|腰|He got wet from the waist to the knees.|他從腰部到膝蓋都濕了。
absurd|adj.|荒謬的|It's absurd of you to do that.|你那麼做真是太過荒謬了。
alliance|n.|聯盟||
ballet|n.|芭蕾||
bargain|n.|划算的東西|I got the bicycle at a bargain.|我討價還價地買到了這輛腳踏車。
brake|n.|煞車|The brake stopped working.|剎車失靈了。
bronze|n.|青銅||
buddy|n.|好朋友||
businessman|n.|商人|He's a successful businessman.|他是個成功的商人。
cab|n.|計程車|She went to the museum by cab.|她搭計程車到博物館。
collision|n.|碰撞||
congratulations|n.|恭喜|Congratulations on your face.|恭喜你的臉。
convinced|adj.|確信的|I am fully convinced of your innocence.|我完全相信你是清白的。
correction|n.|更正||
dean|n.|院長||
demonstrate|v.|示範、證明||
dose|n.|（藥物的）一劑||
elegant|adj.|優雅的|She looks very elegant.|她看上去十分優雅。
elite|n.|菁英||
feast|n.|盛宴||
frost|n.|霜|We had a heavy frost this morning.|今天早上下厚霜了。
homeland|n.|祖國||
hop|v.|單腳跳||
implement|v.|執行|Our company will implement new price standards regarding this product.|關於這個產品，我公司將執行新的價格標準。
insane|adj.|瘋狂的|He behaves as if he were insane.|他表現得像瘋了一樣。
lame|adj.|跛的、遜的|The new Harry Potter movie is pretty lame.|哈利波特的新片十分差。
loyal|adj.|忠誠的|To whom are you loyal: me or the king?|你忠於我還是國王？
mainland|n.|大陸、本土|Tomorrow, I am coming back from Hong Kong to the mainland.|明天我要從香港去趟內地。
opponent|n.|對手|Our team defeated our opponent 5-4.|我們這隊5-4擊敗對手。
patch|n.|補丁|Let's patch up our argument.|咱們停止爭吵和好吧。
radar|n.|雷達||
reservation|n.|預訂|Please reconfirm the reservation by March 10.|請在3月10日前再次確認預訂。
sigh|v.|嘆氣|She gave out a sigh of relief.|她鬆了一口氣。
solely|adv.|僅僅||
tense|adj.|緊張的|He was tense with his new business.|他對他的新業務感到緊張。
wireless|adj.|無線的||
wrap|v.|包裝|Please wrap it like a Christmas present.|請把它包裝得像一個聖誕禮物。
blade|n.|刀片|The knife has a keen blade.|這把刀的刀鋒很利。
bulk|n.|大量、大批||
cargo|n.|貨物|The cargo ship arrived four hours early.|貨船早到了四小時。
confusion|n.|混淆、困惑|The accident caused traffic confusion.|那場意外使交通大亂。
electronics|n.|電子產品||
emotion|n.|情緒|You should learn to control your emotions.|你應該學會控制自己的情緒。
emphasis|n.|強調|This point deserves special emphasis.|這個論點值得強調。
excitement|n.|興奮|She turned over the page with excitement.|她興奮地翻了翻書頁。
fisherman|n.|漁夫|My father is a skilled fisherman.|我爸爸是個釣魚高手。
humor|n.|幽默|You've got a great sense of humor.|你有很好的幽默感。
insight|n.|洞察力||
nerve|n.|神經、膽量|She had the nerve to speak out.|她有膽量說出來。
overnight|adv.|一夜之間|We stayed overnight in Hakone.|我們在箱根過了夜。
partially|adv.|部分地|You're partially correct.|你部分正確。
practically|adv.|實際上、幾乎|The famous hotel was practically destroyed by a large fire.|著名的飯店幾乎被大火燒燬了。
qualify|v.|有資格||
raid|n.|突襲||
respective|adj.|各自的|Go to your respective seats.|請回到你們各自的座位。
sandy|adj.|沙質的||
trace|n.|痕跡|There is a trace on the table.|桌子上有個痕跡。
bother|v.|打擾|May I bother you for a moment?|我可以打擾你一下嗎？
consist|v.|組成、包含|The committee consists of scientists and engineers.|委員會是由科學家和工程師組成的。
dull|adj.|乏味的、鈍的|If not for music, the world would be a dull place.|如果沒有了音樂，這個世界一定會變得十分枯燥乏味。
equally|adv.|同樣地||
fare|n.|車資|What is the fare from Osaka to Akita?|從大阪到秋田的車費是多少？
fitness|n.|健康、健身||
float|v.|漂浮|He was the first man to float in space.|他是世上第一個在太空中飄浮的人。
idiot|n.|白痴||
incorrect|adj.|不正確的|Strictly speaking, this sentence is grammatically incorrect.|嚴格地講，這句話語法上有錯誤。
makeup|n.|化妝品|You are so beautiful, you do not need to use makeup.|你很美，甚至不必使用化妝品。
mortgage|n.|房貸||
narrative|n.|敘述||
oppose|v.|反對|Do you support or oppose abortion?|你支持還是反對墮胎？
potentially|adv.|潛在地||
squeeze|v.|擠||
swap|v.|交換||
unconscious|adj.|失去意識的|He was discovered unconscious on the floor of the kitchen.|他被人發現倒在廚房的地板上，不省人事。
virtue|n.|美德|Patience is the most beautiful virtue.|忍耐是最美的美德。
workforce|n.|勞動力||
acre|n.|英畝|That pasture is ten acres.|那個牧場有十英畝大。
amendment|n.|修正案||
arise|v.|出現|A new difficulty has arisen.|出現了新困難。
assignment|n.|作業、任務|The assignment took me longer than I had expected.|我用了比我預期更長的時間來完成作業。
cherry|n.|櫻桃|Right now is the time of year to see the cherry blossoms.|現在是看櫻桃樹的期間。
chill|v.|冷卻、放鬆|It's better to chill white wine before you serve it.|在你侍酒前最好先將白葡萄酒冷卻一下。
classification|n.|分類||
clue|n.|線索|The police didn't find any clues.|警方沒有發現任何線索。
collapse|v.|倒塌|If there's a big earthquake, the house could really collapse!|若有大地震，房屋會倒塌呀！
compound|n.|化合物||
conscious|adj.|有意識的||
defensive|adj.|防禦的||
dial|v.|撥號|In the case of fire, dial 119.|遇到火警時，撥打119。
directory|n.|通訊錄、目錄|May I see the telephone directory?|我能看看電話簿嗎？
foreigner|n.|外國人|That company is managed by a foreigner.|這家公司由一個外國人經營。
forum|n.|論壇||
impress|v.|使印象深刻|Wow, she’s got a lot of pace, I’m impressed!|哇，她真是神速啊，真讓我印象深刻！
jar|n.|罐子|There are some cookies in the jar.|罐子裡有一些餅乾。
liver|n.|肝臟|I have a corner in my liver just for you, alcohol.|我在肝裡留個只給你的地方，酒精。
overhead|adv.|在頭頂上|I saw a helicopter flying overhead.|我看見一架直升飛機在頭頂飛。
painter|n.|畫家|You are a good painter, aren't you?|你是個很棒的畫家，不是嗎？
printer|n.|印表機|Please replace the empty ink cartridge in the printer.|請把列印機裡面的空的墨粉鼓換掉。
proceed|v.|繼續進行||
restore|v.|恢復、修復||
rifle|n.|步槍|He carried a rifle on his shoulder.|他把步槍背在他的肩上。
rival|n.|對手|Don't hold your rival cheap.|不要輕視了對手。
sadly|adv.|悲傷地、可惜||
sleeve|n.|袖子|Roll up your right sleeve.|捲起你右邊的袖子。
structural|adj.|結構的||
thankful|adj.|感謝的|I am thankful to have been given the experience of life.|我很感激我能夠領受到這樣的人生體驗。
triangle|n.|三角形|A triangle has 3 corners, and a hexagon has 6 corners.|三角形有三個角，而六邊形有六個角。
tropical|adj.|熱帶的||
unnecessary|adj.|不必要的|I believe this was unnecessary.|我相信這是不必要的。
affection|n.|喜愛、感情|Everyone knows of his affection for that dog.|每個人都知道他對那狗的感情。
altitude|n.|海拔高度|The plane flew at an altitude of 3,000 meters.|飛機在三千米的高空飛行。
artistic|adj.|藝術的|In addition, she has an artistic flair.|此外，她有藝術家天賦。
aviation|n.|航空|His dream is to become a space aviation engineer.|他的夢想是成為航天航空工程師。
barrel|n.|大桶||
beloved|adj.|心愛的|He lost his most beloved son.|他失去了最愛的兒子。
cop|n.|警察|Don't let the cops find a heater on you.|不要給警察發現你身上有槍。
creek|n.|小溪||
crush|v.|壓碎|He has had a crush on her.|他一直暗戀著她。
educate|v.|教育|People are more educated now than they used to be.|現在的人教育程度比以前高得多。
fierce|adj.|激烈的、兇猛的||
fraud|n.|詐欺||
garlic|n.|大蒜|The food tasted slightly of garlic.|這個食物嚐起來有一點大蒜味。
legacy|n.|遺產||
lens|n.|鏡片、鏡頭|Through the lens the image was inverted.|圖像在鏡片中呈反向。
lounge|n.|休息室||
loyalty|n.|忠誠||
magnetic|adj.|磁性的||
mysterious|adj.|神祕的|This place has a mysterious atmosphere to it.|這個地方的氣氛很神秘。
notion|n.|概念||
outline|n.|大綱、輪廓||
partial|adj.|部分的|Departure is a partial death but death in essence is not only departure.|離開是部分的死亡，而死亡不僅僅是離開。
pear|n.|梨子|This pear smells nice.|這隻梨聞上去很香。
receipt|n.|收據|I'd like a receipt, please.|麻煩我要一張收據。
reflection|n.|倒影、反省|My cat peers bemusedly at her reflection in the water.|我的貓兒一臉迷惘地盯著自己在水中的倒影。
resolve|v.|解決|This case might not get resolved for a while.|這個案件可能不會在短時間內就解決。
revolutionary|adj.|革命性的||
scandal|n.|醜聞|He admits being involved in the scandal.|他承認自己與這宗醜聞有牽連。
sculpture|n.|雕塑||
wax|n.|蠟||
acceptance|n.|接受||
alcoholic|adj.|含酒精的|My mother was an alcoholic.|我母親是個酒鬼。
ambition|n.|抱負|He has ambition, so he works hard.|他有抱負，所以他很努力工作。
bake|v.|烘焙||
bubble|n.|泡泡||
deadly|adj.|致命的||
embrace|v.|擁抱、欣然接受|Tom embraced his father.|湯姆擁抱了他的父親。
enjoyable|adj.|愉快的||
exhibit|v.|展出|I'm going to exhibit my roses at the flower show.|我要把我的玫瑰拿到花展上展示。
fountain|n.|噴泉|I have lost my new fountain pen.|我把我的新鋼筆搞丟了。
glance|v.|瞥一眼|He took a glance at the girl.|他瞥了那個女孩一眼。
hay|n.|乾草||
heritage|n.|遺產、傳統||
infinite|adj.|無限的|There's no doubt: the universe is infinite.|宇宙毫無疑問是無限的。
installation|n.|安裝||
landscape|n.|風景|Sun lights the landscape, pain illuminates the soul.|陽光照亮田野，痛苦點亮心靈。
liberation|n.|解放||
moreover|adv.|此外||
offshore|adj.|近海的、境外的||
optional|adj.|可選擇的|Being challenged in life is inevitable, being defeated is optional.|生命中你無法選擇接踵而至的挑戰，但是你可以選擇不成為一個失敗者。
parade|n.|遊行|I caught sight of a parade on my way home.|在回家的路上，我看到一場閱兵式。
paradise|n.|天堂|This park is a little kid's paradise.|這個公園是小孩子的天堂。
preliminary|adj.|初步的||
privacy|n.|隱私|The privacy of people is a joke.|個人隱私就是一個笑話。
retain|v.|保留||
script|n.|劇本、腳本||
snowy|adj.|下雪的||
sometime|adv.|某個時候|Perhaps we could get a drink sometime.|要不我們找時間喝一頓。
stare|v.|盯著看|It isn't polite to stare at people.|盯著人看是不禮貌的。
strictly|adv.|嚴格地|Strictly speaking, the tomato is a fruit.|嚴格地講，番茄是水果。
thriller|n.|驚悚片||
yield|v.|產出、讓步|A 6% yield is guaranteed on the investment.|這投資保證有6%的回報。
biscuit|n.|餅乾|Who's eaten all the biscuits?|是誰把餅乾都給吃了？
elderly|adj.|年長的|She gave her seat to an elderly person.|她把她的座位讓給了一個老人。
eliminate|v.|消除||
hamburger|n.|漢堡|My son is tired of hamburgers.|我的兒子厭煩了漢堡包。
stake|n.|利害關係、木樁|I'll stake my reputation on it.|我賭上我的名聲。
strain|n.|拉傷、壓力|Tom has been under a great deal of strain lately.|湯姆最近壓力特別大。
torture|n.|折磨|They wouldn't stop torturing me.|他們是不會停止折磨我的。
workshop|n.|工作坊||
aggression|n.|侵略、攻擊性||
burial|n.|埋葬||
chorus|n.|合唱、副歌||
cleaner|n.|清潔工、清潔劑|I got this vacuum cleaner for nothing.|我免費得到了這個吸塵器。
conclude|v.|下結論|From this you can conclude that feminism is still necessary.|從這來看，你能因此論定女性主義還是必要的。
confidential|adj.|機密的||
corruption|n.|貪汙||
epic|adj.|史詩般的|I like lyric better than epic.|我喜歡抒情詩多於史詩。
fog|n.|霧|We had a heavy fog in London.|倫敦起了大霧。
gorgeous|adj.|極美的|She is wearing gorgeous silk clothes.|她穿著華麗的絲綢服飾。
monument|n.|紀念碑||
rebuild|v.|重建|There was no money for rebuilding.|沒有重建的錢。
shuttle|n.|接駁車||
snack|n.|點心|There's enough time for a quick snack.|有足夠的時間很快地吃一下點心。
terrorist|n.|恐怖分子||
theater|n.|劇院、戲院|Let's meet in front of the theater.|讓我們在戲院前面碰面。
unite|v.|團結|Workers of the world, unite!|全世界無產者，聯合起來！
virgin|n.|處女||
biography|n.|傳記||
bury|v.|埋葬|They buried him in the graveyard by the church.|他們把他埋葬在教堂旁的墓園。
curve|n.|曲線||
dislike|v.|不喜歡|I'm starting to dislike her.|我開始不喜歡她了。
duration|n.|持續時間||
fist|n.|拳頭|She banged the table with her fist.|她用拳頭拍了桌子。
fond|adj.|喜愛的|She is fond of singing old songs.|她喜歡唱老歌。
foolish|adj.|愚蠢的|You must put an end to this foolish behavior.|你該結束這種愚蠢的行為了。
fry|v.|油炸、煎|Their job is to fry the potatoes.|他們的工作是煎馬鈴薯。
gifted|adj.|有天賦的|He is gifted with perfect wisdom.|他天生擁有完美的智慧。
harsh|adj.|嚴厲的||
horn|n.|喇叭、角|This may sound like blowing my own horn, but ...|這聽起來可能像是我在自吹自擂，但是。
impressed|adj.|印象深刻的|Your résumé has really impressed me.|你的履歷給我留下深刻的印象。
inspection|n.|檢查|Korea allowed an inspection by the IAEA.|韓國允許了國際原子能總署的視察。
install|v.|安裝|The man tried to install his own antenna.|這男人試著安裝他自己的天線。
intensity|n.|強度||
justify|v.|證明合理|The end does not always justify the means.|為了正當目的並非總是可以不擇手段。
lean|v.|傾斜、倚靠|Don't lean against the wall.|別倚著牆。
lemonade|n.|檸檬水||
logical|adj.|合邏輯的|The most logical place to keep your shoes is near the door.|最合邏輯的放鞋處是門口附近。
nursery|n.|托兒所|They send their child to a part-time nursery.|他們送孩子去了幼稚園的半托班。
onion|n.|洋蔥|I don't like the taste of onions.|我不喜歡洋蔥的味道。
pearl|n.|珍珠|His teeth are white like a pearl.|他的牙齒白得像珍珠一樣。
postcard|n.|明信片|Prepare five postcard sized pieces of cardboard.|準備五張明信片大小的硬紙板。
provision|n.|供應、條款||
rally|n.|集會||
representation|n.|代表、呈現||
riddle|n.|謎語|Can you answer this riddle?|你猜得出這個迷語嗎？
rod|n.|桿子||
sincerely|adv.|真誠地|I won’t forgive you unless you apologise sincerely.|我不會原諒你，除非你真誠地道歉。
statistical|adj.|統計的||
tomb|n.|墳墓|What is learned in the cradle is carried to the tomb.|搖籃裡學的帶到墳墓。
tragedy|n.|悲劇|This would be a terrible tragedy.|這將是一個可怕的悲劇。
voyage|n.|航行|He set out on his historic voyage.|他開始了他歷史性的航程。
ache|n.|疼痛|I ache all over.|我全身痠痛。
adjustment|n.|調整||
applicable|adj.|適用的|This law is applicable to all cases.|此法適用於所有情況。
arena|n.|競技場||
cabin|n.|機艙、小木屋|The little cabin was bathed in moonlight.|小木屋沐浴在月光之中。
choir|n.|合唱團||
compensation|n.|補償||
consciousness|n.|意識|Suddenly everything went black and I lost consciousness.|突然一切變成漆黑一片，我失去了意識。
constitutional|adj.|憲法的||
consume|v.|消耗、食用|The Swiss consume a large amount of beer.|瑞士人消耗不少啤酒。
ethnic|adj.|種族的||
foster|v.|培養|This song was written by Foster.|這首歌曲是由福斯特所寫的。
geometry|n.|幾何學|If geometry is the science of space, what is the science of time?|如果說幾何學是空間的科學，那時間的科學是什麼？
infection|n.|感染||
keen|adj.|熱衷的|She is keen on birds and flowers.|她對鳥類和花草很有研究。
mankind|n.|人類|Language is one of the most important inventions of mankind.|語言是人類最重大的發明之一。
mere|adj.|僅僅的|You are no longer a mere child.|你不再只是一個孩子了。
miracle|n.|奇蹟|Love is the miracle of civilization.|愛是人類文明的奇蹟。
observation|n.|觀察|Her acute observation skills make her a very suitable photographer.|她因為敏銳的觀察力，很適合當一名攝影師。
opener|n.|開罐器|That documentary about the environmental crisis was a real eye-opener.|這部有關環境危機的紀錄片真是令人大開眼界。
pregnancy|n.|懷孕||
premium|adj.|高級的||
prospect|n.|前景||
protective|adj.|保護的||
qualification|n.|資格||
residential|adj.|住宅的|Please write underneath your residential address and home number.|請寫下住址和家庭電話。
retreat|v.|撤退|They had no alternative but to retreat.|他們不得不後撤。
sadness|n.|悲傷|She helped him overcome his sadness.|她幫助他平撫了他的悲傷。
socialism|n.|社會主義||
thief|n.|小偷|The thief got in without being noticed.|小偷在沒有被發現的情況下進去了。
whistle|n.|哨子||
alley|n.|小巷||
appetite|n.|食慾|I have a good appetite today.|我今天的食慾很好。
banner|n.|橫幅||
calculate|v.|計算||
colony|n.|殖民地|Zimbabwe was once a colony of Britain.|津巴布韋曾經是英國的殖民地。
consult|v.|諮詢|You should consult your doctor.|你應該諮詢你的醫生。
distinguish|v.|分辨|He can't distinguish between left and right.|他不會分辨左右。
diversity|n.|多樣性||
dynasty|n.|朝代|Both of these are Song Dynasty block-printed editions.|這兩本都是宋本。
excessive|adj.|過度的|Excessive drinking is one of the causes of impotence.|酗酒是導致陽痿的一個因素。
forehead|n.|額頭|My forehead burned with fever.|我的額頭燒得很燙。
handbag|n.|手提包|She had her handbag stolen.|她的手提包被偷了。
heal|v.|痊癒|Wounds heal as time passes.|時間會治癒一切傷痛。
humanity|n.|人類、人性|Music is a common speech for humanity.|音樂是人類共通的語言。
innovation|n.|創新||
messy|adj.|凌亂的||
noodle|n.|麵條|Do you want to eat noodles or rice?|你吃麵條還是吃飯？
occasional|adj.|偶爾的|I have occasional pains in the stomach.|我的胃偶爾會陣痛。
ongoing|adj.|進行中的||
optimistic|adj.|樂觀的|I'm not as optimistic as you are.|我不像你那麼樂觀。
pursuit|n.|追求||
registration|n.|登記、註冊|I am able to obtain a registration form for free.|我可以免費獲取一份註冊表格。
resume|v.|重新開始||
ridge|n.|山脊|Is this the bus for Park Ridge?|這是去帕克裡奇的巴士？
roast|v.|烤|How about some more roast beef?|再多一些烤牛肉怎麼樣？
romance|n.|浪漫、愛情故事||
surplus|n.|過剩||
swallow|v.|吞|Food should be chewed before being swallowed.|食物在吞嚥前要經過咀嚼。
systematic|adj.|有系統的||
tribe|n.|部落|Members of that tribe settled along the river.|部落成員沿著河岸定居了。
vague|adj.|模糊的|She gave us a vague answer.|她給了我們一個模糊的答案。
variable|n.|變數|Variable names in C are case sensitive.|C語言的變量名是區分大小寫的。
versus|prep.|對抗||
zip|n.|拉鍊|This zipper doesn't zip smoothly.|這拉鍊卡卡的。
convert|v.|轉換|He is a recent convert to Catholicism.|他新近皈依的天主教徒。
editorial|n.|社論||
grip|v.|緊握|Get a grip on yourself!|冷靜下來！
humble|adj.|謙虛的||
proportion|n.|比例||
rage|n.|盛怒|He left the room in a rage.|他怒氣衝衝地出了門。
throne|n.|王座|The prince succeeded to the throne.|王子繼承了王位。
antique|n.|古董|She has a great love for antique goods.|她對古董很感興趣。
biological|adj.|生物的||
chip|n.|晶片、洋芋片|Help yourself to more potato chips.|隨意多吃點洋芋片吧。
coral|n.|珊瑚||
curtain|n.|窗簾|She hung a curtain over the window.|她把窗簾掛在窗戶上。
documentary|n.|紀錄片|He recorded a documentary and gave it to me.|他錄了一個紀錄片給我。
domain|n.|領域、網域||
engagement|n.|訂婚、參與|They have announced their engagement.|他們已經宣佈訂婚了。
envelope|n.|信封|Write your name and address on this envelope.|把你的姓名和地址寫在這個信封上。
fade|v.|褪色|Her beauty will fade in time.|她的美貌會隨著時間而流逝。
fragile|adj.|易碎的||
maid|n.|女傭|My maid is amazing.|我的丫鬟可厲害了。
maple|n.|楓樹||
referee|n.|裁判|They seemed to offend the referee.|他們似乎得罪了裁判。
relay|n.|接力賽||
sunlight|n.|陽光|The icy road sparkled in the sunlight.|結冰的道路在陽光下閃閃發亮。
triple|adj.|三倍的||
allowance|n.|零用錢、津貼||
arbitrary|adj.|任意的||
autonomous|adj.|自主的||
bark|v.|吠叫|A dog will bark at strangers.|狗會對陌生人叫。
brotherhood|n.|兄弟情誼||
cape|n.|披風、海角||
carriage|n.|馬車、車廂||
clarify|v.|澄清|I appreciate your help in clarifying this.|我感謝你幫助澄清。
cliff|n.|懸崖|A single step, and you will fall over the cliff.|只邁一步，你就會落下懸崖。
cooperation|n.|合作|He has investigated the possibility of cooperation.|他調查了兩方合作的可能性。
cowboy|n.|牛仔||
diagram|n.|圖解||
edit|v.|編輯|Edit your work better before you submit it, it's sloppy.|提交工作內容之前請仔細檢查，這裡有疏忽的地方。
equity|n.|公平、股權||
explorer|n.|探險家|Early explorers used the stars for navigation.|古代的探險家用星星來辨別方向。
faithful|adj.|忠實的||
fatal|adj.|致命的|A slip of the tongue is sometimes fatal to a politician.|有時候口誤對政治家來說是致命的。
involvement|n.|參與||
necklace|n.|項鍊|My grandma gave me this necklace.|這條項鍊是我奶奶送給我的。
ore|n.|礦石||
petition|n.|請願書||
physically|adv.|身體上|Generally speaking, men are physically stronger than women.|一般說來，男生的肌肉比女生髮達。
pose|v.|擺姿勢、造成|When you pose a question, you expect an answer.|當你提出一個問題，你期望得到答案。
purely|adv.|純粹地||
regime|n.|政權|His regime is bound to collapse.|他的政權必定會崩潰。
severely|adv.|嚴重地|I got scolded severely by that teacher.|我被那位老師嚴厲斥責了。
spit|v.|吐口水||
talented|adj.|有才華的|We need talented people.|我們需要有才華的人。
yell|v.|大叫|Do not yell into my ear.|別在我耳邊大叫。
zebra|n.|斑馬|Is this zebra yours?|這匹斑馬是你的嗎？
alien|n.|外星人|I swear, I saw an alien!|我發誓我看到了外星人。
analyze|v.|分析|We've had it analyzed.|我們已經將它做了分析。
cafe|n.|咖啡館|I drink coffee in a cafe.|我在咖啡廳裡喝咖啡。
celebrity|n.|名人|You're a celebrity now.|你現在是名人了。
dairy|n.|乳製品||
darling|n.|親愛的|Let's dance, my darling.|親愛的，我們跳舞吧。
daylight|n.|日光|Daylight savings is over today.|今天夏令時結束了。
default|n.|預設值||
eligible|adj.|有資格的|He's eligible for the presidency.|他有資格當選總統。
enthusiastic|adj.|熱情的|George is very enthusiastic about his new job.|喬治對自己的新工作充滿熱情。
envy|v.|羨慕|I have to say I envy you guys.|我不得不說我羨慕你們。
execution|n.|執行、處決|A stay of execution was ordered at the eleventh hour.|緩期執行在最後關頭決定了下來。
grill|v.|燒烤||
heel|n.|腳跟、鞋跟||
indoor|adj.|室內的|Nancy enjoys indoor games.|南希喜歡室內遊戲。
influential|adj.|有影響力的|Rousseau was mad but influential; Hume was sane but had no followers.|盧梭是瘋狂的，但有影響力；休謨是理智的，但沒有追隨者。
invisible|adj.|看不見的|The moon is invisible behind the clouds.|在雲的遮蔽下無法見到月亮。
lifestyle|n.|生活方式||
mall|n.|購物中心|I'd like to go to the mall.|我想去商場。
mat|n.|墊子|Entering the house, I tripped over the mat.|進家門後，我被墊子絆倒了。
paperwork|n.|文書工作||
recommendation|n.|推薦|Thanks to your recommendation, Tom got that job.|多虧了你的推薦，湯姆得到了那份工作。
smash|v.|打碎|The glass round table was smashed.|一塊圓桌玻璃被打碎了。
surprisingly|adv.|令人驚訝地||
surrender|v.|投降|Sami had no choice but to surrender.|薩米只有投降一途。
suspicious|adj.|可疑的|This statement is actually kind of suspicious.|這種說法其實有點可疑。
tasty|adj.|美味的|This dish is tasty.|這菜很美味。
tender|adj.|嫩的、溫柔的|She has a tender heart.|她很溫柔。
tolerate|v.|忍受|I can't tolerate this noise any longer.|我不能再忍受這個噪音了。
vacuum|n.|真空、吸塵器|A cat abhors a vacuum.|貓很討厭吸塵器。
vanilla|n.|香草|She made a vanilla chocolate cake for four people.|她做了一個四人份的巧克力香草蛋糕。
bloody|adj.|血腥的||
boil|v.|煮沸|I'll boil the potatoes for you.|我為你煮馬鈴薯。
breakthrough|n.|突破||
breed|v.|繁殖||
bud|n.|芽、花苞||
collaboration|n.|合作||
comparable|adj.|可比較的||
convey|v.|傳達|His words convey nothing at all to me.|他的話對我來說沒有任何意義。
dessert|n.|甜點|What kind of dessert would you like?|你想什麼甜點？
diameter|n.|直徑|Is it possible to determine the diameter from the circumference?|用圓周能不能求得直徑？
dual|adj.|雙重的||
dump|v.|傾倒||
exploit|v.|利用、剝削||
fabric|n.|布料|The dress is made of a thin fabric.|這件衣服是由薄織物製成的。
galaxy|n.|銀河||
gently|adv.|溫柔地||
glorious|adj.|光榮的||
inevitable|adj.|不可避免的|The troubles of life are inevitable.|生活中的煩惱在所難免。
inland|adj.|內陸的||
intent|n.|意圖|The only difference between a bad cook and a poisoner is the intent.|一個差勁的廚師和下毒者唯一的不同在於他們的意圖。
knight|n.|騎士|The knight swore an oath of allegiance to the king.|騎士宣誓效忠於國王。
layout|n.|版面配置|I've changed my website's layout.|我改了一下我的網站的佈局。
lodge|n.|山林小屋||
logo|n.|商標||
merit|n.|優點、價值|With all her merits she was not proud.|她不自豪她所有的優點。
merry|adj.|歡樂的|The little girl laughed a merry laugh.|小女孩高興地笑了。
obey|v.|服從|They don't always obey their parents.|他們並不總是服從他們的父母。
odds|n.|機率|Those two departments are sometimes at odds with each other.|那兩個部門有時候意見相左。
permanently|adv.|永久地|You're still young, but not permanently.|你還年輕，可是沒有永久。
prevention|n.|預防|An ounce of prevention is worth a pound of cure.|預防勝於治療。
rebel|n.|反叛者|Who doesn't love a rebel?|誰不喜歡一個反叛者？
refusal|n.|拒絕|I interpreted her silence as a refusal.|我認為她的沉默就是表示拒絕。
rotation|n.|旋轉、輪替||
satisfied|adj.|滿意的|You're never satisfied with anything I do.|你對我做的任何事都不滿意。
shave|v.|刮鬍子|I've got to shave before leaving.|離開前我必須刮鬍子。
sickness|n.|疾病||
straightforward|adj.|直接了當的|He's very straightforward.|他說話很直接。
toothbrush|n.|牙刷||
underneath|prep.|在…底下|I found the key underneath the mat.|我在擦鞋墊下面發現了這把鑰匙。
variation|n.|變化||
widow|n.|寡婦|The widow mourned for her husband for a long time.|寡婦為她的丈夫哀悼了很久。
zoom|v.|縮放||
curse|n.|詛咒|She cursed loudly.|她大聲詛咒。
drain|n.|排水管||
freely|adv.|自由地||
hint|n.|提示|Would you give me a hint?|你可以給我一個提示嗎？
horizon|n.|地平線|The sun went below the horizon.|太陽落到地平線下了。
hostile|adj.|敵對的||
miserable|adj.|悲慘的|I'm sick, and it's miserable!|我生病了，很難受！
obligation|n.|義務|It is our obligation to help.|幫助是我們的義務。
optical|adj.|光學的||
outlook|n.|展望|Let go of your negative outlook on life.|請拋開你那些負面的人生觀。
reign|n.|統治時期||
span|n.|時間跨度|The life span of a butterfly is short.|蝴蝶的壽命短。
toe|n.|腳趾|He was soaked from head to toe.|他從頭到腳都溼透了。
toothpaste|n.|牙膏|You can't put toothpaste back in the tube.|不能把牙膏塞回管裡。
tremendous|adj.|巨大的|The pressure was tremendous.|壓力很巨大。
addicted|adj.|上癮的|Many criminals in America are addicted to drugs.|美國的罪犯大多是吸毒成癮的癮君子。
athletics|n.|田徑運動||
auction|n.|拍賣||
corps|n.|軍團||
cube|n.|立方體||
decoration|n.|裝飾||
earnings|n.|收入||
hatch|v.|孵化||
hilarious|adj.|極好笑的||
mechanism|n.|機制||
niece|n.|姪女、外甥女||
persuade|v.|說服|I finally persuaded him to buy it.|我終於說服了他買它。
quest|n.|追尋|Gulliver traveled in quest of adventure.|格列佛為尋求探險而旅行。
quiz|n.|小考|We had a history quiz this morning.|我們今天早上有歷史小考。
rainfall|n.|降雨量|We had a heavy rainfall last night.|昨晚雨勢很大。
revision|n.|修訂|Branching and merging are two basic operations of revision control.|分支和合併是版本控制的兩種基本操作。
stunning|adj.|極漂亮的||
sunrise|n.|日出|What a beautiful sunrise it is!|多美的日出啊！
vocabulary|n.|字彙|She has a rich vocabulary of English words.|她懂得很多英文生字。
willingness|n.|意願||
worthless|adj.|無價值的|An eight-year-old car is almost worthless.|一輛車齡八年的車子幾乎是毫無價值的。
absorb|v.|吸收|I would like to know how these substances are absorbed by the body.|我想知道這些物質是怎麼被人體吸收的。
accompany|v.|陪伴|The President is usually accompanied by his wife when he goes abroad.|總統出國通常有妻子陪伴。
assure|v.|向…保證||
barber|n.|理髮師|The barber gave him a haircut.|理髮師為他理了頭髮。
boycott|v.|抵制||
carpenter|n.|木匠|The carpenter brought his tools along.|木匠帶著他的工具。
clip|n.|夾子、短片||
competitor|n.|競爭者||
conspiracy|n.|陰謀|My friend believes conspiracy theories; should I try to prove him wrong?|我的朋友相信陰謀論，我該試著向他指出他錯了嗎？
controversy|n.|爭議||
cuisine|n.|料理|The Uyghurs' cuisine has all kinds of dishes.|維族人的飯菜各種各樣。
detection|n.|偵測||
elaborate|adj.|精心製作的|She made elaborate preparations for the party.|她精心籌備了這個派對。
federation|n.|聯邦、聯盟||
flee|v.|逃離|He resigned and fled the country.|他辭職後逃離了這個國家。
grocery|n.|食品雜貨|Bob worked as a clerk in the grocery store on Saturday.|每週六鮑勃在雜貨店做店員。
guardian|n.|監護人||
hawk|n.|老鷹|The bird was half the size of a hawk.|那隻鳥的體積有半隻老鷹那麼大。
indication|n.|跡象||
intensive|adj.|密集的||
intervention|n.|介入||
intimate|adj.|親密的|We're intimate friends.|我們是親密的朋友。
lid|n.|蓋子|The lid won't open.|這蓋子打不開。
presumably|adv.|大概||
rational|adj.|理性的|Maintain rational thought.|保持理性的思維。
realm|n.|領域||
rip|v.|撕裂||
spectrum|n.|光譜、範圍||
tolerance|n.|容忍、公差||
alter|v.|改變||
brass|n.|黃銅|Gold is similar in color to brass.|金的顏色和黃銅很相似。
communism|n.|共產主義||
conductor|n.|指揮、導體||
detect|v.|偵測||
explode|v.|爆炸|It exploded with a loud noise.|它發出巨響爆炸了。
glue|n.|膠水|Some furniture is put together with glue.|一些家具是用膠水黏在一起。
hatred|n.|仇恨||
ignorant|adj.|無知的|Many economists are ignorant of that fact.|很多經濟學家都不知道這點。
inspector|n.|檢查員||
luggage|n.|行李|What did you do with my luggage?|你把我的行李放到哪裡去了？
measurement|n.|測量||
microwave|n.|微波爐|Tom doesn't have a microwave oven.|湯姆沒有微波爐。
oven|n.|烤箱|Is the oven really closed?|烤箱真的關了嗎？
pancake|n.|鬆餅||
performer|n.|表演者||
primitive|adj.|原始的|Magic plays an important part in primitive society.|巫術在原始社會扮演重要角色。
restrict|v.|限制||
rhythm|n.|節奏||
seize|v.|抓住|He seized me by the neck.|他抓住了我的脖子。
stack|n.|一疊|Tom put a stack of letters on Mary's desk.|湯姆把一疊信放在瑪麗桌上。
static|adj.|靜止的||
subway|n.|地鐵、捷運|Turn here to get on the subway.|你到這兒拐彎角上去坐地鐵。
tablet|n.|藥片、平板電腦|I can't swallow these tablets without a drink of water.|不喝水我咽不下這些藥片。
tick|v.|打勾、滴答響||
tide|n.|潮汐||
tribute|n.|致敬||
trigger|v.|觸發||
unpleasant|adj.|令人不快的|We had an unpleasant experience there.|我們在那裡有一個不愉快的經歷。
vacant|adj.|空著的|There were several rooms still vacant.|還有幾間空房。
venue|n.|場地|Our venue wasn't renovated too long ago.|我們的場地不久前翻新了。
warmth|n.|溫暖||
watermelon|n.|西瓜|We haven't finished eating the watermelon yet.|我們還沒吃完這個西瓜。
bolt|n.|螺栓|It was like a bolt out of the blue.|晴天霹靂。
cautious|adj.|謹慎的||
classmate|n.|同學|These five books belong to my classmate.|這五本書是我同學的。
consistently|adv.|始終如一地||
cooker|n.|炊具||
cope|v.|應付|The problem is how we cope with the present difficulties.|問題是我們如何應付目前的困難。
copyright|n.|著作權||
distribute|v.|分發||
divine|adj.|神聖的|To err is human, to forgive divine.|人皆有錯，唯聖者能恕。
echo|n.|回音||
encouragement|n.|鼓勵|Tom needs encouragement.|湯姆需要鼓勵。
enhance|v.|增進||
formerly|adv.|以前|Formerly this building was a hospital.|這幢樓以前是醫院。
functional|adj.|實用的、功能的||
harmless|adj.|無害的||
hopeful|adj.|充滿希望的|I feel hopeful about the future.|我對未來感到有希望。
immigrant|n.|移民|Many of the immigrants changed their names.|許多移民改了名字。
intermediate|adj.|中級的||
kindergarten|n.|幼稚園|She is a child-care worker in a kindergarten.|她是幼稚園裡的保育員。
likewise|adv.|同樣地||
loudly|adv.|大聲地|You must not speak loudly.|你不該大聲說話。
magnificent|adj.|壯麗的|Life is a magnificent gown full of lice.|生命是一襲華美的袍子，爬滿了蝨子。
mathematical|adj.|數學的|He is good at solving complicated mathematical problems.|他擅長解答數學難題。
meantime|n.|其間||
municipal|adj.|市政的||
pipeline|n.|管線||
popularity|n.|受歡迎|The movie gained her great popularity.|這部電影為她贏得了人氣。
prejudice|n.|偏見|I don't have a prejudice against foreign workers.|我對外籍員工沒有偏見。
probable|adj.|很可能的|When will the most probable hypothetical accident occur?|最大可能假想事故什麼時候會發生？
sketch|n.|素描|Tom sketched a picture of an elephant for Mary.|湯姆給瑪麗畫了大象的素描。
soda|n.|汽水|I would like to drink some soda.|我好想喝汽水。
spite|n.|惡意|The president laughed in spite of himself.|總統不由自主地笑了起來。
subjective|adj.|主觀的|His writing is very subjective.|他寫文章寫得很主觀。
surround|v.|包圍|He was surrounded by a throng of reporters.|他被一大群記者包圍著。
toxic|adj.|有毒的||
upgrade|v.|升級||
warrant|n.|搜索令、令狀|We have a warrant to search your apartment.|我們有權搜查你的公寓。
actively|adv.|積極地||
asset|n.|資產|Assets have earning power or some other value to their owner.|資產盈利能力或一些其他的價值，它們的主人。
cease|v.|停止|Facts do not cease to exist because they are ignored.|不是因為某人不理事實它們就會不復存在了。
charter|n.|憲章、包租||
coalition|n.|聯盟||
differently|adv.|不同地|People today think differently.|現代的人想法不同。
dominant|adj.|主要的、支配的||
graphic|adj.|圖像的||
laptop|n.|筆記型電腦|A laptop is better than a desktop.|筆記本電腦比台式電腦好。
legendary|adj.|傳奇的||
mend|v.|修補|I asked him to mend my shoes.|我請他修理我的鞋子。
navigation|n.|導航||
peninsula|n.|半島|Have you already been to the Korean Peninsula?|你去過朝鮮半島嗎？
profitable|adj.|有利潤的||
regulatory|adj.|監管的||
semester|n.|學期|The new school semester has started.|新的學期開始了。
serial|adj.|連續的|They have watched TV serials this evening.|他們今晚看了電視連續劇。
subsequently|adv.|隨後||
supplement|n.|補充品||
syndrome|n.|症候群||
thereby|adv.|藉此||
allergic|adj.|過敏的|Probably you are allergic to pollen or dust.|你可能對花粉或灰塵過敏。
balcony|n.|陽台||
compensate|v.|補償||
queue|n.|隊伍|You have to wait in the queue.|您必須排隊。
sailor|n.|水手||
tractor|n.|牽引機|I can't get my tractor started.|我發動不了我的拖拉機。
abundant|adj.|豐富的|The United States is abundant in natural resources.|美國的自然資源很豐富。
accidentally|adv.|意外地|I accidentally mistakenly took his umbrella.|我不小心拿錯了他的傘。
accommodate|v.|容納|This classroom can accommodate only thirty students.|這間班房只能容納三十個學生。
accordingly|adv.|相應地||
algebra|n.|代數|Many pupils are poor at algebra.|很多小學生學不好代數。
anchor|n.|錨||
axis|n.|軸|The earth revolves on its axis once every 24 hours.|地球每二十四小時就會繞軸自轉一週。
bin|n.|垃圾桶|Toss it into the rubbish bin.|給丟到垃圾桶裡去。
briefly|adv.|簡短地|To put it briefly, I do not agree.|簡而言之，我不同意。
cannon|n.|大砲||
completion|n.|完成|This building is near completion.|這座建築物快完工了。
cruise|n.|乘船遊覽||
dinosaur|n.|恐龍|Coming face to face with a dinosaur was a funny experience.|和一隻恐龍面對面是一段有趣的經歷。
enthusiasm|n.|熱忱||
equation|n.|方程式|It's stable because all the roots of this equation are negative.|它是可靠的，因為這個方程式所有的根都是負的。
fairness|n.|公平|In all fairness, he did do his best.|說句實話，他真的盡力了。
gauge|n.|測量儀表|When did the fuel gauge stop working?|油表是什麼時候壞的？
giraffe|n.|長頸鹿|The newborn giraffe stumbled around on rickety legs.|新生的長頸鹿靠著搖搖晃晃的腿跌跌撞撞地走。
herb|n.|草藥、香草|The herb used in that pasta sauce might be parsley.|用於那個義大利醬的香草可能是荷蘭芹。
integrity|n.|正直、完整|In our society we find men of integrity along with crooks.|我們的社會良莠不齊。
interval|n.|間隔|There was a long interval before he replied.|他間隔了很久才作答。
legitimate|adj.|合法的、正當的||
liar|n.|說謊者|She accused me of being a liar.|她罵我是個騙子。
magical|adj.|神奇的||
mercury|n.|水銀|Mercury is the smallest planet in our solar system.|水星是我們的太陽系中最小的行星。
namely|adv.|也就是||
outfit|n.|全套服裝||
packet|n.|小包|She opened a packet of biscuits.|她打開了一包餅乾。
peach|n.|桃子|Take as many peaches as you like.|你想拿多少桃子就拿多少。
probability|n.|機率|Tomorrow there's a high probability it will rain.|明天很有可能下雨。
resignation|n.|辭職|Resignation is the first lesson of life.|辭職是人生的第一課。
rider|n.|騎士、乘客||
scar|n.|疤痕|The scar on his forehead really stands out.|他額頭上的疤痕很醒目。
slam|v.|砰地關上||
streaming|n.|串流||
sue|v.|控告|I will sue you.|我要控告你。
symphony|n.|交響樂|Do you know the concert schedule of London Symphony Orchestra?|你知道倫敦交響樂團的演奏會行程嗎？
textbook|n.|教科書|This textbook is written in simple English.|這本教科書是用簡單的英語寫的。
viewer|n.|觀眾|My work at the TV station is handling letters written in by viewers.|我在電視台的工作就是處理觀眾們寫來的信。
voltage|n.|電壓|For this test, I bought a voltage tester.|為了這次的測試，我特地買了電壓測試儀。
width|n.|寬度|What's the width of this road?|這條路的寬度是多少？
worm|n.|蟲|The early bird catches the worm.|早起的鳥兒有蟲吃。
accountant|n.|會計師||
aluminum|n.|鋁|The aluminum castings must be brushed again.|這個鋁鑄件需要重刷一遍。
arc|n.|弧||
correctly|adv.|正確地|You are not answering the question correctly.|你所答非所問。
diploma|n.|畢業證書|The principal presented each of the graduates with diploma.|校長向每個畢業生頒發了畢業證書。
disk|n.|磁碟||
evaluation|n.|評估||
holder|n.|持有人||
imperial|adj.|帝國的|Aristocrats lived to the east and west of the imperial palace.|貴族住在故宮的東邊和西邊。
insect|n.|昆蟲|What do you call this insect in English?|這種昆蟲在英語中叫什麼？
legally|adv.|合法地||
liquor|n.|烈酒|Lips that touch liquor shall not touch mine.|碰過酒的嘴唇就別想碰我的唇。
orchestra|n.|管弦樂團|I'm going to join the school orchestra.|我打算加入學校的管絃樂團。
pad|n.|墊、便條本|May I use your ink pad?|可以借你的印台一用嗎？
precision|n.|精確|Let's not mistake precision for accuracy.|不要把精確和準確搞錯。
restriction|n.|限制|Critics are coming down hard on tightened economic restrictions.|對嚴格限制經濟的批評蜂擁而來。
seller|n.|賣家||
specially|adv.|特地|The conference will be held in a specially selected church.|會議將會在特意安排的禮堂裡舉行。
stainless|adj.|不鏽的||
stubborn|adj.|固執的|Facts are stubborn things, but statistics are pliable.|事實是倔強的，但統計是柔順的。
tan|n.|曬黑的膚色|The plane is landing in Tan Son Nhat airport.|飛機降落在新山一機場。
thumb|n.|大拇指|My grandmother has a green thumb.|我祖母是個園藝巧手。
timber|n.|木材||
transaction|n.|交易||
vitamin|n.|維他命|Oranges contain a lot of vitamin C.|香橙含有豐富的維他命C。
volcano|n.|火山|The volcano has erupted twice this year.|這座火山在這年內爆發了兩次。
vulnerable|adj.|脆弱的、易受傷的|We're still vulnerable.|我們還是脆弱不堪。
weekday|n.|平日||
whip|n.|鞭子||
attach|v.|附上|Please attach a certificate of quality.|請附上質量證明書。
bug|n.|蟲子、程式錯誤|Are you afraid of bugs?|你怕蟲子嗎？
butcher|n.|肉販|The butcher's knife is in the drawer.|屠夫的刀子在抽屜裡。
chin|n.|下巴|She slapped me on the chin.|她打了我的下巴。
chronic|adj.|慢性的||
crude|adj.|粗糙的、未加工的||
deed|n.|行為、契據|A man is responsible for his deeds.|一個人要為他的行為負責。
diagnosis|n.|診斷||
disposal|n.|處置|My car is at your disposal.|你可以隨便用我的車。
flip|v.|翻轉|His car flipped over several times before it fell into the river.|他的車在掉進河裡前翻轉了好幾次。
gallon|n.|加侖|Five gallons of regular, please.|請照平常一樣五加侖。
gown|n.|禮服||
greedy|adj.|貪心的|I'm not greedy.|我不貪婪。
indirect|adj.|間接的||
outlet|n.|插座、暢貨中心|I spilled jam on the electric outlet and there was a short circuit.|我把果醬撒到電源插座上短路了。
perfume|n.|香水|The perfume of roses filled the room.|玫瑰的香氣在房間的每一個角落裡飄蕩著。
precisely|adv.|精確地||
pyramid|n.|金字塔|The pyramids were built in ancient times.|金字塔是古時候建造的。
rigid|adj.|僵硬的||
splendid|adj.|極好的|Is it splendid, this world?|這個世界是燦爛的嗎？
telescope|n.|望遠鏡|You can see the stars using a telescope.|用望遠鏡能看見星星。
transit|n.|運輸、過境||
villa|n.|別墅|Who owns this villa?|這棟別墅的主人是誰？
violate|v.|違反|I will never violate a law again.|我不會再違法了。
vivid|adj.|生動的||
yoga|n.|瑜伽|There's a guy in my yoga class.|有個小夥子在我的瑜伽班裡。
amusement|n.|娛樂||
baggage|n.|行李|Where can I pick up my baggage?|我什麼時候能拿我的行李？
barn|n.|穀倉|He painted the barn.|他畫了穀倉。
census|n.|人口普查||
coastal|adj.|沿海的||
commentary|n.|評論、實況報導||
compass|n.|指南針|The compass points to the north.|指南針指向北邊。
dealer|n.|經銷商||
destiny|n.|命運|You are the master of your own destiny.|你才是自己命運的主人。
dock|n.|碼頭||
ecology|n.|生態|I asked him many questions about ecology.|我問了他許多關於生態環境的問題。
ethics|n.|倫理|The senator was censured by the congressional ethics committee.|議員受到了議會道德委員會的譴責。
excite|v.|使興奮|Your see-through dress really excites me.|你半透明的裙子讓我高度興奮。
exploration|n.|探索||
freight|n.|貨運||
graphics|n.|圖像||
honesty|n.|誠實|Honesty is not always the best policy.|誠實不總是最好的策略。
infant|n.|嬰兒|The young woman was carrying an infant in her arms.|那個年輕女人手抱著嬰兒。
injection|n.|注射|I'll give you a painkilling injection.|我會給你注射止痛藥。
insult|v.|侮辱|He insulted her.|他侮辱她。
interference|n.|干擾||
nightmare|n.|惡夢|Yesterday evening I had a terrible nightmare.|昨天晚上我做了惡夢。
overweight|adj.|過重的|His luggage is overweight.|你的行李超重了。
propose|v.|提議、求婚|The young man decided to propose to her.|少年決定要向她求婚。
quarterly|adj.|每季的||
resistant|adj.|抵抗的||
salty|adj.|鹹的|This soup is too salty to eat.|這碗湯大鹹了，喝不下。
sore|adj.|痠痛的|My whole body is sore.|我全身痠痛。
spark|n.|火花||
vain|adj.|徒勞的、虛榮的|Your death was not in vain.|你沒白死。
whatsoever|adv.|無論什麼、絲毫|It makes no sense whatsoever.|無論如何說不通。
whisper|v.|低聲說|She whispered something into his ear.|她在他耳邊低聲說話。
wicked|adj.|邪惡的||
worthwhile|adj.|值得的|The hard work was worthwhile because I passed the exam.|努力是值得的，因為我考過關了。
atomic|adj.|原子的|The scientist is working on atomic energy.|這個科學家正在研究原子能。
bias|n.|偏見|People tend to look at others with bias.|人們趨向於帶著偏見看待他人。
cart|n.|推車|Jessie strolled along beside the cart.|傑西推著手推車散步。
consecutive|adj.|連續的|It snowed for ten consecutive days.|雪持續下了十天。
cord|n.|細繩、電線|This extension cord is too short.|這條延長線太短了。
costume|n.|服裝、戲服|Sami was the only one who could fit into the costume.|薩米是唯一一個能穿上這件衣服的人。
dense|adj.|密集的||
devotion|n.|奉獻||
dilemma|n.|進退兩難|This is the dilemma.|這就是抉擇所在。
furious|adj.|狂怒的|Even though he apologized, I'm still furious.|即使他道歉了，我還是很憤怒。
greet|v.|問候|I greet my teacher on the street.|我在街上遇到我的老師。
grid|n.|格線、電網||
hazard|n.|危險||
lawn|n.|草坪|Mother told me to mow the lawn.|媽媽叫我修剪草坪。
manufacture|v.|製造|You'll have to manufacture some kind of excuse.|你不得不製造一些藉口。
metropolitan|adj.|大都會的||
millionaire|n.|百萬富翁|He was a millionaire not long ago.|他不久前是百萬富翁。
oak|n.|橡樹||
organize|v.|組織、整理|Who organized that meeting?|誰組織了這次會議？
perception|n.|感知、看法|Perception is reality.|感知即現實。
popcorn|n.|爆米花|I bought two bags of popcorn.|我買了兩袋爆米花。
recite|v.|背誦|His daughter is able to recite a lot of poems.|他的女兒能背誦很多詩。
resemble|v.|像|This is a dog resembling a horse.|這隻狗長的像匹馬。
sensible|adj.|明智的|His advice is always very sensible.|他的忠告總是很明智。
shrink|v.|縮小|Fruit that has been left for a long time will shrink.|水果放久了，就會收縮。
sorrow|n.|悲傷|No words can express her deep sorrow.|她的悲傷無法言喻。
undertake|v.|承擔|He is too young to undertake this work.|他太年輕，無法勝任這項工作。
unsuccessful|adj.|不成功的||
verse|n.|詩句||
vest|n.|背心||
adoption|n.|採用、領養||
anonymous|adj.|匿名的|You want to remain anonymous.|你想保持匿名身份。
atom|n.|原子|A water molecule has two hydrogen atoms and one oxygen atom.|一個水分子是由兩個氫原子和一個氧原子組成的。
attendance|n.|出席|Attendance is compulsory for all members.|全員均須出席。
berry|n.|莓果||
bleed|v.|流血|His wounded leg began to bleed again.|他受傷的腳又開始流血了。
caption|n.|圖片說明||
choke|v.|噎到||
colonial|adj.|殖民的||
compliance|n.|遵守||
condemn|v.|譴責||
couch|n.|長沙發|Tom is asleep on the couch.|湯姆在長沙發上睡著了。
curiosity|n.|好奇心||
diabetes|n.|糖尿病||
explosive|n.|炸藥||
fortunately|adv.|幸運地|Fortunately, my wound is clearing up quickly.|幸運的是我的傷口消失得很快。
genre|n.|類型||
jeep|n.|吉普車||
lease|n.|租約|I signed the lease today.|我今天簽了租約。
motto|n.|座右銘||
nationality|n.|國籍|Our true nationality is mankind.|我們真正的國籍是人類。
petrol|n.|汽油|When did the petrol gauge stop working?|油表是什麼時候壞的？
propaganda|n.|宣傳|I'm in charge of the propaganda.|宣傳由我來負責。
radioactive|adj.|放射性的||
razor|n.|刮鬍刀|The razor made a buzzing sound.|剃鬚刀發出了嗡嗡的響聲。
robbery|n.|搶劫|The gang was planning a robbery.|這夥人計劃搶劫。
rub|v.|摩擦|Rub out these words with your eraser.|用你的橡皮把這些字擦掉。
scout|n.|童軍||
simultaneously|adv.|同時地||
succession|n.|連續、繼承||
sunglasses|n.|太陽眼鏡|I need a good pair of sunglasses.|我需要一副好的太陽眼鏡。
suspicion|n.|懷疑|He was under suspicion of being a spy.|人們懷疑他是間諜。
temptation|n.|誘惑|You must not yield to temptation.|你不應該屈服在誘惑之下。
testimony|n.|證詞||
thrill|n.|興奮感||
tuition|n.|學費|I am working to save for my college tuition.|我工作是為了攢大學學費。
underlying|adj.|潛在的||
unhealthy|adj.|不健康的|She is quite pretty, but looks unhealthy.|她佷美，可是看起來不健康。
abnormal|adj.|異常的|Environmental pollution is causing abnormal weather conditions.|環境汙染正造成異常的天氣情況。
accuse|v.|指控|He was accused of stealing money.|他被指控偷錢。
ample|adj.|充足的|We have ample time to catch our train.|我們有充裕的時間趕上火車。
annually|adv.|每年地||
backward|adv.|向後|Social conditions are going backward rather than forward.|社會不是在進步，而是在退步。
canvas|n.|帆布、畫布||
circular|adj.|圓形的||
counsel|n.|忠告、律師||
cubic|adj.|立方的||
digest|v.|消化|Wine helps digest food.|喝酒幫助消化。
disadvantage|n.|缺點|Not being tall isn't a disadvantage.|長不高不是壞事。
downward|adv.|向下||
energetic|adj.|精力充沛的|He isn't as energetic as he once was.|他不像從前那樣精力充沛了。
enforce|v.|執行、強制||
fraction|n.|分數、小部分||
friction|n.|摩擦||
hopeless|adj.|絕望的|By the way, my English is absolutely hopeless.|順道一提，我的英語是絕對沒有希望了。
icon|n.|圖示、偶像||
indigenous|adj.|原住民的、本土的||
legislature|n.|立法機關||
liability|n.|責任、負債|Our company is a limited-liability company.|我們公司是有限公司。
lightly|adv.|輕輕地|The other team took us lightly.|那另外一隊輕視了我們。
marvel|n.|奇蹟|The medicine worked marvels.|這藥創造了奇蹟。
melt|v.|融化|Who could melt that stone heart of yours?|誰能把你的那個石心融化？
outdoors|adv.|在戶外|She doesn't get outdoors much.|她沒有常到戶外。
pedestrian|n.|行人||
presidency|n.|總統職位||
realistic|adj.|實際的|Let's be realistic.|現實點吧。
rocky|adj.|多岩石的||
salute|v.|敬禮||
sheriff|n.|警長||
stir|v.|攪拌|Stir the soup.|攪一下湯。
stove|n.|爐子|A plastic dish will melt on the stove.|塑膠盤子在烤箱裡會化的。
triumph|n.|勝利|I believe he will triumph.|我相信他會獲勝。
upward|adv.|向上|He was looking upward to the sky.|他抬頭望著天空。
vocal|adj.|聲音的|Public feeling against air pollution has at last became vocal.|終於，公眾關於空氣汙染的意見成為直言不諱得。
warrior|n.|戰士|The warrior is conscious of both his strength and his weakness.|戰士知道自己的力量和弱點。
wit|n.|機智|A fall into a pit, a gain in your wit.|吃一塹長一智。
wreck|n.|殘骸|A stewardess was rescued from the wreck.|一名空姐從飛機殘骸中被救出來了。
adore|v.|喜愛||
alphabet|n.|字母表|I remember my mother teaching me the alphabet.|我記得我母親教我認字。
appoint|v.|任命|The board unanimously decided to appoint her as CEO.|董事會一致決定任命她為執行總裁。
blend|v.|混合||
capsule|n.|膠囊|This building is a capsule hotel lodging men and women.|那個建築物是男女都可以住宿的膠囊飯店。
compulsory|adj.|強制的||
critic|n.|評論家||
distress|n.|痛苦||
elevator|n.|電梯|Take the elevator to the fifth floor.|搭乘電梯到五樓。
embarrassing|adj.|令人尷尬的|I thought that was embarrassing.|我認為這很令人尷尬。
execute|v.|執行|The plan was executed.|計劃被執行了。
haircut|n.|理髮|It is time you had a haircut!|你到了該去理髮的時候了。
harbor|n.|港口|We saw many ships in the harbor.|我們在港口裡看到了許多船。
hollow|adj.|中空的|The fox hid in the hollow tree.|狐狸躲在了空心樹裡面。
juicy|adj.|多汁的|The figs of Atush are sweet and juicy.|阿圖什的無花果是甜蜜多汁的。
messenger|n.|信差||
podcast|n.|播客節目||
portfolio|n.|作品集、投資組合||
prairie|n.|大草原|Laura Ingalls grew up on the prairie.|勞拉英戈爾斯是在草原上長大的。
productivity|n.|生產力||
protocol|n.|協定、規程||
quietly|adv.|安靜地|She seated herself quietly before the piano.|她安靜地坐在鋼琴前。
rot|v.|腐爛|This apple is starting to rot.|這個蘋果開始腐爛了。
spear|n.|矛||
stain|n.|汙漬||
synthetic|adj.|合成的||
tackle|v.|處理|To begin with, we must tackle the problem.|首先我們必須處理這個問題。
unwilling|adj.|不願意的||
violation|n.|違反||
whichever|pron.|無論哪一個|You may choose whichever book you like.|你可以選擇任何你喜歡的書。
automobile|n.|汽車|This factory manufactures automobile parts.|這家工廠生產汽車配件。
buffalo|n.|水牛|Hundreds of buffaloes moved toward the lake.|數以百計的水牛走向湖邊。
cement|n.|水泥|Don't sit on the cement floor.|別坐在水泥地上。
consequently|adv.|因此||
conviction|n.|定罪、信念||
depressed|adj.|沮喪的|I get depressed by the slightest things.|我為小事情覺得沮喪。
dining|n.|用餐|The living room adjoins the dining room.|客廳緊鄰著餐廳。
feather|n.|羽毛|I felt light as a feather.|我感覺像羽毛一樣輕飄。
generator|n.|發電機||
grind|v.|磨||
gum|n.|口香糖、牙齦|Can you have a look at my gums?|你可以檢查我的牙齦嗎？
illusion|n.|幻覺|Everything you saw was an illusion.|你看到的都是幻覺。
immune|adj.|免疫的|Everybody is immune to smallpox nowadays.|現今每個人都對天花免疫了。
inflation|n.|通貨膨脹|Interest rates and inflation were high.|利率和通貨膨脹很高。
inventory|n.|庫存||
irrigation|n.|灌溉||
judicial|adj.|司法的||
leap|v.|跳躍||
locate|v.|找出位置|I can't locate the source of the problem.|我無法找到問題的根源。
meaningful|adj.|有意義的|She gave me a meaningful look.|她意味深長地看了我一眼。
migration|n.|遷徙||
motive|n.|動機|What was his motive for doing it?|他那樣做有什麼動機？
mustard|n.|芥末|A drop of mustard fell and stained my tie during lunch.|吃午飯的時候，一坨芥末醬滴下來弄髒了我的領帶。
overtime|n.|加班|I'm afraid you have to work overtime.|恐怕你要加班了。
patrol|v.|巡邏||
peer|n.|同儕||
rebellion|n.|叛亂||
sober|adj.|清醒的|I was very sober at the time.|我當時非常清醒。
squirrel|n.|松鼠|The squirrel advanced against the strong wind.|松鼠在前面頂著強風。
threaten|v.|威脅|He threatened to make it public.|他威脅要公開。
trauma|n.|創傷||
troop|n.|軍隊|Our troops were constantly harassed by the guerrillas.|我們軍隊總是被游擊隊騷擾。
availability|n.|可得性||
bloom|v.|開花|These flowers bloom earlier than others do.|這些花比別的花早開花。
breach|n.|違反、破口||
bundle|n.|一捆||
closet|n.|衣櫥|This room has two closets for clothing.|這房間有兩個衣櫥。
conjunction|n.|連接詞||
costly|adj.|昂貴的|Why did you get such a costly dictionary?|為什麼你買了一本那麼貴的詞典？
courtesy|n.|禮貌||
disc|n.|圓盤、光碟|She gave me this compact disc.|她給了我這個光碟。
discharge|v.|排放、出院|The crowd obstructed the police in the discharge of their duties.|群眾妨礙了警員執行任務。
drown|v.|溺水|He was drowned.|他溺水而亡。
elimination|n.|消除、淘汰||
fascinating|adj.|迷人的||
guilt|n.|罪惡感|She had a vague feeling of guilt.|她隱約地有一種的內疚感。
halt|v.|停止||
jewel|n.|寶石||
mandatory|adj.|強制的|A cooking course should be mandatory in schools.|烹飪課程應該作為學校的必修課。
occupy|v.|佔據||
pierce|v.|刺穿||
pistol|n.|手槍|Never trust a woman with a pistol in hand.|千萬別相信一個手裡拿手槍的女人。
readily|adv.|容易地||
scenery|n.|風景|The scenery was beautiful beyond description.|這風景美得無法形容。
sustain|v.|維持|I sustain my family.|我賺錢養家。
valve|n.|閥門||
adjacent|adj.|鄰近的|The post office is adjacent to the library.|郵局在圖書館旁邊。
bakery|n.|麵包店|The girl who works at the bakery is cute.|在麵包房工作的姑娘很可愛。
charm|n.|魅力|The old cottage has a certain charm about it.|舊村屋有它自己一定的魅力。
competent|adj.|能勝任的|They are both very competent judges.|他們倆都是很稱職的法官。
confuse|v.|使困惑|I was awfully confused by his question.|我對他的問題感到非常困惑。
crane|n.|起重機、鶴|The crane, unlike the dog, has never dreamed of flying.|不像狗，這隻鶴從來沒有夢想過飛翔。
delegation|n.|代表團、授權||
disappoint|v.|使失望|I'm sorry to disappoint you.|我對讓你失望感到抱歉。
dusty|adj.|布滿灰塵的||
entity|n.|實體||
exceed|v.|超過|Imports exceeded exports last year.|去年的進口商品額超過了出口商品額。
gardening|n.|園藝|Gardening has been popular for some years.|園藝在這幾年很流行。
govern|v.|統治、管理|To govern a country is not an easy job.|統治一個國家不是一件簡單的工作。
gratitude|n.|感激|Her heart flowed with gratitude.|她的心流露著感激之情。
illustration|n.|插圖||
impose|v.|強加、徵（稅）|He always imposes his opinion on me.|他總是把他的看法強加給我。
interface|n.|介面|The interface of this website is somewhat pedestrian, but it’s simple.|這個網站的介面沒有什麼新意，但是卻很簡潔。
journalism|n.|新聞業|In a democracy, it is important for journalism to be independent.|在民主國家，報刊的獨立是很重要的。
leisure|n.|休閒|She spends her leisure time making dolls.|她利用空閒時間做布娃娃。
linear|adj.|線性的|Is the system linear?|系統是線性的嗎？
mist|n.|薄霧|In looking through the mist, I caught a glimpse of my future.|透過薄霧，我隱約看見了我的未來。
noisy|adj.|吵鬧的|He admonished them for being noisy.|他告誡他們不要吵鬧。
parcel|n.|包裹|The address on this parcel is wrong.|這個包裹上的地址是錯的。
reliability|n.|可靠性||
reminder|n.|提醒||
researcher|n.|研究員||
ripe|adj.|成熟的||
translator|n.|翻譯員|I don't like to use Google Translator.|我不喜歡用谷歌翻譯。
tutor|n.|家教|He is a tutor for the math department.|他是數學系的導師。
unsafe|adj.|不安全的||
velocity|n.|速度||
wander|v.|漫步||
accelerate|v.|加速|The car continued to accelerate.|車子繼續加速。
advertise|v.|登廣告|I advertised my car for sale.|我登廣告賣我的車。
alternate|adj.|交替的||
bankruptcy|n.|破產||
brewery|n.|啤酒廠||
catalog|n.|目錄||
chew|v.|咀嚼||
circumstance|n.|情況|Under the circumstances I cannot allow the request.|在這種情況之下，我不能允許這個要求。
cognitive|adj.|認知的||
dental|adj.|牙齒的||
diplomatic|adj.|外交的|There must be a way to arrive at a diplomatic solution.|必須有外交解決的途徑。
disagreement|n.|意見不合|It's clear that there's a rather strong disagreement between the two.|很明顯的是這兩者之間有很強烈的分歧。
eternal|adj.|永恆的|The eternal silence of these infinite spaces terrifies me.|這些無限空間的永恆沉默使我恐懼。
exterior|n.|外部||
forbid|v.|禁止|Who would forbid such a thing?|誰會禁止這樣的事情呢？
generic|adj.|通用的||
glow|v.|發光||
hybrid|n.|混合動力車、混合物||
likelihood|n.|可能性||
locally|adv.|在本地||
minimal|adj.|最小的||
molecular|adj.|分子的||
necessity|n.|必需品|In the United States the automobile is a necessity and not a luxury.|在美國，汽車並不是奢華的象徵，而是生活的必需品。
neighbor|n.|鄰居|I had a neighbor who was blind.|我有個盲鄰居。
observer|n.|觀察者||
openly|adv.|公開地|Secret gifts are openly rewarded.|秘密的禮物公開的獎勵。
paste|v.|貼上||
pathetic|adj.|可悲的||
pint|n.|品脫|Milk is sold by the pint.|牛奶論品脫賣。
prosperity|n.|繁榮||
refuge|n.|避難處|My room is an inviolable refuge.|我的房間是不可侵犯的避難所。
remark|n.|評論|The beginning of the trouble was his careless remark.|麻煩的開頭是他草率的評論。
restoration|n.|修復||
sack|n.|麻袋||
shortage|n.|短缺|There was a shortage of fuel.|燃料短缺。
softball|n.|壘球||
sphere|n.|球體、領域|Then people knew, that the world is a sphere.|當時人們就知道，地球是個球體。
toss|v.|拋|The coin toss decides who will kick off the match.|裁判拋硬幣來決定誰來開球。
voter|n.|選民||
witch|n.|女巫|The witch hunt has begun.|政治迫害開始了。
wool|n.|羊毛|Her dress was made of coarse wool.|她的裙子是用粗糙的羊毛造的。
ally|n.|盟友||
array|n.|一系列、陣列||
breakdown|n.|故障、崩潰||
brutal|adj.|殘忍的||
citizenship|n.|公民身分||
courtyard|n.|庭院|The window overlooks the courtyard.|窗戶俯瞰著院子。
declaration|n.|宣言、申報||
ditch|n.|水溝|Tom took the corner too fast and landed in the ditch.|湯姆拐彎兒拐得太快了，把車開到了水溝裡。
drought|n.|乾旱|Last year the region was visited by the worst drought in 60 years.|去年那個地區遭受了60年來最嚴重的乾旱。
furnished|adj.|附家具的|They furnished the library with new books.|他們在圖書館裝備了新的書籍。
genuinely|adv.|真誠地||
horizontal|adj.|水平的|The stripes were horizontal.|條紋是水平的。
innovative|adj.|創新的|This is an innovative solution.|這是個創新的解法。
jurisdiction|n.|管轄權||
mighty|adj.|強大的||
moisture|n.|水分||
monetary|adj.|貨幣的||
particle|n.|微粒|Tiny particles in the air can cause cancer.|空氣中的微粒可以引發癌症。
petroleum|n.|石油||
rack|n.|架子||
refresh|v.|使恢復精神、重新整理||
rental|n.|租金、出租|The rental should be somewhat close to where I work.|租的房屋要離我工作地方近一點。
seemingly|adv.|似乎||
shepherd|n.|牧羊人||
slope|n.|斜坡|We climbed a sharp slope.|我們爬上陡坡。
stern|adj.|嚴厲的||
stiff|adj.|僵硬的|Stiff upper lip!|堅持到底！
terrific|adj.|極好的||
unlimited|adj.|無限的||
wagon|n.|四輪馬車||
accustomed|adj.|習慣的|You'll soon get accustomed to the work.|你很快就會習慣新工作了。
applicant|n.|申請人|There were 20 failures among 50 applicants.|50個申請人中有20個不合格。
cocoa|n.|可可||
cult|n.|狂熱崇拜||
destructive|adj.|破壞性的||
emerge|v.|出現||
euro|n.|歐元||
farewell|n.|告別|I got a farewell present from everyone.|每個人都送了我一份歡送禮物。
gymnasium|n.|體育館||
heir|n.|繼承人||
landlord|n.|房東|Why did my sixty-year-old landlord buy a trampoline?|我的六十歲的房東為什麼買了一個蹦床？
lawsuit|n.|訴訟||
liable|adj.|有責任的|We are all liable to make mistakes.|我們都會犯錯。
midst|n.|當中|Algeria is in the midst of an economic crisis.|阿爾及利亞正處於經濟危機中。
olive|n.|橄欖|We'd like to order 18 tonnes of olive oil.|我們要訂18噸橄欖油。
passionate|adj.|熱情的||
pest|n.|害蟲||
recruit|v.|招募||
riot|n.|暴動|There was only one warden on duty when the riot started.|暴動開始時只有一位監獄長值班。
salesman|n.|推銷員|He makes a living as a salesman.|他當推銷員為生。
sharply|adv.|急劇地||
skull|n.|頭骨|Tom has a tattoo of a skull on his chest.|湯姆在胸上有個頭骨文身。
slot|n.|投幣口、時段||
swell|v.|腫脹||
symptom|n.|症狀|What symptoms do you have?|你有什麼症狀？
thirst|n.|口渴|Our people thirst for independence.|我們的人民渴望獨立。
thoroughly|adv.|徹底地|We have to thoroughly investigate it.|我們必須把它徹底檢查一下。
trim|v.|修剪||
vinegar|n.|醋|We need to buy vinegar.|我們需要買醋。
astronomy|n.|天文學|Astronomy deals with the stars and planets.|天文學涉及恆星和行星。
confirmation|n.|確認|Do not make any modifications before you get confirmations.|在得到確認之前不要進行任何修改。
console|v.|安慰|Tom is consoling Mary.|湯姆在安慰瑪麗。
contractor|n.|承包商||
corridor|n.|走廊|Every morning, the corridor was swept clean.|走廊每天早上都清掃得乾乾淨淨。
fabulous|adj.|極好的|That was fabulous.|那真是極好的。
fairy|n.|仙女|The author translated the fairy tale into our mother tongue.|作者將童話翻譯成了我們的母語。
freak|n.|怪人||
frustrated|adj.|感到挫折的||
grief|n.|悲痛||
hub|n.|樞紐||
immense|adj.|巨大的||
inspect|v.|檢查|Sir, can we quickly inspect your luggage please?|先生，我們可以檢查一下您的行李嗎？
interfere|v.|干涉|You have no right to interfere in other people's affairs.|你沒有干涉他人事務的權力。
leverage|n.|影響力、槓桿||
metric|n.|指標||
mushroom|n.|蘑菇|I especially like the flavour of the mushroom.|我特別喜歡蘑菇的味道。
myth|n.|神話、迷思|The myth offers insights into the ancient civilization.|神話讓我們能透悉古文明。
obsessed|adj.|著迷的|I have been obsessed with French recently.|我最近著迷於法語。
subtle|adj.|細微的|There are subtle differences between the two pictures.|這兩張圖片之間有細緻的差異。
toll|n.|過路費|We must pay a toll to drive on this road.|我們必得繳通行稅才能在這條道路上行駛。
tragic|adj.|悲慘的|They both cried after hearing the tragic news.|聽到這件悲劇，他倆盡皆哭泣。
undoubtedly|adv.|無疑地|The computer is undoubtedly a valuable tool.|電腦無疑是一項有價值的工具。
verify|v.|核實|I can verify that that's the truth myself.|我自己能夠證實那是真的。
viral|adj.|病毒的、爆紅的|All those dots are viral focuses.|這些點都是病毒集中的地方。
yearly|adj.|每年的||
administrator|n.|管理員||
animated|adj.|動畫的||
barbecue|n.|烤肉|We'll have a barbecue at the beach.|我們要在海邊在燒烤架上烤肉。
burger|n.|漢堡||
capability|n.|能力|My classmate, Xiao Ming, has strong managerial capability.|小明同學管理能力很強。
carrot|n.|胡蘿蔔|Carrots contain a lot of vitamin A.|胡蘿蔔中含有大量的維生素A。
damp|adj.|潮濕的|Clean the window with a damp cloth.|用濕布清潔窗戶。
dominate|v.|支配||
ethical|adj.|道德的|Would it be ethical to sacrifice one person to save many?|為了救許多人犧牲一個人是否道德？
gale|n.|強風||
momentum|n.|動力、氣勢||
nicely|adv.|很好地||
notable|adj.|顯著的||
owl|n.|貓頭鷹|I'm a night owl.|我是個夜貓子。
peasant|n.|農民|As usual the peasants are busy scattering grain seeds.|農民們如常在忙著播種。
petty|adj.|瑣碎的||
regulate|v.|管制、調節|Traffic lights are used to regulate traffic.|交通燈是用來控制交通的。
specialized|adj.|專門的||
submission|n.|提交||
supporter|n.|支持者||
unstable|adj.|不穩定的|People's emotional lives are becoming more and more unstable.|人們的感情生活越來越不穩定。
ballot|n.|選票||
breeze|n.|微風|Her golden hair floats in the summer breeze.|她的一頭金髮在夏日的微風中飄蕩。
cemetery|n.|墓園||
compact|adj.|小巧的|I want a compact car with an air conditioner.|我想要一輛有冷氣的小型車。
correspondent|n.|通訊記者||
deficit|n.|赤字||
demonstration|n.|示範、示威|Their small protest triggered a mass demonstration.|他們小型的示威引發了一場大規模的遊行。
expertise|n.|專業知識||
fatigue|n.|疲勞|What with fatigue and lack of sleep, he has fallen ill at last.|他疲勞過度，又睡眠不足，最後便病倒了。
fiber|n.|纖維|You need to eat more fiber.|你要吃多點含膳食纖維的食物。
freeway|n.|高速公路||
independently|adv.|獨立地||
instinct|n.|本能||
interactive|adj.|互動的||
interrupt|v.|打斷|Please don't interrupt me.|請不要打斷我。
lantern|n.|燈籠||
lime|n.|萊姆、石灰||
mistress|n.|女主人、情婦||
mortal|adj.|終有一死的|We know that all men are mortal.|我們知道人皆難免一死。
mosquito|n.|蚊子|I just got bitten by a mosquito.|我剛剛被蚊子咬了。
novelist|n.|小說家|I met a novelist and a poet.|我遇到一位小說家和一位詩人。
password|n.|密碼|What is the password to your computer?|您的電腦密碼是多少？
politically|adv.|政治上||
prompt|adj.|迅速的|He pressed me for a prompt reply.|他要求我盡快回覆。
radius|n.|半徑||
refrigerator|n.|冰箱|Put the tomato salad in the refrigerator.|把蕃茄沙拉放進冰箱裡。
smartphone|n.|智慧型手機||
sock|n.|短襪|He likes wearing socks.|他喜歡穿短襪。
spectacular|adj.|壯觀的|These fireworks are spectacular!|這些焰火真壯觀！
streak|n.|條紋、連續一段||
subscription|n.|訂閱||
tailor|n.|裁縫|Father always has the tailor make his suits.|父親總是讓這位裁縫師為他做西裝。
temporarily|adv.|暫時地||
thrust|v.|猛推||
traditionally|adv.|傳統上||
unrest|n.|動盪||
waiter|n.|服務生|Waiter, please bring me some water.|服務生，請給我一些水。
astronaut|n.|太空人|The man whom she is going to marry is an astronaut.|她的未婚夫是一個太空人。
attain|v.|達到|They attained their purpose at last.|他們終於達到了目的。
buzz|v.|嗡嗡叫||
cellar|n.|地窖|Reception in the cellar is very poor.|地下室裡的信號很差。
cheerful|adj.|愉快的|She's always been a very cheerful person.|她是一直是個很歡快的人。
desirable|adj.|令人嚮往的||
diesel|n.|柴油||
effectiveness|n.|有效性||
embarrassed|adj.|尷尬的|The incident made everyone feel more embarrassed.|這件事弄得大家都比較尷尬。
exceptional|adj.|傑出的||
favorable|adj.|有利的|Circumstances are entirely favorable to us.|環境完全對我們有利。
foul|adj.|難聞的、犯規的|He fouled because he pushed over the other player.|他犯規了，因為他推倒了對方。
gasoline|n.|汽油|This car can go thirteen kilometers for every liter of gasoline.|這輛車每升油能跑十三公里。
gymnastics|n.|體操||
interact|v.|互動||
majesty|n.|陛下、雄偉||
medieval|adj.|中世紀的||
mobility|n.|移動能力||
muddy|adj.|泥濘的|The passing car splashed muddy water on me.|車子經過的時候把泥水濺到了我的身上。
obscure|adj.|晦澀的、不知名的|The meaning of this sentence is obscure.|這句句子意思模糊。
orientation|n.|新生訓練、方向|This room's orientation is great.|這間房間朝向很好。
porch|n.|門廊||
secondly|adv.|第二|Secondly, is there any project scheduled to be released today?|其次，按照日程今天有將要發佈的項目嗎？
splash|v.|濺起||
strait|n.|海峽|This boat sails through the Strait of Gibraltar.|這艘船航行通過了直布羅陀海峽。
successive|adj.|連續的|It rained five successive days.|雨一連下了五天。
thesis|n.|論文|I'll need at least three days to translate that thesis.|要翻譯那篇論文，我最少需要三天時間。
tub|n.|浴缸||
undergraduate|n.|大學生||
utter|v.|說出||
warfare|n.|戰爭||
withdrawal|n.|提款、撤退||
atmospheric|adj.|大氣的|Venus' atmospheric pressure is very high.|金星的大氣壓力非常高。
audit|n.|稽核||
blonde|adj.|金髮的|She has blonde hair and a slim figure.|她有著一頭金髮，瘦高的身材。
bravery|n.|勇敢|Ancient people liked to tell stories of bravery.|古人喜歡講關於勇氣的故事。
bust|n.|半身像||
claw|n.|爪子||
comply|v.|遵守|Hopefully you'll comply with traffic regulations after this.|希望你們以後嚴格遵守交通規則。
congratulate|v.|祝賀|They congratulated us on our victory.|他們祝賀我們的勝利。
creep|v.|躡手躡腳|Sometimes it's fun to creep yourself out thinking about it.|偶爾偷偷地去想這個問題，還是很有意思的。
disclose|v.|揭露||
donate|v.|捐贈|How much money do you donate every year?|你每年捐多少錢？
elbow|n.|手肘|Don't put your elbows on the table.|不要把你的手肘放在桌子上。
emotionally|adv.|情感上||
flavor|n.|口味|This drink's flavor is obviously that of tea.|這個飲料的味道很明顯是茶的味道。
garment|n.|衣服||
heap|n.|一堆||
heroic|adj.|英勇的||
hut|n.|小屋|This hut is a very special place.|這個窩棚是個很特別的地方。
ignorance|n.|無知|You should be ashamed of your ignorance.|你應該為你的無知感到羞恥。
inventor|n.|發明家||
librarian|n.|圖書館員||
nonetheless|adv.|儘管如此||
outgoing|adj.|外向的||
placement|n.|安置、放置||
sincere|adj.|真誠的|Any emotion, if it is sincere, is involuntary.|任何情緒，只要它是真誠的，就說明它是發自內心的自然流露。
spill|v.|灑出|All of the milk was spilled.|所有的牛奶都灑出去了。
steadily|adv.|穩定地|The patient is steadily recovering.|這個病人正在穩定地康復中。
swamp|n.|沼澤||
swan|n.|天鵝|This swan is black.|這隻天鵝是黑色的。
tease|v.|取笑||
thermal|adj.|熱的||
treason|n.|叛國|In some countries, the punishment for treason can be life in prison.|在一些國家，叛國罪的懲罰可以是終身監禁。
typhoon|n.|颱風|The typhoon caused the river to flood.|颱風造成了河水氾濫。
violet|n.|紫羅蘭|This flower is violet in color.|這朵花的顏色是紫色。
Thanksgiving|n.|感恩節||
adolescent|n.|青少年||
analyst|n.|分析師||
applause|n.|掌聲|His speech won the immediate applause of the audience.|他的演說贏得了觀眾熱烈的掌聲。
buyer|n.|買家||
chapel|n.|小教堂||
competence|n.|能力||
cushion|n.|靠墊||
cyclist|n.|單車騎士||
decay|v.|腐爛|Salt helps to preserve food from decay.|鹽可以幫助保存食物避免腐爛。
entertain|v.|娛樂、招待|They entertained us at dinner last night.|他們昨晚設宴招待了我們。
essence|n.|本質|That is the essence of the matter.|這就是事情的本質。
grandchild|n.|孫子女||
imply|v.|暗示|What do his words imply?|他的話暗示著什麼？
kidney|n.|腎臟||
kilo|n.|公斤|How much does a kilo of bananas cost?|一公斤香蕉多少錢？
livestock|n.|家畜||
lobby|n.|大廳|I have a friend waiting for me in the lobby.|有個朋友正在大堂等我。
mob|n.|暴民||
naughty|adj.|頑皮的|I can't stand naughty children.|我受不了淘氣的小孩。
pineapple|n.|鳳梨|Why don't you eat pineapple?|你為什麼不吃鳳梨？
ranch|n.|牧場||
reasonably|adv.|合理地|He thought she spoke reasonably, so he accepted her suggestion.|他覺得她說的很有道理，於是接受了她的建議。
remainder|n.|剩餘部分||
scissors|n.|剪刀|Use scissors to cut out the pictures.|用剪刀剪圖片。
seaside|n.|海邊|I've been to the seaside by car.|我乘車去了海邊。
sentiment|n.|情緒、觀點||
statute|n.|法規||
thoughtful|adj.|體貼的|He is a very thoughtful person.|他是個很體貼的人。
threshold|n.|門檻||
tribal|adj.|部落的||
verdict|n.|判決|The inquest returned a verdict of accidental death.|對意外死亡結論作出了調查。
wholly|adv.|完全地||
willingly|adv.|樂意地||
accidental|adj.|意外的|That discovery was quite accidental.|那個發現純屬偶然。
aesthetic|adj.|美學的||
ambiguous|adj.|模稜兩可的|This sentence is ambiguous.|此句有歧義。
badge|n.|徽章||
bizarre|adj.|怪異的|What a bizarre story!|多麼荒唐的故事！
certainty|n.|確定性|I can say with certainty that he hates me.|我能確定地說他恨我。
cigar|n.|雪茄||
complexity|n.|複雜性|He's contemplating the complexity of contemporary life.|他思考著現代生活的複雜性。
comprehension|n.|理解力|That was beyond my comprehension.|那超出了我的理解。
confess|v.|坦承|I confess that I'm tired.|我承認我很累。
continental|adj.|大陸的||
coordinate|v.|協調||
deliberate|adj.|故意的|Every step in the experiment was deliberate.|該實驗的每一步都是經過深思熟慮的。
despair|n.|絕望|To hope is better than to despair.|充滿希望比絕望好。
disappointing|adj.|令人失望的|I am sorry for disappointing you.|對不起，是我辜負你了。
discourage|v.|勸阻、使氣餒||
drift|v.|漂流|Many people drift through life without a purpose.|許多人毫無目的地隨波逐流。
dye|v.|染色|My boyfriend wants to dye his hair purple.|我的男朋友想把頭髮染成紫色。
ego|n.|自我|You can never have too much ego.|你永遠都不能太自我。
electron|n.|電子||
endure|v.|忍受|Can she endure a long trip?|她能忍受長途旅行嗎？
extract|v.|提取||
flexibility|n.|彈性||
fusion|n.|融合|Jazz fusion is a combination of rock and jazz.|融合爵士是搖滾樂與爵士樂的融合。
gut|n.|腸道、直覺||
ideology|n.|意識形態|After authenticating,this people's ideology is not healthy.|經鑑定，此人三觀不正。
instructor|n.|教練、講師|My driving instructor says I should be more patient.|我的駕駛教練說我應該更有耐心一點。
isolation|n.|隔離、孤立||
lace|n.|蕾絲、鞋帶|She has this pretty lace nightgown with straps.|她的這件吊帶蕾絲睡衣很漂亮。
machinery|n.|機械|Something must be wrong with the machinery.|這個機器一定有什麼地方不對勁。
mansion|n.|豪宅|Compared to our house, yours is a mansion.|跟我們的房子比，你的就是個豪宅。
murderer|n.|殺人犯||
nap|n.|小睡|A little nap and, just like that, I'm as fresh as a daisy.|我小睡後就感到生龍活虎。
pending|adj.|待處理的||
poisonous|adj.|有毒的|He ate poisonous mushrooms.|他吃了毒蘑菇。
remedy|n.|補救辦法、療法||
ritual|n.|儀式|A sacred ritual took place in the magnificent temple.|一個神聖的儀式在莊嚴的廟宇中舉行。
scent|n.|香味||
starter|n.|開胃菜||
traveler|n.|旅客|He caught the traveler's diarrhea.|他感染了旅行者的痢疾。
undo|v.|復原、解開|I can't undo it.|我不能取消它。
utterly|adv.|完全地|The report is utterly false.|這份報告完全錯誤。
workout|n.|健身||
accord|n.|協議|This measure is in accord with our policy.|這個議案合符我們的政策內容。
buck|n.|一美元|I'm tracking a buck.|我正在追蹤一頭公鹿。
bun|n.|小圓麵包|Would you like to eat a bun for lunch?|你午飯想吃麵包嗎？
catastrophe|n.|大災難||
den|n.|獸穴|The world is a den of crazies.|世界就是一個瘋子的囚籠。
exhaust|v.|使筋疲力盡|I'm completely exhausted.|我完全地筋疲力盡了。
formally|adv.|正式地||
glimpse|n.|一瞥||
goddess|n.|女神||
harassment|n.|騷擾||
hardship|n.|艱難||
inferior|adj.|較差的|She is inferior to him in math.|她在數學上不如他。
interpret|v.|解釋、口譯|How do you interpret these words?|這幾個字該怎麼解釋？
masterpiece|n.|傑作|This really is a masterpiece.|這真是個傑作。
notably|adv.|尤其||
ouch|int.|哎喲||
preservation|n.|保存||
privately|adv.|私下地|Can I talk to you privately for a minute?|我能跟你私下談一分鐘嗎？
reliance|n.|依賴||
reluctant|adj.|不情願的||
rhyme|n.|押韻|Hey, that rhymes!|咦，押韻喔！
ribbon|n.|緞帶|The cat had a ribbon around its neck.|小貓的脖子上繫著一條絲帶。
rotten|adj.|腐爛的|The oranges in this bag are rotten.|這個袋子裡的柳橙都爛了。
salmon|n.|鮭魚|Give me three pieces of salmon.|給我三片鮭魚肉。
secretly|adv.|祕密地|I was secretly in love with him.|我偷偷單戀他。
sheer|adj.|純粹的|It is a sheer waste of time.|這完全是浪費時間。
spoil|v.|寵壞、破壞|Yanni is a spoiled kid.|燕妮是個被寵壞的孩子。
submarine|n.|潛水艇||
suburb|n.|郊區|Helen and Kathy rented an apartment in a suburb of Tokyo.|海倫和凱蒂在東京郊區租了個套間。
sympathetic|adj.|有同情心的||
temper|n.|脾氣|He entirely lost his temper with me.|他向我大發脾氣。
undergo|v.|經歷|Father is going to undergo an operation.|父親將會接受手術。
void|n.|空虛、空白||
waitress|n.|女服務生|This pub has very beautiful waitresses.|這個酒吧的女服務生很漂亮。
walnut|n.|核桃||
acquaintance|n.|認識的人|She is more of an acquaintance than a friend.|與其說她是我的朋友，不如說她只是一個我認識的人。
automation|n.|自動化||
cater|v.|承辦飲食、迎合||
chimney|n.|煙囪||
civic|adj.|公民的||
comrade|n.|同志、戰友||
considerably|adv.|相當地||
crow|n.|烏鴉|The crow flew away.|這隻烏鴉飛走了。
distinctive|adj.|獨特的|Japan has many distinctive traits.|日本有許多別具一格的特色。
donation|n.|捐款||
educator|n.|教育家||
escort|v.|護送||
evolve|v.|演變||
flush|v.|沖水|The toilet doesn't flush properly.|廁所沖水不正常。
interim|adj.|暫時的||
jerk|n.|混蛋|You're such a jerk.|你真是個傻子。
kindly|adv.|親切地|He responded kindly to the question.|他親切地回答了問題。
lottery|n.|樂透|Do you still buy lottery tickets?|你還買彩票嗎？
magnitude|n.|規模、震級||
ounce|n.|盎司||
peel|v.|剝皮|The paper was beginning to peel off the walls.|牆上的紙漸漸脫落了。
pledge|v.|承諾||
postman|n.|郵差|The postman delivers letters every morning.|郵遞員每天早上都去送信。
publicity|n.|宣傳、曝光||
puppet|n.|木偶|The Foreign Minister was a puppet.|外交部長是個沒主見的人。
puppy|n.|小狗|This is the cutest puppy I've ever seen.|這是我見過最可愛的小狗。
rag|n.|抹布|She's on the rag.|他的老朋友來了。
recruitment|n.|招募||
silicon|n.|矽||
sticky|adj.|黏的||
sting|v.|螫|Bee stings can be very painful.|蜜蜂螫人可以是非常痛苦的。
sufficiently|adv.|足夠地||
suitcase|n.|行李箱|Will you please help me carry this suitcase?|你能幫我拿這個行李箱嗎？
survivor|n.|倖存者|The accident's only survivor was a baby.|這場災難的唯一倖存者是一個嬰兒。
telegram|n.|電報|Send us a telegram when you arrive.|當你到的時候發一份電報給我們。
vaccine|n.|疫苗||
accurately|adv.|準確地|I don't remember my grandmother's face accurately.|我記不清奶奶的臉。
affiliate|n.|附屬機構||
asylum|n.|庇護|This world is just an insane asylum.|世界就是一個瘋子的囚籠。
buffet|n.|自助餐|Two for the lunch buffet, please.|兩人份自助午餐，謝謝。
clause|n.|子句、條款||
cluster|n.|一群||
consistency|n.|一致性||
cooperate|v.|合作|We are working hard to cooperate more.|我們正在努力擴展合作。
cylinder|n.|圓柱體、汽缸|The piston does not come into contact with the cylinder cover.|這個活塞不接觸汽缸蓋。
dancer|n.|舞者|That is, she is a poor dancer.|那是，她是個貧窮的舞者。
denial|n.|否認||
entrepreneur|n.|創業家|Everyone is an entrepreneur.|大家都是企業家。
expedition|n.|探險||
facilitate|v.|促進||
feat|n.|功績||
fireplace|n.|壁爐|The clock is above the fireplace.|時鐘在壁爐的上方。
fossil|n.|化石|Lignite is a fossil fuel.|褐煤是一種化石燃料。
hesitate|v.|猶豫|Don't hesitate to ask questions.|不要猶豫去問問題。
imaginary|adj.|想像的|The dragon is an imaginary creature.|龍是人幻想出來的生物。
inappropriate|adj.|不適當的||
instrumental|adj.|有幫助的|I like instrumental music.|我喜歡器樂。
interpreter|n.|口譯員|My uncle made me serve as interpreter.|我叔叔讓我擔任翻譯。
kettle|n.|水壺|The pot calls the kettle black.|五十步笑百步。
mechanic|n.|技工|The mechanic assembled the engine.|這名技師組裝了這台引擎。
modify|v.|修改|Things that modify nouns (adjective, or adjectival equivalent).|修飾名詞的東西（形容詞，或形容詞相等語）。
neglect|v.|忽略|You are not to neglect your duty.|你不能漠視你的責任。
offset|v.|抵銷||
outbreak|n.|爆發||
pal|n.|好友|She writes to her pen pal in London twice a month.|她每兩個月給在倫敦的筆友寫一封信。
pea|n.|豌豆|There's a pea in my right nostril.|我右鼻孔裡有豌豆。
perfection|n.|完美|Perfection isn't good enough.|完美還不夠好。
probe|n.|探測器||
rehabilitation|n.|復健||
sideways|adv.|側向地||
sneak|v.|偷偷走||
speculation|n.|猜測、投機||
strap|n.|帶子||
successor|n.|繼任者||
surroundings|n.|周遭環境|No sign of the enemy in our surroundings.|在我們的周圍沒有敵人的跡象。
upload|v.|上傳||
vase|n.|花瓶|Peter didn't intend to break the vase.|彼得不是有意打破花瓶。
vector|n.|向量|A vector is a unit vector if its norm is 1.|模為1的向量是單位向量。
yummy|adj.|好吃的|It's so yummy.|真好吃。
apparatus|n.|器材||
archive|n.|檔案庫|I'm downloading this internet archive.|我在下載這份網路檔案。
bump|v.|碰撞||
cocaine|n.|古柯鹼||
defendant|n.|被告|The court declared the defendant innocent.|法庭宣判被告無罪。
definite|adj.|明確的|I cannot give you a definite answer today.|我今天無法給您一個最終的答覆。
desperately|adv.|迫切地|She needed money desperately.|她迫切地需要錢。
devote|v.|奉獻|She seems to devote all her effects to her career.|她似乎把自己所有的精力都投入到了事業上。
doctrine|n.|教義、學說||
exclude|v.|排除||
faint|v.|昏倒|I feel like I'm going to faint.|我覺得我快昏倒了。
foremost|adj.|最重要的||
greenhouse|n.|溫室|They grow strawberries in their greenhouse.|他們在他們的溫室裡種植草莓。
habitat|n.|棲息地||
heroine|n.|女主角|The novel ends with the heroine's death.|小說以女主角的死告終。
housework|n.|家事|We agreed to share the housework.|我們同意分擔家務。
intact|adj.|完整無缺的||
intake|n.|攝取量||
irrelevant|adj.|不相關的||
numb|adj.|麻木的|The swimmers were numb with cold.|游泳選手們凍僵了。
overlook|v.|忽略||
prey|n.|獵物|Men are hunters, and women are prey.|男人是獵人，女人是獵物。
prophet|n.|先知||
referendum|n.|公投||
refugee|n.|難民|We furnished the refugees with blankets.|我們提供了難民們毛毯。
ruby|n.|紅寶石||
seasonal|adj.|季節性的||
snatch|v.|搶走||
specify|v.|具體說明||
stab|v.|刺|Tom tried to stab me.|湯姆企圖刺我。
tenant|n.|房客|When the landlord's away, the tenants will play.|當房東不在，房客就會大玩特玩。
wade|v.|涉水||
armor|n.|盔甲||
attribute|v.|歸因於||
capitalism|n.|資本主義||
certification|n.|認證||
chop|v.|切、砍|The cook chopped the meat.|廚師把肉切碎了。
clan|n.|宗族||
clash|n.|衝突|Every now and then they clash over their differences.|他們有時候有矛盾衝突。
comb|n.|梳子|Comb your hair before you go out.|在你出門之前，把你的頭髮梳一梳。
comparative|adj.|比較的|My major is comparative religion.|我的專業是宗教學。
compatible|adj.|相容的||
configuration|n.|配置、設定||
conquer|v.|征服|I came, I saw, I conquered.|我來，我見，我征服。
conquest|n.|征服||
continuously|adv.|連續地|When he's in class, he continuously sits next to me.|他上課的時候一直坐在我的旁邊。
crawl|v.|爬行|She knows how to do the crawl.|她知道怎麼遊自由式。
fluent|adj.|流利的|She is fluent in English and French.|她能說流利的英語和法語。
frustrating|adj.|令人挫折的||
frustration|n.|挫折||
geographic|adj.|地理的||
herd|n.|一群（牲畜）||
incentive|n.|誘因、獎勵||
inclusive|adj.|包含在內的、包容的||
insufficient|adj.|不足的|There is insufficient light to take pictures.|拍照片光線不夠亮。
lick|v.|舔|Life is like licking honey off a cactus.|生活就像是舔仙人掌上的蜂蜜。
lunar|adj.|月球的、農曆的||
mandate|n.|授權、命令||
memorable|adj.|難忘的||
merger|n.|合併|The office has been topsy-turvy since the merger upset everything.|自從公司合併了以後，一切都變得十分混亂。
objection|n.|反對|I have no objection to your plan.|我不反對你的計劃。
occurrence|n.|發生|This is a daily occurrence.|這種事每天也會發生。
outward|adj.|向外的||
relieve|v.|減輕|No words can relieve her deep sorrow.|沒有什麼話語能減輕她深深的悲傷。
seminar|n.|研討會|How was the seminar?|這研究會怎麼樣？
simplicity|n.|簡單||
slap|v.|打耳光|She gave him a slap in the face.|她打了他一巴掌。
socket|n.|插座||
softly|adv.|輕柔地|In the distance I hear the sound of softly murmuring roads.|我聽到輕柔的沙沙聲從遠方的路上傳來。
starvation|n.|飢餓||
starve|v.|挨餓|I would rather starve than steal.|我寧願餓死，也不會去偷東西。
superintendent|n.|主管、監督人||
therapist|n.|治療師|She works as a massage therapist.|她是按摩師。
thereafter|adv.|此後|Thereafter we heard no more from him.|從那時以後，我們再也沒聽到他的任何音訊。
unfit|adj.|不適合的|He is unfit to be a teacher.|他不適合當老師。
velvet|n.|天鵝絨||
wholesale|n.|批發||
appendix|n.|附錄、闌尾||
architectural|adj.|建築的||
artillery|n.|大砲||
calculation|n.|計算|According to my calculation, she should be in India by now.|根據我的估計，她現在應該在印度了。
canyon|n.|峽谷||
chemist|n.|化學家、藥劑師||
circulation|n.|循環、發行量|He works for a newspaper with a large circulation.|他為一份印刷量很大的報紙工作。
clearance|n.|清倉、許可||
countless|adj.|無數的|Countless stars were twinkling in the sky.|無數星星在天上閃爍。
dedication|n.|奉獻|Hard work and dedication will bring you success.|努力工作和敬業精神使你成功。
geology|n.|地質學||
integral|adj.|不可或缺的||
maritime|adj.|海事的||
nitrogen|n.|氮||
nominee|n.|被提名人||
oath|n.|誓言|Children are to be deceived with comfits and men with oaths.|孩子因糖果受騙，大人因誓言上當。
packaging|n.|包裝||
photographic|adj.|攝影的||
pinch|v.|捏|Add a tiny pinch of salt.|加一丁點鹽。
pirate|n.|海盜|The pirates buried their treasure in the ground.|海盜把財寶藏進了地底。
polar|adj.|極地的|The aurora is a phenomenon characteristic of the polar regions.|極光是極地特有的自然現象。
postage|n.|郵資||
prediction|n.|預測|I hope Tom's predictions are wrong.|我希望湯姆的預測是錯的。
prohibit|v.|禁止|Who would prohibit such a thing?|誰會禁止這樣的事情呢？
reconstruction|n.|重建||
renowned|adj.|有名望的||
revelation|n.|揭露、啟示||
socially|adv.|社交上||
spike|n.|尖釘、激增||
sprint|v.|衝刺||
substantially|adv.|大幅地||
supposedly|adv.|據說||
transplant|n.|移植||
trek|n.|長途跋涉||
unusually|adv.|不尋常地|The weather is unusually cold.|天氣非常寒冷。
viable|adj.|可行的||
ambitious|adj.|有抱負的||
amid|prep.|在…之中||
annoyed|adj.|惱怒的|I'm getting endlessly annoyed by this foolishness.|我對這種愚蠢的行為表示非常的氣憤。
bind|v.|綁、約束|They bound the thief to a tree.|他們把小偷綁在樹上了。
compassion|n.|同情心||
correspond|v.|相符、通信|Your words must correspond with your actions.|你的言行必須一致。
cue|n.|提示||
depot|n.|倉庫、車站||
documentation|n.|文件資料||
dramatically|adv.|大幅地||
equip|v.|裝備||
hike|v.|健行|We should cancel the hike.|我們應該取消這次遠足。
hive|n.|蜂巢||
infamous|adj.|惡名昭彰的||
kangaroo|n.|袋鼠||
lily|n.|百合|A smell of lilies filled the room.|百合的香氣充滿了整個房間。
locker|n.|置物櫃|Each student has a locker.|每個學生都有一櫃子。
meditation|n.|冥想|Flies and mosquitoes interfered with his meditation.|蒼蠅和蚊子幹擾了他的冥想。
microscope|n.|顯微鏡|Do you know who invented the microscope?|你知道顯微鏡是誰發明的嗎？
multiply|v.|乘、增加|Four multiplied by two is eight.|四乘以二等於八。
noticeable|adj.|明顯的|Her nervousness was noticeable.|她的緊張值得注意。
outing|n.|郊遊||
plea|n.|懇求||
rhetoric|n.|修辭||
salvation|n.|救贖||
secular|adj.|世俗的||
sensitivity|n.|敏感度||
sovereign|adj.|主權的|Puerto Rico is not a sovereign state.|波多黎各不是一個主權國家。
spacecraft|n.|太空船||
spouse|n.|配偶||
supervisor|n.|主管||
terrifying|adj.|嚇人的|This kind of odour is really terrifying.|這種氣味真可怕。
textile|n.|紡織品|Scotland is famous for its woollen textiles.|蘇格蘭以其羊毛紡織品而著名。
thickness|n.|厚度||
tray|n.|托盤||
upwards|adv.|向上||
utilize|v.|利用||
vegan|n.|全素者|I am vegan.|我是純素食者。
wilderness|n.|荒野||
crayon|n.|蠟筆||
ancestor|n.|祖先||
auxiliary|adj.|輔助的||
botanical|adj.|植物的|We found many strange plants in a botanical garden.|我們在一家植物園裡找到了許多稀奇古怪的植物。
brook|n.|小溪|The murmur of the brook lulls me to sleep.|溪流潺潺，催我入眠。
contempt|n.|輕視|He is below contempt.|他讓人討厭他的透頂。
dine|v.|用餐||
dwelling|n.|住所||
expenditure|n.|支出||
hedge|n.|樹籬|The cat got through the hedge.|貓從樹籬穿過去。
ingredient|n.|食材、成分||
loaf|n.|一條（麵包）|Half a loaf is better than none.|半個麵包總比沒有好。
paddle|n.|槳||
parrot|n.|鸚鵡|She keeps a parrot as a pet.|她養一隻鸚鵡作為寵物。
rust|n.|鏽|A bicycle will rust if you leave it in the rain.|如果你把腳踏車留在雨中，它會生鏽的。
singular|adj.|單數的||
stocking|n.|長襪||
torch|n.|手電筒、火炬||
unconditional|adj.|無條件的||
upright|adj.|直立的||
vanity|n.|虛榮||
aggregate|n.|總計||
anatomy|n.|解剖學|Dan didn't even take basic anatomy classes.|丹甚至沒有上過基礎解剖課。
composite|adj.|合成的||
idol|n.|偶像||
junction|n.|交叉路口|This junction is notorious for accidents.|這個路口因頻繁的事故而臭名昭著。
optimal|adj.|最佳的||
postal|adj.|郵政的||
profound|adj.|深遠的||
prosecutor|n.|檢察官|The prosecutor asked me a leading question.|檢察官問了我一個引導性的問題。
recipient|n.|收件人||
refund|n.|退款|Can I get a refund for this train ticket?|這張火車票能報銷嗎？
risky|adj.|冒險的|I don't want to do anything risky.|我不想做任何冒險的事。
robust|adj.|強健的||
spice|n.|香料|This store has a variety of spices.|這家商店有各種香料。
supervision|n.|監督||
terrain|n.|地形||
abolish|v.|廢除|We should abolish the death penalty.|我們應該廢除死刑。
acceleration|n.|加速||
accumulate|v.|累積||
admirable|adj.|令人欽佩的||
anticipate|v.|預期|I anticipate that there will be trouble.|我預料會有麻煩。
anyhow|adv.|無論如何|It's too late, anyhow.|反正已經太晚了。
automotive|adj.|汽車的||
childish|adj.|幼稚的|His way of thinking is very childish.|他的思維方式很幼稚。
clown|n.|小丑|The clown made a funny face.|小丑做了個鬼臉。
coil|n.|線圈||
contradictory|adj.|矛盾的||
crossroads|n.|十字路口||
descent|n.|下降、血統||
dodge|v.|閃避|Don't dodge the issue, I want you to answer my question.|不要逃避，我要你回答我的問題。
ginger|n.|薑||
guild|n.|公會||
inability|n.|無能力|Excessive choice results in the inability to choose.|選擇太多導致無法選擇。
incoming|adj.|進來的||
magnet|n.|磁鐵|Keeton put magnets on the heads of his pigeons.|基頓把磁鐵放在他的鴿子的頭上。
mentor|n.|導師||
merchandise|n.|商品||
monk|n.|和尚、修士||
norm|n.|常態、規範||
notify|v.|通知|I will notify you of the arrival of the goods.|貨物運到，我會通知你們的。
oriental|adj.|東方的|I'm interested in oriental pottery.|我對東方陶瓷有興趣。
orthodox|adj.|正統的||
pianist|n.|鋼琴家|She was not a very good pianist.|她不是一個很好的鋼琴家。
postpone|v.|延後||
prone|adj.|易於…的||
renew|v.|更新、續約|She renewed the soil in the flower pot.|她更新了花盆裡的土。
reunion|n.|團聚||
revival|n.|復興||
revolt|n.|反抗||
saddle|n.|馬鞍||
sanctuary|n.|庇護所、保護區|This is a bird sanctuary.|這是鳥類庇護所。
siege|n.|圍攻||
sparrow|n.|麻雀|The sparrow is singing in the trees.|麻雀正在樹上唱歌。
spine|n.|脊椎||
teamwork|n.|團隊合作|He is used to teamwork.|他習慣了團隊合作。
texture|n.|質地、口感||
thrive|v.|茁壯成長|He that will thrive must ask leave of his wife.|會成功的男人必須請求妻子讓他離開出外打拼。
treasurer|n.|財務長|I resigned from my position as club treasurer.|我辭去了俱樂部司庫的職位。
vine|n.|藤蔓||
wrestle|v.|摔角|John is wrestling with Tom.|約翰和湯姆在摔角。
disguise|n.|偽裝|He got away disguised as a policeman.|他偽裝成警察逃跑了。
feasible|adj.|可行的|We have come to the conclusion that this plan is not feasible currently.|我們得出結論，這個計劃目前是不可行的。
integrate|v.|整合||
intentional|adj.|故意的||
knot|n.|結||
microphone|n.|麥克風|For some reason the microphone didn't work earlier.|剛才我的麥克風沒起作用，不知道為什麼。
obstacle|n.|障礙|He can overcome any obstacle.|他能夠超越所有困難。
ox|n.|公牛||
perceive|v.|察覺|I perceive by your face that you have good news.|我從你的表情猜到你有好消息。
philosopher|n.|哲學家|The beard does not make the philosopher.|光有鬍子是不能成為哲學家的。
plantation|n.|農園||
presently|adv.|目前|The president is presently in Miami.|總統目前在邁阿密。
reviewer|n.|評論者||
rewrite|v.|改寫|You should rewrite this sentence.|你應該重寫這句話。
rug|n.|小地毯||
slogan|n.|標語||
specimen|n.|標本||
steer|v.|駕駛、引導||
unbearable|adj.|難以忍受的|The stomach pains are unbearable.|胃疼得難以忍受。
unmarried|adj.|未婚的|Why are you still unmarried?|你為什麼還不結婚？
verb|n.|動詞|I don't like learning irregular verbs.|我不喜歡學習不規則動詞。
beautifully|adv.|美麗地|She can sing and dance beautifully.|她會唱歌而且舞跳得很美。
blackboard|n.|黑板|The sentence on the blackboard was erased.|黑板的句子被抹掉了。
debris|n.|碎片||
donor|n.|捐贈者||
enrollment|n.|註冊人數|It is my enrollment this week.|這週我就要入學了。
hail|n.|冰雹|Have you ever seen it hail?|你什麼時候看見過冰雹嗎？
heroin|n.|海洛因||
indicator|n.|指標||
manuscript|n.|手稿||
mint|n.|薄荷||
notification|n.|通知||
pasta|n.|義大利麵|Kids love pasta in tomato sauce.|茄汁意粉是小朋友的最愛。
sensor|n.|感測器||
subsidiary|n.|子公司||
underwater|adj.|水下的|Can you swim underwater?|你能潛水嗎？
aerial|adj.|空中的||
amazed|adj.|驚訝的|I was amazed at his courage.|我對他的勇氣感到驚訝。
ammunition|n.|彈藥||
annoy|v.|惹惱|He made mistakes on purpose to annoy me.|他為了惹惱我故意犯錯。
anthem|n.|國歌、頌歌|The text of the national anthem of Canada was first written in French.|加拿大國歌的歌詞最初是用法文寫的。
applaud|v.|鼓掌|The whole audience got up and started to applaud.|所有的觀眾都站起來鼓掌。
automated|adj.|自動化的|Each day our life becomes more comfortable and more automated.|我們的生活日益變得更舒適更自動化。
batch|n.|一批||
brunch|n.|早午餐||
charitable|adj.|慈善的||
compliment|n.|讚美|He took her words as a compliment.|他把她的話當作是一種讚美。
continually|adv.|不斷地||
criterion|n.|標準||
exotic|adj.|異國的||
feminine|adj.|女性的||
flashlight|n.|手電筒|Tom gave Mary a flashlight.|湯姆給了瑪麗一把手電筒。
fury|n.|狂怒||
humanitarian|adj.|人道主義的||
illustrate|v.|說明、畫插圖||
immunity|n.|免疫力||
limitation|n.|限制||
lone|adj.|單獨的||
lump|n.|腫塊、一團|That boy threw a lump of rock.|那個男孩拋了一塊石頭。
massacre|n.|大屠殺||
mug|n.|馬克杯|The beer mug is almost bigger than you are.|啤酒杯差一點比你還大。
nickname|n.|綽號|Your nickname is quite lovely.|你的外號真可愛。
plaza|n.|廣場|The rioters were forcibly removed from the plaza.|廣場的暴徒被強制驅離。
recreational|adj.|休閒的||
renewable|adj.|可再生的|Can Algeria rely on renewable energy?|阿爾及利亞能依賴可再生能源嗎？
respectful|adj.|有禮的|One must be respectful when speaking, and not say obscene things.|開口要有禮貌，不講下流話。
shady|adj.|陰涼的、可疑的||
simplify|v.|簡化||
spontaneous|adj.|自發的||
terribly|adv.|非常、糟糕地|I was terribly confused by his question.|我對他的問題感到非常迷惑。
territorial|adj.|領土的||
tram|n.|路面電車|Every day I take the tram to the office.|我每天乘電車去辦公室。
turtle|n.|烏龜|Buy me a turtle, Mom, please buy me a turtle!|給我買只烏龜吧，媽媽，求你給我買只烏龜吧！
verbal|adj.|口頭的|I don't need your verbal gentleness.|我不需要你口頭上的溫柔。
kilogram|n.|公斤|Rice is sold by the kilogram.|米以公斤為單位來出售。
bathtub|n.|浴缸|Somebody had drowned her in the bathtub.|有人把她淹死在浴缸裡。
captive|n.|俘虜||
crust|n.|外皮、地殼||
delegate|v.|委派||
gaze|v.|凝視|The girl was gazing at the doll.|女孩凝視著洋娃娃。
idle|adj.|閒置的|It's wasteful to leave the land lying idle.|讓土地閒置著很浪費。
irregular|adj.|不規則的||
limb|n.|四肢||
quake|n.|地震||
roar|v.|吼叫||
sew|v.|縫|This lonely patient takes pleasure from sewing.|這個孤獨的病人從縫紉中得到樂趣。
technician|n.|技術員|That technician is highly skilled.|那位技師技術很好。
tentative|adj.|暫定的||
unfold|v.|展開||
blunt|adj.|直率的、鈍的||
cardinal|adj.|主要的||
champagne|n.|香檳|Orange juice or champagne?|柳橙汁或香檳？
clarity|n.|清晰||
coordination|n.|協調||
discretion|n.|謹慎、自行決定||
dome|n.|圓頂|What's the number for the Tokyo Dome?|東京巨蛋的電話號碼是多少？
elevation|n.|海拔||
esteem|n.|尊重||
historian|n.|歷史學家||
hospitality|n.|好客、餐旅業||
hostage|n.|人質|The hostages will be released tomorrow.|人質將在明天獲釋。
inevitably|adv.|不可避免地||
lad|n.|小伙子|He's a good lad.|他是個好人。
literacy|n.|識字能力||
misleading|adj.|誤導的||
mortality|n.|死亡率||
obsession|n.|著迷||
opt|v.|選擇||
peanut|n.|花生||
persistent|adj.|堅持的、持續的||
pharmaceutical|adj.|製藥的||
browser|n.|瀏覽器|The browser is running really slowly.|瀏覽器跑得超級慢。
mosque|n.|清真寺||
squid|n.|魷魚|How many arms does a squid have?|魷魚有幾隻手？
dizzy|adj.|頭暈的|I get dizzy spells when I stand up.|我一站起來就覺得頭暈。
headphones|n.|耳機||
overwhelmed|adj.|不知所措的||
bookstore|n.|書店|You can get it at a bookstore.|你可以在書店買到它。
pharmacy|n.|藥局|The pharmacy is near the hospital.|藥局在醫院附近。
coupon|n.|優惠券|May I have coupon tickets?|可以給我優惠券嗎？
scroll|v.|捲動||
surf|v.|衝浪、上網|She spends way too much time surfing the web.|她花實在太多的時間在網上衝浪。
ATM|n.|自動提款機||
mop|n.|拖把|When you're done sweeping, I'll mop.|你掃完以後，我會拖地。
supplier|n.|供應商||
blouse|n.|女用襯衫|She gave the blouse a quick wash.|她很快地把襯衫洗一洗。
chopsticks|n.|筷子|Tracy had never used chopsticks before then.|崔西在那之前從來沒有使用過筷子。
prototype|n.|原型||
pumpkin|n.|南瓜|I like to drink pumpkin soup.|我喜歡喝南瓜湯。
startup|n.|新創公司||
firefighter|n.|消防員||
decorate|v.|裝飾|She decorated the wall with pictures.|她用繪畫來裝飾牆。
noun|n.|名詞|In this case, the adjective goes before the noun.|在這種情況下，形容詞放在名詞前面。
roommate|n.|室友|My roommate is too talkative.|我室友是個話癆。
motivate|v.|激勵||
recycle|v.|回收|We've got to start thinking about recycling.|我們必須開始考慮回收。
spicy|adj.|辣的|Korean food is noted for its spicy flavor.|韓國菜以辛辣聞名。
tutorial|n.|教學課程||
wardrobe|n.|衣櫃||
shrimp|n.|蝦子||
shampoo|n.|洗髮精|Have you got shampoo?|你有洗髮水嗎？
backpack|n.|背包||
vegetarian|n.|素食者|You are a vegetarian.|你是素食者。
newsletter|n.|電子報||
shipment|n.|運送的貨|In case the shipment is delayed, we have special delay insurance.|萬一船運遲了，我們有特別的遲到保險。
username|n.|使用者名稱|Check that your username and password are written correctly.|檢查一下用戶名和密碼有沒有填錯。
plural|adj.|複數的||
zipper|n.|拉鍊||
cereal|n.|早餐穀片|I have a bowl of cereal every morning.|我每天早晨吃一碗麥片粥。
punctuation|n.|標點符號||
cholesterol|n.|膽固醇|My cholesterol is high.|我的膽固醇很高。
hallway|n.|走廊||
receptionist|n.|櫃檯接待員||
bracelet|n.|手鐲||
cinnamon|n.|肉桂||
misunderstanding|n.|誤會|There must be some misunderstanding between us.|我們之間肯定有誤會。
overlap|v.|重疊|Their two shadows overlap.|他們倆的影子重疊在一起。
lipstick|n.|口紅|Brian bought some lipstick for Kate.|布萊恩買了一些口紅給凱特。
sidewalk|n.|人行道|I found a coin on the sidewalk.|我在人行道上發現了一枚硬幣。
sushi|n.|壽司|Some people eat sushi with their hands.|一些人用手吃壽司。
memorize|v.|背誦||
mattress|n.|床墊||
rash|n.|疹子|I got a makeup-induced rash.|我因為化妝品皮膚過敏了。
lobster|n.|龍蝦|The sight of fresh lobster gave me an appetite.|看見新鮮龍蝦，我有了食慾。
seafood|n.|海鮮|If you like seafood, you've come to the right place!|如果你喜歡吃海鮮的話，你就來對地方了！
charger|n.|充電器|I've memorized the model number of the charger.|我把充電器的型號記下了。
checkout|n.|結帳處|Where's the checkout counter?|結帳櫃台在哪裡？
sneeze|v.|打噴嚏||
tuna|n.|鮪魚||
soy|n.|大豆|Mix the rice, egg and soy sauce.|把米飯和雞蛋及醬油混一下。
yogurt|n.|優格|This bottle of yogurt is lactose-free.|這瓶優格不含乳糖。
cucumber|n.|小黃瓜|She has a cucumber at her bedside.|她床頭有一根黃瓜。
allergy|n.|過敏|Constantly blowing his nose in allergy season.|在過敏的季節不斷地擤他的鼻子。
misunderstand|v.|誤解|Anything that can be misunderstood will be.|任何事都可以被誤解。
raincoat|n.|雨衣|You had better put on a raincoat.|您最好穿一件雨衣。
wrinkle|n.|皺紋|There are deep wrinkles on his face.|她的臉上有了深深的皺紋。
cashier|n.|收銀員|Pay the cashier on the way out.|在出口處的收銀台付款。
dumpling|n.|餃子|What is the filling in these dumplings?|這餃子是什麼餡的啊？
scooter|n.|機車||
commute|v.|通勤|Do you commute to school by bus?|你搭公車上下學嗎？
lettuce|n.|萵苣|Snails have been eating our lettuces.|蝸牛一直在吃我們的萵苣。
mango|n.|芒果|I am looking for a mango to eat.|我在找芒果吃。
Antarctic|n.|南極地區||
grammatical|adj.|文法的|He made many grammatical mistakes in his composition.|他的作文有很多文法錯誤。
adjective|n.|形容詞|These adjectives are all positive.|這些形容詞都是積極的。
nausea|n.|噁心、想吐||
oyster|n.|牡蠣|I regret eating those oysters.|我後悔吃了那些牡蠣。
reboot|v.|重新開機|You need to reboot your computer.|你們需要重新啟動電腦。
vomit|v.|嘔吐||
bilingual|adj.|雙語的|I'm going to buy the bilingual dictionary next Saturday.|我下週六買雙語詞典。
yawn|v.|打哈欠||
saucer|n.|茶碟||
broccoli|n.|青花菜|The broccoli today isn't very fresh.|今天的西藍花不是很新鮮。
spinach|n.|菠菜|Chocolate's iron content is higher than spinach's.|巧克力的鐵質含量比菠菜還要多。
fluency|n.|流利度|I'm amazed at your fluency in English.|你流利的英語讓我很吃驚。
eggplant|n.|茄子|I like eggplant.|我喜歡茄子。
ketchup|n.|番茄醬|A kilo of ketchup is equivalent to two kilos of tomatoes.|一公斤的番茄醬等於兩公斤的番茄。
sesame|n.|芝麻|I ate black sesame ice cream.|我吃了黑芝麻冰淇淋。
sneaker|n.|運動鞋|Your sneakers are dirty; take them off before you come in.|你的運動鞋太髒了，進來前脫掉。
lotion|n.|乳液|Can you put some suntan lotion on my back?|你能在我的背上塗些防曬霜嗎？
blender|n.|果汁機||
recharge|v.|充電||
pickle|n.|醃黃瓜||
bruise|n.|瘀青||
jogging|n.|慢跑|He may be jogging around the park.|他可能在公園周圍慢跑。
eyebrow|n.|眉毛||
slippers|n.|拖鞋|Your pair of slippers are very cute.|你的這雙拖鞋很萌。
vending|n.|販賣|They installed a vending machine at work.|他們在辦公室安裝了一台自動販賣機。
wrench|n.|扳手||
plumber|n.|水管工||
souvenir|n.|紀念品|What souvenir do you think she would like most?|你覺得她最想要什麼紀念品？
furnish|v.|布置家具||
itchy|adj.|癢的|My scalp is very itchy.|我的頭皮非常癢。
pharmacist|n.|藥師||
vowel|n.|母音||
syllable|n.|音節||
pajamas|n.|睡衣|Do you wear pajamas when you're sleeping?|你睡覺時穿睡衣嗎？
spreadsheet|n.|試算表||
dishwasher|n.|洗碗機|The kitchen lacks a dishwasher.|廚房裡缺少一台洗碗機。
sunscreen|n.|防曬乳||
tofu|n.|豆腐|Tofu goes well with good sake.|豆腐配清酒很合適。
punctual|adj.|準時的|You can rely upon his being punctual.|你可以放心，他會準時的。
customize|v.|客製化||
dehydrated|adj.|脫水的||
webinar|n.|線上研討會||
hanger|n.|衣架||
refill|v.|續杯、補充||
reusable|adj.|可重複使用的|These materials are all reusable and recyclable.|那些材料都是可回收且可再利用的。
carbohydrate|n.|碳水化合物|Do you know anything about complex carbohydrates?|你對複合碳水化合物有什麼瞭解嗎？
hairdresser|n.|美髮師||
napkin|n.|餐巾|May I have a napkin, please?|請給我一張餐巾紙好嗎？
consonant|n.|子音||
earring|n.|耳環|I got these earrings from my grandmother.|這對耳環是祖母送給我的。
stroller|n.|嬰兒車||
faucet|n.|水龍頭||
paraphrase|v.|換句話說||
turnip|n.|蕪菁||
barista|n.|咖啡師||
escalator|n.|電扶梯||
homesick|adj.|想家的|I was so homesick.|我很想家。
reschedule|v.|重新安排時間||
papaya|n.|木瓜||
brainstorm|v.|腦力激盪||
airfare|n.|機票費||
adverb|n.|副詞|This is an adverb.|這是個副詞。
stapler|n.|釘書機|Will you please lend me a stapler?|請你借給我一支訂書機好嗎？
overcharge|v.|多收費||
earphone|n.|耳機|When I study, I listen to music with earphones.|我溫習的時候會戴著耳機聽音樂。
undershirt|n.|汗衫||
mispronounce|v.|發音錯誤||
`.trim().split('\n').map(l => { const [w, p, z, e, ez] = l.split('|'); return { w, p, z, e, ez }; });
