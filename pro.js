// 專業英文。terms：英文|詞性|中文|例句|例句中文　phrases：英文|中文|使用時機　doc：真實文件　ask：題目|正解|誤答|誤答|解說
const PRO = [];
const prow = s => s.trim().split('\n').map(l => l.trim().split('|'));
const P = (id, t, en, desc, terms, phrases, talk, docT, doc, ask, role) => PRO.push({
  id, t, en, desc,
  terms: prow(terms).map(([w, p, z, e, ez]) => ({ w, p, z, e, ez })),
  phrases: prow(phrases).map(([e, z, n]) => ({ e, z, n })),
  talk: prow(talk).map(([who, e, z]) => ({ who, e, z })),
  docT, doc: doc.trim(), ask: prow(ask), role
});

P('biz', '商務溝通', 'Business', '會議、簡報、電子郵件、談判', `
agenda|n.|議程|Let's go through the agenda.|我們來看一下議程。
proposal|n.|提案|We'll send the proposal by Friday.|我們週五前會寄出提案。
quotation|n.|報價單|Could you send us a quotation?|可以寄報價單給我們嗎？
negotiate|v.|談判|We negotiated a better price.|我們談到了更好的價格。
follow up|phr.|後續追蹤|I'll follow up by email.|我會用電子郵件跟進。
stakeholder|n.|利害關係人|All stakeholders were informed.|所有利害關係人都已獲知。
revenue|n.|營收|Revenue grew by eight percent.|營收成長百分之八。
target|n.|目標|We exceeded our sales target.|我們超越了銷售目標。
minutes|n.|會議紀錄|Who is taking the minutes?|誰負責做會議紀錄？
outsource|v.|外包|We outsource our customer service.|我們將客服外包。
contract|n.|合約|The contract runs for two years.|合約為期兩年。
minimum order quantity|n.|最低訂購量（MOQ）|What is your minimum order quantity?|你們的最低訂購量是多少？`, `
Shall we get started?|我們開始吧？|會議開場
Could you elaborate on that?|可以再說明詳細一點嗎？|請對方補充
Let me get back to you on that.|這點我確認後再回覆您。|無法當場回答
I'm afraid that's beyond our budget.|恐怕超出我們的預算。|談判時婉拒
Please find the file attached.|附件請查收。|寄送附件`, `
Buyer|Your quality is excellent, but the price is higher than we expected.|你們品質很好，但價格比我們預期高。
Seller|I understand. What price did you have in mind?|了解，您心中的價格是多少？
Buyer|We were hoping for ten percent less.|我們希望能少百分之十。
Seller|If you order 5,000 units, we could offer six percent.|如果訂購五千件，我們可以給百分之六。
Buyer|Could you include free shipping?|可以包含免運嗎？
Seller|For that volume, yes. I'll send a revised quotation today.|這個數量可以，我今天寄修改後的報價單。`, '詢價回覆信', `
Subject: Quotation for 2,000 lunch boxes

Dear Ms. Harris,

Thank you for your inquiry of March 4. We are pleased to quote USD 1.85 per unit for 2,000 units, including standard packaging. Shipping is not included.

Delivery takes 30 days after we receive a 30% deposit. The balance is due before shipment. This quotation is valid until April 15.

Please let me know if you would like a sample. We look forward to working with you.

Best regards,
Kevin Lin, Export Sales`, `
When must the remaining 70% be paid?|Before shipment|After delivery|By April 15|The balance is due before shipment，balance 是「餘款」。
What is NOT included in the price?|Shipping|Packaging|Both of them|Shipping is not included。`, 'You are a buyer from an overseas retail chain negotiating price, order quantity and delivery with the learner, who is the supplier.');

