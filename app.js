/* ĐẤU TRƯỜNG KHTN – ứng dụng chính (lớp 7, 8, 9 – bộ sách Kết nối tri thức)
   Kho câu hỏi nằm ở các file cauhoi-l7.js, cauhoi-l8.js, cauhoi-l9-*.js.
   Định dạng một câu: {b:số bài, t:'mc'|'tf'|'num', l:1-4, c:'chủ đề', q:'câu hỏi', o:[4 đáp án], a:đáp án, e:'giải thích'}
   l = 4 là câu nâng cao, chỉ xuất hiện khi chọn một bài/chương hoặc ở chế độ Ôn tập. */
(function(){
'use strict';
/* ================= DỮ LIỆU LỚP ================= */
var GR={
6:{n:6,files:['cauhoi-l6-hk1.js','cauhoi-l6-hk2.js','cauhoi-l6-hinh.js'],tag:'Các phép đo, chất quanh ta, hỗn hợp · Tế bào, đa dạng thế giới sống · Lực, năng lượng, Trái Đất và bầu trời',
 bai:['Giới thiệu về Khoa học tự nhiên','An toàn trong phòng thực hành','Sử dụng kính lúp','Sử dụng kính hiển vi quang học','Đo chiều dài','Đo khối lượng','Đo thời gian','Đo nhiệt độ','Sự đa dạng của chất','Các thể của chất và sự chuyển thể','Oxygen. Không khí','Một số vật liệu','Một số nguyên liệu','Một số nhiên liệu','Một số lương thực, thực phẩm','Hỗn hợp các chất','Tách chất khỏi hỗn hợp','Tế bào – Đơn vị cơ bản của sự sống','Cấu tạo và chức năng các thành phần của tế bào','Sự lớn lên và sinh sản của tế bào','Thực hành: Quan sát và phân biệt một số loại tế bào','Cơ thể sinh vật','Tổ chức cơ thể đa bào','Thực hành: Quan sát và mô tả cơ thể đơn bào, cơ thể đa bào','Hệ thống phân loại sinh vật','Khoá lưỡng phân','Vi khuẩn','Thực hành: Làm sữa chua và quan sát vi khuẩn','Virus','Nguyên sinh vật','Thực hành: Quan sát nguyên sinh vật','Nấm','Thực hành: Quan sát các loại nấm','Thực vật','Thực hành: Quan sát và phân biệt một số nhóm thực vật','Động vật','Thực hành: Quan sát và nhận biết một số nhóm động vật ngoài thiên nhiên','Đa dạng sinh học','Tìm hiểu sinh vật ngoài thiên nhiên','Lực là gì?','Biểu diễn lực','Biến dạng của lò xo','Trọng lượng, lực hấp dẫn','Lực ma sát','Lực cản của nước','Năng lượng và sự truyền năng lượng','Một số dạng năng lượng','Sự chuyển hoá năng lượng','Năng lượng hao phí','Năng lượng tái tạo','Tiết kiệm năng lượng','Chuyển động nhìn thấy của Mặt Trời. Thiên thể','Mặt Trăng','Hệ Mặt Trời','Ngân Hà'],
 ch:[['Chương I. Mở đầu về Khoa học tự nhiên',1,8],['Chương II. Chất quanh ta',9,11],['Chương III. Một số vật liệu, nguyên liệu, nhiên liệu, lương thực – thực phẩm thông dụng',12,15],['Chương IV. Hỗn hợp. Tách chất ra khỏi hỗn hợp',16,17],['Chương V. Tế bào',18,21],['Chương VI. Từ tế bào đến cơ thể',22,24],['Chương VII. Đa dạng thế giới sống',25,39],['Chương VIII. Lực trong đời sống',40,45],['Chương IX. Năng lượng',46,51],['Chương X. Trái Đất và bầu trời',52,55]]},
7:{n:7,files:['cauhoi-l7.js','cauhoi-l7-them-hk1.js','cauhoi-l7-them-hk2.js','cauhoi-l7-hinh.js'],tag:'Nguyên tử, liên kết hoá học · Tốc độ, âm thanh, ánh sáng, từ · Trao đổi chất, cảm ứng, sinh trưởng, sinh sản',
 bai:['Phương pháp và kĩ năng học tập môn KHTN','Nguyên tử','Nguyên tố hoá học','Sơ lược về bảng tuần hoàn các nguyên tố hoá học','Phân tử – Đơn chất – Hợp chất','Giới thiệu về liên kết hoá học','Hoá trị và công thức hoá học','Tốc độ chuyển động','Đo tốc độ','Đồ thị quãng đường – thời gian','Thảo luận về ảnh hưởng của tốc độ trong an toàn giao thông','Sóng âm','Độ to và độ cao của âm','Phản xạ âm, chống ô nhiễm tiếng ồn','Năng lượng ánh sáng. Tia sáng, vùng tối','Sự phản xạ ánh sáng','Ảnh của vật qua gương phẳng','Nam châm','Từ trường','Từ trường Trái Đất – Sử dụng la bàn','Khái quát về trao đổi chất và chuyển hoá năng lượng','Quang hợp ở thực vật','Một số yếu tố ảnh hưởng đến quang hợp','Thực hành: Chứng minh quang hợp ở cây xanh','Hô hấp tế bào','Một số yếu tố ảnh hưởng đến hô hấp tế bào','Thực hành: Hô hấp ở thực vật','Trao đổi khí ở sinh vật','Vai trò của nước và các chất dinh dưỡng đối với sinh vật','Trao đổi nước và các chất dinh dưỡng ở thực vật','Trao đổi nước và các chất dinh dưỡng ở động vật','Thực hành: Chứng minh thân vận chuyển nước và lá thoát hơi nước','Cảm ứng ở sinh vật và tập tính ở động vật','Vận dụng hiện tượng cảm ứng ở sinh vật vào thực tiễn','Thực hành: Cảm ứng ở sinh vật','Khái quát về sinh trưởng và phát triển ở sinh vật','Ứng dụng sinh trưởng và phát triển ở sinh vật vào thực tiễn','Thực hành: Quan sát, mô tả sự sinh trưởng và phát triển ở một số sinh vật','Sinh sản vô tính ở sinh vật','Sinh sản hữu tính ở sinh vật','Một số yếu tố ảnh hưởng và điều hoà, điều khiển sinh sản ở sinh vật','Cơ thể sinh vật là một thể thống nhất'],
 ch:[['Mở đầu',1,1],['Chương I. Nguyên tử. Sơ lược về bảng tuần hoàn',2,4],['Chương II. Phân tử. Liên kết hoá học',5,7],['Chương III. Tốc độ',8,11],['Chương IV. Âm thanh',12,14],['Chương V. Ánh sáng',15,17],['Chương VI. Từ',18,20],['Chương VII. Trao đổi chất và chuyển hoá năng lượng ở sinh vật',21,32],['Chương VIII. Cảm ứng ở sinh vật',33,35],['Chương IX. Sinh trưởng và phát triển ở sinh vật',36,38],['Chương X. Sinh sản ở sinh vật',39,42]]},
8:{n:8,files:['cauhoi-l8-hk1.js','cauhoi-l8-hk2.js','cauhoi-l8-hinh.js'],tag:'Phản ứng hoá học, acid – base – muối · Áp suất, moment lực, điện, nhiệt · Cơ thể người, sinh vật và môi trường',
 bai:['Sử dụng một số hoá chất, thiết bị cơ bản trong phòng thí nghiệm','Phản ứng hoá học','Mol và tỉ khối chất khí','Dung dịch và nồng độ','Định luật bảo toàn khối lượng và phương trình hoá học','Tính theo phương trình hoá học','Tốc độ phản ứng và chất xúc tác','Acid','Base. Thang pH','Oxide','Muối','Phân bón hoá học','Khối lượng riêng','Thực hành xác định khối lượng riêng','Áp suất trên một bề mặt','Áp suất chất lỏng. Áp suất khí quyển','Lực đẩy Archimedes','Tác dụng làm quay của lực. Moment lực','Đòn bẩy và ứng dụng','Hiện tượng nhiễm điện do cọ xát','Dòng điện, nguồn điện','Mạch điện đơn giản','Tác dụng của dòng điện','Cường độ dòng điện và hiệu điện thế','Thực hành đo cường độ dòng điện và hiệu điện thế','Năng lượng nhiệt và nội năng','Thực hành đo năng lượng nhiệt bằng joulemeter','Sự truyền nhiệt','Sự nở vì nhiệt','Khái quát về cơ thể người','Hệ vận động ở người','Dinh dưỡng và tiêu hoá ở người','Máu và hệ tuần hoàn của cơ thể người','Hệ hô hấp ở người','Hệ bài tiết ở người','Điều hoà môi trường trong của cơ thể người','Hệ thần kinh và các giác quan ở người','Hệ nội tiết ở người','Da và điều hoà thân nhiệt ở người','Sinh sản ở người','Môi trường và các nhân tố sinh thái','Quần thể sinh vật','Quần xã sinh vật','Hệ sinh thái','Sinh quyển','Cân bằng tự nhiên','Bảo vệ môi trường'],
 ch:[['Mở đầu',1,1],['Chương I. Phản ứng hoá học',2,7],['Chương II. Một số hợp chất thông dụng',8,12],['Chương III. Khối lượng riêng và áp suất',13,17],['Chương IV. Tác dụng làm quay của lực',18,19],['Chương V. Điện',20,25],['Chương VI. Nhiệt',26,29],['Chương VII. Sinh học cơ thể người',30,40],['Chương VIII. Sinh vật và môi trường',41,47]]},
9:{n:9,files:['cauhoi-l9-hk1.js','cauhoi-l9-hk2.js','cauhoi-l9-hinh.js'],tag:'Năng lượng, ánh sáng, điện, điện từ · Kim loại, hợp chất hữu cơ, tài nguyên · Di truyền, tiến hoá',
 bai:['Nhận biết một số dụng cụ, hoá chất. Thuyết trình một vấn đề khoa học','Động năng. Thế năng','Cơ năng','Công và công suất','Khúc xạ ánh sáng','Phản xạ toàn phần','Lăng kính','Thấu kính','Thực hành đo tiêu cự của thấu kính hội tụ','Kính lúp. Bài tập thấu kính','Điện trở. Định luật Ohm','Đoạn mạch nối tiếp, song song','Năng lượng của dòng điện và công suất điện','Cảm ứng điện từ. Nguyên tắc tạo ra dòng điện xoay chiều','Tác dụng của dòng điện xoay chiều','Vòng năng lượng trên Trái Đất. Năng lượng hoá thạch','Một số dạng năng lượng tái tạo','Tính chất chung của kim loại','Dãy hoạt động hoá học','Tách kim loại và việc sử dụng hợp kim','Sự khác nhau cơ bản giữa phi kim và kim loại','Giới thiệu về hợp chất hữu cơ','Alkane','Alkene','Nguồn nhiên liệu','Ethylic alcohol','Acetic acid','Lipid','Carbohydrate. Glucose và saccharose','Tinh bột và cellulose','Protein','Polymer','Sơ lược về hoá học vỏ Trái Đất và khai thác tài nguyên từ vỏ Trái Đất','Khai thác đá vôi. Công nghiệp silicate','Khai thác nhiên liệu hoá thạch. Nguồn carbon. Chu trình carbon và sự ấm lên toàn cầu','Khái quát về di truyền học','Các quy luật di truyền của Mendel','Nucleic acid và gene','Tái bản DNA và phiên mã tạo RNA','Dịch mã và mối quan hệ từ gene đến tính trạng','Đột biến gene','Nhiễm sắc thể và bộ nhiễm sắc thể','Nguyên phân và giảm phân','Nhiễm sắc thể giới tính và cơ chế xác định giới tính','Di truyền liên kết','Đột biến nhiễm sắc thể','Di truyền học với con người','Ứng dụng công nghệ di truyền vào đời sống','Khái niệm tiến hoá và các hình thức chọn lọc','Cơ chế tiến hoá','Sự phát sinh và phát triển sự sống trên Trái Đất'],
 ch:[['Mở đầu',1,1],['Chương I. Năng lượng cơ học',2,4],['Chương II. Ánh sáng',5,10],['Chương III. Điện',11,13],['Chương IV. Điện từ',14,15],['Chương V. Năng lượng với cuộc sống',16,17],['Chương VI. Kim loại. Sự khác nhau cơ bản giữa phi kim và kim loại',18,21],['Chương VII. Giới thiệu về chất hữu cơ. Hydrocarbon và nguồn nhiên liệu',22,25],['Chương VIII. Ethylic alcohol và acetic acid',26,27],['Chương IX. Lipid. Carbohydrate. Protein. Polymer',28,32],['Chương X. Khai thác tài nguyên từ vỏ Trái Đất',33,35],['Chương XI. Di truyền học Mendel. Cơ sở phân tử của hiện tượng di truyền',36,41],['Chương XII. Di truyền nhiễm sắc thể',42,46],['Chương XIII. Di truyền học với con người và đời sống',47,48],['Chương XIV. Tiến hoá',49,51]]}};
/* ================= CÁC MÔN HỌC =================
   KHTN dùng khoá lớp là số (6–9). Môn khác dùng khoá chữ (ls8 = Lịch sử và Địa lí 8).
   bn: tên hiển thị của từng bài (phân môn Lịch sử và Địa lí đánh số bài riêng trong sách). */
var SUBJ=[
 {id:'khtn',ico:'🔬',name:'Khoa học tự nhiên',short:'KHTN',keys:[6,7,8,9]},
 {id:'ls',ico:'🌏',name:'Lịch sử và Địa lí',short:'Sử – Địa',keys:['ls6','ls7','ls8','ls9']},
 {id:'en',ico:'🔤',name:'Tiếng Anh',short:'Tiếng Anh',keys:['en1','en2','en3','en4','en5','en6','en7','en8','en9']},
 {id:'nv',ico:'📖',name:'Ngữ văn (Tiếng Việt)',short:'Ngữ văn',keys:['tv1','tv2','tv3','tv4','tv5','nv6','nv7','nv8','nv9']},
 {id:'tn',ico:'🧭',name:'Hoạt động trải nghiệm, hướng nghiệp',short:'HĐTN',keys:['tn6','tn7','tn8','tn9']},
 {id:'gd',ico:'⚖️',name:'Giáo dục công dân',short:'GDCD',keys:['gd6','gd7','gd8','gd9']},
 {id:'th',ico:'💻',name:'Tin học',short:'Tin học',keys:['th5','th6','th7','th8','th9']},
 {id:'cn',ico:'🛠️',name:'Công nghệ',short:'Công nghệ',keys:['cn6','cn7','cn8','cn9']},
 {id:'to',ico:'➗',name:'Toán',short:'Toán',keys:['to1','to2','to3','to4','to5','to6','to7','to8','to9']},
 {id:'kh',ico:'🌱',name:'Khoa học (Tự nhiên và xã hội)',short:'Khoa học',keys:['xh2','xh3','kh4','kh5']}];
/* Lớp 1 (Kết nối tri thức) và Tiếng Anh 1, 2 (Global Success) – nhiều câu có hình */
GR.to1={n:1,subj:'to',files:['cauhoi-to1.js'],tag:'Các số đến 10, đến 100 · Cộng, trừ trong phạm vi 10, 100 · Hình phẳng, hình khối · Đo độ dài · Xem giờ, xem lịch – nhiều câu có hình',
 bai:['Các số 0, 1, 2, 3, 4, 5','Các số 6, 7, 8, 9, 10','Nhiều hơn, ít hơn, bằng nhau','So sánh số','Mấy và mấy','Luyện tập chung','Hình vuông, hình tròn, hình tam giác, hình chữ nhật','Thực hành lắp ghép, xếp hình','Luyện tập chung','Phép cộng trong phạm vi 10','Phép trừ trong phạm vi 10','Bảng cộng, bảng trừ trong phạm vi 10','Luyện tập chung','Khối lập phương, khối hộp chữ nhật','Vị trí, định hướng trong không gian','Luyện tập chung','Ôn tập các số trong phạm vi 10','Ôn tập phép cộng, phép trừ trong phạm vi 10','Ôn tập hình học','Ôn tập chung','Số có hai chữ số','So sánh số có hai chữ số','Bảng các số từ 1 đến 100','Luyện tập chung','Dài hơn, ngắn hơn','Đơn vị đo độ dài','Thực hành ước lượng và đo độ dài','Luyện tập chung','Phép cộng số có hai chữ số với số có một chữ số','Phép cộng số có hai chữ số với số có hai chữ số','Phép trừ số có hai chữ số cho số có một chữ số','Phép trừ số có hai chữ số cho số có hai chữ số','Luyện tập chung','Xem giờ đúng trên đồng hồ','Các ngày trong tuần','Thực hành xem lịch và giờ','Luyện tập chung','Ôn tập các số và phép tính trong phạm vi 10','Ôn tập các số và phép tính trong phạm vi 100','Ôn tập hình học và đo lường','Ôn tập chung'],
 ch:[['Chủ đề 1. Các số từ 0 đến 10',1,6],['Chủ đề 2. Làm quen với một số hình phẳng',7,9],['Chủ đề 3. Phép cộng, phép trừ trong phạm vi 10',10,13],['Chủ đề 4. Làm quen với một số hình khối',14,16],['Chủ đề 5. Ôn tập học kì 1',17,20],['Chủ đề 6. Các số đến 100',21,24],['Chủ đề 7. Độ dài và đo độ dài',25,28],['Chủ đề 8. Phép cộng, phép trừ (không nhớ) trong phạm vi 100',29,33],['Chủ đề 9. Thời gian, giờ và lịch',34,37],['Chủ đề 10. Ôn tập cuối năm',38,41]]};
GR.tv1={n:1,subj:'nv',files:['cauhoi-tv1.js'],tag:'Tiếng Việt 1 – Âm, chữ, vần, thanh, ghép tiếng, chính tả c/k, g/gh, ng/ngh – nhiều câu có hình',
 bai:['A a','B b dấu huyền','C c dấu sắc','E e Ê ê','Ôn tập và kể chuyện','O o dấu hỏi','Ô ô dấu nặng','D d Đ đ','Ơ ơ dấu ngã','Ôn tập và kể chuyện','I i K k','H h L l','U u Ư ư','Ch ch Kh kh','Ôn tập và kể chuyện','M m N n','G g Gi gi','Gh gh Nh nh','Ng ng Ngh ngh','Ôn tập và kể chuyện','R r S s','T t Tr tr','Th th ia','ua ưa','Ôn tập và kể chuyện','Ph ph Qu qu','V v X x','Y y','Luyện tập chính tả','Ôn tập và kể chuyện','an ăn ân','on ôn ơn','en ên in un','am ăm âm','Ôn tập và kể chuyện','om ôm ơm','em êm im um','ai ay ây','oi ôi ơi','Ôn tập và kể chuyện','ui ưi','ao eo','au âu êu','iu ưu','Ôn tập và kể chuyện','ac ăc âc','oc ôc uc ưc','at ăt ât','ot ôt ơt','Ôn tập và kể chuyện','et êt it','ut ưt','ap ăp âp','op ôp ơp','Ôn tập và kể chuyện','ep êp ip up','anh ênh inh','ach êch ich','ang ăng âng','Ôn tập và kể chuyện','ong ông ung ưng','iêc iên iêp','iêng iêm yên','iêt iêu yêu','Ôn tập và kể chuyện','uôi uôm','uôc uôt','uôn uông','ươi ươu','Ôn tập và kể chuyện','ươc ươt','ươm ươp','ươn ương','oa oe','Ôn tập và kể chuyện','oan oăn oat oăt','oai uê uy','uân uât','uyên uyêt','Ôn tập và kể chuyện','Ôn tập','Ôn tập','Ôn tập','Tôi và các bạn','Mái ấm gia đình','Mái trường mến yêu','Điều em cần biết','Bài học từ cuộc sống','Thiên nhiên kì thú','Thế giới trong mắt em','Đất nước và con người'],
 ch:[['Tập 1 – Âm và chữ',1,30],['Tập 1 – Vần',31,80],['Tập 1 – Ôn tập',81,83],['Tập 2 – Các chủ đề',84,91]]};
GR.en1={n:1,subj:'en',files:['cauhoi-en1.js'],tag:'Global Success 1 · 16 Units · Chữ cái, từ vựng qua tranh, mẫu câu – có giọng đọc tiếng Anh',
 bai:['In the school playground','In the dining room','At the street market','In the bedroom','At the fish and chip shop','In the classroom','In the garden','In the park','In the shop','At the zoo','At the bus stop','At the lake','In the school canteen','In the toy shop','At the football match','At home'],
 bn:['Unit 1','Unit 2','Unit 3','Unit 4','Unit 5','Unit 6','Unit 7','Unit 8','Unit 9','Unit 10','Unit 11','Unit 12','Unit 13','Unit 14','Unit 15','Unit 16'],
 ch:[['Units 1–4',1,4],['Units 5–8',5,8],['Units 9–12',9,12],['Units 13–16',13,16]]};
GR.en2={n:2,subj:'en',files:['cauhoi-en2.js'],tag:'Global Success 2 · 16 Units · Âm, từ vựng qua tranh, mẫu câu – có giọng đọc tiếng Anh',
 bai:['At my birthday party','In the backyard','At the seaside','In the countryside','In the classroom','On the farm','In the kitchen','In the village','In the grocery store','At the zoo','In the playground','At the café','In the maths class','At home','In the clothes shop','At the campsite'],
 bn:['Unit 1','Unit 2','Unit 3','Unit 4','Unit 5','Unit 6','Unit 7','Unit 8','Unit 9','Unit 10','Unit 11','Unit 12','Unit 13','Unit 14','Unit 15','Unit 16'],
 ch:[['Units 1–4',1,4],['Units 5–8',5,8],['Units 9–12',9,12],['Units 13–16',13,16]]};
/* Tự nhiên và xã hội 3, Khoa học 4, 5 (Kết nối tri thức) */
GR.xh2={n:2,subj:'kh',files:['cauhoi-xh2.js'],tag:'Gia đình · Trường học · Cộng đồng địa phương · Thực vật, động vật · Cơ quan vận động, hô hấp, bài tiết · Các mùa, thiên tai',
 bai:['Các thế hệ trong gia đình','Nghề nghiệp của người lớn trong gia đình','Phòng tránh ngộ độc khi ở nhà','Giữ sạch nhà ở','Ôn tập chủ đề Gia đình','Chào đón ngày khai giảng','Ngày hội đọc sách của chúng em','An toàn khi ở trường','Giữ vệ sinh trường học','Ôn tập chủ đề Trường học','Hoạt động mua bán hàng hoá','Thực hành mua bán hàng hoá','Hoạt động giao thông','Cùng tham gia giao thông','Ôn tập chủ đề Cộng đồng địa phương','Thực vật sống ở đâu?','Động vật sống ở đâu?','Cần làm gì để bảo vệ môi trường sống của thực vật và động vật?','Thực vật và động vật quanh em','Ôn tập chủ đề Thực vật và động vật','Tìm hiểu cơ quan vận động','Chăm sóc, bảo vệ cơ quan vận động','Tìm hiểu cơ quan hô hấp','Chăm sóc, bảo vệ cơ quan hô hấp','Tìm hiểu cơ quan bài tiết nước tiểu','Chăm sóc, bảo vệ cơ quan bài tiết nước tiểu','Ôn tập chủ đề Con người và sức khoẻ','Các mùa trong năm','Một số thiên tai thường gặp','Luyện tập ứng phó với thiên tai','Ôn tập chủ đề Trái Đất và bầu trời'],
 ch:[['Chủ đề 1. Gia đình',1,5],['Chủ đề 2. Trường học',6,10],['Chủ đề 3. Cộng đồng địa phương',11,15],['Chủ đề 4. Thực vật và động vật',16,20],['Chủ đề 5. Con người và sức khoẻ',21,27],['Chủ đề 6. Trái Đất và bầu trời',28,31]]};
GR.xh3={n:3,subj:'kh',files:['cauhoi-xh3.js'],tag:'Gia đình · Trường học · Cộng đồng địa phương · Thực vật, động vật · Con người và sức khoẻ · Trái Đất và bầu trời',
 bai:['Họ hàng và những ngày kỉ niệm của gia đình','Phòng tránh hoả hoạn khi ở nhà','Vệ sinh xung quanh nhà','Ôn tập chủ đề Gia đình','Hoạt động kết nối với cộng đồng','Truyền thống trường em','Giữ an toàn và vệ sinh ở trường','Ôn tập chủ đề Trường học','Hoạt động sản xuất nông nghiệp','Hoạt động sản xuất thủ công và công nghiệp','Di tích lịch sử – văn hoá và cảnh quan thiên nhiên','Ôn tập chủ đề Cộng đồng địa phương','Một số bộ phận của thực vật','Chức năng một số bộ phận của thực vật','Một số bộ phận của động vật và chức năng của chúng','Sử dụng hợp lí thực vật và động vật','Ôn tập chủ đề Thực vật và động vật','Cơ quan tiêu hoá','Chăm sóc và bảo vệ cơ quan tiêu hoá','Cơ quan tuần hoàn','Chăm sóc và bảo vệ cơ quan tuần hoàn','Cơ quan thần kinh','Chăm sóc và bảo vệ cơ quan thần kinh','Thu thập thông tin về các chất và hoạt động có hại cho sức khoẻ','Ôn tập chủ đề Con người và sức khoẻ','Xác định các phương trong không gian','Trái Đất và các đới khí hậu','Bề mặt Trái Đất','Mặt Trời, Trái Đất, Mặt Trăng','Ôn tập chủ đề Trái Đất và bầu trời'],
 ch:[['Chủ đề 1. Gia đình',1,4],['Chủ đề 2. Trường học',5,8],['Chủ đề 3. Cộng đồng địa phương',9,12],['Chủ đề 4. Thực vật và động vật',13,17],['Chủ đề 5. Con người và sức khoẻ',18,25],['Chủ đề 6. Trái Đất và bầu trời',26,30]]};
GR.kh4={n:4,subj:'kh',files:['cauhoi-kh4.js'],tag:'Nước, không khí · Ánh sáng, âm thanh, nhiệt · Thực vật, động vật · Nấm · Dinh dưỡng · Chuỗi thức ăn',
 bai:['Tính chất của nước và nước với cuộc sống','Sự chuyển thể của nước và vòng tuần hoàn của nước trong tự nhiên','Sự ô nhiễm và bảo vệ nguồn nước. Một số cách làm sạch nước','Không khí có ở đâu? Tính chất và thành phần của không khí','Vai trò của không khí và bảo vệ bầu không khí trong lành','Gió, bão và phòng chống bão','Ôn tập chủ đề Chất','Ánh sáng và sự truyền ánh sáng','Vai trò của ánh sáng','Âm thanh và sự truyền âm thanh','Âm thanh trong cuộc sống','Nhiệt độ và sự truyền nhiệt','Vật dẫn nhiệt tốt, vật dẫn nhiệt kém','Ôn tập chủ đề Năng lượng','Thực vật cần gì để sống?','Động vật cần gì để sống?','Chăm sóc cây trồng, vật nuôi','Ôn tập chủ đề Thực vật và động vật','Đặc điểm chung của nấm','Nấm ăn và nấm trong chế biến thực phẩm','Nấm gây hỏng thực phẩm và nấm độc','Ôn tập chủ đề Nấm','Vai trò của chất dinh dưỡng đối với cơ thể','Chế độ ăn uống cân bằng','Một số bệnh liên quan đến dinh dưỡng','Thực phẩm an toàn','Phòng tránh đuối nước','Ôn tập chủ đề Con người và sức khoẻ','Chuỗi thức ăn trong tự nhiên','Vai trò của thực vật trong chuỗi thức ăn','Ôn tập chủ đề Sinh vật và môi trường'],
 ch:[['Chủ đề 1. Chất',1,7],['Chủ đề 2. Năng lượng',8,14],['Chủ đề 3. Thực vật và động vật',15,18],['Chủ đề 4. Nấm',19,22],['Chủ đề 5. Con người và sức khoẻ',23,28],['Chủ đề 6. Sinh vật và môi trường',29,31]]};
GR.kh5={n:5,subj:'kh',files:['cauhoi-kh5.js'],tag:'Đất, hỗn hợp, dung dịch · Năng lượng, mạch điện · Sinh sản · Vi khuẩn · Tuổi dậy thì · Môi trường',
 bai:['Thành phần và vai trò của đất đối với cây trồng','Ô nhiễm, xói mòn đất và bảo vệ môi trường đất','Hỗn hợp và dung dịch','Đặc điểm của chất ở trạng thái rắn, lỏng, khí. Sự biến đổi trạng thái của chất','Sự biến đổi hoá học của chất','Ôn tập chủ đề Chất','Vai trò của năng lượng','Sử dụng năng lượng điện','Mạch điện đơn giản. Vật dẫn điện và vật cách điện','Năng lượng chất đốt','Sử dụng năng lượng mặt trời, năng lượng gió, năng lượng nước chảy','Ôn tập chủ đề Năng lượng','Sinh sản của thực vật có hoa','Sự phát triển của cây con','Sinh sản của động vật','Vòng đời và sự phát triển của động vật','Ôn tập chủ đề Thực vật và động vật','Vi khuẩn xung quanh chúng ta','Vi khuẩn có ích trong chế biến thực phẩm','Vi khuẩn gây bệnh ở người và cách phòng tránh','Ôn tập chủ đề Vi khuẩn','Sự hình thành cơ thể người','Các giai đoạn phát triển chính của con người','Nam và nữ','Chăm sóc sức khoẻ tuổi dậy thì','Phòng tránh bị xâm hại','Ôn tập chủ đề Con người và sức khoẻ','Chức năng của môi trường đối với sinh vật','Tác động của con người và một số biện pháp bảo vệ môi trường','Ôn tập chủ đề Sinh vật và môi trường'],
 ch:[['Chủ đề 1. Chất',1,6],['Chủ đề 2. Năng lượng',7,12],['Chủ đề 3. Thực vật và động vật',13,17],['Chủ đề 4. Vi khuẩn',18,21],['Chủ đề 5. Con người và sức khoẻ',22,27],['Chủ đề 6. Sinh vật và môi trường',28,30]]};
/* Toán (Kết nối tri thức) – nhiều câu tính toán sinh số liệu, câu hình học có hình cắt từ sách */
GR.to2={n:2,subj:'to',files:['cauhoi-to2.js'],tag:'Cộng, trừ trong phạm vi 20, 100, 1 000 · Bảng nhân, bảng chia 2 và 5 · Ki-lô-gam, lít · Hình phẳng, hình khối · Ngày, giờ, tháng · Tiền Việt Nam',
 bai:['Ôn tập các số đến 100','Tia số. Số liền trước, số liền sau','Các thành phần của phép cộng, phép trừ','Hơn, kém nhau bao nhiêu','Ôn tập phép cộng, phép trừ (không nhớ) trong phạm vi 100','Luyện tập chung','Phép cộng (qua 10) trong phạm vi 20','Bảng cộng (qua 10)','Bài toán về thêm, bớt một số đơn vị','Luyện tập chung','Phép trừ (qua 10) trong phạm vi 20','Bảng trừ (qua 10)','Bài toán về nhiều hơn, ít hơn một số đơn vị','Luyện tập chung','Ki-lô-gam','Lít','Thực hành và trải nghiệm với các đơn vị ki-lô-gam, lít','Luyện tập chung','Phép cộng (có nhớ) số có hai chữ số với số có một chữ số','Phép cộng (có nhớ) số có hai chữ số với số có hai chữ số','Luyện tập chung','Phép trừ (có nhớ) số có hai chữ số cho số có một chữ số','Phép trừ (có nhớ) số có hai chữ số cho số có hai chữ số','Luyện tập chung','Điểm, đoạn thẳng, đường thẳng, đường cong, ba điểm thẳng hàng','Đường gấp khúc. Hình tứ giác','Thực hành gấp, cắt, ghép, xếp hình. Vẽ đoạn thẳng','Luyện tập chung','Ngày – giờ, giờ – phút','Ngày – tháng','Thực hành và trải nghiệm xem đồng hồ, xem lịch','Luyện tập chung','Ôn tập phép cộng, phép trừ trong phạm vi 20, 100','Ôn tập hình phẳng','Ôn tập đo lường','Ôn tập chung','Phép nhân','Thừa số, tích','Bảng nhân 2','Bảng nhân 5','Phép chia','Số bị chia, số chia, thương','Bảng chia 2','Bảng chia 5','Luyện tập chung','Khối trụ, khối cầu','Luyện tập chung','Đơn vị, chục, trăm, nghìn','Các số tròn trăm, tròn chục','So sánh các số tròn trăm, tròn chục','Số có ba chữ số','Viết số thành tổng các trăm, chục, đơn vị','So sánh các số có ba chữ số','Luyện tập chung','Đề-xi-mét. Mét. Ki-lô-mét','Giới thiệu tiền Việt Nam','Thực hành và trải nghiệm đo độ dài','Luyện tập chung','Phép cộng (không nhớ) trong phạm vi 1 000','Phép cộng (có nhớ) trong phạm vi 1 000','Phép trừ (không nhớ) trong phạm vi 1 000','Phép trừ (có nhớ) trong phạm vi 1 000','Luyện tập chung','Thu thập, phân loại, kiểm đếm số liệu','Biểu đồ tranh','Chắc chắn, có thể, không thể','Thực hành và trải nghiệm thu thập, phân loại, kiểm đếm số liệu','Ôn tập các số trong phạm vi 1 000','Ôn tập phép cộng, phép trừ trong phạm vi 100','Ôn tập phép cộng, phép trừ trong phạm vi 1 000','Ôn tập phép nhân, phép chia','Ôn tập hình học','Ôn tập đo lường','Ôn tập kiểm đếm số liệu và lựa chọn khả năng','Ôn tập chung'],
 ch:[['Chủ đề 1. Ôn tập và bổ sung',1,6],['Chủ đề 2. Phép cộng, phép trừ trong phạm vi 20',7,14],['Chủ đề 3. Làm quen với khối lượng, dung tích',15,18],['Chủ đề 4. Phép cộng, phép trừ (có nhớ) trong phạm vi 100',19,24],['Chủ đề 5. Làm quen với hình phẳng',25,28],['Chủ đề 6. Ngày – giờ, giờ – phút, ngày – tháng',29,32],['Chủ đề 7. Ôn tập học kì 1',33,36],['Chủ đề 8. Phép nhân, phép chia',37,45],['Chủ đề 9. Làm quen với hình khối',46,47],['Chủ đề 10. Các số trong phạm vi 1 000',48,54],['Chủ đề 11. Độ dài và đơn vị đo độ dài. Tiền Việt Nam',55,58],['Chủ đề 12. Phép cộng, phép trừ trong phạm vi 1 000',59,63],['Chủ đề 13. Làm quen với yếu tố thống kê, xác suất',64,67],['Chủ đề 14. Ôn tập cuối năm',68,75]]};
GR.to3={n:3,subj:'to',files:['cauhoi-to3.js'],tag:'Bảng nhân, bảng chia · Số đến 100 000 · Chu vi, diện tích · Đồng hồ, tiền Việt Nam · Bảng số liệu',
 bai:['Ôn tập các số đến 1 000','Ôn tập phép cộng, phép trừ trong phạm vi 1 000','Tìm thành phần trong phép cộng, phép trừ','Ôn tập bảng nhân 2; 5, bảng chia 2; 5','Bảng nhân 3, bảng chia 3','Bảng nhân 4, bảng chia 4','Ôn tập hình học và đo lường','Luyện tập chung','Bảng nhân 6, bảng chia 6','Bảng nhân 7, bảng chia 7','Bảng nhân 8, bảng chia 8','Bảng nhân 9, bảng chia 9','Tìm thành phần trong phép nhân, phép chia','Một phần mấy','Luyện tập chung','Điểm ở giữa, trung điểm của đoạn thẳng','Hình tròn. Tâm, bán kính, đường kính của hình tròn','Góc, góc vuông, góc không vuông','Hình tam giác, hình tứ giác. Hình chữ nhật, hình vuông','Thực hành vẽ góc vuông, vẽ đường tròn, hình vuông, hình chữ nhật và vẽ trang trí','Khối lập phương, khối hộp chữ nhật','Luyện tập chung','Nhân số có hai chữ số với số có một chữ số','Gấp một số lên một số lần','Phép chia hết, phép chia có dư','Chia số có hai chữ số cho số có một chữ số','Giảm một số đi một số lần','Bài toán giải bằng hai bước tính','Luyện tập chung','Mi-li-mét','Gam','Mi-li-lít','Nhiệt độ. Đơn vị đo nhiệt độ','Thực hành và trải nghiệm với các đơn vị mi-li-mét, gam, mi-li-lít, độ C','Luyện tập chung','Nhân số có ba chữ số với số có một chữ số','Chia số có ba chữ số cho số có một chữ số','Biểu thức số. Tính giá trị của biểu thức số','So sánh số lớn gấp mấy lần số bé','Luyện tập chung','Ôn tập phép nhân, phép chia trong phạm vi 100, 1 000','Ôn tập biểu thức số','Ôn tập hình học và đo lường','Ôn tập chung','Các số có bốn chữ số. Số 10 000','So sánh các số trong phạm vi 10 000','Làm quen với chữ số La Mã','Làm tròn số đến hàng chục, hàng trăm','Luyện tập chung','Chu vi hình tam giác, hình tứ giác, hình chữ nhật, hình vuông','Diện tích của một hình. Xăng-ti-mét vuông','Diện tích hình chữ nhật, diện tích hình vuông','Luyện tập chung','Phép cộng trong phạm vi 10 000','Phép trừ trong phạm vi 10 000','Nhân số có bốn chữ số với số có một chữ số','Chia số có bốn chữ số cho số có một chữ số','Luyện tập chung','Các số có năm chữ số. Số 100 000','So sánh các số trong phạm vi 100 000','Làm tròn số đến hàng nghìn, hàng chục nghìn','Luyện tập chung','Phép cộng trong phạm vi 100 000','Phép trừ trong phạm vi 100 000','Luyện tập chung','Xem đồng hồ. Tháng – năm','Thực hành xem đồng hồ, xem lịch','Tiền Việt Nam','Luyện tập chung','Nhân số có năm chữ số với số có một chữ số','Chia số có năm chữ số cho số có một chữ số','Luyện tập chung','Thu thập, phân loại, ghi chép số liệu. Bảng số liệu','Khả năng xảy ra của một sự kiện','Thực hành và trải nghiệm thu thập, phân loại, ghi chép số liệu, đọc bảng số liệu','Ôn tập các số trong phạm vi 10 000, 100 000','Ôn tập phép cộng, phép trừ trong phạm vi 100 000','Ôn tập phép nhân, phép chia trong phạm vi 100 000','Ôn tập hình học và đo lường','Ôn tập bảng số liệu, khả năng xảy ra của một sự kiện','Ôn tập chung'],
 ch:[['Chủ đề 1. Ôn tập và bổ sung',1,8],['Chủ đề 2. Bảng nhân, bảng chia',9,15],['Chủ đề 3. Làm quen với hình phẳng, hình khối',16,22],['Chủ đề 4. Phép nhân, phép chia trong phạm vi 100',23,29],['Chủ đề 5. Một số đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ',30,35],['Chủ đề 6. Phép nhân, phép chia trong phạm vi 1 000',36,40],['Chủ đề 7. Ôn tập học kì 1',41,44],['Chủ đề 8. Các số đến 10 000',45,49],['Chủ đề 9. Chu vi, diện tích một số hình phẳng',50,53],['Chủ đề 10. Cộng, trừ, nhân, chia trong phạm vi 10 000',54,58],['Chủ đề 11. Các số đến 100 000',59,62],['Chủ đề 12. Cộng, trừ trong phạm vi 100 000',63,65],['Chủ đề 13. Xem đồng hồ. Tháng – năm. Tiền Việt Nam',66,69],['Chủ đề 14. Nhân, chia trong phạm vi 100 000',70,72],['Chủ đề 15. Làm quen với yếu tố thống kê, xác suất',73,75],['Chủ đề 16. Ôn tập cuối năm',76,81]]};
GR.to4={n:4,subj:'to',files:['cauhoi-to4.js'],tag:'Số có nhiều chữ số · Góc, đường vuông góc, song song · Nhân, chia · Phân số · Biểu đồ cột',
 bai:['Ôn tập các số đến 100 000','Ôn tập các phép tính trong phạm vi 100 000','Số chẵn, số lẻ','Biểu thức chứa chữ','Giải bài toán có ba bước tính','Luyện tập chung','Đo góc, đơn vị đo góc','Góc nhọn, góc tù, góc bẹt','Luyện tập chung','Số có sáu chữ số. Số 1 000 000','Hàng và lớp','Các số trong phạm vi lớp triệu','Làm tròn số đến hàng trăm nghìn','So sánh các số có nhiều chữ số','Làm quen với dãy số tự nhiên','Luyện tập chung','Yến, tạ, tấn','Đề-xi-mét vuông, mét vuông, mi-li-mét vuông','Giây, thế kỉ','Thực hành và trải nghiệm sử dụng một số đơn vị đo đại lượng','Luyện tập chung','Phép cộng các số có nhiều chữ số','Phép trừ các số có nhiều chữ số','Tính chất giao hoán và kết hợp của phép cộng','Tìm hai số biết tổng và hiệu của hai số đó','Luyện tập chung','Hai đường thẳng vuông góc','Thực hành và trải nghiệm vẽ hai đường thẳng vuông góc','Hai đường thẳng song song','Thực hành và trải nghiệm vẽ hai đường thẳng song song','Hình bình hành, hình thoi','Luyện tập chung','Ôn tập các số đến lớp triệu','Ôn tập phép cộng, phép trừ','Ôn tập hình học','Ôn tập đo lường','Ôn tập chung','Nhân với số có một chữ số','Chia cho số có một chữ số','Tính chất giao hoán và kết hợp của phép nhân','Nhân, chia với 10, 100, 1 000, …','Tính chất phân phối của phép nhân đối với phép cộng','Nhân với số có hai chữ số','Chia cho số có hai chữ số','Thực hành và trải nghiệm ước lượng trong tính toán','Tìm số trung bình cộng','Bài toán liên quan đến rút về đơn vị','Luyện tập chung','Dãy số liệu thống kê','Biểu đồ cột','Số lần xuất hiện của một sự kiện','Luyện tập chung','Khái niệm phân số','Phân số và phép chia số tự nhiên','Tính chất cơ bản của phân số','Rút gọn phân số','Quy đồng mẫu số các phân số','So sánh phân số','Luyện tập chung','Phép cộng phân số','Phép trừ phân số','Luyện tập chung','Phép nhân phân số','Phép chia phân số','Tìm phân số của một số','Luyện tập chung','Ôn tập số tự nhiên','Ôn tập phép tính với số tự nhiên','Ôn tập phân số','Ôn tập phép tính với phân số','Ôn tập hình học và đo lường','Ôn tập một số yếu tố thống kê và xác suất','Ôn tập chung'],
 ch:[['Chủ đề 1. Ôn tập và bổ sung',1,6],['Chủ đề 2. Góc và đơn vị đo góc',7,9],['Chủ đề 3. Số có nhiều chữ số',10,16],['Chủ đề 4. Một số đơn vị đo đại lượng',17,21],['Chủ đề 5. Phép cộng và phép trừ',22,26],['Chủ đề 6. Đường thẳng vuông góc. Đường thẳng song song',27,32],['Chủ đề 7. Ôn tập học kì 1',33,37],['Chủ đề 8. Phép nhân và phép chia',38,48],['Chủ đề 9. Làm quen với yếu tố thống kê, xác suất',49,52],['Chủ đề 10. Phân số',53,59],['Chủ đề 11. Phép cộng, phép trừ phân số',60,62],['Chủ đề 12. Phép nhân, phép chia phân số',63,66],['Chủ đề 13. Ôn tập cuối năm',67,73]]};
GR.to5={n:5,subj:'to',files:['cauhoi-to5.js'],tag:'Phân số, số thập phân · Tỉ số phần trăm · Chu vi, diện tích, thể tích · Chuyển động đều · Thống kê',
 bai:['Ôn tập số tự nhiên','Ôn tập các phép tính với số tự nhiên','Ôn tập phân số','Phân số thập phân','Ôn tập các phép tính với phân số','Cộng, trừ hai phân số khác mẫu số','Hỗn số','Ôn tập hình học và đo lường','Luyện tập chung','Khái niệm số thập phân','So sánh các số thập phân','Viết số đo đại lượng dưới dạng số thập phân','Làm tròn số thập phân','Luyện tập chung','Ki-lô-mét vuông. Héc-ta','Các đơn vị đo diện tích','Thực hành và trải nghiệm với một số đơn vị đo đại lượng','Luyện tập chung','Phép cộng số thập phân','Phép trừ số thập phân','Phép nhân số thập phân','Phép chia số thập phân','Nhân, chia số thập phân với 10; 100; 1 000; … hoặc với 0,1; 0,01; 0,001; …','Luyện tập chung','Hình tam giác. Diện tích hình tam giác','Hình thang. Diện tích hình thang','Đường tròn. Chu vi và diện tích hình tròn','Thực hành và trải nghiệm đo, vẽ, lắp ghép, tạo hình','Luyện tập chung','Ôn tập số thập phân','Ôn tập các phép tính với số thập phân','Ôn tập một số hình phẳng','Ôn tập diện tích, chu vi một số hình phẳng','Ôn tập đo lường','Ôn tập chung','Tỉ số. Tỉ số phần trăm','Tỉ lệ bản đồ và ứng dụng','Tìm hai số khi biết tổng và tỉ số của hai số đó','Tìm hai số khi biết hiệu và tỉ số của hai số đó','Tìm tỉ số phần trăm của hai số','Tìm giá trị phần trăm của một số','Máy tính cầm tay','Thực hành và trải nghiệm sử dụng máy tính cầm tay','Luyện tập chung','Thể tích của một hình','Xăng-ti-mét khối. Đề-xi-mét khối','Mét khối','Luyện tập chung','Hình khai triển của hình lập phương, hình hộp chữ nhật và hình trụ','Diện tích xung quanh và diện tích toàn phần của hình hộp chữ nhật','Diện tích xung quanh và diện tích toàn phần của hình lập phương','Thể tích của hình hộp chữ nhật','Thể tích của hình lập phương','Thực hành tính toán và ước lượng thể tích một số hình khối','Luyện tập chung','Các đơn vị đo thời gian','Cộng, trừ số đo thời gian','Nhân, chia số đo thời gian với một số','Vận tốc của một chuyển động đều','Quãng đường, thời gian của một chuyển động đều','Thực hành tính toán và ước lượng về vận tốc, quãng đường, thời gian trong chuyển động đều','Luyện tập chung','Thu thập, phân loại, sắp xếp các số liệu','Biểu đồ hình quạt tròn','Tỉ số của số lần lặp lại một sự kiện so với tổng số lần thực hiện','Thực hành và trải nghiệm thu thập, phân tích, biểu diễn các số liệu thống kê','Luyện tập chung','Ôn tập số tự nhiên, phân số, số thập phân','Ôn tập các phép tính với số tự nhiên, phân số, số thập phân','Ôn tập tỉ số, tỉ số phần trăm','Ôn tập hình học','Ôn tập đo lường','Ôn tập toán chuyển động đều','Ôn tập một số yếu tố thống kê và xác suất','Ôn tập chung'],
 ch:[['Chủ đề 1. Ôn tập và bổ sung',1,9],['Chủ đề 2. Số thập phân',10,14],['Chủ đề 3. Một số đơn vị đo diện tích',15,18],['Chủ đề 4. Các phép tính với số thập phân',19,24],['Chủ đề 5. Một số hình phẳng. Chu vi và diện tích',25,29],['Chủ đề 6. Ôn tập học kì 1',30,35],['Chủ đề 7. Tỉ số và các bài toán liên quan',36,44],['Chủ đề 8. Thể tích. Đơn vị đo thể tích',45,48],['Chủ đề 9. Diện tích và thể tích của một số hình khối',49,55],['Chủ đề 10. Số đo thời gian. Vận tốc. Chuyển động đều',56,62],['Chủ đề 11. Một số yếu tố thống kê và xác suất',63,67],['Chủ đề 12. Ôn tập cuối năm',68,75]]};
GR.to6={n:6,subj:'to',files:['cauhoi-to6.js'],tag:'Số tự nhiên, số nguyên, phân số, số thập phân · Hình học trực quan · Thống kê, xác suất',
 bai:['Tập hợp','Cách ghi số tự nhiên','Thứ tự trong tập hợp các số tự nhiên','Phép cộng và phép trừ số tự nhiên','Phép nhân và phép chia số tự nhiên','Luỹ thừa với số mũ tự nhiên','Thứ tự thực hiện các phép tính','Quan hệ chia hết và tính chất','Dấu hiệu chia hết','Số nguyên tố','Ước chung. Ước chung lớn nhất','Bội chung. Bội chung nhỏ nhất','Tập hợp các số nguyên','Phép cộng và phép trừ số nguyên','Quy tắc dấu ngoặc','Phép nhân số nguyên','Phép chia hết. Ước và bội của một số nguyên','Hình tam giác đều. Hình vuông. Hình lục giác đều','Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân','Chu vi và diện tích của một số tứ giác đã học','Hình có trục đối xứng','Hình có tâm đối xứng','Mở rộng khái niệm phân số. Phân số bằng nhau','So sánh phân số. Hỗn số dương','Phép cộng và phép trừ phân số','Phép nhân và phép chia phân số','Hai bài toán về phân số','Số thập phân','Tính toán với số thập phân','Làm tròn và ước lượng','Một số bài toán về tỉ số và tỉ số phần trăm','Điểm và đường thẳng','Điểm nằm giữa hai điểm. Tia','Đoạn thẳng. Độ dài đoạn thẳng','Trung điểm của đoạn thẳng','Góc','Số đo góc','Dữ liệu và thu thập dữ liệu','Bảng thống kê và biểu đồ tranh','Biểu đồ cột','Biểu đồ cột kép','Kết quả có thể và sự kiện trong trò chơi, thí nghiệm','Xác suất thực nghiệm'],
 ch:[['Chương I. Tập hợp các số tự nhiên',1,7],['Chương II. Tính chia hết trong tập hợp các số tự nhiên',8,12],['Chương III. Số nguyên',13,17],['Chương IV. Một số hình phẳng trong thực tiễn',18,20],['Chương V. Tính đối xứng của hình phẳng trong tự nhiên',21,22],['Chương VI. Phân số',23,27],['Chương VII. Số thập phân',28,31],['Chương VIII. Những hình hình học cơ bản',32,37],['Chương IX. Dữ liệu và xác suất thực nghiệm',38,43]]};
GR.to7={n:7,subj:'to',files:['cauhoi-to7.js'],tag:'Số hữu tỉ, số thực · Góc, tam giác bằng nhau · Tỉ lệ thức, đa thức · Dữ liệu, xác suất · Hình khối',
 bai:['Tập hợp các số hữu tỉ','Cộng, trừ, nhân, chia số hữu tỉ','Luỹ thừa với số mũ tự nhiên của một số hữu tỉ','Thứ tự thực hiện các phép tính. Quy tắc chuyển vế','Làm quen với số thập phân vô hạn tuần hoàn','Số vô tỉ. Căn bậc hai số học','Tập hợp các số thực','Góc ở vị trí đặc biệt. Tia phân giác của một góc','Hai đường thẳng song song và dấu hiệu nhận biết','Tiên đề Euclid. Tính chất của hai đường thẳng song song','Định lí và chứng minh định lí','Tổng các góc trong một tam giác','Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác','Trường hợp bằng nhau thứ hai và thứ ba của tam giác','Các trường hợp bằng nhau của tam giác vuông','Tam giác cân. Đường trung trực của đoạn thẳng','Thu thập và phân loại dữ liệu','Biểu đồ hình quạt tròn','Biểu đồ đoạn thẳng','Tỉ lệ thức','Tính chất của dãy tỉ số bằng nhau','Đại lượng tỉ lệ thuận','Đại lượng tỉ lệ nghịch','Biểu thức đại số','Đa thức một biến','Phép cộng và phép trừ đa thức một biến','Phép nhân đa thức một biến','Phép chia đa thức một biến','Làm quen với biến cố','Làm quen với xác suất của biến cố','Quan hệ giữa góc và cạnh đối diện trong một tam giác','Quan hệ giữa đường vuông góc và đường xiên','Quan hệ giữa ba cạnh của một tam giác','Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác','Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác','Hình hộp chữ nhật và hình lập phương','Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác'],
 ch:[['Chương I. Số hữu tỉ',1,4],['Chương II. Số thực',5,7],['Chương III. Góc và đường thẳng song song',8,11],['Chương IV. Tam giác bằng nhau',12,16],['Chương V. Thu thập và biểu diễn dữ liệu',17,19],['Chương VI. Tỉ lệ thức và đại lượng tỉ lệ',20,23],['Chương VII. Biểu thức đại số và đa thức một biến',24,28],['Chương VIII. Làm quen với biến cố và xác suất của biến cố',29,30],['Chương IX. Quan hệ giữa các yếu tố trong một tam giác',31,35],['Chương X. Một số hình khối trong thực tiễn',36,37]]};
GR.to8={n:8,subj:'to',files:['cauhoi-to8.js'],tag:'Đa thức, hằng đẳng thức · Tứ giác, Thalès · Phân thức, phương trình, hàm số · Đồng dạng, Pythagore · Xác suất',
 bai:['Đơn thức','Đa thức','Phép cộng và phép trừ đa thức','Phép nhân đa thức','Phép chia đa thức cho đơn thức','Hiệu hai bình phương. Bình phương của một tổng hay một hiệu','Lập phương của một tổng. Lập phương của một hiệu','Tổng và hiệu hai lập phương','Phân tích đa thức thành nhân tử','Tứ giác','Hình thang cân','Hình bình hành','Hình chữ nhật','Hình thoi và hình vuông','Định lí Thalès trong tam giác','Đường trung bình của tam giác','Tính chất đường phân giác của tam giác','Thu thập và phân loại dữ liệu','Biểu diễn dữ liệu bằng bảng, biểu đồ','Phân tích số liệu thống kê dựa vào biểu đồ','Phân thức đại số','Tính chất cơ bản của phân thức đại số','Phép cộng và phép trừ phân thức đại số','Phép nhân và phép chia phân thức đại số','Phương trình bậc nhất một ẩn','Giải bài toán bằng cách lập phương trình','Khái niệm hàm số và đồ thị của hàm số','Hàm số bậc nhất và đồ thị của hàm số bậc nhất','Hệ số góc của đường thẳng','Kết quả có thể và kết quả thuận lợi','Cách tính xác suất của biến cố bằng tỉ số','Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng','Hai tam giác đồng dạng','Ba trường hợp đồng dạng của hai tam giác','Định lí Pythagore và ứng dụng','Các trường hợp đồng dạng của hai tam giác vuông','Hình đồng dạng','Hình chóp tam giác đều','Hình chóp tứ giác đều'],
 ch:[['Chương I. Đa thức',1,5],['Chương II. Hằng đẳng thức đáng nhớ và ứng dụng',6,9],['Chương III. Tứ giác',10,14],['Chương IV. Định lí Thalès',15,17],['Chương V. Dữ liệu và biểu đồ',18,20],['Chương VI. Phân thức đại số',21,24],['Chương VII. Phương trình bậc nhất và hàm số bậc nhất',25,29],['Chương VIII. Mở đầu về tính xác suất của biến cố',30,32],['Chương IX. Tam giác đồng dạng',33,37],['Chương X. Một số hình khối trong thực tiễn',38,39]]};
GR.to9={n:9,subj:'to',files:['cauhoi-to9.js'],tag:'Hệ phương trình, bất phương trình · Căn thức · Lượng giác, đường tròn · Phương trình bậc hai · Tần số, xác suất · Trụ, nón, cầu',
 bai:['Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn','Giải hệ hai phương trình bậc nhất hai ẩn','Giải bài toán bằng cách lập hệ phương trình','Phương trình quy về phương trình bậc nhất một ẩn','Bất đẳng thức và tính chất','Bất phương trình bậc nhất một ẩn','Căn bậc hai và căn thức bậc hai','Khai căn bậc hai với phép nhân và phép chia','Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai','Căn bậc ba và căn thức bậc ba','Tỉ số lượng giác của góc nhọn','Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng','Mở đầu về đường tròn','Cung và dây của một đường tròn','Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên','Vị trí tương đối của đường thẳng và đường tròn','Vị trí tương đối của hai đường tròn','Hàm số y = ax² (a ≠ 0)','Phương trình bậc hai một ẩn','Định lí Viète và ứng dụng','Giải bài toán bằng cách lập phương trình','Bảng tần số và biểu đồ tần số','Bảng tần số tương đối và biểu đồ tần số tương đối','Bảng tần số, tần số tương đối ghép nhóm và biểu đồ','Phép thử ngẫu nhiên và không gian mẫu','Xác suất của biến cố liên quan tới phép thử','Góc nội tiếp','Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác','Tứ giác nội tiếp','Đa giác đều','Hình trụ và hình nón','Hình cầu'],
 ch:[['Chương I. Phương trình và hệ hai phương trình bậc nhất hai ẩn',1,3],['Chương II. Phương trình và bất phương trình bậc nhất một ẩn',4,6],['Chương III. Căn bậc hai và căn bậc ba',7,10],['Chương IV. Hệ thức lượng trong tam giác vuông',11,12],['Chương V. Đường tròn',13,17],['Chương VI. Hàm số y = ax². Phương trình bậc hai một ẩn',18,21],['Chương VII. Tần số và tần số tương đối',22,24],['Chương VIII. Xác suất của biến cố trong một số mô hình xác suất đơn giản',25,26],['Chương IX. Đường tròn ngoại tiếp và đường tròn nội tiếp',27,30],['Chương X. Một số hình khối trong thực tiễn',31,32]]};
/* Công nghệ (Kết nối tri thức) – câu hỏi có hình cắt từ sách giáo khoa (trường im) */
GR.cn6={n:6,subj:'cn',files:['cauhoi-cn6.js'],tag:'Nhà ở · Thực phẩm và dinh dưỡng · Trang phục, thời trang · Đồ dùng điện',
 bai:['Khái quát về nhà ở','Xây dựng nhà ở','Ngôi nhà thông minh','Thực phẩm và dinh dưỡng','Phương pháp bảo quản và chế biến thực phẩm','Dự án: Bữa ăn kết nối yêu thương','Trang phục trong đời sống','Sử dụng và bảo quản trang phục','Thời trang','Khái quát về đồ dùng điện trong gia đình','Đèn điện','Nồi cơm điện','Bếp hồng ngoại','Dự án: An toàn và tiết kiệm điện trong gia đình'],
 ch:[['Chương I. Nhà ở',1,3],['Chương II. Bảo quản và chế biến thực phẩm',4,6],['Chương III. Trang phục và thời trang',7,9],['Chương IV. Đồ dùng điện trong gia đình',10,14]]};
GR.cn7={n:7,subj:'cn',files:['cauhoi-cn7.js'],tag:'Trồng trọt · Lâm nghiệp · Chăn nuôi · Thuỷ sản',
 bai:['Giới thiệu về trồng trọt','Làm đất trồng cây','Gieo trồng, chăm sóc và phòng trừ sâu, bệnh cho cây trồng','Thu hoạch sản phẩm trồng trọt','Nhân giống vô tính cây trồng','Dự án trồng rau an toàn','Giới thiệu về rừng','Trồng, chăm sóc và bảo vệ rừng','Giới thiệu về chăn nuôi','Nuôi dưỡng và chăm sóc vật nuôi','Phòng và trị bệnh cho vật nuôi','Chăn nuôi gà thịt trong nông hộ','Thực hành: Lập kế hoạch nuôi vật nuôi trong gia đình','Giới thiệu về thuỷ sản','Nuôi cá ao','Thực hành: Lập kế hoạch nuôi cá cảnh'],
 ch:[['Chương I. Trồng trọt',1,6],['Chương II. Lâm nghiệp',7,8],['Chương III. Chăn nuôi',9,13],['Chương IV. Thuỷ sản',14,16]]};
GR.cn8={n:8,subj:'cn',files:['cauhoi-cn8.js'],tag:'Vẽ kĩ thuật · Cơ khí · An toàn điện · Kĩ thuật điện · Thiết kế kĩ thuật',
 bai:['Một số tiêu chuẩn trình bày bản vẽ kĩ thuật','Hình chiếu vuông góc','Bản vẽ chi tiết','Bản vẽ lắp','Bản vẽ nhà','Vật liệu cơ khí','Truyền và biến đổi chuyển động','Gia công cơ khí bằng tay','Ngành nghề trong lĩnh vực cơ khí','Dự án: Gia công chi tiết bằng dụng cụ cầm tay','Tai nạn điện','Biện pháp an toàn điện','Sơ cứu người bị tai nạn điện','Khái quát về mạch điện','Cảm biến và mô đun cảm biến','Mạch điện điều khiển sử dụng mô đun cảm biến','Ngành nghề trong lĩnh vực kĩ thuật điện','Giới thiệu về thiết kế kĩ thuật','Các bước cơ bản trong thiết kế kĩ thuật','Dự án: Thiết kế hệ thống tưới cây tự động'],
 ch:[['Chương I. Vẽ kĩ thuật',1,5],['Chương II. Cơ khí',6,10],['Chương III. An toàn điện',11,13],['Chương IV. Kĩ thuật điện',14,17],['Chương V. Thiết kế kĩ thuật',18,20]]};
GR.cn9={n:9,subj:'cn',files:['cauhoi-cn9.js'],tag:'Định hướng nghề nghiệp: nghề kĩ thuật, công nghệ · Hệ thống giáo dục · Thị trường lao động',
 bai:['Nghề nghiệp trong lĩnh vực kĩ thuật và công nghệ','Cơ cấu hệ thống giáo dục quốc dân','Thị trường lao động kĩ thuật, công nghệ tại Việt Nam','Quy trình lựa chọn nghề nghiệp','Dự án: Tự đánh giá mức độ phù hợp của bản thân với một số ngành nghề thuộc lĩnh vực kĩ thuật, công nghệ'],
 ch:[['Định hướng nghề nghiệp',1,5]]};
/* Tin học (Kết nối tri thức) – lớp 8, 9 có hai nhánh a/b */
GR.th5={n:5,subj:'th',files:['cauhoi-th5.js'],tag:'Máy tính và em · Mạng, Internet · Cây thư mục · Bản quyền thông tin · Soạn thảo văn bản · Phần mềm đồ hoạ · Lập trình Scratch',
 bai:['Em có thể làm gì với máy tính?','Tìm kiếm thông tin trên website','Tìm kiếm thông tin trong giải quyết vấn đề','Cây thư mục','Bản quyền nội dung thông tin','Định dạng kí tự và bố trí hình ảnh trong văn bản','Thực hành soạn thảo văn bản','Bài 8A. Làm quen với phần mềm đồ hoạ','Bài 9A. Sử dụng phần mềm đồ hoạ tạo sản phẩm số','Bài 8B. Làm sản phẩm thủ công theo video hướng dẫn','Bài 9B. Thực hành tạo đồ dùng gia đình theo video hướng dẫn','Cấu trúc tuần tự','Cấu trúc lặp','Thực hành sử dụng lệnh lặp','Cấu trúc rẽ nhánh','Sử dụng biến trong chương trình','Sử dụng biểu thức trong chương trình','Từ kịch bản đến chương trình'],
 ch:[['Học kì I',1,9],['Học kì II',10,18]]};
GR.th6={n:6,subj:'th',files:['cauhoi-th6.js'],tag:'Thông tin · Mạng, Internet · Thư điện tử · Soạn thảo văn bản · Thuật toán, Scratch',
 bai:['Thông tin và dữ liệu','Xử lí thông tin','Thông tin trong máy tính','Mạng máy tính','Internet','Mạng thông tin toàn cầu','Tìm kiếm thông tin trên Internet','Thư điện tử','An toàn thông tin trên Internet','Sơ đồ tư duy','Định dạng văn bản','Trình bày thông tin ở dạng bảng','Tìm kiếm và thay thế','Thực hành tổng hợp: Hoàn thiện sổ lưu niệm','Thuật toán','Các cấu trúc điều khiển','Chương trình máy tính'],
 ch:[['Học kì I',1,9],['Học kì II',10,17]]};
GR.th7={n:7,subj:'th',files:['cauhoi-th7.js'],tag:'Thiết bị vào – ra · Mạng xã hội · Bảng tính · Trình chiếu · Tìm kiếm, sắp xếp',
 bai:['Thiết bị vào – ra','Phần mềm máy tính','Quản lí dữ liệu trong máy tính','Mạng xã hội và một số kênh trao đổi thông tin trên Internet','Ứng xử trên mạng','Làm quen với phần mềm bảng tính','Tính toán tự động trên bảng tính','Công cụ hỗ trợ tính toán','Trình bày bảng tính','Hoàn thiện bảng tính','Tạo bài trình chiếu','Định dạng đối tượng trên trang chiếu','Thực hành tổng hợp: Hoàn thiện bài trình chiếu','Thuật toán tìm kiếm tuần tự','Thuật toán tìm kiếm nhị phân','Thuật toán sắp xếp'],
 ch:[['Học kì I',1,8],['Học kì II',9,16]]};
GR.th8={n:8,subj:'th',files:['cauhoi-th8.js'],tag:'Lược sử máy tính · Thông tin số · Địa chỉ ô, lọc, biểu đồ · Văn bản, trình chiếu / chỉnh sửa ảnh · Lập trình',
 bai:['Lược sử công cụ tính toán','Thông tin trong môi trường số','Thực hành: Khai thác thông tin số','Đạo đức và văn hoá trong sử dụng công nghệ kĩ thuật số','Sử dụng bảng tính giải quyết bài toán thực tế','Sắp xếp và lọc dữ liệu','Trực quan hoá dữ liệu','Làm việc với danh sách dạng liệt kê và hình ảnh trong văn bản','Tạo đầu trang, chân trang cho văn bản','Định dạng nâng cao cho trang chiếu','Sử dụng bản mẫu tạo bài trình chiếu','Phần mềm chỉnh sửa ảnh','Thay đổi khung hình, kích thước ảnh','Thêm văn bản, tạo hiệu ứng cho ảnh','Thực hành tổng hợp chỉnh sửa ảnh','Từ thuật toán đến chương trình','Biểu diễn dữ liệu','Cấu trúc điều khiển','Gỡ lỗi','Tin học và nghề nghiệp'],
 bn:['Bài 1','Bài 2','Bài 3','Bài 4','Bài 5','Bài 6','Bài 7','Bài 8a','Bài 9a','Bài 10a','Bài 11a','Bài 8b','Bài 9b','Bài 10b','Bài 11b','Bài 12','Bài 13','Bài 14','Bài 15','Bài 16'],
 ch:[['Học kì I',1,7],['Học kì II – nhánh a (văn bản, trình chiếu)',8,11],['Học kì II – nhánh b (chỉnh sửa ảnh)',12,15],['Lập trình và hướng nghiệp',16,20]]};
GR.th9={n:9,subj:'th',files:['cauhoi-th9.js'],tag:'Thế giới số · Chất lượng thông tin · Mô phỏng · Bảng tính nâng cao / làm video · Bài toán tin học',
 bai:['Thế giới kĩ thuật số','Thông tin trong giải quyết vấn đề','Thực hành: Đánh giá chất lượng thông tin','Một số vấn đề pháp lí về sử dụng dịch vụ Internet','Tìm hiểu phần mềm mô phỏng','Thực hành: Khai thác phần mềm mô phỏng','Trình bày thông tin trong trao đổi và hợp tác','Thực hành: Sử dụng công cụ trực quan trình bày thông tin','Sử dụng công cụ xác thực dữ liệu','Sử dụng hàm COUNTIF','Sử dụng hàm SUMIF','Sử dụng hàm IF','Hoàn thiện bảng tính quản lí tài chính gia đình','Các chức năng chính của phần mềm làm video','Chuẩn bị dữ liệu và dựng video','Thực hành: Dựng video theo kịch bản','Hoàn thành việc dựng video','Biên tập và xuất video','Giải quyết vấn đề','Bài toán tin học','Thực hành: Lập chương trình máy tính','Tin học và thế giới nghề nghiệp'],
 bn:['Bài 1','Bài 2','Bài 3','Bài 4','Bài 5','Bài 6','Bài 7','Bài 8','Bài 9a','Bài 10a','Bài 11a','Bài 12a','Bài 13a','Bài 9b','Bài 10b','Bài 11b','Bài 12b','Bài 13b','Bài 14','Bài 15','Bài 16','Bài 17'],
 ch:[['Học kì I',1,8],['Học kì II – nhánh a (bảng tính nâng cao)',9,13],['Học kì II – nhánh b (làm video)',14,18],['Giải quyết vấn đề và hướng nghiệp',19,22]]};
/* Giáo dục công dân (Kết nối tri thức) */
GR.gd6={n:6,subj:'gd',files:['cauhoi-gd6.js'],tag:'Truyền thống gia đình · Yêu thương · Siêng năng · Tự lập · Tiết kiệm · Quyền trẻ em',
 bai:['Tự hào về truyền thống gia đình, dòng họ','Yêu thương con người','Siêng năng, kiên trì','Tôn trọng sự thật','Tự lập','Tự nhận thức bản thân','Ứng phó với tình huống nguy hiểm','Tiết kiệm','Công dân nước Cộng hoà xã hội chủ nghĩa Việt Nam','Quyền và nghĩa vụ cơ bản của công dân','Quyền cơ bản của trẻ em','Thực hiện quyền trẻ em'],
 ch:[['Học kì I',1,6],['Học kì II',7,12]]};
GR.gd7={n:7,subj:'gd',files:['cauhoi-gd7.js'],tag:'Truyền thống quê hương · Chữ tín · Di sản văn hoá · Bạo lực học đường · Quản lí tiền · Tệ nạn xã hội',
 bai:['Tự hào về truyền thống quê hương','Quan tâm, cảm thông và chia sẻ','Học tập tự giác, tích cực','Giữ chữ tín','Bảo tồn di sản văn hoá','Ứng phó với tâm lí căng thẳng','Phòng, chống bạo lực học đường','Quản lí tiền','Phòng, chống tệ nạn xã hội','Quyền và nghĩa vụ của công dân trong gia đình'],
 ch:[['Học kì I',1,5],['Học kì II',6,10]]};
GR.gd8={n:8,subj:'gd',files:['cauhoi-gd8.js'],tag:'Truyền thống dân tộc · Lẽ phải · Môi trường · Mục tiêu cá nhân · Chi tiêu · Quyền lao động',
 bai:['Tự hào về truyền thống dân tộc Việt Nam','Tôn trọng sự đa dạng của các dân tộc','Lao động cần cù, sáng tạo','Bảo vệ lẽ phải','Bảo vệ môi trường và tài nguyên thiên nhiên','Xác định mục tiêu cá nhân','Phòng, chống bạo lực gia đình','Lập kế hoạch chi tiêu','Phòng ngừa tai nạn vũ khí, cháy, nổ và các chất độc hại','Quyền và nghĩa vụ lao động của công dân'],
 ch:[['Học kì I',1,5],['Học kì II',6,10]]};
GR.gd9={n:9,subj:'gd',files:['cauhoi-gd9.js'],tag:'Lí tưởng · Khoan dung · Công bằng · Hoà bình · Thời gian · Tiêu dùng · Trách nhiệm pháp lí · Thuế',
 bai:['Sống có lí tưởng','Khoan dung','Tích cực tham gia các hoạt động cộng đồng','Khách quan và công bằng','Bảo vệ hoà bình','Quản lí thời gian hiệu quả','Thích ứng với thay đổi','Tiêu dùng thông minh','Vi phạm pháp luật và trách nhiệm pháp lí','Quyền tự do kinh doanh và nghĩa vụ nộp thuế'],
 ch:[['Học kì I',1,5],['Học kì II',6,10]]};
/* Hoạt động trải nghiệm, hướng nghiệp (Kết nối tri thức): mỗi chủ đề là một “bài” */
GR.tn7={n:7,subj:'tn',files:['cauhoi-tn7.js'],tag:'Nhà trường · Bản thân · Gia đình · Cộng đồng · Thiên nhiên · Nghề nghiệp',
 bai:['Em với nhà trường','Khám phá bản thân','Trách nhiệm với bản thân','Rèn luyện bản thân','Em với gia đình','Em với cộng đồng','Em với thiên nhiên và môi trường','Khám phá thế giới nghề nghiệp','Hiểu bản thân – chọn đúng nghề'],
 bn:['Chủ đề 1','Chủ đề 2','Chủ đề 3','Chủ đề 4','Chủ đề 5','Chủ đề 6','Chủ đề 7','Chủ đề 8','Chủ đề 9'],
 ch:[['Chủ đề 1 – 4: Bản thân và nhà trường',1,4],['Chủ đề 5 – 7: Gia đình, cộng đồng, môi trường',5,7],['Chủ đề 8 – 9: Hướng nghiệp',8,9]]};
[6,8,9].forEach(function(n){GR['tn'+n]={n:n,subj:'tn',files:['cauhoi-tn'+n+'.js'],tag:GR.tn7.tag,bai:GR.tn7.bai.slice(),bn:GR.tn7.bn.slice(),ch:GR.tn7.ch.map(function(c){return c.slice()})}});
/* Ngữ văn: chỉ phần Thực hành tiếng Việt (ngữ pháp, từ ngữ, dấu câu, biện pháp tu từ) – Kết nối tri thức */
GR.tv2={n:2,subj:'nv',files:['cauhoi-tv2.js'],tag:'Tiếng Việt 2 – Luyện tập: từ chỉ sự vật, hoạt động, đặc điểm, câu giới thiệu, câu nêu hoạt động, đặc điểm, dấu câu, mở rộng vốn từ',
 bai:['Từ ngữ chỉ sự vật, hoạt động. Câu giới thiệu','Từ ngữ chỉ sự vật, hoạt động. Câu nêu hoạt động','Từ ngữ chỉ đặc điểm. Câu nêu đặc điểm','Mở rộng vốn từ về hoạt động thể thao, vui chơi. Câu nêu hoạt động','Từ ngữ chỉ sự vật, hoạt động. Câu nêu hoạt động','Từ ngữ chỉ sự vật, đặc điểm. Câu nêu đặc điểm','Mở rộng vốn từ về đồ dùng học tập. Dấu chấm, dấu chấm hỏi','Từ ngữ chỉ đặc điểm. Câu nêu đặc điểm. Dấu chấm, dấu chấm hỏi','Mở rộng vốn từ về tình cảm bạn bè. Dấu chấm, dấu chấm hỏi, dấu chấm than','Từ ngữ chỉ đặc điểm, hoạt động. Câu nêu hoạt động','Từ ngữ chỉ sự vật, đặc điểm. Câu nêu đặc điểm','Mở rộng vốn từ về đồ chơi. Dấu phẩy','Mở rộng vốn từ về gia đình, từ ngữ chỉ đặc điểm. Câu nêu đặc điểm','Mở rộng vốn từ về tình cảm gia đình. Dấu chấm, dấu chấm hỏi, dấu chấm than','Từ ngữ chỉ sự vật, hoạt động. Câu nêu hoạt động','Mở rộng vốn từ về tình cảm gia đình. Dấu phẩy','Mở rộng vốn từ về các mùa. Dấu chấm, dấu chấm hỏi','Mở rộng vốn từ về ngày Tết. Dấu chấm, dấu chấm hỏi','Mở rộng vốn từ về cây cối','Mở rộng vốn từ về thiên nhiên. Câu nêu đặc điểm','Mở rộng vốn từ về muông thú. Dấu chấm, dấu chấm than','Mở rộng vốn từ về vật nuôi. Câu nêu đặc điểm của các loài vật','Mở rộng vốn từ về bảo vệ môi trường. Dấu phẩy','Mở rộng vốn từ về các loài vật nhỏ bé. Dấu chấm, dấu chấm hỏi','Luyện tập sử dụng dấu câu: dấu chấm, dấu chấm than, dấu phẩy','Mở rộng vốn từ về giao tiếp, kết nối. Dấu chấm, dấu phẩy','Mở rộng vốn từ về nghề nghiệp','Mở rộng vốn từ về Bác Hồ và nhân dân','Mở rộng vốn từ về sản phẩm truyền thống của đất nước. Câu giới thiệu','Mở rộng vốn từ về các loài vật dưới biển. Dấu chấm, dấu phẩy','Mở rộng vốn từ về nghề nghiệp'],
 ch:[['Em lớn lên từng ngày',1,4],['Đi học vui sao',5,8],['Niềm vui tuổi thơ',9,12],['Mái ấm gia đình',13,16],['Vẻ đẹp quanh em',17,19],['Hành tinh xanh của em',20,24],['Giao tiếp và kết nối',25,26],['Con người Việt Nam',27,28],['Việt Nam quê hương em',29,31]]};
GR.tv3={n:3,subj:'nv',files:['cauhoi-tv3.js'],tag:'Tiếng Việt 3 – Luyện tập: từ chỉ sự vật, hoạt động, đặc điểm, kiểu câu, dấu câu, so sánh, mở rộng vốn từ',
 bai:['Từ chỉ sự vật, hoạt động; câu giới thiệu, câu nêu hoạt động','Từ chỉ đặc điểm; câu nêu đặc điểm','Từ chỉ hoạt động; câu nêu hoạt động','Mở rộng vốn từ về mùa hè; dấu chấm, dấu hai chấm','Từ chỉ đặc điểm; câu nêu đặc điểm (tiếp)','Mở rộng vốn từ về nhà trường; câu hỏi','Câu kể; các dấu kết thúc câu','Mở rộng vốn từ về thư viện; câu cảm','Từ chỉ đặc điểm; câu khiến','Mở rộng vốn từ về người thân; dấu hai chấm','Từ chỉ hoạt động, đặc điểm; câu kể','Mở rộng vốn từ về đồ vật trong nhà; so sánh','Từ có nghĩa trái ngược nhau; câu khiến','Mở rộng vốn từ về nghề nghiệp; câu hỏi','Từ chỉ sự vật, hoạt động; hỏi – đáp','Mở rộng vốn từ về thành thị, nông thôn; so sánh','Mở rộng vốn từ về hiện tượng tự nhiên; câu cảm, câu khiến','Từ có nghĩa giống nhau; câu hỏi Khi nào?','Biện pháp so sánh; câu hỏi Ở đâu?','Mở rộng vốn từ về núi rừng; câu hỏi Ở đâu?, Khi nào?','Từ có nghĩa giống nhau; dấu gạch ngang','Dấu ngoặc kép; câu hỏi Bằng gì?','Dấu gạch ngang, dấu ngoặc kép','Mở rộng vốn từ về giao tiếp; câu kể, câu hỏi','Từ có nghĩa giống nhau; biện pháp so sánh','Mở rộng vốn từ về đất nước; câu cảm, câu khiến','Dấu ngoặc kép, dấu gạch ngang','Mở rộng vốn từ về lễ hội; dấu ngoặc kép, dấu gạch ngang','Dấu hai chấm, dấu phẩy; câu hỏi Để làm gì?','Ôn tập các dấu câu, các kiểu câu','Mở rộng vốn từ về Trái Đất; ôn tập các kiểu câu'],
 ch:[['Những trải nghiệm thú vị (Tập một)',1,4],['Cổng trường rộng mở',5,8],['Mái nhà yêu thương',9,12],['Cộng đồng gắn bó',13,16],['Những sắc màu thiên nhiên (Tập hai)',17,20],['Bài học từ cuộc sống',21,24],['Đất nước ngàn năm',25,28],['Trái Đất của chúng mình',29,31]]};
GR.tv4={n:4,subj:'nv',files:['cauhoi-tv4.js'],tag:'Tiếng Việt 4 – Luyện từ và câu: danh từ, động từ, tính từ, nhân hoá, chủ ngữ, vị ngữ, trạng ngữ, dấu câu',
 bai:['Danh từ','Danh từ chung, danh từ riêng','Luyện tập về danh từ','Quy tắc viết tên cơ quan, tổ chức','Động từ','Luyện tập về động từ','Luyện tập về động từ (tiếp)','Cách dùng và công dụng của từ điển','Biện pháp nhân hoá','Luyện tập về biện pháp nhân hoá','Tính từ','Luyện tập về tính từ','Luyện tập về tính từ (tiếp)','Dấu gạch ngang','Luyện tập về dấu gạch ngang','Luyện tập về danh từ, động từ, tính từ','Câu','Hai thành phần chính của câu','Luyện tập về chủ ngữ','Luyện tập về vị ngữ','Luyện tập về hai thành phần chính của câu','Trạng ngữ','Trạng ngữ chỉ thời gian, nơi chốn','Trạng ngữ chỉ nguyên nhân, mục đích','Trạng ngữ chỉ phương tiện','Dấu ngoặc kép','Dấu ngoặc đơn','Luyện tập viết tên cơ quan, tổ chức','Lựa chọn từ ngữ','Luyện tập lựa chọn từ ngữ','Luyện tập về dấu câu'],
 ch:[['Mỗi người một vẻ (Tập một)',1,4],['Trải nghiệm và khám phá',5,8],['Niềm vui sáng tạo',9,12],['Chắp cánh ước mơ',13,16],['Sống để yêu thương (Tập hai)',17,19],['Uống nước nhớ nguồn',20,23],['Quê hương trong tôi',24,28],['Vì một thế giới bình yên',29,31]]};
GR.tv5={n:5,subj:'nv',files:['cauhoi-tv5.js'],tag:'Tiếng Việt 5 – Luyện từ và câu: từ loại, đại từ, từ đồng nghĩa, từ đa nghĩa, kết từ, câu ghép, liên kết câu, dấu câu',
 bai:['Luyện tập về danh từ, động từ, tính từ','Đại từ','Luyện tập về đại từ','Luyện tập về đại từ (tiếp theo)','Từ đồng nghĩa','Luyện tập về từ đồng nghĩa','Từ đa nghĩa','Luyện tập về từ đa nghĩa','Sử dụng từ điển','Luyện tập sử dụng từ điển','Dấu gạch ngang','Luyện tập về dấu gạch ngang','Biện pháp điệp từ, điệp ngữ','Luyện tập về điệp từ, điệp ngữ','Kết từ','Luyện tập về kết từ','Câu đơn và câu ghép','Cách nối các vế câu ghép','Cách nối các vế câu ghép (tiếp theo)','Luyện tập về câu ghép','Liên kết câu bằng cách lặp từ ngữ','Liên kết câu bằng từ ngữ nối','Liên kết câu bằng từ ngữ thay thế','Luyện tập về liên kết câu trong đoạn văn','Luyện tập về đại từ và kết từ','Luyện tập về từ đồng nghĩa và từ đa nghĩa','Luyện tập về câu ghép','Viết hoa danh từ chung để thể hiện sự tôn trọng đặc biệt','Cách viết tên người và tên địa lí nước ngoài','Luyện tập về dấu gạch ngang','Luyện tập về liên kết câu trong đoạn văn'],
 ch:[['Thế giới tuổi thơ (Tập một)',1,4],['Thiên nhiên kì thú',5,8],['Trên con đường học tập',9,12],['Nghệ thuật muôn màu',13,16],['Vẻ đẹp cuộc sống (Tập hai)',17,20],['Hương sắc trăm miền',21,24],['Tiếp bước cha ông',25,28],['Thế giới của chúng ta',29,31]]};
GR.nv6={n:6,subj:'nv',files:['cauhoi-nv6.js'],tag:'Thực hành tiếng Việt: cấu tạo từ, cụm từ, trạng ngữ, dấu câu, từ mượn, biện pháp tu từ',
 bai:['Tôi và các bạn','Gõ cửa trái tim','Yêu thương và chia sẻ','Quê hương yêu dấu','Những nẻo đường xứ sở','Chuyện kể về những người anh hùng','Thế giới cổ tích','Khác biệt và gần gũi','Trái Đất – ngôi nhà chung'],
 ch:[['Học kì I (Tập một)',1,5],['Học kì II (Tập hai)',6,9]]};
GR.nv7={n:7,subj:'nv',files:['cauhoi-nv7.js'],tag:'Thực hành tiếng Việt: mở rộng câu, số từ, phó từ, ngữ cảnh, thành ngữ, liên kết, thuật ngữ, biện pháp tu từ',
 bai:['Bầu trời tuổi thơ','Khúc nhạc tâm hồn','Cội nguồn yêu thương','Giai điệu đất nước','Màu sắc trăm miền','Bài học cuộc sống','Thế giới viễn tưởng','Trải nghiệm để trưởng thành','Hoà điệu với tự nhiên'],
 ch:[['Học kì I (Tập một)',1,5],['Học kì II (Tập hai)',6,9]]};
GR.nv8={n:8,subj:'nv',files:['cauhoi-nv8.js'],tag:'Thực hành tiếng Việt: biệt ngữ, từ tượng hình, đảo ngữ, đoạn văn, trợ từ, thán từ, thành phần biệt lập, kiểu câu',
 bai:['Câu chuyện của lịch sử','Vẻ đẹp cổ điển','Lời sông núi','Tiếng cười trào phúng trong thơ','Những câu chuyện hài','Chân dung cuộc sống','Tin yêu và ước vọng','Nhà văn và trang viết','Hôm nay và ngày mai'],
 ch:[['Học kì I (Tập một)',1,5],['Học kì II (Tập hai)',6,9]]};
GR.nv9={n:9,subj:'nv',files:['cauhoi-nv9.js'],tag:'Thực hành tiếng Việt: điển tích, chơi chữ, chữ Nôm, cách dẫn, câu rút gọn, câu ghép, từ vựng, cấu trúc câu',
 bai:['Thế giới kì ảo','Những cung bậc tâm trạng','Hồn nước nằm trong tiếng mẹ cha','Khám phá vẻ đẹp văn chương','Đối diện với nỗi đau','Giải mã những bí mật','Hồn thơ muôn điệu','Tiếng nói của lương tri','Đi và suy ngẫm'],
 ch:[['Học kì I (Tập một)',1,5],['Học kì II (Tập hai)',6,9]]};
/* Tiếng Anh (Global Success): câu hỏi được đọc bằng giọng tiếng Anh của trình duyệt (speak.js) */
GR.en3={n:3,subj:'en',files:['cauhoi-en3.js'],tag:'Global Success 3 · 20 Units · Từ vựng, mẫu câu, phát âm, nghe từ – có giọng đọc tiếng Anh',
 bai:['Hello','Our names','Our friends','Our bodies','My hobbies','Our school','Classroom instructions','My school things','Colours','Break time activities','My family','Jobs','My house','My bedroom','At the dining table','My pets','Our toys','Playing and doing','Outdoor activities','At the zoo'],
 bn:['Unit 1','Unit 2','Unit 3','Unit 4','Unit 5','Unit 6','Unit 7','Unit 8','Unit 9','Unit 10','Unit 11','Unit 12','Unit 13','Unit 14','Unit 15','Unit 16','Unit 17','Unit 18','Unit 19','Unit 20'],
 ch:[['Me and my friends',1,5],['Me and my school',6,10],['Me and my family',11,15],['Me and the world around',16,20]]};
GR.en4={n:4,subj:'en',files:['cauhoi-en4.js'],tag:'Global Success 4 · 20 Units · Từ vựng, mẫu câu, phát âm, trọng âm – có giọng đọc tiếng Anh',
 bai:['My friends','Time and daily routines','My week','My birthday party','Things we can do','Our school facilities','Our timetables','My favourite subjects','Our sports day','Our summer holidays','My home','Jobs','Appearance','Daily activities','My family’s weekends','Weather','In the city','At the shopping centre','The animal world','At summer camp'],
 bn:['Unit 1','Unit 2','Unit 3','Unit 4','Unit 5','Unit 6','Unit 7','Unit 8','Unit 9','Unit 10','Unit 11','Unit 12','Unit 13','Unit 14','Unit 15','Unit 16','Unit 17','Unit 18','Unit 19','Unit 20'],
 ch:[['Me and my friends',1,5],['Me and my school',6,10],['Me and my family',11,15],['Me and the world around',16,20]]};
GR.en5={n:5,subj:'en',files:['cauhoi-en5.js'],tag:'Global Success 5 · 20 Units · Từ vựng, mẫu câu, trọng âm, ngữ điệu – có giọng đọc tiếng Anh',
 bai:['All about me!','Our homes','My foreign friends','Our free-time activities','My future job','Our school rooms','Our favourite school activities','In our classroom','Our outdoor activities','Our school trip','Family time','Our Tet holiday','Our special days','Staying healthy','Our health','Seasons and the weather','Stories for children','Means of transport','Places of interest','Our summer holidays'],
 bn:['Unit 1','Unit 2','Unit 3','Unit 4','Unit 5','Unit 6','Unit 7','Unit 8','Unit 9','Unit 10','Unit 11','Unit 12','Unit 13','Unit 14','Unit 15','Unit 16','Unit 17','Unit 18','Unit 19','Unit 20'],
 ch:[['Me and my friends',1,5],['Me and my school',6,10],['Me and my family',11,15],['Me and the world around',16,20]]};
GR.en6={n:6,subj:'en',files:['cauhoi-en6.js'],tag:'Global Success 6 · 12 Units · Từ vựng, ngữ pháp, phát âm, nghe từ – có giọng đọc tiếng Anh',
 bai:['My New School','My House','My Friends','My Neighbourhood','Natural Wonders of Viet Nam','Our Tet Holiday','Television','Sports and Games','Cities of the World','Our Houses in the Future','Our Greener World','Robots'],
 bn:['Unit 1','Unit 2','Unit 3','Unit 4','Unit 5','Unit 6','Unit 7','Unit 8','Unit 9','Unit 10','Unit 11','Unit 12'],
 ch:[['Theme 1. Our Communities',1,3],['Theme 2. Our Heritage',4,6],['Theme 3. Our World',7,9],['Theme 4. Visions of the Future',10,12]]};
GR.en7={n:7,subj:'en',files:['cauhoi-en7.js'],tag:'Global Success 7 · 12 Units · Từ vựng, ngữ pháp, phát âm, nghe từ – có giọng đọc tiếng Anh',
 bai:['Hobbies','Healthy Living','Community Service','Music and Arts','Food and Drink','A Visit to a School','Traffic','Films','Festivals around the World','Energy Sources','Travelling in the Future','English-speaking Countries'],
 bn:['Unit 1','Unit 2','Unit 3','Unit 4','Unit 5','Unit 6','Unit 7','Unit 8','Unit 9','Unit 10','Unit 11','Unit 12'],
 ch:[['Units 1 – 3',1,3],['Units 4 – 6',4,6],['Units 7 – 9',7,9],['Units 10 – 12',10,12]]};
GR.en8={n:8,subj:'en',files:['cauhoi-en8.js'],tag:'Global Success 8 · 12 Units · Từ vựng, ngữ pháp, phát âm, nghe từ – có giọng đọc tiếng Anh',bai:['Leisure Time','Life in the Countryside','Teenagers','Ethnic Groups of Viet Nam','Our Customs and Traditions','Lifestyles','Environmental Protection','Shopping','Natural Disasters','Communication in the Future','Science and Technology','Life on Other Planets'],bn:['Unit 1','Unit 2','Unit 3','Unit 4','Unit 5','Unit 6','Unit 7','Unit 8','Unit 9','Unit 10','Unit 11','Unit 12'],ch:[['Units 1 – 3',1,3],['Units 4 – 6',4,6],['Units 7 – 9',7,9],['Units 10 – 12',10,12]]};
GR.en9={n:9,subj:'en',files:['cauhoi-en9.js'],tag:'Global Success 9 · 12 Units · Từ vựng, ngữ pháp, phát âm, nghe từ – có giọng đọc tiếng Anh',
 bai:['Local Community','City Life','Healthy Living for Teens','Remembering the Past','Our Experiences','Vietnamese Lifestyle: Then and Now','Natural Wonders of the World','Tourism','World Englishes','Planet Earth','Electronic Devices','Career Choices'],
 bn:['Unit 1','Unit 2','Unit 3','Unit 4','Unit 5','Unit 6','Unit 7','Unit 8','Unit 9','Unit 10','Unit 11','Unit 12'],
 ch:[['Theme 1. Our Communities',1,3],['Theme 2. Our Heritage',4,6],['Theme 3. Our World',7,9],['Theme 4. Visions of the Future',10,12]]};
[6,7,8,9].forEach(function(g){GR[g].subj='khtn'});
GR.ls6={n:6,subj:'ls',files:['cauhoi-ls6.js','cauhoi-ls6-them.js'],tag:'Xã hội nguyên thuỷ, cổ đại · Bản đồ, Trái Đất, các thành phần tự nhiên',
 bai:['Lịch sử và cuộc sống','Dựa vào đâu để biết và phục dựng lại lịch sử?','Thời gian trong lịch sử','Nguồn gốc loài người','Xã hội nguyên thuỷ','Sự chuyển biến và phân hoá của xã hội nguyên thuỷ','Ai Cập và Lưỡng Hà cổ đại','Ấn Độ cổ đại','Trung Quốc từ thời cổ đại đến thế kỉ VII','Hy Lạp và La Mã cổ đại','Các quốc gia sơ kì ở Đông Nam Á','Sự hình thành và bước đầu phát triển của các vương quốc phong kiến ở Đông Nam Á (từ thế kỉ VII đến thế kỉ X)','Giao lưu văn hoá ở Đông Nam Á từ đầu Công nguyên đến thế kỉ X','Nhà nước Văn Lang – Âu Lạc','Chính sách cai trị của các triều đại phong kiến phương Bắc và sự chuyển biến của xã hội Âu Lạc','Các cuộc khởi nghĩa tiêu biểu giành độc lập trước thế kỉ X','Cuộc đấu tranh bảo tồn và phát triển văn hoá dân tộc của người Việt','Bước ngoặt lịch sử đầu thế kỉ X','Vương quốc Chăm-pa từ thế kỉ II đến thế kỉ X','Vương quốc Phù Nam',
  'Bài mở đầu môn Địa lí','Hệ thống kinh, vĩ tuyến. Toạ độ địa lí','Bản đồ. Một số lưới kinh, vĩ tuyến. Phương hướng trên bản đồ','Tỉ lệ bản đồ. Tính khoảng cách thực tế dựa vào tỉ lệ bản đồ','Kí hiệu và bảng chú giải bản đồ. Tìm đường đi trên bản đồ','Lược đồ trí nhớ','Trái Đất trong hệ Mặt Trời','Chuyển động tự quay quanh trục của Trái Đất và hệ quả','Chuyển động của Trái Đất quanh Mặt Trời và hệ quả','Xác định phương hướng ngoài thực tế','Cấu tạo của Trái Đất. Các mảng kiến tạo','Quá trình nội sinh và quá trình ngoại sinh. Hiện tượng tạo núi','Núi lửa và động đất','Các dạng địa hình chính trên Trái Đất. Khoáng sản','Thực hành: Đọc lược đồ địa hình tỉ lệ lớn và lát cắt địa hình đơn giản','Lớp vỏ khí của Trái Đất. Khí áp và gió','Nhiệt độ không khí. Mây và mưa','Thời tiết và khí hậu. Biến đổi khí hậu','Thực hành: Phân tích biểu đồ nhiệt độ, lượng mưa','Thuỷ quyển và vòng tuần hoàn lớn của nước','Sông và hồ. Nước ngầm và băng hà','Biển và đại dương','Lớp đất trên Trái Đất','Sự sống trên Trái Đất','Rừng nhiệt đới','Sự phân bố các đới thiên nhiên trên Trái Đất','Thực hành: Tìm hiểu môi trường tự nhiên địa phương','Dân số và sự phân bố dân cư trên thế giới','Mối quan hệ giữa con người và thiên nhiên','Bảo vệ tự nhiên và khai thác thông minh các tài nguyên thiên nhiên vì sự phát triển bền vững','Thực hành: Tìm hiểu mối quan hệ giữa con người và thiên nhiên ở địa phương'],
 bn:(function(){var a=[];for(var i=1;i<=20;i++)a.push('Sử – Bài '+i);a.push('Địa – Bài mở đầu');for(i=1;i<=30;i++)a.push('Địa – Bài '+i);return a})(),
 ch:[['Lịch sử – Chương 1. Vì sao phải học lịch sử?',1,3],['Lịch sử – Chương 2. Thời kì nguyên thuỷ',4,6],['Lịch sử – Chương 3. Xã hội cổ đại',7,10],['Lịch sử – Chương 4. Đông Nam Á từ những thế kỉ tiếp giáp Công nguyên đến thế kỉ X',11,13],['Lịch sử – Chương 5. Việt Nam từ khoảng thế kỉ VII TCN đến đầu thế kỉ X',14,20],['Địa lí – Bài mở đầu',21,21],['Địa lí – Chương 1. Bản đồ: phương tiện thể hiện bề mặt Trái Đất',22,26],['Địa lí – Chương 2. Trái Đất – hành tinh của hệ Mặt Trời',27,30],['Địa lí – Chương 3. Cấu tạo của Trái Đất. Vỏ Trái Đất',31,35],['Địa lí – Chương 4. Khí hậu và biến đổi khí hậu',36,39],['Địa lí – Chương 5. Nước trên Trái Đất',40,42],['Địa lí – Chương 6. Đất và sinh vật trên Trái Đất',43,47],['Địa lí – Chương 7. Con người và thiên nhiên',48,51]]};
GR.ls7={n:7,subj:'ls',files:['cauhoi-ls7.js','cauhoi-ls7-them.js'],tag:'Tây Âu, Trung Quốc, Ấn Độ, Đông Nam Á trung đại · Việt Nam thế kỉ X–XVI · Các châu lục',
 bai:['Quá trình hình thành và phát triển của chế độ phong kiến ở Tây Âu','Các cuộc phát kiến địa lí và sự hình thành quan hệ sản xuất tư bản chủ nghĩa ở Tây Âu','Phong trào Văn hoá Phục hưng và Cải cách tôn giáo','Trung Quốc từ thế kỉ VII đến giữa thế kỉ XIX','Ấn Độ từ thế kỉ IV đến giữa thế kỉ XIX','Các vương quốc phong kiến Đông Nam Á từ nửa sau thế kỉ X đến nửa đầu thế kỉ XVI','Vương quốc Lào','Vương quốc Cam-pu-chia','Đất nước buổi đầu độc lập (939 – 967)','Đại Cồ Việt thời Đinh và Tiền Lê (968 – 1009)','Nhà Lý xây dựng và phát triển đất nước (1009 – 1225)','Cuộc kháng chiến chống quân xâm lược Tống (1075 – 1077)','Đại Việt thời Trần (1226 – 1400)','Ba lần kháng chiến chống quân xâm lược Mông – Nguyên','Nước Đại Ngu thời Hồ (1400 – 1407)','Khởi nghĩa Lam Sơn (1418 – 1427)','Đại Việt thời Lê sơ (1428 – 1527)','Vương quốc Chăm-pa và vùng đất Nam Bộ từ đầu thế kỉ X đến đầu thế kỉ XVI',
  'Vị trí địa lí, đặc điểm tự nhiên châu Âu','Đặc điểm dân cư, xã hội châu Âu','Khai thác, sử dụng và bảo vệ thiên nhiên ở châu Âu','Liên minh châu Âu','Vị trí địa lí, đặc điểm tự nhiên châu Á','Đặc điểm dân cư, xã hội châu Á','Bản đồ chính trị châu Á, các khu vực của châu Á','Thực hành: Tìm hiểu về các nền kinh tế lớn và kinh tế mới nổi của châu Á','Vị trí địa lí, đặc điểm tự nhiên châu Phi','Đặc điểm dân cư, xã hội châu Phi','Phương thức con người khai thác, sử dụng và bảo vệ thiên nhiên ở châu Phi','Thực hành: Tìm hiểu khái quát Cộng hoà Nam Phi','Vị trí địa lí, phạm vi châu Mỹ. Sự phát kiến ra châu Mỹ','Đặc điểm tự nhiên Bắc Mỹ','Đặc điểm dân cư, xã hội, phương thức khai thác tự nhiên bền vững ở Bắc Mỹ','Đặc điểm tự nhiên Trung và Nam Mỹ','Đặc điểm dân cư, xã hội Trung và Nam Mỹ, khai thác, sử dụng và bảo vệ rừng A-ma-dôn','Châu Đại Dương','Châu Nam Cực',
  'Các cuộc đại phát kiến địa lí','Đô thị: lịch sử và hiện tại'],
 bn:(function(){var a=[];for(var i=1;i<=18;i++)a.push('Sử – Bài '+i);for(i=1;i<=19;i++)a.push('Địa – Bài '+i);a.push('Chủ đề chung 1','Chủ đề chung 2');return a})(),
 ch:[['Lịch sử – Chương 1. Tây Âu từ thế kỉ V đến nửa đầu thế kỉ XVI',1,3],['Lịch sử – Chương 2. Trung Quốc và Ấn Độ thời trung đại',4,5],['Lịch sử – Chương 3. Đông Nam Á từ nửa sau thế kỉ X đến nửa đầu thế kỉ XVI',6,8],['Lịch sử – Chương 4. Đất nước dưới thời các vương triều Ngô – Đinh – Tiền Lê (939 – 1009)',9,10],['Lịch sử – Chương 5. Đại Việt thời Lý – Trần – Hồ (1009 – 1407)',11,15],['Lịch sử – Chương 6. Khởi nghĩa Lam Sơn và Đại Việt thời Lê sơ (1418 – 1527)',16,17],['Lịch sử – Chương 7. Vùng đất phía Nam Việt Nam từ đầu thế kỉ X đến đầu thế kỉ XVI',18,18],['Địa lí – Chương 1. Châu Âu',19,22],['Địa lí – Chương 2. Châu Á',23,26],['Địa lí – Chương 3. Châu Phi',27,30],['Địa lí – Chương 4. Châu Mỹ',31,35],['Địa lí – Chương 5. Châu Đại Dương và châu Nam Cực',36,37],['Chủ đề chung',38,39]]};
GR.ls9={n:9,subj:'ls',files:['cauhoi-ls9.js','cauhoi-ls9-them.js'],tag:'Thế giới và Việt Nam 1918 đến nay · Địa lí dân cư, kinh tế, vùng Việt Nam',
 bai:['Nước Nga và Liên Xô từ năm 1918 đến năm 1945','Châu Âu và nước Mỹ từ năm 1918 đến năm 1945','Châu Á từ năm 1918 đến năm 1945','Chiến tranh thế giới thứ hai (1939 – 1945)','Phong trào dân tộc dân chủ ở Việt Nam từ năm 1918 đến năm 1930','Hoạt động của Nguyễn Ái Quốc và sự thành lập Đảng Cộng sản Việt Nam','Phong trào cách mạng Việt Nam thời kì 1930 – 1939','Cách mạng tháng Tám năm 1945','Chiến tranh lạnh (1947 – 1989)','Liên Xô và Đông Âu từ năm 1945 đến năm 1991','Nước Mỹ và Tây Âu từ năm 1945 đến năm 1991','Khu vực Mỹ La-tinh và châu Á từ năm 1945 đến năm 1991','Việt Nam trong năm đầu sau Cách mạng tháng Tám năm 1945','Việt Nam kháng chiến chống thực dân Pháp xâm lược giai đoạn 1946 – 1950','Việt Nam kháng chiến chống thực dân Pháp xâm lược giai đoạn 1951 – 1954','Việt Nam kháng chiến chống Mỹ, cứu nước, thống nhất đất nước giai đoạn 1954 – 1965','Việt Nam kháng chiến chống Mỹ, cứu nước, thống nhất đất nước giai đoạn 1965 – 1975','Trật tự thế giới mới từ năm 1991 đến nay. Liên bang Nga và nước Mỹ từ năm 1991 đến nay','Châu Á từ năm 1991 đến nay','Việt Nam từ năm 1976 đến nay','Cách mạng khoa học – kĩ thuật và xu thế toàn cầu hoá',
  'Dân tộc và dân số','Phân bố dân cư và các loại hình quần cư','Lao động và việc làm','Thực hành: Tìm hiểu vấn đề việc làm ở địa phương và phân hoá thu nhập theo vùng','Nông nghiệp','Lâm nghiệp và thuỷ sản','Thực hành: Viết báo cáo về một mô hình sản xuất nông nghiệp có hiệu quả','Công nghiệp','Thực hành: Xác định một số hình thức tổ chức lãnh thổ công nghiệp ở nước ta','Dịch vụ','Thực hành: Tìm hiểu xu hướng phát triển ngành thương mại, du lịch','Vùng Trung du và miền núi phía Bắc','Vùng Đồng bằng sông Hồng','Vùng Bắc Trung Bộ','Thực hành: Tìm hiểu vấn đề phòng, chống thiên tai và ứng phó với biến đổi khí hậu ở vùng Bắc Trung Bộ','Vùng Duyên hải Nam Trung Bộ và Tây Nguyên','Vùng Đông Nam Bộ','Thực hành: Phân tích ý nghĩa của việc tăng cường kết nối liên vùng đối với sự phát triển của vùng Đông Nam Bộ','Vùng Đồng bằng sông Cửu Long','Thực hành: Tìm hiểu về tác động của biến đổi khí hậu đối với vùng Đồng bằng sông Cửu Long','Phát triển tổng hợp kinh tế và bảo vệ tài nguyên, môi trường biển, đảo',
  'Đô thị: lịch sử và hiện tại','Văn minh châu thổ sông Hồng và sông Cửu Long','Bảo vệ chủ quyền, các quyền và lợi ích hợp pháp của Việt Nam ở Biển Đông'],
 bn:(function(){var a=[];for(var i=1;i<=21;i++)a.push('Sử – Bài '+i);for(i=1;i<=21;i++)a.push('Địa – Bài '+i);a.push('Chủ đề chung 1','Chủ đề chung 2','Chủ đề chung 3');return a})(),
 ch:[['Lịch sử – Chương 1. Thế giới từ năm 1918 đến năm 1945',1,4],['Lịch sử – Chương 2. Việt Nam từ năm 1918 đến năm 1945',5,8],['Lịch sử – Chương 3. Thế giới từ năm 1945 đến năm 1991',9,12],['Lịch sử – Chương 4. Việt Nam từ năm 1945 đến năm 1975',13,17],['Lịch sử – Chương 5. Thế giới từ năm 1991 đến nay',18,19],['Lịch sử – Chương 6. Việt Nam từ năm 1976 đến nay',20,20],['Lịch sử – Chương 7. Cách mạng khoa học – kĩ thuật và xu thế toàn cầu hoá',21,21],
  ['Địa lí – Chương 1. Địa lí dân cư Việt Nam',22,25],['Địa lí – Chương 2. Địa lí các ngành kinh tế',26,32],['Địa lí – Chương 3. Địa lí các vùng kinh tế – xã hội',33,42],['Chủ đề chung',43,45]]};
GR.ls8={n:8,subj:'ls',files:['cauhoi-ls8.js'],tag:'Châu Âu, châu Á, Việt Nam thế kỉ XVI – đầu thế kỉ XX · Tự nhiên Việt Nam, biển đảo Việt Nam',
 bai:['Cách mạng tư sản Anh và Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mỹ','Cách mạng tư sản Pháp cuối thế kỉ XVIII','Cách mạng công nghiệp (nửa sau thế kỉ XVIII – giữa thế kỉ XIX)','Đông Nam Á từ nửa sau thế kỉ XVI đến giữa thế kỉ XIX','Cuộc xung đột Nam – Bắc triều và Trịnh – Nguyễn','Công cuộc khai phá vùng đất phía Nam từ thế kỉ XVI đến thế kỉ XVIII','Khởi nghĩa nông dân ở Đàng Ngoài thế kỉ XVIII','Phong trào Tây Sơn','Tình hình kinh tế, văn hoá, tôn giáo trong các thế kỉ XVI – XVIII','Sự hình thành chủ nghĩa đế quốc ở các nước Âu – Mỹ (cuối thế kỉ XIX – đầu thế kỉ XX)','Phong trào công nhân từ cuối thế kỉ XVIII đến đầu thế kỉ XX và sự ra đời của chủ nghĩa xã hội khoa học','Chiến tranh thế giới thứ nhất (1914 – 1918) và Cách mạng tháng Mười Nga năm 1917','Sự phát triển của khoa học, kĩ thuật, văn học, nghệ thuật trong các thế kỉ XVIII – XIX','Trung Quốc và Nhật Bản từ nửa sau thế kỉ XIX đến đầu thế kỉ XX','Ấn Độ và Đông Nam Á từ nửa sau thế kỉ XIX đến đầu thế kỉ XX','Việt Nam dưới thời Nguyễn (nửa đầu thế kỉ XIX)','Cuộc kháng chiến chống thực dân Pháp xâm lược từ năm 1858 đến năm 1884','Phong trào chống Pháp trong những năm 1885 – 1896','Phong trào yêu nước chống Pháp ở Việt Nam từ đầu thế kỉ XX đến năm 1917',
  'Vị trí địa lí và phạm vi lãnh thổ Việt Nam','Địa hình Việt Nam','Khoáng sản Việt Nam','Khí hậu Việt Nam','Thực hành: Vẽ và phân tích biểu đồ khí hậu','Thuỷ văn Việt Nam','Vai trò của tài nguyên khí hậu và tài nguyên nước đối với sự phát triển kinh tế – xã hội của nước ta','Tác động của biến đổi khí hậu đối với khí hậu và thuỷ văn Việt Nam','Thổ nhưỡng Việt Nam','Sinh vật Việt Nam','Phạm vi Biển Đông. Vùng biển đảo và đặc điểm tự nhiên vùng biển đảo Việt Nam','Môi trường và tài nguyên biển đảo Việt Nam',
  'Văn minh châu thổ sông Hồng và sông Cửu Long','Bảo vệ chủ quyền, các quyền và lợi ích hợp pháp của Việt Nam ở Biển Đông'],
 bn:(function(){var a=[];for(var i=1;i<=19;i++)a.push('Sử – Bài '+i);for(i=1;i<=12;i++)a.push('Địa – Bài '+i);a.push('Chủ đề chung 1','Chủ đề chung 2');return a})(),
 ch:[['Lịch sử – Chương 1. Châu Âu và Bắc Mỹ từ nửa sau thế kỉ XVI đến thế kỉ XVIII',1,3],['Lịch sử – Chương 2. Đông Nam Á từ nửa sau thế kỉ XVI đến giữa thế kỉ XIX',4,4],['Lịch sử – Chương 3. Việt Nam từ đầu thế kỉ XVI đến thế kỉ XVIII',5,9],['Lịch sử – Chương 4. Châu Âu và nước Mỹ từ cuối thế kỉ XVIII đến đầu thế kỉ XX',10,12],['Lịch sử – Chương 5. Sự phát triển của khoa học, kĩ thuật, văn học, nghệ thuật trong các thế kỉ XVIII – XIX',13,13],['Lịch sử – Chương 6. Châu Á từ nửa sau thế kỉ XIX đến đầu thế kỉ XX',14,15],['Lịch sử – Chương 7. Việt Nam từ thế kỉ XIX đến đầu thế kỉ XX',16,19],
  ['Địa lí – Chương 1. Vị trí địa lí và phạm vi lãnh thổ, địa hình và khoáng sản Việt Nam',20,22],['Địa lí – Chương 2. Khí hậu và thuỷ văn Việt Nam',23,27],['Địa lí – Chương 3. Thổ nhưỡng và sinh vật Việt Nam',28,29],['Địa lí – Chương 4. Biển đảo Việt Nam',30,31],['Chủ đề chung',32,33]]};
function subjOf(g){var id=GR[g]&&GR[g].subj||'khtn';for(var i=0;i<SUBJ.length;i++)if(SUBJ[i].id==id)return SUBJ[i];return SUBJ[0]}
/* Nhãn ngắn của một lớp: "Lớp 8" (KHTN) hoặc "Sử – Địa 8" */
function glab(g){var c=GR[g];if(!c)return '';return c.subj=='khtn'?'Lớp '+c.n:subjOf(g).short+' '+c.n}
/* Chuẩn hoá khoá lớp: "8" → 8 (KHTN), "ls8" giữ nguyên; khoá lạ → 0 */
function gkey(g){if(g==null||g==='')return 0;var n=+g;if(isFinite(n)&&GR[n])return n;return GR[g]?String(g):0}
function bname(c,b){return (c.bn&&c.bn[b-1]?c.bn[b-1]:'Bài '+b)}
var GAMES={
 mil:{ico:'💰',name:'Ai là triệu phú',pick:['mc'],n:10,time:30,d:'10 câu từ dễ đến khó, tiền thưởng tăng dần, có quyền trợ giúp 50:50 và Đổi câu hỏi.'},
 flash:{ico:'⚡',name:'Nhanh như chớp',pick:['tf','mc'],n:10,time:10,d:'Đúng/sai và trắc nghiệm, mỗi câu 10 giây, trả lời càng nhanh điểm càng cao.'},
 num:{ico:'🔢',name:'Giải mã con số',pick:['num'],n:8,time:40,d:'Tính nhanh và nhập đáp án là một con số. Đối kháng: màn hình chia đôi, mỗi bạn một câu riêng.'},
 squid:{ico:'🌉',name:'Vượt cầu sinh tồn',pick:['mc','tf'],n:10,time:30,modes:['solo','vs','turn'],d:'Chơi đơn (có BOT), đối kháng 2 bạn hoặc 2 đội theo lượt. Nhảy qua các phiến đá chênh vênh trên vực sâu. Chọn sai là đá sụp! Chơi theo đội: đội nào trả lời sai trước sẽ thua.'},
 sack:{ico:'🦘',name:'Nhảy bao bố',team:1,d:'Hai đội Xanh – Đỏ thi cùng lúc, mỗi đội 10 câu trắc nghiệm, đúng/sai. Trả lời bằng chạm hoặc bằng động tác tay qua camera.'},
 rescue:{ico:'🌊',name:'Giải cứu thú cưng',modes:['solo','vs','turn'],d:'Chơi đơn (có BOT), đối kháng 2 bạn hoặc 2 đội. Vận động trước camera. Cún con, mèo con bị nhốt trong phòng kín đang ngập nước: trả lời đúng để mở van thoát nước, sai quá 3 câu là giải cứu thất bại. Chơi theo đội: mỗi đội một phòng, đội nào cứu được trước thắng.'},
 fruit:{ico:'🧺',name:'Hứng hoa quả',modes:['solo','vs','turn'],d:'Chơi đơn hoặc đối kháng 2 bạn, vận động trước camera. Mỗi bạn đóng vai một con vật, bước sang trái – phải để hứng quả mang đáp án đúng đang rơi. 10 câu, mỗi quả đúng được 1 điểm.'},
 gold:{ico:'⛏️',name:'Đào vàng tri thức',modes:['solo','vs'],d:'Chơi đơn hoặc đối kháng 2 bạn. Dây gắp đung đưa, chờ dây thẳng hàng với khối đáp án rồi bấm chuột / phím ↓ hoặc vặn người trước camera để gắp. Đúng hoá vàng (+1), đúng câu 4 sao hoá kim cương (+2), sai hoá đá (0). Ai đủ 10 điểm trước thắng; gắp phải 3 viên đá thì thợ mỏ kiệt sức và thua.'},
   kungfu:{ico:'🥋',name:'Kungfu tri thức',modes:['solo','vs'],d:'Chơi đơn đấu BOT hoặc đối kháng 2 bạn. Trả lời bằng 4 động tác võ trước camera, đúng thì tung chiêu vào đối thủ. Mỗi bên 10 HP.'},
  space:{ico:'🚀',name:'Bảo vệ Trái Đất',modes:['solo','vs','turn'],d:'Chơi đơn, đối kháng 2 bạn (chia đôi màn hình) hoặc 2 đội theo lượt, vận động trước camera. Lái tàu vũ trụ đến thiên thạch mang đáp án đúng và giữ 5 giây để bắn laser tiêu diệt sinh vật ngoài hành tinh. 15 câu, mỗi câu 15 giây; chọn sai thì Trái Đất bị tấn công, quá 3 lần là thua.'},
  godzilla:{ico:'🦖',name:'Đại chiến Godzilla',modes:['solo','vs'],d:'Chơi đơn (bắn trúng 15 phát thắng, sai 3 bước địch tấn công thua) hoặc đối kháng 2 đội cùng lúc (chọn 1 trong 4 nhân vật, bắn trúng 10 phát trước thắng). Hỗ trợ chạm, chuột, phím và camera động tác.'}};
var MODES={solo:{ico:'🎯',name:'Chơi đơn',k:1,d:'Một mình thử thách và leo bảng vàng.'},vs:{ico:'⚔️',name:'Đối kháng',k:2,d:'Hai bạn thay phiên trả lời, ai nhiều điểm hơn thắng.'},relay:{ico:'🏃',name:'Tiếp sức',k:3,d:'Ba bạn chuyền gậy từng câu, đúng liên tiếp được thưởng chuỗi.'},
 /* Chỉ có ở các trò vận động qua camera (Giải cứu, Hứng hoa quả, Vượt cầu sinh tồn): bạn thứ 1, 3, 5… vào Đội Xanh, bạn 2, 4, 6… vào Đội Đỏ */
 turn:{ico:'👥',name:'2 đội theo lượt',k:12,min:2,d:'Chia 2 đội Xanh – Đỏ, thành viên mỗi đội lần lượt thay nhau ra trước camera trả lời.'}};
/* Chia đội cho chế độ "2 đội theo lượt": theo thứ tự chọn, lẻ vào Đội Xanh, chẵn vào Đội Đỏ */
function teamsOf(list){var t=[[],[]];list.forEach(function(p,i){t[i%2].push(p)});return t}
var LADDER=[100,200,300,500,1000,2000,4000,8000,15000,30000];
var AV=window.AVCODES||['h1','h2','h3','h4','h5','h6','h7','h8','h9','h10','h11','h12'];if(!window.AVH)window.AVH=function(e){return e};
var LVN=['Dễ','Vừa','Khó','Nâng cao'];
var LEVELS=[[0,'Tân binh','🌱'],[150,'Nhà thám hiểm','🧭'],[400,'Nhà khoa học nhí','🔬'],[800,'Nhà nghiên cứu','🧪'],[1500,'Chuyên gia','🧠'],[2500,'Giáo sư','🎓'],[4000,'Thiên tài','🚀'],[6000,'Huyền thoại','👑']];
var BADGES=[['first','🎬','Lên sóng','Chơi ván đầu tiên'],['streak5','🔥','Chuỗi lửa','Đúng 5 câu liên tiếp'],['streak10','☄️','Sao chổi','Đúng 10 câu liên tiếp'],['mil','💰','Triệu phú tri thức','Vượt qua mọi câu hỏi Ai là triệu phú'],['flash','⚡','Tia chớp','Đúng từ 8 câu Nhanh như chớp trở lên'],['num','🔢','Thần số học','Giải đúng mọi câu Giải mã con số'],['bridge','🌉','Qua cầu','Về đích Vượt cầu sinh tồn'],['rescue','🌊','Người hùng cứu hộ','Giải cứu thành công người bị nạn'],['fruit','🧺','Vựa trái cây','Hứng được từ 8 quả trong trò Hứng hoa quả'],['space','🚀','Vệ binh Trái Đất','Bảo vệ Trái Đất thành công qua 15 câu'],['gold','⛏️','Thợ mỏ vàng','Đạt 10 điểm trong trò Đào vàng tri thức'],['godzilla','🦖','Diệt quái vật','Chiến thắng trong trò Đại chiến Godzilla'],['review','📚','Chăm ôn','Hoàn thành 5 lượt ôn tập'],['perfect','💯','Hoàn hảo','Ôn tập đúng 100% (từ 10 câu)'],['xp1000','🏆','Ngôi sao','Đạt 1000 điểm kinh nghiệm'],['xp5000','👑','Huyền thoại','Đạt 5000 điểm kinh nghiệm']];

/* ================= TIỆN ÍCH ================= */
var app=document.getElementById('app');
function $(s){return document.querySelector(s)}
function $$(s){return [].slice.call(document.querySelectorAll(s))}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
/* Hộp thông báo trong trang – hoạt động ổn định cả trong iframe chặn window.alert() */
function dtkAlert(msg){
 var old=document.getElementById('dtkalert');if(old)old.remove();
 var o=document.createElement('div');o.id='dtkalert';o.setAttribute('role','alertdialog');o.setAttribute('aria-modal','true');
 o.style.cssText='position:fixed;inset:0;z-index:9900;background:rgba(8,4,30,.78);display:grid;place-items:center;padding:18px;backdrop-filter:blur(4px)';
 o.innerHTML='<div style="max-width:440px;width:100%;background:#1B1460;border:2px solid #FFC93C;border-radius:20px;padding:22px 20px;text-align:center;box-shadow:0 16px 40px rgba(0,0,0,.55)"><p style="margin:0 0 16px;font-size:16px;line-height:1.5;color:#F6F3FF">'+esc(msg)+'</p><button type="button" class="btn big" style="min-width:120px">Đã hiểu</button></div>';
 var close=function(){o.remove()};
 o.querySelector('button').onclick=close;
 o.onclick=function(e){if(e.target===o)close()};
 document.body.appendChild(o);
}
window.DTKALERT=dtkAlert;
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function snd(f,x){if(window.SND&&SND[f])SND[f](x)}
function fmt(n){return String(n).replace('.',',')}
function numVal(s){s=String(s).trim().replace(/\s/g,'').replace(',','.');return s===''?NaN:+s}
function ansText(q){return q.t=='mc'?'ABCD'[q.a]+'. '+q.o[q.a]:q.t=='tf'?(q.a?'ĐÚNG':'SAI'):fmt(q.a)}
function stars(l){return '<span class="stars" aria-label="'+LVN[l-1]+'">'+'★★★★'.slice(0,Math.min(l,4))+'<i>'+'★★★★'.slice(0,4-Math.min(l,4))+'</i></span>'}
function setScreen(n){if(n!='play'&&window.DTKBANG)DTKBANG.stop();if(window.SND&&SND.bedOff)SND.bedOff();if(window.DTKSAY&&n!='play'&&n!='sack')DTKSAY.stop();if(n!='play'&&window.DTKSACK&&DTKSACK.gcam)DTKSACK.gcam.stop();document.body.setAttribute('data-scr',n);document.body.removeAttribute('data-game');document.body.classList.remove('tight','tighter');document.body.classList.toggle('playing',n=='play'||n=='sack');window.scrollTo(0,0);themeApply()}

/* ================= CHỈ CHƠI KHI CÓ INTERNET ================= */
var APPV=125;
function netGate(){
 var off=navigator.onLine===false,o=document.getElementById('offline');
 if(off&&!o){o=document.createElement('div');o.id='offline';o.className='offline';o.setAttribute('role','alertdialog');
  o.innerHTML='<div class="offbox"><div class="offic">📡</div><h2>Cần kết nối Internet</h2><p>Đấu trường Tri thức chỉ chơi được khi có mạng. Hãy bật Wi-Fi hoặc dữ liệu di động, trò chơi sẽ tự mở lại.</p><button class="btn" data-act="netretry">Thử lại</button></div>';
  document.body.appendChild(o)}
 else if(!off&&o)o.remove();
}
window.addEventListener('online',netGate);window.addEventListener('offline',netGate);

/* ================= KHO CÂU HỎI ================= */
var BANK={},LOADING={};
function norm(q){
 if(!q||typeof q.q!='string')return null;
 q.l=Math.max(1,Math.min(4,+q.l||1));q.b=+q.b||0;
 if(q.t=='mc')return q.o&&q.o.length==4&&q.a>=0&&q.a<4?q:null;
 if(q.t=='tf')return typeof q.a=='boolean'?q:null;
 if(q.t=='num'){q.a=+q.a;return isFinite(q.a)?q:null}
 return null;
}
var DTK=window.DTK={
 data:function(g,qs){BANK[g]=(qs||[]).map(norm).filter(Boolean)},
 add:function(g,qs){var en=/^en/.test(g);BANK[g]=(BANK[g]||[]).concat((qs||[]).map(norm).filter(Boolean).map(function(q){if(en)q.en=1;return q}))},
 MC:function(b,l,c,q,ans,w1,w2,w3){return{t:'mc',b:b,l:l,c:c,q:q,o:[ans,w1,w2,w3],a:0}},
 TF:function(b,l,c,q,a,e){var r={t:'tf',b:b,l:l,c:c,q:q,a:a};if(e)r.e=e;return r},
 NUM:function(b,l,c,q,a,e){var r={t:'num',b:b,l:l,c:c,q:q,a:a};if(e)r.e=e;return r}};
/* Tương thích file xuất từ trang quản lý câu hỏi lớp 7 cũ (KH7Q.replaceAll / KH7Q.add) */
window.KH7Q={MC:DTK.MC,TF:DTK.TF,NUM:DTK.NUM,add:function(a){DTK.add(7,a)},replaceAll:function(a){DTK.data(7,a)}};
function loadGrade(g,cb){
 if(BANK[g]&&!LOADING[g])return cb&&cb();
 if(LOADING[g]){LOADING[g].push(cb);return}
 LOADING[g]=[cb];BANK[g]=BANK[g]||[];
 var fs=GR[g].files.slice();
 (function next(){
  if(!fs.length){var l=LOADING[g];LOADING[g]=null;l.forEach(function(f){f&&f()});return}
  var s=document.createElement('script');s.src=fs.shift()+'?v='+APPV;s.onload=next;s.onerror=next;document.body.appendChild(s);
 })();
}
function bank(){return BANK[st.g]||[]}
function gcfg(){return GR[st.g]}

/* ================= TRẠNG THÁI ================= */
var st={skface:load('dtk_skface','user')=='environment'?'environment':'user',skcam:!!load('dtk_skcam',false),milcam:!!load('dtk_milcam',false),sqcam:!!load('dtk_sqcam',false),rscam:load('dtk_rscam',true)!==false,frcam:load('dtk_frcam',true)!==false,spcam:load('dtk_spcam',true)!==false,gdcam:!!load('dtk_gdcam',false),frpet:load('dtk_frpet','🐻'),frpet2:load('dtk_frpet2','🐼'),rspet:load('dtk_rspet','dog'),g:gkey(load('dtk_grade',0)),subj:load('dtk_subj','khtn'),mode:'solo',game:'mil',sel:[],av:AV[0],scope:'0',rlv:'all',rn:15,rvp:-1};
var S=null,tm=null;
function K(k){return 'kh'+st.g+'_'+k}
function roster(){var r=load(K('roster'),[]);if(window.AVNORM)r.forEach(function(p){p.e=AVNORM(p.e)});return r}
function setRoster(r){save(K('roster'),r)}

/* ================= CẤP ĐỘ & HUY HIỆU ================= */
function lvOf(xp){var i=0;while(i+1<LEVELS.length&&xp>=LEVELS[i+1][0])i++;return i}
function profs(){return load(K('prof'),{})}
function profOf(n){var p=profs()[n];return p||{xp:0,n:0,rv:0,b:{}}}
function lvChip(n){var p=profOf(n),i=lvOf(p.xp);return '<span class="lvl" title="'+LEVELS[i][1]+'">'+LEVELS[i][2]+' '+(i+1)+'</span>'}
/* r: {xp, streak, badges:[id...], review:true} → trả về {xp, up, nb:[huy hiệu mới]} */
function award(name,r){
 var all=profs(),p=all[name]||{xp:0,n:0,rv:0,b:{}},lv0=lvOf(p.xp),nb=[];
 p.xp+=Math.max(0,Math.round(r.xp||0));p.n++;if(r.review)p.rv=(p.rv||0)+1;
 var ids=['first'].concat(r.badges||[]);
 if(r.streak>=5)ids.push('streak5');if(r.streak>=10)ids.push('streak10');
 if(p.rv>=5)ids.push('review');if(p.xp>=1000)ids.push('xp1000');if(p.xp>=5000)ids.push('xp5000');
 ids.forEach(function(id){if(!p.b[id]){p.b[id]=Date.now();nb.push(id)}});
 all[name]=p;save(K('prof'),all);
 return {xp:Math.round(r.xp||0),up:lvOf(p.xp)>lv0?lvOf(p.xp):0,nb:nb,p:p};
}
function bdg(id){for(var i=0;i<BADGES.length;i++)if(BADGES[i][0]==id)return BADGES[i];return['?','🏅',id,'']}
function rewardHTML(name,e,res){
 if(!res)return ''; /* BOT không tính điểm nên không có ô phần thưởng */
 var h='<div class="rw"><b>'+AVH(e)+' '+esc(name)+'</b><span class="xp">+'+res.xp+' XP</span>';
 if(res.up)h+='<span class="up">⬆ Lên cấp '+(res.up+1)+': '+LEVELS[res.up][2]+' '+LEVELS[res.up][1]+'</span>';
 res.nb.forEach(function(id){var b=bdg(id);h+='<span class="nb">'+b[1]+' '+b[2]+'</span>'});
 return h+'</div>';
}
function celebrate(res){var n=0;res.forEach(function(r){n+=r.nb.length+(r.up?1:0)});if(n)setTimeout(function(){snd('badge')},700)}

/* ================= HEADER & ĐIỀU HƯỚNG ================= */
function header(){
 var c=$('#gchip');if(!c)return;
 if(st.g){var n=GR[st.g].n;c.hidden=false;c.className='gchip g'+n;c.innerHTML=glab(st.g)+' <span aria-hidden="true">⇄</span>';c.setAttribute('aria-label','Đang chọn '+subjOf(st.g).name+' lớp '+n+'. Bấm để đổi môn hoặc lớp')}else c.hidden=true;
}
function kfStop(){var f=document.getElementById('kfframe');if(f)f.remove();window.KF=null}
function stopAll(){sqSimStop();kfStop();clearInterval(tm);tm=null;if(window.DTKSACK)DTKSACK.stop();if(window.DTKRESCUE)DTKRESCUE.stop();if(window.DTKFRUIT)DTKFRUIT.stop();if(window.DTKSPACE)DTKSPACE.stop();if(window.DTKGOLD)DTKGOLD.stop();if(window.DTKGODZILLA)DTKGODZILLA.stop();document.body.classList.remove('sk-on');var o=$('.ovl');if(o)o.remove()}

/* ================= CHỦ ĐỀ GIAO DIỆN (Nguyên bản · Giáng sinh) ================= */
var XMAS_S='<svg viewBox="0 0 440 170" xmlns="http://www.w3.org/2000/svg"><g stroke="#171321" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M104 96H262" fill="none" stroke="#8a5a2b" stroke-width="4"/><g fill="#a8672b"><ellipse cx="60" cy="84" rx="36" ry="17"/><path d="M34 96l-16 40h10l16-30zM78 98l6 38h10l-2-38zM46 98l-6 38h10l6-34zM68 98l14 30 10-6-12-26z"/><circle cx="26" cy="58" r="15"/></g><g fill="none" stroke="#6b3f23" stroke-width="5"><path d="M20 46L10 22M10 22L2 26M10 22L16 14M30 44L36 18M36 18L30 12M36 18L44 20"/></g><circle cx="14" cy="62" r="5" fill="#e5484d"/><circle cx="24" cy="56" r="2.5" fill="#171321"/><g fill="#a8672b"><ellipse cx="170" cy="84" rx="36" ry="17"/><path d="M144 96l-16 40h10l16-30zM188 98l6 38h10l-2-38zM156 98l-6 38h10l6-34zM178 98l14 30 10-6-12-26z"/><circle cx="136" cy="58" r="15"/></g><g fill="none" stroke="#6b3f23" stroke-width="5"><path d="M130 46L120 22M120 22L112 26M120 22L126 14M140 44L146 18M146 18L140 12M146 18L154 20"/></g><circle cx="124" cy="62" r="5" fill="#e5484d"/><circle cx="134" cy="56" r="2.5" fill="#171321"/><path d="M236 98Q236 138 258 138H396Q420 138 424 108" fill="none" stroke="#ffd23f" stroke-width="6"/><path d="M254 88H402L394 128H262Z" fill="#d62839"/><path d="M402 88Q422 84 424 64" fill="none" stroke="#d62839" stroke-width="10"/><path d="M262 100H394" fill="none" stroke="#ffd23f" stroke-width="4"/><path d="M296 90Q290 120 326 120Q364 120 352 90Z" fill="#2b2b36"/><path d="M366 92Q350 66 366 58Q386 64 382 92Z" fill="#b07a3a"/><rect x="368" y="46" width="14" height="14" fill="#3e7bfa"/><circle cx="318" cy="62" r="16" fill="#ffd2a8"/><path d="M302 64Q304 88 318 90Q332 88 334 64Q326 76 318 76Q310 76 302 64Z" fill="#fff"/><circle cx="318" cy="66" r="3.5" fill="#f08a7a"/><circle cx="312" cy="58" r="2" fill="#171321"/><circle cx="324" cy="58" r="2" fill="#171321"/><path d="M302 54Q306 30 326 32Q338 36 334 54Z" fill="#d62839"/><rect x="300" y="50" width="38" height="8" rx="4" fill="#fff"/><circle cx="336" cy="34" r="6" fill="#fff"/><path d="M300 92Q282 84 270 58" fill="none" stroke="#171321" stroke-width="15"/><path d="M300 92Q282 84 270 58" fill="none" stroke="#d62839" stroke-width="10"/><circle cx="268" cy="54" r="7" fill="#fff"/></g></svg>';
var XMAS_L='<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg"><g stroke="#171321" stroke-width="3" stroke-linejoin="round"><rect x="80" y="168" width="22" height="24" fill="#8a5a2b"/><path d="M91 34L40 100H142Z" fill="#2f9e5b"/><path d="M91 62L30 136H152Z" fill="#37b16a"/><path d="M91 92L18 176H164Z" fill="#2f9e5b"/><path d="M91 14l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z" fill="#ffd23f"/><circle cx="76" cy="96" r="6" fill="#e5484d"/><circle cx="108" cy="124" r="6" fill="#ffd23f"/><circle cx="62" cy="150" r="6" fill="#4cc9f0"/><circle cx="118" cy="158" r="6" fill="#e5484d"/><circle cx="88" cy="132" r="5" fill="#ffd23f"/><rect x="176" y="150" width="44" height="40" fill="#e5484d"/><rect x="194" y="150" width="8" height="40" fill="#ffd23f"/><rect x="176" y="165" width="44" height="8" fill="#ffd23f"/><rect x="224" y="162" width="36" height="28" fill="#3e7bfa"/><rect x="238" y="162" width="8" height="28" fill="#fff"/><rect x="190" y="124" width="32" height="26" fill="#ffd23f"/><rect x="202" y="124" width="8" height="26" fill="#e5484d"/><path d="M206 124q-14-16-20-4 8 6 20 4zM206 124q14-16 20-4-8 6-20 4z" fill="#e5484d"/></g></svg>',XMAS_R='<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg"><ellipse cx="150" cy="193" rx="70" ry="6" fill="rgba(0,0,0,.25)"/><g stroke="#171321" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M40 168Q28 118 66 108Q100 116 94 168Z" fill="#b07a3a"/><ellipse cx="66" cy="108" rx="15" ry="6" fill="#8a5a22"/><rect x="56" y="88" width="18" height="18" fill="#3e7bfa"/><rect x="62" y="88" width="6" height="18" fill="#ffd23f"/><rect x="112" y="172" width="32" height="18" rx="6" fill="#2b2b36"/><rect x="156" y="172" width="32" height="18" rx="6" fill="#2b2b36"/><path d="M104 82Q150 64 196 82L208 164Q150 180 92 164Z" fill="#d62839"/><rect x="92" y="152" width="116" height="16" rx="8" fill="#fff"/><rect x="98" y="114" width="104" height="14" fill="#2b2b36"/><rect x="138" y="111" width="24" height="20" rx="3" fill="#ffd23f"/><path d="M104 90Q84 120 100 150" fill="none" stroke="#171321" stroke-width="27"/><path d="M104 90Q84 120 100 150" fill="none" stroke="#d62839" stroke-width="21"/><circle cx="100" cy="154" r="10" fill="#fff"/><path d="M196 90Q228 80 234 46" fill="none" stroke="#171321" stroke-width="27"/><path d="M196 90Q228 80 234 46" fill="none" stroke="#d62839" stroke-width="21"/><circle cx="234" cy="40" r="11" fill="#fff"/><circle cx="150" cy="52" r="27" fill="#ffd2a8"/><path d="M124 54Q126 100 150 104Q174 100 176 54Q164 72 150 72Q136 72 124 54Z" fill="#fff"/><circle cx="150" cy="57" r="5" fill="#f08a7a"/><circle cx="140" cy="46" r="3" fill="#171321"/><circle cx="160" cy="46" r="3" fill="#171321"/><path d="M123 42Q130 4 166 8Q186 14 180 42Z" fill="#d62839"/><rect x="119" y="36" width="66" height="13" rx="6" fill="#fff"/><circle cx="186" cy="22" r="9" fill="#fff"/></g></svg>';
var sleighT=0;
function xmasStrip(){return '<div class="xmasrow" aria-hidden="true">'+XMAS_L+XMAS_R+'</div>'}
function sleighLoop(el,slow){
 clearTimeout(sleighT);
 function fly(){if(!document.body.classList.contains('th-xmas')||!el.isConnected)return;el.classList.remove('fly');void el.offsetWidth;el.classList.add('fly');}
 el.onanimationend=function(){el.classList.remove('fly');sleighT=setTimeout(fly,slow?45000:20000)};
 fly();
}
var nyFwRAF=0,nyFwResize=null,nyFwTimer=0;
function currentTheme(){
 if(st.theme==null){var saved=load('dtk_theme',null);st.theme=saved==null?'ny2027':saved}
 return st.theme;
}
function nyBanner(compact){
 if(currentTheme()!=='ny2027')return '';
 return '<div class="ny-banner'+(compact?' ny-compact':'')+'" role="banner" aria-label="Chúc mừng năm mới 2027">'
  +'<div class="ny-spark ny-s1" aria-hidden="true">✦</div>'
  +'<div class="ny-spark ny-s2" aria-hidden="true">✧</div>'
  +'<div class="ny-spark ny-s3" aria-hidden="true">✦</div>'
  +'<div class="ny-corner ny-l" aria-hidden="true">🏮</div>'
  +'<div class="ny-corner ny-r" aria-hidden="true">🏮</div>'
  +'<div class="ny-kicker">✨ CHÚC MỪNG NĂM MỚI ✨</div>'
  +'<div class="ny-headline"><span class="ny-text">HAPPY NEW YEAR</span><span class="ny-year">2027</span></div>'
  +'<p class="ny-sub">Học vui mỗi ngày · Thi giỏi tỏa sáng · Vươn tới đỉnh cao!</p>'
  +'</div>';
}
function nyFwStop(){
 if(nyFwRAF){cancelAnimationFrame(nyFwRAF);nyFwRAF=0}
 if(nyFwTimer){clearTimeout(nyFwTimer);nyFwTimer=0}
 if(nyFwResize){window.removeEventListener('resize',nyFwResize);nyFwResize=null}
 var cv=document.getElementById('nyfw');if(cv)cv.remove();
 var lg=document.getElementById('nylights');if(lg)lg.remove();
}
function nyFwStart(slow){
 if(document.getElementById('nyfw'))return;
 var lg=document.createElement('div');lg.id='nylights';lg.setAttribute('aria-hidden','true');document.body.appendChild(lg);
 var cv=document.createElement('canvas');cv.id='nyfw';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
 var ctx=cv.getContext('2d');if(!ctx)return;
 var W=0,H=0,dpr=1;
 function resize(){
  dpr=Math.min(window.devicePixelRatio||1,2);
  W=window.innerWidth;H=window.innerHeight;
  cv.width=Math.max(1,Math.floor(W*dpr));
  cv.height=Math.max(1,Math.floor(H*dpr));
  cv.style.width=W+'px';cv.style.height=H+'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);
 }
 resize();nyFwResize=resize;window.addEventListener('resize',nyFwResize);
 var pals=[
  ['#FFF6C2','#FFD24C','#FF9F1C'],
  ['#FFE0E6','#FF5D73','#FF2E63'],
  ['#D6FCFF','#3EF0FF','#00A8FF'],
  ['#FFD9F5','#FF6BD6','#C24CFF'],
  ['#DCFFE9','#4BFF9A','#12C48B']
 ];
 var rockets=[],parts=[];
 function spawnBurst(x,y,pal,big){
  var count=slow?(big?28:18):(big?58:38);
  var ring=Math.random()<0.35;
  for(var i=0;i<count;i++){
   if(parts.length>420)break;
   var ang=ring?(Math.PI*2*i/count)+(Math.random()-0.5)*0.08:Math.random()*Math.PI*2;
   var spd=ring?(big?3.6:2.7)*(0.85+Math.random()*0.25):(1.2+Math.random()*(big?4.4:3.2));
   parts.push({
    x:x,y:y,px:x,py:y,
    vx:Math.cos(ang)*spd,vy:Math.sin(ang)*spd,
    c:pal[i%pal.length],
    life:1,
    decay:(slow?0.008:0.011)+Math.random()*0.012,
    r:big?2.4+Math.random()*1.4:1.7+Math.random()*1.2,
    tw:Math.random()<0.35
   });
  }
  if(big&&!slow){
   var p2=pals[(Math.random()*pals.length)|0];
   for(var j=0;j<18;j++){
    if(parts.length>420)break;
    var a2=Math.PI*2*j/18,s2=1.4+Math.random()*0.6;
    parts.push({x:x,y:y,px:x,py:y,vx:Math.cos(a2)*s2,vy:Math.sin(a2)*s2,c:p2[0],life:1,decay:0.016,r:1.8,tw:true});
   }
  }
 }
 function launch(tx,ty){
  if(rockets.length>4)return;
  var sx=W*(0.12+Math.random()*0.76);
  var ex=tx!=null?tx:W*(0.1+Math.random()*0.8);
  var ey=ty!=null?ty:H*(0.1+Math.random()*0.38);
  var dur=slow?68:44+Math.random()*18;
  rockets.push({x:sx,y:H+8,px:sx,py:H+8,vx:(ex-sx)/dur,vy:(ey-H-8)/dur,ty:ey,t:0,dur:dur,pal:pals[(Math.random()*pals.length)|0],big:Math.random()<0.4});
 }
 function schedule(){
  if(!document.body.classList.contains('th-ny2027')||!cv.isConnected)return;
  launch();
  if(!slow&&Math.random()<0.35)nyFwTimer=setTimeout(function(){if(cv.isConnected)launch()},260);
  var delay=slow?(2400+Math.random()*1400):(750+Math.random()*950);
  nyFwTimer=setTimeout(schedule,delay);
 }
 // Bắn ngay 2 chùm pháo hoa khi vừa mở màn hình
 spawnBurst(W*0.24,H*0.24,pals[0],true);
 spawnBurst(W*0.76,H*0.2,pals[1],true);
 launch(W*0.5,H*0.18);
 nyFwTimer=setTimeout(schedule,slow?1800:900);
 function tick(){
  if(!document.body.classList.contains('th-ny2027')||!cv.isConnected){nyFwStop();return}
  ctx.clearRect(0,0,W,H);
  var i,r,p;
  for(i=rockets.length-1;i>=0;i--){
   r=rockets[i];r.px=r.x;r.py=r.y;
   r.x+=r.vx;r.y+=r.vy;r.t++;
   ctx.strokeStyle=r.pal[0];ctx.lineWidth=2.4;ctx.globalAlpha=0.9;
   ctx.beginPath();ctx.moveTo(r.px,r.py);ctx.lineTo(r.x,r.y);ctx.stroke();
   ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(r.x,r.y,2.2,0,Math.PI*2);ctx.fill();
   if(r.t>=r.dur||r.y<=r.ty){
    spawnBurst(r.x,r.y,r.pal,r.big);
    rockets.splice(i,1);
   }
  }
  for(i=parts.length-1;i>=0;i--){
   p=parts[i];p.px=p.x;p.py=p.y;
   p.vx*=0.982;p.vy*=0.982;p.vy+=slow?0.025:0.042;
   p.x+=p.vx;p.y+=p.vy;p.life-=p.decay;
   if(p.life<=0){parts.splice(i,1);continue}
   var a=p.tw&&Math.random()<0.25?p.life*0.4:p.life;
   ctx.globalAlpha=Math.max(0,a);
   ctx.strokeStyle=p.c;ctx.lineWidth=p.r;
   ctx.beginPath();ctx.moveTo(p.px,p.py);ctx.lineTo(p.x,p.y);ctx.stroke();
   ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r*0.75,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;
  nyFwRAF=requestAnimationFrame(tick);
 }
 nyFwRAF=requestAnimationFrame(tick);
}
function themeApply(){
 var t=currentTheme();
 var scr=document.body.getAttribute('data-scr');
 var xOn=t=='xmas'&&(scr=='level'||scr=='grade');
 var nyOn=t=='ny2027'&&(scr=='level'||scr=='grade'||scr=='home'||scr=='menu');
 document.body.classList.toggle('th-xmas',xOn);
 document.body.classList.toggle('th-ny2027',nyOn);
 var sn=document.getElementById('snow'),lg=document.getElementById('xlights'),sl=document.getElementById('sleigh');
 if(!xOn){clearTimeout(sleighT);[sn,lg,sl].forEach(function(e){if(e)e.remove()})}
 var slow=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 if(xOn){
  if(!lg){lg=document.createElement('div');lg.id='xlights';lg.setAttribute('aria-hidden','true');document.body.appendChild(lg)}
  if(!sn){
   sn=document.createElement('div');sn.id='snow';sn.setAttribute('aria-hidden','true');
   var n=slow?9:(window.innerWidth<700?16:28),h='';
   for(var i=0;i<n;i++){var s=2+Math.random()*4;h+='<i style="left:'+(Math.random()*100).toFixed(1)+'%;width:'+s.toFixed(1)+'px;height:'+s.toFixed(1)+'px;animation-duration:'+((8+Math.random()*10)*(slow?2:1)).toFixed(1)+'s;animation-delay:-'+(Math.random()*14).toFixed(1)+'s;opacity:'+(.5+Math.random()*.5).toFixed(2)+'"></i>'}
   sn.innerHTML=h;document.body.appendChild(sn)}
  if(!sl){sl=document.createElement('div');sl.id='sleigh';sl.setAttribute('aria-hidden','true');sl.innerHTML=XMAS_S;if(slow)sl.classList.add('slow');document.body.appendChild(sl);sleighLoop(sl,slow)}
 }
 if(nyOn)nyFwStart(slow);else nyFwStop();
}
function themeBar(){
 var t=currentTheme();
 return '<div class="themebar" role="group" aria-label="Giao diện"><span>🎨 Giao diện:</span>'
  +'<button class="chip'+(t=='ny2027'?' on':'')+'" data-act="theme" data-v="ny2027">🎆 Năm mới 2027</button>'
  +'<button class="chip'+(t=='xmas'?' on':'')+'" data-act="theme" data-v="xmas">🎄 Giáng sinh</button>'
  +'<button class="chip'+(t==''?' on':'')+'" data-act="theme" data-v="">Nguyên bản</button></div>';
}
/* ================= CHỌN CẤP HỌC ================= */
var LEVELS_={tt:{ico:'🎒',name:'Tiểu học',range:'Lớp 1 – 5',cls:'g3'},cs:{ico:'🎓',name:'THCS',range:'Lớp 6 – 9',cls:'g7'}};
function levelOf(g){var c=GR[g];return c&&c.n<=5?'tt':'cs'}
function subjIn(lv){return SUBJ.filter(function(x){return x.keys.some(function(k){return GR[k]&&levelOf(k)==lv})})}
function levelScreen(){
 stopAll();setScreen('level');header();
 app.innerHTML=nyBanner(false)
 +'<section class="hero center"><div class="eyebrow">Gameshow ôn tập cho học sinh tiểu học và THCS</div><h1 class="title">ĐẤU TRƯỜNG<span>TRI THỨC</span></h1><p>Bám sát sách <b>Kết nối tri thức</b>. Chọn cấp học của bạn để bắt đầu!</p></section>'
 +themeBar()
 +'<div class="doors lvdoors">'+['tt','cs'].map(function(lv){var L=LEVELS_[lv];return '<button class="door '+L.cls+(st.level===lv?' on':'')+'" data-act="level" data-v="'+lv+'"><span class="num">'+L.ico+'</span><span class="dl"><b>'+L.name+'</b><small>'+L.range+'</small><em>'+subjIn(lv).map(function(x){return x.short}).join(' · ')+'</em></span></button>'}).join('')+'</div>'+xmasStrip();
}
/* ================= MÀN CHỌN LỚP ================= */
function gradeScreen(){
 stopAll();setScreen('grade');header();
 var lv=st.level||load('dtk_level','')||(st.g?levelOf(st.g):'cs');st.level=lv;save('dtk_level',lv);
 var subs=subjIn(lv),sj=subs.filter(function(x){return x.id==st.subj})[0]||subs[0];st.subj=sj.id;
 var card=function(g){var c=GR[g],n=BANK[g]&&!LOADING[g]?BANK[g].length:0;
  return '<button class="door g'+c.n+(st.g===g?' on':'')+'" data-act="pickg" data-v="'+g+'"><span class="num">'+c.n+'</span><span class="dl"><b>Lớp '+c.n+'</b><small>'+c.tag+'</small><em>'+(c.soon&&!n?'🛠 Đang soạn câu hỏi':n?n+' câu hỏi · '+c.bai.length+(c.subj=='en'?' Unit':c.subj=='tn'?' chủ đề':' bài'):c.bai.length+(c.subj=='en'?' Unit':c.subj=='tn'?' chủ đề':' bài'))+'</em></span></button>'};
 app.innerHTML=nyBanner(false)
 +'<section class="hero center"><div class="eyebrow">Gameshow ôn tập cho học sinh tiểu học và THCS</div><h1 class="title">ĐẤU TRƯỜNG<span>TRI THỨC</span></h1><p>Bám sát sách <b>Kết nối tri thức</b>. Chọn môn học và lớp của bạn để bước lên sân khấu!</p></section>'
 +themeBar()
 +'<div class="lvbar"><button class="btn ghost sm" data-act="levels">◀ Đổi cấp học</button><b>'+LEVELS_[lv].ico+' '+LEVELS_[lv].name+' · '+LEVELS_[lv].range+'</b></div>'
 +'<div class="subjs" role="tablist" aria-label="Chọn môn học">'+subs.map(function(x){return '<button class="subj'+(x===sj?' on':'')+'" role="tab" aria-selected="'+(x===sj)+'" data-act="subj" data-v="'+x.id+'"><span>'+x.ico+'</span>'+x.name+'</button>'}).join('')+'</div>'
 +'<div class="doors">'+sj.keys.filter(function(k){return levelOf(k)==lv}).map(card).join('')+'</div>'+xmasStrip()
 +'<section class="panel joinbox"><h3>🌐 Có mã phòng chơi?</h3><div class="row"><input id="jcode" maxlength="5" placeholder="Nhập mã phòng (5 kí tự)" aria-label="Mã phòng" autocomplete="off" autocapitalize="characters"><button class="btn" data-act="rmjoin">Vào phòng</button></div><p class="muted small">Thầy cô hoặc bạn tạo phòng sẽ đọc mã, chiếu mã QR hoặc gửi đường link cho bạn.</p></section>';
 sj.keys.filter(function(k){return levelOf(k)==lv}).forEach(function(g){if(!GR[g].files.length)return;if(!BANK[g]&&!LOADING[g])loadGrade(g,function(){if(document.body.getAttribute('data-scr')=='grade')gradeScreen()})});
}
function openGrade(g){
 g=gkey(g);var c=GR[g];if(!c)return;
 var go=function(){
  if(c.soon&&!(BANK[g]||[]).length){dtkAlert('Câu hỏi '+subjOf(g).name+' lớp '+c.n+' đang được soạn, thầy cô sẽ cập nhật sớm. Bạn hãy chọn lớp khác nhé!');return gradeScreen()}
  st.g=g;save('dtk_grade',g);st.subj=c.subj;save('dtk_subj',c.subj);st.sel=[];st.scope='0';st.rvp=-1;menu();
 };
 loadGrade(g,go);
}

/* ================= TRANG CHỦ LỚP ================= */
function home(){
 stopAll();setScreen('home');header();
 var r=roster(),c=gcfg();
 app.innerHTML=nyBanner(false)
 +'<section class="hero"><div class="eyebrow g'+c.n+'">'+subjOf(st.g).name+' · Lớp '+c.n+' · '+bank().length+' câu hỏi · '+c.bai.length+(c.subj=='en'?' Unit':c.subj=='tn'?' chủ đề':' bài')+'</div><h1 class="title">ĐẤU TRƯỜNG<span>'+subjOf(st.g).short.toUpperCase()+' '+c.n+'</span></h1><p>Trả lời câu hỏi như trên sân khấu truyền hình: chơi đơn, đối kháng, tiếp sức hoặc chia hai đội cả lớp.</p></section>'
 +'<section class="panel"><h2>🎤 Ghi danh thí sinh</h2>'
 +'<div class="row"><input id="nm" maxlength="16" placeholder="Tên của bạn" aria-label="Tên của bạn" autocomplete="off"><button class="btn" data-act="reg">Ghi danh</button></div>'
 +'<div class="avs" role="group" aria-label="Chọn biểu tượng">'+AV.map(function(e){return '<button class="av'+(e==st.av?' on':'')+'" data-act="av" data-v="'+e+'" aria-label="Chọn '+(window.AVNAME?AVNAME(e):e)+'">'+AVH(e)+'</button>'}).join('')+'</div>'
 +'<div class="chips">'+(r.map(function(p,i){return '<span class="chip">'+AVH(p.e)+' '+esc(p.n)+' '+lvChip(p.n)+'<button class="x" data-act="del" data-v="'+i+'" aria-label="Xoá '+esc(p.n)+'">×</button></span>'}).join('')||'<em class="muted">Chưa có ai ghi danh. Trò Nhảy bao bố và Ôn tập không cần ghi danh.</em>')+'</div></section>'
 +'<div class="cta"><button class="btn big" data-act="menu">Vào sân khấu ▶</button></div>'
 +'<div class="tiles">'
 +'<button class="tile hot" data-act="room"><span>🌐</span><b>Phòng chơi trực tuyến</b><small>Tạo phòng, mời cả lớp vào bằng mã hoặc QR trên điện thoại, thi cùng lúc.</small></button>'
 +'<button class="tile" data-act="review"><span>📚</span><b>Ôn tập & luyện tập</b><small>Theo bài, theo chương, có câu nâng cao và lời giải thích.</small></button>'
 +'<button class="tile" data-act="prof"><span>🏅</span><b>Cấp độ & huy hiệu</b><small>Tích điểm kinh nghiệm, lên cấp, sưu tầm huy hiệu.</small></button>'
 +'<button class="tile" data-act="lb"><span>🏆</span><b>Bảng vàng</b><small>Điểm cao nhất trên máy này.</small></button>'
 +'</div>';
}
/* ================= PHẠM VI CÂU HỎI ================= */
function scopeInfo(){
 var s=String(st.scope),c=gcfg();
 if(s=='ck1'&&window.DTK_CK1){var ck=DTK_CK1.get(st.g);if(ck)return{name:ck.label,ck1:ck,f:function(q){return DTK_CK1.match?DTK_CK1.match(st.g,q):(q.b>=ck.min&&q.b<=ck.max)}}}
 if(s.charAt(0)=='c'){var r=c.ch[+s.slice(1)];if(r)return{name:r[0],f:function(q){return q.b>=r[1]&&q.b<=r[2]}}}
 else if(+s&&c.bai[+s-1]){var b=+s;return{name:bname(c,b)+'. '+c.bai[b-1],f:function(q){return q.b==b}}}
 return null;
}
function scopeName(){var s=scopeInfo();return s?s.name:'Tất cả các bài'}
function gamePool(){var s=scopeInfo();if(!s)return bank().filter(function(q){return q.l<4});var P=bank().filter(s.f);return s.ck1&&window.DTK_CK1?DTK_CK1.weight(st.g,P,fresh):P}
function scopeSelect(){
 var cnt={},B=bank(),c=gcfg();B.forEach(function(q){cnt[q.b]=(cnt[q.b]||0)+1});
 var h='<select id="scope" aria-label="Phạm vi câu hỏi"><option value="0">🌐 Tất cả các bài ('+B.length+' câu)</option>';
 var ck=window.DTK_CK1&&DTK_CK1.get(st.g);
 if(ck){var cn=0;if(DTK_CK1.count)cn=DTK_CK1.count(st.g,cnt);else for(var cb=ck.min;cb<=ck.max;cb++)cn+=cnt[cb]||0;if(cn)h+='<option value="ck1"'+(st.scope=='ck1'?' selected':'')+'>'+esc(ck.option)+' ('+cn+' câu)</option>'}
 c.ch.forEach(function(r,i){var n=0;for(var b=r[1];b<=r[2];b++)n+=cnt[b]||0;h+='<optgroup label="'+esc(r[0])+'"><option value="c'+i+'"'+(st.scope=='c'+i?' selected':'')+'>📘 Cả chương: '+esc(r[0].replace(/^Chương [IVXL]+\. /,''))+' ('+n+' câu)</option>';
  for(b=r[1];b<=r[2];b++){var k=cnt[b]||0;h+='<option value="'+b+'"'+(String(st.scope)==String(b)?' selected':'')+(k?'':' disabled')+'>'+esc(bname(c,b))+'. '+esc(c.bai[b-1])+' ('+(k?k+' câu':'đang soạn')+')</option>'}
  h+='</optgroup>'});
 return h+'</select>';
}
/* ===== Trả lời bằng bảng con (bang-con.js): Ai là triệu phú, Nhanh như chớp, Giải mã con số ===== */
function bangOn(){if(st.bang==null)st.bang=!!load('dtk_bang',false);return !!st.bang}
function bangPanel(){
 var on=bangOn();
 return '<section class="panel"><h3>Cách nhập đáp án</h3><div class="modes two">'
 +'<button class="mode'+(on?'':' on')+'" data-act="bang" data-v="0"><b>⌨️ Chạm / gõ</b><small>Bấm vào đáp án hoặc gõ số như bình thường.</small></button>'
 +'<button class="mode'+(on?' on':'')+'" data-act="bang" data-v="1"><b>✍️ Bảng con</b><small>Viết đáp án (A, B, C, D, ĐÚNG hoặc SAI, hoặc một con số) lên bảng con rồi giơ trước camera.</small></button></div>'
 +(on?'<h3>Camera</h3><div class="chips"><button class="chip'+(st.skface=='user'?' on':'')+'" data-act="skface" data-v="user">🤳 Camera trước</button><button class="chip'+(st.skface=='environment'?' on':'')+'" data-act="skface" data-v="environment">📷 Camera sau</button></div>'
 +'<p class="muted small">Viết <b>chữ in hoa, to, nét đậm</b> bằng bút dạ trên bảng trắng, nơi đủ sáng; đặt bảng vào khung vàng và giữ yên khoảng 1–2 giây. Số thập phân viết dấu phẩy (2,5), số hàng nghìn viết 1.000. Ở Giải mã con số đối kháng, mỗi bạn giơ bảng ở nửa màn hình của mình. Hình ảnh chỉ xử lí trên máy, lần đầu cần có mạng.</p>':'')+'</section>';
}
function bangShow(q){
 if(!window.DTKBANG)return;
 if(!bangOn()||!S||S.rv||!(S.id=='mil'||S.id=='flash'||S.id=='num'))return DTKBANG.hide();
 var me=S,i=S.i;
 DTKBANG.show(q.t,function(v){if(S!==me||S.i!==i||S.lock)return;answer(v)});
}
function bangShowNv(){
 if(!window.DTKBANG||!bangOn())return;var me=S,i=S.i;
 DTKBANG.show('num',function(v,k){if(S!==me||S.i!==i||S.lock||S.done[k])return;var inp=$('#nv'+k);if(inp)inp.value=v;nvAns(k)},{halves:true});
}
/* ================= SẢNH CHỌN TRÒ CHƠI ================= */
/* ===== Ghi danh ngay trong Sảnh chờ ===== */
function regPanel(){
 return '<section class="panel"><h3>🎤 Ghi danh thí sinh</h3><div class="row"><input id="nm" maxlength="16" placeholder="Tên của bạn" aria-label="Tên của bạn" autocomplete="off"><button class="btn" data-act="reg">Ghi danh</button></div>'
 +'<div class="avs" role="group" aria-label="Chọn biểu tượng">'+AV.map(function(e){return '<button class="av'+(e==st.av?' on':'')+'" data-act="av" data-v="'+e+'" aria-label="Chọn '+(window.AVNAME?AVNAME(e):e)+'">'+AVH(e)+'</button>'}).join('')+'</div>'
 +'<p class="muted small">Ghi danh xong, bạn vừa thêm sẽ tự được chọn làm người chơi.</p></section>';
}
function tilesRow(){
 return '<div class="tiles">'
 +'<button class="tile hot" data-act="room"><span>🌐</span><b>Phòng chơi trực tuyến</b><small>Tạo phòng, mời cả lớp vào bằng mã hoặc QR trên điện thoại, thi cùng lúc.</small></button>'
 +'<button class="tile" data-act="review"><span>📚</span><b>Ôn tập & luyện tập</b><small>Theo bài, theo chương, có câu nâng cao và lời giải thích.</small></button>'
 +'<button class="tile" data-act="prof"><span>🏅</span><b>Cấp độ & huy hiệu</b><small>Tích điểm kinh nghiệm, lên cấp, sưu tầm huy hiệu.</small></button>'
 +'<button class="tile" data-act="lb"><span>🏆</span><b>Bảng vàng</b><small>Điểm cao nhất trên máy này.</small></button></div>';
}
function menu(){
 stopAll();setScreen('menu');header();
 var g=GAMES[st.game],r=roster();
 if(g.modes){if(g.modes.indexOf(st.mode)<0)st.mode='solo'}else if(g.solo||st.mode=='turn')st.mode='solo';
 var M=MODES[st.mode],k=M.k;
 st.sel=st.sel.filter(function(i){return i<r.length}).slice(0,k);
 if(!st.sel.length&&r.length&&k==1)st.sel=[0];
 var need=g.team?0:(M.min||k),ok=g.team||(M.min?st.sel.length>=M.min:st.sel.length==k);
 app.innerHTML='<div class="bar-top"><button class="btn ghost sm" data-act="gradescr">◀ Đổi lớp</button><h2>Sảnh chờ</h2></div>'
 +nyBanner(true)
 +themeBar()
 +(window.DTKLIC?DTKLIC.bar():'')
 +ttsBar()
 +regPanel()
 +'<section class="panel"><h3>① Phạm vi câu hỏi</h3>'+scopeSelect()+'<p class="muted small">Chọn một bài hoặc một chương: mỗi câu 30 giây, có cả câu nâng cao.</p></section>'
 +'<section class="panel"><h3>② Trò chơi</h3><div class="games">'+Object.keys(GAMES).map(function(id){var x=GAMES[id];return '<button class="game'+(id==st.game?' on':'')+'" data-act="game" data-v="'+id+'"><span class="gi">'+x.ico+'</span><b>'+x.name+'</b><small>'+x.d+'</small></button>'}).join('')+'</div></section>'
 +(g.team?'<section class="panel"><h3>③ Cách trả lời</h3><div class="modes two">'
  +'<button class="mode'+(st.skcam?'':' on')+'" data-act="skcam" data-v="0"><b>👆 Chạm màn hình</b><small>Mỗi đội bấm vào đáp án ở khung của đội mình.</small></button>'
  +'<button class="mode'+(st.skcam?' on':'')+'" data-act="skcam" data-v="1"><b>📷 Động tác qua camera</b><small>Đứng trước camera: Đội Xanh bên trái, Đội Đỏ bên phải. A quay người sang trái · B quay người sang phải · C đưa hai tay lên cao vỗ tay · D mở rộng 2 tay đặt lên vai (cùi chỏ hướng ra 2 bên). Đúng: quay trái · Sai: quay phải.</small></button></div>'
  +(st.skcam?'<h3>Camera</h3><div class="chips"><button class="chip'+(st.skface=='user'?' on':'')+'" data-act="skface" data-v="user">🤳 Camera trước</button><button class="chip'+(st.skface=='environment'?' on':'')+'" data-act="skface" data-v="environment">📷 Camera sau</button></div><p class="muted small">Camera trước: học sinh nhìn thấy mình trên màn hình như soi gương. Camera sau: hướng điện thoại hoặc máy tính bảng về phía học sinh (màn hình quay về thầy cô). Có thể đổi trong trận bằng nút 🔄.</p>':'')
  +(st.skcam?'<p class="muted small">Lần đầu cần có mạng để tải bộ nhận dạng động tác và cho phép dùng camera. Hình ảnh chỉ xử lí trên máy, không gửi đi đâu.</p>':'')+'</section>':'')
 +(st.game=='mil'?'<section class="panel"><h3>Cách trả lời</h3><div class="modes two">'
  +'<button class="mode'+(st.milcam?'':' on')+'" data-act="milcam" data-v="0"><b>👆 Chạm màn hình</b><small>Bấm vào ô đáp án như bình thường.</small></button>'
  +'<button class="mode'+(st.milcam?' on':'')+'" data-act="milcam" data-v="1"><b>📷 Động tác qua camera</b><small>Thí sinh đứng trước camera, giữ động tác 1 giây để chốt: A quay người sang trái · B quay người sang phải · C đưa hai tay lên cao vỗ tay · D mở rộng 2 tay đặt lên vai (cùi chỏ hướng ra 2 bên). Câu đúng/sai: A là Đúng, B là Sai. Vẫn chạm được khi cần.</small></button></div>'
  +(st.milcam?'<h3>Camera</h3><div class="chips"><button class="chip'+(st.skface=='user'?' on':'')+'" data-act="skface" data-v="user">🤳 Camera trước</button><button class="chip'+(st.skface=='environment'?' on':'')+'" data-act="skface" data-v="environment">📷 Camera sau</button></div><p class="muted small">Lần đầu cần có mạng để tải bộ nhận dạng và cho phép dùng camera. Hình ảnh chỉ xử lí trên máy, không gửi đi đâu.</p>':'')+'</section>':'')
 +((st.game=='mil'||st.game=='flash'||st.game=='num')?bangPanel():'')
 +(st.game=='squid'?'<section class="panel"><h3>Cách trả lời</h3><div class="modes two">'
  +'<button class="mode'+(st.sqcam?'':' on')+'" data-act="sqcam" data-v="0"><b>👆 Chạm màn hình</b><small>Chạm vào phiến đá có đáp án đúng để nhảy lên.</small></button>'
  +'<button class="mode'+(st.sqcam?' on':'')+'" data-act="sqcam" data-v="1"><b>📷 Động tác qua camera</b><small>Giữ động tác 1 giây để nhảy lên phiến đá: phiến 1 quay người sang trái · phiến 2 quay người sang phải · phiến 3 đưa hai tay lên cao vỗ tay · phiến 4 mở rộng 2 tay đặt lên vai (cùi chỏ hướng ra 2 bên). Câu đúng/sai: quay trái là Đúng, quay phải là Sai. Vẫn chạm được khi cần.</small></button></div>'
  +(st.sqcam?'<h3>Camera</h3><div class="chips"><button class="chip'+(st.skface=='user'?' on':'')+'" data-act="skface" data-v="user">🤳 Camera trước</button><button class="chip'+(st.skface=='environment'?' on':'')+'" data-act="skface" data-v="environment">📷 Camera sau</button></div><p class="muted small">Đứng cách camera khoảng 2 m, thấy rõ từ đầu đến hông. Lần đầu cần có mạng để tải bộ nhận dạng và cho phép dùng camera. Hình ảnh chỉ xử lí trên máy, không gửi đi đâu.</p>':'')+'</section>':'')
 +(st.game=='fruit'?'<section class="panel"><h3>Cách điều khiển</h3><div class="modes two">'
  +'<button class="mode'+(st.frcam?' on':'')+'" data-act="frcam" data-v="1"><b>📷 Vận động qua camera</b><small>Bước sang trái, sang phải trước camera để con vật chạy theo, đứng dưới quả mang đáp án đúng khi quả rơi xuống (20 giây mỗi câu).</small></button>'
  +'<button class="mode'+(st.frcam?'':' on')+'" data-act="frcam" data-v="0"><b>👆 Chạm màn hình / bàn phím</b><small>Chạm hoặc kéo trên sân, hoặc dùng phím ← → để di chuyển con vật.</small></button></div>'
  +'<h3>'+(st.mode=='vs'?'Con vật của phe 1 (bên trái)':'Chọn con vật')+'</h3><div class="chips">'+(window.DTKFRUIT?DTKFRUIT.PETS:[]).map(function(p){return '<button class="chip'+(st.frpet==p[0]?' on':'')+'" data-act="frpet" data-v="'+p[0]+'">'+(window.DTKFRUIT?DTKFRUIT.petIcon(p[0]):'')+' '+p[1]+'</button>'}).join('')+'</div>'
  +(st.mode=='vs'?'<h3>Con vật của phe 2 (bên phải)</h3><div class="chips">'+(window.DTKFRUIT?DTKFRUIT.PETS:[]).map(function(p){return '<button class="chip'+(st.frpet2==p[0]?' on':'')+'" data-act="frpet2" data-v="'+p[0]+'">'+(window.DTKFRUIT?DTKFRUIT.petIcon(p[0]):'')+' '+p[1]+'</button>'}).join('')+'</div>':'')
  +(st.frcam?'<h3>Camera</h3><div class="chips"><button class="chip'+(st.skface=='user'?' on':'')+'" data-act="skface" data-v="user">🤳 Camera trước</button><button class="chip'+(st.skface=='environment'?' on':'')+'" data-act="skface" data-v="environment">📷 Camera sau</button></div><p class="muted small">'
   +(st.mode=='turn'?'2 đội theo lượt: một con vật, hai giỏ (Đội Xanh, Đội Đỏ). Mỗi câu một bạn ra trước camera, hai đội thay phiên nhau. Đội nào hứng đủ 10 quả trước là thắng. ':'')
   +(st.mode=='vs'?'Đối kháng: máy có 2 camera thì mỗi phe dùng một camera (có thể đặt ở hai góc lớp, chọn lại camera ngay trong trận). Máy chỉ có 1 camera thì khung hình chia đôi: phe 1 đứng bên trái, phe 2 đứng bên phải. ':'')
   +'Đứng cách camera khoảng 2 m, chừa khoảng trống hai bên để bước qua lại. Lần đầu cần có mạng để tải bộ nhận dạng và cho phép dùng camera. Hình ảnh chỉ xử lí trên máy, không gửi đi đâu.</p>':'')+'</section>':'')
 +(st.game=='gold'?'<section class="panel"><h3>Cách điều khiển</h3><div class="modes two">'
  +'<button class="mode'+(st.gdcam?'':' on')+'" data-act="gdcam" data-v="0"><b>🖱️ Bấm chuột / bàn phím</b><small>'+(st.mode=='vs'?'Bạn bên trái (xanh) bấm chuột, bạn bên phải (đỏ) nhấn phím mũi tên xuống ↓. Máy cảm ứng: chạm vào nửa sân của mình.':'Bấm chuột, chạm màn hình hoặc nhấn phím ↓ khi dây gắp thẳng hàng với khối đáp án.')+'</small></button>'
  +'<button class="mode'+(st.gdcam?' on':'')+'" data-act="gdcam" data-v="1"><b>📷 Vặn người qua camera</b><small>Chờ dây gắp thẳng hàng với khối đáp án rồi xoay thân trên sang trái hoặc sang phải khoảng 70° (gần như quay nghiêng), dây sẽ phóng ra gắp khối đó. Quay về tư thế thẳng để gắp lần sau.</small></button></div>'
  +(st.gdcam?'<h3>Camera</h3><div class="chips"><button class="chip'+(st.skface=='user'?' on':'')+'" data-act="skface" data-v="user">🤳 Camera trước</button><button class="chip'+(st.skface=='environment'?' on':'')+'" data-act="skface" data-v="environment">📷 Camera sau</button></div><p class="muted small">'
   +(st.mode=='vs'?'Đối kháng: máy có 2 camera thì mỗi bạn dùng một camera; máy chỉ có 1 camera thì khung hình chia đôi: bạn thứ nhất đứng bên trái, bạn thứ hai đứng bên phải. ':'')
   +'Đứng cách camera khoảng 2 m, thấy rõ từ đầu đến hông. Lần đầu cần có mạng để tải bộ nhận dạng và cho phép dùng camera. Hình ảnh chỉ xử lí trên máy, không gửi đi đâu.</p>':'')
  +'<p class="muted small">🟨 Đúng: vàng +1 điểm · 💎 Đúng câu 4 sao: kim cương +2 điểm · ⚫ Sai: đá 0 điểm; gắp phải 3 viên đá thì thợ mỏ kiệt sức, không gắp được nữa và thua (thanh sức mạnh trên đầu thợ mỏ tụt 1/3 sau mỗi viên đá). 🧨 Mỗi bạn có 2 thuốc nổ cho cả ván, nằm ở chân thợ mỏ: khi đang kéo lên một khối gắp nhầm, đưa hai tay thẳng ra trước camera (hoặc nhấn phím mũi tên lên ↑; bạn dùng chuột thì bấm chuột phải hoặc bấm vào thuốc nổ) để phá khối đó và gắp lại. Mỗi câu: lớp 8, 9 có 30 giây; lớp 5, 6, 7 có 60 giây; các lớp khác 70 giây.</p></section>':'')
 +(st.game=='space'?'<section class="panel"><h3>Cách điều khiển</h3><div class="modes two">'
  +'<button class="mode'+(st.spcam?' on':'')+'" data-act="spcam" data-v="1"><b>📷 Vận động qua camera</b><small>Bước sang trái, sang phải trước camera để lái tàu vũ trụ. Dừng dưới thiên thạch mang đáp án đúng đủ 5 giây để bắn laser (15 giây mỗi câu).</small></button>'
  +'<button class="mode'+(st.spcam?'':' on')+'" data-act="spcam" data-v="0"><b>👆 Chạm màn hình / bàn phím</b><small>Chạm hoặc kéo trên sân, hoặc dùng phím ← → để lái tàu.</small></button></div>'
  /* Đồ hoạ 3D hoặc 2D: mặc định 2D khi dùng camera (máy cũ mượt hơn), 3D khi chạm/bàn phím; thầy cô chọn lại được */
  +(function(){var g3=spGfx3d();return '<h3>Đồ hoạ</h3><div class="modes two">'
   +'<button class="mode'+(g3?' on':'')+'" data-act="spgfx" data-v="3d"><b>🌌 3D đẹp</b><small>Tàu, thiên thạch, người ngoài hành tinh và vụ nổ 3D. Cần máy khá mạnh, nhất là khi chơi bằng camera.</small></button>'
   +'<button class="mode'+(g3?'':' on')+'" data-act="spgfx" data-v="2d"><b>⚡ 2D nhẹ – mượt</b><small>Hình vẽ phẳng, ít hiệu ứng. Hợp máy cũ và khi chơi bằng camera.</small></button></div>'})()
  +(st.spcam?'<h3>Camera</h3><div class="chips"><button class="chip'+(st.skface=='user'?' on':'')+'" data-act="skface" data-v="user">🤳 Camera trước</button><button class="chip'+(st.skface=='environment'?' on':'')+'" data-act="skface" data-v="environment">📷 Camera sau</button></div><p class="muted small">Đứng cách camera khoảng 2 m, chừa khoảng trống hai bên để bước qua lại. Khi một câu chỉ còn dưới 5 giây, hết giờ tàu dừng ở đâu sẽ bắn vào thiên thạch ở đó. '+(st.mode=='vs'?'Đối kháng: mỗi phe nửa màn hình, câu hỏi hai bên khác nhau; máy có 2 camera thì mỗi phe dùng một camera, chỉ có 1 camera thì phe 1 đứng bên trái, phe 2 đứng bên phải khung hình. ':'')+(st.mode=='turn'?'2 đội theo lượt: mỗi câu một bạn ra lái tàu, hai đội thay phiên (mỗi đội tối đa 10 câu), mỗi đội một Trái Đất 3 lớp khiên. ':'')+'Lần đầu cần có mạng để tải bộ nhận dạng và cho phép dùng camera. Hình ảnh chỉ xử lí trên máy, không gửi đi đâu.</p>':'')+'</section>':'')
 +(st.game=='rescue'?'<section class="panel"><h3>Cách trả lời</h3><div class="modes two">'
  +'<button class="mode'+(st.rscam?' on':'')+'" data-act="rscam" data-v="1"><b>📷 Vận động qua camera</b><small>Giữ động tác khoảng 1 giây để chốt: A quay người sang trái · B quay người sang phải · C đưa hai tay lên cao và vỗ tay · D mở rộng 2 tay đặt lên vai (cùi chỏ hướng ra 2 bên). Câu đúng/sai: A là Đúng, B là Sai.</small></button>'
  +'<button class="mode'+(st.rscam?'':' on')+'" data-act="rscam" data-v="0"><b>👆 Chạm màn hình</b><small>Dùng khi máy không có camera.</small></button></div>'
  +(st.mode=='turn'?'<p class="muted small">2 đội theo lượt: mỗi đội một phòng – <b>🐶 cún con</b> của Đội Xanh, <b>🐱 mèo con</b> của Đội Đỏ. Hai đội thay nhau trả lời, mỗi lượt một bạn ra trước camera. Đội nào mở đủ 10 van trước là thắng; phòng nào ngập hoặc sai quá 3 câu thì đội đó thua.</p>'
   :'<h3>Thú cưng cần giải cứu</h3><div class="chips"><button class="chip'+(st.rspet!='cat'?' on':'')+'" data-act="rspet" data-v="dog">🐶 Cún con</button><button class="chip'+(st.rspet=='cat'?' on':'')+'" data-act="rspet" data-v="cat">🐱 Mèo con</button></div>')
  +(st.rscam?'<h3>Camera</h3><div class="chips"><button class="chip'+(st.skface=='user'?' on':'')+'" data-act="skface" data-v="user">🤳 Camera trước</button><button class="chip'+(st.skface=='environment'?' on':'')+'" data-act="skface" data-v="environment">📷 Camera sau</button></div><p class="muted small">Đứng cách camera khoảng 2 m, thấy rõ từ đầu đến hông. Lần đầu cần có mạng để tải bộ nhận dạng và cho phép dùng camera. Hình ảnh chỉ xử lí trên máy, không gửi đi đâu.</p>':'')+'</section>':'')
 +(st.game=='godzilla'&&window.DTKGODZILLA?DTKGODZILLA.lobbyHTML(st.mode):'')
 +(g.team?'':'<section class="panel"><h3>③ Chế độ</h3><div class="modes">'+Object.keys(MODES).map(function(id){var m=MODES[id],dis=g.modes?g.modes.indexOf(id)<0:(id=='turn'||g.solo&&id!='solo');return '<button class="mode'+(id==st.mode?' on':'')+'" data-act="mode" data-v="'+id+'"'+(dis?' disabled':'')+'><b>'+m.ico+' '+m.name+'</b><small>'+m.d+'</small></button>'}).join('')+'</div>'
 +(M.min?'<h3>④ Chọn từ '+M.min+' đến '+k+' thí sinh</h3><p class="muted small">Bạn chọn thứ 1, 3, 5… vào <b style="color:#7FB8FF">Đội Xanh</b>, bạn thứ 2, 4, 6… vào <b style="color:#FF9F9F">Đội Đỏ</b>. Các bạn lần lượt thay nhau ra trước camera.</p>':'<h3>④ Chọn '+need+' thí sinh</h3>')
 +'<div class="chips">'+r.map(function(p,i){var n=st.sel.indexOf(i);return '<span class="pickw"><button class="chip pick'+(n>=0?' on':'')+'" data-act="pick" data-v="'+i+'">'+(n>=0&&k>1?'<i class="ord"'+(M.min?' style="background:'+(n%2?'#E74C3C':'#3B82F6')+'"':'')+'>'+(n+1)+'</i>':'')+AVH(p.e)+' '+esc(p.n)+'</button><button class="x" data-act="del" data-v="'+i+'" aria-label="Xoá '+esc(p.n)+'">×</button></span>'}).join('')+'</div>'
 +(M.min&&st.sel.length?(function(){var T=teamsOf(st.sel.map(function(i){return r[i]}));return '<p class="small"><b style="color:#7FB8FF">🔵 Đội Xanh:</b> '+(T[0].map(function(p){return esc(p.n)}).join(', ')||'—')+'<br><b style="color:#FF9F9F">🔴 Đội Đỏ:</b> '+(T[1].map(function(p){return esc(p.n)}).join(', ')||'—')+'</p>'})():'')
 +(r.length<need?'<p class="warn">Chế độ này cần '+need+' thí sinh. Hãy ghi danh thêm '+(need-r.length)+' bạn ở khung "Ghi danh thí sinh" phía trên.</p>':'')+'</section>')
 +tilesRow()+'<div class="cta sticky"><button class="btn big" data-act="start"'+(ok?'':' disabled')+'>'+g.ico+' Bắt đầu '+g.name+'</button></div>';
 /* Tải sẵn bộ nhận dạng động tác ngay ở màn hình chuẩn bị, để vào trận là dùng được luôn */
 if(((g.team&&st.skcam)||(st.game=='mil'&&st.milcam)||(st.game=='rescue'&&st.rscam)||(st.game=='fruit'&&st.frcam)||(st.game=='space'&&st.spcam)||(st.game=='gold'&&st.gdcam)||(st.game=='squid'&&st.sqcam))&&window.DTKSACK&&DTKSACK.preload)DTKSACK.preload();
}

/* ================= CHƠI: TRÌNH BÀY CÂU HỎI ================= */
var NOSHUF=/(các|những) (đáp án|ý|phương án) trên|cả [A-D] (và|,)|^[A-D] ?(và|,) ?[A-D]\b|^(A|B|C|D)\.?$/i;
function prep(q){
 markSeen(q);
 var x={};for(var k in q)x[k]=q[k];
 if(q.t=='mc'&&!q.o.some(function(o){return NOSHUF.test(o)})){var p=shuf([0,1,2,3]);x.o=p.map(function(i){return q.o[i]});x.a=p.indexOf(q.a)}
 return x;
}
/* ===== Không lặp lại câu hỏi giữa các ván / các trò =====
   Mỗi lớp (môn) nhớ trên máy những câu đã ra gần đây. Khi chọn câu cho ván mới, câu chưa gặp được ưu tiên;
   chỉ khi hết câu mới mới dùng lại câu cũ (câu gặp lâu nhất trước). Danh sách chỉ giữ khoảng 70% kho để vòng lặp xoay vòng. */
var SEEN={g:null,list:[],set:{}},seenT=0;
function qKey(q){return q.b+':'+String(q.q).slice(0,60)+(q.s?'|'+q.s:'')}
function seenLoad(){if(SEEN.g===st.g)return;SEEN.g=st.g;SEEN.list=load('dtk_seen_'+st.g,[])||[];SEEN.set={};SEEN.list.forEach(function(k,i){SEEN.set[k]=i+1})}
function markSeen(q){
 seenLoad();var k=qKey(q);if(SEEN.set[k]){var i=SEEN.list.indexOf(k);if(i>=0)SEEN.list.splice(i,1)}
 SEEN.list.push(k);var cap=Math.max(30,Math.floor(bank().length*0.7));if(SEEN.list.length>cap)SEEN.list=SEEN.list.slice(-cap);
 SEEN.set={};SEEN.list.forEach(function(x,i){SEEN.set[x]=i+1});
 clearTimeout(seenT);seenT=setTimeout(function(){save('dtk_seen_'+SEEN.g,SEEN.list)},400);
}
/* Giãn cách câu na ná nhau: câu cùng chủ đề nhỏ (bài + c) hoặc cùng mẫu (chỉ khác số liệu) được rải xa nhau.
   Chia nhóm theo chủ đề, trong mỗi chủ đề chia theo mẫu, rồi lấy lần lượt mỗi nhóm một câu. */
function qTpl(q){return q.b+'|'+String(q.q).replace(/[0-9][0-9.,\s]*/g,'#').replace(/[–−-]\s*#/g,'#').slice(0,70)}
/* Độ giống nhau về chữ của hai câu (0..1): tỉ lệ từ chung, bỏ số */
function qWords(q){if(!q._w){var s={};String(q.q).toLowerCase().replace(/[0-9]+/g,' ').split(/[^a-zà-ỹđ]+/).forEach(function(w){if(w.length>1)s[w]=1});q._w=s}return q._w}
function qSim(x,y){var a=qWords(x),b=qWords(y),n=0,m=0,k;for(k in a){m++;if(b[k])n++}for(k in b)if(!a[k])m++;return m?n/m:0}
function rr(arr,keyf){var g={},ks=[];arr.forEach(function(q){var k=keyf(q);if(!g[k]){g[k]=[];ks.push(k)}g[k].push(q)});
 var out=[],i=0,more=true;while(more){more=false;for(var j=0;j<ks.length;j++){var x=g[ks[j]][i];if(x){out.push(x);more=true}}i++}return out}
function spread(arr){
 var g={},ks=[];arr.forEach(function(q){var k=q.b+'|'+(q.c||'');if(!g[k]){g[k]=[];ks.push(k)}g[k].push(q)});
 ks.forEach(function(k){g[k]=rr(g[k],qTpl)});
 var out=[],i=0,more=true;while(more){more=false;for(var j=0;j<ks.length;j++){var x=g[ks[j]][i];if(x){out.push(x);more=true}}i++}
 return out;
}
/* Sau khi xếp theo mức độ, tránh hai câu liền nhau cùng chủ đề/cùng mẫu (đổi chỗ với câu cùng mức phía sau) */
function unclump(L){
 function near(x,y){return x&&y&&(qTpl(x)==qTpl(y)||qSim(x,y)>=0.5)}
 for(var i=1;i<L.length;i++)if(near(L[i],L[i-1])){
  for(var j=i+1;j<L.length;j++){
   if(L[j].l!=L[i].l||near(L[j],L[i-1])||(j>i+1&&near(L[j],L[i+1])))continue;
   if((j-1>i&&near(L[i],L[j-1]))||near(L[i],L[j+1]))continue;
   var t=L[i];L[i]=L[j];L[j]=t;break}
 }
 return L;
}
/* Xếp câu: câu chưa gặp (trộn ngẫu nhiên, giãn cách câu na ná) trước, câu đã gặp (lâu nhất trước) sau */
function fresh(pool){
 seenLoad();var a=[],b=[];pool.forEach(function(q){(SEEN.set[qKey(q)]?b:a).push(q)});
 b.sort(function(x,y){return SEEN.set[qKey(x)]-SEEN.set[qKey(y)]});
 return spread(shuf(a)).concat(b);
}
function pickQs(pool,n){var s=scopeInfo(),list=s&&s.ck1&&window.DTK_CK1?DTK_CK1.sample(st.g,pool,n,fresh):fresh(pool).slice(0,n);return unclump(list.sort(function(a,b){return a.l-b.l})).map(prep)}
var RC=2*Math.PI*20;
function ring(){return '<div class="ring" aria-hidden="true"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" class="rt"/><circle cx="22" cy="22" r="20" class="rv" id="rv" stroke-dasharray="'+RC.toFixed(2)+'" stroke-dashoffset="0"/></svg><b id="rs"></b></div>'}
function setRing(left,total){
 var fb=document.getElementById('fbar');if(fb){fb.style.transform='scaleX('+(left/total).toFixed(3)+')';fb.classList.toggle('hot',left<=3)}
 var ft=document.getElementById('fltime');if(ft){ft.textContent='00:'+('0'+Math.ceil(left)).slice(-2);ft.classList.toggle('hot',left<=3)}
 var v=$('#rv'),s=$('#rs');if(!v)return;
 v.setAttribute('stroke-dashoffset',(RC*(1-left/total)).toFixed(2));
 s.textContent=Math.ceil(left);
 var w=v.parentNode.parentNode;w.classList.toggle('hot',left<=5);
}
function optsHTML(q,act){
 if(q.t=='mc')return q.o.map(function(o,i){return '<button class="opt" data-act="'+act+'" data-v="'+i+'"><b>'+'ABCD'[i]+'</b><span>'+esc(o)+'</span></button>'}).join('');
 if(q.t=='tf')return '<button class="opt tf t" data-act="'+act+'" data-v="1"><b>Đ</b><span>Đúng</span></button><button class="opt tf f" data-act="'+act+'" data-v="0"><b>S</b><span>Sai</span></button>';
 return '<div class="numin"><input id="num" inputmode="decimal" autocomplete="off" placeholder="Nhập một con số" aria-label="Đáp án"><button class="btn" data-act="'+act+'" data-v="num">Chốt</button></div>';
}
function judge(q,v){
 if(v===null)return false;
 if(q.t=='mc')return +v==q.a;
 if(q.t=='tf')return (+v==1)==q.a;
 var x=numVal(v);return isFinite(x)&&Math.abs(x-q.a)<1e-6*Math.max(1,Math.abs(q.a));
}
function markOpts(q,v,sel){
 $$(sel||'.opt').forEach(function(b){
  var i=+b.getAttribute('data-v'),right=q.t=='mc'?i==q.a:(i==1)==q.a;
  if(right)b.classList.add('ok');else if(v!==null&&String(b.getAttribute('data-v'))==String(v))b.classList.add('bad');else b.classList.add('dim');
  b.disabled=true;
 });
 var n=$('#num');if(n){n.disabled=true;n.classList.add(judge(q,v)?'ok':'bad')}
}
/* Điện thoại nằm ngang: nếu nội dung dài làm tràn màn hình thì thu nhỏ chữ từng bậc */
function fitPlay(){
 var b=document.body;b.classList.remove('tight','tighter');
 if(!(window.matchMedia&&matchMedia('(max-height:540px) and (orientation:landscape)').matches))return;
 var over=function(){return document.documentElement.scrollHeight>window.innerHeight+1};
 if(over()){b.classList.add('tight');if(over())b.classList.add('tighter')}
}
window.addEventListener('resize',function(){if(document.body.classList.contains('playing'))fitPlay()});
/* Nút loa đọc câu hỏi tiếng Anh (speak.js) */
function sayB(q,k){return window.DTKSAY?DTKSAY.btn(q,k):''}
function sayAuto(q,k){if(window.DTKSAY)DTKSAY.auto(q,k)}
/* Khung hình lớn đặt ngoài khung câu hỏi: màn hình ngang rộng thì chiếm nửa trái màn hình */
/* Nút "Đọc qua TV (AirPlay)": iPad/iPhone không truyền giọng đọc của máy sang TV → dùng giọng tự tạo (tts-tv.js) */
/* Bảo vệ Trái Đất: dùng 3D hay 2D. Chưa chọn thì: camera → 2D, chạm/bàn phím → 3D */
function spGfx3d(){var v=null;try{v=localStorage.getItem('dtk_spgfx')}catch(e){}return v=='3d'?true:v=='2d'?false:!st.spcam}
function ttsTxt(){
 var s=window.DTKTTS?DTKTTS.status():null;if(!s||!s.on)return 'Đang tắt – dùng giọng đọc của máy.';
 if(s.err&&!s.ready)return '⚠️ Chưa tải được giọng đọc ('+s.err+'). Kiểm tra mạng rồi bấm lại.';
 var warn=s.unsaved?' ⚠️ Máy không cho lưu giọng đọc nên lần sau sẽ phải tải lại (hãy giải phóng bớt dung lượng iPad).':'';
 if(s.ready)return '✅ Sẵn sàng – giọng đọc phát cùng âm thanh trò chơi, truyền được sang TV.'+warn;
 return (s.net?'⏳ Đang tải giọng đọc lần đầu (~126 MB, chỉ tải một lần)… '+s.pct+'%':'⏳ Đang mở giọng đọc đã lưu trên máy…')+warn;
}
function ttsBar(){
 if(!window.DTKTTS)return '';var o=DTKTTS.on();
 return '<div class="tts-bar"><button class="btn sm'+(o?' on':' ghost')+'" data-act="ttstv" aria-pressed="'+o+'">📺 Đọc qua TV (AirPlay): <b>'+(o?'BẬT':'TẮT')+'</b></button> <span class="muted small" id="ttsSt">'+ttsTxt()+'</span></div>';
}
if(window.DTKTTS)DTKTTS.onChange(function(){var e=document.getElementById('ttsSt');if(e)e.textContent=ttsTxt()});
function qFig(q){return q&&q.im?'<div class="qfig">'+qImg(q,'big')+'</div>':''}
function qImg(q,c){return q&&q.im?'<img class="qimg'+(c?' '+c:'')+'" src="'+esc(q.im)+'" alt="Hình minh hoạ cho câu hỏi" decoding="async">':''}
function qClass(q){var L=q.q.length+(q.o?q.o.join('').length/2:0);return L>190?' xl':L>120?' lg':''}

/* ================= TRÒ CHƠI KIỂU TRUYỀN HÌNH (mil, flash, num) ================= */
/* Kungfu tri thức: chạy trong khung phủ kín ứng dụng, dùng câu hỏi của phạm vi đã chọn */
function kfStart(src){
  var pool=gamePool().filter(function(q){return q.t=='mc'||q.t=='tf'}),r=roster();
  if(!pool.length)return dtkAlert('Phạm vi này chưa có câu trắc nghiệm.');
  kfStop();
  window.KF={qs:pool,pvp:st.sel.length==2,names:st.sel.map(function(i){return r[i]?r[i].n:''}),
    use:function(q){return !window.DTKLIC||DTKLIC.use(q)},quit:function(){kfStop();menu()}};
  var f=document.createElement('iframe');f.id='kfframe';f.allow='camera';f.src=src||('kungfu.html?v='+Date.now()); /* luôn lấy bản mới nhất */
  f.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:9000';document.body.appendChild(f);
}
/* Giải cứu thú cưng, Vượt cầu: chọn bản 3D hoặc bản 16-bit chơi cùng lúc (máy yếu) */
var ver3d=false;
function verPick(){
  var o=document.createElement('div');o.id='verpick';
  o.style.cssText='position:fixed;inset:0;z-index:9500;background:rgba(10,8,40,.94);display:flex;flex-direction:column;gap:14px;align-items:center;justify-content:center;padding:20px;text-align:center';
  o.innerHTML='<h2>Chọn phiên bản</h2><button class="btn big">🧊 Bản 3D</button><button class="btn big">👾 Bản 16-bit – chơi cùng lúc (máy yếu)</button><button class="btn ghost">Huỷ</button>';
  var b=o.querySelectorAll('button');
  b[0].onclick=function(){o.remove();var m=st.mode;ver3d=true;try{start()}finally{ver3d=false;st.mode=m}};
  b[1].onclick=function(){o.remove();duelStart()};
  b[2].onclick=function(){o.remove()};
  document.body.appendChild(o);
}
function duelStart(){
  var g=st.game;kfStart('duel16.html?g='+g+'&v='+Date.now());
  if(window.KF)KF.pvp=st.sel.length>=2||st.mode=='vs';
}
function start(){
  if((st.game=='rescue'||st.game=='squid')&&!ver3d)return verPick();
 var g=GAMES[st.game];
 if(window.DTKLIC)DTKLIC.reset();   /* bản quyền: mỗi lần vào trò chơi được thử lại vài câu */
 if(g.team)return window.DTKSACK?DTKSACK.start():dtkAlert('Không tìm thấy tệp sack.js của trò Nhảy bao bố.');
 if(st.game=='kungfu')return kfStart();
 if(st.game=='squid')return sqStart();
 if(st.game=='rescue')return window.DTKRESCUE?DTKRESCUE.start():dtkAlert('Không tìm thấy tệp rescue.js (Bản 3D). Hãy chọn Bản 16-bit để chơi.');
 if(st.game=='fruit')return window.DTKFRUIT?DTKFRUIT.start():null;
 if(st.game=='space')return window.DTKSPACE?DTKSPACE.start():dtkAlert('Không tìm thấy tệp space.js của trò Bảo vệ Trái Đất.');
 if(st.game=='gold')return window.DTKGOLD?DTKGOLD.start():null;
 if(st.game=='godzilla')return window.DTKGODZILLA?DTKGODZILLA.start():dtkAlert('Không tìm thấy tệp godzilla.js.');
 if(st.game=='num'&&st.mode=='vs')return nvStart();
 var r=roster(),si=scopeInfo(),P=gamePool(),pick=g.pick,n=g.n,time=g.time;
 var typed=P.filter(function(q){return pick.indexOf(q.t)>=0});
 if(si){if(typed.length<5){pick=['mc','tf','num'];typed=P}n=Math.min(10,typed.length);time=30}
 else if(typed.length<n)n=typed.length;
 if(!n)return dtkAlert('Phạm vi này chưa có câu hỏi phù hợp. Hãy chọn phạm vi khác.');
 var qs=pickQs(typed,n),used={};qs.forEach(function(q){used[q.q]=1});
 S={id:st.game,g:{ico:g.ico,name:g.name,time:time},qs:qs,spare:shuf(typed.filter(function(q){return !used[q.q]})),i:0,
  P:st.sel.map(function(i){return r[i]}),sc:st.sel.map(function(){return 0}),ok:st.sel.map(function(){return 0}),stk:st.sel.map(function(){return 0}),best:st.sel.map(function(){return 0}),
  xp:st.sel.map(function(){return 0}),st:0,fifty:true,swap:true,lock:false,mode:st.mode,cam:st.game=='mil'&&st.milcam,camWait:st.game=='mil'&&st.milcam};
 ask();
}
/* ===== Giải mã con số – Đối kháng chia đôi màn hình =====
   Mỗi lượt, hai bạn cùng lúc nhận hai câu KHÁC NHAU có mức độ tương đương (bốc câu đã xếp theo mức độ rồi ghép cặp liền kề).
   Mỗi bên tự nhập đáp án và bấm Chốt (hoặc Enter). Lượt kết thúc khi cả hai đã chốt hoặc hết giờ.
   Thời gian mỗi lượt: lớp 6 và lớp 7 là 60 giây (mọi môn), các lớp khác theo thời gian của trò. */
function nvTime(g){var c=gcfg();return c&&c.n<=7?60:g.time}
function nvStart(){
 var g=GAMES.num,r=roster(),si=scopeInfo(),P=gamePool();
 var typed=P.filter(function(q){return q.t=='num'});
 if(si&&typed.length<6)typed=P;
 var rounds=Math.min(si?6:g.n,Math.floor(typed.length/2));
 if(rounds<1)return dtkAlert('Phạm vi này chưa có đủ câu hỏi phù hợp. Hãy chọn phạm vi khác.');
 var qs=fresh(typed).slice(0,rounds*2).sort(function(a,b){return a.l-b.l||a.b-b.b}).map(prep),pairs=[];
 for(var i=0;i<rounds;i++){var a=qs[2*i],b=qs[2*i+1];pairs.push(Math.random()<.5?[a,b]:[b,a])}
 S={id:'num',split:true,g:{ico:g.ico,name:g.name,time:nvTime(g)},qs:pairs,i:0,
  P:st.sel.map(function(i){return r[i]}),sc:[0,0],ok:[0,0],stk:[0,0],best:[0,0],xp:[0,0],st:0,lock:false,mode:'vs'};
 nvAsk();
}
function nvAsk(){
 var pr=S.qs[S.i],g=S.g;
 setScreen('play');document.body.setAttribute('data-game','num');
 S.lock=false;S.done=[null,null];S.t0=Date.now();
 var side=function(k){var q=pr[k],p=S.P[k];
  return '<section class="nv-side nv'+k+'"><div class="nv-head">'+AVH(p.e)+'<b>'+esc(p.n)+'</b><span class="nv-sc" id="nvsc'+k+'">'+S.sc[k]+'</span></div>'
  +'<div class="qcard'+qClass(q)+'"><div class="qmeta"><span class="pill">'+esc(q.c)+'</span>'+sayB(q,'nv'+k)+stars(q.l)+'</div><p class="qtext">'+esc(q.q)+'</p>'+qImg(q)+'</div>'
  +'<div class="numin"><input id="nv'+k+'" inputmode="decimal" autocomplete="off" placeholder="Nhập một con số" aria-label="Đáp án của '+esc(p.n)+'"><button class="btn" data-act="nvans" data-v="'+k+'">Chốt</button></div>'
  +'<div class="fb" id="nvfb'+k+'" role="status" aria-live="polite"></div></section>'};
 app.innerHTML='<div class="hud"><button class="btn ghost sm" data-act="quit" aria-label="Thoát ván chơi">✕</button><span class="gname">'+g.ico+' '+g.name+' · Đối kháng</span><span class="qn">Lượt '+(S.i+1)+'/'+S.qs.length+'</span>'
  +'<span class="nv-clock">'+ring()+'</span></div>'
  +'<div class="arena g-num nv-split">'+side(0)+'<div class="nv-vs" aria-hidden="true">VS</div>'+side(1)+'</div>';
 fitPlay();clearInterval(tm);setRing(g.time,g.time);tm=setInterval(nvTick,100);bangShowNv();
}
function nvTick(){
 if(!S||!S.split||S.lock){clearInterval(tm);return}
 var left=Math.max(0,S.g.time-(Date.now()-S.t0)/1000);
 setRing(left,S.g.time);
 if(left>0&&left<=5)snd('beat',left);
 if(left<=0)nvEnd();
}
function nvAns(k){
 if(!S||!S.split||S.lock||S.done[k])return;
 var inp=$('#nv'+k);if(!inp)return;var v=inp.value.trim();if(!v){inp.focus();return}
 if(window.DTKLIC&&!DTKLIC.use(S.qs[S.i][k]))return;
 S.done[k]={v:v,left:Math.max(0,S.g.time-(Date.now()-S.t0)/1000)};
 inp.disabled=true;var b=document.querySelector('[data-act="nvans"][data-v="'+k+'"]');if(b)b.disabled=true;
 var fb=$('#nvfb'+k);if(fb){fb.className='fb wait';fb.textContent='🔒 Đã chốt – chờ bạn kia…'}
 snd('tick');
 if(S.done[0]&&S.done[1])nvEnd();else{var o=$('#nv'+(1-k));if(o&&!('ontouchstart' in window))o.focus()}
}
function nvEnd(){
 if(!S||S.lock)return;S.lock=true;clearInterval(tm);
 var pr=S.qs[S.i],anyOk=false;
 [0,1].forEach(function(k){
  var q=pr[k],d=S.done[k],v=d?d.v:null,ok=judge(q,v),fb=$('#nvfb'+k),inp=$('#nv'+k),pts=0;
  if(inp){inp.disabled=true;inp.classList.add(ok?'ok':'bad')}
  var b=document.querySelector('[data-act="nvans"][data-v="'+k+'"]');if(b)b.disabled=true;
  if(ok){anyOk=true;pts=100*Math.min(q.l,3)+Math.round(d.left/S.g.time*50);S.sc[k]+=pts;S.ok[k]++;S.stk[k]++;if(S.stk[k]>S.best[k])S.best[k]=S.stk[k];S.xp[k]+=10+2*q.l+Math.min(S.stk[k],5)*2}
  else S.stk[k]=0;
  var sc=$('#nvsc'+k);if(sc)sc.textContent=S.sc[k];
  if(fb){fb.className='fb '+(ok?'good':'bad');fb.innerHTML=ok?'✅ Chính xác! <b>+'+pts+'</b>':(v===null?'⏰ Hết giờ! ':'❌ Chưa đúng. ')+'Đáp án: <b>'+esc(ansText(q))+'</b>'+(q.e?'<small>'+esc(q.e)+'</small>':'')}
  if(!ok){var qc=document.querySelector('.nv'+k+' .qcard');if(qc)qc.classList.add('shake')}
 });
 snd(anyOk?'ok':'bad');fitPlay();
 var me=S,slow=!(S.done[0]&&judge(pr[0],S.done[0].v))||!(S.done[1]&&judge(pr[1],S.done[1].v));
 setTimeout(function(){if(S!==me)return;S.i++;S.i<S.qs.length?nvAsk():end()},slow?4200:2200);
}
function who(){return S.rv?0:S.mode=='vs'?S.i%2:S.mode=='relay'?S.i%3:0}
function ask(){
 var q=S.qs[S.i],g=S.g,w=who(),p=S.P[w],team=S.mode=='relay',mil=S.id=='mil'&&!S.rv;
 var keepCam=S.cam?document.getElementById('gcbox'):null;
 setScreen('play');S.lock=false;S.sus=false;S.t0=Date.now();S.armed=false;S.calm=0;S.hv=null;document.body.setAttribute('data-game',S.rv?'rv':S.id);
 var score=S.rv?'<span class="sc">✔ '+S.sc[0]+'</span>':team?'<span class="sc">Đội '+S.sc.reduce(function(a,b){return a+b},0)+'</span>':S.P.map(function(x,i){return '<span class="sc'+(i==w&&S.P.length>1?' cur':'')+'">'+AVH(x.e)+' '+S.sc[i]+'</span>'}).join('');
 var ladder=mil?'<ol class="ladder" aria-label="Thang tiền thưởng">'+S.qs.map(function(x,i){return '<li class="'+(i==S.i?'cur':i<S.i?'done':'')+(i==4||i==9?' safe':'')+'"><span>'+(i+1)+'</span><em>'+(i<S.i?'◆ ':'')+'</em>'+LADDER[i].toLocaleString('vi-VN')+'</li>'}).join('')+'</ol>':'';
 var fl=S.id=='flash'&&!S.rv;
 app.innerHTML='<div class="hud"><button class="btn ghost sm" data-act="quit" aria-label="Thoát ván chơi">✕</button><span class="gname">'+g.ico+' '+g.name+'</span><span class="qn">Câu '+(S.i+1)+'/'+S.qs.length+'</span>'+(S.rv?'':'<span class="turn">'+AVH(p.e)+' '+esc(p.n)+(team?' cầm gậy':'')+'</span>')+'<span class="scores">'+score+'</span></div>'
 +(fl?flashArena(q,w):'<div class="arena g-'+(S.rv?'rv':S.id)+(mil?' has-ladder':'')+'">'+ladder
 +(mil?'<div class="tools life">'+(S.fifty&&q.t=='mc'?'<button class="lf" data-act="fifty" aria-label="Trợ giúp 50:50">50:50</button>':'<span class="lf used">50:50</span>')+(S.swap&&S.spare.length?'<button class="lf" data-act="swap" aria-label="Đổi câu hỏi">⇄</button>':'<span class="lf used">⇄</span>')+'</div>'+(S.cam?'<div class="mil-stage cam"><div id="gcslot"></div></div>':'<div class="mil-stage" aria-hidden="true"><i></i></div>'):'')
 +'<div class="qcard'+qClass(q)+'"><div class="qmeta"><span class="pill">'+esc(q.c)+'</span>'+sayB(q)+stars(q.l)+(q.b?'<span class="muted">'+esc(bname(gcfg(),q.b))+'</span>':'')+(mil?'<span class="prize">💰 '+LADDER[S.i].toLocaleString('vi-VN')+'</span>':'')+(fl?'<span class="fx-sc">⚡ '+S.sc[w]+'</span>':'')+'</div>'+(S.rv?'':ring())+'<p class="qtext">'+esc(q.q)+'</p>'+qImg(q)+(fl?'<div class="fbar" aria-hidden="true"><i id="fbar"></i></div>':'')+'</div>'
 +'<div class="answers'+(q.t=='tf'?' two':'')+'">'+optsHTML(q,'ans')+'</div>'
 +(mil?'':'<div class="tools"></div>')
 +'<div id="fb" class="fb" role="status" aria-live="polite"></div>'+qFig(q)+'</div>');
 var inp=$('#num');if(inp&&!('ontouchstart' in window))inp.focus();
 if(mil&&S.cam)milCamMount(keepCam,q);
 sayAuto(q);bangShow(q);
 S.lastSec=0;fitPlay();clearInterval(tm);if(!S.rv){setRing(g.time,g.time);tm=setInterval(tick,100)}
 if(mil){var me=S;snd('milQ');setTimeout(function(){if(S===me&&!S.lock&&document.body.getAttribute('data-scr')=='play')snd('bedOn')},1000)}
}
/* Nhanh như chớp: bố cục kiểu trường quay – cột tiến độ dạng ống tia chớp bên trái, thí sinh ở giữa, thanh câu hỏi neon và đồng hồ số ở dưới */
function flashArena(q,w){
 var tube='<ol class="fl-tube" aria-label="Tiến độ câu hỏi">'+S.qs.map(function(x,i){return '<li class="'+(i==S.i?'cur':i<S.i?'done':'')+'">'+(i+1)+'</li>'}).join('')+'</ol>';
 var ppl='<div class="fl-who">'+S.P.map(function(p,i){var cur=S.mode=='relay'||i==w;return '<div class="fl-p'+(cur?' cur':'')+'"><i>'+AVH(p.e)+'</i><b>'+esc(p.n)+'</b><span'+(i==w?' class="fx-sc"':'')+'>⚡ '+S.sc[i]+'</span></div>'}).join('')+'</div>';
 return '<div class="arena g-flash fl2">'+tube
  +'<div class="fl-stage">'+ppl+'<div class="fl-meta"><span class="pill">'+esc(q.c)+'</span>'+sayB(q)+stars(q.l)+(q.b?'<span>'+esc(bname(gcfg(),q.b))+'</span>':'')+'</div></div>'
  +'<div class="qcard fl-bar'+qClass(q)+'"><p class="qtext">'+esc(q.q)+'</p>'+qImg(q)+'<div class="fl-time" id="fltime" aria-label="Thời gian còn lại">00:'+('0'+S.g.time).slice(-2)+'</div><div class="fbar" aria-hidden="true"><i id="fbar"></i></div></div>'
  +'<div class="answers'+(q.t=='tf'?' two':'')+'">'+optsHTML(q,'ans')+'</div>'
  +'<div id="fb" class="fb" role="status" aria-live="polite"></div>'+qFig(q)+'</div>';
}
/* ===== Ai là triệu phú – trả lời bằng động tác qua camera =====
   Khung camera nằm giữa sân khấu và được giữ nguyên giữa các câu (không phải mở lại camera).
   Giữ một động tác 1 giây thì chốt đáp án; sau mỗi câu phải hạ tay xuống rồi mới trả lời câu mới. */
/* Động tác giống trò Giải cứu: A quay trái · B quay phải · C vỗ tay trên đầu · D mở rộng 2 tay đặt lên vai (cùi chỏ hướng ra 2 bên); đúng/sai: A = Đúng, B = Sai */
var MGES=[['↩️','Quay trái'],['↪️','Quay phải'],['👏','Vỗ tay'],['👐','Tay lên vai']],MGNAME={L:'↩️ Quay trái',R:'Quay phải ↪️',C:'👏 Vỗ tay',D:'👐 Tay lên vai (mở rộng)'};
/* Nhận dạng động tác D mới: 2 tay mở rộng vai và đặt trên vai (cùi chỏ hướng ra 2 bên) */
function dtkHandsOnShoulders(lm,ar,baseSw){
 if(!lm)return false;
 var r=ar>0?ar:1;
 var P=function(i){var p=lm[i];return p?{x:p.x*r,y:p.y,v:p.visibility==null?1:p.visibility}:{x:0,y:0,v:0}};
 var ls=P(11),rs=P(12),le=P(13),re=P(14),lw=P(15),rw=P(16),li=P(19),ri=P(20);
 if(ls.v<.4||rs.v<.4||le.v<.35||re.v<.35||lw.v<.35||rw.v<.35)return false;
 var sw=Math.hypot(ls.x-rs.x,ls.y-rs.y);
 if(sw<.04||(baseSw&&sw<.72*baseSw))return false;
 var my=(ls.y+rs.y)/2,sg=ls.x>rs.x?1:-1;
 /* Cùi chỏ hướng rộng ra 2 bên vai (đặc trưng của động tác) */
 if((le.x-ls.x)*sg<.22*sw||(re.x-rs.x)*sg>-.22*sw)return false;
 if(Math.hypot(le.x-re.x,le.y-re.y)<1.5*sw)return false;
 /* Cùi chỏ ở tầm ngang vai (không buông xuống eo, không giơ thẳng lên trời) */
 if(le.y<my-.38*sw||le.y>my+.62*sw||re.y<my-.38*sw||re.y>my+.62*sw)return false;
 /* Không tính khi hai cổ tay giơ quá cao trên đầu (nhường cho động tác C: vỗ tay) */
 if(lw.y<my-.42*sw&&rw.y<my-.42*sw)return false;
 if(lw.y<my-.45*sw||lw.y>my+.52*sw||rw.y<my-.45*sw||rw.y>my+.52*sw)return false;
 /* Hai bàn tay / đầu ngón tay đặt lên vai cùng bên và tách nhau */
 var dTo=function(w,f,sh){var d=Math.hypot(w.x-sh.x,w.y-sh.y);if(f.v>.35)d=Math.min(d,Math.hypot(f.x-sh.x,f.y-sh.y));return d};
 return dTo(lw,li,ls)<.58*sw&&dTo(rw,ri,rs)<.58*sw&&Math.hypot(lw.x-rw.x,lw.y-rw.y)>.45*sw;
}
function dtkPatchGcam(){
 var gc=window.DTKSACK&&DTKSACK.gcam;
 if(!gc||typeof gc.body!='function'||gc._shPatched)return;
 gc._shPatched=true;
 var origBody=gc.body;
 gc.body=function(){
  var bd=origBody.apply(this,arguments);
  if(!bd||typeof bd.classify!='function'||bd._shPatched)return bd;
  bd._shPatched=true;
  var origCf=bd.classify;
  bd.classify=function(lm,ar,now){
   var g=origCf.call(this,lm,ar,now);
   if(g==='D')g=null;
   if(!g&&bd.B&&dtkHandsOnShoulders(lm,ar,bd.B.sw))return 'D';
   return g;
  };
  return bd;
 };
}
window.DTKPATCH_GCAM=dtkPatchGcam;
window.addEventListener('load',dtkPatchGcam);
/* Chữ hiện trên khung camera khi chưa có động tác: đang ghi nhớ tư thế chuẩn thì nhắc đứng thẳng */
function gcIdle(bd){return bd&&!bd.B?'🧍 Đứng thẳng, nhìn màn hình… '+Math.round(bd.prog()*100)+'%':''}
function milCamMount(keep,q){
 var slot=$('#gcslot');if(!slot)return;
 if(keep){slot.parentNode.replaceChild(keep,slot);[].forEach.call(keep.querySelectorAll('video'),function(v){var p=v.play();if(p&&p.catch)p.catch(function(){})})}
 else{var d=document.createElement('div');d.id='gcbox';d.className='gc-box';d.innerHTML='<video class="gc-bg" playsinline muted autoplay></video><video class="gc-sharp" playsinline muted autoplay aria-hidden="true"></video><span class="gc-zone" aria-hidden="true"></span><canvas></canvas><span class="gc-ges" id="gcges"></span><div class="gc-msg"></div><button class="gc-flip" data-act="mcflip" aria-label="Đổi camera trước hoặc sau">🔄</button>';slot.parentNode.replaceChild(d,slot);milCamStart()}
 /* Ghi động tác tương ứng lên từng ô đáp án */
 $$('.opt').forEach(function(b){var v=+b.getAttribute('data-v'),gi=q.t=='tf'?(v==1?0:1):v;if(MGES[gi])b.insertAdjacentHTML('beforeend','<i class="mges">'+MGES[gi][0]+' '+MGES[gi][1]+'</i>')});
 if(S.camWait&&!$('#mcwait'))document.querySelector('.arena').insertAdjacentHTML('beforeend','<div class="sk-waitcam" id="mcwait"><div><b>📷 Đang chuẩn bị camera…</b><small>Đứng thẳng, nhìn vào màn hình, thấy rõ đầu, vai và hai tay để máy ghi nhớ tư thế. Đồng hồ chỉ chạy khi máy đã nhận ra em.</small><button class="btn ghost sm" data-act="mcgo">Bắt đầu luôn (chạm để trả lời)</button></div></div>');
}
function milCamStart(){
 var box=$('#gcbox');if(!box||!window.DTKSACK||!DTKSACK.gcam)return milCamReady();
 dtkPatchGcam();
 var me=S;setTimeout(function(){if(S===me)milCamReady()},25000);
 /* Mỗi lần mở camera thì ghi nhớ lại tư thế chuẩn của thí sinh */
 var bd=S.bd=DTKSACK.gcam.body&&DTKSACK.gcam.body();
 DTKSACK.gcam.start(box,milGesture,bd?bd.classify:null).then(function(ok){if(S===me&&(!ok||!bd))milCamReady()});
}
function milCamReady(){if(!S||!S.camWait)return;S.camWait=false;var w=$('#mcwait');if(w)w.remove();if(!S.lock)S.t0=Date.now()}
function milGesture(g,now){
 var gs=$('#gcges');if(gs)gs.textContent=g?MGNAME[g]:gcIdle(S&&S.bd);
 if(S&&S.camWait&&S.bd&&S.bd.B)milCamReady();
 if(!S||S.id!='mil'||!S.cam||S.lock||S.camWait){if(S)S.hv=null;return}
 if(!S.armed){if(!g){if(!S.calm)S.calm=now;if(now-S.calm>300)S.armed=true}else S.calm=0;return}
 var q=S.qs[S.i],v=window.DTKSACK?DTKSACK.gcam.gestVal(q,g):null,b=v!=null?$('.opt[data-v="'+v+'"]'):null;
 if(b&&b.disabled){v=null;b=null}
 $$('.opt').forEach(function(x){var on=x===b;x.classList.toggle('hold',on);if(!on)x.style.removeProperty('--hp')});
 if(v==null){S.hv=null;return}
 if(S.hv!==v){S.hv=v;S.hs=now}
 var pr=Math.min(1,(now-S.hs)/1000);b.style.setProperty('--hp',Math.round(pr*100)+'%');
 if(pr>=1){S.hv=null;b.classList.remove('hold');answer(v)}
}function tick(){
  if(!S||S.lock){clearInterval(tm);return}
 if(S.camWait){S.t0=Date.now();setRing(S.g.time,S.g.time);return}
 var left=Math.max(0,S.g.time-(Date.now()-S.t0)/1000);
 setRing(left,S.g.time);
 if(S.id=='flash'&&!S.rv){var sec=Math.ceil(left);if(sec!=S.lastSec){S.lastSec=sec;if(left>5)snd('tick')}}
 if(left>0&&left<=5)snd('beat',left);
 if(left<=0)answer(null);
}
function fifty(){var q=S.qs[S.i];S.fifty=false;shuf([0,1,2,3].filter(function(i){return i!=q.a})).slice(0,2).forEach(function(i){var o=$('.opt[data-v="'+i+'"]');if(o){o.classList.add('gone');o.disabled=true}});var b=$('[data-act="fifty"]');if(b)b.outerHTML='<span class="lf used">50:50</span>'}
function swapQ(){if(!S.spare.length)return;var q=S.qs[S.i],c=null;for(var i=0;i<S.spare.length;i++)if(S.spare[i].t==q.t){c=S.spare.splice(i,1)[0];break}if(!c)c=S.spare.shift();S.qs[S.i]=prep(c);S.swap=false;ask()}
function answer(v){
 if(!S||S.lock)return;
 if(window.DTKLIC&&!DTKLIC.use(S.qs[S.i]))return;
 if(window.SND&&SND.bedOff)SND.bedOff();
 /* Ai là triệu phú: đáp án được chọn sáng màu cam chờ một nhịp rồi mới công bố đúng/sai */
 if(S.id=='mil'&&!S.rv&&v!==null&&!S.sus){
  S.lock=true;clearInterval(tm);var me=S,sel=$('.opt[data-v="'+v+'"]');if(sel)sel.classList.add('lockin');
  $$('.opt').forEach(function(b){b.disabled=true});$$('.tools.life .lf').forEach(function(b){b.disabled=true});
  snd('milLock');setTimeout(function(){if(S!==me)return;S.lock=false;S.sus=true;if(sel)sel.classList.remove('lockin');answer(v)},1500);return;
 }
 S.lock=true;clearInterval(tm);
 var q=S.qs[S.i],left=Math.max(0,S.g.time-(Date.now()-S.t0)/1000),w=who(),ok=judge(q,v),pts=0;
 if(ok){
  pts=S.id=='mil'?LADDER[S.i]:S.id=='flash'?100+Math.round(left/S.g.time*100):100*Math.min(q.l,3)+Math.round(left/S.g.time*50);
  S.st++;if(S.mode=='relay')pts+=Math.min(S.st-1,5)*20;
  S.sc[w]+=S.rv?1:pts;S.ok[w]++;S.stk[w]++;if(S.stk[w]>S.best[w])S.best[w]=S.stk[w];
  S.xp[w]+=S.rv?5+q.l:10+2*q.l+Math.min(S.stk[w],5)*2;
  snd(S.rv?'ok':S.id=='mil'?'milOk':S.id=='flash'?'zap':'ok');
 }else{S.st=0;S.stk[w]=0;if(S.rv)S.wrong.push(S.qs[S.i]);snd(S.id=='mil'&&!S.rv?'milBad':'bad')}
 markOpts(q,v);
 var t=$('.tools');if(t&&!t.classList.contains('life'))t.innerHTML='';
 if(ok&&S.id=='flash'&&!S.rv){var sc=$('.fx-sc');if(sc)sc.textContent='⚡ '+S.sc[w];var qc=$('.qcard');if(qc)qc.insertAdjacentHTML('beforeend','<span class="fx-pop">+'+pts+'</span>')}
 var fb=$('#fb');fb.className='fb '+(ok?'good':'bad');
 fb.innerHTML=ok?'✅ Chính xác!'+(S.rv?'':' <b>+'+pts+'</b>')+(q.e&&S.rv?'<small>'+esc(q.e)+'</small>':'')
  :(v===null?'⏰ Hết giờ! ':'❌ Chưa đúng. ')+'Đáp án: <b>'+esc(ansText(q))+'</b>'+(q.e?'<small>'+esc(q.e)+'</small>':'');
 if(!ok)document.querySelector('.qcard').classList.add('shake');
 fitPlay();
 if(S.rv){fb.insertAdjacentHTML('beforeend','<button class="btn" data-act="next">'+(S.i+1<S.qs.length?'Câu tiếp ▶':'Xem kết quả')+'</button>');var nb=$('[data-act="next"]');if(nb)nb.focus();return}
 var d=ok?1500:(q.e?3200:2300),me=S;
 setTimeout(function(){
  if(S!==me)return;
  if(!ok&&S.id=='mil'&&S.mode=='solo')return end();
  next();
 },d);
}
function next(){if(!S)return;S.i++;S.i<S.qs.length?ask():end()}
function confetti(n){var h='';for(var i=0;i<(n||28);i++)h+='<span class="cf" style="left:'+Math.floor(Math.random()*98)+'%;animation-duration:'+(3+Math.random()*3).toFixed(1)+'s;animation-delay:'+(Math.random()*2).toFixed(1)+'s">'+['🎉','🎊','⭐','✨','🏅'][i%5]+'</span>';return '<div class="cfx" aria-hidden="true">'+h+'</div>'}
function end(){
 clearInterval(tm);if(S.rv)return rend();
 setScreen('result');
 var id=S.id,mode=S.mode,sum=S.sc.reduce(function(a,b){return a+b},0),n=S.qs.length;
 var tot=S.sc.map(function(s,i){return{p:S.P[i],s:s,i:i}}).sort(function(a,b){return b.s-a.s});
 var entries=mode=='relay'?[{n:'Đội '+S.P.map(function(p){return p.n}).join(', '),e:'🏃',g:id,s:sum}]:tot.map(function(x){return{n:x.p.n,e:x.p.e,g:id,s:x.s}});
 var lb=load(K('lb'),[]).concat(entries);lb.sort(function(a,b){return b.s-a.s});save(K('lb'),lb.slice(0,60));
 var res=S.P.map(function(p,i){
  var b=[],ok=S.ok[i];
  if(id=='mil'&&mode=='solo'&&ok==n&&n>=5)b.push('mil');
  if(id=='flash'&&mode=='solo'&&ok>=8)b.push('flash');
  if(id=='num'&&mode=='solo'&&ok==n&&n>=5)b.push('num');
  return {p:p,r:award(p.n,{xp:S.xp[i],streak:S.best[i],badges:b})};
 });
 var won=mode=='solo'?S.ok[0]>=Math.ceil(n*0.7):true;
 var tie=mode=='vs'&&tot[0].s==tot[1].s;
 var title=mode=='relay'?'Cả đội về đích với '+sum+' điểm!':mode=='vs'?(tie?'Hai bạn hoà nhau!':esc(tot[0].p.n)+' chiến thắng!'):id=='mil'?(S.ok[0]==n?'Triệu phú tri thức!':'Bạn dừng ở câu '+(S.i+1)):'Bạn đạt '+sum+' điểm!';
 /* Thắng: avatar có hào quang; thua: cúi mặt buồn */
 var podium='<div class="res-avs">'+(mode=='relay'?S.P.map(function(p){return AVH(p.e,'win','full')}).join(''):mode=='vs'?tot.map(function(x,k){return AVH(x.p.e,tie?'happy':k==0?'win':'sad','full')}).join(''):AVH(S.P[0].e,won?'win':'sad','full'))+'</div>';
 app.innerHTML=(won?confetti():'')+'<section class="hero center result">'+podium+'<h1 class="title sm">'+title+'</h1><p>'+S.g.ico+' '+S.g.name+' · '+esc(scopeName())+'</p></section>'
 +'<div class="board">'+tot.map(function(x,k){return '<div class="'+(k==0&&tot.length>1&&x.s>tot[1].s?'first':'')+'"><span>'+AVH(x.p.e)+' '+esc(x.p.n)+' <small>đúng '+S.ok[x.i]+'/'+(mode=='solo'||S.split?(id=='mil'?S.i+1:n):Math.floor((n-x.i+S.P.length-1)/S.P.length))+'</small></span><b>'+x.s.toLocaleString('vi-VN')+'</b></div>'}).join('')+'</div>'
 +'<div class="rewards">'+res.map(function(x){return rewardHTML(x.p.n,x.p.e,x.r)}).join('')+'</div>'
 +'<div class="cta"><button class="btn big" data-act="start">↻ Chơi lại</button><button class="btn ghost" data-act="menu">Đổi trò chơi</button></div><div id="lbx"></div>';
 if(won)snd('win');celebrate(res.map(function(x){return x.r}));
 showLB(id,$('#lbx'));
 S={id:null};
}
function quit(){if(confirm('Thoát ván chơi này?')){var rv=S&&S.rv;stopAll();clearInterval(qt);S=null;Q=null;rv?review():menu()}}

/* ================= ÔN TẬP & LUYỆN TẬP ================= */
function rvPool(){var s=scopeInfo(),P=s?bank().filter(s.f):bank();return P.filter(function(q){return st.rlv=='all'||(st.rlv=='basic'?q.l<3:q.l>=3)})}
function review(){
 stopAll();setScreen('review');header();
 var r=roster(),n=rvPool().length;
 app.innerHTML='<div class="bar-top"><button class="btn ghost sm" data-act="home">◀ Quay lại</button><h2>📚 Ôn tập & luyện tập</h2></div>'
 +'<section class="panel"><p class="muted">Không tính giờ. Mỗi câu hiện đáp án và lời giải thích; cuối lượt được ôn lại những câu làm sai.</p>'
 +'<h3>Phạm vi</h3>'+scopeSelect()
 +'<h3>Mức độ</h3><div class="chips">'+[['all','Tất cả'],['basic','Cơ bản'],['adv','Khó & nâng cao']].map(function(x){return '<button class="chip'+(st.rlv==x[0]?' on':'')+'" data-act="rlv" data-v="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div>'
 +'<h3>Số câu mỗi lượt</h3><div class="chips">'+[10,15,20,0].map(function(x){return '<button class="chip'+(st.rn==x?' on':'')+'" data-act="rn" data-v="'+x+'">'+(x||'Tất cả')+'</button>'}).join('')+'</div>'
 +(r.length?'<h3>Ai ôn tập? <small class="muted">(để nhận điểm kinh nghiệm)</small></h3><div class="chips"><button class="chip'+(st.rvp<0?' on':'')+'" data-act="rvp" data-v="-1">👤 Khách</button>'+r.map(function(p,i){return '<button class="chip'+(st.rvp==i?' on':'')+'" data-act="rvp" data-v="'+i+'">'+AVH(p.e)+' '+esc(p.n)+'</button>'}).join('')+'</div>':'')
 +'</section><div class="cta"><button class="btn big" data-act="rstart"'+(n?'':' disabled')+'>Bắt đầu ôn ('+(st.rn&&st.rn<n?st.rn:n)+' câu)</button></div>';
}
function rrun(qs){
 var r=roster(),p=st.rvp>=0&&r[st.rvp]?r[st.rvp]:{n:'Khách',e:'👤',guest:1};
 S={id:'rv',rv:true,g:{ico:'📚',name:'Ôn tập',time:0},qs:qs,i:0,P:[p],sc:[0],ok:[0],stk:[0],best:[0],xp:[0],st:0,mode:'solo',wrong:[],lock:false};
 ask();
}
function rend(){
 setScreen('result');
 var w=S.wrong,n=S.qs.length,ok=S.sc[0],p=S.P[0],res=null;
 if(!p.guest)res=award(p.n,{xp:S.xp[0],streak:S.best[0],review:true,badges:ok==n&&n>=10?['perfect']:[]});
 var pc=Math.round(ok*100/n);
 app.innerHTML=(pc>=80?confetti(20):'')+'<section class="hero center result"><div class="trophy">'+(pc==100?'💯':pc>=80?'🌟':pc>=50?'👍':'💪')+'</div><h1 class="title sm">Đúng '+ok+'/'+n+' câu ('+pc+'%)</h1><p>'+esc(scopeName())+'</p></section>'
 +(res?'<div class="rewards">'+rewardHTML(p.n,p.e,res)+'</div>':'<p class="muted center">Ghi danh và chọn tên trước khi ôn để được cộng điểm kinh nghiệm.</p>')
 +(w.length?'<h2>Các câu cần ôn lại</h2><div class="wrongs">'+w.map(function(q){return '<div><p>'+esc(q.q)+'</p>'+qImg(q,'sm')+'<b>✔ '+esc(q.t=='mc'?q.o[q.a]:ansText(q))+'</b>'+(q.e?'<small>'+esc(q.e)+'</small>':'')+'</div>'}).join('')+'</div>':'<p class="center">Tuyệt vời, bạn không sai câu nào!</p>')
 +'<div class="cta">'+(w.length?'<button class="btn big" data-act="rwrong">Ôn lại '+w.length+' câu sai</button>':'')+'<button class="btn ghost" data-act="review">Chọn phạm vi khác</button></div>';
 if(res)celebrate([res]);if(pc>=80)snd('win');
}

/* ================= HỒ SƠ & BẢNG VÀNG ================= */
function profile(){
 stopAll();setScreen('prof');header();
 var r=roster(),all=profs();
 app.innerHTML='<div class="bar-top"><button class="btn ghost sm" data-act="home">◀ Quay lại</button><h2>🏅 Cấp độ & huy hiệu</h2></div>'
 +(r.length?r.map(function(x){var p=all[x.n]||{xp:0,n:0,b:{}},i=lvOf(p.xp),nx=LEVELS[i+1],pc=nx?Math.round((p.xp-LEVELS[i][0])*100/(nx[0]-LEVELS[i][0])):100;
  return '<section class="panel prof"><div class="ph"><span class="big-av">'+AVH(x.e)+'</span><div><b>'+esc(x.n)+'</b><small>'+LEVELS[i][2]+' Cấp '+(i+1)+' – '+LEVELS[i][1]+' · '+p.xp+' XP · '+p.n+' lượt chơi</small></div></div>'
  +'<div class="xpbar"><i style="width:'+pc+'%"></i></div><small class="muted">'+(nx?'Còn '+(nx[0]-p.xp)+' XP để lên '+nx[2]+' '+nx[1]:'Đã đạt cấp cao nhất!')+'</small>'
  +'<div class="bgs">'+BADGES.map(function(b){var has=p.b&&p.b[b[0]];return '<span class="bg'+(has?' has':'')+'" title="'+b[3]+'"><i>'+b[1]+'</i><b>'+b[2]+'</b><small>'+b[3]+'</small></span>'}).join('')+'</div></section>'}).join('')
 :'<section class="panel"><p>Chưa có thí sinh nào. Hãy ghi danh ở trang chủ để bắt đầu tích điểm kinh nghiệm.</p></section>')
 +'<section class="panel"><h3>Các cấp độ</h3><div class="lvls">'+LEVELS.map(function(l,i){return '<span>'+l[2]+' <b>'+(i+1)+'. '+l[1]+'</b> <small>'+l[0]+' XP</small></span>'}).join('')+'</div></section>';
}
function showLB(game,el){
 if(!el||!GAMES[game])return;var rows=load(K('lb'),[]).filter(function(x){return x.g==game}).slice(0,10);
 if(!rows.length){el.innerHTML='<p class="muted center">Chưa có điểm nào cho trò này.</p>';return}
 el.innerHTML='<h2>🏆 Bảng vàng – '+GAMES[game].name+'</h2><div class="board lb">'+rows.map(function(x,i){return '<div><span><i class="rk">'+(i<3?['🥇','🥈','🥉'][i]:i+1)+'</i> '+AVH(x.e)+' '+esc(x.n)+'</span><b>'+(+x.s).toLocaleString('vi-VN')+'</b></div>'}).join('')+'</div>';
}
var lbGame='mil';
function lbScreen(){
 stopAll();setScreen('lb');header();
 app.innerHTML='<div class="bar-top"><button class="btn ghost sm" data-act="home">◀ Quay lại</button><h2>🏆 Bảng vàng '+glab(st.g)+'</h2></div><div class="chips">'+['mil','flash','num'].map(function(id){return '<button class="chip'+(lbGame==id?' on':'')+'" data-act="lbg" data-v="'+id+'">'+GAMES[id].ico+' '+GAMES[id].name+'</button>'}).join('')+'</div><div id="lbx"></div><p class="muted small">Điểm chỉ lưu trên máy này.</p>';
 showLB(lbGame,$('#lbx'));
}

/* ================= VƯỢT CẦU SINH TỒN ================= */
var Q=null,qt=null;
/* Cầu kính dựng đứng: đi từ dưới (Xuất phát) lên trên (Đích). Mỗi tầng là một hàng gạch kính mang đáp án. */
function sqStart(keepBot){
 if(st.mode!='turn'&&(st.mode=='vs'||sqBotLv()>0))return sqSimStart(keepBot);
 var r=roster(),turn=st.mode=='turn';
 if(turn?st.sel.length<2:st.sel.length!=1)return dtkAlert(turn?'Chế độ 2 đội theo lượt: hãy chọn từ 2 thí sinh trở lên.':'Trò này chơi một người: hãy chọn 1 thí sinh.');
 var P=gamePool().filter(function(q){return q.t=='mc'||q.t=='tf'});
 if(P.length<4)return dtkAlert('Phạm vi này chưa đủ câu trắc nghiệm cho trò chơi. Hãy chọn phạm vi rộng hơn.');
 /* 2 đội theo lượt: cầu dài 20 tầng, hai đội thay nhau nhảy, đội nào trả lời sai trước sẽ thua */
 var n=turn?Math.min(P.length,20):Math.min(P.length,8+Math.floor(Math.random()*3));
 var cam=!!st.sqcam&&!!(window.DTKSACK&&DTKSACK.gcam);
 Q={qs:pickQs(P,n),i:0,p:r[st.sel[0]],lock:false,stk:0,best:0,xp:0,cam:cam,camWait:cam};
 if(turn){Q.turn=true;Q.T=teamsOf(st.sel.map(function(i){return r[i]}));Q.ps={};Q.p=Q.T[0][0]}
 Q.opts=Q.qs.map(sqOpts);
 sqAsk();
}
/* Số viên gạch mỗi tầng: 2–4; đáp án dài thì ít gạch để chữ đọc được */
function sqOpts(q){
 if(q.t=='tf')return[{t:'Đúng',ok:q.a===true},{t:'Sai',ok:q.a===false}];
 var L=Math.max.apply(null,q.o.map(function(o){return o.length}));
 var k=L>45?2:L>26?2+Math.floor(Math.random()*2):2+Math.floor(Math.random()*3);
 var bad=shuf(q.o.filter(function(x,i){return i!=q.a})).slice(0,k-1).map(function(x){return{t:x,ok:false}});
 return shuf([{t:q.o[q.a],ok:true}].concat(bad));
}
function sqRow(k){
 var o=Q.opts[k-1],cur=k==Q.i+1,past=k<=Q.i;
 return '<div class="sq-row'+(cur?' cur':past?' past':' next')+'">'+o.map(function(x,j){
  var cls='stone'+(past?(x.ok?' done':' gone'):'')+(cur&&x.t.length>30?' lg':'')+(cur&&x.t.length>55?' xl':'');
  /* mỗi phiến đá rung lệch nhịp và có hình dạng hơi khác nhau */
  var d=((k*7+j*13)%10)/10,sh=(k*3+j*5)%4;
  /* Chơi bằng camera: phiến đá thứ 1–4 ứng với động tác A–D (câu đúng/sai: Đúng = quay trái, Sai = quay phải) */
  var ge=cur&&Q.cam&&MGES[j]?'<i class="sges" title="'+MGES[j][1]+'">'+MGES[j][0]+' '+MGES[j][1]+'</i>':'';
  return '<button class="'+cls+' st'+sh+'" style="--d:-'+d+'s" data-act="sq" data-v="'+j+'"'+(cur?' aria-label="Nhảy lên phiến đá: '+esc(x.t)+(ge?' (động tác: '+MGES[j][1]+')':'')+'"':' disabled tabindex="-1" aria-hidden="true"')+'>'+ge+'<span>'+(cur?esc(x.t):past&&x.ok?'✓':'?')+'</span></button>'}).join('')+'</div>';
}
/* Co chữ trong phiến đá cho vừa, không bị cắt */
function sqFitText(){
 $$('#sqt .sq-row.cur .stone').forEach(function(b){
  var s=b.querySelector('span');if(!s)return;s.style.fontSize='';
  var fs=parseFloat(getComputedStyle(s).fontSize),room=b.clientHeight-8,w=b.clientWidth-10;
  while(fs>9&&(s.offsetHeight>room||s.scrollWidth>w)){fs-=0.5;s.style.fontSize=fs+'px'}
 });
}
function sqScene(){
 /* Sân chơi: con suối trong rừng chảy về phía người xem; các tảng đá giữa dòng; các bạn đứng trên bờ cổ vũ */
 var n=Q.qs.length,h='<div class="sq-view sq-brook" id="sqv"><div class="sq-sky" aria-hidden="true"></div><div class="sq-hills" aria-hidden="true"></div><div class="sq-river" aria-hidden="true"><i></i><i></i></div><div class="sq-bank l" aria-hidden="true"></div><div class="sq-bank r" aria-hidden="true"></div><div class="sq-mist" aria-hidden="true"></div>'+(window.SQCROWD?SQCROWD():'')+'<div class="sq-track" id="sqt">';
 h+='<div class="sq-row plat-row"><div class="plat start">🚩 BỜ SUỐI · XUẤT PHÁT</div></div>';
 for(var k=1;k<=n;k++)h+=sqRow(k);
 h+='<div class="sq-row plat-row"><div class="plat fin">🏆 BỜ BÊN KIA</div></div>';
 var tc=Q.turn?(Q.team?'#E74C3C':'#3B82F6'):'#F4B400';
 return h+'<div class="sq-av" id="sqav" data-pose="stand" aria-hidden="true"><b class="sq-tag" style="--tc:'+tc+'">'+esc(Q.p.n)+'</b><span>'+(window.SQKID?SQKID():AVH(Q.p.e,'idle','full'))+'</span><i></i></div></div></div>';
}
/* Kích thước tầng theo chiều cao khung, dịch cầu để tầng hiện tại nằm gần đáy khung */
function sqSize(){
 var v=$('#sqv'),t=$('#sqt');if(!v||!t)return 0;
 var H=Math.max(52,Math.min(150,Math.round(v.clientHeight/3.3)));
 t.style.setProperty('--H',H+'px');Q.H=H;return H;
}
function sqShift(r,anim){var t=$('#sqt');if(!t)return;t.style.transition=anim?'transform .65s cubic-bezier(.4,0,.2,1)':'none';t.style.transform='translateY('+Math.max(0,r-1)*Q.H+'px)'}
function sqRowEl(k){return $$('#sqt .sq-row')[k]}
function sqStand(){var row=sqRowEl(Q.i);if(!row)return null;return row.querySelector('.plat')||row.querySelector('.stone.done')}
function sqPose(p){var a=$('#sqav');if(a)a.setAttribute('data-pose',p)}
/* Nhảy như trong video: ngồi thủ thế → bật người vung tay, co gối, bay vòng cung → khuỵu gối tiếp đất → đứng dậy (≈ 0,9 giây) */
function sqAvTo(el,anim){
 var a=$('#sqav');if(!a||!el)return;
 var x1=el.offsetLeft+el.offsetWidth/2,y1=el.offsetTop+el.offsetHeight*.82;
 a.style.transition='none';
 if(!anim||!a.animate){a.style.left=x1+'px';a.style.top=y1+'px';return}
 var x0=parseFloat(a.style.left)||x1,y0=parseFloat(a.style.top)||y1,me=Q;
 a.classList.toggle('flip',x1<x0-4);
 sqPose('crouch');
 setTimeout(function(){
  if(Q!==me)return;
  sqPose('leap');snd('tap');
  var pk=Math.min(y0,y1)-(Q.H||90)*.75;
  a.animate([{left:x0+'px',top:y0+'px'},{left:(x0+(x1-x0)*.5)+'px',top:pk+'px',offset:.5},{left:x1+'px',top:y1+'px'}],{duration:520,easing:'cubic-bezier(.33,.66,.5,1)'});
  a.style.left=x1+'px';a.style.top=y1+'px';
  var sh=a.querySelector('i');if(sh&&sh.animate)sh.animate([{transform:'scale(1)',opacity:1},{transform:'scale(.45)',opacity:.35,offset:.5},{transform:'scale(1)',opacity:1}],{duration:520});
  setTimeout(function(){if(Q!==me)return;sqPose('land');sqSplash(el,true)},500);
  setTimeout(function(){if(Q===me&&a.getAttribute('data-pose')=='land')sqPose('stand')},760);
 },170);
}
/* Bọt nước bắn lên khi tiếp đất (nhỏ) hoặc khi rơi xuống suối (lớn) */
function sqSplash(el,small){
 var t=$('#sqt');if(!t||!el)return;
 var d=document.createElement('div');d.className='sq-splash'+(small?' sm':'');
 d.style.left=(el.offsetLeft+el.offsetWidth/2)+'px';d.style.top=(el.offsetTop+el.offsetHeight*(small?.85:.6))+'px';
 d.innerHTML='<i></i><i></i><i></i><i></i><i></i><i></i>';t.appendChild(d);setTimeout(function(){d.remove()},1200);
}
/* Các bạn trên bờ: reo hò khi nhảy đúng, ôm đầu khi nhảy sai */
function sqMood(m){
 if(!Q)return;var c=$('#sqcrowd');
 if(c){c.classList.remove('cheer','gasp');void c.offsetWidth;if(m=='happy'||m=='win')c.classList.add('cheer');if(m=='sad')c.classList.add('gasp')}
 if(m=='win')sqPose('win');
}
/* Rơi xuống suối: hẫng chân, chới với rồi chìm xuống dòng nước, nước bắn tung toé */
function sqFall(){
 var a=$('#sqav');if(!a)return;var me=Q;sqPose('fall');a.classList.add('sink');
 var y=parseFloat(a.style.top)||0,H=Q.H||90;
 if(a.animate)a.animate([{transform:'translate(-50%,-96%)',opacity:1},{transform:'translate(-50%,-115%) rotate(-12deg)',opacity:1,offset:.2},{transform:'translate(-50%,-40%) rotate(18deg)',opacity:1,offset:.55},{transform:'translate(-50%,10%) rotate(24deg) scale(.9)',opacity:0}],{duration:1300,easing:'ease-in',fill:'forwards'});
 setTimeout(function(){if(Q===me)sqSplash({offsetLeft:parseFloat(a.style.left)||0,offsetWidth:0,offsetTop:y,offsetHeight:H*.4},false)},650);
}
function sqAsk(){
 setScreen('play');document.body.setAttribute('data-game','squid');
 var q=Q.qs[Q.i];Q.o=Q.opts[Q.i];Q.lock=false;Q.t0=Date.now();Q.armed=false;Q.calm=0;Q.hv=null;
 /* 2 đội: tầng lẻ của Đội Xanh, tầng chẵn của Đội Đỏ; trong đội các bạn lần lượt thay nhau. Đổi người thì máy ghi nhớ lại tư thế */
 if(Q.turn){var tm=Q.team=Q.i%2,mem=Q.T[tm],np=mem[Math.floor(Q.i/2)%mem.length],changed=Q.i>0&&np!==Q.p;Q.p=np;Q.swapUntil=Date.now()+2500;
  if(Q.cam&&changed&&Q.bd&&Q.bd.B){Q.bd.reset();Q.camWait=true;var me0=Q;setTimeout(function(){if(Q===me0)sqCamReady()},15000)}}
 /* Loa đọc đúng chữ trên các phiến đá (2–4 phiến, thứ tự khác với đề gốc) */
 var qv=q.t=='mc'?Object.assign({},q,{o:Q.o.map(function(x){return x.t})}):q;
 var keep=Q.cam?document.getElementById('sqcam'):null;
 /* Sàn chơi tràn màn hình ở trên, câu hỏi nằm ở dưới */
 var tlab=Q.turn?(Q.team?'🔴 Đội Đỏ':'🔵 Đội Xanh'):'';
 app.innerHTML='<div class="hud"><button class="btn ghost sm" data-act="quit" aria-label="Thoát">✕</button><span class="gname">🌉 Vượt cầu sinh tồn'+(Q.turn?' · 2 đội':'')+'</span>'+(Q.turn?'':sqBotSel(0))+'<span class="qn">Tầng '+(Q.i+1)+'/'+Q.qs.length+'</span><span class="turn"'+(Q.turn?' style="border-color:'+(Q.team?'#FF9F9F':'#7FB8FF')+'"':'')+'>'+(Q.turn?tlab+': ':'')+AVH(Q.p.e)+' '+esc(Q.p.n)+'</span></div>'
 +'<div class="sq-wrap">'+sqScene()+'<div class="sq-side"><div class="qcard'+qClass(q)+'"'+(Q.turn?' style="border-color:'+(Q.team?'#FF9F9F':'#7FB8FF')+'"':'')+'><div class="qmeta">'+(Q.turn?'<span class="pill" style="background:'+(Q.team?'#C0392B':'#2563EB')+'">Lượt '+tlab+'</span>':'')+'<span class="pill">'+esc(q.c)+'</span>'+sayB(qv)+stars(q.l)+'<span class="sq-hint">'+(Q.cam?'Giữ động tác 1 giây để nhảy lên phiến đá: ↩️ quay trái · ↪️ quay phải · 👏 vỗ tay · 👐 mở rộng 2 tay đặt lên vai (cùi chỏ hướng ra 2 bên)':'Chạm phiến đá có đáp án đúng để nhảy lên')+'</span></div>'+ring()+'<p class="qtext">'+esc(q.q)+'</p>'+qImg(q)+'</div>'
 +'<div id="fb" class="fb" role="status"></div></div></div>';
 document.documentElement.style.setProperty('--vh',window.innerHeight+'px');
 fitPlay();sqSize();sqFitText();sqShift(Q.i,false);sqAvTo(sqStand(),false);
 requestAnimationFrame(function(){requestAnimationFrame(function(){if(Q)sqShift(Q.i+1,true)})});
 if(Q.cam)sqCamMount(keep);
 /* 2 đội: báo đổi lượt; đồng hồ chờ 2,5 giây (và chờ máy nhận ra bạn mới nếu dùng camera) */
 if(Q.turn){var w=$('#sqwait'),msg='🔄 Lượt của '+tlab+': '+AVH(Q.p.e)+' <b>'+esc(Q.p.n)+'</b>';
  if(w){w.querySelector('b').innerHTML=msg;var sm=w.querySelector('small');if(sm)sm.textContent='Đứng thẳng, nhìn vào màn hình để máy nhận ra em. Đồng hồ chỉ chạy khi máy đã nhận ra em.'}
  else $('.sq-wrap').insertAdjacentHTML('beforeend','<div class="sk-waitcam" id="sqswap"><div><b>'+msg+'</b><small>Vào vị trí, chuẩn bị nhảy!</small></div></div>');
  var me1=Q;setTimeout(function(){var e=$('#sqswap');if(e)e.remove()},2500)}
 sayAuto(qv);
 clearInterval(qt);setRing(30,30);qt=setInterval(sqTick,100);
}
/* ----- Vượt cầu bằng động tác qua camera: khung camera nhỏ ở góc sân chơi, giữ nguyên giữa các tầng ----- */
function sqCamMount(keep){
 var v=$('#sqv');if(!v)return;
 if(keep){v.appendChild(keep);[].forEach.call(keep.querySelectorAll('video'),function(x){var p=x.play();if(p&&p.catch)p.catch(function(){})})}
 else{var d=document.createElement('div');d.id='sqcam';d.className='gc-box sq-cam';d.innerHTML='<video class="gc-bg" playsinline muted autoplay></video><video class="gc-sharp" playsinline muted autoplay aria-hidden="true"></video><canvas></canvas><span class="gc-ges" id="sqges"></span><div class="gc-msg"></div><button class="gc-flip" data-act="sqflip" aria-label="Đổi camera trước hoặc sau">🔄</button>';v.appendChild(d);sqCamStart()}
 if(Q.camWait&&!$('#sqwait'))$('.sq-wrap').insertAdjacentHTML('beforeend','<div class="sk-waitcam" id="sqwait"><div><b>📷 Đang chuẩn bị camera…</b><small>Đứng cách camera khoảng 2 m, thẳng người, nhìn vào màn hình để máy ghi nhớ tư thế. Đồng hồ chỉ chạy khi máy đã nhận ra em.</small><button class="btn ghost sm" data-act="sqgo">Bắt đầu luôn (chạm để trả lời)</button></div></div>');
}
function sqCamStart(){
 var box=$('#sqcam');if(!box||!window.DTKSACK||!DTKSACK.gcam)return sqCamReady();
 dtkPatchGcam();
 var me=Q;setTimeout(function(){if(Q===me)sqCamReady()},25000);
 var bd=Q.bd=DTKSACK.gcam.body&&DTKSACK.gcam.body();
 DTKSACK.gcam.start(box,sqGesture,bd?bd.classify:null).then(function(ok){if(Q===me&&(!ok||!bd))sqCamReady()});
}
function sqCamReady(){if(!Q||!Q.camWait)return;Q.camWait=false;var w=$('#sqwait');if(w)w.remove();if(!Q.lock)Q.t0=Date.now()}
function sqGesture(g,now){
 var gs=$('#sqges');if(gs)gs.textContent=g?MGNAME[g]:gcIdle(Q&&Q.bd);
 if(!Q)return;
 if(Q.camWait&&Q.bd&&Q.bd.B)sqCamReady();
 if(Q.lock||Q.camWait||Q.swapUntil&&Date.now()<Q.swapUntil||!$('#sqv')){Q.hv=null;return}
 /* Sau mỗi tầng phải về tư thế đứng thẳng rồi mới tính động tác mới */
 if(!Q.armed){if(!g){if(!Q.calm)Q.calm=now;if(now-Q.calm>300)Q.armed=true}else Q.calm=0;return}
 var j=g?['L','R','C','D'].indexOf(g):-1,row=sqRowEl(Q.i+1),tiles=row?[].slice.call(row.querySelectorAll('.stone')):[];
 if(j>=tiles.length)j=-1;
 tiles.forEach(function(b,k){var on=k===j;b.classList.toggle('hold',on);if(!on)b.style.removeProperty('--hp')});
 if(j<0){Q.hv=null;return}
 if(Q.hv!==j){Q.hv=j;Q.hs=now}
 var pr=Math.min(1,(now-Q.hs)/1000);tiles[j].style.setProperty('--hp',Math.round(pr*100)+'%');
 if(pr>=1){Q.hv=null;tiles[j].classList.remove('hold');sqPick(j)}
}
function sqTick(){
 if(!Q||Q.lock||!$('#sqv')){clearInterval(qt);return}
 if(Q.camWait||Q.swapUntil&&Date.now()<Q.swapUntil){Q.t0=Date.now();return}
 var left=Math.max(0,30-(Date.now()-Q.t0)/1000);setRing(left,30);
 if(left>0&&left<=5)snd('beat',left);
 if(left<=0)sqPick(-1);
}
function sqPick(i){
 if(!Q||Q.lock)return;
 if(window.DTKLIC&&!DTKLIC.use(Q.qs[Q.i])){clearInterval(qt);return}Q.lock=true;clearInterval(qt);
 var me=Q,q=Q.qs[Q.i],row=sqRowEl(Q.i+1),tiles=row?[].slice.call(row.querySelectorAll('.stone')):[],o=Q.o[i];
 tiles.forEach(function(b){b.disabled=true});row.classList.remove('cur');
 var av=$('#sqav'),right='';Q.o.forEach(function(x){if(x.ok)right=x.t});
 if(i>=0)sqAvTo(tiles[i],true);
 setTimeout(function(){
  if(Q!==me)return;
  if(o&&o.ok){
   tiles[i].classList.add('done');snd('step');sqMood('happy');Q.stk++;if(Q.stk>Q.best)Q.best=Q.stk;Q.xp+=10+2*q.l;
   if(Q.turn){var ps=Q.ps[Q.p.n]=Q.ps[Q.p.n]||{xp:0,ok:0};ps.xp+=10+2*q.l;ps.ok++}
   var fb=$('#fb');fb.className='fb good';fb.innerHTML='✅ Vững chân! Tiếp tục leo lên.';
   setTimeout(function(){
    if(Q!==me)return;Q.i++;
    if(Q.i>=Q.qs.length){var fin=sqRowEl(Q.i+1);sqShift(Q.i+1,true);setTimeout(function(){if(Q===me)sqAvTo(fin.querySelector('.plat'),true)},350);setTimeout(function(){if(Q===me){sqMood('win');snd('win')}},1250);setTimeout(function(){if(Q===me)sqWin()},2600)}
    else sqAsk();
   },600);
  }else{
   if(i>=0)tiles[i].classList.add('crack');else{var s=sqStand();if(s&&s.classList.contains('stone'))s.classList.add('crack')}
   tiles.forEach(function(b,j){if(Q.o[j].ok)b.classList.add('reveal')});
   sqMood('sad');sqFall();snd('crash');
   var fb2=$('#fb');fb2.className='fb bad';fb2.innerHTML=(i<0?'⏰ Hết giờ! ':'')+'⚫ Đá sụp, rơi xuống vực! Đáp án đúng: <b>'+esc(right)+'</b>'+(q.e?'<small>'+esc(q.e)+'</small>':'');
   if(Q.turn)fb2.innerHTML=(i<0?'⏰ Hết giờ! ':'')+'⚫ '+(Q.team?'🔴 Đội Đỏ':'🔵 Đội Xanh')+' rơi xuống vực! Đáp án đúng: <b>'+esc(right)+'</b>'+(q.e?'<small>'+esc(q.e)+'</small>':'');
   setTimeout(function(){if(Q===me)sqLose()},q.e?3600:2600);
  }
 },i>=0?880:0);
}
window.addEventListener('resize',function(){if(Q&&$('#sqv')){document.documentElement.style.setProperty('--vh',window.innerHeight+'px');sqSize();sqFitText();sqShift(Q.i+(Q.lock?0:1),false);var a=$('#sqav');if(a&&!a.classList.contains('sink'))sqAvTo(sqStand(),false)}});

/* ===== Vượt cầu đối kháng chơi cùng lúc: mỗi bạn một cây cầu riêng và câu hỏi riêng; hai bạn đứng cạnh nhau trước 1 camera (hoặc 1 bạn + BOT) ===== */
var SQSIM=null,SQBOTS=[null,[.5,8,13],[.7,6,10],[.9,4,8],[1,4.5,5.5]];
function sqBotLv(){try{return +localStorage.getItem('sq_bot')||0}catch(e){return 0}}
function sqBotSel(b){return '<select id="sqbot" class="btn ghost sm" aria-label="Đối thủ">'+['👤 Không dùng BOT','🤖 BOT Đạt','🤖 BOT Khá','🤖 BOT Giỏi','🤖 BOT Xuất sắc'].map(function(n,i){return '<option value="'+i+'"'+(i==b?' selected':'')+'>'+n+'</option>'}).join('')+'</select>'}
document.addEventListener('change',function(e){if(e.target.id!=='sqbot')return;try{localStorage.setItem('sq_bot',e.target.value)}catch(x){}sqStart(true)});
function sqSide(root,K,bot){
 var Q=null,R1=function(s){return root.querySelector(s)},RA=function(s){return [].slice.call(root.querySelectorAll(s))};
function sqRow(k){
 var o=Q.opts[k-1],cur=k==Q.i+1,past=k<=Q.i;
 return '<div class="sq-row'+(cur?' cur':past?' past':' next')+'">'+o.map(function(x,j){
  var cls='stone'+(past?(x.ok?' done':' gone'):'')+(cur&&x.t.length>30?' lg':'')+(cur&&x.t.length>55?' xl':'');
  /* mỗi phiến đá rung lệch nhịp và có hình dạng hơi khác nhau */
  var d=((k*7+j*13)%10)/10,sh=(k*3+j*5)%4;
  /* Chơi bằng camera: phiến đá thứ 1–4 ứng với động tác A–D (câu đúng/sai: Đúng = quay trái, Sai = quay phải) */
  var ge=cur&&Q.cam&&MGES[j]?'<i class="sges" title="'+MGES[j][1]+'">'+MGES[j][0]+' '+MGES[j][1]+'</i>':'';
  return '<button class="'+cls+' st'+sh+'" style="--d:-'+d+'s" data-act="sqs" data-k="'+K+'" data-v="'+j+'"'+(cur?' aria-label="Nhảy lên phiến đá: '+esc(x.t)+(ge?' (động tác: '+MGES[j][1]+')':'')+'"':' disabled tabindex="-1" aria-hidden="true"')+'>'+ge+'<span>'+(cur?esc(x.t):past&&x.ok?'✓':'?')+'</span></button>'}).join('')+'</div>';
}
/* Co chữ trong phiến đá cho vừa, không bị cắt */
function sqFitText(){
 RA('#sqt .sq-row.cur .stone').forEach(function(b){
  var s=b.querySelector('span');if(!s)return;s.style.fontSize='';
  var fs=parseFloat(getComputedStyle(s).fontSize),room=b.clientHeight-8,w=b.clientWidth-10;
  while(fs>9&&(s.offsetHeight>room||s.scrollWidth>w)){fs-=0.5;s.style.fontSize=fs+'px'}
 });
}
function sqScene(){
 /* Sân chơi: con suối trong rừng chảy về phía người xem; các tảng đá giữa dòng; các bạn đứng trên bờ cổ vũ */
 var n=Q.qs.length,h='<div class="sq-view sq-brook" id="sqv"><div class="sq-sky" aria-hidden="true"></div><div class="sq-hills" aria-hidden="true"></div><div class="sq-river" aria-hidden="true"><i></i><i></i></div><div class="sq-bank l" aria-hidden="true"></div><div class="sq-bank r" aria-hidden="true"></div><div class="sq-mist" aria-hidden="true"></div>'+(window.SQCROWD?SQCROWD():'')+'<div class="sq-track" id="sqt">';
 h+='<div class="sq-row plat-row"><div class="plat start">🚩 BỜ SUỐI · XUẤT PHÁT</div></div>';
 for(var k=1;k<=n;k++)h+=sqRow(k);
 h+='<div class="sq-row plat-row"><div class="plat fin">🏆 BỜ BÊN KIA</div></div>';
 var tc=Q.tc||'#F4B400';
 return h+'<div class="sq-av" id="sqav" data-pose="stand" aria-hidden="true"><b class="sq-tag" style="--tc:'+tc+'">'+esc(Q.p.n)+'</b><span>'+(window.SQKID?SQKID():AVH(Q.p.e,'idle','full'))+'</span><i></i></div></div></div>';
}
/* Kích thước tầng theo chiều cao khung, dịch cầu để tầng hiện tại nằm gần đáy khung */
function sqSize(){
 var v=R1('#sqv'),t=R1('#sqt');if(!v||!t)return 0;
 var H=Math.max(52,Math.min(150,Math.round(v.clientHeight/3.3)));
 t.style.setProperty('--H',H+'px');Q.H=H;return H;
}
function sqShift(r,anim){var t=R1('#sqt');if(!t)return;t.style.transition=anim?'transform .65s cubic-bezier(.4,0,.2,1)':'none';t.style.transform='translateY('+Math.max(0,r-1)*Q.H+'px)'}
function sqRowEl(k){return RA('#sqt .sq-row')[k]}
function sqStand(){var row=sqRowEl(Q.i);if(!row)return null;return row.querySelector('.plat')||row.querySelector('.stone.done')}
function sqPose(p){var a=R1('#sqav');if(a)a.setAttribute('data-pose',p)}
/* Nhảy như trong video: ngồi thủ thế → bật người vung tay, co gối, bay vòng cung → khuỵu gối tiếp đất → đứng dậy (≈ 0,9 giây) */
function sqAvTo(el,anim){
 var a=R1('#sqav');if(!a||!el)return;
 var x1=el.offsetLeft+el.offsetWidth/2,y1=el.offsetTop+el.offsetHeight*.82;
 a.style.transition='none';
 if(!anim||!a.animate){a.style.left=x1+'px';a.style.top=y1+'px';return}
 var x0=parseFloat(a.style.left)||x1,y0=parseFloat(a.style.top)||y1,me=Q;
 a.classList.toggle('flip',x1<x0-4);
 sqPose('crouch');
 setTimeout(function(){
  if(Q!==me)return;
  sqPose('leap');snd('tap');
  var pk=Math.min(y0,y1)-(Q.H||90)*.75;
  a.animate([{left:x0+'px',top:y0+'px'},{left:(x0+(x1-x0)*.5)+'px',top:pk+'px',offset:.5},{left:x1+'px',top:y1+'px'}],{duration:520,easing:'cubic-bezier(.33,.66,.5,1)'});
  a.style.left=x1+'px';a.style.top=y1+'px';
  var sh=a.querySelector('i');if(sh&&sh.animate)sh.animate([{transform:'scale(1)',opacity:1},{transform:'scale(.45)',opacity:.35,offset:.5},{transform:'scale(1)',opacity:1}],{duration:520});
  setTimeout(function(){if(Q!==me)return;sqPose('land');sqSplash(el,true)},500);
  setTimeout(function(){if(Q===me&&a.getAttribute('data-pose')=='land')sqPose('stand')},760);
 },170);
}
/* Bọt nước bắn lên khi tiếp đất (nhỏ) hoặc khi rơi xuống suối (lớn) */
function sqSplash(el,small){
 var t=R1('#sqt');if(!t||!el)return;
 var d=document.createElement('div');d.className='sq-splash'+(small?' sm':'');
 d.style.left=(el.offsetLeft+el.offsetWidth/2)+'px';d.style.top=(el.offsetTop+el.offsetHeight*(small?.85:.6))+'px';
 d.innerHTML='<i></i><i></i><i></i><i></i><i></i><i></i>';t.appendChild(d);setTimeout(function(){d.remove()},1200);
}
/* Các bạn trên bờ: reo hò khi nhảy đúng, ôm đầu khi nhảy sai */
function sqMood(m){
 if(!Q)return;var c=R1('#sqcrowd');
 if(c){c.classList.remove('cheer','gasp');void c.offsetWidth;if(m=='happy'||m=='win')c.classList.add('cheer');if(m=='sad')c.classList.add('gasp')}
 if(m=='win')sqPose('win');
}
/* Rơi xuống suối: hẫng chân, chới với rồi chìm xuống dòng nước, nước bắn tung toé */
function sqFall(){
 var a=R1('#sqav');if(!a)return;var me=Q;sqPose('fall');a.classList.add('sink');
 var y=parseFloat(a.style.top)||0,H=Q.H||90;
 if(a.animate)a.animate([{transform:'translate(-50%,-96%)',opacity:1},{transform:'translate(-50%,-115%) rotate(-12deg)',opacity:1,offset:.2},{transform:'translate(-50%,-40%) rotate(18deg)',opacity:1,offset:.55},{transform:'translate(-50%,10%) rotate(24deg) scale(.9)',opacity:0}],{duration:1300,easing:'ease-in',fill:'forwards'});
 setTimeout(function(){if(Q===me)sqSplash({offsetLeft:parseFloat(a.style.left)||0,offsetWidth:0,offsetTop:y,offsetHeight:H*.4},false)},650);
}

 function init(qs,p,tc,cam){Q={qs:qs,opts:qs.map(sqOpts),i:0,p:p,lock:false,stk:0,best:0,xp:0,cam:cam,tc:tc,ok:0}}
 function ask(){
  if(!SQSIM||SQSIM.over)return;
  var q=Q.qs[Q.i];Q.o=Q.opts[Q.i];Q.lock=false;Q.t0=Date.now();Q.armed=false;Q.calm=0;Q.hv=null;
  var qv=q.t=='mc'?Object.assign({},q,{o:Q.o.map(function(x){return x.t})}):q;
  root.innerHTML='<div class="sq-wrap">'+sqScene()+'<div class="sq-side"><div class="qcard'+qClass(q)+'"><div class="qmeta"><span class="pill">'+esc(q.c)+'</span>'+stars(q.l)+'<span class="sq-hint">Tầng '+(Q.i+1)+'/'+Q.qs.length+'</span></div><p class="qtext">'+esc(q.q)+'</p>'+qImg(q)+'</div><div class="fb" role="status">'+(bot?'🤖 BOT đang suy nghĩ…':Q.cam?'Giữ động tác 1 giây: ↩️ trái · ↪️ phải · 👏 vỗ tay · 👐 mở rộng tay lên vai':'Chạm phiến đá em chọn')+'</div></div></div>';
  sqSize();sqFitText();sqShift(Q.i,false);sqAvTo(sqStand(),false);
  requestAnimationFrame(function(){requestAnimationFrame(function(){if(Q)sqShift(Q.i+1,true)})});
  if(K==0)sayAuto(qv);
  if(bot){var b=SQBOTS[SQSIM.bot],me=Q;setTimeout(function(){
   if(Q!==me||Q.lock||!SQSIM||SQSIM.over)return;var ok=Math.random()<b[0],good=[],bad=[];Q.o.forEach(function(x,j){(x.ok?good:bad).push(j)});
   pick(ok||!bad.length?good[0]:bad[Math.floor(Math.random()*bad.length)])},(b[1]+Math.random()*(b[2]-b[1]))*1000)}
 }
 function pick(i){
  if(!Q||Q.lock||!SQSIM||SQSIM.over)return;
  if(!bot&&window.DTKLIC&&!DTKLIC.use(Q.qs[Q.i]))return;
  Q.lock=true;var me=Q,q=Q.qs[Q.i],row=sqRowEl(Q.i+1),tiles=row?[].slice.call(row.querySelectorAll('.stone')):[],o=Q.o[i];
  tiles.forEach(function(b){b.disabled=true});if(row)row.classList.remove('cur');
  var right='';Q.o.forEach(function(x){if(x.ok)right=x.t});
  if(i>=0)sqAvTo(tiles[i],true);
  setTimeout(function(){
   if(Q!==me||!SQSIM||SQSIM.over)return;
   var fb=R1('.fb');
   if(o&&o.ok){
    tiles[i].classList.add('done');snd('step');sqMood('happy');Q.stk++;if(Q.stk>Q.best)Q.best=Q.stk;Q.xp+=10+2*q.l;Q.ok++;
    if(fb){fb.className='fb good';fb.innerHTML='✅ Vững chân! Tiếp tục leo lên.'}
    setTimeout(function(){
     if(Q!==me||!SQSIM||SQSIM.over)return;Q.i++;
     if(Q.i>=Q.qs.length){var fin=sqRowEl(Q.i+1);sqShift(Q.i+1,true);setTimeout(function(){if(Q===me&&fin)sqAvTo(fin.querySelector('.plat'),true)},350);setTimeout(function(){if(Q===me){sqMood('win');snd('win')}},1250);setTimeout(function(){if(Q===me)sqSimFinish(K,true)},2000)}
     else ask();
    },600);
   }else{
    if(i>=0)tiles[i].classList.add('crack');else{var s=sqStand();if(s&&s.classList.contains('stone'))s.classList.add('crack')}
    tiles.forEach(function(b,j){if(Q.o[j].ok)b.classList.add('reveal')});
    sqMood('sad');sqFall();snd('crash');
    if(fb){fb.className='fb bad';fb.innerHTML=(i<0?'⏰ Hết giờ! ':'')+'⚫ Rơi xuống vực! Đáp án đúng: <b>'+esc(right)+'</b>'}
    setTimeout(function(){if(Q===me)sqSimFinish(K,false)},1800);
   }
  },i>=0?880:0);
 }
 function gesture(g,now){
  if(!Q||Q.lock||!SQSIM||SQSIM.phase!='play'||bot)return;
  if(!Q.armed){if(!g){if(!Q.calm)Q.calm=now;if(now-Q.calm>300)Q.armed=true}else Q.calm=0;return}
  var j=g?['L','R','C','D'].indexOf(g):-1,row=sqRowEl(Q.i+1),tiles=row?[].slice.call(row.querySelectorAll('.stone')):[];
  if(j>=tiles.length)j=-1;
  tiles.forEach(function(b,k){var on=k===j;b.classList.toggle('hold',on);if(!on)b.style.removeProperty('--hp')});
  if(j<0){Q.hv=null;return}
  if(Q.hv!==j){Q.hv=j;Q.hs=now}
  var pr=Math.min(1,(now-Q.hs)/1000);tiles[j].style.setProperty('--hp',Math.round(pr*100)+'%');
  if(pr>=1){Q.hv=null;tiles[j].classList.remove('hold');pick(j)}
 }
 return{init:init,ask:ask,pick:pick,gesture:gesture,Q:function(){return Q},size:function(){if(Q&&R1('#sqv')){sqSize();sqFitText();sqShift(Q.i+(Q.lock?0:1),false);var a=R1('#sqav');if(a&&!a.classList.contains('sink'))sqAvTo(sqStand(),false)}}};
}
function sqSimStart(keepBot){
 var r=roster(),bot=(!keepBot&&st.mode=='vs'&&st.sel.length==2)?0:sqBotLv();
 if(!keepBot&&st.mode=='vs'&&st.sel.length==2){try{localStorage.setItem('sq_bot','0')}catch(e){}}
 if(!bot&&st.sel.length!=2)return dtkAlert('Đối kháng: hãy chọn đúng 2 thí sinh.');
 if(bot&&st.sel.length<1)return dtkAlert('Hãy chọn thí sinh để đấu với BOT.');
 var P=gamePool().filter(function(q){return q.t=='mc'||q.t=='tf'});
 if(P.length<12)return dtkAlert('Phạm vi này chưa đủ câu trắc nghiệm cho trò chơi. Hãy chọn phạm vi rộng hơn.');
 sqSimStop();
 var half=P.length>>1,n=Math.min(half,10),Pa=shuf(P.slice()),A1=Pa.slice(0,half),A2=Pa.slice(half);
 var cam=!!st.sqcam&&!!(window.DTKSACK&&DTKSACK.gcam&&DTKSACK.gcam.body);
 var PL=[r[st.sel[0]],bot?{n:'BOT',e:'🤖'}:r[st.sel[1]]];
 SQSIM={sides:[],over:false,bot:bot,cam:cam,PL:PL,phase:cam?'cal':'play',t:null,bds:null};
 setScreen('play');document.body.setAttribute('data-game','squid');
 app.innerHTML='<div class="hud"><button class="btn ghost sm" data-act="quit" aria-label="Thoát">✕</button><span class="gname">🌉 Vượt cầu · Đối kháng</span>'+sqBotSel(bot)
  +'<span class="turn" style="border-color:#7FB8FF">🔵 '+AVH(PL[0].e)+' '+esc(PL[0].n)+'</span><span class="turn" style="border-color:#FF9F9F">🔴 '+AVH(PL[1].e)+' '+esc(PL[1].n)+'</span></div>'
  +'<div class="sqsim'+(cam?' has-cam':'')+'"><div class="sqside" id="sqs0"></div><div class="sqside" id="sqs1"></div>'
  +(cam?'<div class="gc-box sq-cam sqsim-cam sqsim-src" id="sqsimcam" aria-hidden="true"><video class="gc-bg" playsinline muted autoplay></video><video class="gc-sharp" playsinline muted autoplay aria-hidden="true"></video><canvas></canvas><span class="gc-ges" id="sqsimges"></span><div class="gc-msg"></div></div>'
   +'<div class="gc-box sq-cam sqsim-pip sqsim-pip-0" id="sqsimcam0"><div class="sqsim-vp"><video playsinline muted autoplay></video><canvas></canvas></div><span class="gc-ges" id="sqges0"></span><span class="sqsim-lbl">🔵 '+esc(PL[0].n)+'</span><div class="gc-msg"></div></div>'
   +'<div class="gc-box sq-cam sqsim-pip sqsim-pip-1" id="sqsimcam1"><div class="sqsim-vp"><video playsinline muted autoplay></video><canvas></canvas></div><span class="gc-ges" id="sqges1"></span><span class="sqsim-lbl">🔴 '+esc(PL[1].n)+'</span><div class="gc-msg"></div></div>':'')+'</div>';
 document.documentElement.style.setProperty('--vh',window.innerHeight+'px');
 [0,1].forEach(function(k){var sd=sqSide(document.getElementById('sqs'+k),k,!!(bot&&k==1));SQSIM.sides.push(sd);sd.init(pickQs(k?A2:A1,n),PL[k],k?'#E74C3C':'#3B82F6',cam)});
 if(cam)sqSimCal();else sqSimGo();
}
function sqSimPipDraw(){
 var me=SQSIM;if(!me||me.over||!me.cam)return;
 var src=document.getElementById('sqsimcam');if(!src)return;
 var srcVid=src.querySelector('video.gc-bg')||src.querySelector('video');
 if(srcVid&&!srcVid.srcObject){var alt=src.querySelectorAll('video');for(var vi=0;vi<alt.length;vi++){if(alt[vi].srcObject){srcVid=alt[vi];break}}}
 var stream=srcVid&&srcVid.srcObject?srcVid.srcObject:null;
 var ov=src.querySelector('canvas'),msgEl=src.querySelector('.gc-msg');
 var mirror=src.classList.contains('mirror');
 var ow=ov?ov.width:0,oh=ov?ov.height:0;
 var msg=msgEl?String(msgEl.textContent||'').trim():'';
 for(var k=0;k<2;k++){
  var box=document.getElementById('sqsimcam'+k);if(!box)continue;
  box.classList.toggle('mirror',mirror);
  var mb=box.querySelector('.gc-msg');if(mb&&mb.textContent!==msg)mb.textContent=msg;
  var pv=box.querySelector('video');
  if(pv&&stream&&pv.srcObject!==stream){
   pv.srcObject=stream;
   var pr=pv.play();if(pr&&pr.catch)pr.catch(function(){});
  }
  var cv=box.querySelector('canvas');
  if(cv&&ow>0&&oh>0){
   if(cv.width!==ow||cv.height!==oh){cv.width=ow;cv.height=oh}
   var cx=cv.getContext('2d');
   if(cx){cx.clearRect(0,0,ow,oh);cx.drawImage(ov,0,0,ow,oh)}
  }
 }
 me.pipRaf=requestAnimationFrame(sqSimPipDraw);
}
function sqSimPipClear(){
 ['sqsimcam0','sqsimcam1'].forEach(function(id){
  var el=document.getElementById(id);if(!el)return;
  var v=el.querySelector('video');if(v)v.srcObject=null;
 });
}
function sqSimCal(){
 var me=SQSIM,wrap=document.querySelector('.sqsim');
 wrap.insertAdjacentHTML('beforeend','<div class="sk-waitcam" id="sqsimwait"><div><b>📷 Chuẩn bị vượt cầu</b><small>🔵 '+esc(me.PL[0].n)+' đứng nửa <b>trái</b> hình'+(me.bot?', 🤖 BOT thi đấu cùng.':'; 🔴 '+esc(me.PL[1].n)+' đứng nửa <b>phải</b> hình.')+' Đứng cạnh nhau cách camera khoảng 2 m, thẳng người, nhìn vào màn hình để máy nhận ra các bạn.</small><button class="btn ghost sm" data-act="sqsimgo">Bắt đầu luôn (chạm để trả lời)</button></div></div>');
 dtkPatchGcam();
 me.bds=[DTKSACK.gcam.body(),DTKSACK.gcam.body()];
 var box=document.getElementById('sqsimcam'),cf=function(lm,ar,now,k){var b=me.bds[k];return b&&b.classify?b.classify(lm,ar,now):null};
 me.pipRaf=requestAnimationFrame(sqSimPipDraw);
 setTimeout(function(){if(SQSIM===me&&me.phase=='cal')sqSimGo()},25000);
 DTKSACK.gcam.start(box,function(gs,now){
  if(SQSIM!==me)return;
  var ge=document.getElementById('sqsimges');if(ge)ge.textContent=(gs[0]?MGNAME[gs[0]]:'')+'  '+(gs[1]?MGNAME[gs[1]]:'');
  var g0=document.getElementById('sqges0');if(g0)g0.textContent=gs[0]?MGNAME[gs[0]]:'';
  var g1=document.getElementById('sqges1');if(g1)g1.textContent=gs[1]?MGNAME[gs[1]]:'';
  if(me.phase=='cal'){if(me.bds[0].B&&(me.bot||me.bds[1].B)&&!me.goT){me.goT=now;snd('happy');setTimeout(function(){if(SQSIM===me&&me.phase=='cal')sqSimGo()},1200)}return}
  if(me.phase=='play')me.sides.forEach(function(sd,k){if(!(me.bot&&k==1))sd.gesture(gs[k],now)});
 },cf,{two:true}).then(function(ok){if(SQSIM===me&&!ok){me.cam=false;if(me.pipRaf)cancelAnimationFrame(me.pipRaf);sqSimPipClear();var wr=document.querySelector('.sqsim');if(wr)wr.classList.remove('has-cam');['sqsimcam0','sqsimcam1'].forEach(function(id){var el=document.getElementById(id);if(el)el.remove()});me.sides.forEach(function(sd){var q=sd.Q();if(q)q.cam=false});setTimeout(function(){if(SQSIM===me&&me.phase=='cal')sqSimGo()},1500)}});
}
function sqSimGo(){
 var me=SQSIM;if(!me||me.started)return;me.started=true;
 var w=document.getElementById('sqsimwait');if(w)w.remove();me.phase='play';snd('tap');
 me.sides.forEach(function(sd){sd.ask()});
 clearInterval(me.t);me.t=setInterval(function(){if(SQSIM!==me||me.over)return;me.sides.forEach(function(sd){var q=sd.Q();if(q&&!q.lock&&Date.now()-q.t0>30000)sd.pick(-1)})},300);
}
function sqSimStop(){if(SQSIM){clearInterval(SQSIM.t);if(SQSIM.pipRaf)cancelAnimationFrame(SQSIM.pipRaf);sqSimPipClear();SQSIM.over=true}SQSIM=null}
function sqSimFinish(k,ok){
 var me=SQSIM;if(!me||me.over)return;me.over=true;clearInterval(me.t);
 var w=ok?k:1-k,PL=me.PL,S2=me.sides.map(function(s){return s.Q()});
 setScreen('result');if(window.DTKSACK)DTKSACK.stop();
 var rs=PL.map(function(p,t){if(me.bot&&t==1)return null;var qq=S2[t];return award(p.n,{xp:qq.xp+(t==w?40:0),streak:qq.best,badges:t==w?['bridge']:[]})});
 var why=ok?PL[k].n+' về đích trước, vượt '+S2[k].qs.length+' tầng cầu!':PL[k].n+' rơi xuống vực ở tầng '+(S2[k].i+1)+'.';
 var tb=function(t){return '<div style="flex:1;min-width:150px"><b style="color:'+(t?'#FF9F9F':'#7FB8FF')+'">'+(t?'🔴 ':'🔵 ')+esc(PL[t].n)+(t==w?' 🏆':'')+'</b><div class="res-avs">'+AVH(PL[t].e,t==w?'win':'sad','full')+'</div><div class="small">Qua '+S2[t].ok+' tầng</div></div>'};
 app.innerHTML=confetti(30)+'<section class="hero center result win"><h1 class="title sm">🏆 '+esc(PL[w].n)+' THẮNG!</h1><p>'+why+'</p><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">'+tb(0)+tb(1)+'</div></section><div class="rewards">'+rs.map(function(x,t){return x?rewardHTML(PL[t].n,PL[t].e,x):''}).join('')+'</div><div class="cta"><button class="btn big" data-act="start">↻ Chơi lại</button><button class="btn ghost" data-act="menu">Đổi trò chơi</button></div>';
 snd('win');celebrate(rs.filter(Boolean));SQSIM=null;
}
window.addEventListener('resize',function(){if(SQSIM&&SQSIM.sides)SQSIM.sides.forEach(function(s){s.size()})});
function sqEnd(win){
 setScreen('result');
 /* 2 đội: đội vừa trả lời sai thua (win=false); cả cầu không ai sai thì hoà */
 if(Q.turn){
  var lose=win?-1:Q.team,wt=lose<0?-1:1-lose,all=Q.T[0].concat(Q.T[1]);
  var rs=all.map(function(p){var s=Q.ps[p.n]||{xp:0,ok:0},t=Q.T[0].indexOf(p)>=0?0:1;return award(p.n,{xp:s.xp+(t==wt?40:0),streak:s.ok,badges:t==wt||wt<0?['bridge']:[]})});
  var tb=function(t){return '<div style="flex:1;min-width:150px"><b style="color:'+(t?'#FF9F9F':'#7FB8FF')+'">'+(t?'🔴 Đội Đỏ':'🔵 Đội Xanh')+(t==wt?' 🏆':t==lose?' ⚫':'')+'</b><div class="res-avs">'+Q.T[t].map(function(p){return AVH(p.e,t==lose?'sad':'win','full')}).join('')+'</div><div class="small">'+Q.T[t].map(function(p){return esc(p.n)}).join(', ')+'</div></div>'};
  app.innerHTML=(wt>=0?confetti(30):'')+'<section class="hero center result'+(wt>=0?' win':'')+'"><h1 class="title sm">'+(wt<0?'🤝 Cả hai đội cùng về đích – HOÀ!':'🏆 '+(wt?'ĐỘI ĐỎ':'ĐỘI XANH')+' THẮNG!')+'</h1>'
   +'<p>'+(wt<0?'Không đội nào trả lời sai suốt '+Q.qs.length+' tầng cầu.':(lose?'Đội Đỏ':'Đội Xanh')+' trả lời sai trước ở tầng '+(Q.i+1)+'.')+'</p><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">'+tb(0)+tb(1)+'</div></section>'
   +'<div class="rewards">'+all.map(function(p,k){return rewardHTML(p.n,p.e,rs[k])}).join('')+'</div><div class="cta"><button class="btn big" data-act="start">↻ Chơi lại</button><button class="btn ghost" data-act="menu">Đổi trò chơi</button></div>';
  snd('win');celebrate(rs);Q=null;return;
 }
 var res=award(Q.p.n,{xp:Q.xp+(win?50:0),streak:Q.best,badges:win?['bridge']:[]});
 app.innerHTML=(win?confetti(30):'')+'<section class="hero center result'+(win?' win':'')+'"><div class="res-avs">'+AVH(Q.p.e,win?'win':'sad','full')+'</div>'+(win?'<div class="wintxt">WIN</div><p>'+AVH(Q.p.e)+' '+esc(Q.p.n)+' đã vượt qua '+Q.qs.length+' bước và về đích!</p>':'<h1 class="title sm">Bạn đã rơi xuống vực!</h1><p>Vượt qua '+Q.i+'/'+Q.qs.length+' bước. Thử lại nhé!</p>')+'</section>'
 +'<div class="rewards">'+rewardHTML(Q.p.n,Q.p.e,res)+'</div><div class="cta"><button class="btn big" data-act="start">↻ Chơi lại</button><button class="btn ghost" data-act="menu">Đổi trò chơi</button></div>';
 if(win)snd('win');else snd('sad');celebrate([res]);Q=null;
}
function sqWin(){sqEnd(true)}
function sqLose(){if(Q)sqEnd(false)}

/* ================= SỰ KIỆN ================= */
document.addEventListener('click',function(e){
 var b=e.target.closest?e.target.closest('[data-act]'):null;if(!b||b.disabled)return;
 var a=b.getAttribute('data-act'),v=b.getAttribute('data-v');
 if(a=='snd'){if(window.SND)SND.toggle();return}
 if(a=='netretry'){if(navigator.onLine!==false)location.reload();return}
 if(window.DTKSACK&&DTKSACK.click(a,v,b))return;
 if(window.DTKRESCUE&&DTKRESCUE.click(a,v,b))return;
 if(window.DTKFRUIT&&DTKFRUIT.click(a,v,b))return;
 if(window.DTKSPACE&&DTKSPACE.click(a,v,b))return;
 if(window.DTKGOLD&&DTKGOLD.click(a,v,b))return;
 if(window.DTKGODZILLA&&DTKGODZILLA.click(a,v,b))return;
 switch(a){
 case 'subj':st.subj=v;save('dtk_subj',v);snd('tap');gradeScreen();break;
 case 'spcam':st.spcam=v=='1';save('dtk_spcam',st.spcam);menu();break;
 case 'spgfx':try{localStorage.setItem('dtk_spgfx',v)}catch(e){}menu();break;
 case 'frcam':st.frcam=v=='1';save('dtk_frcam',st.frcam);menu();break;
 case 'gdcam':st.gdcam=v=='1';save('dtk_gdcam',st.gdcam);menu();break;
 case 'frpet':st.frpet=v;save('dtk_frpet',v);menu();break;
 case 'rspet':st.rspet=v;save('dtk_rspet',v);menu();break;
 case 'frpet2':st.frpet2=v;save('dtk_frpet2',v);menu();break;
 case 'rscam':st.rscam=v=='1';save('dtk_rscam',st.rscam);menu();break;
 case 'grade':if(document.body.classList.contains('playing')&&!confirm('Thoát ván chơi để đổi lớp?'))return;S=null;Q=null;levelScreen();break;
 case 'pickg':snd('tap');openGrade(v);break;
 case 'level':st.level=v;save('dtk_level',v);snd('tap');gradeScreen();break;
 case 'levels':snd('tap');levelScreen();break;
 case 'theme':st.theme=v;save('dtk_theme',v);snd('tap');{var sc=document.body.getAttribute('data-scr');if(sc=='menu')menu();else if(sc=='grade')gradeScreen();else if(sc=='home')home();else levelScreen()}break;
 case 'av':st.av=v;$$('.av').forEach(function(x){x.classList.toggle('on',x===b)});break;
 case 'reg':var inp=$('#nm'),n=inp.value.trim().replace(/\s+/g,' '),r=roster();if(!n)return inp.focus();
  if(r.some(function(p){return p.n.toLowerCase()==n.toLowerCase()}))return dtkAlert('Tên này đã có. Hãy thêm họ hoặc số để phân biệt.');
  if(r.length>=16)return dtkAlert('Tối đa 16 thí sinh trên một máy.');r.push({n:n,e:st.av});setRoster(r);snd('tap');
  {var ni=r.length-1,kk=(MODES[st.mode]||MODES.solo).k;if(kk==1)st.sel=[ni];else if(st.sel.length<kk)st.sel.push(ni);else st.sel[st.sel.length-1]=ni}
  menu();setTimeout(function(){var x=$('#nm');if(x&&!('ontouchstart' in window))x.focus()},0);break;
 case 'del':var r2=roster(),p=r2[+v];if(p&&confirm('Xoá thí sinh '+p.n+'? Điểm kinh nghiệm của bạn ấy vẫn được giữ.')){r2.splice(+v,1);setRoster(r2);st.sel=[];st.rvp=-1;menu()}break;
 case 'ttstv':if(window.DTKTTS){var tvOn=!DTKTTS.on();DTKTTS.set(tvOn);if(window.SND&&SND.ctx)SND.ctx();if(!tvOn&&window.DTKSAY)DTKSAY.stop();menu()}break;
 case 'home':S=null;menu();break;
 case 'gradescr':S=null;gradeScreen();break;
 case 'menu':S=null;menu();break;
 case 'mode':st.mode=v;if(v=='vs'){try{localStorage.setItem('sq_bot','0');localStorage.setItem('fr_bot','0');localStorage.setItem('gd_bot','0')}catch(e){}}st.sel=st.sel.slice(0,MODES[v].k);menu();break;
 case 'game':st.game=v;snd('tap');menu();break;
 case 'milcam':st.milcam=v=='1';save('dtk_milcam',st.milcam);if(st.milcam){st.bang=false;save('dtk_bang',false)}menu();break;
 case 'bang':st.bang=v=='1';save('dtk_bang',st.bang);if(st.bang&&st.milcam){st.milcam=false;save('dtk_milcam',false)}menu();break;
 case 'mcgo':milCamReady();break;
 case 'say':if(window.DTKSAY)DTKSAY.say(v);break;
 case 'sqcam':st.sqcam=v=='1';save('dtk_sqcam',st.sqcam);menu();break;
 case 'sqgo':sqCamReady();break;
 case 'sqflip':if(Q&&Q.cam){st.skface=st.skface=='user'?'environment':'user';save('dtk_skface',st.skface);sqCamStart()}break;
 case 'mcflip':if(S&&S.cam){st.skface=st.skface=='user'?'environment':'user';save('dtk_skface',st.skface);milCamStart()}break;
 case 'skcam':st.skcam=v=='1';save('dtk_skcam',st.skcam);menu();break;
 case 'skface':st.skface=v=='environment'?'environment':'user';save('dtk_skface',st.skface);menu();break;
 case 'pick':var i=+v,k=MODES[st.mode].k;if(st.sel.indexOf(i)>=0)st.sel=st.sel.filter(function(x){return x!=i});else if(k==1)st.sel=[i];else if(st.sel.length<k)st.sel.push(i);menu();break;
 case 'start':start();break;
 case 'quit':quit();break;
 case 'fifty':fifty();break;
 case 'swap':swapQ();break;
 case 'nvans':nvAns(+v);break;
 case 'ans':if(v=='num'){var x=$('#num');if(x&&x.value.trim())answer(x.value);else if(x)x.focus()}else answer(v);break;
 case 'next':next();break;
 case 'review':review();break;
 case 'rlv':st.rlv=v;review();break;
 case 'rn':st.rn=+v;review();break;
 case 'rvp':st.rvp=+v;review();break;
 case 'rstart':var P=rvPool(),sc=scopeInfo();rrun(unclump((st.rn?(sc&&sc.ck1&&window.DTK_CK1?DTK_CK1.sample(st.g,P,st.rn,fresh):fresh(P).slice(0,st.rn)):spread(shuf(P))).sort(function(a,b){return a.l-b.l})).map(prep));break;
 case 'rwrong':rrun(shuf(S.wrong));break;
 case 'prof':profile();break;
 case 'lb':lbScreen();break;
 case 'lbg':lbGame=v;lbScreen();break;
 case 'sq':sqPick(+v);break;
 case 'sqs':if(SQSIM&&SQSIM.sides[+b.getAttribute('data-k')])SQSIM.sides[+b.getAttribute('data-k')].pick(+v);break;
 case 'sqsimgo':sqSimGo();break;
 }
});
document.addEventListener('change',function(e){
 if(e.target.id=='scope'){st.scope=e.target.value;var s=document.body.getAttribute('data-scr');if(s=='review')review();else if(s=='menu')menu()}
});
document.addEventListener('keydown',function(e){
 if(e.key!='Enter')return;
 if(e.target.id=='num'&&e.target.value.trim()){e.preventDefault();answer(e.target.value)}
 else if(/^nv[01]$/.test(e.target.id)&&e.target.value.trim()){e.preventDefault();nvAns(+e.target.id.slice(2))}
 else if(e.target.id=='nm'){e.preventDefault();var b=$('[data-act="reg"]');if(b)b.click()}
});

/* Giao tiếp với trò Nhảy bao bố (sack.js) */
/* Bấm vào hình câu hỏi: phóng to toàn màn hình; bấm lần nữa để đóng */
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var z=t.closest('.qzoom');if(z){z.remove();e.stopPropagation();return}var im=t.closest('img.qimg');if(!im)return;e.preventDefault();e.stopPropagation();var o=document.createElement('div');o.className='qzoom';o.setAttribute('role','dialog');o.setAttribute('aria-label','Hình phóng to');o.innerHTML='<img src="'+im.src+'" alt="Hình minh hoạ phóng to"><span aria-hidden="true">✕</span>';document.body.appendChild(o)},true);
document.addEventListener('keydown',function(e){if(e.key=='Escape'){var z=document.querySelector('.qzoom');if(z)z.remove()}});
window.DTKAPI={spGfx3d:spGfx3d,st:st,GR:GR,AV:AV,LADDER:LADDER,roster:roster,setRoster:setRoster,scopeSelect:scopeSelect,scopeInfo:scopeInfo,bank:bank,award:award,rewardHTML:rewardHTML,celebrate:celebrate,snd:snd,numVal:numVal,fmt:fmt,ring:ring,setRing:setRing,qClass:qClass,qImg:qImg,home:home,gradeScreen:gradeScreen,header:header,stopAll:stopAll,loadGrade:loadGrade,
 setG:function(g){g=gkey(g);if(g){st.g=g;st.subj=GR[g].subj;save('dtk_grade',st.g);header()}},glab:glab,
 skCam:function(){return st.skcam},skFace:function(){return st.skface},setSkFace:function(f){st.skface=f=='environment'?'environment':'user';save('dtk_skface',st.skface)},dbg:function(){return{S:S,Q:Q,BANK:BANK,ask:ask,answer:answer,prep:prep}},pool:gamePool,scopeName:scopeName,esc:esc,shuf:shuf,prep:prep,judge:judge,ansText:ansText,menu:menu,setScreen:setScreen,confetti:confetti,LVN:LVN,stars:stars,sayB:sayB,sayAuto:sayAuto,fresh:fresh,unclump:unclump,teamsOf:teamsOf};

/* ================= KHỞI ĐỘNG ================= */
header();netGate();
/* Mở bằng đường link mời vào phòng (?phong=MÃ) thì room.js sẽ mở màn vào phòng */
if(/[?&]phong=/.test(location.search)){app.innerHTML='<p class="loading">Đang mở phòng chơi…</p>'}
else if(st.g&&GR[st.g]&&!GR[st.g].soon)openGrade(st.g);else if(load('dtk_level',''))gradeScreen();else levelScreen();
})();
