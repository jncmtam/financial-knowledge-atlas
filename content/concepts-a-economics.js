/* LĨNH VỰC A — KINH TẾ HỌC & HỆ THỐNG KINH TẾ TOÀN CẦU */
Atlas.add('concepts', [
{
  id: 'inflation', en: 'Inflation & Inflation Expectations', vi: 'Lạm phát & kỳ vọng lạm phát', short: 'Lạm phát', domain: 'A', cat: 1, level: 1,
  cfa: ['I-ECO', 'II-ECO', 'III-AA'], prereq: [],
  summary: 'Lạm phát là sự tăng kéo dài của mặt bằng giá chung — sức mua của đồng tiền giảm dần. Điều nguy hiểm không phải một lần tăng giá, mà là khi mọi người bắt đầu kỳ vọng giá sẽ còn tăng và hành động theo kỳ vọng đó.',
  definition: `Lạm phát là tốc độ tăng của mặt bằng giá chung, thường đo bằng **chỉ số giá tiêu dùng** (CPI) so với cùng kỳ. **Lạm phát cơ bản** (core inflation) loại trừ các mặt hàng biến động mạnh như lương thực, năng lượng (ở Việt Nam còn loại trừ các mặt hàng do Nhà nước quản lý giá như dịch vụ y tế, giáo dục). **Kỳ vọng lạm phát** là mức lạm phát mà hộ gia đình, doanh nghiệp và thị trường tin sẽ xảy ra. **Giảm phát** (deflation) là mặt bằng giá giảm kéo dài; **giảm lạm phát** (disinflation) là lạm phát vẫn dương nhưng chậm lại.`,
  intuition: `Nếu bạn tin giá thuê nhà, học phí, tiền lương sẽ cùng tăng 10% mỗi năm, bạn sẽ đòi tăng lương 10%, chủ nhà sẽ ghi điều khoản tăng giá 10%, doanh nghiệp sẽ tăng giá bán 10% để bù chi phí. Không ai làm sai — nhưng tổng thể, niềm tin đó **tự trở thành sự thật**. Vì thế ngân hàng trung ương quan tâm đến điều mọi người *tin* gần ngang với điều đang *xảy ra*.`,
  mechanism: `Lạm phát có ba nguồn gốc, thường đan xen:

1. **Cầu kéo** (demand-pull): tổng cầu vượt năng lực sản xuất — do tín dụng tăng nhanh ([[money-creation]]), chi tiêu chính phủ lớn, hay dòng vốn đổ vào.
2. **Chi phí đẩy** (cost-push): giá năng lượng, nguyên liệu, tiền lương tăng, hoặc nội tệ mất giá làm hàng nhập khẩu đắt lên ([[exchange-rate]]).
3. **Kỳ vọng:** khi lạm phát kỳ vọng tăng, nó đi vào hợp đồng lương, giá thuê, lãi suất — tạo vòng xoáy giá – lương.

Về dài hạn, phần lớn nhà kinh tế đồng ý rằng lạm phát *kéo dài* không thể tồn tại nếu tiền và tín dụng không tăng nhanh hơn sản lượng. Trong ngắn hạn, cú sốc cung có thể đẩy giá lên mà không cần tăng tiền.

**Lạm phát có tác động phân phối:** người vay nợ lãi suất cố định được lợi (nợ thực giảm); người tiết kiệm và người có thu nhập cố định chịu thiệt; nhà nước có nợ bằng nội tệ được lợi (xem [[financial-repression]]).`,
  professional: `Ngân hàng trung ương nhìn lạm phát qua câu hỏi: **kỳ vọng có còn được neo không?** Nhà kinh tế phân tích thành phần (lõi hay biến động), độ lan rộng (bao nhiêu nhóm hàng cùng tăng giá) và áp lực tương lai (tín dụng, tiền lương, tỷ giá, giá nhập khẩu). Nhà đầu tư trái phiếu quan tâm đến **lãi suất thực** = lãi suất danh nghĩa − lạm phát kỳ vọng. Doanh nghiệp quan tâm đến **quyền lực định giá** (pricing power): ai chuyển được chi phí sang khách hàng thì sống sót qua lạm phát.`,
  phrases: [
    '“Kỳ vọng lạm phát vẫn được neo.” — dù giá tăng tạm thời, thị trường tin NHTW sẽ đưa lạm phát về mục tiêu.',
    '“Lạm phát đang trở nên dính (sticky).” — lạm phát dịch vụ và tiền lương giảm chậm, khó về mục tiêu.',
    '“Đây là cú sốc cung, NHTW nên nhìn xuyên qua (look through).” — không phản ứng quá mức với lạm phát nhất thời từ giá năng lượng.'
  ],
  implications: `- **Lãi suất:** lạm phát cao → NHTW tăng [[policy-rate|lãi suất điều hành]] → chi phí vốn tăng.
- **Trái phiếu:** lạm phát bất ngờ làm giảm giá trị thực của trái phiếu lãi cố định; lợi suất dài hạn tăng ([[yield-curve]]).
- **Cổ phiếu:** doanh nghiệp có quyền lực định giá và tài sản thực được bảo vệ tốt hơn; doanh nghiệp bị kiểm soát giá bị ép biên.
- **Tỷ giá:** lạm phát cao hơn đối tác thương mại tạo áp lực mất giá dài hạn (ngang giá sức mua).
- **Phân phối:** chuyển của cải từ người tiết kiệm sang người đi vay.`,
  corporate: `Một nhà sản xuất bánh kẹo đối mặt giá đường, bột mì, bao bì tăng 20%. Có ba lựa chọn: tăng giá (mất khách nếu đối thủ không tăng), giảm trọng lượng sản phẩm (“shrinkflation”), hoặc chấp nhận giảm biên lợi nhuận. Lựa chọn phụ thuộc sức mạnh thương hiệu. Ngân hàng cho vay vốn lưu động cũng phải tính lại: cùng sản lượng nay cần nhiều tiền hơn để mua nguyên liệu. *(Ví dụ giả định)*`,
  vietnam: `Việt Nam từng trải qua siêu lạm phát cuối thập niên 1980: lạm phát năm 1986 được ghi nhận khoảng 774,7% (Tổng cục Thống kê), gắn với cơ chế bao cấp, thâm hụt ngân sách tài trợ bằng in tiền và cuộc cải cách giá – lương – tiền năm 1985. Sau Đổi Mới, các đợt lạm phát cao xảy ra năm 2008 (CPI bình quân khoảng 23%) và 2011 (khoảng 18,6%), đều đi sau giai đoạn tín dụng tăng rất nhanh. Từ 2012, lạm phát được kiểm soát quanh mục tiêu Quốc hội đặt ra: CPI bình quân năm 2023 tăng 3,25% và năm 2024 tăng 3,63% (Tổng cục Thống kê). Ở Việt Nam, giá xăng dầu, điện, dịch vụ y tế – giáo dục do Nhà nước điều chỉnh có ảnh hưởng lớn đến CPI, nên **lộ trình điều chỉnh giá hành chính** là một phần của điều hành lạm phát.`,
  global: `Ở Mỹ, lạm phát CPI đạt đỉnh 9,1% so với cùng kỳ vào tháng 6/2022 (Cục Thống kê Lao động Mỹ — BLS), cao nhất khoảng bốn thập kỷ, do kết hợp kích thích tài khóa lớn, chuỗi cung ứng đứt gãy và giá năng lượng tăng sau xung đột Nga – Ukraine. Fed ban đầu đánh giá lạm phát là “tạm thời” (transitory) — một nhận định về sau được thừa nhận rộng rãi là sai — rồi tăng lãi suất nhanh nhất kể từ đầu thập niên 1980. Ngược lại, Nhật Bản trải qua nhiều năm giảm phát nhẹ sau 1990, cho thấy giảm phát cũng nguy hiểm: người tiêu dùng trì hoãn mua sắm và gánh nặng nợ thực tăng (xem [[case-japan-lost-decades]]).`,
  distinctions: `- **Lạm phát vs mức giá cao:** lạm phát là *tốc độ* thay đổi. Giá đã tăng xong và đứng yên thì lạm phát về 0, dù giá vẫn cao.
- **Giảm phát vs giảm lạm phát:** giảm phát là giá giảm; giảm lạm phát là giá vẫn tăng nhưng chậm hơn.
- **CPI vs lạm phát cơ bản:** CPI cho biết người dân cảm nhận gì; lạm phát cơ bản cho biết áp lực bền vững mà chính sách tiền tệ cần xử lý.
- **Lạm phát giá tiêu dùng vs lạm phát giá tài sản:** tín dụng có thể chảy vào bất động sản, cổ phiếu, làm giá tài sản tăng vọt trong khi CPI ổn định ([[asset-bubble]]).`,
  critical: `Nguyên nhân lạm phát 2021–2023 vẫn còn tranh luận: phe nhấn mạnh cầu (kích thích tài khóa – tiền tệ quá lớn) và phe nhấn mạnh cung (đứt gãy chuỗi cung ứng, năng lượng). Câu trả lời có lẽ là cả hai, với tỷ trọng thay đổi theo thời gian và quốc gia. CPI đo một rổ hàng cố định nên có thể không phản ánh trải nghiệm của từng nhóm dân cư (người thuê nhà ở đô thị lớn có thể chịu lạm phát cao hơn nhiều số bình quân). Mục tiêu 2% ở các nước phát triển là một quy ước, không phải con số khoa học tuyệt đối.`,
  questions: [
    { q: 'Giá xăng tăng 30% do giá dầu thế giới tăng. Một NHTW có nên tăng lãi suất ngay không? Hãy lập luận theo các điều kiện khác nhau.', a: `Phụ thuộc vào: (1) kỳ vọng lạm phát có được neo không — nếu NHTW có uy tín cao, có thể “nhìn xuyên qua” cú sốc cung nhất thời; (2) **hiệu ứng vòng hai** — giá xăng có lan sang lương, giá dịch vụ không; (3) vị thế chu kỳ — nền kinh tế đang quá nóng hay yếu; (4) tỷ giá — nếu nội tệ đang mất giá, lạm phát nhập khẩu cộng hưởng; (5) lịch sử uy tín của NHTW. Tăng lãi suất không làm giá dầu giảm nhưng có thể ngăn lạm phát lan rộng; đánh đổi là tăng trưởng thấp hơn.` },
    { q: 'Vì sao lạm phát bất ngờ có lợi cho một chính phủ nợ nhiều bằng nội tệ, và vì sao lợi ích này không bền?', a: `Nợ có giá trị danh nghĩa cố định; lạm phát làm giảm giá trị thực của nợ và tăng thu thuế danh nghĩa. Nhưng khi nhà đầu tư nhận ra, họ đòi lãi suất cao hơn (phần bù lạm phát), kỳ hạn ngắn hơn hoặc trái phiếu chỉ số hóa theo lạm phát — lợi ích biến mất và uy tín NHTW bị tổn hại (xem [[fiscal-dominance]]).` }
  ],
  sources: ['Tổng cục Thống kê (từ 3/2025: Cục Thống kê, Bộ Tài chính) — Thông cáo báo chí tình hình kinh tế – xã hội các năm', 'U.S. Bureau of Labor Statistics — Consumer Price Index, tháng 6/2022', 'Mishkin, F. — The Economics of Money, Banking and Financial Markets (Pearson)', 'Friedman, M. (1968) — The Role of Monetary Policy. American Economic Review']
},
{
  id: 'business-cycle', en: 'Business Cycle & Credit Cycle', vi: 'Chu kỳ kinh tế & chu kỳ tín dụng', short: 'Chu kỳ kinh tế – tín dụng', domain: 'A', cat: 1, level: 1,
  cfa: ['I-ECO', 'II-ECO', 'III-AA'], prereq: ['inflation'],
  summary: 'Nền kinh tế không tăng trưởng theo đường thẳng mà dao động quanh xu hướng dài hạn. Chu kỳ tín dụng — vay mượn mở rộng rồi co lại — thường dài hơn, sâu hơn, và là nguồn gốc của những suy thoái tồi tệ nhất.',
  definition: `**Chu kỳ kinh tế** (business cycle) là dao động của sản lượng, việc làm và lạm phát quanh xu hướng tăng trưởng tiềm năng, gồm các pha mở rộng, đỉnh, suy giảm, đáy. **Chênh lệch sản lượng** (output gap) là khoảng cách giữa GDP thực tế và GDP tiềm năng. **Chu kỳ tín dụng** (credit cycle, hay chu kỳ tài chính) là sự mở rộng và co hẹp của tín dụng, đòn bẩy và giá tài sản — theo các nghiên cứu của BIS, thường dài hơn đáng kể so với chu kỳ kinh tế thông thường (khoảng 15–20 năm ở nhiều nền kinh tế phát triển từ thập niên 1980).`,
  intuition: `Hãy nghĩ về một thị trấn có nhà máy lớn. Khi đơn hàng tăng, nhà máy tuyển thêm người, công nhân chi tiêu nhiều hơn, quán ăn mở rộng, ngân hàng cho vay mở cửa hàng, giá nhà tăng nên người dân vay thế chấp mua thêm nhà. Khi đơn hàng giảm, mọi thứ chạy ngược lại — và những khoản vay dễ dãi thời hưng thịnh trở thành gánh nặng làm suy thoái kéo dài hơn.`,
  mechanism: `Chu kỳ được khuếch đại bởi các vòng phản hồi:

- **Số nhân và gia tốc:** chi tiêu của người này là thu nhập của người khác; doanh nghiệp đầu tư khi doanh số tăng, cắt đầu tư khi doanh số giảm.
- **Tồn kho:** doanh nghiệp tích trữ khi lạc quan, xả kho khi bi quan.
- **Tín dụng và tài sản thế chấp:** giá tài sản tăng → giá trị tài sản đảm bảo tăng → vay được nhiều hơn → mua thêm tài sản → giá tăng tiếp. Chiều ngược lại là vòng xoáy bán tháo ([[asset-bubble]]).
- **Tâm lý ngân hàng:** khi nợ xấu thấp, ngân hàng nới tiêu chuẩn cho vay; khi nợ xấu tăng, họ siết đồng loạt — đúng lúc nền kinh tế cần vốn nhất.
- **Chính sách:** NHTW và chính phủ cố làm phẳng chu kỳ, nhưng có độ trễ và có thể sai thời điểm.

Nghiên cứu của Schularick & Taylor (2012) trên 14 nước phát triển từ năm 1870 cho thấy **tăng trưởng tín dụng nhanh** là một trong những chỉ báo dự báo khủng hoảng tài chính tốt nhất.`,
  professional: `Nhà phân tích phân loại ngành theo độ nhạy chu kỳ (phòng thủ hay chu kỳ). Nhà quản lý danh mục xoay vòng tài sản theo pha chu kỳ. Chuyên viên tín dụng điều chỉnh xác suất vỡ nợ theo chu kỳ — sai lầm phổ biến là định giá rủi ro bằng số liệu nợ xấu của giai đoạn tốt. Cơ quan an toàn vĩ mô theo dõi **chênh lệch tín dụng/GDP so với xu hướng** (credit-to-GDP gap) — chỉ số Basel III dùng để định hướng đệm vốn phản chu kỳ.`,
  phrases: [
    '“Chúng ta đang ở cuối chu kỳ.” — tăng trưởng còn dương nhưng đòn bẩy cao, biên lợi nhuận đã đạt đỉnh, NHTW đang thắt chặt.',
    '“Hạ cánh mềm hay hạ cánh cứng?” — lạm phát giảm mà không gây suy thoái, hay phải trả giá bằng suy thoái.',
    '“Tiêu chuẩn tín dụng đang nới quá mức.” — tín hiệu sớm của sự tích tụ rủi ro.'
  ],
  implications: `- **Lợi nhuận doanh nghiệp** dao động mạnh hơn GDP, nhất là doanh nghiệp có [[operating-leverage|đòn bẩy hoạt động]] cao.
- **Nợ xấu ngân hàng** tăng sau suy thoái với độ trễ ([[solvency]]).
- **[[credit-spread|Chênh lệch tín dụng]]** mở rộng khi suy thoái đến gần.
- **Ngân sách** thâm hụt tự động khi suy thoái (thu giảm, chi an sinh tăng), làm [[public-debt|nợ công]] tăng.
- **Giá tài sản** thường đi trước chu kỳ kinh tế.`,
  corporate: `Một ngân hàng xem xét danh mục cho vay doanh nghiệp. Trong giai đoạn mở rộng, nợ xấu chỉ 1% nên khối kinh doanh đề xuất giảm lãi suất cho vay để giành thị phần. Khối quản trị rủi ro phản đối: xác suất vỡ nợ **xuyên chu kỳ** (through-the-cycle) cao hơn nhiều so với 1% hiện tại; định giá theo số liệu đỉnh chu kỳ sẽ khiến ngân hàng lỗ khi chu kỳ đảo chiều. *(Ví dụ giả định)*`,
  vietnam: `Việt Nam đã trải qua một chu kỳ tín dụng điển hình: tăng trưởng tín dụng vượt 50% năm 2007 sau khi gia nhập WTO và vốn ngoại đổ vào, kéo theo bong bóng chứng khoán – bất động sản và lạm phát cao năm 2008, rồi nợ xấu tích tụ, ngân hàng yếu kém phải tái cơ cấu giai đoạn 2011–2017 (xem [[case-vn-credit-cycle]]). Một chu kỳ nhỏ hơn diễn ra 2020–2023: lãi suất thấp và vốn dồi dào thúc đẩy bất động sản và trái phiếu doanh nghiệp, rồi đảo chiều năm 2022 khi lãi suất tăng và các kênh vốn bị siết (xem [[case-vn-bond-2022]]). GDP tăng 8,02% năm 2022, chậm lại còn 5,05% năm 2023 rồi phục hồi 7,09% năm 2024 (Tổng cục Thống kê).`,
  global: `Đại suy thoái 2008–2009 ở Mỹ là kết thúc của một chu kỳ tín dụng nhà ở kéo dài: tỷ lệ thất nghiệp Mỹ lên đỉnh 10,0% vào tháng 10/2009 (BLS). Reinhart & Rogoff (2009) cho thấy suy thoái đi kèm khủng hoảng ngân hàng thường sâu hơn và phục hồi chậm hơn nhiều so với suy thoái thông thường. Nhật Bản sau 1990 là ví dụ về **suy thoái bảng cân đối** (balance sheet recession) — doanh nghiệp dồn sức trả nợ thay vì đầu tư dù lãi suất gần bằng 0 (xem [[case-japan-lost-decades]]).`,
  distinctions: `- **Chu kỳ kinh tế vs chu kỳ tín dụng:** chu kỳ kinh tế ngắn hơn; chu kỳ tín dụng dài hơn và gắn với giá tài sản, đòn bẩy.
- **Suy thoái** thường được hiểu là GDP giảm hai quý liên tiếp — đây là quy ước báo chí; ở Mỹ, NBER xác định suy thoái dựa trên nhiều chỉ báo.
- **Tăng trưởng chậm lại ≠ suy thoái:** GDP vẫn tăng nhưng dưới tiềm năng.`,
  critical: `Chu kỳ không có độ dài cố định và thời điểm đảo chiều rất khó dự báo. [[yield-curve|Đường cong lợi suất đảo ngược]] từng là chỉ báo suy thoái đáng tin ở Mỹ nhưng cũng có độ trễ dài: đường cong đảo ngược từ 2022 song Mỹ không rơi vào suy thoái trong 2023–2024 như nhiều dự báo. Một tranh luận lớn: chính sách có nên chủ động “xì hơi” bùng nổ tín dụng (quan điểm của BIS) hay chỉ dọn dẹp sau khi vỡ (quan điểm phổ biến ở Fed trước 2008)?`,
  questions: [
    { q: 'Tỷ lệ nợ xấu của một ngân hàng đang thấp kỷ lục và lợi nhuận tăng mạnh. Vì sao một chuyên gia rủi ro lại xem đây là lúc cần thận trọng nhất?', a: `Nợ xấu là **chỉ báo trễ**; nợ xấu thấp thường xuất hiện ở pha cuối mở rộng, khi tiêu chuẩn tín dụng đã nới lỏng. Những khoản vay tồi nhất thường được cấp ở đỉnh chu kỳ. Lợi nhuận cao có thể nhờ trích lập dự phòng thấp. Chuyên gia nhìn **tốc độ tăng tín dụng, mức tập trung ngành, giá tài sản đảm bảo và chênh lệch tín dụng/GDP so với xu hướng** thay vì nợ xấu hiện tại.` }
  ],
  sources: ['Schularick, M. & Taylor, A. (2012) — Credit Booms Gone Bust. American Economic Review', 'Borio, C. (2012) — The financial cycle and macroeconomics: What have we learnt? BIS Working Paper No. 395', 'Reinhart, C. & Rogoff, K. (2009) — This Time Is Different. Princeton University Press', 'Tổng cục Thống kê — Tình hình kinh tế – xã hội các năm 2022–2024', 'U.S. Bureau of Labor Statistics — Unemployment Rate']
},
{
  id: 'public-debt', en: 'Public Debt & Debt Sustainability', vi: 'Nợ công & tính bền vững của nợ', short: 'Nợ công', domain: 'A', cat: 1, level: 2,
  cfa: ['I-ECO', 'II-ECO'], prereq: ['policy-rate'],
  summary: 'Điều quan trọng không phải nợ công lớn hay nhỏ, mà là nó có ổn định được so với quy mô nền kinh tế không. Khi lãi suất thực trên nợ thấp hơn tăng trưởng (r < g), nợ dễ bền vững; khi r > g, cần thặng dư ngân sách để nợ không tự phình lên.',
  definition: `**Nợ công** gồm nợ chính phủ, nợ được chính phủ bảo lãnh và nợ chính quyền địa phương (theo Luật Quản lý nợ công của Việt Nam). Các chỉ tiêu chính: nợ công/GDP, nghĩa vụ trả nợ/thu ngân sách, cơ cấu kỳ hạn và đồng tiền vay. Tính bền vững được phân tích qua phương trình động học nợ:
= Δ(Nợ/GDP) ≈ (r − g) × Nợ/GDP − Cân đối ngân sách sơ cấp/GDP
r là lãi suất thực bình quân trên nợ, g là tăng trưởng GDP thực, **cân đối sơ cấp** là thu trừ chi không tính lãi vay.`,
  intuition: `Một gia đình nợ 500 triệu đồng, thu nhập 300 triệu/năm. Nếu thu nhập tăng 8%/năm còn lãi suất 5%, chỉ cần không vay thêm, tỷ lệ nợ/thu nhập sẽ tự giảm theo thời gian. Nếu thu nhập chỉ tăng 2% mà lãi suất 7%, nợ phình to tương đối dù gia đình không tiêu xài thêm — họ phải thắt lưng buộc bụng (tạo thặng dư) chỉ để giữ nguyên tỷ lệ. *(Ví dụ giả định)*`,
  mechanism: `Ba nhóm yếu tố quyết định rủi ro nợ công:

1. **Động học r − g:** nền kinh tế tăng trưởng nhanh, lãi suất thấp có thể chịu nợ lớn hơn. Blanchard (2019) chỉ ra rằng trong phần lớn giai đoạn sau chiến tranh ở Mỹ, r < g — làm chi phí thực của nợ công thấp hơn thường nghĩ; nhưng điều kiện này có thể đảo ngược khi lãi suất tăng như sau 2022.
2. **Cơ cấu nợ:** nợ ngoại tệ (rủi ro tỷ giá), nợ ngắn hạn (rủi ro tái cấp vốn), nợ do nước ngoài nắm giữ (rủi ro dòng vốn đảo chiều) đều làm tăng tính dễ tổn thương — dù tỷ lệ nợ/GDP thấp.
3. **Uy tín và thể chế:** nước vay bằng đồng tiền của mình, có NHTW đáng tin, có thể chịu nợ cao (Nhật Bản); nước vay bằng đồng tiền mình không in được (Hy Lạp trong khu vực euro, nhiều nước mới nổi vay USD) có thể khủng hoảng ở tỷ lệ nợ thấp hơn nhiều.

Nợ công cao còn có tác động gián tiếp: [[crowding-out|lấn át]] đầu tư tư nhân, tạo áp lực [[fiscal-dominance|thống trị tài khóa]] lên NHTW, và gắn rủi ro ngân sách với rủi ro ngân hàng.`,
  professional: `Nhà phân tích tín nhiệm quốc gia (Moody’s, S&P, Fitch, IMF) không chỉ nhìn nợ/GDP mà nhìn **nhu cầu tài trợ gộp hằng năm** (thâm hụt cộng nợ đáo hạn), **chi phí lãi/thu ngân sách**, **cơ cấu chủ nợ** và **nợ tiềm ẩn** (bảo lãnh, DNNN, ngân hàng nhà nước, chính quyền địa phương). Nhà đầu tư trái phiếu chính phủ quan tâm lượng cung sắp tới và ai sẽ mua. IMF dùng khung phân tích bền vững nợ (DSA) với các kịch bản sốc tăng trưởng, lãi suất, tỷ giá.`,
  phrases: [
    '“Tỷ lệ nợ thấp nhưng nhu cầu tài trợ gộp cao.” — nhiều nợ ngắn hạn phải đảo, dễ tổn thương.',
    '“Nợ tiềm ẩn từ DNNN và ngân hàng mới là vấn đề.” — nợ ngoài bảng có thể chuyển thành nợ công khi khủng hoảng.',
    '“r − g đã đổi dấu.” — lãi suất thực vượt tăng trưởng, nợ không còn tự ổn định.'
  ],
  implications: `- **[[sovereign-risk|Rủi ro quốc gia]]** và lợi suất trái phiếu chính phủ — nền của mọi lãi suất trong nước.
- **Không gian tài khóa:** nợ cao làm giảm khả năng kích thích khi suy thoái.
- **Chi phí vốn tư nhân:** “trần tín nhiệm quốc gia” thường giới hạn xếp hạng của doanh nghiệp trong nước.
- **Ngân hàng:** ngân hàng nắm nhiều trái phiếu chính phủ → rủi ro ngân sách lan sang ngân hàng (vòng lặp chủ quyền – ngân hàng).`,
  corporate: `Khi xếp hạng tín nhiệm quốc gia bị hạ, các ngân hàng và doanh nghiệp lớn trong nước thường bị hạ theo — vì nhà nước là cổ đông, là khách hàng, hoặc vì môi trường vĩ mô xấu đi. Chi phí phát hành trái phiếu quốc tế của doanh nghiệp tăng ngay cả khi tình hình riêng của họ không đổi.`,
  vietnam: `Nợ công Việt Nam ở mức khoảng 37% GDP cuối năm 2023 (Bộ Tài chính), thấp hơn nhiều so với trần 60% GDP mà Quốc hội đặt ra cho giai đoạn 2021–2025 — một phần nhờ kỷ luật vay và việc đánh giá lại quy mô GDP năm 2019. Cơ cấu nợ đã chuyển dần sang vay trong nước bằng trái phiếu chính phủ kỳ hạn dài, giảm rủi ro tỷ giá. Khi đánh giá rủi ro, nhà phân tích vẫn xem xét **nợ tiềm ẩn**: nghĩa vụ của DNNN, các dự án BOT, nhu cầu hỗ trợ ngân hàng yếu kém. Thách thức thường gặp hơn lại là **giải ngân đầu tư công chậm** — vốn đã bố trí nhưng chưa đi vào nền kinh tế.`,
  global: `Nhật Bản có nợ chính phủ gộp khoảng 250% GDP (IMF, World Economic Outlook) nhưng chưa khủng hoảng, vì nợ chủ yếu bằng đồng yên, do nhà đầu tư trong nước và Ngân hàng Trung ương Nhật Bản nắm giữ, và Nhật là chủ nợ ròng của thế giới. Ngược lại, Hy Lạp năm 2009 có nợ thấp hơn nhưng không có đồng tiền riêng, thâm hụt bị khai báo thấp, và nhà đầu tư nước ngoài nắm phần lớn nợ (xem [[case-euro-crisis]]). Anh năm 2022 cho thấy chỉ một kế hoạch tài khóa thiếu tín nhiệm cũng đủ làm thị trường trái phiếu chính phủ chao đảo.`,
  distinctions: `- **Thâm hụt vs nợ:** thâm hụt là dòng (theo năm), nợ là tích lũy.
- **Cân đối sơ cấp vs tổng thể:** cân đối sơ cấp loại trừ lãi vay — thước đo nỗ lực tài khóa hiện tại.
- **Nợ gộp vs nợ ròng:** nợ ròng trừ tài sản tài chính của chính phủ.
- **Nợ nội tệ vs ngoại tệ:** cùng tỷ lệ nợ/GDP, rủi ro rất khác.`,
  critical: `Không có ngưỡng nợ/GDP “an toàn” phổ quát. Nghiên cứu nổi tiếng của Reinhart & Rogoff (2010) về ngưỡng 90% GDP đi kèm tăng trưởng thấp đã bị phát hiện có lỗi bảng tính và phương pháp (Herndon, Ash & Pollin, 2013), và quan hệ nhân quả có thể chạy ngược chiều (tăng trưởng thấp dẫn đến nợ cao). Ngược lại, lập luận “r < g nên nợ không đáng lo” cũng có giới hạn: r có thể tăng đột ngột khi niềm tin mất, và chính nợ cao làm r tăng.`,
  questions: [
    { q: 'Hai quốc gia cùng có nợ công 60% GDP. X: 90% nợ nội tệ, kỳ hạn bình quân 10 năm, chủ yếu do ngân hàng trong nước nắm giữ. Y: 60% nợ USD, kỳ hạn bình quân 3 năm, chủ yếu do quỹ nước ngoài nắm giữ. So sánh rủi ro và chỉ ra các kênh khủng hoảng có thể xảy ra ở Y.', a: `Y rủi ro hơn nhiều: (1) **rủi ro tỷ giá** — nội tệ mất giá làm nợ/GDP tăng vọt; (2) **rủi ro tái cấp vốn** — phải đảo nợ thường xuyên; (3) **rủi ro dòng vốn** — quỹ nước ngoài có thể bán tháo khi Fed tăng lãi suất (xem [[capital-flight]]); (4) NHTW không thể hỗ trợ vì nợ bằng USD. X có rủi ro khác — vòng lặp chủ quyền – ngân hàng và áp lực [[financial-repression|kìm hãm tài chính]] — nhưng ít nguy cơ khủng hoảng đột ngột hơn.` }
  ],
  sources: ['Blanchard, O. (2019) — Public Debt and Low Interest Rates. American Economic Review', 'IMF — Fiscal Monitor; World Economic Outlook Database', 'Bộ Tài chính — Bản tin nợ công', 'Herndon, T., Ash, M. & Pollin, R. (2013) — Does High Public Debt Consistently Stifle Economic Growth? Cambridge Journal of Economics', 'Luật Quản lý nợ công số 20/2017/QH14']
},
{
  id: 'crowding-out', en: 'Crowding Out', vi: 'Hiệu ứng lấn át', domain: 'A', cat: 1, level: 2,
  cfa: ['I-ECO'], prereq: ['public-debt'],
  summary: 'Khi nhà nước vay và chi tiêu nhiều, nó có thể cạnh tranh với khu vực tư nhân để giành cùng một nguồn tiết kiệm — đẩy lãi suất lên hoặc chiếm suất tín dụng, làm đầu tư tư nhân giảm.',
  definition: `Hiệu ứng lấn át (crowding out) xảy ra khi chi tiêu hoặc vay nợ của khu vực công làm giảm chi tiêu, đầu tư của khu vực tư nhân. Có hai kênh: **kênh giá** — vay nợ công đẩy lãi suất lên, khiến đầu tư tư nhân đắt hơn; **kênh lượng** — trong hệ thống có định hướng tín dụng hoặc thị trường vốn nông, vốn được ưu tiên cho khu vực công/DNNN, khu vực tư nhân bị “xếp hàng” dù lãi suất không đổi.`,
  intuition: `Một thị trấn chỉ có một quỹ tín dụng với 10 tỷ đồng tiết kiệm của dân. Nếu chính quyền vay 7 tỷ làm đường, các hộ kinh doanh chỉ còn 3 tỷ để vay — quỹ sẽ nâng lãi suất hoặc từ chối bớt người vay. Con đường có thể rất hữu ích, nhưng một số cửa hàng, xưởng nhỏ đã không ra đời. *(Ví dụ giả định)*`,
  mechanism: `Mức độ lấn át phụ thuộc điều kiện:

- **Nền kinh tế gần toàn dụng, tiết kiệm khan hiếm:** lấn át mạnh — chi tiêu công chủ yếu thay thế chi tiêu tư nhân.
- **Suy thoái, tiết kiệm dư thừa, lãi suất ở mức sàn:** lấn át yếu, thậm chí **kéo theo** (crowding in) — đầu tư công tạo cầu và hạ tầng giúp tư nhân đầu tư thêm.
- **Nền kinh tế mở, vốn lưu chuyển tự do:** vay nợ công có thể hút vốn ngoại thay vì đẩy lãi suất, nhưng làm nội tệ lên giá và lấn át xuất khẩu (mô hình Mundell–Fleming).
- **Kênh lượng ở nền kinh tế định hướng tín dụng:** ngân hàng ưu tiên cho vay DNNN hoặc mua trái phiếu chính phủ (hệ số rủi ro 0% khi tính vốn), khiến doanh nghiệp tư nhân nhỏ và vừa khó tiếp cận vốn.
- **Tương đương Ricardo** (Ricardian equivalence): người dân lường trước thuế tương lai nên tiết kiệm thêm — lập luận lý thuyết, bằng chứng thực nghiệm yếu.`,
  professional: `Nhà kinh tế vĩ mô hỏi hai câu: **nền kinh tế đang ở đâu trong chu kỳ?** và **khoản chi tiêu công này có năng suất không?** Đầu tư hạ tầng năng suất cao có thể kéo đầu tư tư nhân, trong khi chi thường xuyên tài trợ bằng nợ lúc nền kinh tế đã nóng thì lấn át. Nhà đầu tư trái phiếu theo dõi khối lượng phát hành trái phiếu chính phủ và khả năng hấp thụ của hệ thống ngân hàng.`,
  phrases: [
    '“Kế hoạch phát hành trái phiếu chính phủ lớn sẽ gây áp lực lên lãi suất dài hạn.” — kênh giá của lấn át.',
    '“Tín dụng đang chảy về khu vực nhà nước, doanh nghiệp nhỏ bị bỏ rơi.” — kênh lượng.',
    '“Đầu tư công đang kéo theo (crowd in) đầu tư tư nhân.” — hạ tầng mới mở ra cơ hội kinh doanh.'
  ],
  implications: `- **Lãi suất dài hạn** tăng khi cung trái phiếu chính phủ tăng mạnh mà cầu không theo kịp.
- **[[cost-of-capital|Chi phí vốn]]** tư nhân tăng → đầu tư tư nhân giảm.
- **Phân bổ vốn:** vốn có thể dịch chuyển từ khu vực năng suất cao sang khu vực năng suất thấp hơn ([[capital-allocation]]).
- **Tỷ giá:** trong nền kinh tế mở, vay nợ công có thể làm nội tệ lên giá, lấn át xuất khẩu.`,
  corporate: `Một ngân hàng có thể chọn giữa cho vay doanh nghiệp vừa và nhỏ lãi 9% (chịu rủi ro tín dụng, tốn vốn theo Basel) và mua trái phiếu chính phủ lợi suất 4% (hệ số rủi ro 0%, dùng được làm tài sản thanh khoản). Tính trên lợi nhuận/vốn yêu cầu, trái phiếu chính phủ có thể hấp dẫn hơn — nhất là khi kinh tế bất ổn. Đây là kênh lấn át “êm” đi qua quy định an toàn vốn. *(Ví dụ giả định)*`,
  vietnam: `Nhiều nghiên cứu (World Bank, các nhà kinh tế trong nước) từng chỉ ra rằng trong các giai đoạn trước, khu vực DNNN tiếp cận tín dụng tương đối dễ hơn khu vực tư nhân trong nước, trong khi hiệu quả sử dụng vốn thấp hơn — một dạng lấn át theo kênh lượng. Mặt khác, đầu tư công vào hạ tầng giao thông (cao tốc Bắc – Nam, sân bay Long Thành) được kỳ vọng tạo hiệu ứng **kéo theo** đầu tư tư nhân — với điều kiện giải ngân đúng tiến độ và dự án hiệu quả. Với tỷ lệ nợ công thấp hiện nay, áp lực lấn át qua kênh giá được đánh giá là không lớn.`,
  global: `Sau các gói kích thích 2020–2021 và khi Fed thu hẹp bảng cân đối (thắt chặt định lượng — QT), lượng trái phiếu Kho bạc Mỹ thị trường phải hấp thụ tăng mạnh. Một số nhà kinh tế cho rằng điều này góp phần đẩy **phần bù kỳ hạn** (term premium) và lợi suất dài hạn lên năm 2023 — lấn át qua kênh giá. Ngược lại, Nhật Bản vay nợ lớn nhiều thập kỷ mà lãi suất vẫn rất thấp vì tiết kiệm trong nước dồi dào và cầu đầu tư tư nhân yếu.`,
  distinctions: `- **Lấn át vs số nhân tài khóa:** số nhân đo hiệu quả tổng của chi tiêu công; lấn át làm số nhân nhỏ lại.
- **Crowding out vs crowding in:** cùng một khoản chi, tác động ngược nhau tùy điều kiện.
- **Kênh giá vs kênh lượng:** nền kinh tế thị trường chủ yếu kênh giá; nền kinh tế có định hướng tín dụng thường thêm kênh lượng.`,
  critical: `Đo lường lấn át rất khó vì phải tách tác động của chi tiêu công khỏi chu kỳ kinh tế và chính sách tiền tệ. Lập luận lấn át thường được dùng trong tranh luận chính trị nhiều hơn là được kiểm chứng cẩn trọng. Điều quan trọng hơn là **chất lượng chi tiêu**: chi tiêu công năng suất thấp gây hại ngay cả khi không lấn át.`,
  questions: [
    { q: 'Trong điều kiện nào một gói đầu tư công lớn có thể làm tăng đầu tư tư nhân thay vì lấn át nó? Nêu ít nhất ba điều kiện.', a: `(1) Nền kinh tế dư thừa công suất, thất nghiệp cao; (2) lãi suất thấp và NHTW không phản ứng bằng tăng lãi suất; (3) dự án năng suất cao, giải quyết nút thắt hạ tầng (giảm chi phí logistics, mở vùng mới); (4) nguồn tài trợ không chiếm suất tín dụng của tư nhân (vay dài hạn từ nguồn tiết kiệm dư thừa); (5) giải ngân nhanh, minh bạch.` }
  ],
  sources: ['CFA Institute — Economics: Fiscal Policy (CFA Program Curriculum Level I)', 'Mankiw, N. G. — Macroeconomics (Worth Publishers)', 'World Bank — Vietnam Macro Monitoring và Taking Stock (các số)']
},
{
  id: 'balance-of-payments', en: 'Balance of Payments (BoP)', vi: 'Cán cân thanh toán quốc tế', short: 'Cán cân thanh toán', domain: 'A', cat: 11, level: 1,
  cfa: ['I-ECO'], prereq: [],
  summary: 'Cán cân thanh toán là “sổ kế toán” ghi mọi giao dịch giữa một quốc gia với phần còn lại của thế giới. Nó luôn cân bằng về mặt hạch toán — câu hỏi thật sự là cân bằng bằng cách nào.',
  definition: `Theo chuẩn BPM6 của IMF, cán cân thanh toán gồm: (1) **cán cân vãng lai** — hàng hóa, dịch vụ, thu nhập sơ cấp (lợi nhuận, lãi, lương) và thu nhập thứ cấp (kiều hối, viện trợ); (2) **cán cân vốn** — chuyển giao vốn, tài sản phi tài chính; (3) **cán cân tài chính** — FDI, đầu tư gián tiếp, vay nợ, tiền gửi; (4) **lỗi và sai sót**; (5) **thay đổi dự trữ ngoại hối**. Đồng nhất thức: vãng lai + vốn và tài chính + lỗi và sai sót = thay đổi dự trữ (theo quy ước dấu phù hợp). NHNN thường trình bày gộp thành “cán cân vốn và tài chính”.`,
  intuition: `Coi một quốc gia như một hộ gia đình. Thu nhập từ bán hàng, dịch vụ, tiền con cái ở nước ngoài gửi về là “vãng lai”. Nếu chi nhiều hơn thu (thâm hụt vãng lai), gia đình phải bù bằng cách vay, bán tài sản, nhận người khác góp vốn (vốn và tài chính), hoặc rút tiền tiết kiệm (dự trữ). Không có cách nào khác — vì vậy cán cân luôn “cân”.`,
  mechanism: `Cán cân thanh toán quyết định **cung – cầu ngoại tệ ròng**:

- Thặng dư tổng thể → ngoại tệ vào nhiều hơn ra → áp lực nội tệ lên giá, hoặc NHTW mua ngoại tệ làm tăng dự trữ (và bơm nội tệ ra hệ thống).
- Thâm hụt tổng thể → áp lực mất giá, hoặc NHTW bán dự trữ (hút nội tệ về).
- Dưới chế độ [[currency-peg|neo tỷ giá]], NHTW phải dùng dự trữ bù thâm hụt — khi dự trữ cạn, cơ chế neo sụp đổ.

Cách một quốc gia **tài trợ** thâm hụt vãng lai quan trọng không kém quy mô thâm hụt: FDI (dài hạn, khó rút) an toàn hơn nhiều so với vay ngắn hạn hay đầu tư gián tiếp (“vốn nóng”).`,
  professional: `Nhà kinh tế thị trường mới nổi đọc cán cân thanh toán để trả lời: quốc gia này **có cần** vốn nước ngoài không, **loại vốn** nào đang tài trợ, và **dự trữ** đủ chống chịu không (đo bằng số tháng nhập khẩu, so với nợ nước ngoài ngắn hạn — quy tắc Greenspan–Guidotti, hoặc khung ARA của IMF). Mục “lỗi và sai sót” lớn và kéo dài thường là dấu hiệu dòng vốn không chính thức — có thể là [[capital-flight|tháo chạy vốn]].`,
  phrases: [
    '“Thâm hụt vãng lai được tài trợ bằng FDI nên không đáng lo.” — nguồn tài trợ ổn định.',
    '“Lỗi và sai sót âm lớn kéo dài.” — có thể có dòng tiền rời đi qua kênh không chính thức.',
    '“Dự trữ chỉ còn dưới 3 tháng nhập khẩu.” — ngưỡng cảnh báo truyền thống.'
  ],
  implications: `- **[[exchange-rate|Tỷ giá]]:** áp lực trung hạn lên đồng nội tệ.
- **Dự trữ ngoại hối:** bộ đệm chống khủng hoảng và công cụ ổn định tỷ giá.
- **Thanh khoản trong nước:** NHTW mua ngoại tệ là bơm tiền đồng ra hệ thống (có thể phải hút lại bằng tín phiếu — nghiệp vụ trung hòa).
- **Xếp hạng tín nhiệm:** cán cân bên ngoài là một trụ cột trong đánh giá rủi ro quốc gia.`,
  corporate: `Một doanh nghiệp nhập khẩu thiết bị trị giá 10 triệu USD theo dõi cán cân thanh toán và dự trữ ngoại hối để quyết định có mua kỳ hạn ngoại tệ phòng hộ hay không. Khi cán cân tổng thể thâm hụt và dự trữ giảm, xác suất nội tệ mất giá trong 6–12 tháng tăng — chi phí phòng hộ trở nên đáng bỏ ra.`,
  vietnam: `Những năm gần đây Việt Nam có **cả thặng dư thương mại hàng hóa lớn lẫn dòng FDI ổn định**: xuất khẩu hàng hóa năm 2024 khoảng 405,5 tỷ USD, thặng dư thương mại khoảng 24,8 tỷ USD, FDI giải ngân đạt kỷ lục khoảng 25,35 tỷ USD (Tổng cục Thống kê; Bộ Kế hoạch và Đầu tư). Tuy vậy, cán cân thu nhập sơ cấp thâm hụt lớn (doanh nghiệp FDI chuyển lợi nhuận về nước), và khoản mục “lỗi và sai sót” từng âm lớn trong một số năm — được nhiều nhà phân tích liên hệ với nhập khẩu vàng không chính thức, chuyển tiền ra nước ngoài và giao dịch không được ghi nhận đầy đủ. Đó là lý do tỷ giá vẫn chịu áp lực ở một số giai đoạn dù thặng dư thương mại lớn.`,
  global: `Dự trữ ngoại hối của Trung Quốc đạt gần 4.000 tỷ USD giữa năm 2014 nhờ thặng dư kép, rồi giảm khoảng 1.000 tỷ USD trong 2014–2016 khi vốn tháo chạy sau đợt điều chỉnh tỷ giá tháng 8/2015, trước khi kiểm soát vốn được siết chặt; dự trữ sau đó ổn định quanh 3.200 tỷ USD (SAFE, 2024). Mỹ là ví dụ ngược: thâm hụt vãng lai kéo dài hàng thập kỷ nhưng được tài trợ dễ dàng nhờ vị thế của đồng USD ([[dollar-dominance]]).`,
  distinctions: `- **Cán cân thương mại** chỉ là một phần của cán cân vãng lai.
- **Thặng dư/thâm hụt cán cân thanh toán** thường được hiểu là cán cân tổng thể — tương ứng thay đổi dự trữ.
- Xem [[current-account]] và [[capital-account]] để phân tích từng cấu phần.`,
  critical: `Đồng nhất thức BoP không cho biết nhân quả: thâm hụt vãng lai có thể do vốn ngoại đổ vào (đẩy nội tệ lên giá, kích thích nhập khẩu), không nhất thiết do người dân “tiêu xài quá mức”. Số liệu BoP ở nhiều nước mới nổi có độ trễ và sai số lớn, công bố theo quý hoặc năm, nên không phù hợp cho dự báo ngắn hạn.`,
  questions: [
    { q: 'Một quốc gia thặng dư thương mại lớn nhưng đồng tiền vẫn mất giá và dự trữ giảm. Hãy liệt kê các khoản mục BoP có thể giải thích hiện tượng này.', a: `(1) **Thu nhập sơ cấp thâm hụt lớn** (chuyển lợi nhuận, trả lãi nợ nước ngoài); (2) **đầu tư gián tiếp rút ra** (nhà đầu tư ngoại bán trái phiếu, cổ phiếu); (3) **trả nợ nước ngoài** đáo hạn; (4) người dân, doanh nghiệp **tích trữ ngoại tệ, chuyển tiền ra nước ngoài** — thể hiện qua cán cân tài chính hoặc lỗi và sai sót âm; (5) FDI vào giảm. Bài học: phải đọc toàn bộ BoP, không chỉ cán cân thương mại.` }
  ],
  sources: ['IMF — Balance of Payments and International Investment Position Manual, 6th ed. (BPM6)', 'Ngân hàng Nhà nước Việt Nam — Cán cân thanh toán quốc tế của Việt Nam (các kỳ)', 'Tổng cục Thống kê — Tình hình kinh tế – xã hội quý IV và năm 2024', 'SAFE (Cục Quản lý Ngoại hối Nhà nước Trung Quốc) — Dự trữ ngoại hối chính thức']
},
{
  id: 'current-account', en: 'Current Account', vi: 'Cán cân vãng lai', domain: 'A', cat: 11, level: 1,
  cfa: ['I-ECO', 'II-ECO'], prereq: ['balance-of-payments'],
  summary: 'Cán cân vãng lai cho biết một quốc gia đang chi tiêu ít hơn hay nhiều hơn thu nhập của mình với thế giới. Về bản chất, nó bằng chênh lệch giữa tiết kiệm và đầu tư trong nước.',
  definition: `Cán cân vãng lai = hàng hóa + dịch vụ + thu nhập sơ cấp (ròng) + thu nhập thứ cấp (ròng). Đồng nhất thức vĩ mô then chốt:
= Cán cân vãng lai = Tiết kiệm quốc gia (S) − Đầu tư trong nước (I)
Thặng dư nghĩa là quốc gia tiết kiệm nhiều hơn đầu tư trong nước và đang cho thế giới vay (tích lũy tài sản nước ngoài); thâm hụt nghĩa là đầu tư vượt tiết kiệm, phải vay hoặc nhận vốn từ nước ngoài.`,
  intuition: `Một nông dân trẻ muốn mua máy cày (đầu tư) nhưng tiết kiệm chưa đủ, nên vay thêm của người làng bên. Năm đó anh “thâm hụt vãng lai” — không có gì sai nếu máy cày giúp tăng năng suất và trả được nợ. Nhưng nếu anh vay để tổ chức tiệc linh đình, cùng con số thâm hụt đó lại là dấu hiệu nguy hiểm.`,
  mechanism: `Cán cân vãng lai chịu tác động của:

- **[[exchange-rate|Tỷ giá thực]]:** nội tệ mất giá thực làm xuất khẩu rẻ hơn, nhập khẩu đắt hơn — nhưng chỉ cải thiện cán cân nếu xuất nhập khẩu đủ co giãn theo giá (điều kiện Marshall–Lerner), và thường xấu đi trước khi tốt lên (**đường cong J**).
- **Chu kỳ trong nước:** tăng trưởng nóng kéo nhập khẩu tăng.
- **Giá hàng hóa thế giới:** nước xuất khẩu dầu, nông sản hưởng lợi khi giá cao.
- **Cấu trúc tiết kiệm – đầu tư:** dân số già, tiết kiệm cao (Nhật, Đức) thường thặng dư; nước đầu tư mạnh (Ấn Độ) thường thâm hụt.
- **Dòng vốn:** vốn ngoại đổ vào đẩy nội tệ lên giá, kích thích nhập khẩu — thâm hụt vãng lai có thể là **hệ quả** của dòng vốn vào, không phải nguyên nhân.`,
  professional: `Nhà phân tích vĩ mô hỏi ba câu: thâm hụt **lớn đến đâu** (ngưỡng cảnh báo thường được nhắc là khoảng 4–5% GDP kéo dài), được **tài trợ bằng gì** (FDI hay vốn nóng), và **dùng để làm gì** (đầu tư năng suất hay tiêu dùng, bất động sản). Quỹ trái phiếu thị trường mới nổi đặc biệt cảnh giác với nhóm **thâm hụt kép** (vãng lai và ngân sách) — như nhóm “Fragile Five” (Brazil, Ấn Độ, Indonesia, Thổ Nhĩ Kỳ, Nam Phi) được Morgan Stanley gọi tên năm 2013.`,
  phrases: [
    '“Thâm hụt kép là gót chân Achilles.” — thâm hụt cả vãng lai và ngân sách, phụ thuộc vốn ngoại.',
    '“Thặng dư vãng lai là tấm đệm cho đồng tiền.” — ít phụ thuộc vốn nước ngoài.',
    '“Đường cong J: phá giá xong cán cân còn xấu đi vài quý.” — giá nhập khẩu tăng ngay, khối lượng điều chỉnh chậm.'
  ],
  implications: `- **Tỷ giá:** thâm hụt kéo dài gây áp lực mất giá trung hạn.
- **Phụ thuộc vốn ngoại:** thâm hụt làm quốc gia dễ tổn thương khi dòng vốn đảo chiều ([[capital-flight]], [[sovereign-risk]]).
- **Thặng dư lớn** có thể gây căng thẳng thương mại (cáo buộc thao túng tiền tệ) và áp lực nâng giá nội tệ.`,
  corporate: `Một doanh nghiệp dệt may xuất khẩu theo dõi cán cân vãng lai của các nước cạnh tranh. Khi những nước này thâm hụt lớn và đồng tiền mất giá, hàng của họ rẻ đi — doanh nghiệp Việt Nam có thể mất đơn hàng dù không có gì thay đổi trong nhà máy của mình.`,
  vietnam: `Việt Nam từng thâm hụt vãng lai lớn giai đoạn 2007–2010 khi nhập khẩu bùng nổ cùng chu kỳ tín dụng, rồi chuyển sang thặng dư trong phần lớn các năm sau 2011 nhờ khu vực FDI xuất khẩu mạnh — khu vực có vốn đầu tư nước ngoài chiếm khoảng 70% kim ngạch xuất khẩu hàng hóa những năm gần đây (Tổng cục Thống kê). Cấu trúc đặc trưng: thặng dư hàng hóa lớn nhưng thâm hụt dịch vụ (vận tải, bảo hiểm) và thâm hụt thu nhập sơ cấp (lợi nhuận FDI chuyển về). Thâm hụt hàng hóa của Mỹ với Việt Nam khoảng 123 tỷ USD năm 2024 (Cục Điều tra dân số Mỹ) là lý do Việt Nam chịu áp lực trong chính sách thuế quan của Mỹ năm 2025 (xem [[case-vn-fdi-export]]).`,
  global: `Đức và Trung Quốc thặng dư vãng lai lớn kéo dài, phản ánh tiết kiệm cao và tiêu dùng trong nước tương đối thấp — điều một số nhà kinh tế (như Michael Pettis) cho là góp phần vào mất cân bằng toàn cầu. Mỹ thâm hụt liên tục nhiều thập kỷ. Trong khủng hoảng châu Á 1997, Thái Lan thâm hụt vãng lai khoảng 8% GDP năm 1996, tài trợ phần lớn bằng vay ngắn hạn nước ngoài — tổ hợp dẫn tới khủng hoảng khi vốn rút đi (xem [[case-asia-1997]]).`,
  distinctions: `- **Cán cân vãng lai ≠ cán cân thương mại:** còn gồm dịch vụ và các khoản thu nhập.
- **Thâm hụt vãng lai ≠ yếu kém:** có thể là dấu hiệu nền kinh tế hấp dẫn đầu tư.
- Liên hệ với [[capital-account]] là **đồng nhất thức hạch toán**, không phải quan hệ nhân quả.`,
  critical: `Đồng nhất thức S − I không cho biết chiều nhân quả. Quan niệm “thặng dư thương mại luôn là tốt” mang màu sắc trọng thương: thặng dư cũng có nghĩa quốc gia tiêu dùng ít hơn khả năng sản xuất và tích lũy tài sản nước ngoài có thể sinh lời thấp. Thống kê thương mại còn bị bóp méo bởi định giá chuyển giao (transfer pricing) của tập đoàn đa quốc gia và hàng chuyển tải.`,
  questions: [
    { q: 'Nội tệ mất giá 15%, nhưng sau 2 quý cán cân thương mại còn xấu đi. Giải thích hiện tượng và các điều kiện để cán cân cải thiện về sau.', a: `Hiệu ứng **đường cong J**: giá nhập khẩu tính bằng nội tệ tăng ngay theo hợp đồng cũ, trong khi khối lượng xuất khẩu cần thời gian để tăng (tìm khách, mở rộng sản xuất). Cán cân cải thiện về sau nếu điều kiện **Marshall–Lerner** thỏa (tổng độ co giãn cầu xuất nhập khẩu > 1), nếu lạm phát trong nước không ăn mòn lợi thế giá (tỷ giá **thực** thực sự giảm), và nếu xuất khẩu không phụ thuộc quá nhiều vào nguyên liệu nhập khẩu.` }
  ],
  sources: ['IMF — BPM6', 'Obstfeld, M. & Rogoff, K. — Foundations of International Macroeconomics (MIT Press)', 'U.S. Census Bureau — Trade in Goods with Vietnam (2024)', 'Tổng cục Thống kê — Tình hình xuất, nhập khẩu hàng hóa']
},
{
  id: 'capital-account', en: 'Capital & Financial Account', vi: 'Cán cân vốn và tài chính', short: 'Cán cân vốn & dòng vốn', domain: 'A', cat: 11, level: 1,
  cfa: ['I-ECO', 'II-ECO'], prereq: ['balance-of-payments'],
  summary: 'Cán cân vốn và tài chính ghi lại dòng vốn đi vào và đi ra: đầu tư trực tiếp, đầu tư gián tiếp, vay nợ. Loại vốn quan trọng hơn lượng vốn — vốn dài hạn ổn định, vốn ngắn hạn có thể biến mất trong vài tuần.',
  definition: `Theo BPM6, **cán cân vốn** (capital account) chỉ gồm chuyển giao vốn và mua bán tài sản phi tài chính không do sản xuất; **cán cân tài chính** (financial account) gồm: **FDI** — sở hữu từ 10% quyền biểu quyết trở lên; **đầu tư gián tiếp** (portfolio) — cổ phiếu, trái phiếu dưới ngưỡng kiểm soát; **đầu tư khác** — vay nợ, tín dụng thương mại, tiền gửi; **phái sinh**; và **tài sản dự trữ**. Trong thực tế (và trong thống kê của NHNN) hai phần thường được gọi gộp là “cán cân vốn và tài chính” hoặc “tài khoản vốn”.`,
  intuition: `Một nhà đầu tư nước ngoài xây nhà máy ở Bắc Ninh (FDI) không thể dọn nhà máy đi trong một đêm. Một quỹ mua trái phiếu chính phủ Việt Nam có thể bán và chuyển tiền đi trong vài ngày. Cả hai đều là “vốn vào”, nhưng phản ứng khi có biến cố hoàn toàn khác nhau.`,
  mechanism: `Dòng vốn được quyết định bởi lực **kéo** trong nước và lực **đẩy** toàn cầu:

- **Kéo:** lãi suất trong nước cao hơn, tăng trưởng mạnh, định giá tài sản hấp dẫn, ổn định chính trị, chi phí lao động cạnh tranh (với FDI).
- **Đẩy:** lãi suất Mỹ thấp, khẩu vị rủi ro toàn cầu cao, [[quantitative-easing|QE]] ở các nền kinh tế lớn. Hélène Rey (2013) chỉ ra một **chu kỳ tài chính toàn cầu** do chính sách của Fed dẫn dắt, khiến dòng vốn vào các nước mới nổi đồng pha bất kể điều kiện trong nước.

Khi vốn vào mạnh: nội tệ chịu áp lực lên giá, giá tài sản tăng, tín dụng mở rộng — có thể tạo [[asset-bubble|bong bóng]]. Khi vốn **dừng đột ngột** (sudden stop — Calvo, 1998): nội tệ mất giá, lãi suất tăng, doanh nghiệp vay ngoại tệ gặp khó.`,
  professional: `Nhà hoạch định chính sách xếp hạng vốn theo độ ổn định: FDI > vay dài hạn > cổ phiếu > trái phiếu > vay ngắn hạn, tiền gửi. Nhà đầu tư toàn cầu theo dõi dòng tiền vào quỹ ETF thị trường mới nổi và tỷ lệ sở hữu nước ngoài với trái phiếu chính phủ nội địa. Ở các nước có kiểm soát vốn, chuyên gia đọc kỹ quy định (room ngoại, giới hạn vay nước ngoài ngắn hạn) để biết kênh nào mở, kênh nào đóng.`,
  phrases: [
    '“Vốn nóng đang rút khỏi thị trường mới nổi.” — đầu tư gián tiếp và vay ngắn hạn đảo chiều.',
    '“Sudden stop.” — dòng vốn vào dừng đột ngột, buộc cán cân vãng lai điều chỉnh mạnh.',
    '“Bộ ba bất khả thi buộc họ phải chọn.” — không thể vừa tự do vốn, vừa neo tỷ giá, vừa độc lập tiền tệ.'
  ],
  implications: `- **[[exchange-rate|Tỷ giá]]** và dự trữ ngoại hối.
- **Thanh khoản và tín dụng trong nước:** khi NHTW mua ngoại tệ, cung tiền đồng tăng.
- **Giá tài sản:** cổ phiếu, trái phiếu, bất động sản.
- **Rủi ro:** dòng vốn đảo chiều có thể kích hoạt [[capital-flight|tháo chạy vốn]] và khủng hoảng tiền tệ.`,
  corporate: `Một tập đoàn bất động sản phát hành 200 triệu USD trái phiếu quốc tế kỳ hạn 3 năm khi lãi suất USD thấp, trong khi doanh thu bằng nội tệ. Khi Fed tăng lãi suất và vốn rút khỏi thị trường mới nổi, nội tệ mất giá và tập đoàn khó đảo nợ — đúng cơ chế đã làm nhiều doanh nghiệp châu Á sụp đổ năm 1997. *(Ví dụ giả định)*`,
  vietnam: `Việt Nam mở cửa rộng với FDI nhưng quản lý chặt các kênh khác: nhà đầu tư nước ngoài bị giới hạn tỷ lệ sở hữu (room ngoại — thường 49% với nhiều công ty đại chúng, 30% với ngân hàng), doanh nghiệp vay nước ngoài phải đăng ký với NHNN và vay ngắn hạn nước ngoài bị giới hạn mục đích. Cơ cấu này giúp Việt Nam ít chịu cú sốc vốn nóng (năm 1997, Việt Nam ít bị ảnh hưởng trực tiếp bởi khủng hoảng châu Á). Đánh đổi: thị trường vốn kém sâu và việc nâng hạng thị trường diễn ra chậm. Các cải cách gần đây — **Thông tư 68/2024/TT-BTC** cho phép nhà đầu tư tổ chức nước ngoài giao dịch không cần ký quỹ trước (non-prefunding), hệ thống giao dịch mới KRX vận hành từ 5/2025 — nhằm đáp ứng tiêu chí nâng hạng của FTSE Russell (xem [[case-vn-capital-market]]).`,
  global: `Đợt “taper tantrum” năm 2013 — khi Chủ tịch Fed Ben Bernanke phát tín hiệu sẽ giảm dần mua tài sản — khiến vốn rút mạnh khỏi các nước thâm hụt vãng lai như Ấn Độ, Indonesia, Brazil, Thổ Nhĩ Kỳ, Nam Phi; đồng rupee Ấn Độ mất giá mạnh trong mùa hè năm đó. Trung Quốc thì duy trì kiểm soát chặt dòng vốn ra, đặc biệt sau 2015–2016, để bảo vệ dự trữ và tỷ giá.`,
  distinctions: `- **FDI vs đầu tư gián tiếp:** ngưỡng 10% quyền biểu quyết và mục đích kiểm soát lâu dài.
- **Cán cân vốn (nghĩa hẹp) vs cán cân tài chính:** phân biệt theo BPM6; trong thực tế thường gọi gộp.
- **Dòng vốn gộp vs ròng:** dòng ròng nhỏ có thể che giấu dòng vào – ra gộp rất lớn, vẫn gây biến động.`,
  critical: `Ranh giới FDI – vốn gián tiếp không chặt: một phần “FDI” thực chất là vốn tài chính đi qua các trung tâm tài chính để tối ưu thuế và có thể rút nhanh hơn ta nghĩ qua vay nội bộ tập đoàn. Mở cửa tài khoản vốn hoàn toàn từng được khuyến nghị rộng rãi trong thập niên 1990; sau các cuộc khủng hoảng, IMF (2012) đã chính thức chấp nhận rằng biện pháp quản lý dòng vốn có thể phù hợp trong một số hoàn cảnh.`,
  questions: [
    { q: 'Vì sao một quốc gia có thể muốn thu hút FDI tối đa nhưng lại hạn chế vay ngắn hạn nước ngoài? Đánh đổi của chính sách đó là gì?', a: `FDI gắn với tài sản thực, khó rút, kèm công nghệ và việc làm; vay ngắn hạn có thể đảo chiều nhanh, gây khủng hoảng tỷ giá và thanh khoản. Đánh đổi: hạn chế vay ngoài khiến doanh nghiệp mất nguồn vốn có thể rẻ hơn, thị trường tài chính kém sâu, tạo động cơ lách quy định; quản lý vốn cũng làm giảm sức hấp dẫn với nhà đầu tư tổ chức toàn cầu.` }
  ],
  sources: ['IMF — BPM6', 'Rey, H. (2013) — Dilemma not Trilemma: The Global Financial Cycle and Monetary Policy Independence. Jackson Hole Economic Policy Symposium', 'Calvo, G. (1998) — Capital Flows and Capital-Market Crises: The Simple Economics of Sudden Stops. Journal of Applied Economics', 'IMF (2012) — The Liberalization and Management of Capital Flows: An Institutional View', 'Bộ Tài chính — Thông tư 68/2024/TT-BTC']
},
{
  id: 'exchange-rate', en: 'Exchange Rate (Nominal & Real)', vi: 'Tỷ giá hối đoái (danh nghĩa & thực)', short: 'Tỷ giá', domain: 'A', cat: 11, level: 1,
  cfa: ['I-ECO', 'II-ECO', 'III-DRM'], prereq: ['balance-of-payments', 'inflation'],
  summary: 'Tỷ giá là giá của một đồng tiền tính bằng đồng tiền khác. Thứ quyết định sức cạnh tranh không phải tỷ giá danh nghĩa mà là tỷ giá thực — đã điều chỉnh theo chênh lệch lạm phát.',
  definition: `**Tỷ giá danh nghĩa:** số đơn vị nội tệ đổi một đơn vị ngoại tệ (ví dụ VND/USD). Lưu ý quy ước: tỷ giá VND/USD **tăng** nghĩa là VND **mất giá**. **Tỷ giá thực** = tỷ giá danh nghĩa × giá nước ngoài / giá trong nước — đo sức mua tương đối. **Tỷ giá hiệu lực** (NEER, REER) là bình quân gia quyền với nhiều đối tác thương mại. **Ngang giá sức mua** (PPP) và **ngang giá lãi suất** (IRP) là hai lý thuyết neo tỷ giá dài hạn và tỷ giá kỳ hạn.`,
  intuition: `Năm nay 1 USD đổi 25.000 đồng, sang năm đổi 25.500 đồng — VND mất giá 2%. Nhưng nếu giá cả ở Việt Nam tăng 4% còn ở Mỹ chỉ tăng 2%, hàng Việt Nam thực ra lại **đắt hơn** tương đối so với hàng Mỹ: tỷ giá thực của VND đã nhích lên, dù tỷ giá danh nghĩa cho thấy VND yếu đi. *(Ví dụ giả định)*`,
  mechanism: `Tỷ giá được quyết định bởi nhiều lực ở các khung thời gian khác nhau:

- **Ngắn hạn:** dòng vốn, chênh lệch lãi suất, khẩu vị rủi ro toàn cầu, kỳ vọng và can thiệp của NHTW. Khi Fed tăng lãi suất, USD thường mạnh lên so với hầu hết các đồng tiền.
- **Trung hạn:** [[balance-of-payments|cán cân thanh toán]] — thặng dư vãng lai và FDI tạo cung ngoại tệ.
- **Dài hạn:** chênh lệch lạm phát (PPP) và chênh lệch năng suất (hiệu ứng Balassa–Samuelson: nước tăng năng suất nhanh có tỷ giá thực tăng dần).

Tỷ giá lại tác động ngược trở lại nền kinh tế:

- **Truyền dẫn sang giá** (pass-through): mất giá → hàng nhập khẩu đắt → [[inflation|lạm phát]]; mức truyền dẫn cao ở nền kinh tế nhỏ, mở, nhập khẩu nhiều nguyên liệu.
- **Cạnh tranh thương mại:** ảnh hưởng [[current-account|cán cân vãng lai]].
- **Bảng cân đối:** nợ ngoại tệ của chính phủ, ngân hàng, doanh nghiệp phình to khi nội tệ mất giá — kênh này có thể khiến mất giá **gây suy thoái** thay vì kích thích xuất khẩu.`,
  professional: `Chuyên gia ngoại hối phân biệt **giá trị hợp lý dài hạn** (dựa trên REER, cán cân vãng lai cân bằng) với **động lực ngắn hạn** (lãi suất, dòng vốn, vị thế của thị trường). Giám đốc tài chính phân loại rủi ro tỷ giá thành rủi ro **giao dịch** (khoản phải thu/phải trả ngoại tệ), rủi ro **chuyển đổi** (hợp nhất công ty con nước ngoài) và rủi ro **kinh tế** (sức cạnh tranh dài hạn). NHTW ở nước mới nổi thường mang “nỗi sợ thả nổi” (fear of floating) — lo ngại tác động lạm phát và bảng cân đối của biến động tỷ giá.`,
  phrases: [
    '“Đồng nội tệ đang bị định giá cao theo REER.” — sức cạnh tranh thực đang suy giảm.',
    '“Mức truyền dẫn tỷ giá sang lạm phát ở đây cao.” — mất giá nhanh chóng đẩy CPI lên.',
    '“USD mạnh là thắt chặt toàn cầu.” — USD tăng giá làm điều kiện tài chính ở nước mới nổi xấu đi.'
  ],
  implications: `- **Lạm phát** qua giá nhập khẩu.
- **Xuất khẩu và cán cân vãng lai** qua sức cạnh tranh giá.
- **Khả năng trả nợ** của chủ thể vay ngoại tệ ([[solvency]], [[sovereign-risk]]).
- **Lợi nhuận tính bằng USD** của nhà đầu tư nước ngoài — ảnh hưởng dòng vốn vào chứng khoán và trái phiếu.
- **Chính sách tiền tệ:** NHTW ở nước mới nổi thường phải cân nhắc tỷ giá khi điều chỉnh lãi suất ([[impossible-trinity]]).`,
  corporate: `Một doanh nghiệp thép nhập quặng và than bằng USD, bán trong nước bằng VND, đồng thời vay USD. Khi VND mất giá 5%: chi phí nguyên liệu tăng, nợ vay quy đổi tăng (lỗ tỷ giá đánh giá lại), nhưng thép nhập khẩu cạnh tranh cũng đắt lên nên có thể tăng giá bán. Tác động ròng phụ thuộc cơ cấu tiền tệ của doanh thu, chi phí và nợ — vì vậy nhà phân tích luôn lập **ma trận phơi nhiễm tỷ giá**. *(Ví dụ giả định)*`,
  vietnam: `Việt Nam điều hành theo cơ chế **tỷ giá trung tâm** (từ 1/2016): NHNN công bố hằng ngày dựa trên rổ tiền tệ và diễn biến thị trường; ngân hàng thương mại giao dịch trong biên độ ±5% (nới từ ±3% ngày 17/10/2022). Năm 2022, khi Fed tăng lãi suất mạnh và chỉ số USD lên mức cao nhất khoảng hai thập kỷ, NHNN vừa bán ngoại tệ từ dự trữ, vừa nới biên độ, vừa tăng lãi suất điều hành — minh họa trực tiếp cho [[impossible-trinity|bộ ba bất khả thi]] (xem [[case-vn-monetary-fx-2022]]). Ưu tiên của Việt Nam thiên về **ổn định tỷ giá**, vì nền kinh tế rất mở (tổng kim ngạch xuất nhập khẩu lớn hơn GDP) và có lịch sử đô la hóa.`,
  global: `Hiệp định Plaza (9/1985), khi nhóm G5 phối hợp làm USD giảm giá, khiến đồng yên tăng giá mạnh — một trong các lý do Ngân hàng Trung ương Nhật nới lỏng tiền tệ, góp phần vào bong bóng tài sản cuối thập niên 1980 (xem [[case-japan-lost-decades]]). Đồng franc Thụy Sĩ là ví dụ ngược: là tài sản trú ẩn, CHF tăng giá mạnh mỗi khi bất ổn, buộc SNB đặt mức sàn EUR/CHF 1,20 (6/9/2011) rồi bất ngờ bỏ sàn ngày 15/1/2015, khiến CHF tăng giá vọt chỉ trong một ngày.`,
  distinctions: `- **Mất giá (depreciation) vs phá giá (devaluation):** mất giá do thị trường; phá giá là quyết định chính sách trong chế độ cố định.
- **Tỷ giá danh nghĩa vs thực:** sức cạnh tranh phụ thuộc tỷ giá thực.
- **Song phương vs hiệu lực:** VND có thể ổn định với USD nhưng tăng giá mạnh so với nhân dân tệ hay yên Nhật.
- Xem [[currency-peg]] về các chế độ tỷ giá.`,
  critical: `Dự báo tỷ giá ngắn hạn nổi tiếng là khó: nghiên cứu kinh điển của Meese & Rogoff (1983) cho thấy các mô hình kinh tế vĩ mô không dự báo tốt hơn bước ngẫu nhiên ở khung ngắn hạn. Lập luận “phá giá để tăng xuất khẩu” có nhiều giới hạn: xuất khẩu phụ thuộc nguyên liệu nhập khẩu, đối thủ cũng có thể phá giá, và mất giá làm tăng gánh nặng nợ ngoại tệ, lạm phát và làm suy giảm niềm tin vào đồng tiền.`,
  questions: [
    { q: 'NHNN có thể làm gì khi VND chịu áp lực mất giá mạnh do Fed tăng lãi suất? Phân tích đánh đổi của từng công cụ.', a: `(1) **Bán ngoại tệ** từ dự trữ — ổn định ngay nhưng dự trữ giảm và hút tiền đồng, thắt chặt thanh khoản; (2) **tăng lãi suất / hút tiền qua tín phiếu** — thu hẹp chênh lệch lãi suất nhưng gây áp lực lên tăng trưởng và người vay; (3) **nới biên độ** cho tỷ giá điều chỉnh — giảm áp lực tích tụ nhưng tăng lạm phát nhập khẩu và gánh nặng nợ ngoại tệ; (4) **biện pháp hành chính** quản lý nhu cầu ngoại tệ — hiệu quả ngắn hạn nhưng méo mó thị trường, tạo thị trường song song. Thực tế thường phối hợp nhiều công cụ.` }
  ],
  sources: ['Ngân hàng Nhà nước Việt Nam — Tỷ giá trung tâm; quyết định điều chỉnh biên độ tỷ giá ngày 17/10/2022', 'Meese, R. & Rogoff, K. (1983) — Empirical Exchange Rate Models of the Seventies. Journal of International Economics', 'CFA Institute — Economics: Currency Exchange Rates (CFA Program Curriculum Level I & II)', 'Swiss National Bank — Thông cáo ngày 6/9/2011 và 15/1/2015']
},
{
  id: 'moral-hazard', en: 'Moral Hazard', vi: 'Rủi ro đạo đức (tâm lý ỷ lại)', short: 'Rủi ro đạo đức', domain: 'A', cat: 1, level: 1,
  cfa: ['I-CI', 'I-ETH'], prereq: [],
  summary: 'Khi ai đó được bảo vệ khỏi hậu quả của rủi ro, họ có xu hướng chấp nhận nhiều rủi ro hơn. Lưới an toàn càng chắc, động cơ cẩn trọng càng yếu.',
  definition: `Rủi ro đạo đức (moral hazard) là tình huống một bên **thay đổi hành vi theo hướng rủi ro hơn sau khi** được bảo hiểm, bảo lãnh hay ký hợp đồng, vì một phần hậu quả do bên khác gánh — và bên kia **không quan sát được đầy đủ** hành vi đó (hành động ẩn — hidden action). Thuật ngữ bắt nguồn từ ngành bảo hiểm và là trụ cột của lý thuyết hợp đồng và lý thuyết người ủy quyền – người đại diện (principal–agent).`,
  intuition: `Sau khi mua bảo hiểm toàn diện cho xe, nhiều người lái ẩu hơn, đỗ xe ở chỗ kém an toàn hơn. Công ty bảo hiểm không thể theo dõi từng chuyến đi, nên họ dùng **mức khấu trừ** — bạn tự chịu một phần thiệt hại — để giữ lại động cơ cẩn trọng.`,
  mechanism: `Rủi ro đạo đức xuất hiện khi ba điều kiện cùng có: (1) rủi ro được chuyển sang bên khác; (2) hành vi không quan sát hoặc không kiểm soát được đầy đủ; (3) lợi ích của việc chấp nhận rủi ro thuộc về người hành động. Trong tài chính:

- **Bảo hiểm tiền gửi** khiến người gửi tiền ít theo dõi sức khỏe ngân hàng → ngân hàng có thể huy động giá cao để đầu tư rủi ro.
- **“Quá lớn để sụp đổ”** (too big to fail): nếu thị trường tin nhà nước sẽ cứu, ngân hàng lớn được vay rẻ hơn (trợ cấp ngầm) và có động cơ mở rộng rủi ro.
- **Cứu trợ quốc gia** có thể khiến chủ nợ cho vay dễ dãi hơn.
- **“Đặt cược để hồi sinh”** (gambling for resurrection): khi vốn chủ gần cạn ([[financial-leverage]]), cổ đông không còn gì để mất, sẵn sàng đánh cược bằng tiền của chủ nợ.
- **Thù lao ngắn hạn:** nhân viên được thưởng theo doanh số ngay, rủi ro vỡ nợ đến sau khi họ đã nhận thưởng.

Giải pháp: chia sẻ rủi ro (khấu trừ, đồng bảo hiểm), vốn chủ đủ dày (“skin in the game”), giám sát, thù lao trả chậm và có thể thu hồi (clawback), cơ chế xử lý đổ vỡ để chủ nợ chịu lỗ trước người nộp thuế (bail-in).`,
  professional: `Cơ quan quản lý thiết kế mọi lưới an toàn với câu hỏi “hành vi sẽ thay đổi thế nào?”. Chuyên viên tín dụng đánh giá “skin in the game” của chủ doanh nghiệp: chủ sở hữu bỏ bao nhiêu vốn thật? Nhà đầu tư soi cơ cấu thù lao ban điều hành. Trong khủng hoảng, nhà hoạch định chính sách đối mặt thế tiến thoái lưỡng nan: không cứu thì khủng hoảng lan rộng; cứu thì tạo tiền lệ cho lần sau.`,
  phrases: [
    '“Không có skin in the game thì đừng cho vay.” — chủ sở hữu phải là người chịu lỗ đầu tiên.',
    '“Fed put.” — niềm tin rằng NHTW sẽ can thiệp khi thị trường giảm mạnh, khuyến khích chấp nhận rủi ro.',
    '“Lợi nhuận tư nhân hóa, thua lỗ xã hội hóa.” — phê phán các gói cứu trợ ngân hàng.'
  ],
  implications: `- **[[systemic-risk|Rủi ro hệ thống]]** tích tụ khi nhiều định chế cùng đặt cược vào lưới an toàn.
- **Định giá sai rủi ro:** chênh lệch tín dụng của định chế “quá lớn để sụp đổ” thấp hơn rủi ro thực.
- **Bong bóng:** bảo lãnh ngầm khuyến khích đầu tư quá mức ([[asset-bubble]]).
- **Chi phí tài khóa:** cứu trợ chuyển thua lỗ sang người nộp thuế.`,
  corporate: `Một ngân hàng thưởng cho cán bộ tín dụng theo dư nợ giải ngân trong năm. Hai năm sau, nợ xấu từ các khoản vay đó tăng mạnh, nhưng cán bộ đã nhận thưởng hoặc chuyển việc. Giải pháp phổ biến: trả một phần thưởng chậm 2–3 năm, gắn với chất lượng khoản vay và có cơ chế thu hồi khi phát sinh nợ xấu.`,
  vietnam: `Kỳ vọng rằng Nhà nước sẽ không để ngân hàng sụp đổ — các ngân hàng yếu kém được NHNN mua lại với giá 0 đồng năm 2015, đặt dưới kiểm soát đặc biệt, rồi chuyển giao bắt buộc cho ngân hàng lớn giai đoạn 2024–2025 — giúp ổn định hệ thống và bảo vệ người gửi tiền, nhưng cũng có thể làm suy yếu kỷ luật thị trường. Vụ SCB (10/2022) cho thấy khi người gửi tin vào bảo lãnh ngầm, họ ít đặt câu hỏi về lãi suất huy động cao bất thường. **Luật Các tổ chức tín dụng 2024** bổ sung cơ chế can thiệp sớm và quy định rõ hơn về xử lý tổ chức tín dụng yếu kém nhằm giảm vấn đề này.`,
  global: `Khủng hoảng 2008 là bài học về rủi ro đạo đức nhiều tầng: công ty cho vay thế chấp bán khoản vay cho người khác (mô hình “khởi tạo để phân phối”) nên ít quan tâm chất lượng; tổ chức xếp hạng được bên phát hành trả phí; Fannie Mae và Freddie Mac được thị trường tin là có bảo lãnh ngầm của chính phủ — và thực tế đã được đặt dưới sự kiểm soát của chính phủ tháng 9/2008. Sau đó, Mỹ và châu Âu xây dựng cơ chế xử lý đổ vỡ (bail-in, kế hoạch phục hồi – xử lý) để chủ nợ chịu lỗ trước người nộp thuế.`,
  distinctions: `- **Rủi ro đạo đức vs [[adverse-selection|lựa chọn bất lợi]]:** rủi ro đạo đức là hành động ẩn **sau** hợp đồng; lựa chọn bất lợi là thông tin ẩn **trước** hợp đồng.
- **Rủi ro đạo đức ≠ vô đạo đức:** đây là phản ứng hợp lý với động cơ, không nhất thiết là hành vi xấu.
- Gắn với **vấn đề người đại diện**: ban điều hành (người đại diện) hành động không vì lợi ích cổ đông (người ủy quyền).`,
  critical: `Lập luận rủi ro đạo đức đôi khi bị dùng quá mức để phản đối mọi can thiệp, kể cả khi cứu trợ là cần thiết để tránh sụp đổ dây chuyền. Bằng chứng thực nghiệm về độ lớn của rủi ro đạo đức từ bảo hiểm tiền gửi không đồng nhất; **thiết kế** (hạn mức bảo hiểm, phí theo rủi ro) quan trọng hơn bản thân sự tồn tại của lưới an toàn. Câu hỏi đúng không phải “có lưới an toàn hay không” mà là **“ai chịu lỗ trước và theo thứ tự nào”**.`,
  questions: [
    { q: 'Sau vụ SVB (3/2023), Mỹ bảo đảm toàn bộ tiền gửi tại SVB và Signature Bank, kể cả phần vượt hạn mức bảo hiểm 250.000 USD. Phân tích lợi ích và rủi ro đạo đức mà quyết định này tạo ra.', a: `**Lợi ích:** ngăn làn sóng rút tiền lan sang ngân hàng tầm trung khác, bảo vệ doanh nghiệp (trả lương), ổn định hệ thống. **Rủi ro đạo đức:** người gửi tiền lớn có thể kết luận rằng hạn mức bảo hiểm không thực sự ràng buộc → ít giám sát ngân hàng; ngân hàng có thể chấp nhận rủi ro lãi suất và tập trung khách hàng cao hơn. **Giảm thiểu:** cổ đông và trái chủ SVB vẫn mất trắng, ban lãnh đạo bị thay, chi phí được bù bằng phí đặc biệt thu từ các ngân hàng lớn.` }
  ],
  sources: ['Arrow, K. (1963) — Uncertainty and the Welfare Economics of Medical Care. American Economic Review', 'Holmström, B. (1979) — Moral Hazard and Observability. Bell Journal of Economics', 'Financial Crisis Inquiry Commission (2011) — The Financial Crisis Inquiry Report', 'Luật Các tổ chức tín dụng số 32/2024/QH15']
},
{
  id: 'adverse-selection', en: 'Adverse Selection', vi: 'Lựa chọn bất lợi (lựa chọn nghịch)', short: 'Lựa chọn bất lợi', domain: 'A', cat: 1, level: 1,
  cfa: ['II-CI'], prereq: [],
  summary: 'Khi bên bán biết nhiều hơn bên mua về chất lượng, những người có “hàng xấu” lại là người hăng hái giao dịch nhất. Nếu không có cách phân biệt, thị trường có thể co lại hoặc sụp đổ.',
  definition: `Lựa chọn bất lợi (adverse selection) là hệ quả của **thông tin bất cân xứng trước khi giao dịch** (thông tin ẩn — hidden information): bên ít thông tin không phân biệt được đối tác tốt và xấu nên định giá theo mức trung bình, khiến đối tác tốt rút lui và đối tác xấu ở lại. George Akerlof mô tả cơ chế này trong bài “The Market for Lemons” (1970) — công trình góp phần giúp ông nhận giải Nobel Kinh tế năm 2001 (cùng Michael Spence và Joseph Stiglitz).`,
  intuition: `Thị trường xe cũ: người bán biết xe mình tốt hay không, người mua thì không. Người mua chỉ dám trả giá trung bình. Chủ xe tốt thấy giá đó quá thấp nên không bán; chỉ còn xe kém (“quả chanh”) được rao bán. Người mua nhận ra và hạ giá tiếp — vòng xoáy khiến thị trường xe tốt biến mất.`,
  mechanism: `Trong tài chính, lựa chọn bất lợi có mặt ở khắp nơi:

- **Tín dụng:** khi ngân hàng tăng lãi suất, những người sẵn sàng vay lãi cao thường có dự án rủi ro cao. Stiglitz & Weiss (1981) chỉ ra rằng vì vậy ngân hàng thường **hạn chế lượng tín dụng** (credit rationing) thay vì tăng giá — lý do thị trường tín dụng không tự cân bằng bằng lãi suất.
- **Phát hành cổ phiếu:** ban lãnh đạo biết giá trị thật và có xu hướng phát hành khi cổ phiếu bị định giá cao; nhà đầu tư hiểu điều đó nên giá thường giảm khi công bố phát hành — nền tảng của lý thuyết trật tự phân hạng (Myers & Majluf, 1984).
- **Thị trường đóng băng:** khi xuất hiện nghi ngờ về chất lượng một loại tài sản, nhà đầu tư rút khỏi **toàn bộ** loại tài sản đó vì không phân biệt được — thanh khoản biến mất cả với tài sản tốt.

Giải pháp: **phát tín hiệu** (tài sản đảm bảo, bảo lãnh, cổ tức, xếp hạng tín nhiệm), **sàng lọc** (thẩm định, điều khoản hợp đồng), **công bố thông tin bắt buộc**, và **trung gian có danh tiếng** (ngân hàng, kiểm toán, tổ chức bảo lãnh phát hành).`,
  professional: `Chuyên gia tín dụng hiểu rằng **lãi suất cao không bù được cho chất lượng kém**; họ dựa vào thẩm định, tài sản đảm bảo và quan hệ dài hạn. Ngân hàng đầu tư biết rằng thị trường “đọc” mọi quyết định tài chính như một tín hiệu. Cơ quan quản lý thị trường vốn hiểu rằng minh bạch thông tin không chỉ để bảo vệ nhà đầu tư nhỏ — đó là **điều kiện để thị trường tồn tại**.`,
  phrases: [
    '“Thị trường đóng băng vì không ai biết ai sạch ai bẩn.” — lựa chọn bất lợi lan rộng.',
    '“Lãi suất cao chỉ hút người vay tồi.” — tăng giá tín dụng làm chất lượng danh mục xấu đi.',
    '“Phát hành cổ phiếu lúc này là tín hiệu ban lãnh đạo nghĩ giá đang đắt.” — đọc tín hiệu từ quyết định phát hành.'
  ],
  implications: `- **Thanh khoản thị trường** có thể biến mất đột ngột ([[liquidity-risk]]).
- **[[credit-spread|Chênh lệch tín dụng]]** nới rộng vượt rủi ro vỡ nợ thực, vì có thêm phần bù bất định thông tin.
- **Chi phí vốn** của doanh nghiệp kém minh bạch cao hơn.
- **Tín dụng bị hạn chế** đối với doanh nghiệp nhỏ thiếu hồ sơ ([[money-creation]]).`,
  corporate: `Một doanh nghiệp vừa có dự án tốt nhưng ít lịch sử tín dụng. Để vượt qua lựa chọn bất lợi, chủ doanh nghiệp đưa tài sản cá nhân làm thế chấp, cung cấp báo cáo tài chính kiểm toán và chấp nhận điều khoản ràng buộc chặt — những **tín hiệu tốn kém** mà doanh nghiệp xấu khó bắt chước.`,
  vietnam: `Thị trường trái phiếu doanh nghiệp năm 2022 là minh họa rõ nét: sau khi các vụ việc tại Tân Hoàng Minh (4/2022) và Vạn Thịnh Phát (10/2022) bị phanh phui, nhà đầu tư cá nhân không phân biệt được trái phiếu của doanh nghiệp lành mạnh và doanh nghiệp có vấn đề — họ đồng loạt đòi bán lại trước hạn, còn phát hành mới gần như tê liệt trong nhiều tháng. Doanh nghiệp tốt cũng chịu chung số phận. Các biện pháp sau đó — yêu cầu chặt hơn về nhà đầu tư chuyên nghiệp, xếp hạng tín nhiệm với một số đợt phát hành, hệ thống giao dịch trái phiếu riêng lẻ tập trung — về bản chất là giảm bất cân xứng thông tin (xem [[case-vn-bond-2022]]).`,
  global: `Năm 2007–2008, thị trường chứng khoán hóa nợ thế chấp ở Mỹ đóng băng không chỉ vì tổn thất thực tế mà vì không ai biết tổn thất nằm ở đâu trong các cấu trúc phức tạp (CDO). Ngân hàng ngừng cho nhau vay vì sợ đối tác đang giấu lỗ — chênh lệch giữa lãi suất liên ngân hàng và lợi suất tín phiếu Kho bạc (TED spread) tăng vọt. Đợt kiểm tra sức chịu đựng công khai năm 2009 của Mỹ (SCAP) được đánh giá là đã giúp khôi phục niềm tin, vì nó cho thị trường thông tin đáng tin để phân biệt.`,
  distinctions: `- **Lựa chọn bất lợi** (thông tin ẩn, trước hợp đồng) vs **[[moral-hazard|rủi ro đạo đức]]** (hành động ẩn, sau hợp đồng).
- **Phát tín hiệu** (bên có thông tin chủ động chứng minh) vs **sàng lọc** (bên thiếu thông tin thiết kế cơ chế để lộ thông tin).
- **Thông tin bất cân xứng** là gốc chung của cả hai vấn đề.`,
  critical: `Không phải thị trường nào có thông tin bất cân xứng cũng sụp đổ: danh tiếng, bảo hành, trung gian và quy định giúp duy trì giao dịch. Ngược lại, quá nhiều yêu cầu công bố thông tin có thể làm tăng chi phí tuân thủ, đẩy doanh nghiệp nhỏ khỏi thị trường. Điểm tinh tế khác: xếp hạng tín nhiệm — công cụ giảm bất cân xứng — tự nó có thể có xung đột lợi ích khi tổ chức xếp hạng được bên phát hành trả phí.`,
  questions: [
    { q: 'Vì sao khi một vài doanh nghiệp bất động sản vỡ nợ trái phiếu, cả doanh nghiệp lành mạnh cũng không phát hành được? Đề xuất ba biện pháp phá vỡ tình trạng này.', a: `Nhà đầu tư không phân biệt được tốt/xấu nên đòi lợi suất bù cho rủi ro trung bình hoặc rút hẳn; doanh nghiệp tốt thấy chi phí quá cao nên không phát hành — chỉ còn doanh nghiệp cần tiền gấp, càng củng cố nghi ngờ. Biện pháp: (1) xếp hạng tín nhiệm độc lập và công bố thông tin chuẩn hóa; (2) tài sản đảm bảo minh bạch, bảo lãnh của ngân hàng hoặc tổ chức bảo lãnh tín dụng; (3) thẩm định hoặc kiểm tra sức chịu đựng công khai bởi bên thứ ba uy tín; (4) cơ chế xử lý vỡ nợ rõ ràng để thị trường định giá được tổn thất.` }
  ],
  sources: ['Akerlof, G. (1970) — The Market for “Lemons”: Quality Uncertainty and the Market Mechanism. Quarterly Journal of Economics', 'Stiglitz, J. & Weiss, A. (1981) — Credit Rationing in Markets with Imperfect Information. American Economic Review', 'Myers, S. & Majluf, N. (1984) — Corporate Financing and Investment Decisions When Firms Have Information That Investors Do Not Have. Journal of Financial Economics', 'Nghị định 65/2022/NĐ-CP về chào bán, giao dịch trái phiếu doanh nghiệp riêng lẻ']
}
]);