P('mfg', '工業製造', 'Manufacturing', '產線、品管、設備維修、工安', `
assembly line|n.|組裝線|The assembly line stopped at ten.|組裝線十點停機。
defect|n.|瑕疵；不良|We found a defect in this batch.|我們在這批發現瑕疵。
yield rate|n.|良率|The yield rate improved to 97 percent.|良率提升到百分之九十七。
tolerance|n.|公差|The tolerance is 0.05 millimeters.|公差是 0.05 毫米。
maintenance|n.|保養；維護|The press is down for maintenance.|沖床正在停機保養。
calibrate|v.|校正|Calibrate the scale every morning.|每天早上校正磅秤。
raw material|n.|原物料|Raw material prices are rising.|原物料價格上漲中。
night shift|n.|夜班|The night shift starts at ten.|夜班十點開始。
downtime|n.|停機時間|We cut downtime by half.|我們把停機時間減半。
safety goggles|n.|護目鏡|Wear safety goggles at all times.|請全程配戴護目鏡。
lead time|n.|前置時間；交期|The lead time is six weeks.|交期是六週。
root cause|n.|根本原因|We need to find the root cause.|我們要找出根本原因。`, `
The machine is out of order.|機器故障了。|通報設備狀況
Hit the emergency stop!|按下緊急停止鈕！|緊急狀況
This part is out of spec.|這個零件不符規格。|品管判定
What corrective action was taken?|採取了什麼矯正措施？|稽核問答
Lock out and tag out before servicing.|維修前先上鎖掛牌。|工安程序`, `
Supervisor|Line 2 has stopped. What's going on?|二號線停了，怎麼回事？
Technician|The motor overheated, so the sensor shut it down.|馬達過熱，感測器讓它停機了。
Supervisor|How long will the repair take?|維修要多久？
Technician|About forty minutes. The cooling fan needs replacing.|約四十分鐘，要換散熱風扇。
Supervisor|Do we have a spare one?|有備品嗎？
Technician|Yes, one left. I've already locked out the power.|還有一個，我已經斷電上鎖了。`, '設備安全告示', `
WARNING: HYDRAULIC PRESS

1. Only trained operators may use this machine.
2. Wear safety goggles, gloves and steel-toed shoes.
3. Keep both hands outside the guard while the press is moving.
4. Do not remove or bypass the safety guard.
5. In an emergency, push the red button. Do not restart the press until a supervisor has inspected it.
6. Disconnect and lock out the power before cleaning.`, `
Who can allow the press to restart after an emergency?|A supervisor, after inspecting it|Any operator|The cleaner|until a supervisor has inspected it。
What does "bypass the safety guard" mean?|繞過防護裝置|清潔防護裝置|安裝防護裝置|bypass 是繞過、使其失效。`, 'You are a foreign plant auditor asking the learner, a production supervisor, about defects, maintenance and safety procedures.');

P('ict', '資訊與通訊', 'ICT', '軟體開發、網路、資安、技術支援', `
deploy|v.|部署|We deploy new code every Tuesday.|我們每週二部署新程式。
bug|n.|程式錯誤|This bug only appears on mobile.|這個錯誤只在手機上出現。
server|n.|伺服器|The server is not responding.|伺服器沒有回應。
bandwidth|n.|頻寬|Video calls need more bandwidth.|視訊通話需要更多頻寬。
latency|n.|延遲|High latency makes games unplayable.|高延遲讓遊戲無法玩。
encryption|n.|加密|All data is protected by encryption.|所有資料都經加密保護。
firewall|n.|防火牆|The firewall blocked the connection.|防火牆擋下了連線。
backup|n.|備份|Always keep a recent backup.|務必保留最近的備份。
repository|n.|程式碼儲存庫|Push your changes to the repository.|把你的修改推送到儲存庫。
firmware|n.|韌體|Update the firmware before testing.|測試前先更新韌體。
scalable|adj.|可擴充的|We need a scalable solution.|我們需要可擴充的方案。
outage|n.|服務中斷|The outage lasted two hours.|服務中斷持續兩小時。`, `
Have you tried restarting it?|你試過重新啟動嗎？|技術支援第一問
Can you reproduce the issue?|你能重現這個問題嗎？|除錯
It works on my end.|我這邊是正常的。|確認環境差異
Let's roll back to the previous version.|我們退回前一版吧。|上線出問題
Could you share your screen?|可以分享你的畫面嗎？|遠端會議`, `
User|I can't log in. It says my session has expired.|我無法登入，顯示工作階段已過期。
Support|Are you using the app or a browser?|您用 App 還是瀏覽器？
User|A browser, on my laptop.|瀏覽器，用筆電。
Support|Please clear your cache and try again.|請清除快取後再試一次。
User|It works now. What caused it?|可以了，是什麼造成的？
Support|We deployed an update last night, so old sessions were closed.|我們昨晚部署更新，舊的工作階段都關閉了。`, '服務中斷公告', `
INCIDENT REPORT: LOGIN SERVICE

Status: Resolved
Duration: 09:12 to 10:47 (UTC+8)

Summary: Users were unable to log in after a database update. About 15% of login attempts failed.

Cause: The update changed an index, which slowed down queries and caused timeouts.

Fix: We rolled back the update at 10:30. Service was fully restored at 10:47.

Next steps: Future database changes will be tested with production-size data before release.`, `
How was the problem fixed?|The update was reversed.|New servers were added.|Users changed passwords.|roll back 就是退回舊版本。
What will the team do differently?|Test with larger, realistic data|Stop updating the database|Block 15% of logins|tested with production-size data。`, 'You are a technical interviewer at an international software company. Ask the learner about past projects, debugging and teamwork.');

