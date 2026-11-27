/* LĨNH VỰC D — THỊ TRƯỜNG VỐN & ĐẦU TƯ */
Atlas.add('concepts', [
{
  id: 'yield-curve', en: 'Yield Curve', vi: 'Đường cong lợi suất', domain: 'D', cat: 7, level: 1,
  cfa: ['I-FI', 'II-FI', 'III-PC'], prereq: ['policy-rate'],
  summary: 'Đường cong lợi suất cho biết giá của tiền ở các kỳ hạn khác nhau. Hình dạng của nó — dốc lên, phẳng hay đảo ngược — là bản tóm tắt kỳ vọng của thị trường về lãi suất, lạm phát và tăng trưởng tương lai.',
  definition: `Đường cong lợi suất (yield curve) biểu diễn lợi suất đến đáo hạn của các trái phiếu **cùng chất lượng tín dụng** (thường là trái phiếu chính phủ) theo kỳ hạn. Ba hình dạng chính: **dốc lên** (bình thường — dài hạn cao hơn ngắn hạn), **phẳng**, **đảo ngược** (ngắn hạn cao hơn dài hạn). Khái niệm đi kèm: đường cong **lãi suất giao ngay** (spot, zero-coupon), **lãi suất kỳ hạn** (forward rate), **phần bù kỳ hạn** (term premium), chênh lệch 10 năm – 2 năm hoặc 10 năm – 3 tháng.`,
  intuition: `Cho bạn bè vay 1 tháng, bạn đòi lãi thấp; cho vay 10 năm, bạn đòi lãi cao hơn vì không biết 10 năm nữa giá cả, lãi suất ra sao và vì tiền bị “khóa” lâu. Nhưng nếu bạn tin chắc sang năm lãi suất ngân hàng sẽ giảm mạnh, bạn sẵn lòng cho vay dài với lãi thấp hơn hiện tại để “khóa” mức lãi đang có — đó là logic của **đường cong đảo ngược**.`,
  mechanism: `Lợi suất dài hạn ≈ **trung bình lãi suất ngắn hạn kỳ vọng** trong tương lai + **phần bù kỳ hạn**.

- **Đầu ngắn** bám sát [[policy-rate|lãi suất điều hành]].
- **Đầu dài** phản ánh kỳ vọng về lãi suất, lạm phát, tăng trưởng, cộng phần bù cho rủi ro lạm phát, cung trái phiếu, rủi ro tài khóa ([[public-debt]]) và tác động của [[quantitative-easing|QE]]/QT.
- **Đảo ngược** thường xuất hiện khi NHTW thắt chặt mạnh và thị trường kỳ vọng lãi suất sẽ phải giảm trong tương lai (vì suy thoái).
- **Dốc lên mạnh** thường đi kèm kỳ vọng phục hồi, lạm phát tăng hoặc lo ngại tài khóa.

Kiểu dịch chuyển: **bull steepening** (lãi ngắn giảm nhanh hơn — NHTW nới lỏng), **bear flattening** (lãi ngắn tăng nhanh hơn — NHTW thắt chặt), **bear steepening** (lãi dài tăng nhanh hơn — lo lạm phát, tài khóa), **bull flattening** (lãi dài giảm nhanh hơn — lo suy thoái).`,
  professional: `Nhà đầu tư trái phiếu đặt vị thế theo hình dạng đường cong (steepener, flattener) và tính lợi nhuận từ **carry & roll-down**. Ngân hàng nhìn độ dốc vì nó tác động trực tiếp đến biên lãi từ chuyển đổi kỳ hạn ([[bank-business-model]]). Nhà kinh tế dùng chênh lệch 10 năm – 3 tháng như một chỉ báo suy thoái. Doanh nghiệp dựa vào đường cong để chọn kỳ hạn vay. Đường cong trái phiếu chính phủ là **đường chuẩn** để định giá mọi trái phiếu khác ([[credit-spread]]).`,
  phrases: [
    '“Đường cong đảo ngược sâu nhất từ đầu thập niên 1980.” — thị trường kỳ vọng NHTW sẽ phải cắt giảm mạnh (Mỹ, 2023).',
    '“Bear steepening vì lo ngại tài khóa.” — lợi suất dài tăng do cung trái phiếu và phần bù kỳ hạn.',
    '“Carry và roll-down hấp dẫn ở đoạn 5–7 năm.” — lợi nhuận từ nắm giữ và trượt dần xuống đường cong.'
  ],
  implications: `- **Biên lãi ngân hàng:** đường cong dốc có lợi cho ngân hàng; đảo ngược ép biên.
- **Định giá tài sản:** lợi suất dài hạn là nền của [[cost-of-capital|chi phí vốn]] dài hạn và định giá cổ phiếu.
- **Quyết định tài trợ:** doanh nghiệp, chính phủ chọn kỳ hạn phát hành theo hình dạng đường cong.
- **Tín hiệu chu kỳ:** đường cong đảo ngược có quan hệ thống kê với suy thoái ở Mỹ ([[business-cycle]]).`,
  corporate: `Giám đốc tài chính cần vay 1.000 tỷ đồng trong 5 năm. Nếu đường cong dốc lên mạnh, vay ngắn hạn rồi đảo nợ rẻ hơn hiện tại nhưng chịu rủi ro lãi suất và tái cấp vốn; phát hành trái phiếu 5 năm lãi cố định đắt hơn nhưng chắc chắn. Quyết định nên dựa vào **độ chắc chắn của dòng tiền và khẩu vị rủi ro**, không phải dự báo lãi suất của riêng CFO. *(Ví dụ giả định)*`,
  vietnam: `Trái phiếu chính phủ Việt Nam do Kho bạc Nhà nước phát hành qua đấu thầu tại HNX, tập trung vào kỳ hạn dài (10–15 năm, có cả 20–30 năm); người nắm giữ chủ yếu là ngân hàng thương mại và công ty bảo hiểm. Vì vậy đường cong lợi suất chịu ảnh hưởng mạnh bởi thanh khoản hệ thống ngân hàng: khi thanh khoản dồi dào (2020–2021, giữa năm 2023), lợi suất ngắn hạn có lúc giảm rất sâu; khi căng thẳng (cuối 2022), lãi suất liên ngân hàng và lợi suất ngắn hạn tăng vọt. Thanh khoản thứ cấp ở nhiều kỳ hạn còn mỏng, nên đường cong đôi khi phản ánh cung – cầu của vài nhà đầu tư lớn hơn là kỳ vọng vĩ mô thuần túy.`,
  global: `Ở Mỹ, chênh lệch lợi suất 10 năm – 3 tháng âm đã đi trước hầu hết các cuộc suy thoái từ cuối thập niên 1960 (Estrella & Mishkin, 1996). Đường cong đảo ngược từ cuối 2022 và kéo dài sang 2024, nhưng kinh tế Mỹ không suy thoái trong giai đoạn đó như nhiều dự báo — làm dấy lên tranh luận rằng QE và cơ cấu nợ thay đổi có thể đã làm giảm sức dự báo của chỉ báo. Ở Nhật, Ngân hàng Trung ương Nhật Bản kiểm soát trực tiếp lợi suất 10 năm (YCC) từ 2016 đến 3/2024 — khi đó đường cong không còn là tín hiệu thị trường tự do.`,
  distinctions: `- **Lợi suất vs lãi suất coupon:** coupon cố định khi phát hành; lợi suất thay đổi theo giá.
- **Đường cong par vs spot vs forward.**
- **Đường cong chính phủ vs đường cong tín dụng:** lợi suất trái phiếu doanh nghiệp = đường chính phủ + [[credit-spread|chênh lệch tín dụng]].
- **Đảo ngược ≠ nguyên nhân suy thoái:** chủ yếu là **tương quan** và tín hiệu; cơ chế nhân quả chỉ một phần (qua biên lãi ngân hàng, điều kiện tín dụng).`,
  critical: `Lý thuyết kỳ vọng thuần túy không giải thích hết hình dạng đường cong — phần bù kỳ hạn thay đổi theo thời gian và không quan sát trực tiếp được (các mô hình ước tính cho kết quả khác nhau). Khi NHTW mua lượng lớn trái phiếu, đường cong phản ánh chính sách nhiều hơn kỳ vọng thị trường. Chỉ báo đảo ngược dựa trên một số ít cuộc suy thoái lịch sử nên độ tin cậy thống kê có giới hạn.`,
  questions: [
    { q: 'Đường cong đang đảo ngược. Một ngân hàng có danh mục cho vay lãi suất thả nổi và nguồn vốn chủ yếu là tiền gửi kỳ hạn 12 tháng. Phân tích tác động lên NIM trong 12 tháng tới theo hai kịch bản: NHTW giữ nguyên và NHTW cắt giảm mạnh.', a: `**Giữ nguyên:** lãi cho vay thả nổi neo theo lãi ngắn hạn cao; chi phí tiền gửi dần tái định giá lên mức cao → NIM chịu áp lực từ phía chi phí. **Cắt giảm mạnh:** lãi cho vay thả nổi giảm nhanh, trong khi tiền gửi 12 tháng giữ lãi cao đến khi đáo hạn → NIM bị nén mạnh ngắn hạn, phục hồi sau khi tiền gửi tái định giá. Tác động phụ thuộc **độ lệch thời điểm tái định giá** giữa tài sản và nợ, không chỉ hình dạng đường cong.` }
  ],
  sources: ['Estrella, A. & Mishkin, F. (1996) — The Yield Curve as a Predictor of U.S. Recessions. Federal Reserve Bank of New York, Current Issues in Economics and Finance', 'CFA Institute — Fixed Income: The Term Structure of Interest Rates (CFA Program Curriculum Level I & II)', 'Adrian, T., Crump, R. & Moench, E. (2013) — Pricing the Term Structure with Linear Regressions. Journal of Financial Economics', 'Sở Giao dịch Chứng khoán Hà Nội (HNX) — số liệu đấu thầu và giao dịch trái phiếu chính phủ']
},
{
  id: 'duration', en: 'Duration (Interest-Rate Risk)', vi: 'Duration & rủi ro lãi suất', short: 'Duration', domain: 'D', cat: 7, level: 2,
  cfa: ['I-FI', 'II-FI', 'III-PC'], prereq: ['yield-curve'],
  summary: 'Duration đo mức độ nhạy cảm của giá trái phiếu — hay bất kỳ tài sản có dòng tiền dài hạn — với thay đổi lãi suất. Duration càng dài, lãi suất tăng một chút cũng làm giá giảm nhiều.',
  definition: `**Macaulay duration:** thời gian bình quân gia quyền (theo giá trị hiện tại) để nhận dòng tiền của trái phiếu, tính bằng năm. **Modified duration:** % thay đổi giá xấp xỉ khi lợi suất thay đổi 1 điểm phần trăm:
= %ΔGiá ≈ − Modified Duration × ΔLợi suất
**Effective duration** dùng cho trái phiếu có quyền chọn (mua lại trước hạn, trả nợ trước). **DV01/PVBP:** thay đổi giá trị (bằng tiền) khi lợi suất đổi 0,01%. Tiếng Việt đôi khi dịch là “thời lượng” hoặc “thời gian đáo hạn bình quân”; giới chuyên môn thường giữ nguyên “duration”.`,
  intuition: `Một người được hứa nhận 100 triệu đồng sau 1 năm, người khác được hứa nhận 100 triệu sau 20 năm. Nếu lãi suất thị trường tăng từ 5% lên 6%, giá trị hôm nay của lời hứa 1 năm gần như không đổi; giá trị của lời hứa 20 năm giảm đáng kể vì phải chiết khấu thêm 1% suốt 20 năm. **Tiền ở càng xa, càng nhạy với lãi suất.**`,
  mechanism: `Duration phụ thuộc:

- **Kỳ hạn:** dài hơn → duration lớn hơn.
- **Coupon:** coupon thấp → giá trị dồn về cuối → duration lớn hơn; trái phiếu zero-coupon có Macaulay duration bằng đúng kỳ hạn.
- **Mức lợi suất:** lợi suất thấp → duration lớn hơn (dòng tiền xa ít bị chiết khấu). Vì vậy giai đoạn lãi suất gần 0 (2020–2021) khiến danh mục trái phiếu toàn cầu **cực kỳ nhạy** với lãi suất.

Duration áp dụng rộng hơn trái phiếu: **duration của bảng cân đối ngân hàng** (chênh lệch duration tài sản – nợ), **“duration” của cổ phiếu tăng trưởng** (dòng tiền ở xa nên nhạy với lãi suất như trái phiếu dài), **duration của nghĩa vụ bảo hiểm, hưu trí**. Duration là xấp xỉ tuyến tính; với thay đổi lớn cần thêm [[convexity|độ lồi]].`,
  professional: `Nhà quản lý danh mục trái phiếu quản lý duration so với chỉ số chuẩn: kéo dài khi kỳ vọng lãi suất giảm, rút ngắn khi kỳ vọng lãi suất tăng. Công ty bảo hiểm và quỹ hưu trí thực hiện **khớp duration** (immunization) giữa tài sản và nghĩa vụ. Giám đốc rủi ro ngân hàng đo **rủi ro lãi suất trên sổ ngân hàng** (IRRBB) — tác động của lãi suất lên giá trị kinh tế của vốn chủ (EVE). Chuyên viên cổ phiếu nói về “equity duration” khi giải thích vì sao cổ phiếu công nghệ giảm mạnh lúc lãi suất tăng.`,
  phrases: [
    '“Chúng tôi đang underweight duration.” — danh mục ngắn hạn hơn chỉ số chuẩn, phòng lãi suất tăng.',
    '“DV01 của danh mục là X tỷ đồng mỗi điểm cơ bản.” — thước đo rủi ro lãi suất bằng tiền.',
    '“Cổ phiếu tăng trưởng là tài sản duration dài.” — rất nhạy với lãi suất thực.'
  ],
  implications: `- **Lỗ/lãi trái phiếu** khi lãi suất thay đổi — tác động trực tiếp đến vốn ngân hàng, bảo hiểm, quỹ ([[solvency]]).
- **Định giá cổ phiếu:** cổ phiếu có dòng tiền xa nhạy hơn với lãi suất ([[equity-valuation]]).
- **Quản lý tài sản – nợ (ALM):** chênh lệch duration tạo rủi ro cho ngân hàng và bảo hiểm.
- **Ổn định tài chính:** lãi suất tăng nhanh sau thời kỳ lãi suất thấp kéo dài tạo lỗ lớn trên toàn hệ thống.`,
  corporate: `Một công ty bảo hiểm nhân thọ có nghĩa vụ chi trả trung bình sau 15 năm nhưng đầu tư vào trái phiếu có kỳ hạn bình quân 5 năm (duration tài sản < duration nợ). Khi lãi suất giảm, giá trị hiện tại của nghĩa vụ tăng mạnh hơn giá trị tài sản — vốn kinh tế giảm, và tiền đáo hạn phải tái đầu tư ở lãi suất thấp hơn. Đây là vấn đề của nhiều công ty bảo hiểm châu Âu và Nhật trong thời kỳ lãi suất âm.`,
  vietnam: `Ngân hàng và công ty bảo hiểm là những người nắm giữ chính trái phiếu chính phủ kỳ hạn dài ở Việt Nam. Khi lợi suất tăng mạnh cuối năm 2022, giá trị thị trường của các danh mục này giảm — nhưng tác động lên báo cáo phụ thuộc cách phân loại (giữ đến đáo hạn hay sẵn sàng để bán) theo chuẩn mực kế toán và quy định của NHNN. Với cá nhân, rủi ro duration ít hiện diện trực tiếp vì ít người nắm trái phiếu, nhưng hiện diện gián tiếp qua quỹ trái phiếu và bảo hiểm liên kết đầu tư.`,
  global: `Năm 2022 là năm tồi tệ nhất của thị trường trái phiếu toàn cầu trong nhiều thập kỷ: khi lợi suất tăng nhanh từ mức rất thấp, các chỉ số trái phiếu tổng hợp giảm ở mức hai chữ số. Tháng 9/2022 ở Anh, các quỹ hưu trí theo chiến lược đầu tư dựa trên nghĩa vụ (LDI) dùng đòn bẩy để tăng duration; khi lợi suất trái phiếu chính phủ Anh dài hạn tăng vọt sau kế hoạch ngân sách “mini-budget” (23/9/2022), họ bị gọi ký quỹ, buộc bán trái phiếu, đẩy lợi suất tăng tiếp — Ngân hàng Trung ương Anh phải can thiệp mua trái phiếu (28/9/2022). SVB sụp đổ một phần vì danh mục trái phiếu duration dài không được phòng hộ (xem [[case-svb-2023]]).`,
  distinctions: `- **Duration vs kỳ hạn:** kỳ hạn là thời điểm trả gốc; duration đo độ nhạy giá.
- **Macaulay vs modified vs effective duration.**
- **Duration vs [[convexity|độ lồi]]:** xấp xỉ bậc một vs hiệu chỉnh bậc hai.
- **Rủi ro lãi suất vs rủi ro tín dụng:** trái phiếu chính phủ gần như không có rủi ro tín dụng nhưng vẫn có rủi ro lãi suất lớn.`,
  critical: `Duration giả định đường cong dịch chuyển song song — thực tế đường cong thường xoắn và đổi độ dốc, nên nhà quản lý dùng thêm **key rate duration**. Với tiền gửi không kỳ hạn, duration là giả định hành vi (tiền gửi “dính” bao lâu) — SVB cho thấy giả định đó có thể sai hoàn toàn khi khủng hoảng. “Duration cổ phiếu” là phép ẩn dụ hữu ích nhưng không chính xác như với trái phiếu, vì dòng tiền cổ phiếu không cố định.`,
  questions: [
    { q: 'Trái phiếu A: kỳ hạn 10 năm, coupon 8%. Trái phiếu B: kỳ hạn 10 năm, zero-coupon. Trái phiếu nào nhạy với lãi suất hơn và vì sao? Nếu dự báo lãi suất giảm mạnh, bạn chọn trái phiếu nào?', a: `B nhạy hơn: toàn bộ giá trị nhận ở năm thứ 10 nên Macaulay duration = 10 năm; A nhận coupon đều đặn nên duration ngắn hơn (khoảng 7 năm tùy mức lợi suất). Nếu kỳ vọng lãi suất giảm mạnh, B tăng giá nhiều hơn → chọn B. Nhưng phải cân nhắc rủi ro dự báo sai, và lưu ý B cũng có độ lồi lớn hơn.` }
  ],
  sources: ['CFA Institute — Fixed Income: Understanding Fixed-Income Risk and Return (CFA Program Curriculum Level I)', 'Fabozzi, F. — Bond Markets, Analysis, and Strategies (Pearson)', 'Bank of England — Thông cáo ngày 28/9/2022 về can thiệp thị trường trái phiếu chính phủ dài hạn; Financial Stability Report (12/2022)', 'Basel Committee (2016) — Interest rate risk in the banking book']
},
{
  id: 'convexity', en: 'Convexity', vi: 'Độ lồi', domain: 'D', cat: 7, level: 3,
  cfa: ['I-FI', 'II-FI'], prereq: ['duration'],
  summary: 'Độ lồi mô tả việc quan hệ giữa giá trái phiếu và lãi suất là một đường cong chứ không phải đường thẳng. Độ lồi dương có lợi cho người nắm giữ; độ lồi âm — như ở trái phiếu có thể bị mua lại trước hạn hay chứng khoán đảm bảo bằng thế chấp — là rủi ro ẩn.',
  definition: `Độ lồi (convexity) là thước đo bậc hai của độ nhạy giá trái phiếu theo lợi suất — mức độ duration tự thay đổi khi lợi suất thay đổi:
= %ΔGiá ≈ − Duration × Δy + ½ × Convexity × (Δy)²
**Độ lồi dương:** giá tăng nhiều hơn khi lợi suất giảm so với mức giá giảm khi lợi suất tăng cùng biên độ. **Độ lồi âm:** ngược lại — xảy ra khi bên phát hành có quyền mua lại (callable bond) hoặc người vay có quyền trả nợ trước (chứng khoán đảm bảo bằng thế chấp — MBS).`,
  intuition: `Bạn cho vay mua nhà lãi cố định 8% trong 20 năm. Nếu lãi suất thị trường tăng lên 10%, khoản vay của bạn kém hấp dẫn và người vay chắc chắn giữ nó đến cùng. Nếu lãi suất giảm còn 5%, người vay trả nợ trước để vay lại rẻ hơn — bạn mất khoản lãi 8% đúng lúc nó có giá nhất. Bạn chịu thiệt ở cả hai chiều: đó là **độ lồi âm**.`,
  mechanism: `- Với trái phiếu thông thường, khi lợi suất giảm, duration tăng (giá tăng ngày càng nhanh); khi lợi suất tăng, duration giảm (giá giảm chậm dần) → độ lồi dương → người nắm giữ được lợi khi lãi suất biến động mạnh theo bất kỳ chiều nào, so với dự báo tuyến tính.
- Thị trường “định giá” độ lồi: trái phiếu có độ lồi cao hơn thường có lợi suất thấp hơn một chút — nhà đầu tư trả tiền cho “bảo hiểm biến động”.
- Với quyền mua lại/trả trước: khi lãi suất giảm, quyền chọn có giá trị với bên phát hành → giá trái phiếu bị chặn trên → độ lồi âm. Người nắm MBS được bù bằng lợi suất cao hơn.
- **Phòng hộ độ lồi** (convexity hedging): khi lãi suất giảm, duration của MBS giảm nhanh; nhà đầu tư MBS phải mua thêm trái phiếu dài để giữ duration mục tiêu → càng đẩy lợi suất xuống, và ngược lại khi lãi suất tăng. Hành vi tập thể này có thể khuếch đại biến động lãi suất ([[yield-curve]]).`,
  professional: `Nhà quản lý trái phiếu coi độ lồi là một tài sản có giá: họ có thể **bán độ lồi** (mua MBS, trái phiếu callable để nhận lợi suất cao hơn) hoặc **mua độ lồi** (trái phiếu dài, zero-coupon, quyền chọn). Chiến lược **barbell** (tập trung ở hai đầu kỳ hạn) có độ lồi cao hơn chiến lược **bullet** cùng duration. Nhà giao dịch lãi suất theo dõi dòng phòng hộ độ lồi của thị trường MBS Mỹ khi lãi suất dịch chuyển mạnh.`,
  phrases: [
    '“Chúng tôi đang short convexity.” — danh mục có độ lồi âm, chịu thiệt khi lãi suất biến động mạnh.',
    '“Dòng phòng hộ convexity đang khuếch đại đợt bán tháo.” — nhà đầu tư MBS bán trái phiếu dài để giảm duration.',
    '“Barbell để mua thêm convexity.” — cấu trúc danh mục hưởng lợi từ biến động.'
  ],
  implications: `- **Định giá trái phiếu có quyền chọn** cần mô hình lãi suất và giả định hành vi trả nợ trước.
- **Ngân hàng cho vay lãi cố định có quyền trả trước** đang “bán” độ lồi cho khách hàng.
- **Biến động thị trường:** phòng hộ độ lồi tập thể có thể làm biến động lãi suất lớn hơn.
- **Quản trị rủi ro:** chỉ dùng duration sẽ đánh giá thấp lỗ khi lãi suất biến động lớn với danh mục độ lồi âm.`,
  corporate: `Doanh nghiệp phát hành trái phiếu kèm quyền mua lại trước hạn phải trả lãi cao hơn trái phiếu thường, đổi lại có quyền tái cấp vốn khi lãi suất giảm — tức doanh nghiệp đang “mua” một quyền chọn từ nhà đầu tư. Ngân hàng Việt Nam khi cho vay mua nhà thường thu **phí trả nợ trước hạn** — một cách giảm độ lồi âm cho phía ngân hàng.`,
  vietnam: `Việt Nam chưa có thị trường MBS phát triển, nên độ lồi âm chủ yếu xuất hiện qua (1) quyền trả nợ trước hạn trong hợp đồng vay (thường kèm phí phạt), và (2) trái phiếu doanh nghiệp có điều khoản cho bên phát hành mua lại trước hạn. Nhiều trái phiếu riêng lẻ giai đoạn 2020–2021 còn có điều khoản cho nhà đầu tư quyền bán lại (put) — ngược chiều với độ lồi âm — và chính các cam kết mua lại trước hạn này dồn áp lực thanh khoản lên tổ chức phát hành năm 2022. Đọc và định giá điều khoản quyền chọn là kỹ năng cơ bản khi phân tích trái phiếu doanh nghiệp.`,
  global: `Thị trường MBS của Mỹ (phần lớn được Fannie Mae, Freddie Mac, Ginnie Mae bảo lãnh) có quy mô hàng nghìn tỷ USD và mang độ lồi âm. Nghiên cứu của Fed (Perli & Sack, 2003) xem xét giả thuyết rằng phòng hộ độ lồi của các tổ chức nắm MBS đã khuếch đại biến động lợi suất dài hạn, như trong mùa hè 2003. Khi Fed nắm lượng lớn MBS qua QE, một phần độ lồi âm được “hấp thụ” bởi Fed — tổ chức không phòng hộ.`,
  distinctions: `- **Độ lồi dương vs âm.**
- **Độ lồi vs [[duration]]:** bậc hai vs bậc một.
- **Effective convexity** (dùng mô hình, cho trái phiếu có quyền chọn) **vs convexity phân tích** (cho trái phiếu thường).`,
  critical: `Với thay đổi lợi suất nhỏ, độ lồi có tác động không đáng kể; nó chỉ quan trọng khi biến động lớn. Giá trị độ lồi phụ thuộc biến động lãi suất kỳ vọng — nếu thị trường đã định giá đầy đủ, “mua độ lồi” không miễn phí. Mô hình trả nợ trước của MBS dựa trên hành vi lịch sử của người vay và có thể sai khi điều kiện thay đổi (ví dụ tiêu chuẩn cho vay chặt hơn khiến người vay không tái cấp vốn được).`,
  questions: [
    { q: 'Hai danh mục cùng duration 6 năm: bullet (toàn trái phiếu 6 năm) và barbell (một nửa 1 năm, một nửa khoảng 11 năm). Danh mục nào có độ lồi cao hơn? Khi nào barbell thua bullet?', a: `Barbell có độ lồi cao hơn vì độ lồi tăng nhanh theo kỳ hạn (xấp xỉ theo bình phương), nên phần 11 năm đóng góp nhiều. Barbell thắng khi lãi suất biến động mạnh và song song. Barbell thua khi đường cong đổi hình dạng bất lợi — ví dụ đoạn giữa (6 năm) giảm lợi suất nhiều hơn hai đầu — hoặc khi thị trường yên ả và barbell có lợi suất thấp hơn (đã “trả giá” cho độ lồi).` }
  ],
  sources: ['CFA Institute — Fixed Income: Yield-Based Bond Convexity and Portfolio Properties (CFA Program Curriculum Level I)', 'Tuckman, B. & Serrat, A. — Fixed Income Securities (Wiley)', 'Perli, R. & Sack, B. (2003) — Does Mortgage Hedging Amplify Movements in Long-Term Interest Rates? Federal Reserve Board, FEDS Working Paper']
},
{
  id: 'credit-spread', en: 'Credit Spread', vi: 'Chênh lệch lợi suất tín dụng', short: 'Chênh lệch tín dụng', domain: 'D', cat: 7, level: 2,
  cfa: ['I-FI', 'II-FI'], prereq: ['yield-curve'],
  summary: 'Chênh lệch tín dụng là phần lợi suất người cho vay đòi thêm so với trái phiếu chính phủ cùng kỳ hạn để chấp nhận rủi ro vỡ nợ, rủi ro thanh khoản và sự bất định. Nó là nhiệt kế đo nỗi sợ của thị trường tín dụng.',
  definition: `Chênh lệch tín dụng (credit spread) = lợi suất trái phiếu doanh nghiệp (hoặc chủ thể rủi ro) − lợi suất trái phiếu chính phủ cùng kỳ hạn (hoặc lãi suất swap). Các biến thể: **G-spread, I-spread, Z-spread, OAS** (spread điều chỉnh theo quyền chọn). Về lý thuyết, spread bù cho **tổn thất kỳ vọng** = xác suất vỡ nợ × tỷ lệ tổn thất khi vỡ nợ (1 − tỷ lệ thu hồi), cộng **phần bù rủi ro** và **phần bù thanh khoản**.`,
  intuition: `Bạn cho hai người vay: một công chức thu nhập ổn định và một người đang khởi nghiệp. Với người thứ hai, bạn đòi lãi cao hơn — không chỉ vì xác suất mất tiền cao hơn, mà còn vì nếu cần tiền gấp, bạn khó “bán” lại khoản cho vay đó, và vì bạn không ngủ ngon khi nghĩ về nó.`,
  mechanism: `Spread thay đổi theo:

- **Chu kỳ kinh tế:** suy thoái → xác suất vỡ nợ tăng → spread mở rộng ([[business-cycle]]).
- **Sức khỏe chủ thể:** đòn bẩy, dòng tiền, chất lượng tài sản ([[solvency]], [[financial-leverage]]).
- **Khẩu vị rủi ro và thanh khoản:** khi nhà đầu tư hoảng sợ, phần bù rủi ro và thanh khoản tăng vọt — spread có thể mở rộng vượt xa tổn thất kỳ vọng hợp lý ([[contagion]]).
- **Thông tin bất cân xứng:** khi không phân biệt được tốt – xấu, spread của cả nhóm tăng ([[adverse-selection]]).
- **[[sovereign-risk|Rủi ro quốc gia]]:** doanh nghiệp khó vay rẻ hơn chính phủ nước mình (“trần chủ quyền”).
- **Cung – cầu:** lượng phát hành mới, dòng tiền vào quỹ trái phiếu, NHTW mua trái phiếu doanh nghiệp.

Spread tác động ngược lại nền kinh tế: spread rộng → [[cost-of-capital|chi phí vốn]] tăng → doanh nghiệp đòn bẩy cao khó đảo nợ → vỡ nợ tăng → spread rộng thêm.`,
  professional: `Nhà phân tích tín dụng đánh giá spread có “xứng đáng” không bằng cách so tổn thất kỳ vọng với mức bù. Nhà đầu tư đọc **spread trái phiếu lợi suất cao** (high yield) như chỉ báo sớm về căng thẳng tài chính. Ngân hàng định giá khoản vay theo spread thị trường của doanh nghiệp tương đương. Nhà kinh tế dùng spread như thước đo **điều kiện tài chính** — Fed theo dõi sát khi ra quyết định.`,
  phrases: [
    '“Spread đang được định giá cho sự hoàn hảo (priced for perfection).” — quá hẹp, không đủ bù rủi ro nếu kinh tế xấu đi.',
    '“Spread nới rộng 200 điểm cơ bản trong một tuần.” — thị trường tín dụng hoảng loạn.',
    '“Fallen angel.” — trái phiếu bị hạ từ hạng đầu tư xuống hạng đầu cơ, bị nhiều quỹ buộc phải bán.'
  ],
  implications: `- **Chi phí vay** và khả năng tái cấp vốn của doanh nghiệp.
- **Định giá cổ phiếu:** spread rộng thường đi kèm cổ phiếu giảm (cùng phản ánh rủi ro).
- **Lợi nhuận ngân hàng và quỹ** nắm trái phiếu doanh nghiệp.
- **Tín hiệu vĩ mô:** spread mở rộng thường đi trước suy thoái.`,
  corporate: `Một doanh nghiệp bất động sản phát hành trái phiếu lợi suất 12% khi trái phiếu chính phủ cùng kỳ hạn khoảng 3% — spread 9 điểm phần trăm. Với xác suất vỡ nợ hằng năm 5% và tỷ lệ thu hồi 40%, tổn thất kỳ vọng khoảng 3%/năm; 6% còn lại bù cho thanh khoản kém và bất định. Đó là bù đắp hợp lý, hay dấu hiệu thị trường biết điều gì đó? *(Ví dụ giả định)*`,
  vietnam: `Giai đoạn 2020–2021, nhiều đợt phát hành trái phiếu doanh nghiệp riêng lẻ có lãi suất danh nghĩa cao hơn đáng kể lãi suất tiết kiệm, được bán rộng rãi cho nhà đầu tư cá nhân nhưng thiếu xếp hạng tín nhiệm và thông tin chuẩn hóa — spread không được hình thành qua một thị trường thứ cấp minh bạch. Khi rủi ro lộ diện năm 2022, thị trường không có cơ chế định giá lại dần dần mà đóng băng (xem [[case-vn-bond-2022]]). Các quy định sau đó — Nghị định 65/2022, Nghị định 08/2023, hệ thống giao dịch trái phiếu riêng lẻ tại HNX vận hành từ 19/7/2023 — nhằm tạo nền tảng cho việc định giá rủi ro tín dụng minh bạch hơn.`,
  global: `Tháng 3/2020, spread trái phiếu doanh nghiệp Mỹ nới rộng mạnh chỉ trong vài tuần; ngày 23/3/2020 Fed lần đầu công bố mua trái phiếu doanh nghiệp — spread thu hẹp nhanh ngay cả trước khi Fed mua nhiều, cho thấy sức mạnh tín hiệu của “người mua cuối cùng”. Trong khủng hoảng 2008, spread trái phiếu lợi suất cao của Mỹ từng vượt khoảng 20 điểm phần trăm (cuối 2008).`,
  distinctions: `- **Spread vs lợi suất:** lợi suất cao có thể do lãi suất phi rủi ro cao, không nhất thiết do rủi ro tín dụng.
- **Rủi ro vỡ nợ vs rủi ro hạ hạng vs rủi ro spread:** giá trái phiếu có thể giảm mạnh dù chưa vỡ nợ.
- **Spread trái phiếu vs spread CDS:** cùng đo rủi ro tín dụng qua hai thị trường; chênh lệch giữa chúng gọi là basis.`,
  critical: `**Câu đố chênh lệch tín dụng** (credit spread puzzle): spread lịch sử của trái phiếu hạng đầu tư thường cao hơn nhiều so với tổn thất vỡ nợ thực tế — phần lớn spread bù cho rủi ro hệ thống, thanh khoản và thuế (Elton và cộng sự, 2001). Hệ quả: suy xác suất vỡ nợ trực tiếp từ spread có thể phóng đại rủi ro. Ngược lại, thời kỳ thanh khoản dồi dào có thể nén spread xuống dưới mức hợp lý — “tìm kiếm lợi suất” tạo ra rủi ro.`,
  questions: [
    { q: 'Spread trái phiếu của một doanh nghiệp đột ngột nới rộng mạnh trong khi xếp hạng và kết quả kinh doanh chưa thay đổi. Nêu các giải thích có thể và cách phân biệt chúng.', a: `(1) **Phần bù thanh khoản tăng** (thị trường đóng băng, quỹ bị rút vốn phải bán) — kiểm tra khối lượng giao dịch và chênh lệch giá mua – bán; (2) **phần bù rủi ro chung tăng** (sợ suy thoái) — spread cả thị trường cùng tăng; (3) **lây lan / lựa chọn bất lợi** — các doanh nghiệp cùng ngành bị nghi ngờ; (4) **thông tin riêng chưa công bố** — spread riêng tăng mạnh hơn ngành, CDS tăng trước; (5) **rủi ro chủ quyền tăng**. Phân biệt bằng cách so spread riêng với chỉ số ngành và thị trường.` }
  ],
  sources: ['CFA Institute — Fixed Income: Credit Analysis Models; Credit Default Swaps (CFA Program Curriculum Level II)', 'Elton, E., Gruber, M., Agrawal, D. & Mann, C. (2001) — Explaining the Rate Spread on Corporate Bonds. Journal of Finance', 'Federal Reserve — Thông cáo ngày 23/3/2020 về các biện pháp hỗ trợ thị trường tín dụng', 'Sở Giao dịch Chứng khoán Hà Nội — Hệ thống giao dịch trái phiếu doanh nghiệp riêng lẻ']
},
{
  id: 'equity-valuation', en: 'Equity Valuation (DCF & Multiples)', vi: 'Định giá cổ phiếu (chiết khấu dòng tiền & bội số)', short: 'Định giá cổ phiếu', domain: 'D', cat: 6, level: 2,
  cfa: ['I-EQ', 'II-EQ'], prereq: ['free-cash-flow', 'cost-of-capital'],
  summary: 'Giá trị của một cổ phiếu là giá trị hiện tại của dòng tiền mà nó sẽ mang lại cho cổ đông. Mọi bội số như P/E chỉ là cách viết tắt của phép chiết khấu đó — kèm các giả định ẩn về tăng trưởng, rủi ro và ROIC.',
  definition: `**Định giá tuyệt đối:** chiết khấu dòng tiền (DCF — FCFF chiết khấu bằng WACC; FCFE hoặc cổ tức chiết khấu bằng chi phí vốn chủ), mô hình thu nhập thặng dư. **Định giá tương đối:** bội số P/E, P/B, EV/EBITDA, EV/Doanh thu so với doanh nghiệp tương đương hoặc với lịch sử. Mô hình tăng trưởng đều (Gordon):
= Giá trị = Dòng tiền năm tới / (Chi phí vốn − Tăng trưởng dài hạn)
Bội số P/E hợp lý ẩn chứa: P/E ≈ (1 − g/ROE) / (r − g) — tức P/E phụ thuộc ROE, tăng trưởng và chi phí vốn.`,
  intuition: `Một cây ăn quả cho thu hoạch 10 triệu đồng mỗi năm, tăng 3%/năm. Nếu bạn đòi lợi nhuận 10%/năm cho việc sở hữu cây (rủi ro sâu bệnh, thời tiết), giá trị cái cây ≈ 10 / (10% − 3%) ≈ 143 triệu đồng. Nếu lãi suất ngân hàng tăng và bạn đòi 12%, giá trị chỉ còn ≈ 111 triệu — dù cái cây không có gì thay đổi. *(Ví dụ giả định)*`,
  mechanism: `Ba đòn bẩy của giá trị:

1. **Dòng tiền:** quy mô và chất lượng ([[free-cash-flow]], [[earnings-quality]]).
2. **Tăng trưởng và hiệu quả tái đầu tư:** tăng trưởng chỉ tạo giá trị khi [[roic]] > chi phí vốn; tăng trưởng với ROIC thấp có thể làm giảm giá trị.
3. **Rủi ro và thời gian:** [[cost-of-capital|chi phí vốn]] — chịu tác động của lãi suất phi rủi ro, phần bù rủi ro vốn chủ, rủi ro quốc gia.

Mẫu số (r − g) giải thích vì sao định giá rất nhạy: khi r gần g, thay đổi nhỏ của lãi suất hoặc giả định tăng trưởng làm giá trị đổi lớn. Cổ phiếu tăng trưởng có phần lớn giá trị nằm xa trong tương lai — “duration” dài — nên nhạy với lãi suất hơn ([[duration]]).

**Giá thị trường** = giá trị nội tại theo đánh giá của thị trường **cộng** tâm lý, dòng tiền, thanh khoản. Khoảng cách giữa giá và giá trị là cơ hội — hoặc cái bẫy.`,
  professional: `Nhà phân tích chuyên nghiệp dùng DCF để hiểu **giả định ngầm** trong giá thị trường (reverse DCF: giá hiện tại đang ngầm định tăng trưởng bao nhiêu?) hơn là để tìm “con số đúng”. Họ dùng bội số để kiểm tra chéo và luôn hỏi vì sao một công ty xứng đáng bội số cao hơn đối thủ (ROIC, tăng trưởng, rủi ro). Nhà quản lý quỹ đề cao **biên an toàn** (margin of safety): chỉ mua khi giá thấp hơn đáng kể giá trị ước tính để bù sai số.`,
  phrases: [
    '“Giá hiện tại đang ngầm định tăng trưởng 20%/năm trong 10 năm.” — reverse DCF cho thấy kỳ vọng quá cao.',
    '“Đây là mở rộng bội số (multiple expansion) chứ không phải tăng lợi nhuận.” — giá tăng vì nhà đầu tư trả nhiều hơn cho mỗi đồng lợi nhuận.',
    '“Rẻ có lý do (value trap).” — bội số thấp vì lợi nhuận sắp giảm hoặc ROIC thấp.'
  ],
  implications: `- **Lãi suất tăng → định giá giảm**, đặc biệt với cổ phiếu tăng trưởng.
- **Phân bổ vốn doanh nghiệp:** khi cổ phiếu bị định giá cao thì phát hành; khi định giá thấp thì mua lại ([[capital-allocation]]).
- **Dòng vốn quốc tế:** định giá hấp dẫn có thể thu hút vốn ngoại, tùy điều kiện ([[capital-account]]).
- **Bong bóng:** khi giá tách rời mọi giả định dòng tiền hợp lý ([[asset-bubble]]).`,
  corporate: `Trong một thương vụ M&A, bên bán dùng bội số EV/EBITDA của các thương vụ gần nhất (ở đỉnh thị trường) để đòi giá cao; bên mua dùng DCF với chi phí vốn hiện tại và ra kết quả thấp hơn 30%. Đàm phán thực chất là tranh luận về giả định tăng trưởng, hiệp lực và chi phí vốn. Ngân hàng tư vấn thường trình bày “biểu đồ sân bóng” (football field) — khoảng giá trị từ nhiều phương pháp. *(Ví dụ giả định)*`,
  vietnam: `Định giá cổ phiếu ở Việt Nam có vài đặc thù: (1) nhà đầu tư cá nhân chiếm phần lớn giá trị giao dịch, nên tâm lý và dòng tiền ký quỹ (margin) tác động mạnh đến bội số ngắn hạn; (2) nhiều doanh nghiệp có lợi nhuận bất thường (bán dự án, đánh giá lại khoản đầu tư) làm P/E méo mó; (3) nhà đầu tư nước ngoài phải cộng phần bù rủi ro quốc gia và tỷ giá; (4) cổ phiếu hết room ngoại có thể được giao dịch thỏa thuận với giá chênh (premium) giữa các nhà đầu tư nước ngoài; (5) cổ tức bằng cổ phiếu đòi hỏi điều chỉnh số liệu lịch sử. VN-Index giảm khoảng 40% từ đỉnh đầu năm 2022 đến đáy tháng 11/2022 (dữ liệu HOSE) khi lãi suất tăng, margin bị siết và thị trường trái phiếu khủng hoảng — minh họa tác động của chi phí vốn và thanh khoản lên định giá.`,
  global: `Bong bóng dot-com là ví dụ định giá tách rời dòng tiền: chỉ số Nasdaq Composite giảm khoảng 78% từ đỉnh tháng 3/2000 đến đáy tháng 10/2002. Năm 2022, khi Fed tăng lãi suất, cổ phiếu công nghệ tăng trưởng chưa có lãi giảm mạnh hơn nhiều so với cổ phiếu giá trị — đúng logic “duration vốn chủ”. Ngược lại, Nvidia giai đoạn 2023–2024 tăng giá rất mạnh nhưng đi kèm tăng trưởng lợi nhuận thực tế rất lớn từ nhu cầu chip AI — giá tăng mạnh không đồng nghĩa với bong bóng nếu dòng tiền theo kịp.`,
  distinctions: `- **Giá vs giá trị:** thị trường quyết định giá; nhà đầu tư ước tính giá trị.
- **Định giá tuyệt đối vs tương đối:** DCF có thể sai do giả định; bội số có thể sai do cả nhóm so sánh bị định giá sai.
- **P/E vs EV/EBITDA:** P/E chịu ảnh hưởng của cấu trúc vốn; EV/EBITDA trung lập hơn với đòn bẩy nhưng bỏ qua Capex và thuế.
- **Giá trị doanh nghiệp (EV) vs giá trị vốn chủ:** EV = vốn hóa + nợ ròng (+ lợi ích cổ đông thiểu số…).`,
  critical: `DCF rất nhạy với giá trị cuối kỳ — thường chiếm phần lớn tổng giá trị — nên dễ bị “điều chỉnh” để ra kết quả mong muốn. Giả thuyết thị trường hiệu quả (Fama) cho rằng giá đã phản ánh thông tin công khai; tài chính hành vi (Shiller, 1981) chỉ ra giá cổ phiếu biến động quá mức so với cổ tức. Nhà đầu tư thực tế đứng giữa: thị trường đủ hiệu quả để việc vượt trội là khó, nhưng không hoàn hảo ở những thời điểm cực đoan.`,
  questions: [
    { q: 'Hai công ty cùng P/E 15. A có ROE 25%, tăng trưởng 8%. B có ROE 10%, tăng trưởng 8%. Chi phí vốn chủ của cả hai là 11%. Công ty nào thực sự rẻ hơn? Giải thích bằng công thức P/E hợp lý.', a: `P/E hợp lý ≈ (1 − g/ROE)/(r − g). A: (1 − 0,08/0,25)/(0,11 − 0,08) = 0,68/0,03 ≈ 22,7. B: (1 − 0,08/0,10)/0,03 = 0,20/0,03 ≈ 6,7. Ở P/E 15, **A đang rẻ, B đang đắt**. B phải giữ lại 80% lợi nhuận để tăng 8% với ROE chỉ nhỉnh hơn chi phí vốn — tăng trưởng gần như không tạo giá trị. Cùng P/E không có nghĩa cùng mức đắt rẻ.` }
  ],
  sources: ['CFA Institute — Equity Valuation (CFA Program Curriculum Level I & II)', 'Damodaran, A. — Investment Valuation (Wiley)', 'Koller, Goedhart & Wessels — Valuation (McKinsey & Company)', 'Shiller, R. (1981) — Do Stock Prices Move Too Much to be Justified by Subsequent Changes in Dividends? American Economic Review', 'Sở Giao dịch Chứng khoán TP.HCM (HOSE) — dữ liệu VN-Index']
},
{
  id: 'asset-bubble', en: 'Asset Bubbles & the Minsky Cycle', vi: 'Bong bóng tài sản & chu kỳ Minsky', short: 'Bong bóng tài sản', domain: 'D', cat: 13, level: 3,
  cfa: ['I-PM'], prereq: ['money-creation', 'financial-leverage'],
  summary: 'Bong bóng là khi giá tài sản tăng vượt xa giá trị dựa trên dòng tiền, được đẩy bởi kỳ vọng giá còn tăng nữa và thường được tài trợ bằng nợ. Bong bóng không đáng sợ nhất lúc phình to — mà lúc vỡ, khi nợ còn nguyên còn tài sản đã mất giá.',
  definition: `Bong bóng tài sản (asset bubble) là tình trạng giá tài sản tăng nhanh, kéo dài và vượt xa giá trị cơ bản, chủ yếu do kỳ vọng tăng giá tự củng cố. Hyman Minsky mô tả **giả thuyết bất ổn tài chính**: ổn định kéo dài khuyến khích rủi ro, đưa nền kinh tế qua ba kiểu tài trợ — **phòng hộ** (dòng tiền trả được cả gốc lẫn lãi), **đầu cơ** (chỉ trả được lãi, phải đảo gốc), **Ponzi** (không trả nổi lãi, phải dựa vào giá tài sản tăng hoặc vay thêm). **Khoảnh khắc Minsky** là lúc tài trợ Ponzi sụp đổ, buộc bán tháo.`,
  intuition: `Năm đầu, một khu đất tăng giá vì có đường mới — hợp lý. Năm thứ hai, người ta mua vì thấy hàng xóm lãi lớn. Năm thứ ba, ngân hàng cho vay dễ vì “đất không bao giờ giảm giá”, người mua chỉ cần trả trước 30%. Năm thứ tư, không ai quan tâm đất cho thuê được bao nhiêu — chỉ quan tâm bán lại được bao nhiêu. Khi người mua mới cạn, giá không cần giảm nhiều để hàng loạt người vay 70% rơi vào khó khăn.`,
  mechanism: `Theo Kindleberger (*Manias, Panics, and Crashes*), bong bóng thường đi qua: **cú hích** (công nghệ mới, cải cách, lãi suất giảm) → **bùng nổ** (tín dụng mở rộng, giá tăng) → **hưng phấn** (đầu cơ, “lần này khác”) → **chốt lời** (người trong cuộc bán ra) → **hoảng loạn** (bán tháo, sụp đổ).

Động cơ tự củng cố:

- **Vòng tín dụng – tài sản đảm bảo:** giá tăng → tài sản đảm bảo tăng → vay thêm → mua thêm ([[money-creation]], [[financial-leverage]]).
- **Kỳ vọng ngoại suy:** dự báo tương lai bằng quá khứ gần.
- **Hành vi bầy đàn** và tâm lý sợ bỏ lỡ (FOMO).
- **Động cơ của trung gian:** phí môi giới, thưởng theo doanh số ([[moral-hazard]]).
- **Bảo lãnh ngầm** của nhà nước hoặc NHTW.

Khi vỡ: giá giảm → tài sản đảm bảo mất giá → gọi ký quỹ, bán tháo → giá giảm thêm → nợ xấu ngân hàng ([[solvency]]) → tín dụng co lại → **suy thoái bảng cân đối** ([[business-cycle]]).`,
  professional: `Chuyên gia không cố “bắt đỉnh” mà theo dõi dấu hiệu tích tụ: tín dụng vào tài sản tăng vượt xa thu nhập; tỷ lệ giá nhà/thu nhập và giá/tiền thuê cao bất thường; tỷ trọng người mua đầu cơ; sản phẩm tài chính mới phức tạp; và câu chuyện “lần này khác”. Một câu nói thường được gán cho Keynes nhắc rằng thị trường có thể phi lý lâu hơn khả năng bạn trụ vững — vì vậy bán khống bong bóng rất nguy hiểm.`,
  phrases: [
    '“Lần này khác (This time is different).” — bốn chữ đắt giá nhất trong tài chính, theo Reinhart & Rogoff.',
    '“Khoảnh khắc Minsky.” — lúc thị trường nhận ra nợ không thể trả bằng dòng tiền và đồng loạt bán.',
    '“Lợi suất cho thuê thấp hơn lãi vay — chỉ sống nhờ kỳ vọng tăng giá.” — dấu hiệu tài trợ đầu cơ/Ponzi trong bất động sản.'
  ],
  implications: `- **Khủng hoảng ngân hàng** khi bong bóng tài trợ bằng nợ vỡ ([[systemic-risk]]).
- **Suy thoái kéo dài** vì hộ gia đình và doanh nghiệp dồn sức trả nợ.
- **Phân bổ vốn sai** — đầu tư quá mức vào khu vực bong bóng ([[capital-allocation]]).
- **Bất bình đẳng** — người vào sớm và thoát sớm hưởng lợi; người vào muộn chịu lỗ.`,
  corporate: `Một doanh nghiệp sản xuất có dòng tiền tốt dùng tiền và vay thêm để “đầu tư” bất động sản ở đỉnh bùng nổ, vì lợi nhuận ngắn hạn cao hơn kinh doanh chính. Khi thị trường đảo chiều, lỗ bất động sản và gánh nặng nợ kéo cả mảng kinh doanh lõi vào khó khăn — kịch bản lặp lại ở nhiều quốc gia sau mỗi bong bóng.`,
  vietnam: `Việt Nam đã trải qua bong bóng chứng khoán – bất động sản 2006–2007: VN-Index lên đỉnh khoảng 1.170 điểm (3/2007) rồi giảm còn khoảng 235 điểm (2/2009) (dữ liệu HOSE), đi cùng tín dụng tăng rất nhanh và bất động sản sốt nóng. Chu kỳ 2020–2022 có đặc điểm mới: vốn vào bất động sản đi qua kênh trái phiếu doanh nghiệp và nhà đầu tư cá nhân; các “cơn sốt đất” ở nhiều địa phương gắn với thông tin quy hoạch; tỷ lệ giá nhà/thu nhập ở các đô thị lớn được nhiều nghiên cứu đánh giá là rất cao so với khu vực. Khi lãi suất tăng và kênh vốn bị siết năm 2022, thanh khoản bất động sản gần như biến mất (xem [[case-vn-bond-2022]]).`,
  global: `Bong bóng bất động sản – chứng khoán Nhật cuối thập niên 1980 (chỉ số Nikkei 225 đóng cửa đỉnh 38.915,87 điểm ngày 29/12/1989 và chỉ vượt lại mức này vào tháng 2/2024) để lại hậu quả hàng thập kỷ (xem [[case-japan-lost-decades]]). Bong bóng nhà ở Mỹ 2000–2006 tài trợ bằng nợ dưới chuẩn dẫn tới khủng hoảng toàn cầu 2008 (xem [[case-gfc-2008]]). Bong bóng dot-com năm 2000 vỡ mà ít gây khủng hoảng ngân hàng vì chủ yếu được tài trợ bằng vốn cổ phần — cho thấy **đòn bẩy** quyết định mức độ tàn phá.`,
  distinctions: `- **Bong bóng vs tăng giá do cơ bản:** giá tăng theo dòng tiền và năng suất không phải bong bóng.
- **Bong bóng tài trợ bằng nợ vs bằng vốn cổ phần:** cái trước nguy hiểm hơn nhiều cho hệ thống.
- **Lạm phát giá tài sản vs [[inflation|lạm phát giá tiêu dùng]].**`,
  critical: `Nhận diện bong bóng **trước khi** vỡ cực kỳ khó: Fama cho rằng chữ “bong bóng” thường chỉ được dùng sau khi giá đã giảm; Shiller phản bác bằng bằng chứng giá biến động quá mức. Tranh luận chính sách: NHTW có nên tăng lãi suất để chặn bong bóng (“lean against the wind”) không — Ngân hàng Trung ương Thụy Điển thử làm vậy giai đoạn 2010–2011 và bị phê phán vì góp phần gây giảm phát. Công cụ an toàn vĩ mô (giới hạn LTV, DTI) thường được xem là phù hợp hơn lãi suất.`,
  questions: [
    { q: 'Giá căn hộ ở một thành phố tăng 25%/năm suốt ba năm. Thiết kế bộ năm chỉ báo để đánh giá đây là tăng giá do cơ bản hay bong bóng, và giải thích ý nghĩa từng chỉ báo.', a: `(1) **Giá/thu nhập hộ gia đình** và tốc độ tăng thu nhập — khả năng chi trả; (2) **giá/tiền thuê** (lợi suất cho thuê so với lãi vay) — có được dòng tiền hỗ trợ không; (3) **tăng trưởng tín dụng bất động sản và tỷ lệ LTV** — mức đòn bẩy; (4) **tỷ trọng người mua đầu tư/đầu cơ, tỷ lệ căn bỏ trống** — cầu thực hay cầu đầu cơ; (5) **nguồn cung mới và thời gian hấp thụ** — cân đối cung cầu. Bong bóng là khi giá tách khỏi thu nhập và tiền thuê, đồng thời được tài trợ bằng nợ ngày càng tăng.` }
  ],
  sources: ['Minsky, H. (1986) — Stabilizing an Unstable Economy. Yale University Press', 'Kindleberger, C. & Aliber, R. — Manias, Panics, and Crashes (Palgrave Macmillan)', 'Reinhart, C. & Rogoff, K. (2009) — This Time Is Different. Princeton University Press', 'Shiller, R. — Irrational Exuberance (Princeton University Press)', 'HOSE — dữ liệu lịch sử VN-Index; Nikkei Inc. — dữ liệu chỉ số Nikkei 225']
},
{
  id: 'contagion', en: 'Financial Contagion', vi: 'Lây lan tài chính', domain: 'D', cat: 13, level: 2,
  cfa: ['III-AA'], prereq: ['liquidity-risk'],
  summary: 'Lây lan là khi cú sốc ở một thị trường, tổ chức hay quốc gia lan sang những nơi khác mạnh hơn mức các mối liên hệ cơ bản giải thích được. Nỗi sợ di chuyển nhanh hơn số liệu.',
  definition: `Lây lan tài chính (financial contagion) là sự truyền dẫn cú sốc giữa các thị trường, tổ chức hoặc quốc gia, thường thể hiện qua sự gia tăng đột biến của tương quan và đồng biến động trong khủng hoảng. Forbes & Rigobon (2002) phân biệt **lây lan thực sự** (tương quan tăng vọt vượt mức bình thường) với **phụ thuộc lẫn nhau** (interdependence — tương quan vốn đã cao do liên kết kinh tế).`,
  intuition: `Một nhà hàng trong khu phố bị phát hiện dùng thực phẩm bẩn. Hôm sau, khách tránh luôn các nhà hàng khác cùng phố dù họ sạch sẽ — vì khách không biết ai sạch ai bẩn, và tránh tất cả là lựa chọn an toàn nhất cho từng người.`,
  mechanism: `Các kênh lây lan:

1. **Kênh cơ bản:** thương mại (nước A suy thoái → giảm nhập khẩu từ B), liên kết tài chính (ngân hàng nước B cho A vay), chuỗi cung ứng.
2. **Kênh bảng cân đối của nhà đầu tư chung:** một quỹ lỗ ở thị trường A phải bán tài sản ở thị trường B để đáp ứng yêu cầu rút vốn hoặc ký quỹ ([[liquidity-risk]]).
3. **Kênh thông tin, tái định giá rủi ro:** khủng hoảng ở A khiến nhà đầu tư “thức tỉnh” về rủi ro tương tự ở B ([[adverse-selection]]).
4. **Kênh tâm lý, bầy đàn:** rút vốn đồng loạt khỏi cả nhóm tài sản “giống nhau” (thị trường mới nổi, ngân hàng tầm trung).
5. **Kênh đối tác:** đổ vỡ của một bên trong chuỗi hợp đồng (phái sinh, liên ngân hàng) gây lỗ cho các bên khác.`,
  professional: `Nhà quản lý danh mục biết **đa dạng hóa thất bại trong khủng hoảng** khi tương quan tăng vọt, nên họ kiểm tra danh mục theo kịch bản căng thẳng thay vì chỉ theo tương quan lịch sử. Nhà hoạch định chính sách tìm cách **ngắt mạch lây lan** sớm: bảo lãnh, cho vay thanh khoản, hạn mức hoán đổi tiền tệ giữa các NHTW. Nhà phân tích thị trường mới nổi phân biệt nước bị lây vì yếu kém thật với nước bị bán oan — nơi tạo ra cơ hội.`,
  phrases: [
    '“Bán những gì bán được, không phải những gì muốn bán.” — nhà đầu tư thiếu thanh khoản bán cả tài sản tốt, làm lây lan.',
    '“Đây là đợt bán tháo không phân biệt (indiscriminate selling).” — thị trường chưa phân biệt mạnh – yếu.',
    '“Khoanh vùng (ring-fencing).” — cô lập tổ chức hoặc thị trường gặp sự cố để ngăn lan rộng.'
  ],
  implications: `- **[[credit-spread|Chênh lệch tín dụng]]** nới rộng đồng loạt.
- **[[capital-flight|Tháo chạy vốn]]** khỏi các nền kinh tế bị xem là “giống” nơi khủng hoảng.
- **Rủi ro hệ thống** gia tăng ([[systemic-risk]]).
- **Cơ hội đầu tư** khi tài sản tốt bị bán tháo vì lý do không liên quan.`,
  corporate: `Sau khi một ngân hàng tầm trung sụp đổ, các doanh nghiệp có tiền gửi vượt hạn mức bảo hiểm ở những ngân hàng tầm trung khác cũng chuyển tiền sang ngân hàng lớn — dù ngân hàng của họ khỏe mạnh. Từng giám đốc tài chính hành động hợp lý với rủi ro của mình, nhưng tập thể tạo ra lây lan.`,
  vietnam: `Năm 2022, khủng hoảng niềm tin bắt đầu từ một vài tổ chức phát hành trái phiếu (Tân Hoàng Minh, Vạn Thịnh Phát) đã lan ra toàn bộ thị trường trái phiếu doanh nghiệp, sang các doanh nghiệp bất động sản khác, sang cổ phiếu ngành bất động sản – chứng khoán – ngân hàng, và có lúc sang tâm lý người gửi tiền ở một số ngân hàng nhỏ — dù mức độ liên quan cơ bản rất khác nhau. Ngược lại, khủng hoảng châu Á 1997 ít lây trực tiếp sang Việt Nam vì tài khoản vốn còn đóng và thị trường tài chính chưa liên thông (xem [[case-asia-1997]]).`,
  global: `Khủng hoảng châu Á 1997 bắt đầu từ Thái Lan rồi lan sang Indonesia, Malaysia, Philippines, Hàn Quốc; năm 1998 lan tiếp sang Nga và gián tiếp góp phần làm sụp đổ quỹ phòng hộ LTCM ở Mỹ — minh họa kênh nhà đầu tư chung. Khủng hoảng nợ châu Âu lây từ Hy Lạp sang Ireland, Bồ Đào Nha, rồi đe dọa Tây Ban Nha và Ý cho đến khi Chủ tịch ECB Mario Draghi tuyên bố sẽ làm “bất cứ điều gì cần thiết” (26/7/2012) (xem [[case-euro-crisis]]). Năm 2023, sự sụp đổ của SVB nhanh chóng lan sang Signature Bank, First Republic và góp phần làm Credit Suisse mất niềm tin.`,
  distinctions: `- **Lây lan vs phụ thuộc lẫn nhau:** lây lan là tương quan tăng vượt mức bình thường trong khủng hoảng.
- **Lây lan vs cú sốc chung:** hai thị trường cùng giảm vì cùng một nguyên nhân (Fed tăng lãi suất) không phải lây lan.
- **Lây lan vs [[systemic-risk|rủi ro hệ thống]]:** cơ chế vs trạng thái tổng thể.`,
  critical: `Đo lường lây lan có vấn đề thống kê: tương quan tự nhiên tăng khi biến động tăng — Forbes & Rigobon chỉ ra sau khi điều chỉnh, nhiều “lây lan” thực ra là phụ thuộc lẫn nhau sẵn có. Về chính sách, can thiệp ngăn lây lan có thể tạo rủi ro đạo đức. Một số nhà kinh tế cho rằng “lây lan” đôi khi chỉ là thị trường định giá lại đúng những rủi ro đã bị bỏ qua — tức kỷ luật thị trường đến muộn.`,
  questions: [
    { q: 'Khi một nước mới nổi lớn khủng hoảng tiền tệ, đặc điểm nào khiến một nước khác dễ bị lây lan? Áp dụng để đánh giá mức độ tổn thương của Việt Nam.', a: `**Dễ bị lây:** thâm hụt vãng lai lớn, phụ thuộc vốn gián tiếp ngắn hạn, nợ ngoại tệ ngắn hạn cao so với dự trữ, cùng nhóm nhà đầu tư/chỉ số, liên kết thương mại – ngân hàng trực tiếp, chế độ tỷ giá cứng nhắc, ngân hàng yếu. **Việt Nam:** có thặng dư thương mại, FDI chiếm ưu thế, kiểm soát vốn gián tiếp và vay ngắn hạn nước ngoài; điểm cần theo dõi là dự trữ ngoại hối so với nhu cầu và tâm lý đô la hóa/vàng hóa; thị trường chứng khoán có thể chịu tác động qua dòng vốn ngoại và tâm lý.` }
  ],
  sources: ['Forbes, K. & Rigobon, R. (2002) — No Contagion, Only Interdependence: Measuring Stock Market Comovements. Journal of Finance', 'Kaminsky, G., Reinhart, C. & Végh, C. (2003) — The Unholy Trinity of Financial Contagion. Journal of Economic Perspectives', 'European Central Bank — Phát biểu của Mario Draghi tại Global Investment Conference, London, 26/7/2012', 'Lowenstein, R. (2000) — When Genius Failed: The Rise and Fall of Long-Term Capital Management']
}
]);

