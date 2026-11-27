/* LĨNH VỰC C — TÀI CHÍNH DOANH NGHIỆP & KINH DOANH */
Atlas.add('concepts', [
{
  id: 'working-capital', en: 'Working Capital', vi: 'Vốn lưu động', domain: 'C', cat: 5, level: 1,
  cfa: ['I-FSA', 'I-CI'], prereq: [],
  summary: 'Vốn lưu động là lượng tiền bị “giam” trong vận hành hằng ngày: hàng tồn kho và khoản phải thu, trừ đi phần nhà cung cấp tài trợ. Doanh nghiệp có lãi vẫn có thể chết vì thiếu vốn lưu động.',
  definition: `**Vốn lưu động ròng** (Net Working Capital) = Tài sản ngắn hạn − Nợ ngắn hạn. Trong phân tích chuyên nghiệp, người ta thường dùng **vốn lưu động hoạt động** (Operating Working Capital) = Phải thu + Tồn kho − Phải trả người bán, loại trừ tiền mặt và nợ vay ngắn hạn, vì đây là phần vốn gắn trực tiếp với vận hành kinh doanh.`,
  intuition: `Một quán cà phê mua 50 triệu đồng hạt cà phê, sữa, đường (tồn kho) trước khi bán được ly nào. Nếu quán bán cho một công ty ký hợp đồng trả sau 30 ngày (phải thu), tiền còn về chậm hơn nữa. Nếu nhà cung cấp cho quán nợ 15 ngày (phải trả), một phần gánh nặng được san sẻ. Lượng tiền quán phải tự ứng ra để lấp khoảng trống này chính là vốn lưu động. Quán càng đông khách, khoảng trống càng lớn — **tăng trưởng “ăn” tiền mặt**. *(Ví dụ giả định)*`,
  mechanism: `Vốn lưu động sinh ra từ **độ lệch thời gian** giữa lúc chi tiền (mua hàng, trả lương) và lúc thu tiền (khách hàng thanh toán).

- Khi doanh thu tăng, phải thu và tồn kho thường tăng theo tỷ lệ → doanh nghiệp cần thêm vốn dù lợi nhuận tăng.
- Phần tăng thêm của vốn lưu động hoạt động bị trừ khỏi [[free-cash-flow|dòng tiền tự do]]: ΔNWC dương nghĩa là tiền bị giữ lại trong bảng cân đối.
- Nguồn tài trợ vốn lưu động thường là vay ngắn hạn ngân hàng, nên chính sách tín dụng tác động trực tiếp đến khả năng vận hành của doanh nghiệp.
- **Quyền lực đàm phán** quyết định cấu trúc: doanh nghiệp mạnh ép nhà cung cấp chờ lâu và thu tiền khách nhanh, khiến vốn lưu động có thể âm — tức là đối tác đang tài trợ cho tăng trưởng của họ.`,
  professional: `Giám đốc tài chính (CFO) nhìn vốn lưu động như **một khoản đầu tư có chi phí cơ hội**: mỗi đồng nằm trong tồn kho là một đồng không trả nợ, không chia cổ tức. Chuyên viên tín dụng ngân hàng xem cấu trúc vốn lưu động để định cỡ hạn mức cho vay ngắn hạn và phát hiện dấu hiệu “đói vốn”. Nhà đầu tư so sánh tốc độ tăng phải thu với tốc độ tăng doanh thu để phát hiện doanh thu “trên giấy”.`,
  phrases: [
    '“Tăng trưởng này đang đốt vốn lưu động.” — doanh thu tăng nhưng tiền mặt giảm vì phải thu, tồn kho phình to.',
    '“Họ được nhà cung cấp tài trợ.” — vốn lưu động âm nhờ kéo dài kỳ trả nợ người bán.',
    '“Giải phóng vốn lưu động (release working capital).” — rút ngắn kỳ thu tiền, giảm tồn kho để tạo tiền mặt mà không cần vay.'
  ],
  implications: `- **Thanh khoản:** vốn lưu động phình to làm cạn tiền mặt, tăng nhu cầu vay ngắn hạn.
- **Lợi nhuận:** lãi vay tài trợ vốn lưu động bào mòn biên lợi nhuận, nhất là khi lãi suất tăng.
- **Định giá:** ΔNWC trực tiếp làm giảm dòng tiền tự do, nên hai công ty có cùng lợi nhuận có thể có giá trị rất khác nhau.
- **Rủi ro:** tồn kho lớn trong ngành có giá biến động (thép, bất động sản) chứa rủi ro giảm giá hàng tồn kho.`,
  corporate: `Khi thẩm định hạn mức tín dụng ngắn hạn cho một nhà phân phối, ngân hàng tính **nhu cầu vốn lưu động** = Tồn kho + Phải thu − Phải trả (dự kiến), rồi trừ phần vốn tự có tham gia. Nếu nhu cầu này tăng nhanh hơn doanh thu, đó là cờ đỏ: hàng tồn kho có thể khó bán hoặc khách hàng đang trả chậm.`,
  vietnam: `Với doanh nghiệp bất động sản Việt Nam, “hàng tồn kho” là quỹ đất và dự án dở dang — có thể chiếm phần lớn tổng tài sản. Khi thị trường đóng băng năm 2022–2023, tồn kho không chuyển thành tiền trong khi nợ trái phiếu đến hạn: cú sốc vốn lưu động biến thành khủng hoảng thanh khoản (xem [[case-vn-bond-2022]]). Ngược lại, các chuỗi bán lẻ lớn thường có kỳ trả nhà cung cấp dài, giúp vốn lưu động hoạt động thấp hoặc âm.`,
  global: `Dell những năm 1990–2000 nổi tiếng với mô hình **sản xuất theo đơn đặt hàng**: khách trả tiền trước khi máy được lắp ráp, còn nhà cung cấp linh kiện được trả sau — vốn lưu động âm tài trợ cho tăng trưởng. Apple sau này đẩy mô hình đến mức chu kỳ tiền mặt âm (xem [[case-apple]]).`,
  distinctions: `- **Vốn lưu động ≠ tiền mặt:** tiền mặt là một phần tài sản ngắn hạn; vốn lưu động hoạt động cố ý loại trừ tiền mặt và nợ vay.
- **Vốn lưu động âm** không tự động là xấu: ở siêu thị hay sàn thương mại điện tử, đó là dấu hiệu quyền lực thị trường; ở doanh nghiệp yếu, đó có thể là dấu hiệu đang chậm trả nhà cung cấp.
- Xem [[cash-conversion-cycle]] để đo vốn lưu động theo **thời gian** thay vì theo **số tiền**; xem [[liquidity-risk]] cho khái niệm tương ứng ở ngân hàng.`,
  critical: `Tối ưu vốn lưu động quá mức có thể gây hại: ép nhà cung cấp làm yếu chuỗi cung ứng, cắt tồn kho khiến đứt hàng khi có cú sốc (như giai đoạn 2020–2021). Một số công ty dùng **tài trợ chuỗi cung ứng** (supply chain finance, reverse factoring) để kéo dài kỳ trả mà không ghi nhận là nợ vay — vụ Greensill Capital sụp đổ (3/2021) cho thấy rủi ro của việc “ngụy trang” nợ vay dưới dạng khoản phải trả.`,
  questions: [
    { q: 'Doanh thu một công ty tăng 30% nhưng dòng tiền hoạt động giảm. Hãy nêu ít nhất ba giả thuyết liên quan đến vốn lưu động và cách kiểm chứng từng giả thuyết trên báo cáo tài chính.', a: `(1) **Phải thu tăng nhanh hơn doanh thu** — kiểm tra số ngày phải thu (DSO), thuyết minh tuổi nợ, dự phòng phải thu khó đòi. (2) **Tồn kho tích tụ** — kiểm tra số ngày tồn kho, cơ cấu thành phẩm/nguyên vật liệu, dự phòng giảm giá. (3) **Nhà cung cấp rút ngắn kỳ thanh toán** (có thể do doanh nghiệp mất uy tín tín dụng) — kiểm tra số ngày phải trả. Cũng phải loại trừ yếu tố mùa vụ bằng cách so sánh cùng kỳ. Kết luận của chuyên gia: tăng trưởng chỉ tạo giá trị khi tiền thật quay về.` },
    { q: 'Vì sao một siêu thị có thể vận hành với vốn lưu động âm, còn một nhà thầu xây dựng thì gần như không thể?', a: `Siêu thị thu tiền mặt ngay, hàng quay nhanh và có quyền đàm phán kỳ trả nhà cung cấp dài. Nhà thầu phải ứng vốn thi công, nghiệm thu và quyết toán chậm, chủ đầu tư giữ tiền bảo hành, tồn kho là công trình dở dang. Bản chất: **vị thế trong chuỗi giá trị và đặc điểm ngành quyết định ai tài trợ cho ai**.` }
  ],
  sources: ['CFA Institute — Corporate Issuers: Working Capital & Liquidity (CFA Program Curriculum Level I)', 'Koller, Goedhart & Wessels — Valuation: Measuring and Managing the Value of Companies (McKinsey & Company)', 'UK House of Commons Treasury Committee — Lessons from Greensill Capital (2021)']
},
{
  id: 'cash-conversion-cycle', en: 'Cash Conversion Cycle (CCC)', vi: 'Chu kỳ chuyển đổi tiền mặt', short: 'Chu kỳ tiền mặt (CCC)', domain: 'C', cat: 5, level: 2,
  cfa: ['I-FSA', 'I-CI'], prereq: ['working-capital'],
  summary: 'Số ngày một đồng tiền bị “kẹt” trong vận hành: từ lúc trả tiền cho nhà cung cấp đến lúc thu được tiền từ khách hàng. CCC càng ngắn, tăng trưởng càng ít cần vốn.',
  definition: `= CCC = DIO + DSO − DPO
**DIO** (Days Inventory Outstanding — số ngày tồn kho) = Tồn kho bình quân / Giá vốn hàng bán × 365. **DSO** (Days Sales Outstanding — số ngày phải thu) = Phải thu bình quân / Doanh thu × 365. **DPO** (Days Payables Outstanding — số ngày phải trả) = Phải trả người bán bình quân / Giá vốn hàng bán × 365.`,
  intuition: `Một tiệm bánh mì mua bột trả tiền ngay, làm và bán hết trong một ngày, khách trả tiền mặt: CCC khoảng 1 ngày. Một xưởng đồ gỗ xuất khẩu mua gỗ, sấy 60 ngày, sản xuất 30 ngày, chờ tàu và chứng từ, khách nước ngoài trả sau 45 ngày, trong khi nhà cung cấp gỗ chỉ cho nợ 15 ngày: CCC khoảng 120 ngày. Với cùng doanh thu, xưởng gỗ cần lượng vốn lớn gấp nhiều lần để vận hành. *(Ví dụ giả định)*`,
  mechanism: `CCC chuyển [[working-capital|vốn lưu động]] từ con số tuyệt đối sang **thước đo thời gian**, cho phép so sánh giữa các kỳ và giữa các công ty khác quy mô.

- **DIO** phản ánh hiệu quả sản xuất, quản trị tồn kho và bản chất sản phẩm (hàng tươi sống quay nhanh, bất động sản quay rất chậm).
- **DSO** phản ánh quyền lực với khách hàng và chất lượng tín dụng thương mại mà doanh nghiệp cấp ra.
- **DPO** phản ánh quyền lực với nhà cung cấp — đôi khi là dấu hiệu doanh nghiệp đang trì hoãn thanh toán vì thiếu tiền.

Nhu cầu vốn lưu động xấp xỉ = doanh thu (hoặc giá vốn) bình quân mỗi ngày × số ngày tương ứng. Vì vậy, khi doanh thu tăng gấp đôi với CCC không đổi, lượng vốn bị giam cũng tăng gấp đôi.`,
  professional: `Nhà phân tích không nhìn CCC tại một thời điểm mà nhìn **xu hướng** và **so với đối thủ cùng ngành**. CCC kéo dài đột ngột là một trong những tín hiệu sớm nhất của rắc rối: hàng khó bán, khách hàng gặp khó khăn, hoặc doanh thu được “đẩy” bằng chính sách bán chịu. Chuyên viên tín dụng dùng CCC để định cỡ hạn mức vay ngắn hạn; giám đốc tài chính đặt mục tiêu rút ngắn CCC như một nguồn tạo tiền mặt nội sinh.`,
  phrases: [
    '“DSO đang trôi lên.” — khách hàng trả tiền chậm hơn; cần kiểm tra chất lượng doanh thu.',
    '“Họ chạy CCC âm.” — thu tiền khách trước khi phải trả nhà cung cấp; tăng trưởng tự tài trợ.',
    '“Kéo dãn DPO để làm đẹp dòng tiền cuối quý.” — cải thiện tạm thời, không phải cải thiện bền vững.'
  ],
  implications: `- Rút ngắn CCC **giải phóng tiền mặt một lần** và giảm nhu cầu vay → giảm chi phí lãi.
- CCC dài làm doanh nghiệp nhạy cảm với thắt chặt tín dụng: khi ngân hàng siết hạn mức, họ phải bán hàng giảm giá hoặc cắt sản xuất.
- CCC âm tạo ra một dạng **“tiền thả nổi” (float)** — nguồn vốn không lãi, giống cách công ty bảo hiểm dùng phí thu trước (xem [[case-berkshire]]).`,
  corporate: `Khi thẩm định một nhà phân phối hàng tiêu dùng, ngân hàng thấy DSO tăng từ 35 lên 60 ngày trong khi doanh thu tăng 25%. Phân tích sâu cho thấy doanh nghiệp nới thời hạn trả chậm cho đại lý để đạt chỉ tiêu doanh số. Doanh thu tăng nhưng chất lượng giảm, và nhu cầu vay tăng nhanh hơn khả năng tạo tiền. *(Ví dụ giả định)*`,
  vietnam: `Ở Việt Nam, bán lẻ hiện đại và một số doanh nghiệp hàng tiêu dùng lớn có lợi thế đàm phán với nhà cung cấp, giúp CCC ngắn. Ngược lại, doanh nghiệp xây dựng thường có CCC rất dài vì ứng vốn thi công, nghiệm thu và quyết toán chậm, đặc biệt với công trình đầu tư công — khi giải ngân đầu tư công chậm, cả chuỗi nhà thầu phụ và nhà cung cấp vật liệu bị kéo dài CCC theo. Với doanh nghiệp bất động sản, DIO được tính bằng **năm**, vì quỹ đất và dự án dở dang là hàng tồn kho.`,
  global: `Apple duy trì CCC âm trong nhiều năm: tồn kho quay rất nhanh, khách trả ngay qua kênh bán lẻ và nhà mạng, trong khi kỳ trả nhà cung cấp dài (xem [[case-apple]]). Amazon cũng nổi tiếng với CCC âm ở mảng bán lẻ, dùng tiền của nhà cung cấp để tài trợ tăng trưởng. Ở chiều ngược lại, các hãng chế tạo máy bay có tồn kho sản phẩm dở dang khổng lồ — khi giao hàng bị đình trệ, vốn lưu động phình to và đốt tiền mặt nhanh.`,
  distinctions: `- **CCC ≠ vòng quay tổng tài sản:** CCC chỉ đo phần vốn lưu động hoạt động, không tính tài sản cố định.
- **DPO cao** có hai cách đọc: quyền lực đàm phán (tốt) hoặc khó khăn thanh khoản (xấu). Phải kiểm tra thêm số dư nợ quá hạn và quan hệ với nhà cung cấp.
- DIO và DPO tính theo **giá vốn**, DSO theo **doanh thu**; trộn lẫn mẫu số là lỗi phổ biến.`,
  critical: `CCC bị bóp méo bởi tính mùa vụ (tồn kho cao trước Tết), thời điểm chốt sổ, và các kỹ thuật như bán khoản phải thu (factoring) hay tài trợ chuỗi cung ứng. Một CCC “đẹp” có thể đến từ việc chuyển gánh nặng tài chính sang nhà cung cấp nhỏ — điều có thể làm yếu chuỗi cung ứng về dài hạn. Hãy đọc thuyết minh để biết CCC được cải thiện bằng **hiệu quả thật** hay bằng **kỹ thuật tài chính**.`,
  questions: [
    { q: 'Hai công ty bán lẻ có cùng biên lợi nhuận ròng 3%. Công ty X có CCC −20 ngày, công ty Y có CCC +40 ngày. Nếu cả hai tăng trưởng doanh thu 30%/năm, nhu cầu vay của mỗi công ty thay đổi thế nào, và điều đó ảnh hưởng ra sao đến định giá?', a: `X tăng trưởng càng nhanh càng “thu” thêm tiền từ nhà cung cấp (vốn lưu động âm phình to) → tự tài trợ, có thể không cần vay. Y phải tài trợ thêm vốn lưu động tương ứng 40 ngày doanh thu tăng thêm → cần vay hoặc phát hành cổ phiếu, chịu chi phí lãi và rủi ro thanh khoản. Dù lợi nhuận kế toán giống nhau, **FCF của X cao hơn → giá trị cao hơn, rủi ro thấp hơn**. Chất lượng tăng trưởng phụ thuộc cấu trúc vốn lưu động.` }
  ],
  sources: ['CFA Institute — Financial Statement Analysis: Financial Analysis Techniques (CFA Program Curriculum Level I)', 'Koller, Goedhart & Wessels — Valuation (McKinsey & Company)', 'Apple Inc. — Báo cáo thường niên (Form 10-K)']
},
{
  id: 'free-cash-flow', en: 'Free Cash Flow (FCF)', vi: 'Dòng tiền tự do', domain: 'C', cat: 5, level: 1,
  cfa: ['I-FSA', 'I-EQ', 'II-EQ'], prereq: ['working-capital'],
  summary: 'Lượng tiền doanh nghiệp tạo ra sau khi đã chi đủ để duy trì và phát triển hoạt động — phần có thể trả nợ, chia cổ tức hoặc tái đầu tư mà không làm yếu doanh nghiệp. Giá trị doanh nghiệp, về bản chất, là giá trị hiện tại của FCF tương lai.',
  definition: `= FCFF = EBIT × (1 − thuế suất) + Khấu hao − Chi đầu tư (Capex) − ΔVốn lưu động
**FCFF** (Free Cash Flow to the Firm) là dòng tiền dành cho mọi nhà cung cấp vốn (chủ nợ và cổ đông). **FCFE** (Free Cash Flow to Equity) = FCFF − Lãi vay × (1 − thuế suất) + Vay ròng mới, là phần dành riêng cho cổ đông. Cách tính gần đúng phổ biến: FCF = Dòng tiền từ hoạt động kinh doanh − Capex.`,
  intuition: `Một gia đình có thu nhập 30 triệu đồng/tháng. Sau tiền ăn ở, đi lại (chi phí hoạt động) và tiền sửa xe, thay máy giặt để mọi thứ vẫn chạy (đầu tư duy trì), họ còn 6 triệu. Sáu triệu đó mới là tiền “tự do” để tiết kiệm, trả nợ trước hạn hay đầu tư. Một gia đình “thu nhập cao” nhưng phải liên tục chi tiêu để duy trì nếp sống có thể có dòng tiền tự do bằng không. *(Ví dụ giả định)*`,
  mechanism: `FCF đi từ lợi nhuận kế toán về **tiền thật** qua ba điều chỉnh:

1. **Cộng lại chi phí không bằng tiền** như khấu hao — là chi phí kế toán nhưng không phải chi tiền trong kỳ.
2. **Trừ phần đầu tư vào vốn lưu động** — tiền bị giam thêm trong phải thu và tồn kho (xem [[working-capital]]).
3. **Trừ chi đầu tư tài sản dài hạn (Capex)** — tiền thật đã chi cho nhà máy, thiết bị, phần mềm.

Phân biệt quan trọng: **Capex duy trì** (giữ năng lực hiện tại) và **Capex tăng trưởng** (mở rộng). FCF thấp vì Capex tăng trưởng lớn có thể là tín hiệu tốt nếu dự án có [[roic]] cao hơn [[wacc]]; FCF thấp vì Capex duy trì lớn là dấu hiệu mô hình kinh doanh “ngốn vốn”.`,
  professional: `Nhà đầu tư chuyên nghiệp tin dòng tiền hơn lợi nhuận vì lợi nhuận phụ thuộc nhiều lựa chọn kế toán, còn tiền khó làm giả hơn. Chuyên viên tín dụng nhìn FCF để đánh giá khả năng trả nợ **từ hoạt động** thay vì từ vay đảo nợ. Quỹ đầu tư tư nhân (PE) định giá thương vụ dựa trên FCF có thể dùng để trả khoản vay mua lại. Câu hỏi then chốt luôn là: **FCF này có bền vững và lặp lại được không?**`,
  phrases: [
    '“FCF yield 7% là rẻ nếu dòng tiền bền.” — tỷ suất FCF trên vốn hóa cao gợi ý định giá hấp dẫn, với điều kiện dòng tiền không phải nhất thời.',
    '“Lợi nhuận không chuyển hóa thành tiền (poor cash conversion).” — FCF thấp hơn nhiều so với lợi nhuận ròng qua nhiều năm.',
    '“Capex duy trì đang bị giấu trong Capex tăng trưởng.” — ban lãnh đạo gọi mọi khoản đầu tư là “tăng trưởng” để làm đẹp câu chuyện.'
  ],
  implications: `- **Định giá:** FCF là đầu vào trực tiếp của mô hình chiết khấu dòng tiền ([[equity-valuation]]).
- **Khả năng trả nợ:** nợ vay được trả bằng tiền, không bằng lợi nhuận kế toán.
- **Linh hoạt chiến lược:** doanh nghiệp có FCF dương ổn định có thể đầu tư ngược chu kỳ khi đối thủ thiếu vốn.
- **Phân bổ vốn:** FCF là nguyên liệu của mọi quyết định [[capital-allocation|phân bổ vốn]]: tái đầu tư, M&A, cổ tức, mua lại cổ phiếu, trả nợ.`,
  corporate: `Một chuỗi bán lẻ báo lãi ròng tăng 20% nhưng FCF âm ba năm liền vì mở cửa hàng mới ồ ạt và tồn kho tăng. Câu hỏi của nhà phân tích: cửa hàng mới có đạt doanh thu trên mỗi mét vuông như cửa hàng cũ không? Nếu không, tăng trưởng đang phá hủy giá trị dù lợi nhuận kế toán vẫn đẹp. *(Ví dụ giả định)*`,
  vietnam: `Nhiều doanh nghiệp bất động sản niêm yết giai đoạn 2020–2022 báo lãi nhưng dòng tiền kinh doanh âm kéo dài, vì tiền dùng để mua quỹ đất và triển khai dự án, còn doanh thu chỉ ghi nhận khi bàn giao. Khi kênh trái phiếu doanh nghiệp đóng băng năm 2022 (xem [[case-vn-bond-2022]]), những doanh nghiệp sống nhờ vay mới để bù FCF âm rơi vào khủng hoảng thanh khoản. Ngược lại, các doanh nghiệp có FCF dương ổn định duy trì được cổ tức tiền mặt qua các chu kỳ.`,
  global: `Amazon nhiều năm báo lợi nhuận kế toán rất thấp, nhưng trong thư gửi cổ đông năm 2004, Jeff Bezos viết rằng thước đo tài chính tối thượng của công ty là **dòng tiền tự do trên mỗi cổ phiếu** về dài hạn. Nhà đầu tư chấp nhận lợi nhuận thấp vì dòng tiền và cơ hội tái đầu tư hiệu quả cao. Ngược lại, General Electric trước 2018 có lợi nhuận báo cáo đẹp nhưng chất lượng chuyển hóa thành tiền của mảng công nghiệp kém — một phần nguyên nhân dẫn đến cú sụt giảm sâu của cổ phiếu.`,
  distinctions: `- **FCF ≠ dòng tiền từ hoạt động kinh doanh (CFO):** CFO chưa trừ Capex.
- **FCF ≠ EBITDA:** EBITDA bỏ qua thuế, vốn lưu động và Capex — ba thứ đều cần tiền thật. Xem [[earnings-quality]].
- **FCFF vs FCFE:** chiết khấu FCFF bằng [[wacc]] để ra giá trị doanh nghiệp; chiết khấu FCFE bằng chi phí vốn chủ để ra giá trị vốn chủ. Trộn lẫn là lỗi định giá kinh điển.`,
  critical: `FCF của một năm có thể rất sai lệch: cắt Capex hay ép nhà cung cấp làm FCF tăng vọt ngắn hạn nhưng gây hại dài hạn; ngược lại, công ty đang đầu tư vào dự án tốt có FCF âm. Vì vậy chuyên gia nhìn **FCF bình thường hóa** qua chu kỳ và tách Capex duy trì/tăng trưởng. Chuẩn mực kế toán cũng tác động: theo IFRS 16 (thuê tài sản), phần gốc tiền thuê chuyển sang dòng tiền tài chính, làm dòng tiền hoạt động trông cao hơn mà kinh tế không thay đổi.`,
  questions: [
    { q: 'Một công ty có lợi nhuận ròng ổn định 500 tỷ đồng/năm nhưng FCF dao động từ −300 đến +900 tỷ. Bạn sẽ phân tích theo trình tự nào để xác định “FCF bình thường hóa” (normalized FCF)?', a: `(1) Tách Capex duy trì và tăng trưởng (dựa trên khấu hao, thuyết minh dự án, so sánh ngành). (2) Phân tích biến động vốn lưu động: mùa vụ, thay đổi chính sách bán chịu, tồn kho. (3) Loại bỏ các khoản bất thường (bán tài sản, khoản ứng trước lớn của khách hàng). (4) Tính trung bình qua một chu kỳ kinh doanh. (5) Đối chiếu tỷ lệ FCF/lợi nhuận với đối thủ. **FCF bình thường hóa** mới là con số dùng cho định giá, không phải FCF của năm gần nhất.` }
  ],
  sources: ['CFA Institute — Equity Valuation: Free Cash Flow Valuation (CFA Program Curriculum Level II)', 'Damodaran, A. — Investment Valuation (Wiley)', 'Amazon.com — Thư gửi cổ đông năm 2004']
},
{
  id: 'earnings-quality', en: 'Earnings vs Cash Flow (Earnings Quality)', vi: 'Lợi nhuận và dòng tiền — chất lượng lợi nhuận', short: 'Lợi nhuận vs Dòng tiền', domain: 'C', cat: 5, level: 2,
  cfa: ['I-FSA', 'II-FSA'], prereq: ['free-cash-flow'],
  summary: 'Lợi nhuận kế toán là một ý kiến được tính theo nguyên tắc dồn tích; dòng tiền là một sự kiện. Lợi nhuận “chất lượng cao” là lợi nhuận bền vững và chuyển hóa được thành tiền.',
  definition: `Kế toán **dồn tích** (accrual accounting) ghi nhận doanh thu khi đã chuyển giao hàng hóa/dịch vụ và chi phí khi phát sinh, **không phụ thuộc thời điểm thu chi tiền**. Chênh lệch giữa lợi nhuận và dòng tiền hoạt động chính là **các khoản dồn tích** (accruals). **Chất lượng lợi nhuận** (earnings quality) đo mức độ lợi nhuận phản ánh đúng hiệu quả kinh tế, có tính bền vững và được dòng tiền hỗ trợ.`,
  intuition: `Bạn làm tư vấn tự do, xuất hóa đơn 100 triệu đồng tháng này cho một khách hàng hẹn trả sau 6 tháng. Sổ sách ghi doanh thu 100 triệu — bạn “có lãi”. Nhưng tài khoản ngân hàng không tăng đồng nào, và nếu khách hàng phá sản, khoản lãi đó biến mất. Kế toán đúng quy định, nhưng **lợi nhuận chưa thành tiền**. *(Ví dụ giả định)*`,
  mechanism: `Lợi nhuận và dòng tiền tách nhau vì ba nhóm lý do:

1. **Thời điểm:** bán chịu, chi phí trả trước, hàng tồn kho — chênh lệch sẽ tự triệt tiêu theo thời gian nếu doanh nghiệp lành mạnh.
2. **Ước tính của ban lãnh đạo:** thời gian khấu hao, dự phòng nợ khó đòi, dự phòng giảm giá tồn kho, ghi nhận doanh thu theo tiến độ, đánh giá lại tài sản theo giá trị hợp lý — mỗi ước tính có thể làm lợi nhuận đẹp hơn mà không thêm đồng tiền nào.
3. **Phân loại:** khoản thu bất thường (bán công ty con, đánh giá lại khoản đầu tư) bị trình bày lẫn vào lợi nhuận hoạt động.

Nghiên cứu kinh điển của Sloan (1996) cho thấy các công ty có tỷ trọng dồn tích cao thường có lợi nhuận tương lai kém bền vững hơn, và thị trường có xu hướng định giá quá cao phần lợi nhuận dồn tích.`,
  professional: `Nhà phân tích dày dạn đọc **báo cáo lưu chuyển tiền tệ trước** báo cáo kết quả kinh doanh. Họ so sánh dòng tiền hoạt động với lợi nhuận ròng qua nhiều năm, theo dõi phải thu và tồn kho tăng nhanh hơn doanh thu, đọc kỹ thuyết minh về thay đổi chính sách kế toán, giao dịch với bên liên quan và các khoản “phải thu khác”. Kiểm toán viên, chuyên viên tín dụng và quỹ bán khống đều săn cùng một tín hiệu: **khoảng cách dai dẳng giữa lợi nhuận và tiền**.`,
  phrases: [
    '“Đây là lợi nhuận giấy (paper profit).” — có trên sổ sách nhưng chưa thành tiền, có thể không bao giờ thành tiền.',
    '“Chất lượng lợi nhuận thấp, nhiều khoản một lần (one-off).” — lợi nhuận được đẩy lên bởi các khoản không lặp lại.',
    '“Tỷ lệ chuyển đổi tiền mặt dưới 60% ba năm liền.” — cờ đỏ cần điều tra.'
  ],
  implications: `- **Định giá:** thị trường trả bội số P/E thấp hơn cho lợi nhuận kém chất lượng — khi phát hiện ra.
- **Tín dụng:** doanh nghiệp lãi nhưng âm tiền phải đảo nợ liên tục, dễ tổn thương khi tín dụng thắt chặt.
- **Rủi ro gian lận:** khoảng cách lợi nhuận – tiền kéo dài là đặc điểm chung của nhiều vụ gian lận kế toán lớn.
- **Quản trị:** thù lao ban lãnh đạo gắn với lợi nhuận kế toán tạo động cơ “quản trị lợi nhuận” (earnings management).`,
  corporate: `Một công ty xây dựng ghi nhận doanh thu theo tỷ lệ hoàn thành công trình. Bằng cách đánh giá tiến độ lạc quan hơn, công ty ghi nhận lợi nhuận sớm hơn, trong khi khoản “phải thu theo tiến độ hợp đồng” phình to. Khi chủ đầu tư không chấp nhận khối lượng, công ty phải đảo ngược lợi nhuận đã ghi nhận — cú sốc xuất hiện cùng lúc với thiếu hụt tiền mặt. *(Ví dụ giả định)*`,
  vietnam: `Nhà phân tích tại Việt Nam đặc biệt chú ý đến các khoản **phải thu khác**, **ứng trước cho bên liên quan**, **đặt cọc mua cổ phần/dự án** trên báo cáo của doanh nghiệp niêm yết — đây thường là nơi tiền đi ra khỏi doanh nghiệp mà không đi qua chi phí. Lợi nhuận sau kiểm toán chênh lệch lớn so với số tự lập, hoặc kiểm toán viên đưa ra ý kiến ngoại trừ, là những tín hiệu thị trường Việt Nam đã nhiều lần trả giá vì bỏ qua. Xem thêm [[connected-lending]].`,
  global: `Vụ Wirecard (Đức) là ví dụ cực đoan: tháng 6/2020, công ty thừa nhận khoảng 1,9 tỷ EUR tiền mặt được báo cáo nằm trên tài khoản ủy thác ở châu Á có khả năng cao là không tồn tại. Trước đó nhiều năm, báo Financial Times đã chỉ ra những bất thường giữa lợi nhuận báo cáo và thực tế dòng tiền. Ở chiều ngược lại, các doanh nghiệp bán thuê bao (subscription) thường có dòng tiền vượt lợi nhuận vì thu tiền trước.`,
  distinctions: `- **Lợi nhuận ≠ dòng tiền ≠ EBITDA.** EBITDA hay bị gọi là “đại diện cho dòng tiền” nhưng bỏ qua vốn lưu động, thuế và Capex.
- **Quản trị lợi nhuận** (lựa chọn kế toán hợp pháp nhưng thiên lệch) khác **gian lận kế toán** (vi phạm pháp luật) — nhưng ranh giới mỏng và là một phổ liên tục.
- Dòng tiền âm **không** luôn là xấu: doanh nghiệp tăng trưởng nhanh, có ROIC cao thường âm tiền vì đang đầu tư.`,
  critical: `Dòng tiền cũng có thể bị “làm đẹp”: bán khoản phải thu, trì hoãn trả nhà cung cấp cuối kỳ, phân loại chi phí vào hoạt động đầu tư. Vì vậy chuyên gia không “tôn thờ” dòng tiền mà **đối chiếu** hai thước đo: khi lợi nhuận và tiền kể hai câu chuyện khác nhau, đó là lúc phải đào sâu. Lưu ý thêm: với ngân hàng và công ty bảo hiểm, dòng tiền hoạt động gần như không có ý nghĩa phân tích — cần khung khác (xem [[bank-business-model]]).`,
  questions: [
    { q: 'Doanh thu công ty tăng 40%, lợi nhuận ròng tăng 50%, nhưng dòng tiền hoạt động âm và khoản “phải thu khác” tăng gấp ba. Hãy lập danh sách câu hỏi bạn sẽ đặt cho ban lãnh đạo, theo thứ tự ưu tiên.', a: `(1) “Phải thu khác” là gì, đối tác là ai, có phải **bên liên quan** không, thời hạn và tài sản bảo đảm? (2) Tăng trưởng doanh thu đến từ khách hàng nào, có thay đổi chính sách bán chịu hay phương pháp ghi nhận doanh thu không? (3) Tỷ lệ thu tiền sau ngày khóa sổ? (4) Có giao dịch bán tài sản/đánh giá lại tạo lợi nhuận bất thường không? (5) Ý kiến kiểm toán, có thay đổi kiểm toán viên không? Logic xuyên suốt: **tiền đã đi đâu** và **lợi nhuận có bền vững không**.` }
  ],
  sources: ['Sloan, R. (1996) — Do Stock Prices Fully Reflect Information in Accruals and Cash Flows about Future Earnings? The Accounting Review', 'CFA Institute — Financial Reporting Quality (CFA Program Curriculum Level I & II)', 'Wirecard AG — Thông cáo ngày 22/6/2020; loạt bài điều tra của Financial Times (2019–2020)']
},
{
  id: 'operating-leverage', en: 'Operating Leverage', vi: 'Đòn bẩy hoạt động', domain: 'C', cat: 4, level: 1,
  cfa: ['I-CI'], prereq: [],
  summary: 'Khi phần lớn chi phí là cố định, một thay đổi nhỏ của doanh thu tạo ra thay đổi lớn của lợi nhuận — theo cả hai chiều.',
  definition: `Đòn bẩy hoạt động phản ánh **tỷ trọng chi phí cố định trong cấu trúc chi phí**. Mức độ đòn bẩy hoạt động **DOL** (Degree of Operating Leverage) = % thay đổi lợi nhuận hoạt động (EBIT) / % thay đổi doanh thu, xấp xỉ bằng Lãi trên biến phí (contribution margin) / EBIT.`,
  intuition: `Một rạp chiếu phim phải trả tiền thuê mặt bằng, khấu hao máy chiếu và lương nhân viên dù rạp đông hay vắng. Khi lấp đầy 30% ghế, rạp lỗ; khi lấp đầy 60%, rạp lãi lớn, vì mỗi vé bán thêm gần như là lãi thuần. Ngược lại, một quầy nước mía có chi phí chủ yếu là mía và đá (biến đổi) nên lợi nhuận tăng giảm gần như tỷ lệ thuận với doanh số.`,
  mechanism: `Lợi nhuận = Doanh thu − Chi phí biến đổi − Chi phí cố định. Khi chi phí cố định lớn:

- Dưới **điểm hòa vốn**, mỗi đồng doanh thu giảm làm khoản lỗ tăng nhanh.
- Trên điểm hòa vốn, mỗi đồng doanh thu tăng chủ yếu rơi thẳng vào lợi nhuận.
- DOL **không cố định**: càng gần điểm hòa vốn, DOL càng lớn (lợi nhuận nhỏ nên phần trăm thay đổi lớn).

Lựa chọn cấu trúc chi phí là **lựa chọn chiến lược**: tự động hóa, sở hữu nhà máy, đội ngũ R&D lớn đều tăng chi phí cố định để đổi lấy chi phí biên thấp và lợi thế quy mô.`,
  professional: `Nhà phân tích cổ phiếu dùng đòn bẩy hoạt động để dự báo “lợi nhuận tăng nhanh hơn doanh thu” ở đầu chu kỳ phục hồi và “lợi nhuận sụp nhanh hơn doanh thu” khi suy thoái — lý do cổ phiếu thép, xi măng, hàng không, bán dẫn biến động mạnh theo chu kỳ. Chuyên viên tín dụng đặc biệt cẩn trọng với doanh nghiệp vừa có đòn bẩy hoạt động cao **vừa** có đòn bẩy tài chính cao: hai đòn bẩy **nhân** với nhau.`,
  phrases: [
    '“Đòn bẩy hoạt động sẽ phát huy khi công suất phục hồi.” — lợi nhuận kỳ vọng tăng mạnh hơn doanh thu.',
    '“Biên lợi nhuận gia tăng (incremental margin) rất cao.” — mỗi đồng doanh thu tăng thêm mang lại phần lợi nhuận lớn.',
    '“Chi phí của họ rất ‘dính’ (sticky costs).” — khó cắt giảm chi phí khi doanh thu giảm.'
  ],
  implications: `- **Biến động lợi nhuận cao hơn** → beta cao hơn → [[cost-of-capital|chi phí vốn chủ]] cao hơn.
- **Khả năng vay nợ thấp hơn:** doanh nghiệp đòn bẩy hoạt động cao nên giữ [[financial-leverage|đòn bẩy tài chính]] thấp.
- **Cạnh tranh giá:** ngành chi phí cố định cao dễ rơi vào chiến tranh giá khi dư công suất, vì bán dưới giá thành toàn bộ vẫn tốt hơn để máy chạy không.
- **Định giá theo chu kỳ:** dùng P/E của năm đỉnh chu kỳ để định giá cổ phiếu chu kỳ là sai lầm kinh điển.`,
  corporate: `Một hãng hàng không có chi phí cố định rất lớn (máy bay, bảo dưỡng, phi công, phí sân bay). Khi tỷ lệ lấp đầy giảm vài điểm phần trăm trong mùa thấp điểm, kết quả có thể chuyển từ lãi sang lỗ. Vì vậy các hãng dùng **định giá động** (dynamic pricing): bán rẻ những ghế cuối cùng vẫn tốt hơn bay với ghế trống.`,
  vietnam: `Hòa Phát (HPG) là ví dụ điển hình: sản xuất thép theo chuỗi khép kín, quy mô lớn, chi phí cố định và khấu hao cao. Theo báo cáo tài chính hợp nhất đã kiểm toán, doanh thu năm 2022 chỉ giảm khoảng 6% so với 2021 (khoảng 141 nghìn tỷ so với khoảng 150 nghìn tỷ đồng), trong khi lợi nhuận sau thuế giảm khoảng 75% (khoảng 8,4 nghìn tỷ so với khoảng 34,5 nghìn tỷ đồng). Ngành xi măng Việt Nam với dư thừa công suất kéo dài cũng cho thấy rõ hệ quả chiến tranh giá của chi phí cố định cao.`,
  global: `Bán dẫn và phần mềm là hai thái cực của chi phí cố định. Một nhà máy bán dẫn tốn hàng chục tỷ USD trước khi sản xuất con chip đầu tiên; khi chu kỳ nhu cầu đảo chiều, lợi nhuận các hãng chip nhớ có thể chuyển từ kỷ lục sang lỗ chỉ trong vài quý. Phần mềm cũng có chi phí cố định cao (đội kỹ sư) nhưng chi phí biên gần bằng 0 — vì vậy doanh nghiệp phần mềm đạt quy mô lớn có biên lợi nhuận rất cao.`,
  distinctions: `- **Đòn bẩy hoạt động** (từ cấu trúc chi phí) khác **[[financial-leverage|đòn bẩy tài chính]]** (từ cấu trúc nguồn vốn). Tổng đòn bẩy DTL = DOL × DFL.
- **Chi phí cố định** không phải “chi phí xấu”: đó là khoản đầu tư cho quy mô và hiệu quả. Vấn đề là rủi ro khi doanh thu không đạt kỳ vọng.`,
  critical: `Phân loại cố định/biến đổi chỉ đúng trong một khoảng sản lượng và thời gian: về dài hạn, mọi chi phí đều biến đổi. Doanh nghiệp có thể chủ động biến chi phí cố định thành biến đổi (thuê ngoài, thuê tài sản thay vì mua, lương theo sản phẩm) để giảm rủi ro — đổi lại mất lợi thế quy mô. Trong ví dụ thép, lợi nhuận giảm còn do lỗ tỷ giá và dự phòng giảm giá hàng tồn kho, không chỉ do đòn bẩy hoạt động: chuyên gia luôn **tách các tác động** trước khi kết luận.`,
  questions: [
    { q: 'Doanh thu của hai công ty cùng giảm 10% trong suy thoái. Lợi nhuận hoạt động của A giảm 12%, của B giảm 45%. Hãy giải thích bằng cấu trúc chi phí và nêu hệ quả với chiến lược tài trợ của B.', a: `A có chi phí chủ yếu biến đổi (DOL ≈ 1,2); B có chi phí cố định cao (DOL ≈ 4,5) và có thể đang gần điểm hòa vốn. B nên giữ nợ thấp, có hạn mức thanh khoản dự phòng, ưu tiên hợp đồng dài hạn hoặc chuyển một phần chi phí cố định thành biến đổi. Nếu B vay nhiều, **tổng đòn bẩy** có thể đẩy B vào kiệt quệ tài chính ngay trong một suy thoái bình thường.` }
  ],
  sources: ['CFA Institute — Corporate Issuers: Measures of Leverage (CFA Program Curriculum Level I)', 'Brealey, Myers & Allen — Principles of Corporate Finance (McGraw-Hill)', 'Công ty CP Tập đoàn Hòa Phát — Báo cáo tài chính hợp nhất đã kiểm toán năm 2021 và 2022']
},
{
  id: 'financial-leverage', en: 'Financial Leverage', vi: 'Đòn bẩy tài chính', domain: 'C', cat: 4, level: 1,
  cfa: ['I-CI', 'II-CI'], prereq: [],
  summary: 'Dùng tiền vay để khuếch đại lợi nhuận trên vốn chủ — và khuếch đại cả thua lỗ. Nợ không làm tài sản tốt lên; nó chỉ thay đổi ai được gì và ai chịu rủi ro trước.',
  definition: `Đòn bẩy tài chính là việc sử dụng nợ (hoặc nghĩa vụ chi phí cố định khác) trong cấu trúc vốn. Thước đo phổ biến: **Nợ/Vốn chủ** (D/E), **Nợ ròng/EBITDA**, **Tổng tài sản/Vốn chủ** (hệ số nhân vốn chủ — equity multiplier), **hệ số khả năng trả lãi** (EBIT/Lãi vay). Mức độ đòn bẩy tài chính DFL = % thay đổi lợi nhuận trên mỗi cổ phiếu / % thay đổi EBIT.`,
  intuition: `Bạn mua căn hộ 3 tỷ đồng với 1 tỷ tiền mình và 2 tỷ vay. Giá căn hộ tăng 10% lên 3,3 tỷ: tài sản ròng của bạn tăng từ 1 lên 1,3 tỷ — lãi 30% trên vốn. Giá giảm 10%: còn 0,7 tỷ — mất 30%. Giá giảm khoảng 34%: bạn mất trắng, trong khi vẫn nợ ngân hàng 2 tỷ cộng lãi. *(Ví dụ giả định, bỏ qua lãi vay và chi phí giao dịch)*`,
  mechanism: `Ở dạng đơn giản hóa: ROE = ROA + (ROA − chi phí nợ sau thuế) × D/E. Khi tài sản sinh lời cao hơn chi phí vay, nợ làm ROE tăng; khi thấp hơn, nợ làm ROE giảm rất nhanh.

Ba cơ chế cần nắm:

1. **Lá chắn thuế:** lãi vay được khấu trừ thuế, làm nợ rẻ hơn vốn chủ (trong giới hạn luật thuế).
2. **Chi phí kiệt quệ tài chính:** khi nợ cao, nguy cơ phá sản, mất khách hàng, mất nhân sự, bán tài sản giá rẻ tăng lên — bù trừ lợi ích thuế (lý thuyết đánh đổi — trade-off theory).
3. **Tính phi tuyến:** nợ phải trả đúng hạn bất kể kết quả kinh doanh. Đòn bẩy biến một cú sốc doanh thu **tạm thời** thành vấn đề khả năng trả nợ **vĩnh viễn**.`,
  professional: `Chuyên viên tín dụng nhìn đòn bẩy qua lăng kính **khả năng trả nợ** (Nợ ròng/EBITDA, khả năng trả lãi, lịch đáo hạn) và **điều khoản ràng buộc** (covenants). Giám đốc tài chính chọn đòn bẩy theo độ ổn định dòng tiền: điện, hạ tầng chịu được nợ cao; công nghệ, hàng chu kỳ thì không. Nhà đầu tư cổ phiếu hiểu rằng **ROE cao nhờ đòn bẩy không đáng giá bằng ROE cao nhờ hiệu quả tài sản**.`,
  phrases: [
    '“Nợ ròng/EBITDA trên 4 lần là vùng nhạy cảm với ngành này.” — ngưỡng chịu đựng khác nhau theo ngành và chu kỳ.',
    '“ROE đẹp nhưng là ROE vay mượn.” — lợi nhuận trên vốn chủ đến từ đòn bẩy, không từ hiệu quả.',
    '“Bức tường đáo hạn năm sau rất lớn.” — nhiều khoản nợ đến hạn cùng lúc, rủi ro tái cấp vốn cao.'
  ],
  implications: `- **Rủi ro vốn chủ tăng:** beta vốn chủ tăng theo đòn bẩy, kéo [[cost-of-capital|chi phí vốn chủ]] lên.
- **Phụ thuộc thị trường tín dụng:** khi [[credit-spread|chênh lệch tín dụng]] mở rộng, doanh nghiệp đòn bẩy cao bị cắt nguồn tái cấp vốn đầu tiên.
- **Động cơ lệch lạc:** khi vốn chủ còn rất mỏng, cổ đông có động cơ đánh cược bằng tiền của chủ nợ ([[moral-hazard]]).
- **Khuếch đại chu kỳ:** đòn bẩy của cả nền kinh tế khuếch đại bùng nổ và đổ vỡ ([[asset-bubble]]).`,
  corporate: `Trong một thương vụ **mua lại bằng vốn vay** (LBO), quỹ đầu tư tư nhân tài trợ phần lớn giá mua bằng nợ và dùng dòng tiền tự do của chính công ty mục tiêu để trả nợ. Nếu công ty tăng trưởng đúng kế hoạch, lợi nhuận trên vốn chủ của quỹ rất cao; nếu suy thoái đến sớm, chủ nợ có thể nắm quyền kiểm soát. Ngân hàng tài trợ LBO vì vậy đặt nhiều điều khoản ràng buộc về Nợ/EBITDA.`,
  vietnam: `Nhiều tập đoàn tư nhân Việt Nam, đặc biệt trong bất động sản, mở rộng nhanh bằng đòn bẩy nhiều tầng: vay ngân hàng, phát hành trái phiếu doanh nghiệp riêng lẻ, nhận tiền đặt cọc của người mua nhà. Năm 2022, khi kênh trái phiếu bị siết và thanh khoản bất động sản biến mất, cấu trúc này lộ điểm yếu: nợ đáo hạn nhưng tài sản không bán được. **Nghị định 08/2023/NĐ-CP** cho phép đàm phán gia hạn trái phiếu tối đa 2 năm và thanh toán bằng tài sản khác — về bản chất là mua thời gian cho những bảng cân đối đòn bẩy cao.`,
  global: `Trước khủng hoảng 2008, các ngân hàng đầu tư Mỹ hoạt động với tỷ lệ tổng tài sản/vốn chủ khoảng 30 lần (Lehman Brothers khoảng 30 lần cuối năm tài chính 2007, theo báo cáo thường niên của Lehman). Ở mức đó, giá trị tài sản chỉ cần giảm khoảng 3–4% là đủ xóa sạch vốn chủ (xem [[case-gfc-2008]]).`,
  distinctions: `- **Đòn bẩy tài chính** vs **[[operating-leverage|đòn bẩy hoạt động]]**: nguồn vốn vs cấu trúc chi phí.
- **Đòn bẩy kế toán** (trên bảng cân đối) vs **đòn bẩy kinh tế** (gồm cả thuê tài sản, bảo lãnh ngoài bảng, phái sinh, nghĩa vụ hưu trí).
- **Nợ cao ≠ luôn rủi ro cao** nếu dòng tiền ổn định và kỳ hạn nợ khớp tài sản; **nợ vừa phải** vẫn nguy hiểm nếu đáo hạn ngắn và tài sản kém thanh khoản.`,
  critical: `Định lý **Modigliani–Miller** (1958) chỉ ra rằng trong thị trường hoàn hảo (không thuế, không chi phí phá sản, thông tin đối xứng), cấu trúc vốn không ảnh hưởng đến giá trị doanh nghiệp — đòn bẩy chỉ phân phối lại rủi ro. Giá trị thực tiễn của định lý là chỉ ra **chính xác** những gì làm cấu trúc vốn quan trọng: thuế, chi phí kiệt quệ, bất cân xứng thông tin, chi phí đại diện. Lý thuyết **trật tự phân hạng** (pecking order) giải thích vì sao doanh nghiệp ưu tiên tiền nội bộ, rồi đến nợ, cuối cùng mới phát hành cổ phiếu ([[adverse-selection]]).`,
  questions: [
    { q: 'Một công ty có ROA 8%, chi phí nợ sau thuế 6%. Ban lãnh đạo đề xuất tăng D/E từ 0,5 lên 2 để “tăng ROE”. Hãy phân tích lợi ích, rủi ro và điều kiện để đề xuất này hợp lý.', a: `Theo công thức giản lược, ROE tăng từ 8% + 2% × 0,5 = 9% lên 8% + 2% × 2 = 12%. Nhưng: (1) chi phí nợ sẽ không giữ ở 6% khi đòn bẩy tăng; (2) nếu ROA rơi xuống dưới 6% trong suy thoái, ROE giảm mạnh, thậm chí âm; (3) beta vốn chủ tăng → chi phí vốn chủ tăng, nên giá trị cổ phiếu có thể **không** tăng dù ROE tăng; (4) rủi ro tái cấp vốn và vi phạm covenant. Đề xuất chỉ hợp lý nếu dòng tiền ổn định, ROA vượt chi phí nợ với biên an toàn rộng, và kỳ hạn nợ phù hợp.` }
  ],
  sources: ['Modigliani, F. & Miller, M. (1958) — The Cost of Capital, Corporation Finance and the Theory of Investment. American Economic Review', 'CFA Institute — Corporate Issuers: Capital Structure (CFA Program Curriculum Level I & II)', 'Lehman Brothers Holdings — Báo cáo thường niên (Form 10-K) năm tài chính 2007', 'Nghị định 08/2023/NĐ-CP sửa đổi, bổ sung và ngưng hiệu lực một số điều của các nghị định về chào bán, giao dịch trái phiếu doanh nghiệp']
},
{
  id: 'cost-of-capital', en: 'Cost of Capital', vi: 'Chi phí vốn', domain: 'C', cat: 4, level: 1,
  cfa: ['I-CI', 'II-EQ'], prereq: [],
  summary: 'Chi phí vốn là tỷ suất sinh lời mà nhà đầu tư đòi hỏi để chấp nhận rủi ro của một khoản đầu tư — cũng là lợi nhuận họ bỏ qua khi không đầu tư nơi khác cùng rủi ro. Đó là chi phí cơ hội, không phải con số trên hóa đơn.',
  definition: `Chi phí vốn là **tỷ suất sinh lời tối thiểu** mà một khoản đầu tư phải đạt để không phá hủy giá trị. Nó gồm **lãi suất phi rủi ro** (giá của thời gian, thường lấy theo lợi suất trái phiếu chính phủ cùng đồng tiền) và **phần bù rủi ro** (giá của rủi ro). Chi phí vốn chủ thường được ước lượng bằng mô hình CAPM: Re = Rf + β × phần bù rủi ro thị trường, cộng thêm phần bù rủi ro quốc gia với thị trường mới nổi.`,
  intuition: `Bạn có 1 tỷ đồng. Gửi tiết kiệm ở một ngân hàng lớn được một mức lãi gần như chắc chắn. Một người bạn mời góp vốn mở nhà hàng, hứa “lãi 10%/năm”. Câu hỏi không phải 10% có dương không, mà là: với rủi ro nhà hàng đóng cửa trong 2 năm (điều khá phổ biến), 10% có đủ bù đắp so với gửi tiết kiệm không? Mức lợi nhuận bạn thật sự đòi hỏi — có lẽ 20–25% — chính là **chi phí vốn của dự án nhà hàng**. *(Ví dụ giả định)*`,
  mechanism: `Chi phí vốn là nơi **lãi suất vĩ mô gặp rủi ro vi mô**:

- **Lãi suất phi rủi ro** do chính sách tiền tệ, lạm phát kỳ vọng và phần bù kỳ hạn quyết định ([[policy-rate]], [[yield-curve]]). Khi nó tăng, chi phí vốn của mọi tài sản tăng theo.
- **Phần bù rủi ro hệ thống** (beta) chỉ bù cho rủi ro không thể đa dạng hóa — rủi ro gắn với chu kỳ kinh tế. Rủi ro riêng lẻ (một nhà máy cháy) về lý thuyết không được bù vì nhà đầu tư có thể đa dạng hóa.
- **Phần bù rủi ro quốc gia** phản ánh [[sovereign-risk|rủi ro chủ quyền]], rủi ro tỷ giá, rủi ro thể chế.
- **Chi phí nợ** = lãi suất phi rủi ro + [[credit-spread|chênh lệch tín dụng]], sau khi trừ lá chắn thuế.

Điểm then chốt: chi phí vốn thuộc về **dự án**, không thuộc về **công ty**. Một tập đoàn điện lực đầu tư vào công nghệ mới phải dùng chi phí vốn của rủi ro công nghệ, không dùng chi phí vốn của mảng điện.`,
  professional: `Trong phòng đầu tư, chi phí vốn là **tỷ suất rào cản** (hurdle rate): dự án chỉ được duyệt khi lợi suất kỳ vọng vượt nó. Nhà phân tích định giá biết rằng thay đổi 1 điểm phần trăm chi phí vốn có thể làm giá trị một doanh nghiệp tăng trưởng thay đổi khoảng 15–25% (minh họa với mô hình tăng trưởng đều; mức cụ thể phụ thuộc giả định). Nhà kinh tế vĩ mô theo dõi chi phí vốn như **kênh truyền dẫn chính** của chính sách tiền tệ sang đầu tư thực.`,
  phrases: [
    '“Dự án này không vượt được hurdle rate.” — lợi suất kỳ vọng thấp hơn chi phí vốn tương ứng với rủi ro.',
    '“Phần bù rủi ro vốn chủ đang bị nén.” — nhà đầu tư chấp nhận lợi nhuận thấp cho rủi ro; định giá đắt.',
    '“Đừng dùng WACC của công ty mẹ cho dự án ở thị trường mới.” — chi phí vốn phải khớp với rủi ro dự án.'
  ],
  implications: `- **Định giá tài sản:** chi phí vốn là mẫu số của mọi phép chiết khấu dòng tiền ([[equity-valuation]]).
- **Đầu tư thực:** chi phí vốn tăng → ít dự án có NPV dương → đầu tư doanh nghiệp giảm ([[capital-allocation]]).
- **Tạo giá trị:** chỉ khi [[roic]] vượt chi phí vốn, tăng trưởng mới tạo giá trị.
- **Cạnh tranh quốc gia:** chi phí vốn cao ở thị trường mới nổi là rào cản cho đầu tư dài hạn như hạ tầng, công nghiệp.`,
  corporate: `Ngân hàng thẩm định dự án điện mặt trời. Chủ đầu tư tính IRR dự án 11% và cho rằng “hấp dẫn” vì lãi vay chỉ 9%. Nhưng chi phí vốn của dự án phải phản ánh rủi ro giá bán điện, rủi ro bị cắt giảm công suất phát lên lưới và rủi ro chính sách. Khi cộng các phần bù này, chi phí vốn chủ có thể lên 14–16%, khiến dự án **không tạo giá trị cho cổ đông** dù vẫn có thể trả được nợ. *(Ví dụ giả định)*`,
  vietnam: `Ở Việt Nam, ước lượng chi phí vốn khó hơn thị trường phát triển vì: (1) một số kỳ hạn trên đường cong lợi suất trái phiếu chính phủ có thanh khoản thấp; (2) beta tính theo VN-Index bị nhiễu do thị trường chịu chi phối của nhà đầu tư cá nhân và một số mã vốn hóa lớn; (3) nhà đầu tư nước ngoài tính bằng USD phải cộng phần bù rủi ro quốc gia và rủi ro tỷ giá. Vì vậy nhà phân tích trong nước thường đối chiếu nhiều cách: CAPM cộng phần bù quốc gia, lãi suất cho vay cộng phần bù, và lợi suất đòi hỏi ngầm định từ giá thị trường.`,
  global: `Giai đoạn lãi suất thấp kỷ lục 2010–2021 kéo chi phí vốn toàn cầu xuống, đẩy định giá doanh nghiệp tăng trưởng (công nghệ, khởi nghiệp chưa có lãi) lên cao. Khi Fed nâng biên độ lãi suất mục tiêu từ 0–0,25% (3/2022) lên 5,25–5,50% (7/2023), chi phí vốn tăng mạnh và các cổ phiếu có dòng tiền ở xa trong tương lai giảm giá sâu nhất — minh họa trực tiếp vai trò của chi phí vốn trong định giá.`,
  distinctions: `- **Chi phí vốn ≠ lãi suất vay:** lãi vay chỉ là chi phí nợ; chi phí vốn chủ cao hơn và không xuất hiện trên báo cáo kết quả kinh doanh.
- **Chi phí vốn ≠ [[wacc]]:** WACC là chi phí vốn bình quân của *công ty* theo cấu trúc vốn hiện tại; chi phí vốn của *dự án* có thể khác.
- **Lợi suất đòi hỏi** (required return) của nhà đầu tư chính là chi phí vốn của doanh nghiệp — hai mặt của một đồng xu.`,
  critical: `CAPM có nhiều hạn chế thực nghiệm: beta không ổn định, phần bù rủi ro thị trường không quan sát trực tiếp được, và các nhân tố khác (quy mô, giá trị, thanh khoản) cũng giải thích lợi nhuận. Khảo sát của Graham & Harvey (2001) cho thấy phần lớn giám đốc tài chính Mỹ vẫn dùng CAPM nhưng kèm điều chỉnh theo phán đoán. Điều quan trọng không phải chính xác đến số thập phân mà là **tính nhất quán** và nhận thức rằng **chi phí vốn là một khoảng, không phải một điểm**.`,
  questions: [
    { q: 'Lợi suất trái phiếu chính phủ tăng 2 điểm phần trăm, nhưng một doanh nghiệp lập luận rằng chi phí vốn của họ không đổi vì “chúng tôi không vay thêm”. Lập luận này sai ở đâu?', a: `Chi phí vốn là **chi phí cơ hội của nhà đầu tư**, không phụ thuộc doanh nghiệp có vay thêm hay không. Khi lãi suất phi rủi ro tăng, cổ đông đòi hỏi lợi suất cao hơn (vì có lựa chọn an toàn tốt hơn), nên chi phí vốn chủ tăng; chi phí nợ khi tái cấp vốn trong tương lai cũng tăng. Hệ quả: hurdle rate phải tăng và giá trị hiện tại của các dự án giảm.` }
  ],
  sources: ['CFA Institute — Corporate Issuers: Cost of Capital (CFA Program Curriculum Level I & II)', 'Graham, J. & Harvey, C. (2001) — The Theory and Practice of Corporate Finance: Evidence from the Field. Journal of Financial Economics', 'Damodaran, A. — Country Risk: Determinants, Measures and Implications (cập nhật hằng năm)', 'Federal Reserve — Lịch sử biên độ lãi suất mục tiêu quỹ liên bang (federalreserve.gov)']
},
{
  id: 'wacc', en: 'Weighted Average Cost of Capital (WACC)', vi: 'Chi phí vốn bình quân gia quyền', short: 'WACC', domain: 'C', cat: 4, level: 2,
  cfa: ['I-CI', 'II-EQ'], prereq: ['cost-of-capital', 'financial-leverage'],
  summary: 'WACC là chi phí bình quân của toàn bộ nguồn vốn (nợ và vốn chủ) theo tỷ trọng giá trị thị trường. Nó là tỷ lệ chiết khấu cho dòng tiền tự do của doanh nghiệp và là mốc để đo ROIC.',
  definition: `= WACC = E/V × Re + D/V × Rd × (1 − T)
E và D là giá trị thị trường của vốn chủ và nợ, V = E + D, Re là chi phí vốn chủ, Rd là chi phí nợ trước thuế, T là thuế suất biên. Tỷ trọng nên phản ánh **cấu trúc vốn mục tiêu** dài hạn chứ không chỉ cấu trúc tại một thời điểm.`,
  intuition: `Bạn mở tiệm với 600 triệu đồng tiền nhà và bạn bè góp (họ kỳ vọng lãi 20%/năm vì rủi ro) và 400 triệu vay ngân hàng lãi 10%. Lãi vay được tính vào chi phí nên giảm thuế phải nộp; với thuế suất 20%, chi phí vay thực chỉ còn 8%. Chi phí vốn bình quân = 60% × 20% + 40% × 8% = 15,2%. Tiệm phải tạo lợi nhuận trên vốn vượt 15,2% mới thật sự “có lãi” cho tất cả những người bỏ vốn. *(Ví dụ giả định)*`,
  mechanism: `WACC kết hợp hai lực ngược chiều khi tăng nợ:

1. Nợ rẻ hơn vốn chủ (chủ nợ được trả trước và có lá chắn thuế) → tăng tỷ trọng nợ kéo WACC xuống.
2. Nhưng nợ tăng làm rủi ro của cả nợ và vốn chủ tăng → Rd và Re đều tăng → đẩy WACC lên.

Kết quả thường là WACC có dạng chữ U theo đòn bẩy: có một vùng cấu trúc vốn hợp lý; vượt quá vùng đó, chi phí kiệt quệ tài chính lấn át lợi ích thuế ([[financial-leverage]]). Trong thế giới không thuế của Modigliani–Miller, WACC không đổi theo đòn bẩy — lợi ích của nợ rẻ bị triệt tiêu hoàn toàn bởi vốn chủ đắt lên.`,
  professional: `Trong định giá, WACC là tỷ lệ chiết khấu cho FCFF. Trong quản trị, WACC là mốc để đánh giá [[roic]] và [[eva]]. Nhà phân tích có kinh nghiệm luôn làm **phân tích độ nhạy** với WACC vì sai số nhỏ tạo khác biệt lớn về giá trị, nhất là ở giá trị cuối kỳ (terminal value). Trong tư vấn M&A, WACC thường bị tranh luận gay gắt — vì đó là nơi dễ “điều chỉnh” định giá nhất.`,
  phrases: [
    '“Giá trị nhạy với WACC hơn là với tăng trưởng doanh thu.” — cần đặc biệt thận trọng với giả định chiết khấu.',
    '“Dùng tỷ trọng thị trường, không dùng sổ sách.” — tỷ trọng vốn chủ theo giá thị trường mới phản ánh chi phí cơ hội.',
    '“Công ty đang tạo giá trị: ROIC vượt WACC khoảng 5 điểm phần trăm.” — khoảng chênh (spread) là thước đo tạo giá trị.'
  ],
  implications: `- **Định giá:** WACC giảm 1 điểm phần trăm có thể làm giá trị doanh nghiệp tăng mạnh, đặc biệt với doanh nghiệp tăng trưởng dài hạn.
- **Cấu trúc vốn:** doanh nghiệp tìm vùng đòn bẩy tối thiểu hóa WACC mà vẫn giữ an toàn tài chính.
- **Truyền dẫn vĩ mô:** lãi suất chính sách → lãi suất phi rủi ro → Re và Rd → WACC → đầu tư và định giá.`,
  corporate: `Một tập đoàn đa ngành dùng chung WACC 10% cho mọi dự án. Hệ quả: mảng rủi ro thấp (phân phối điện) bị đánh giá thấp và thiếu vốn; mảng rủi ro cao (công nghệ mới) được duyệt quá dễ vì 10% thấp hơn chi phí vốn thực của nó. Theo thời gian, tập đoàn dồn vốn vào những mảng rủi ro nhất với lợi suất không tương xứng — một kiểu phá hủy giá trị âm thầm. *(Ví dụ giả định)*`,
  vietnam: `Khi tính WACC cho doanh nghiệp Việt Nam cần lưu ý: lãi suất vay thường thả nổi theo lãi suất huy động; nhiều doanh nghiệp có nợ ngoại tệ (phải tính rủi ro tỷ giá); thuế suất TNDN phổ thông là 20% nhưng nhiều dự án hưởng ưu đãi có thuế suất hiệu dụng thấp hơn (lá chắn thuế nhỏ hơn). Ngoài ra, **Nghị định 132/2020/NĐ-CP** khống chế tổng chi phí lãi vay được trừ ở mức 30% lợi nhuận trước lãi vay, thuế và khấu hao với doanh nghiệp có giao dịch liên kết, làm giảm lá chắn thuế của doanh nghiệp vay nhiều.`,
  global: `Khi lãi suất tăng mạnh 2022–2023 ở Mỹ và châu Âu, WACC của doanh nghiệp tăng và giá trị hiện tại của các dự án dài hạn như điện gió ngoài khơi giảm. Ørsted thông báo dừng hai dự án Ocean Wind ở Mỹ (31/10/2023), một phần vì chi phí vốn và chi phí đầu vào tăng khiến dự án không còn khả thi với giá điện đã cam kết.`,
  distinctions: `- **WACC ≠ [[cost-of-capital|chi phí vốn của dự án]]:** WACC chỉ dùng được cho dự án có rủi ro tương đương rủi ro trung bình của công ty.
- **WACC chiết khấu FCFF**; chi phí vốn chủ chiết khấu FCFE.
- **Không dùng WACC cho ngân hàng:** với ngân hàng, nợ (tiền gửi) là “nguyên liệu sản xuất”, không đơn thuần là nguồn tài trợ — định giá ngân hàng dùng chi phí vốn chủ và mô hình thu nhập thặng dư (xem [[bank-business-model]]).`,
  critical: `WACC giả định cấu trúc vốn ổn định, lá chắn thuế được dùng hết và rủi ro không đổi theo thời gian. Với doanh nghiệp đang tái cấu trúc, LBO hoặc dự án có đòn bẩy thay đổi qua từng năm, phương pháp **APV** (Adjusted Present Value — giá trị hiện tại điều chỉnh) minh bạch hơn: định giá doanh nghiệp như thể không vay nợ, rồi cộng riêng giá trị lá chắn thuế và trừ chi phí kiệt quệ.`,
  questions: [
    { q: 'Một nhà phân tích hạ WACC từ 11% xuống 9% với lý do “lãi suất ngân hàng đã giảm 2 điểm phần trăm”. Hãy chỉ ra ít nhất hai lỗi tiềm ẩn.', a: `(1) Lãi suất vay giảm chỉ tác động trực tiếp đến Rd (và chỉ khi nợ được tái định giá); Re phụ thuộc lãi suất phi rủi ro dài hạn và phần bù rủi ro, có thể không giảm tương ứng. (2) Rd được nhân với (1 − T) và chỉ chiếm tỷ trọng D/V, nên WACC giảm ít hơn nhiều so với 2 điểm. (3) Lãi suất giảm có thể đi kèm rủi ro kinh tế tăng (suy thoái), làm phần bù rủi ro tăng. (4) Dòng tiền nhiều năm cần lãi suất dài hạn, không dùng lãi suất ngắn hạn hiện tại.` }
  ],
  sources: ['CFA Institute — Corporate Issuers: Cost of Capital — Foundational Topics (CFA Program Curriculum Level I)', 'Koller, Goedhart & Wessels — Valuation (McKinsey & Company)', 'Nghị định 132/2020/NĐ-CP quy định về quản lý thuế đối với doanh nghiệp có giao dịch liên kết', 'Ørsted A/S — Thông cáo ngày 31/10/2023 về các dự án Ocean Wind 1 và 2']
},
{
  id: 'roic', en: 'Return on Invested Capital (ROIC)', vi: 'Tỷ suất sinh lời trên vốn đầu tư', short: 'ROIC', domain: 'C', cat: 5, level: 2,
  cfa: ['I-FSA', 'II-EQ'], prereq: ['free-cash-flow'],
  summary: 'ROIC đo mỗi đồng vốn đã đầu tư vào hoạt động kinh doanh tạo ra bao nhiêu lợi nhuận hoạt động sau thuế. ROIC so với WACC cho biết doanh nghiệp đang tạo ra hay phá hủy giá trị.',
  definition: `= ROIC = NOPAT / Vốn đầu tư
**NOPAT** (Net Operating Profit After Tax) = EBIT × (1 − thuế suất). **Vốn đầu tư** (Invested Capital) = Vốn lưu động hoạt động + Tài sản cố định ròng + tài sản hoạt động khác; hoặc tính từ phía nguồn vốn: Nợ vay + Vốn chủ − Tiền mặt dư thừa và tài sản phi hoạt động. Khi đánh giá thương vụ M&A, nên tính cả lợi thế thương mại.`,
  intuition: `Hai người mở quán cà phê. An bỏ 500 triệu, mỗi năm lãi 100 triệu. Bình bỏ 2 tỷ (mặt bằng đẹp, nội thất đắt), mỗi năm lãi 200 triệu. Bình lãi gấp đôi An, nhưng ROIC của An là 20%, của Bình chỉ 10%. Nếu được chọn góp vốn mở thêm chi nhánh, bạn chọn mô hình của ai? *(Ví dụ giả định)*`,
  mechanism: `ROIC phân tách thành **biên lợi nhuận × vòng quay vốn**:
= ROIC = (NOPAT / Doanh thu) × (Doanh thu / Vốn đầu tư)
Có hai con đường đến ROIC cao: biên lợi nhuận cao (thương hiệu, công nghệ, quyền lực định giá) hoặc vòng quay vốn cao (bán lẻ chi phí thấp, mô hình nhẹ tài sản). ROIC cao **bền vững** chỉ tồn tại khi có **lợi thế cạnh tranh** ngăn đối thủ gia nhập — nếu không, cạnh tranh sẽ kéo ROIC về gần chi phí vốn. Đây là cầu nối giữa tài chính và chiến lược.

Quy tắc tạo giá trị cốt lõi: **tăng trưởng chỉ tạo giá trị khi ROIC của vốn đầu tư mới lớn hơn [[wacc]]**. Khi ROIC nhỏ hơn WACC, tăng trưởng càng nhanh càng phá hủy giá trị.`,
  professional: `Nhà đầu tư dài hạn và các quỹ theo trường phái chất lượng (quality investing) săn doanh nghiệp có ROIC cao, ổn định qua chu kỳ và còn nhiều cơ hội tái đầu tư ở ROIC cao. Nhà phân tích phân biệt ROIC **trung bình** (trên toàn bộ vốn) với ROIC **biên** (trên vốn đầu tư mới — incremental ROIC): một công ty có ROIC lịch sử 30% nhưng đầu tư mới chỉ đạt 8% đang suy yếu dần. Trong M&A, ROIC tính cả lợi thế thương mại cho biết bên mua có trả giá quá cao không.`,
  phrases: [
    '“ROIC gia tăng (incremental ROIC) đang giảm.” — các khoản đầu tư mới kém hiệu quả hơn mảng kinh doanh cũ.',
    '“Đây là cỗ máy lãi kép: ROIC cao và đường băng tái đầu tư dài.” — có thể tái đầu tư lớn ở tỷ suất cao trong nhiều năm.',
    '“Tăng trưởng đang phá hủy giá trị.” — doanh nghiệp mở rộng với ROIC thấp hơn WACC.'
  ],
  implications: `- **Định giá:** giá trị doanh nghiệp ≈ vốn đầu tư + giá trị hiện tại của (ROIC − WACC) × vốn trong tương lai; ROIC cao biện minh cho bội số định giá cao.
- **Chính sách cổ tức:** doanh nghiệp có ROIC thấp nên trả tiền lại cho cổ đông thay vì giữ lại tái đầu tư ([[capital-allocation]]).
- **Tín hiệu cạnh tranh:** ROIC giảm dần qua các năm thường là dấu hiệu lợi thế cạnh tranh bị xói mòn.`,
  corporate: `Ngân hàng cho một chuỗi nhà thuốc vay để mở rộng. Phân tích ROIC theo từng “thế hệ” cửa hàng cho thấy cửa hàng mở trước 2020 đạt ROIC trên 25%, còn cửa hàng mới chỉ khoảng 8% do mặt bằng đắt và cạnh tranh gay gắt. Kết luận: doanh thu vẫn tăng nhanh, nhưng khả năng trả nợ của các khoản vay mới yếu hơn nhiều so với hình ảnh tổng thể. *(Ví dụ giả định)*`,
  vietnam: `Trên thị trường Việt Nam, doanh nghiệp có thương hiệu mạnh trong hàng tiêu dùng hay công nghệ thông tin thường duy trì ROIC cao hơn đáng kể so với các ngành thâm dụng vốn như thép, xi măng, bất động sản khu công nghiệp. Một đặc thù cần xử lý: nhiều doanh nghiệp giữ lượng lớn tiền gửi ngân hàng và đầu tư tài chính trên bảng cân đối. Khi tính ROIC, hãy loại phần tài sản phi hoạt động này khỏi vốn đầu tư và loại thu nhập lãi tiền gửi khỏi NOPAT, để thấy đúng hiệu quả của hoạt động kinh doanh chính.`,
  global: `Dữ liệu dài hạn về doanh nghiệp phi tài chính Mỹ do McKinsey trình bày trong cuốn *Valuation* cho thấy ROIC có xu hướng **dai dẳng ở cấp ngành**: dược phẩm, phần mềm, hàng tiêu dùng có thương hiệu thường có ROIC cao kéo dài, trong khi các ngành hàng hóa cơ bản như hàng không, thép thường quanh hoặc dưới chi phí vốn. Cấu trúc ngành quan trọng không kém năng lực quản trị.`,
  distinctions: `- **ROIC vs ROE:** ROE có thể bị thổi phồng bởi đòn bẩy tài chính; ROIC đo hiệu quả hoạt động độc lập với cách tài trợ.
- **ROIC vs ROA:** ROA dùng tổng tài sản (gồm tiền mặt dư thừa, tài sản do nhà cung cấp tài trợ); ROIC chỉ dùng vốn mà nhà đầu tư thực sự cung cấp cho hoạt động.
- **ROIC trung bình vs ROIC biên:** quyết định đầu tư mới phải dựa vào ROIC biên.`,
  critical: `ROIC phụ thuộc mạnh vào giá trị sổ sách. Một công ty có nhà máy đã khấu hao gần hết có ROIC rất cao “trên giấy” dù không thể xây lại nhà máy đó với chi phí cũ. Ngược lại, doanh nghiệp đầu tư nhiều vào tài sản vô hình (R&D, thương hiệu) ghi nhận vào chi phí nên vốn đầu tư bị đánh giá thấp. Nhà phân tích giỏi thường “vốn hóa” R&D và chi phí marketing dài hạn để có ROIC kinh tế sát thực hơn.`,
  questions: [
    { q: 'Công ty A có ROIC 25% nhưng chỉ tái đầu tư được 10% lợi nhuận mỗi năm. Công ty B có ROIC 15% và tái đầu tư được 80% lợi nhuận. WACC của cả hai là 10%. Công ty nào tăng trưởng giá trị nội tại nhanh hơn, và mỗi công ty nên phân bổ vốn ra sao?', a: `Tăng trưởng ≈ ROIC × tỷ lệ tái đầu tư: A ≈ 2,5%/năm, B ≈ 12%/năm. B tăng giá trị nhanh hơn dù ROIC thấp hơn, vì có **đường băng tái đầu tư dài với spread dương** (15% − 10%). A nên trả phần lớn lợi nhuận cho cổ đông (cổ tức, hoặc mua lại cổ phiếu khi giá hợp lý) thay vì tìm các dự án ROIC thấp. Giá trị phụ thuộc cả mức ROIC lẫn quy mô vốn có thể triển khai ở mức ROIC đó.` }
  ],
  sources: ['Koller, Goedhart & Wessels — Valuation, các chương về ROIC và tạo giá trị (McKinsey & Company)', 'Mauboussin, M. & Callahan, D. — Capital Allocation: Evidence, Analytical Methods, and Assessment Guidance (Morgan Stanley Investment Management)', 'CFA Institute — Financial Statement Analysis (CFA Program Curriculum)']
},
{
  id: 'eva', en: 'Economic Value Added (EVA)', vi: 'Giá trị kinh tế gia tăng', short: 'EVA', domain: 'C', cat: 5, level: 2,
  cfa: ['II-EQ'], prereq: ['roic', 'wacc'],
  summary: 'EVA là lợi nhuận sau khi đã trừ chi phí của toàn bộ vốn sử dụng — kể cả vốn chủ. Doanh nghiệp có lãi kế toán vẫn có thể đang phá hủy giá trị nếu EVA âm.',
  definition: `= EVA = NOPAT − WACC × Vốn đầu tư = (ROIC − WACC) × Vốn đầu tư
EVA là tên thương mại do công ty tư vấn Stern Stewart phổ biến từ đầu thập niên 1990 cho khái niệm **lợi nhuận kinh tế** (economic profit) hay **thu nhập thặng dư** (residual income). Tổng giá trị hiện tại của EVA tương lai chính là phần giá trị doanh nghiệp vượt trên vốn đã đầu tư (MVA — Market Value Added).`,
  intuition: `Bạn bỏ 1 tỷ đồng mở cửa hàng, cuối năm lãi 60 triệu. Kế toán nói bạn có lãi. Nhưng nếu đưa 1 tỷ đó vào một khoản đầu tư cùng rủi ro bạn có thể kiếm 100 triệu, thì thực chất bạn đã “mất” 40 triệu so với lựa chọn tốt nhất bị bỏ qua: EVA = −40 triệu. *(Ví dụ giả định)*`,
  mechanism: `Báo cáo kết quả kinh doanh chỉ trừ chi phí của **nợ** (lãi vay), không trừ chi phí của **vốn chủ** — tức là ngầm coi vốn cổ đông là miễn phí. EVA sửa điểm này bằng cách trừ “tiền thuê vốn” cho toàn bộ vốn đầu tư.

Bốn cách tăng EVA:

1. Tăng NOPAT trên cùng lượng vốn (hiệu quả vận hành).
2. Đầu tư thêm vào dự án có ROIC > WACC.
3. Rút vốn khỏi hoạt động có ROIC < WACC (thoái vốn, giảm vốn lưu động).
4. Giảm WACC bằng cấu trúc vốn hợp lý — có giới hạn.

Phương pháp **định giá thu nhập thặng dư** trong chương trình CFA Level II dựa trên cùng logic, áp dụng ở cấp vốn chủ sở hữu.`,
  professional: `Hội đồng quản trị dùng EVA để gắn thù lao ban điều hành với **tạo giá trị** thay vì chỉ tăng trưởng doanh thu hay lợi nhuận. Nhà phân tích dùng logic EVA để kiểm tra nhanh: doanh nghiệp tăng trưởng mạnh nhưng ROIC dưới WACC đang “mua tăng trưởng” bằng tiền cổ đông. Với ngân hàng, logic tương tự là **RAROC** (lợi nhuận điều chỉnh theo rủi ro trên vốn) so với chi phí vốn chủ.`,
  phrases: [
    '“Lãi kế toán nhưng lỗ kinh tế.” — lợi nhuận không đủ bù chi phí cơ hội của vốn chủ.',
    '“Mảng này ngốn vốn mà không trả nổi tiền thuê vốn.” — EVA âm kéo dài, ứng viên thoái vốn.',
    '“Thưởng theo EVA chứ không theo lợi nhuận.” — khuyến khích ban điều hành dùng vốn hiệu quả.'
  ],
  implications: `- **Phân bổ vốn nội bộ:** EVA theo từng mảng cho tập đoàn biết mảng nào xứng đáng nhận thêm vốn.
- **Định giá:** giá trị doanh nghiệp = vốn đầu tư + giá trị hiện tại của EVA tương lai.
- **Quản trị:** gắn EVA vào thù lao làm giảm động cơ “xây đế chế” (empire building).`,
  corporate: `Một tập đoàn có ba mảng: bán lẻ (ROIC 18%), sản xuất (ROIC 9%), bất động sản (ROIC 5%); WACC 11%. Tổng lợi nhuận kế toán dương và tăng, nhưng phân tích EVA cho thấy chỉ bán lẻ tạo giá trị; hai mảng còn lại hút 70% vốn và phá hủy giá trị. Đây là cơ sở cho quyết định tái cấu trúc, thoái vốn hoặc tách công ty. *(Ví dụ giả định)*`,
  vietnam: `Câu hỏi EVA đặc biệt phù hợp với **doanh nghiệp nhà nước** Việt Nam: nhiều tập đoàn, tổng công ty báo cáo có lãi nhưng sử dụng lượng vốn nhà nước rất lớn với tỷ suất sinh lời thấp. Nếu tính chi phí cơ hội của vốn nhà nước, một số đơn vị có lợi nhuận kinh tế âm. Các quy định về giám sát hiệu quả sử dụng vốn nhà nước và tiến trình cổ phần hóa, thoái vốn về bản chất xoay quanh đúng câu hỏi EVA đặt ra: **vốn này có thể sinh lời tốt hơn ở nơi khác không?**`,
  global: `Coca-Cola dưới thời CEO Roberto Goizueta (1981–1997) thường được nhắc đến như một ví dụ quản trị theo lợi nhuận kinh tế: chú trọng chi phí vốn, rút khỏi các mảng ROIC thấp và tập trung vào nước giải khát có ROIC cao. Ngược lại, nhiều tập đoàn đa ngành thập niên 1960–1970 tăng trưởng bằng thâu tóm với ROIC thấp, phá hủy giá trị đáng kể trước khi bị các quỹ mua lại bằng vốn vay thập niên 1980 tháo dỡ.`,
  distinctions: `- **EVA vs lợi nhuận ròng:** EVA trừ cả chi phí vốn chủ.
- **EVA vs [[roic]]:** ROIC là tỷ lệ, EVA là số tuyệt đối — một mảng nhỏ ROIC cao có thể có EVA nhỏ hơn một mảng lớn ROIC vừa phải.
- **EVA vs MVA:** EVA là dòng (theo năm), MVA là tích lũy (giá trị thị trường vượt vốn đầu tư).`,
  critical: `EVA một năm có thể khuyến khích hành vi ngắn hạn: cắt R&D, trì hoãn bảo dưỡng để giảm vốn và tăng NOPAT. Các dự án lớn thường có EVA âm những năm đầu dù có NPV dương. Các điều chỉnh kế toán để tính EVA “chuẩn” (Stern Stewart từng đề xuất hàng chục điều chỉnh) làm công cụ phức tạp và dễ bị thao túng. Vì vậy EVA nên được đánh giá qua nhiều năm và kết hợp với phán đoán chiến lược.`,
  questions: [
    { q: 'Một mảng kinh doanh có EVA âm 3 năm liền. Ban điều hành đề nghị giữ lại vì “mảng này đang đầu tư cho tương lai”. Bạn cần thông tin gì để đánh giá lập luận này?', a: `(1) Kế hoạch ROIC theo từng năm và thời điểm EVA dự kiến chuyển dương; (2) NPV của kế hoạch so với phương án bán cho bên khác — giá trị bán có thể cao hơn giá trị giữ lại; (3) tách vốn đầu tư tăng trưởng khỏi hoạt động hiện hữu — phần hiện hữu đã có ROIC > WACC chưa; (4) lịch sử thực hiện kế hoạch của ban điều hành; (5) có lợi thế cạnh tranh bền vững để ROIC tương lai vượt WACC không. EVA âm tạm thời chấp nhận được nếu NPV dương và có **mốc kiểm chứng** rõ ràng.` }
  ],
  sources: ['Stewart, G. B. — The Quest for Value (HarperBusiness, 1991)', 'CFA Institute — Equity Valuation: Residual Income Valuation (CFA Program Curriculum Level II)', 'Koller, Goedhart & Wessels — Valuation (McKinsey & Company)']
},
{
  id: 'capital-allocation', en: 'Capital Allocation', vi: 'Phân bổ vốn', domain: 'C', cat: 4, level: 2,
  cfa: ['I-CI', 'II-CI'], prereq: ['roic', 'wacc'],
  summary: 'Phân bổ vốn là quyết định dùng nguồn vốn khan hiếm vào đâu — tái đầu tư, M&A, trả nợ, cổ tức hay mua lại cổ phiếu — để tạo giá trị lớn nhất trên mỗi cổ phần. Về dài hạn, đó là công việc quan trọng nhất của một CEO.',
  definition: `Phân bổ vốn (capital allocation) là quá trình quyết định cách sử dụng dòng tiền tự do và năng lực huy động vốn giữa năm lựa chọn: (1) đầu tư vào hoạt động hiện hữu (Capex, vốn lưu động, R&D); (2) mua bán và sáp nhập; (3) trả nợ; (4) trả cổ tức; (5) mua lại cổ phiếu. Ở cấp nền kinh tế, khái niệm tương ứng là cách hệ thống tài chính phân bổ tiết kiệm vào các khoản đầu tư.`,
  intuition: `Một gia đình tiết kiệm được 500 triệu đồng. Họ có thể sửa nhà, cho con đi học, trả bớt khoản vay mua nhà lãi 11%, mua vàng, hay đầu tư cổ phiếu. Mỗi lựa chọn có “lợi suất” và rủi ro khác nhau. Trả bớt khoản vay 11% là một khoản “đầu tư” chắc chắn sinh lời 11% — nhiều gia đình bỏ qua lựa chọn đơn giản này để chạy theo kênh hấp dẫn hơn nhưng rủi ro hơn. *(Ví dụ giả định)*`,
  mechanism: `Mỗi lựa chọn được đánh giá bằng **lợi suất kỳ vọng so với chi phí vốn**:

- **Tái đầu tư** tạo giá trị khi [[roic]] biên > [[wacc]].
- **M&A** tạo giá trị khi hiệp lực (synergy) lớn hơn phần bù trả cho người bán — điều thường không xảy ra vì bên mua hay trả giá cao.
- **Mua lại cổ phiếu** tạo giá trị cho cổ đông ở lại **chỉ khi** mua dưới giá trị nội tại; mua giá cao là chuyển giá trị cho cổ đông bán ra.
- **Cổ tức** là trả lại tiền khi doanh nghiệp không có cơ hội đầu tư tốt hơn cổ đông.
- **Trả nợ** có lợi suất bằng chi phí nợ sau thuế và đồng thời giảm rủi ro.

Ở cấp vĩ mô, hệ thống tài chính phân bổ vốn hiệu quả khi tín dụng và vốn cổ phần chảy về nơi năng suất cao nhất. Khi phân bổ bị méo mó bởi [[financial-repression|kìm hãm tài chính]], ưu đãi ngầm hay [[connected-lending|cho vay bên liên quan]], tăng trưởng năng suất bị kìm lại.`,
  professional: `Nhà đầu tư dài hạn đánh giá ban lãnh đạo qua **lịch sử phân bổ vốn**: họ đã làm gì với tiền trong 10 năm qua và kết quả ra sao? Cuốn *The Outsiders* (William Thorndike, 2012) mô tả những CEO tạo giá trị vượt trội chủ yếu nhờ phân bổ vốn kỷ luật: mua lại cổ phiếu khi rẻ, tránh M&A đắt đỏ, phân quyền vận hành. Nhà phân tích hỏi: ban lãnh đạo có tỷ suất rào cản rõ ràng không, có so sánh mọi lựa chọn với nhau không, hay chỉ ưu tiên tăng quy mô?`,
  phrases: [
    '“Hồ sơ phân bổ vốn của ban lãnh đạo kém.” — lịch sử M&A đắt, đầu tư ngoài ngành, mua lại cổ phiếu ở đỉnh.',
    '“Mua lại cổ phiếu chỉ để bù pha loãng từ quyền chọn.” — buyback không thực sự trả vốn lại cho cổ đông.',
    '“Thứ tự ưu tiên vốn rõ ràng: duy trì, tăng trưởng hữu cơ, rồi mới M&A và hoàn vốn.” — khung ra quyết định minh bạch.'
  ],
  implications: `- **Giá trị nội tại dài hạn** phụ thuộc vào phân bổ vốn nhiều hơn vào kết quả kinh doanh từng quý.
- **Định giá thị trường:** nhà đầu tư trả bội số cao hơn cho ban lãnh đạo có kỷ luật vốn đã được chứng minh.
- **Rủi ro:** phân bổ vốn kém thường biểu hiện qua lợi thế thương mại lớn, rồi đến các khoản suy giảm giá trị (impairment).
- **Vĩ mô:** phân bổ vốn kém trên diện rộng (đầu tư dàn trải, [[asset-bubble|bong bóng bất động sản]]) làm giảm năng suất toàn nền kinh tế.`,
  corporate: `Một doanh nghiệp có 2.000 tỷ đồng tiền mặt dư, ROIC mảng chính 22% nhưng thị trường đã bão hòa. Các phương án: (a) mua một công ty ngoài ngành giá 2.000 tỷ, ROIC dự kiến 7%; (b) trả cổ tức đặc biệt; (c) mua lại cổ phiếu khi giá đang thấp hơn giá trị nội tại ước tính 25%. Với WACC 12%, phương án (a) phá hủy giá trị; (c) tạo nhiều giá trị nhất cho cổ đông ở lại — nếu ước tính giá trị nội tại đáng tin cậy. *(Ví dụ giả định)*`,
  vietnam: `Thị trường Việt Nam có vài đặc thù: nhiều doanh nghiệp đầu tư ngoài ngành (bất động sản, ngân hàng, năng lượng) trong các giai đoạn bùng nổ; việc mua cổ phiếu quỹ từng chịu nhiều ràng buộc thủ tục; và **cổ tức bằng cổ phiếu** rất phổ biến. Về bản chất, cổ tức bằng cổ phiếu không phải phân bổ vốn — chỉ là chia nhỏ phần sở hữu, không có đồng tiền nào được trả ra. Nhà đầu tư nên phân biệt doanh nghiệp trả cổ tức tiền mặt ổn định từ FCF thật với doanh nghiệp liên tục phát hành thêm để đầu tư dàn trải.`,
  global: `Berkshire Hathaway là hình mẫu kinh điển: dòng tiền từ các công ty con và tiền thả nổi bảo hiểm được dồn về công ty mẹ để phân bổ vào nơi có lợi suất kỳ vọng tốt nhất, không bị ràng buộc theo ngành (xem [[case-berkshire]]). Apple là hình mẫu khác: khi cơ hội tái đầu tư không hấp thụ hết FCF khổng lồ, công ty trả lại tiền cho cổ đông bằng các chương trình mua lại cổ phiếu quy mô lớn nhất lịch sử (xem [[case-apple]]).`,
  distinctions: `- **Phân bổ vốn ≠ lập ngân sách vốn** (capital budgeting): lập ngân sách vốn đánh giá từng dự án; phân bổ vốn so sánh mọi cách dùng tiền với nhau.
- **Cổ tức tiền mặt vs mua lại cổ phiếu:** cùng trả tiền lại, nhưng mua lại chỉ tạo giá trị khi giá mua < giá trị nội tại; cổ tức tạo kỳ vọng phải duy trì.
- **Cổ tức bằng cổ phiếu** không trả tiền lại cho cổ đông.`,
  critical: `Lý thuyết đại diện (Jensen, 1986) cảnh báo rằng ban lãnh đạo có xu hướng giữ lại dòng tiền tự do để xây “đế chế”, vì thù lao và uy tín gắn với quy mô; nợ vay có thể đóng vai trò kỷ luật (buộc trả tiền ra). Mặt khác, quá chú trọng mua lại cổ phiếu có thể khiến doanh nghiệp đầu tư dưới mức cần thiết cho tương lai — một tranh luận lớn ở Mỹ những năm gần đây. Không có công thức đúng cho mọi doanh nghiệp: câu trả lời phụ thuộc vào cơ hội đầu tư, định giá cổ phiếu và sức mạnh bảng cân đối.`,
  questions: [
    { q: 'Vì sao một chương trình mua lại cổ phiếu lớn khi cổ phiếu đang ở đỉnh định giá có thể phá hủy giá trị cho cổ đông dài hạn, dù EPS tăng?', a: `Mua lại làm giảm số cổ phiếu nên EPS tăng **cơ học**. Nhưng nếu giá mua cao hơn giá trị nội tại, công ty đang dùng tiền của cổ đông ở lại để trả giá cao cho cổ đông bán ra — giá trị nội tại trên mỗi cổ phiếu còn lại giảm. Nếu tài trợ bằng nợ, rủi ro còn tăng thêm. Tiêu chí đúng là **giá trị nội tại trên mỗi cổ phần**, không phải EPS.` }
  ],
  sources: ['Thorndike, W. — The Outsiders (Harvard Business Review Press, 2012)', 'Jensen, M. (1986) — Agency Costs of Free Cash Flow, Corporate Finance, and Takeovers. American Economic Review', 'Mauboussin, M. & Callahan, D. — Capital Allocation (Morgan Stanley Investment Management)', 'Berkshire Hathaway — Thư gửi cổ đông hằng năm']
}
]);