P('med', '醫療護理', 'Healthcare', '看診、病史、衛教、院內溝通', `
symptom|n.|症狀|When did the symptoms start?|症狀何時開始的？
allergy|n.|過敏|Do you have any allergies?|您有任何過敏嗎？
prescription|n.|處方|Here is your prescription.|這是您的處方箋。
blood pressure|n.|血壓|Let me check your blood pressure.|我幫您量血壓。
diagnosis|n.|診斷|The diagnosis was confirmed today.|今天確定了診斷。
side effect|n.|副作用|Dizziness is a common side effect.|頭暈是常見的副作用。
surgery|n.|手術|He is recovering from surgery.|他正在術後恢復。
chronic|adj.|慢性的|Asthma is a chronic condition.|氣喘是慢性病。
swollen|adj.|腫脹的|Your ankle looks swollen.|您的腳踝看起來腫了。
ward|n.|病房|She was moved to Ward 5.|她被轉到五號病房。
fasting|n.|空腹|This test requires fasting.|這項檢查需要空腹。
infection|n.|感染|Wash your hands to prevent infection.|洗手以預防感染。`, `
What brings you in today?|今天哪裡不舒服？|看診開場
On a scale of zero to ten, how bad is the pain?|零到十分，有多痛？|疼痛評估
Are you taking any medication?|您目前有服用任何藥物嗎？|詢問病史
This may sting a little.|可能會有點刺痛。|打針、抽血前
Please take a deep breath.|請深呼吸。|理學檢查`, `
Nurse|Good morning. What brings you in today?|早安，今天哪裡不舒服？
Patient|I've had a sharp pain in my stomach since last night.|我從昨晚開始胃部刺痛。
Nurse|On a scale of zero to ten, how bad is it?|零到十分，有多痛？
Patient|About a six. It gets worse after I eat.|大概六分，吃東西後更嚴重。
Nurse|Are you allergic to any medicine?|您對任何藥物過敏嗎？
Patient|Yes, penicillin.|有，盤尼西林。
Nurse|Thank you. I'll note that down for the doctor.|謝謝，我會記下來給醫師。`, '檢查前須知（教學範例）', `
PREPARING FOR YOUR BLOOD TEST

Your test is scheduled for 8:30 a.m. on Thursday.

Do not eat for 8 hours before the test. You may drink plain water. Avoid coffee, tea and juice.

Ask your doctor whether you should take your regular medication that morning. Do not stop any medicine on your own.

Tell the staff if you have ever fainted during a blood test. Results are usually available within three working days.`, `
What may the patient have before the test?|Plain water|Black coffee|Juice|You may drink plain water。
What should a patient do about regular medication?|Ask the doctor|Stop taking it|Take double|Ask your doctor，不可自行停藥。`, 'You are a foreign patient visiting a clinic. The learner is the nurse taking your history. Keep it a language exercise, not medical advice.');