Atlas.add('concepts', [
  {
    id: 'asset-allocation', en: 'Strategic Asset Allocation', vi: 'Phân bổ tài sản chiến lược', short: 'Phân bổ tài sản', domain: 'D', cat: 9, level: 2,
    prereq: ['yield-curve', 'equity-valuation'], cfa: ['I-PM', 'II-PM', 'III-AA', 'III-PC', 'III-PMP', 'III-PW'],
    summary: 'Chọn mức phơi nhiễm dài hạn với từng nhóm tài sản theo nghĩa vụ, mục tiêu và khả năng chịu lỗ của nhà đầu tư.',
    definition: 'Phân bổ tài sản chiến lược (SAA) là tỷ trọng mục tiêu dài hạn theo nhóm tài sản hoặc nguồn rủi ro, đi kèm biên tái cân bằng và chuẩn đo hiệu quả. Tỷ trọng xuất phát từ mục tiêu, nghĩa vụ và ràng buộc của nhà đầu tư.',
    intuition: 'Một gia đình có tiền đóng học phí sớm và tiền dành cho hưu trí. Hai phần có thể cùng nằm trong một danh mục, nhưng cần kỳ hạn và mức chịu biến động khác nhau.',
    mechanism: 'Xác định dòng chi, đồng tiền và chân trời. Sau đó xem cổ phiếu, trái phiếu, tiền mặt, tài sản tư nhân phản ứng thế nào khi tăng trưởng, lạm phát và lãi suất thay đổi. SAA chuyển các giả định đó thành phơi nhiễm có thể kiểm soát và quy tắc tái cân bằng.',
    professional: 'Hội đồng đầu tư đặt hạn mức thanh khoản và lỗ có thể chịu trước khi tối ưu tỷ trọng. Nhà quản lý thử kịch bản cổ phiếu và trái phiếu cùng giảm, cộng nhu cầu ký quỹ từ các giao dịch phòng hộ.',
    phrases: ['“Đo lỗ theo nghĩa vụ, rồi mới so với chuẩn thị trường.” — quỹ có thể vượt chỉ số mà vẫn thiếu tiền trả quyền lợi.'],
    implications: 'Mức nắm giữ tài sản kém thanh khoản cao làm giảm khả năng tái cân bằng trong khủng hoảng. Nắm giữ tiền quá lớn làm tăng nguy cơ không đạt mục tiêu sức mua dài hạn.',
    corporate: 'Quỹ hưu trí của doanh nghiệp có nghĩa vụ dài hạn nên xem khả năng khớp kỳ hạn, nhưng giữ tài sản thanh khoản cho chi trả gần. So sánh duration của tài sản với độ nhạy của nghĩa vụ.',
    vietnam: 'Danh mục của một doanh nghiệp bảo hiểm Việt Nam cần đặt dòng bồi thường và nghĩa vụ VND cạnh khả năng mua trái phiếu theo đúng kỳ hạn. Đường cong tại HNX là dữ liệu khởi đầu, còn thanh khoản thứ cấp cần được đánh giá riêng.',
    global: 'Quỹ hưu trí Chính phủ Na Uy công bố chỉ số tham chiếu và cơ chế quản trị danh mục. Dùng trường hợp này để hỏi vì sao một quỹ quốc gia dài hạn chịu được rủi ro khác quỹ đang chi trả quyền lợi ngắn hạn.',
    distinctions: 'Phân bổ chiến lược định mức rủi ro dài hạn. Phân bổ chiến thuật thay đổi vị thế ngắn hạn quanh chuẩn. Chọn chứng khoán diễn ra trong từng nhóm hoặc khoản phân bổ.',
    critical: 'Tương quan lịch sử có thể đổi theo chế độ lạm phát. Làm thêm bài kiểm tra dòng tiền căng thẳng và sử dụng giả định đặc biệt thận trọng cho tài sản định giá ít thường xuyên.',
    questions: [{ q: 'Danh mục bảo hiểm có nhiều trái phiếu dài hạn và khách bắt đầu rút tiền. Bạn tái cân bằng thế nào trước khi mua thêm cổ phiếu giá rẻ?', a: 'Dự báo dòng rút và tiền mặt, kiểm tra bán hoặc thế chấp trái phiếu, đo lỗ thị giá và hạn mức. Sắp xếp thanh khoản và duy trì đủ vốn trước khi tăng tài sản rủi ro.' }],
    sources: ['[CFA Institute, khung năng lực 2027](https://www.cfainstitute.org/programs/cfa-program/candidate-resources/cbok)', '[Norges Bank Investment Management, danh mục và chiến lược](https://www.nbim.no/en/investments/)']
  },
  {
    id: 'fx-hedging', en: 'Foreign Exchange Hedging', vi: 'Phòng hộ rủi ro tỷ giá', domain: 'D', cat: 11, level: 2,
    prereq: ['exchange-rate', 'liquidity-risk'], cfa: ['I-DER', 'II-DER', 'III-DRM'],
    summary: 'Phòng hộ ngoại hối giúp ổn định dòng tiền theo đồng tiền mục tiêu, đồng thời đưa vào chi phí, yêu cầu tài sản bảo đảm và rủi ro khối lượng.',
    definition: 'Phòng hộ tỷ giá là giảm phơi nhiễm ngoại hối bằng cách khớp thu chi cùng đồng tiền hoặc dùng công cụ như hợp đồng kỳ hạn, quyền chọn và hoán đổi.',
    intuition: 'Bạn đã có hóa đơn cần trả bằng ngoại tệ vào tháng tới. Thỏa thuận giá đổi hôm nay giúp lập ngân sách, dù sau này mua ngoài thị trường có thể rẻ hơn.',
    mechanism: 'Lập lịch thu chi theo đồng tiền và tách phần đã cam kết khỏi phần dự báo. Bù trừ cùng đồng tiền trước, rồi chọn kỳ hạn hoặc quyền chọn cho phần ròng. Kỳ hạn khóa giá nhưng có nghĩa vụ thực hiện; quyền chọn có phí và giữ được một phần lợi ích khi tỷ giá thuận lợi.',
    professional: 'Bộ ngân quỹ theo dõi tỷ lệ phòng hộ, điểm kỳ hạn, dòng tiền ký quỹ và khả năng đối tác thực hiện. Quỹ đầu tư cân nhắc đồng tiền nghĩa vụ, chi phí lăn hợp đồng và tác động lên rủi ro toàn danh mục.',
    phrases: ['“Chỉ khóa phần dòng tiền đã chắc chắn.” — tránh bị dư hợp đồng bán ngoại tệ nếu khách hàng hủy hoặc trả chậm.'],
    implications: 'Dòng tiền vận hành ít biến động hơn, song khoản ký quỹ có thể tạo nhu cầu tiền mặt trước khi khoản thu bù trừ đến hạn. Phòng hộ giao dịch cũng khó loại bỏ thay đổi dài hạn về năng lực cạnh tranh.',
    corporate: 'Nhà xuất khẩu mua nguyên liệu bằng USD và thu USD cuối quý. Nếu tiền phải trả trước tiền nhận, vị thế theo quý nhìn cân bằng nhưng vẫn cần cầu nối thanh khoản hoặc giao dịch hoán đổi.',
    vietnam: 'Trong [[case-vn-monetary-fx-2022]], nhà nhập khẩu thu VND có thể cân nhắc mua USD kỳ hạn cho khoản đã cam kết. Khả năng thực hiện phụ thuộc hợp đồng ngân hàng, kỳ hạn và thanh khoản vào thời điểm giao dịch.',
    global: 'Apple công bố sử dụng các hợp đồng ngoại hối để quản lý một phần phơi nhiễm. [[case-apple]] cho phép đối chiếu rủi ro giao dịch với ảnh hưởng chuyển đổi khi hợp nhất doanh thu.',
    distinctions: 'Phòng hộ tự nhiên khớp nguồn thu và chi. Phòng hộ tài chính dùng hợp đồng. Phơi nhiễm chuyển đổi phát sinh khi hợp nhất báo cáo, trong khi phơi nhiễm giao dịch trực tiếp ảnh hưởng khoản tiền phải trả hoặc nhận.',
    critical: 'Dòng tiền dự báo thay đổi có thể biến phòng hộ thành vị thế ngược. Cần kiểm tra doanh số giảm, chậm giao hàng và chênh lệch kỳ hạn trước khi quyết định tỷ lệ.',
    questions: [{ q: 'Một nhà xuất khẩu bán kỳ hạn toàn bộ USD dự kiến, sau đó mất đơn hàng. Rủi ro mới là gì?', a: 'Hợp đồng bán vẫn đến hạn. Công ty có thể phải mua lại USD trên thị trường để giao hoặc đóng hợp đồng và chịu chênh lệch. Chính sách tỷ lệ theo độ chắc chắn giúp giới hạn rủi ro.' }],
    sources: ['[Apple, báo cáo 10-K năm tài chính 2024](https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/aapl-20240928.htm)', '[CFA Institute, khung năng lực 2027](https://www.cfainstitute.org/programs/cfa-program/candidate-resources/cbok)']
  },
  {
    id: 'private-equity', en: 'Private Equity and Buyouts', vi: 'Đầu tư vốn tư nhân và mua quyền kiểm soát', short: 'Vốn tư nhân', domain: 'D', cat: 8, level: 2,
    prereq: ['capital-allocation', 'financial-leverage', 'equity-valuation'], cfa: ['I-ALT', 'II-ALT', 'III-PMK'],
    summary: 'Đầu tư vốn tư nhân tìm lợi nhuận từ thay đổi vận hành, cấu trúc vốn và giá thoái vốn trong một tài sản ít thanh khoản.',
    definition: 'Đầu tư vốn tư nhân là đầu tư sở hữu ngoài thị trường niêm yết đại chúng, gồm nhiều chiến lược. Mua quyền kiểm soát (buyout) thường đi kèm quyền can thiệp quản trị và có thể dùng nợ để tài trợ giao dịch.',
    intuition: 'Một nhóm mua lại cửa hàng, cải thiện vận hành và bán sau vài năm. Số tiền thu về phụ thuộc tiền bỏ ban đầu, dòng tiền tạo thêm và giá người mua kế tiếp chấp nhận.',
    mechanism: 'Quỹ cam kết vốn, rút vốn khi đầu tư, tham gia quản trị rồi tìm đường thoái vốn. Tách đóng góp của tăng trưởng lợi nhuận, giảm nợ, thay đổi bội số và phí. Khi dùng nợ, nhà đầu tư cần thử lịch trả nợ trước khi ước lợi nhuận vốn chủ.',
    professional: 'Thẩm định chất lượng lợi nhuận, chi đầu tư duy trì, chủ nợ ưu tiên, khoảng trống tiền mặt và khả năng thoái. Nhà đầu tư vào quỹ đối chiếu tỷ suất hoàn vốn với tiền đã phân phối và giá trị còn định giá nội bộ.',
    phrases: ['“Luận điểm đầu tư vẫn đứng vững nếu bội số thoái vốn đi ngang?” — tách giá trị vận hành khỏi mong đợi thị trường trả giá cao hơn.'],
    implications: 'Đòn bẩy có thể tăng lợi nhuận vốn chủ khi vận hành tốt và làm lỗ sâu khi dòng tiền yếu. Việc quỹ gọi vốn đúng lúc thị trường xấu có thể tạo nhu cầu tiền mặt cho nhà đầu tư.',
    corporate: 'Một bên mua muốn cải thiện tồn kho và doanh thu cửa hàng. CFO cần xem số tiền tồn kho giải phóng được một lần, lợi nhuận vận hành định kỳ và điều khoản nợ trong từng kịch bản.',
    vietnam: 'Ở thị trường có nhiều doanh nghiệp chưa niêm yết, nhà đầu tư có thể thương lượng ghế hội đồng, quyền thông tin và lối thoái qua bán chiến lược. [[case-vn-capital-market]] giúp đặt câu hỏi về độ sâu của lối thoái qua niêm yết.',
    global: 'Lộ trình Thị trường tư nhân của CFA phân biệt cấu trúc quỹ, cơ chế tạo giá trị, giao dịch và thoái vốn. Dùng [[case-berkshire]] để đối chiếu sở hữu doanh nghiệp lâu dài với quỹ có vòng đời hữu hạn.',
    distinctions: 'Đầu tư mạo hiểm thường đặt cược vào tăng trưởng công ty sớm và nhiều khoản có thể mất vốn. Mua quyền kiểm soát thường tập trung công ty có dòng tiền đã hình thành và đặt trọng tâm vào giá mua, vận hành, nợ và thoái vốn.',
    critical: 'Tỷ suất hoàn vốn nhạy với thời điểm giải ngân và phân phối. Định giá thưa làm biến động quan sát thấp hơn. Hãy xem tiền thực nhận, phần giữ lại và mức lợi nhuận sau phí.',
    questions: [{ q: 'Khoản đầu tư báo lợi nhuận cao nhờ bội số thị trường tăng, còn nợ doanh nghiệp chưa giảm. Bạn cần thêm thông tin gì trước khi gọi đó là thành công vận hành?', a: 'Tách tăng EBITDA có chất lượng, vốn lưu động, chi duy trì, biến động bội số và nợ ròng. Dùng dòng tiền thực nhận và kịch bản thoái vốn với bội số cũ để kiểm tra.' }],
    sources: ['[CFA Institute, lộ trình Thị trường tư nhân](https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-iii-exam/specialized-pathways)']
  }
]);
