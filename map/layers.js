/* বিষয়ভিত্তিক স্তর (অবস্থান ও রেখা আনুমানিক) */
(function(){
const P=s=>s.split('|').map(r=>{const[n,x,y,i]=r.split(',');return{n,p:[+x,+y],i}});
const L={
'🌊 নদী':['#0033cc',P('নীল,31,27,ভূমধ্যসাগরে পড়েছে|আমাজন,-60,-3,আটলান্টিকে পড়েছে|ইয়াংসি,112,30,চীনের দীর্ঘতম|হোয়াংহো,110,37,চীনের দুঃখ|মিসিসিপি,-90,35,মেক্সিকো উপসাগরে|কঙ্গো,21,1,আফ্রিকার ২য় দীর্ঘ|ভলগা,47,49,ইউরোপের দীর্ঘতম|দানিয়ুব,19,47,কৃষ্ণ সাগরে|গঙ্গা,82,26,বাংলাদেশে পদ্মা|ব্রহ্মপুত্র,93,27,তিব্বতে সাংপো|সিন্ধু,69,27,আরব সাগরে|মেকং,105,15,দক্ষিণ চীন সাগরে')],
'⚓ প্রণালী':['#ffd54f',P('জিব্রাল্টার,-5.6,36,ভূমধ্যসাগর–আটলান্টিক; স্পেন–মরক্কো|হরমুজ,56.4,26.6,পারস্য–ওমান উপসাগর|মালাক্কা,101,2.5,আন্দামান–দক্ষিণ চীন সাগর|বাব-এল-মান্দেব,43.4,12.6,লোহিত–এডেন উপসাগর|বসফরাস,29,41.1,কৃষ্ণ–মর্মর সাগর|দার্দানেলিস,26.4,40.2,মর্মর–ইজিয়ান|বেরিং,-169,66,এশিয়া–আমেরিকা|পক,79.6,9.8,ভারত–শ্রীলঙ্কা|ডোভার,1.4,51,ব্রিটেন–ফ্রান্স|ম্যাগেলান,-70.9,-53.5,আটলান্টিক–প্রশান্ত|সুন্দা,105.8,-6,জাভা–সুমাত্রা|তাইওয়ান,119.5,24.5,চীন–তাইওয়ান')],
'➖ সীমান্তরেখা':['#ff8a65',[
['র‍্যাডক্লিফ লাইন','ভারত–পাকিস্তান ও ভারত–বাংলাদেশ (রেখায় শুধু পশ্চিম অংশ)',[[68.5,24],[71,28],[74.6,31],[74.5,32.8]]],
['ডুরান্ড লাইন','পাকিস্তান–আফগানিস্তান',[[61,29.8],[66.5,31],[70,34],[74.5,37]]],
['ম্যাকমোহন লাইন','ভারত–চীন',[[92,27.8],[95,29],[97.3,28.2]]],
['৩৮° অক্ষরেখা','উত্তর–দক্ষিণ কোরিয়া',[[124.5,38],[129,38]]],
['৪৯° অক্ষরেখা','যুক্তরাষ্ট্র–কানাডা',[[-123,49],[-109,49],[-95,49]]],
['১৭° অক্ষরেখা','সাবেক উত্তর–দক্ষিণ ভিয়েতনাম',[[105.5,17],[108,17]]],
['ওডার–নিস লাইন','জার্মানি–পোল্যান্ড',[[15,51],[14.6,52.5],[14.2,53.9]]],
['২৪° অক্ষরেখা','পাকিস্তানের দাবিকৃত কচ্ছ সীমা',[[68,24],[71,24]]]
].map(([n,i,pts])=>({n,i,pts,p:pts[pts.length>>1]}))],
'⛏️ খনিজ':['#ce93d8',P('সৌদি তেল (গাওয়ার),49.3,25.5,বৃহত্তম স্থলভাগের তেলক্ষেত্র|ভেনেজুয়েলা তেল,-64,8.5,সর্বাধিক প্রমাণিত মজুদ|কাতার গ্যাস,52,26.5,নর্থ ফিল্ড|দক্ষিণ আফ্রিকা প্লাটিনাম,27.5,-25.5,শীর্ষ উৎপাদক|কঙ্গো কোবাল্ট,26,-10.7,শীর্ষ উৎপাদক|চিলি তামা,-69,-23,শীর্ষ উৎপাদক|অস্ট্রেলিয়া লোহা,118,-22.5,শীর্ষ উৎপাদক|চীন বিরল মৃত্তিকা,110,41.8,বায়ান ওবো|বতসোয়ানা হীরা,25,-21.5,বড় উৎপাদক|কাজাখস্তান ইউরেনিয়াম,68,45,শীর্ষ উৎপাদক|বড়পুকুরিয়া কয়লা,89,25.5,বাংলাদেশ; দিনাজপুর')],
'⚠️ বিরোধপূর্ণ':['#ef5350',P('কাশ্মীর,75.5,34.3,ভারত–পাকিস্তান|আকসাই চিন,79,35,চীন–ভারত|অরুণাচল,94.5,28,ভারত–চীন|ক্রিমিয়া,34,45,ইউক্রেন–রাশিয়া|গোলান মালভূমি,35.8,33,সিরিয়া–ইসরায়েল|ফিলিস্তিন (পশ্চিম তীর ও গাজা),35.2,31.8,ফিলিস্তিন–ইসরায়েল|পশ্চিম সাহারা,-13,24,মরক্কো–সাহরাউই|স্প্রাটলি,114,10,চীন–ভিয়েতনাম–ফিলিপাইন ও অন্যান্য|সেনকাকু,123.5,25.8,জাপান–চীন|কুরিল,147,45,রাশিয়া–জাপান|ফকল্যান্ড,-59,-51.7,যুক্তরাজ্য–আর্জেন্টিনা|এসেকুইবো,-59.5,6,গায়ানা–ভেনেজুয়েলা|আবেই,28.4,9.6,সুদান–দক্ষিণ সুদান')]};
const R={"নীল": "31.3,31.4 31.2,30 31,28 32.7,26 32.9,24 31.5,21 30.5,19 33.9,18 32.5,15.6 31.7,9.5 31.5,4 33,1", "আমাজন": "-50,-0.5 -55,-2 -60,-3.2 -65,-3 -70,-4 -73.5,-4.5 -74,-9", "ইয়াংসি": "121.8,31.5 118.8,32 114,30.5 111,30.5 106.5,29.5 101,26.5 99,29 94,34", "হোয়াংহো": "119,37.7 113.5,35 110.3,34.7 110.5,40 106.5,39 103.8,36 100,35 96,35", "মিসিসিপি": "-89.2,29.2 -91.3,31.5 -90,35 -89.2,37 -90.2,38.7 -91.5,43 -95,47.2", "কঙ্গো": "12.4,-6 15.3,-4.3 18,-0.5 22,2 25.2,0.5 26,-4 27,-9", "ভলগা": "47.8,46 46,47.5 44.5,48.7 46,51.5 50,53.3 49,55.8 44,56.3 38,58 32.5,57", "দানিয়ুব": "29.6,45.2 28,45.3 25,43.7 22.5,44.5 20.5,44.8 19,47.5 16.4,48.2 12,49 8.5,48", "গঙ্গা": "90.6,23.3 89,24.1 88,24.8 85,25.6 82,25.4 80,27 78,30 79,31", "ব্রহ্মপুত্র": "89.8,23.8 89.7,25.5 90,26.2 93,26.8 95.3,28 94.8,29.3 91,29.3 85,29.3 82,30.3", "সিন্ধু": "67.5,24 68,27 71,30 72,34 75,35.5 79,33.5 81.5,31.3", "মেকং": "106.5,10 105,11.6 105.8,15 104.7,17.5 102,18 100.5,20.3 100,25 97,31"};
L['🌊 নদী'][1].forEach(o=>{o.pts=R[o.n].split(' ').map(a=>a.split(',').map(Number))});
const C=s=>s.split(' ');
const B={'🤝 সার্ক (৮)':['#ff7043',C('AF BD BT IN MV NP PK LK'),''],
'🤝 আসিয়ান (১১)':['#8e24aa',C('BN KH ID LA MY MM PH SG TH VN TL'),''],
'🤝 ন্যাটো (৩২)':['#1e3a8a',C('US CA GB FR DE IT ES PT NL BE LU DK NO IS GR TR PL CZ HU SK SI HR RO BG EE LV LT AL ME MK FI SE'),''],
'🤝 ব্রিকস (১০ + সৌদি)':['#2e7d32',C('BR RU IN CN ZA EG ET IR AE ID'),'SA']};
const Q=s=>s.split('|').map(r=>{const[n,x,y,...i]=r.split(',');return{n,p:[+x,+y],i:i.join(',')}});
Object.assign(L,{
'📘 পৃথিবী ও এশিয়া':['#ffb300',Q('পৃথিবী (বই পৃ. ৫০),60,55,ব্যাসার্ধ ৬৪৩৪ কিমি; পরিধি ২৫০০০ মাইল (৪০০৩৬ কিমি); ব্যাস ১২৭৫৭ কিমি। ৭ মহাদেশ; একসময় একত্রে প্যানজিয়া। নানা জাতির কারণ ভৌগোলিক। ২১ মার্চ ও ২৩ সেপ্টেম্বর দিনরাত সমান। উত্তরে আর্কটিক মহাসাগর। ⚠ গড় ব্যাসার্ধ প্রায় ৬৩৭১ কিমি|এশিয়া,90,48,বৃহত্তম; ৪৪৫৭৯০০০ বর্গকিমি (১৭২১২০০০ বর্গমাইল); ৪৪ রাষ্ট্র। আফ্রিকার ১.৫; ইউরোপের ৪.১৯; উ.আমেরিকার ১.৮২; দ.আমেরিকার ২.৪; ওশেনিয়ার ৫.৭৩; এন্টার্কটিকার ৩.১২ গুণ। ইউরোপসহ ইউরেশিয়া। কর্কটক্রান্তি ও বিষুবরেখা অতিক্রম করেছে। বড় দেশ চীন; ছোট মালদ্বীপ। বৃহত্তম বন তৈগা|বোর্নিও,114,1,এশিয়ার বৃহত্তম দ্বীপ|গ্র্যান্ড ক্যানাল,117,33,চীনে; দীর্ঘতম খাল। ইয়াংসিকিয়াং দীর্ঘতম নদী; হোয়াংহো চীনের দুঃখ|ডোকলাম,89,27.3,ভারত–ভুটান–চীন বিরোধ|লাদাখ,78,34,ভারত–চীন বিরোধ; ১৯৬২ সালে সংঘর্ষ|কালাপানি,81,30.2,নেপাল–ভারত বিরোধ|গোবি,104,43,মরুভূমি; মঙ্গোলিয়া|ডেড সি,35.5,31.5,ইসরায়েল ও জর্ডান|ইস্তাম্বুল,29,41,দুই মহাদেশে। তুরস্ক ইউরেশিয়ান রাষ্ট্র|ওরেনবুর্গ,55,51.8,দুই মহাদেশে। রাশিয়ার ৭৫% ভূমি এশিয়ায়|সিনাই,34,29.5,মিসরের অংশ হলেও এশিয়ায়; আকাবা ও সুয়েজের মাঝে মরুভূমি; ১৯৬৭ সালে ইসরায়েলের দখল')],
'📘 সীমান্ত অঞ্চল':['#ff5252',Q('পানমুনজাম,126.7,37.9,উত্তর–দক্ষিণ কোরিয়া; দুই পক্ষই দাবি করে|সিয়াচেন,77,35.4,ভারত–পাকিস্তান; কাশ্মীর; সর্বোচ্চ রণাঙ্গন; ৭৭ কিমি; ২৪৩০০ ফুট|ইম্ফল,93.9,24.8,ভারত–মিয়ানমার; মণিপুরের রাজধানী|মংডু,92.4,20.8,বাংলাদেশ–মিয়ানমার। ⚠ বইয়ে বান্দরবান; মংডু টেকনাফের উল্টো দিকে|ভারত–বাংলাদেশ সীমানা,89,25.8,বিশ্বে ৫ম; ৪১৫৬ কিমি (নবম-দশম শ্রেণি: ৩৭১৫)|গোল্ডেন ট্রায়াঙ্গেল,100.1,20.4,মিয়ানমার–থাইল্যান্ড–লাওস; পপি|গোল্ডেন ক্রিসেন্ট,62,31,পাকিস্তান–আফগানিস্তান–ইরান; আফিম|গোল্ডেন ওয়েজ,88.3,26.5,বাংলাদেশ–ভারত–নেপাল; চোরাচালান|গোল্ডেন ভিলেজ,89.1,23.9,কুষ্টিয়ার ২৬ গ্রাম; গাঁজা')],
'📘 ইউরোপ':['#64b5f6',Q('ইউরোপ,25,54,ইউরেশিয়ার পশ্চিমাংশ। উরাল পর্বত ও নদী ও কাস্পিয়ান সাগরে এশিয়া থেকে; ভূমধ্যসাগর ও জিব্রাল্টারে আফ্রিকা থেকে আলাদা|রাশিয়া,60,62,বিশ্বের বৃহত্তম দেশ; চীনের মতো ১৪ প্রতিবেশী|ভ্যাটিকান,12.45,41.9,ক্ষুদ্রতম (আয়তন ও জনসংখ্যা)|মোনাকো,7.4,43.7,সর্বোচ্চ ঘনবসতি|ইতালি,13,43,ছিদ্রায়িত: ভেতরে সান মারিনো ও ভ্যাটিকান; লম্বা জুতার মতো|ফিনল্যান্ড,26,63,হাজার হ্রদের দেশ|দক্ষিণ ওশেটিয়া,44,42.3,১৯৯১ সালে জর্জিয়া থেকে স্বাধীনতা; সীমিত স্বীকৃতি|ভারখয়ানস্ক,133.4,67.5,বইমতে শীতলতম স্থান। ⚠ পৃথিবীর শীতলতম এন্টার্কটিকায়|মধ্য ইউরোপের সমভূমি,19,52,বইমতে বৃহত্তম সমভূমি। কৃষি: ইউক্রেন; বলকান; পো অববাহিকা|গোথার্ড বেস টানেল,8.7,46.6,সুইজারল্যান্ড; দীর্ঘতম; ৫৭.৫ কিমি|চ্যানেল টানেল,1.5,51,ফ্রান্স–ইংল্যান্ড; সমুদ্রতলে দীর্ঘতম; ৫০.৫ কিমি')],
'📘 আফ্রিকা':['#81c784',Q('আফ্রিকা,17,12,২য় বৃহত্তম; মাঝ দিয়ে বিষুবরেখা। উত্তরে জ্যামিতিক সীমারেখা; সাব-সাহারা অঞ্চল সাভানা|সাহারা,8,23,উত্তর আফ্রিকার মরুভূমি|উত্তমাশা অন্তরীপ,18.5,-34.4,দক্ষিণ আফ্রিকা|ইস্ট লন্ডন,27.9,-33,দক্ষিণ আফ্রিকায়|দক্ষিণ আফ্রিকা,24,-30,শিল্পোন্নত; ছিদ্রায়িত|লেসোথো,28.3,-29.6,দক্ষিণ আফ্রিকা দিয়ে সম্পূর্ণ বেষ্টিত|সুয়েজ খাল,32.4,30.5,মিসর; এশিয়া–আফ্রিকা পৃথক করে|আলজেরিয়া,2,28,বৃহত্তম দেশ|সিসেলিস,55.5,-4.6,ক্ষুদ্রতম দেশ|কিলিমানজারো,37.35,-3.07,সর্বোচ্চ শৃঙ্গ')],
'📘 আমেরিকা':['#f06292',Q('উত্তর আমেরিকা,-100,55,৩য় বৃহত্তম; আটলান্টিকের পশ্চিমে; পানামা খাল দ.আমেরিকা থেকে পৃথক করে। বড় কানাডা; ছোট সেন্ট কিটস অ্যান্ড নেভিস|যুক্তরাষ্ট্র,-98,39,৯৫২৫০৬৭ বর্গকিমি; নিকটবর্তী ইউরোপীয় দেশ রাশিয়া|গুয়ানতানামো বে,-75.2,19.9,যুক্তরাষ্ট্র–কিউবা বিরোধ|পানামা খাল,-79.7,9.1,যুক্তরাষ্ট্র খনন ১৯১৪; হস্তান্তর ১৯৯৯|রুটির ঝুড়ি,-97,48,মধ্য কানাডা–মিসিসিপি সমভূমি; গম; প্রেইরি|নায়াগ্রা,-79,43.1,কানাডা–যুক্তরাষ্ট্র|নিকারাগুয়া,-85,13,মধ্য আমেরিকার দেশ|ওয়েস্ট ইন্ডিজ,-66,17,দ্বীপপুঞ্জ|ব্রাজিল,-52,-10,দ.আমেরিকার বৃহত্তম; আমাজন: বৃহত্তম রেইনফরেস্ট ও নদী|সুরিনাম,-56,4,ক্ষুদ্রতম; বইমতে একমাত্র ওআইসি সদস্য। ⚠ গায়ানাও সদস্য। আদিবাসী: রেড ইন্ডিয়ান|কলম্বিয়া,-74,4,জাতীয় প্রতীক অর্কিড|চিলি,-71,-33,বৃহত্তম সরু দেশ; বইমতে ইনকা সভ্যতার উদ্ভব। ⚠ ইনকার কেন্দ্র পেরু|অ্যাঞ্জেল জলপ্রপাত,-62.5,5.97,ভেনেজুয়েলা; উচ্চতম। ভেনেজুয়েলা অর্থ ক্ষুদ্র ভেনিস|টিটিকাকা,-69.4,-15.8,উচ্চতম হ্রদ; বলিভিয়া (পেরু সীমান্তে)|ইকুয়েডর,-78.5,-1.5,বিষুবরেখার দেশ; চির বসন্ত')],
'📘 ওশেনিয়া ও এন্টার্কটিকা':['#4dd0e1',Q('ওশেনিয়া,134,-25,ক্ষুদ্রতম মহাদেশ; দক্ষিণ মহাসাগরের দ্বীপসমূহ|পলিনেশিয়া,-150,-17,দক্ষিণ প্রশান্তের দ্বীপপুঞ্জ|গ্রেট বেরিয়ার রিফ,147,-18,বৃহত্তম প্রবাল প্রাচীর|ল্যাম্বার্ট,68,-72,বইমতে বৃহত্তম হিমশৈল। ⚠ এটি হিমবাহ; এন্টার্কটিকায়|এন্টার্কটিকা,20,-80,জনমানবহীন; সারাবছর তুষারাবৃত; খনিজ কয়লা')],
'📘 মালভূমি ও মরুভূমি':['#d7a86e',Q('পামির,73,38.5,পৃথিবীর ছাদ; চীন–পাকিস্তান–আফগানিস্তান–তাজিকিস্তান। মালভূমি: পাহাড়ি এলাকার উঁচু সমতল|প্রেইরি,-105,50,সমভূমি: অল্প উঁচু মৃদু ঢালের বিস্তৃত ভূমি|গোলান,35.8,33,সিরিয়া–ইসরায়েল (মূলত মালভূমি)|গ্রেট ভিক্টোরিয়া,129,-29,অস্ট্রেলিয়া। মরুভূমি: বছরে ২৫ সেমির কম বৃষ্টি; শীতল ও উষ্ণ|আনাতোলিয়া,33,39,মধ্যপ্রাচ্য|কালাহারি,22,-23,আফ্রিকা|তাকলামাকান,83,39,চীন|পাটাগোনিয়া,-68,-45,আর্জেন্টিনা–চিলি|আতাকামা,-69.5,-24,চিলি|গ্রেট বেসিন,-117,40,উত্তর আমেরিকা|সোনোরান,-113,31,যুক্তরাষ্ট্র–মেক্সিকো')],
'📘 বিখ্যাত সীমারেখা':['#ffee58',[
['ওয়ালেস','এশিয়া–অস্ট্রেলিয়া',[[115.6,-9],[118,0],[122,6]]],['ম্যাজিনো','ফ্রান্স–জার্মানি',[[6,49.4],[8,49],[7.6,47.6]]],['ফচ','পোল্যান্ড–লিথুয়ানিয়া',[[22.8,54.4],[25,54.2]]],['কার্জন','পোল্যান্ড–সোভিয়েত ইউনিয়ন',[[23.6,54],[23.6,52],[24,50],[22.8,49]]],['ম্যানারহেইম','সোভিয়েত ইউনিয়ন–ফিনল্যান্ড',[[28,60.4],[30.5,60.8]]],['LOC','ভারত–পাকিস্তান; কাশ্মীর',[[74,33],[74.2,34.6],[77,35]]],['LAC','চীন–ভারত',[[78,35.5],[79,33],[78.7,32.5]]],['ম্যাকমোহন','ভারত–তিব্বত (চীন)',[[92,27.8],[95,29],[97.3,28.2]]],['ডুরান্ড','পাকিস্তান–আফগানিস্তান; ১৮৯৩',[[61,29.8],[66.5,31],[70,34],[74.5,37]]],['র‍্যাডক্লিফ','সাইরিল র‍্যাডক্লিফ; ১৭ আগস্ট ১৯৪৭; ভারত–পাকিস্তান ও ভারত–বাংলাদেশ। ⚠ বইয়ের ভারত–মিয়ানমার ঠিক নয়',[[68.5,24],[71,28],[74.6,31],[74.5,32.8]]],['সনোরা','যুক্তরাষ্ট্র–মেক্সিকো',[[-117,32.5],[-111,31.3],[-106,31.8],[-97,26]]],['ওডার–নিস','জার্মানি–পোল্যান্ড; ২য় বিশ্বযুদ্ধের পর',[[15,51],[14.6,52.5],[14.2,53.9]]],['হট লাইন','ক্রেমলিন–হোয়াইট হাউস টেলিফোন সংযোগ (ভৌগোলিক রেখা নয়)',[[37.6,55.7],[37.7,55.8]]],['গ্রিন লাইন','১৯৪৮ আরব–ইসরায়েল যুদ্ধ',[[35,32.5],[35.2,31.8],[34.9,31.4]]],['ব্লু লাইন','লেবানন–ইসরায়েল',[[35.1,33.1],[35.6,33.3]]],['কোরীয় MDL','১৯৫৩; উত্তর–দক্ষিণ কোরিয়া',[[126.6,37.8],[128.4,38.6]]],['লাইন অব ডিমার্কেশন','বইমতে পর্তুগাল–স্পেন',[[-7,42],[-7,38],[-7.4,37.2]]],['ম্যাকনামারা','উত্তর–দক্ষিণ ভিয়েতনাম',[[106.6,16.9],[107.1,16.9]]],['পার্পল','১৯৬৭; ইসরায়েল–সিরিয়া',[[35.8,33.3],[35.9,32.7]]],['সিগফ্রিড','জার্মানি–ফ্রান্স',[[7,49.2],[8.2,48.9],[7.6,47.6]]],['নর্দান লিমিট','পীত সাগরে দুই কোরিয়া',[[124,37.9],[126,37.7]]],['৩৮° অক্ষরেখা','উত্তর–দক্ষিণ কোরিয়া',[[124.5,38],[129,38]]],['৪৯° অক্ষরেখা','কানাডা–যুক্তরাষ্ট্র',[[-123,49],[-109,49],[-95,49]]],['১৭° অক্ষরেখা','সাবেক উত্তর–দক্ষিণ ভিয়েতনাম',[[105.5,17],[108,17]]],['২২° অক্ষরেখা','মিসর–সুদান',[[25,22],[36.9,22]]],['২৫° অক্ষরেখা','মৌরিতানিয়া–মালি। ⚠ উত্তর অক্ষরেখা; বইয়ে "দক্ষিণ" ভুল',[[-6.5,25],[-4.8,25]]]
].map(([n,i,pts])=>({n,i,pts,p:pts[pts.length>>1]}))]});
Object.assign(B,{'📘 স্ক্যান্ডিনেভিয়ান (৫)':['#1565c0',C('NO SE DK FI IS'),'','উপদ্বীপ: নরওয়ে ও সুইডেন। ⚠ কঠোর অর্থে স্ক্যান্ডিনেভিয়া ৩ দেশ; ৫টি হলো নর্ডিক।'],
'📘 বাল্টিক (৩)':['#00897b',C('EE LV LT'),'','সাগরতীরের জার্মানি; পোল্যান্ড; সুইডেন; ডেনমার্ক; ফিনল্যান্ড; রাশিয়াকেও বাল্টিক অঞ্চলের বলা হয়।'],
'📘 বলকান (১১)':['#6d4c41',C('RO GR SI AL BG RS ME BA HR MK XK'),'','তুর্কি বলকান অর্থ পর্বত। ⚠ বইয়ের "মাল্টা বাদে সব দক্ষিণ ইউরোপ" ঠিক নয়।'],
'📘 ট্রান্স-ককেশাস':['#c2185b',C('GE AZ AM'),'',''],'📘 হর্ন অব আফ্রিকা':['#ef6c00',C('ET ER SO DJ'),'','সোমালি উপদ্বীপ।'],
'📘 ল্যাটিন আমেরিকা (২০)':['#7b1fa2',C('EC AR UY CU CR CO SV GT DO CL NI PA PY PE BO VE BR MX HN HT'),'','স্পেনীয় ও পর্তুগিজের মতো রোমান্স ভাষা। বর্তমানে ক্যারিবিয়ান; জ্যামাইকা; ত্রিনিদাদকেও ধরা হয়।']});
const NM=new Intl.DisplayNames(['bn'],{type:'region'});
function paint(){const b=B[cur];M.meshes.forEach(m=>{const id=m.userData.id,col=b?(b[1].includes(id)?b[0]:b[2]===id?'#f9a825':null):cur===LK&&one!==null?(sides(one)[0].includes(id)?'#e53935':sides(one)[1].includes(id)?'#1e88e5':null):null;
  const u=m.userData;if((u.hl||'')===(col||'')||!u.base)return;if(!u.orig)u.orig=u.base.clone();
  col?u.base.set(col):u.base.copy(u.orig);m.material.color.copy(u.base);
  m.userData.hl=col||'';dispatchEvent(new Event('input'))})}
const make=(t,css,par)=>{const e=document.createElement(t);e.style.cssText=css;if(par)par.appendChild(e);return e};
const stage=document.getElementById('stage'),NS='http://www.w3.org/2000/svg';
const wrap=make('div','position:absolute;inset:0;pointer-events:none;z-index:1');stage.after(wrap);
Object.entries(window.BOOK59).forEach(([k,t])=>{L[k]=[t.color,t.items.map(([n,x,y,i,pg])=>({n,p:[x,y],i,src:'\n\nউৎস: বই পৃ. '+pg+'। অবস্থা: '+(i.includes('⚠')?'বইয়ের সাথে অমিল':'যাচাই হয়নি')}))]});
{const nd=L['📗 নদ-নদী'][1],same={'ইয়াংসি':'ইয়াংসিকিয়াং','মিসিসিপি':'মিসিসিপি-মিসৌরি'};
L['🌊 নদী'][1].forEach(o=>{const m=nd.find(a=>a.n===(same[o.n]||o.n));if(m)m.pts=o.pts;else nd.push({...o,src:'\n\nউৎস: অ্যাপের আগের তথ্য। অবস্থা: যাচাই হয়নি'})});
delete L['🌊 নদী'];}
B['📗 স্থলবেষ্টিত দেশ (৪৫)']=['#8d6e63',C('AF NP BT LA MN KZ UZ TM TJ KG AZ AM BY LI LU CH AT HU CZ SK SM RS VA MK XK AD MD ET ZW LS BW ZM UG RW TD NE ML SS BI MW BF SZ CF BO PY'),'',
'নিজস্ব সমুদ্রবন্দর নেই। (বই পৃ. ৫৭)\nএশিয়া ১০, ইউরোপ ১৭, আফ্রিকা ১৬, দ. আমেরিকা ২ (বই অনুযায়ী)।\nনতুন নাম: সোয়াজিল্যান্ড → এসওয়াতিনি; মেসিডোনিয়া → উত্তর মেসিডোনিয়া।'];
/* ধাপ ৩: রেখা ও এলাকা (হাতে বসানো, আনুমানিক) */
const PT=s=>s.split(' ').map(a=>a.split(',').map(Number));
const LN={'📗 নদ-নদী':{'রাইন':'9.5,46.8 7.6,47.6 7.8,49 7,51 4.2,51.9','আমুর':'121.5,53.3 127.5,50 131,47.7 135,48.5 137,50.5 141,53','মারে ডার্লিং':'148,-36.5 144,-35.5 141.9,-34.1 139.3,-35.5','টাইগ্রিস':'39.5,38.4 42.2,37.3 43.1,36.3 44.4,33.3 47,31.8 48.5,30'},
'📗 খাল':{'সুয়েজ খাল':'32.31,31.26 32.32,30.6 32.55,29.93','কিয়েল খাল':'9.14,53.9 9.7,54.3 10.14,54.37','পানামা খাল':'-79.92,9.36 -79.7,9.1 -79.56,8.95','গোটা খাল':'11.9,57.7 14,58.6 16.6,58.5','ম্যানচেস্টার খাল':'-3,53.33 -2.6,53.39 -2.27,53.47','গ্র্যান্ড খাল':'120.2,30.3 119.4,32.4 117.2,34.3 116,36.5 117.2,39.1 116.4,39.9'}};
Object.entries(LN).forEach(([k,m])=>L[k][1].forEach(o=>{if(m[o.n])o.pts=PT(m[o.n])}));
[['হিমালয়','74,35 78,32 82,29.5 86,28 90,28 95,29'],['কারাকোরাম','73.5,36.7 76.5,35.9 78.5,34.8'],['আল্পস','6,44.3 7,46 10,46.6 13,47 16,47.8'],['আন্দিজ','-73,10 -78,-2 -75,-13 -68,-18 -70,-33 -73,-45 -69,-54'],['ককেশাস','38,44.4 42.4,43.3 46,42 49,40.8'],['ইউরাল','66,68 60,62 59,56 58,51']].forEach(([n,s])=>{const pts=PT(s);L['📗 পর্বতশৃঙ্গ ও পর্বতমালা'][1].push({n,p:pts[pts.length>>1],pts,i:'পর্বতমালা (রেখা আনুমানিক)',src:'\n\nঅবস্থা: যাচাই হয়নি'})});
const AR={'📗 সাগর-মহাসাগর':['80,13 85,20 89,22 92,21 94,16 93,8 85,6','48,30 50,30 56,27 56,25.5 52,24 50,26','51,15 57,18 60,22 67,25 72,19 76,8 60,8','11,54 14,54.5 21,55 24,57 30,60 22,60.5 18,59 13,56','-5,36 3,43 9,44 16,39 19,42 23,40 27,37 36,36 35,31 20,32 10,37 -2,35','92,14 98,15 98,8 95,6 93,10'],
'📘 মালভূমি ও মরুভূমি':['-16,21 -8,30 10,33 32,30 36,20 20,15 0,16 -16,17','93,43 100,45 111,45 110,41 98,40','69,28 73,29.5 75,27 72,24.5 70,25','19,-19 24,-20 25,-25 21,-27 19,-24','36,29 46,29 55,22 52,17 45,17 40,21']};
const menu=make('div','display:none;position:fixed;right:8px;top:8px;z-index:60;flex-direction:column;gap:4px;background:#08233af2;padding:8px;border-radius:14px;max-height:calc(100vh - 32px);overflow:auto',document.body);
let cur=null,last='',one=null;
const LK='📘 বিখ্যাত সীমারেখা',SIDE=[' ','FR DE','PL LT','PL BY UA','FI RU','IN PK','IN CN','IN CN','PK AF','IN PK,BD','US MX','DE PL','RU US','IL PS','LB IL','KP KR','PT ES','VN','IL SY','DE FR','KP KR','KP KR','CA US','VN','EG SD','MR ML'].map(s=>s.split(/[ ,]/).filter(Boolean));
const sides=i=>{const a=SIDE[i];return a.length?[[a[0]],a.slice(1)]:[[],[]]};
const info=(h,t)=>{const i=document.getElementById('info');i.classList.remove('off');i.textContent='';make('b','',i).textContent=h;make('div','white-space:pre-line',i).textContent=t};
function choose(k){menu.style.display='none';cur=k;last='';wrap.textContent='';if(B[k])info(k,B[k][1].map(c=>NM.of(c)).join(', ')+(B[k][3]?'\n'+B[k][3]:'')+(B[k][2]?'\nহলুদ: সৌদি আরব — তালিকায় আছে, তবে যোগদান নিশ্চিত করা নিয়ে অস্পষ্টতা আছে।':'')+'\n(খুব ছোট দেশ ম্যাপে চোখে নাও পড়তে পারে।)');else if(k)info(k+' (অবস্থান আনুমানিক)',L[k][1].map(o=>'• '+o.n+' — '+o.i).join('\n'))}
menu.style.width='min(270px,80vw)';
const norm=s=>String(s).normalize('NFC').toLowerCase().trim();
const KEYS=[...Object.keys(L),...Object.keys(B)];
const GR=[['ভূ-প্রকৃতি',/পর্বত|দ্বীপ|অন্তরীপ|মরুভূমি/],['জলভাগ',/নদী$|নদ-নদী|সাগর|হ্রদ|খাল|জলপ্রপাত|প্রণালী/],['শহর, বন্দর ও সম্পদ',/শহর|বন্দর$|খনিজ/],['রাজনীতি ও সীমান্ত',/🤝|সীমা|বিরোধ|স্থলবেষ্টিত/],['মহাদেশ ও অঞ্চল',/./]];
const grp=k=>GR.find(g=>g[1].test(k))[0];
const box=make('input','width:100%;box-sizing:border-box;padding:8px;border-radius:8px;font-size:16px',menu);box.placeholder='টপিক বা জায়গা খুঁজুন';box.setAttribute('aria-label',box.placeholder);
const list=make('div','display:flex;flex-direction:column;gap:4px',menu);let openG=null;
const row=(t,f,css)=>{const b=make('button','text-align:left;'+(css||''),list);b.textContent=t;b.onclick=f;return b};
function pick(k,n){box.value='';fill();choose(k);if(n===undefined)return;menu.style.display='none';if(k===LK){show(n);return}const o=L[k][1][n];info(o.n,o.i+(o.src||''));M.zoomTo(M.v3(o.p,0),60)}
function fill(){list.textContent='';const v=norm(box.value);
  if(!v)GR.forEach(([g])=>{const ks=KEYS.filter(k=>grp(k)===g);if(!ks.length)return;
    row((openG===g?'▾ ':'▸ ')+g,()=>{openG=openG===g?null:g;fill()},'font-weight:700');
    if(openG===g)ks.forEach(k=>row(k,()=>pick(k),'margin-left:12px'))});
  else{let c=0;KEYS.forEach(k=>{if(norm(k).includes(v)&&c<40){c++;row(k,()=>pick(k))}
      if(L[k])L[k][1].forEach((o,n)=>{if(c<40&&norm(o.n).includes(v)){c++;row(o.n+' — '+k,()=>pick(k,n))}});
      else if(c<40){const h=B[k][1].map(x=>NM.of(x)).filter(x=>norm(x).includes(v));if(h.length){c++;row(h.join(', ')+' — '+k,()=>pick(k))}}});
    if(!c)make('div','padding:6px',list).textContent='কিছু পাওয়া যায়নি। অন্য বানানে খুঁজুন।'}
  if(!v){row('🎯 ম্যাপ কুইজ (খোলা টপিক থেকে)',()=>startQ(false));row('🔁 ভুল রিভিশন',()=>startQ(true))}
  row('✕ স্তর বন্ধ',()=>choose(null))}
box.oninput=fill;fill();
const open=make('button','',document.getElementById('side'));open.textContent='🗂️';open.setAttribute('aria-label','বিষয়ভিত্তিক স্তর');open.onclick=()=>menu.style.display=menu.style.display==='none'?'flex':'none';
const M=window.MAPX,cam=M.cam,at=ll=>{const v=M.v3(ll,2).project(cam);return{x:(v.x+1)*innerWidth/2,y:(1-v.y)*innerHeight/2,ok:v.z<1&&Math.abs(v.x)<1&&Math.abs(v.y)<1}};
function draw(){requestAnimationFrame(draw);paint();if(QZ){drawQ();return}if(!cur||window.quizOn){if(wrap.firstChild){wrap.textContent='';last=''}return}
  const key=[...cam.matrixWorld.elements,M.view.world,M.view.c,innerWidth,innerHeight].join();if(key===last)return;last=key;wrap.textContent='';
  if(B[cur]){document.getElementById('labels').style.opacity='';return}
  const color=L[cur][0],list=cur===LK&&one!==null?[L[cur][1][one]]:L[cur][1],used=[],svg=document.createElementNS(NS,'svg');svg.setAttribute('width','100%');svg.setAttribute('height','100%');wrap.append(svg);
  (AR[cur]||[]).forEach(a=>{const v=PT(a).map(p=>M.v3(p,2).project(cam));if(v.some(q=>q.z>=1))return;const e=document.createElementNS(NS,'polygon');e.setAttribute('points',v.map(q=>(q.x+1)*innerWidth/2+','+(1-q.y)*innerHeight/2).join(' '));const ac=cur.includes('মরু')?'#c45100':'#00e5ff';e.setAttribute('fill',ac);e.setAttribute('fill-opacity','.45');e.setAttribute('stroke',ac);e.setAttribute('stroke-width','1.5');svg.append(e)});
  const z0=at([80,20]),z1=at([90,20]),near=Math.hypot(z1.x-z0.x,z1.y-z0.y)>50;
  list.forEach((o,rank)=>{if(o.pts){let d='',prev;o.pts.forEach((a,j)=>{const b=o.pts[j+1]||a;for(let s=0;s<8;s++){const q=at([a[0]+(b[0]-a[0])*s/8,a[1]+(b[1]-a[1])*s/8]);d+=(prev&&q.ok&&Math.hypot(q.x-prev.x,q.y-prev.y)<innerWidth/3?'L':'M')+q.x+' '+q.y;prev=q.ok?q:null}});
      const l=document.createElementNS(NS,'path');l.setAttribute('d',d);l.setAttribute('fill','none');l.setAttribute('stroke',color);l.setAttribute('stroke-width',one!==null&&cur===LK?'6':'3');svg.append(l)}
    const q=at(o.pts&&R[o.n]?o.pts[o.pts.length>>1]:o.p);if(!q.ok)return;
    const dot=make('button',`position:absolute;left:${q.x-(o.pts?3:7)}px;top:${q.y-(o.pts?3:7)}px;width:${o.pts?6:14}px;height:${o.pts?6:14}px;min-height:0;min-width:0;padding:0;border-radius:50%;border:${o.pts?1:2}px solid #fff;background:${color};pointer-events:auto`,wrap);dot.setAttribute('aria-label',o.n);dot.onclick=()=>info(o.n,o.i+(o.src||''));
    if((near||rank<6||(o.pts&&cur.includes('পর্বত')))&&!used.some(u=>Math.abs(u.x-q.x)<70&&Math.abs(u.y-q.y)<16)){used.push(q);make('span',`position:absolute;left:${q.x+9}px;top:${q.y-9}px;font-size:11px;font-weight:700;white-space:nowrap;text-shadow:0 0 3px #000,0 0 3px #000`,wrap).textContent=o.n}});
  document.getElementById('labels').style.opacity='.25'}
const reset=choose;
function lines(){one=null;last='';const i=document.getElementById('info');i.classList.remove('off');i.textContent='';make('b','',i).textContent='বিখ্যাত সীমারেখা: একটি বেছে নিন';const w=make('div','display:flex;flex-wrap:wrap;gap:6px;margin-top:6px',i);L[LK][1].forEach((o,n)=>make('button','',w).textContent=o.n);[...w.children].forEach((b,n)=>b.onclick=()=>show(n))}
function show(n){const list=L[LK][1];one=(n+list.length)%list.length;last='';const o=list[one],[a,c]=sides(one),name=x=>x.map(k=>NM.of(k)).join(', ');
  info((one+1)+'/'+list.length+' · '+o.n,o.i+(a.length?'\n🔴 '+name(a)+(c.length?'   🔵 '+name(c):''):''));
  const bar=make('div','display:flex;gap:6px;margin-top:8px',document.getElementById('info'));[['‹ আগের',()=>show(one-1)],['☰ তালিকা',lines],['পরের ›',()=>show(one+1)]].forEach(([t,f])=>{const b=make('button','',bar);b.textContent=t;b.onclick=f});
  document.getElementById('info').scrollTop=0;const v=o.pts.map(p=>M.v3(p,0)),mid=v[0].clone().set(0,0,0);v.forEach(q=>mid.addScaledVector(q,1/v.length));
  const size=Math.max(...v.map(q=>q.distanceTo(mid)))*2;M.zoomTo(mid,size*3.5/(2*Math.tan(cam.fov*Math.PI/360)*Math.min(1,cam.aspect)))}
choose=k=>{one=null;reset(k);document.getElementById('labels').style.opacity='';if(k===LK)lines()};
[...menu.children].forEach(b=>{if(b.textContent===LK)b.onclick=()=>choose(LK)});
/* ধাপ ৪: ম্যাপ কুইজ ও ভুল রিভিশন */
var QZ=null;const WK='bnmap-wrong';
function wrongs(){try{return JSON.parse(localStorage.getItem(WK))||[]}catch(e){return[]}}
function keep(a){try{localStorage.setItem(WK,JSON.stringify(a))}catch(e){}}
const mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
function endQ(){if(!QZ)return;QZ=null;last='';wrap.textContent='';document.getElementById('labels').style.display=''}
function startQ(rev){menu.style.display='none';const topic=L[cur]&&cur!==LK?cur:null;endQ();
  const all=[];Object.keys(L).filter(k=>k!==LK&&(rev||(topic?k===topic:k.startsWith('📗')))).forEach(k=>L[k][1].forEach(o=>all.push({k,o,id:k+'|'+o.n})));
  const w=wrongs(),pool=mix(rev?all.filter(a=>w.includes(a.id)):all).slice(0,10);
  if(!pool.length){info('ভুল রিভিশন','এখন কোনো ভুল জমা নেই।');return}
  QZ={pool,rev,n:0,score:0};ask()}
function ask(){const t=QZ.pool[QZ.n],far=[t.o];mix(L[t.k][1]).concat(mix(L['📗 দ্বীপ'][1])).forEach(o=>{if(far.length<4&&far.every(f=>Math.hypot(f.p[0]-o.p[0],f.p[1]-o.p[1])>40))far.push(o)});
  QZ.opts=mix(far);QZ.done=false;last='';document.getElementById('labels').style.display='none';
  panel((QZ.n+1)+'/'+QZ.pool.length+' · '+t.o.n+' কোথায়?',t.k+'\nম্যাপে সঠিক বিন্দুতে চাপুন।',[['কুইজ বন্ধ',stop]]);
  const v=QZ.opts.map(o=>M.v3(o.p,0));if(v[0]&&v[0].clone){const mid=v[0].clone().set(0,0,0);v.forEach(q=>mid.addScaledVector(q,1/v.length));const size=Math.max(...v.map(q=>q.distanceTo(mid)))*2;M.zoomTo(mid,size*3.5/(2*Math.tan(cam.fov*Math.PI/360)*Math.min(1,cam.aspect)))}}
function panel(h,t,btns){info(h,t);const i=document.getElementById('info'),bar=make('div','display:flex;gap:6px;margin:6px 0',i);i.insertBefore(bar,i.children[1]);i.scrollTop=0;btns.forEach(([x,f])=>{const b=make('button','',bar);b.textContent=x;b.onclick=f})}
function stop(){endQ();info('কুইজ বন্ধ','')}
function answer(o){if(!QZ||QZ.done)return;const t=QZ.pool[QZ.n],ok=o===t.o;QZ.done=true;last='';
  let w=wrongs();if(!ok){if(!w.includes(t.id))w.push(t.id)}else{QZ.score++;if(QZ.rev)w=w.filter(x=>x!==t.id)}keep(w);
  const end=QZ.n+1>=QZ.pool.length;
  panel(ok?'সঠিক':'ভুল। আপনি চেপেছেন: '+o.n,t.o.n+' (সবুজ বিন্দু): '+t.o.i+(end?'\n\nফলাফল: '+QZ.score+'/'+QZ.pool.length+'। জমা ভুল: '+w.length:''),end?[['শেষ',stop]]:[['পরের প্রশ্ন',()=>{QZ.n++;ask()}],['কুইজ বন্ধ',stop]])}
function drawQ(){const key=[...cam.matrixWorld.elements,QZ.n,QZ.done,innerWidth,innerHeight].join();if(key===last)return;last=key;wrap.textContent='';
  QZ.opts.forEach(o=>{const q=at(o.p);if(!q.ok)return;const right=QZ.done&&o===QZ.pool[QZ.n].o;
    const d=make('button',`position:absolute;left:${q.x-13}px;top:${q.y-13}px;width:26px;height:26px;min-width:0;min-height:0;padding:0;border-radius:50%;border:3px solid #fff;background:${right?'#2e7d32':'#d84315'};pointer-events:auto`,wrap);d.setAttribute('aria-label','উত্তর বিন্দু');d.onclick=()=>answer(o)})}
const c0=choose;choose=k=>{endQ();c0(k)};
draw();
})();