P('food', '餐飲與食品', 'Food service', '廚房、外場、食品安全、客訴', `
marinate|v.|醃製|Marinate the chicken overnight.|雞肉醃製一晚。
deep-fry|v.|油炸|We deep-fry it for five minutes.|我們油炸五分鐘。
crispy|adj.|酥脆的|The skin is thin and crispy.|外皮又薄又脆。
tender|adj.|軟嫩的|The meat is very tender.|肉質很軟嫩。
hygiene|n.|衛生|Kitchen hygiene is checked daily.|廚房衛生每日檢查。
allergen|n.|過敏原|Allergens are marked on the menu.|過敏原標示於菜單上。
expiration date|n.|有效期限|Check the expiration date first.|先檢查有效期限。
shelf life|n.|保存期限|Its shelf life is six months.|保存期限是六個月。
frozen|adj.|冷凍的|Keep it frozen until use.|使用前請保持冷凍。
cross-contamination|n.|交叉污染|Separate boards prevent cross-contamination.|分開砧板可避免交叉污染。
takeout|n.|外帶|Is that for here or takeout?|內用還是外帶？
franchise|n.|加盟|They opened their first franchise abroad.|他們在海外開了第一家加盟店。`, `
For here or to go?|內用還是外帶？|點餐
Do you have any food allergies?|您有食物過敏嗎？|點餐確認
It'll be ready in ten minutes.|十分鐘後就好。|告知等待
I'm so sorry. Let me replace that for you.|非常抱歉，我幫您更換。|處理客訴
What do you recommend?|你推薦什麼？|顧客常問`, `
Customer|Hi, what do you recommend?|嗨，你推薦什麼？
Staff|Our crispy chicken is the most popular. It's marinated overnight.|酥脆雞肉最受歡迎，醃製了一整晚。
Customer|Is it spicy?|會辣嗎？
Staff|You can choose mild, medium or hot.|可以選小辣、中辣或大辣。
Customer|Medium, please. Does it contain nuts?|中辣，謝謝。有含堅果嗎？
Staff|No nuts, but it does contain wheat and egg.|沒有堅果，但含有小麥和蛋。`, '食品標示', `
FROZEN CHICKEN BITES 500 g

Ingredients: chicken (70%), wheat flour, water, egg, salt, garlic, white pepper.
CONTAINS: WHEAT, EGG. Made in a facility that also processes peanuts.

Storage: Keep frozen at -18°C or below. Do not refreeze once thawed.
Cooking: Cook from frozen until the center reaches at least 74°C.
Best before: see back of package.`, `
Can a person with a serious peanut allergy assume this is safe?|No, peanuts are processed in the same facility.|Yes, peanuts are not an ingredient.|Yes, it is frozen.|Made in a facility that also processes peanuts，有交叉接觸風險。
What must you not do after thawing?|Freeze it again|Cook it|Open the package|Do not refreeze once thawed。`, 'You are a foreign customer at the learner\'s fried chicken shop. Ask about dishes, spice level and allergens, then politely complain about a small mistake in the order.');

P('elec', '電機與電力', 'Electrical', '配電、量測、故障排除、用電安全', `
circuit breaker|n.|斷路器|The circuit breaker tripped again.|斷路器又跳脫了。
voltage|n.|電壓|Measure the voltage first.|先量電壓。
current|n.|電流|The current is too high.|電流過高。
resistance|n.|電阻|Check the resistance of the coil.|檢查線圈的電阻。
grounding|n.|接地|Proper grounding prevents shocks.|正確接地可防止觸電。
short circuit|n.|短路|A short circuit caused the fire.|短路引發火災。
wiring|n.|配線|The wiring is thirty years old.|配線已有三十年。
overload|n.|過載|An overload tripped the breaker.|過載使斷路器跳脫。
insulation|n.|絕緣|The insulation is damaged.|絕緣受損了。
transformer|n.|變壓器|The transformer is humming loudly.|變壓器發出很大的嗡嗡聲。
three-phase|adj.|三相的|This motor needs three-phase power.|這台馬達需要三相電源。
multimeter|n.|三用電表|Set the multimeter to AC.|將三用電表切到交流。`, `
Is the power off?|電源關了嗎？|作業前確認
Test before you touch.|觸碰前先驗電。|安全守則
The breaker keeps tripping.|斷路器一直跳脫。|客戶報修
It's a loose connection.|是接點鬆脫。|說明故障原因
This needs to be done by a licensed electrician.|這需要由合格電工施作。|拒絕違規施工`, `
Client|The lights go out whenever I use the oven.|我一用烤箱，燈就熄掉。
Electrician|Does the breaker trip?|斷路器有跳脫嗎？
Client|Yes, the one labeled kitchen.|有，標示「廚房」的那個。
Electrician|It sounds like an overload. What else is on that circuit?|聽起來是過載，那個迴路上還有什麼？
Client|The oven, the kettle and the microwave.|烤箱、熱水壺和微波爐。
Electrician|That's too much for one circuit. I recommend a separate line for the oven.|一個迴路承受不了，我建議烤箱拉專用迴路。`, '作業許可摘要', `
ELECTRICAL WORK PERMIT

Location: Distribution board B, second floor
Work: Replace one 20 A breaker

Before work begins:
- Switch off and lock out the main supply.
- Attach a warning tag with your name and phone number.
- Verify that all conductors are dead with an approved tester.

Only the person whose name is on the tag may remove it. Work must stop if the scope changes, and a new permit must be issued.`, `
Who may remove the tag?|The person named on it|Any electrician|The building owner|Only the person whose name is on the tag。
In this document, what does "dead" mean?|沒有帶電的|壞掉的|過期的|電工用語 dead 表示不帶電，live 表示帶電。`, 'You are a foreign building manager describing an electrical fault. The learner is the electrician asking questions and explaining the solution in plain words.');

P('fin', '財務與會計', 'Finance', '報表、預算、稅務、付款', `
invoice|n.|發票；請款單|The invoice is due in thirty days.|請款單三十天內到期。
expense|n.|費用|Please submit your expenses.|請提交您的費用。
profit|n.|利潤|Profit fell in the second quarter.|第二季利潤下滑。
asset|n.|資產|The building is our largest asset.|那棟大樓是我們最大的資產。
liability|n.|負債；責任|Loans are listed as liabilities.|貸款列為負債。
cash flow|n.|現金流|Cash flow is tight this month.|這個月現金流吃緊。
depreciation|n.|折舊|Depreciation is a non-cash expense.|折舊是非現金費用。
audit|n.|稽核；查帳|The annual audit begins in January.|年度查帳一月開始。
reimburse|v.|報銷；償還|We will reimburse your travel costs.|我們會報銷您的差旅費。
gross margin|n.|毛利率|Our gross margin is forty percent.|我們的毛利率是百分之四十。
forecast|n.|預測|The forecast looks positive.|預測看起來樂觀。
overdue|adj.|逾期的|This payment is overdue.|這筆款項已逾期。`, `
Your payment is overdue.|您的款項已逾期。|催款
Could you break down the costs?|可以列出費用明細嗎？|審核費用
We're over budget by five percent.|我們超支百分之五。|預算會議
Sales were flat year on year.|銷售與去年同期持平。|說明數據
Please process this by the end of the month.|請在月底前處理。|請款`, `
CFO|Why did profit drop when revenue went up?|為什麼營收上升利潤卻下降？
Analyst|Raw material costs rose by twelve percent.|原物料成本上漲百分之十二。
CFO|Can we pass that on to customers?|可以轉嫁給客戶嗎？
Analyst|Partly. A three percent price increase would cover about half.|部分可以，漲價百分之三大約能彌補一半。
CFO|And the other half?|另一半呢？
Analyst|We could renegotiate with suppliers next quarter.|我們下一季可以和供應商重新議價。`, '催款信', `
Subject: Invoice 2047, payment reminder

Dear Accounts Team,

Our records show that invoice 2047 for USD 3,400, due on May 31, remains unpaid.

If you have already sent the payment, please disregard this message. If not, we would appreciate payment by June 14 to avoid a late fee of 2%.

Please contact me if there is any problem with the invoice.

Kind regards,
Accounts Receivable`, `
What should the reader do if payment was already sent?|Ignore the message|Pay again|Pay a 2% fee|disregard 就是「不予理會」。
What is "Accounts Receivable"?|應收帳款|應付帳款|稽核部門|receivable 是應收，payable 是應付。`, 'You are the finance director of a foreign company. Ask the learner to explain this quarter\'s revenue, costs and budget in simple business English.');

P('trade', '貿易與物流', 'Trade and logistics', '進出口、報關、運送、索賠', `
shipment|n.|貨運；一批貨|The shipment left Kaohsiung today.|這批貨今天離開高雄。
customs|n.|海關|The goods are held at customs.|貨物被扣在海關。
freight|n.|貨運；運費|Air freight is faster but expensive.|空運較快但昂貴。
container|n.|貨櫃|We booked a 40-foot container.|我們訂了一個四十呎貨櫃。
bill of lading|n.|提單|Please send the bill of lading.|請寄提單。
tariff|n.|關稅|A new tariff affects steel.|新關稅影響鋼鐵。
warehouse|n.|倉庫|The warehouse is full.|倉庫滿了。
inventory|n.|庫存|We check inventory every month.|我們每月盤點庫存。
insurance|n.|保險|Is insurance included?|有包含保險嗎？
destination|n.|目的地|What is the final destination?|最終目的地是哪裡？
clearance|n.|通關|Clearance usually takes two days.|通關通常需要兩天。
insurance claim|n.|保險理賠申請|We filed an insurance claim for the damage.|我們就損壞申請了保險理賠。`, `
When is the estimated arrival?|預計何時抵達？|詢問 ETA
The goods arrived damaged.|貨物到達時已損壞。|提出索賠
We quote FOB Kaohsiung.|我們報 FOB 高雄價。|貿易條件
Could you provide a tracking number?|可以提供追蹤號碼嗎？|查詢貨況
The vessel has been delayed by bad weather.|船因天候不佳延誤。|通知延遲`, `
Client|Our container was due on Monday. Where is it?|我們的貨櫃應該週一到，在哪裡？
Agent|The vessel arrived, but the goods are still at customs.|船到了，但貨還在海關。
Client|Is something missing?|缺了什麼嗎？
Agent|They need a corrected packing list. The weight doesn't match.|他們需要更正後的裝箱單，重量不符。
Client|I'll send it within the hour.|我一小時內寄出。
Agent|Thank you. Clearance should then take one or two days.|謝謝，之後通關大約一到兩天。`, '到貨通知', `
ARRIVAL NOTICE

Vessel: Pacific Star, Voyage 118E
Port of loading: Kaohsiung, Taiwan
Port of discharge: Long Beach, USA
Estimated arrival: August 9

Cargo: 420 cartons of kitchen tools, 6,300 kg

Free storage ends 5 days after discharge. After that, storage charges apply daily. Please present the original bill of lading to collect the cargo.`, `
What does the client need to collect the goods?|The original bill of lading|A new packing list|A storage receipt|present the original bill of lading。
When do storage charges begin?|More than 5 days after unloading|On August 9|Immediately|Free storage ends 5 days after discharge，discharge 是卸貨。`, 'You are a freight forwarder calling the learner, an exporter, about a delayed shipment with a document problem.');

P('hotel', '觀光與旅宿', 'Hospitality', '訂房、入住、導覽、機場服務', `
check in|phr.|辦理入住；報到|You can check in from three.|三點起可以辦理入住。
vacancy|n.|空房|Do you have any vacancies?|還有空房嗎？
complimentary|adj.|免費贈送的|Breakfast is complimentary.|早餐免費。
amenities|n.|設施；備品|The amenities include a gym.|設施包括健身房。
deposit|n.|押金；訂金|We require a deposit.|我們需要押金。
luggage|n.|行李|May I help with your luggage?|需要幫您提行李嗎？
itinerary|n.|行程|Here is your itinerary.|這是您的行程。
boarding pass|n.|登機證|Please show your boarding pass.|請出示登機證。
sightseeing|n.|觀光|The tour includes sightseeing.|行程包含觀光。
wake-up call|n.|晨喚服務|I'd like a wake-up call at six.|我想要六點的晨喚。
surcharge|n.|附加費|There is a weekend surcharge.|週末有附加費。
landmark|n.|地標|Taipei 101 is a famous landmark.|台北 101 是著名地標。`, `
Do you have a reservation?|請問有訂位（訂房）嗎？|接待
May I see your passport, please?|可以看一下您的護照嗎？|入住登記
I'll have someone look at it right away.|我馬上請人去看。|處理房間問題
Is there anything else I can help you with?|還有什麼能為您服務的嗎？|結束服務
Your room is on the eighth floor.|您的房間在八樓。|給房卡時`, `
Guest|Hello, I have a reservation under Parker.|你好，我用 Parker 的名字訂了房。
Clerk|Welcome, Ms. Parker. Two nights in a double room?|歡迎，Parker 小姐。雙人房兩晚嗎？
Guest|That's right. Is breakfast included?|沒錯，有含早餐嗎？
Clerk|Yes, it's complimentary. It's served from six thirty to ten.|有，免費的，六點半到十點供應。
Guest|Could I check out late on Sunday?|週日可以晚點退房嗎？
Clerk|Until one o'clock, yes. Here is your key card.|可以到一點，這是您的房卡。`, '飯店住宿須知', `
GUEST INFORMATION

Check-in: 3:00 p.m.   Check-out: 11:00 a.m.
Late check-out until 1:00 p.m. is available on request for NT$500, free for members.

Breakfast is served in the garden restaurant, 6:30 to 10:00 a.m.
Quiet hours are from 10:00 p.m. to 7:00 a.m.
This is a non-smoking hotel. A cleaning fee of NT$3,000 will be charged for smoking in rooms.
The pool is closed on Mondays for cleaning.`, `
How much does a member pay to check out at 12:30?|Nothing|NT$500|NT$3,000|free for members，會員免費。
When can guests NOT use the pool?|On Mondays|After 10 a.m.|On weekends|closed on Mondays for cleaning。`, 'You are a hotel guest checking in with several requests and one problem with the room. The learner is the front desk clerk.');

P('hr', '求職與人資', 'Careers', '履歷、面試、績效、到職', `
resume|n.|履歷|Please send your resume.|請寄出您的履歷。
candidate|n.|應徵者|She is the strongest candidate.|她是最優秀的應徵者。
qualification|n.|資格；學經歷|What qualifications do you have?|您有什麼資格條件？
strength|n.|優點；強項|My strength is problem solving.|我的強項是解決問題。
achievement|n.|成就|Describe your greatest achievement.|描述您最大的成就。
responsible for|phr.|負責|I was responsible for training.|我負責培訓。
promotion|n.|升遷|He got a promotion last year.|他去年升遷了。
probation|n.|試用期|Probation lasts three months.|試用期三個月。
benefits|n.|福利|The benefits include health insurance.|福利包含健康保險。
overtime|n.|加班|Overtime is paid.|加班有給薪。
resign|v.|辭職|She resigned in April.|她四月辭職了。
feedback|n.|回饋|I welcome honest feedback.|我歡迎坦誠的回饋。`, `
Tell me about yourself.|請自我介紹。|面試必考第一題
I'm particularly interested in this role because…|我對這個職位特別感興趣，因為…|說明動機
In my previous role, I…|在上一份工作中，我…|舉實例
Could you tell me more about the team?|可以多介紹一下團隊嗎？|反問面試官
When can I expect to hear from you?|我什麼時候會收到通知？|面試收尾`, `
Interviewer|Tell me about a difficult problem you solved.|說說你解決過的難題。
Candidate|In my previous role, we were losing customers after the first order.|在上一份工作，顧客下第一次單後就流失。
Interviewer|What did you do?|你怎麼做？
Candidate|I called thirty of them and found that delivery was too slow.|我打給其中三十位，發現配送太慢。
Interviewer|And the result?|結果呢？
Candidate|We changed carriers, and repeat orders rose by twenty percent.|我們換了物流商，回購增加百分之二十。`, '徵才廣告', `
CUSTOMER SUPPORT SPECIALIST

We are looking for a friendly problem solver to join our Taipei team.

You will:
- answer customer questions by phone and email
- report product issues to engineers

You must have:
- at least one year of customer service experience
- good written English

A second foreign language is a plus. Shifts include one weekend day per week. To apply, send your resume and a short cover letter by September 30.`, `
Is a second foreign language required?|No, but it helps|Yes|Only for managers|a plus 表示「加分，非必要」。
What should applicants send?|A resume and a cover letter|Only a resume|A list of issues|send your resume and a short cover letter。`, 'You are a friendly but thorough hiring manager interviewing the learner in English. Ask one question at a time and follow up on details.');
if (typeof module !== 'undefined') module.exports = { PRO };
