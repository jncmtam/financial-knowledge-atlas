/* LĨNH VỰC B — TIỀN TỆ, NGÂN HÀNG & ĐỊNH CHẾ TÀI CHÍNH */
Atlas.add('concepts', [
{
  id: 'bank-business-model', en: 'Bank Business Model & Balance Sheet (NIM)', vi: 'Mô hình kinh doanh & bảng cân đối ngân hàng', short: 'Mô hình ngân hàng', domain: 'B', cat: 2, level: 1,
  cfa: ['II-FSA'], prereq: [],
  summary: 'Ngân hàng kiếm tiền chủ yếu bằng cách chuyển đổi kỳ hạn, rủi ro và thanh khoản: vay ngắn hạn, an toàn (tiền gửi) để cho vay dài hạn, rủi ro hơn — và hưởng chênh lệch. Chính mô hình tạo ra lợi nhuận đó cũng tạo ra sự mong manh.',
  definition: `**Bảng cân đối ngân hàng** — Tài sản: cho vay khách hàng, chứng khoán (trái phiếu chính phủ, trái phiếu doanh nghiệp), tiền gửi tại NHTW và ngân hàng khác. Nguồn vốn: tiền gửi khách hàng, vay liên ngân hàng, giấy tờ có giá và **vốn chủ sở hữu** (thường chỉ khoảng 8–12% tổng tài sản). **Biên lãi ròng** (NIM — Net Interest Margin) = thu nhập lãi thuần / tài sản sinh lãi bình quân. **CASA** là tỷ lệ tiền gửi không kỳ hạn — nguồn vốn rẻ. **Chi phí tín dụng** (credit cost) là chi phí dự phòng rủi ro trên dư nợ.`,
  intuition: `Một tiệm vàng nhận giữ tiền cho cả xóm (ai cần lúc nào rút lúc đó) và cho các hộ kinh doanh vay 1–3 năm. Tiệm trả người gửi 3%, cho vay 9%, hưởng chênh lệch. Tiệm sống tốt khi mọi người không rút tiền cùng lúc và người vay trả nợ đúng hạn. Nếu tin đồn lan ra rằng một khoản vay lớn đã mất, cả xóm chạy đến rút tiền — tiệm không thể đòi các khoản vay về ngay, dù về lâu dài vẫn có thể có lãi.`,
  mechanism: `Ba chức năng chuyển đổi tạo ra lợi nhuận và rủi ro:

1. **Chuyển đổi kỳ hạn:** vay ngắn cho vay dài → lợi nhuận khi [[yield-curve|đường cong lợi suất]] dốc lên; rủi ro thanh khoản và rủi ro lãi suất ([[liquidity-risk]], [[duration]]).
2. **Chuyển đổi rủi ro tín dụng:** gom tiền gửi an toàn cho vay doanh nghiệp rủi ro → lợi nhuận từ thẩm định và đa dạng hóa; rủi ro tín dụng ([[solvency]]).
3. **Chuyển đổi thanh khoản:** tiền gửi rút bất cứ lúc nào, khoản vay khó bán → nguy cơ rút tiền hàng loạt.

Công thức lợi nhuận đơn giản: **ROE ≈ (NIM + thu nhập phí − chi phí hoạt động − chi phí tín dụng) × Tài sản / Vốn chủ**. Đòn bẩy rất cao (tài sản gấp 8–12 lần vốn chủ) khiến một tỷ lệ lỗ tín dụng nhỏ cũng tác động lớn đến vốn. Nguồn thu ngoài lãi gồm phí thanh toán, thẻ, bảo hiểm (bancassurance), kinh doanh ngoại hối, chứng khoán, tư vấn.`,
  professional: `Nhà phân tích ngân hàng không dùng FCF hay EBITDA; họ dùng khung **CAMELS** (Capital, Asset quality, Management, Earnings, Liquidity, Sensitivity to market risk) và theo dõi: NIM, CASA, tỷ lệ chi phí/thu nhập (CIR), nợ xấu và nợ cần chú ý, tỷ lệ bao phủ nợ xấu bằng dự phòng, hệ số an toàn vốn (CAR), tỷ lệ cho vay/huy động (LDR). Định giá ngân hàng thường dùng **P/B so với ROE bền vững**: ngân hàng có ROE vượt chi phí vốn chủ xứng đáng được định giá trên giá trị sổ sách.`,
  phrases: [
    '“NIM đang bị nén vì chi phí vốn tăng nhanh hơn lợi suất tài sản.” — huy động đắt lên trước khi cho vay được tái định giá.',
    '“CASA cao là con hào của ngân hàng.” — nguồn vốn rẻ, ổn định tạo lợi thế bền vững.',
    '“Nợ xấu thật phải cộng cả nợ tái cơ cấu và trái phiếu doanh nghiệp.” — nợ xấu báo cáo có thể chưa phản ánh hết rủi ro.'
  ],
  implications: `- **Chính sách tiền tệ** truyền dẫn qua bảng cân đối ngân hàng ([[policy-rate]]).
- **Chu kỳ tín dụng** gắn với lợi nhuận và vốn ngân hàng ([[business-cycle]]).
- **Mong manh tự nhiên:** chuyển đổi kỳ hạn và đòn bẩy cao khiến niềm tin là tài sản quan trọng nhất.
- **Định giá cổ phiếu ngân hàng** nhạy với chu kỳ lãi suất và chất lượng tài sản.`,
  corporate: `Hai ngân hàng cùng có ROE 18%. A: NIM 4%, CASA 35%, nợ xấu 1,2%, CAR 13%. B: NIM 4,5% nhờ cho vay tiêu dùng rủi ro cao, CASA 10%, nợ xấu 1% nhưng dư nợ tăng 30%/năm (nợ xấu thấp có thể chỉ vì mẫu số tăng nhanh), CAR 9%. Nhà phân tích định giá A cao hơn vì ROE của A **bền vững hơn qua chu kỳ**. *(Ví dụ giả định)*`,
  vietnam: `Ngân hàng là kênh dẫn vốn chủ đạo của nền kinh tế Việt Nam. Một số đặc thù: (1) NIM tương đối cao so với khu vực nhưng chênh lệch lớn giữa các ngân hàng tùy CASA và cơ cấu cho vay; (2) nhóm ngân hàng có vốn nhà nước chi phối (Vietcombank, VietinBank, BIDV, Agribank) có vai trò lớn và thường thực hiện các chương trình hỗ trợ theo định hướng; (3) quy định riêng như **tỷ lệ cho vay/huy động tối đa 85%** và **giới hạn tỷ lệ vốn ngắn hạn dùng cho vay trung, dài hạn** (Thông tư 22/2019/TT-NHNN và các sửa đổi); (4) cho vay bất động sản và nắm giữ trái phiếu doanh nghiệp từng là nguồn rủi ro tập trung (xem [[case-vn-bond-2022]]); (5) hạn mức tín dụng do NHNN giao giới hạn tăng trưởng tài sản ([[credit-quota]]).`,
  global: `JPMorgan Chase là hình mẫu ngân hàng đa năng quy mô lớn: tổng tài sản khoảng 4.000 tỷ USD và lợi nhuận ròng kỷ lục khoảng 58,5 tỷ USD năm 2024 (báo cáo thường niên 2024), nguồn thu đa dạng từ bán lẻ, ngân hàng đầu tư và quản lý tài sản (xem [[case-jpmorgan]]). Silicon Valley Bank là phản ví dụ: tiền gửi tập trung vào doanh nghiệp công nghệ (phần lớn vượt hạn mức bảo hiểm) và tài sản dồn vào trái phiếu dài hạn — mô hình sụp đổ khi lãi suất tăng (xem [[case-svb-2023]]).`,
  distinctions: `- **Ngân hàng thương mại vs ngân hàng đầu tư:** nhận tiền gửi – cho vay vs bảo lãnh phát hành, tư vấn, giao dịch.
- **Sổ ngân hàng (banking book) vs sổ kinh doanh (trading book):** tài sản giữ đến đáo hạn vs tài sản kinh doanh định giá theo thị trường.
- **Định giá ngân hàng ≠ định giá doanh nghiệp thường:** không dùng [[wacc]] và FCF; dùng chi phí vốn chủ, P/B, thu nhập thặng dư.`,
  critical: `Lợi nhuận ngân hàng có thể rất đẹp ở đỉnh chu kỳ vì chi phí tín dụng thấp. Chuẩn mực IFRS 9 (tổn thất tín dụng kỳ vọng) cố ghi nhận rủi ro sớm hơn, nhưng Việt Nam vẫn chủ yếu áp dụng quy định phân loại nợ và trích lập dự phòng của NHNN. Câu hỏi muôn thuở của nhà phân tích ngân hàng: **“Lợi nhuận này có thật không, hay chỉ là nợ xấu chưa được ghi nhận?”**`,
  questions: [
    { q: 'Khi NHTW cắt giảm lãi suất mạnh, NIM của ngân hàng CASA cao và ngân hàng CASA thấp thay đổi khác nhau thế nào? Vì sao?', a: `**CASA cao:** chi phí vốn của tiền gửi không kỳ hạn đã gần sàn nên không giảm thêm bao nhiêu, trong khi lợi suất cho vay giảm khi tái định giá → NIM bị nén. **CASA thấp:** phần lớn nguồn vốn là tiền gửi có kỳ hạn và liên ngân hàng, chi phí giảm theo lãi suất → NIM có thể giữ được hoặc tăng tạm thời (tùy tốc độ tái định giá tài sản). Khi lãi suất tăng thì ngược lại. Đây là phân tích **chênh lệch tái định giá** (repricing gap).` }
  ],
  sources: ['CFA Institute — Financial Statement Analysis: Analysis of Financial Institutions (CFA Program Curriculum Level II)', 'Basel Committee on Banking Supervision — Basel III framework', 'Thông tư 22/2019/TT-NHNN quy định các giới hạn, tỷ lệ bảo đảm an toàn trong hoạt động của ngân hàng', 'JPMorgan Chase & Co. — Annual Report 2024']
},
{
  id: 'money-creation', en: 'Money Creation & Credit Creation', vi: 'Tạo tiền qua tín dụng', short: 'Tạo tiền – tạo tín dụng', domain: 'B', cat: 2, level: 2,
  cfa: ['I-ECO'], prereq: ['bank-business-model'],
  summary: 'Phần lớn tiền trong nền kinh tế hiện đại không do ngân hàng trung ương in ra mà do ngân hàng thương mại tạo ra khi cho vay: mỗi khoản vay mới tạo ra một khoản tiền gửi mới. Giới hạn của tạo tiền là nhu cầu vay có khả năng trả nợ, lợi nhuận, vốn và quy định — không phải lượng tiền gửi có sẵn.',
  definition: `**Tiền cơ sở** (M0, base money) gồm tiền mặt và dự trữ của ngân hàng tại NHTW. **Tiền rộng** (M2) gồm tiền mặt lưu thông và tiền gửi tại ngân hàng — phần lớn là tiền gửi. **Tạo tín dụng** là quá trình ngân hàng cấp tín dụng bằng cách ghi có vào tài khoản người vay, đồng thời tạo ra một tài sản (khoản vay) và một khoản nợ phải trả (tiền gửi) trên bảng cân đối của mình.`,
  intuition: `Khi ngân hàng duyệt cho bạn vay 2 tỷ đồng mua nhà, nó không lấy tiền của người gửi khác đưa cho bạn. Nó chỉ cần ghi vào tài khoản của bạn (rồi của người bán nhà) con số 2 tỷ. Khoảnh khắc đó, tổng tiền gửi trong nền kinh tế tăng thêm 2 tỷ — **tiền mới được tạo ra bằng một bút toán**. Khi bạn trả nợ, khoản tiền đó “biến mất”.`,
  mechanism: `Mô hình “số nhân tiền” trong sách giáo khoa cũ (NHTW cung dự trữ → ngân hàng cho vay theo bội số) đã được Ngân hàng Trung ương Anh (McLeay, Radia & Thomas, 2014) chỉ ra là mô tả **ngược chiều** thực tế:

1. Ngân hàng cho vay trước, dựa trên nhu cầu vay và đánh giá rủi ro — tạo ra tiền gửi.
2. Sau đó ngân hàng tìm dự trữ cần thiết (từ liên ngân hàng hoặc NHTW) với mức giá do NHTW định hướng.
3. Giới hạn thật sự của tạo tiền: (a) nhu cầu vay của khách hàng có khả năng trả nợ; (b) lợi nhuận — lãi cho vay phải bù chi phí vốn và rủi ro; (c) **vốn chủ sở hữu** và tỷ lệ an toàn vốn ([[solvency]]); (d) quy định thanh khoản; (e) ở Việt Nam còn có **hạn mức tăng trưởng tín dụng** ([[credit-quota]]).
4. NHTW tác động chủ yếu qua **giá** của dự trữ ([[policy-rate|lãi suất điều hành]]), từ đó tác động đến giá và lượng tín dụng.

Hệ quả: tín dụng và tiền gửi có tính **nội sinh** — phình to khi nền kinh tế lạc quan và co lại khi bi quan, khuếch đại [[business-cycle|chu kỳ]].`,
  professional: `Nhà kinh tế vĩ mô theo dõi tăng trưởng tín dụng và M2 như chỉ báo dẫn dắt của tổng cầu và lạm phát. Chuyên gia ngân hàng hiểu rằng tăng trưởng tín dụng của một ngân hàng bị giới hạn bởi vốn và thanh khoản, nên quản lý theo **lợi nhuận điều chỉnh rủi ro trên vốn**. Nhà đầu tư hiểu rằng **tín dụng chảy vào đâu** (sản xuất hay bất động sản, chứng khoán) quyết định nó tạo ra tăng trưởng hay bong bóng.`,
  phrases: [
    '“Tín dụng tạo ra tiền gửi, không phải ngược lại.” — cách hiểu hiện đại về ngân hàng.',
    '“Room tín dụng đã cạn.” — ngân hàng đã dùng hết hạn mức tăng trưởng tín dụng được NHNN giao.',
    '“Tín dụng tăng nhanh hơn GDP danh nghĩa nhiều năm liền.” — đòn bẩy của nền kinh tế đang tăng.'
  ],
  implications: `- **Tổng cầu và lạm phát:** tín dụng mới là sức mua mới ([[inflation]]).
- **Giá tài sản:** tín dụng vào bất động sản, chứng khoán đẩy giá tài sản ([[asset-bubble]]).
- **Rủi ro ngân hàng:** tín dụng tăng nhanh thường đi trước nợ xấu tăng.
- **Hiệu lực chính sách:** khi ngân hàng thiếu vốn hoặc người vay e ngại, NHTW bơm dự trữ cũng không tạo thêm tín dụng (“đẩy sợi dây”).`,
  corporate: `Một ngân hàng muốn tăng dư nợ 20%/năm. Hạn chế không nằm ở tiền gửi — khi cho vay, tiền gửi tự xuất hiện trong hệ thống (dù có thể chảy sang ngân hàng khác). Hạn chế nằm ở **vốn**: với hệ số an toàn vốn tối thiểu, mỗi đồng vốn chủ chỉ “gánh” được một lượng tài sản có rủi ro nhất định. Muốn tăng dư nợ nhanh, ngân hàng phải giữ lại lợi nhuận, phát hành thêm cổ phiếu, hoặc chuyển sang tài sản có hệ số rủi ro thấp.`,
  vietnam: `Việt Nam là nền kinh tế **dựa vào ngân hàng**: tín dụng trong nước cho khu vực tư nhân đã vượt 120% GDP trong những năm gần đây (World Bank, World Development Indicators) — cao hơn nhiều so với các nước cùng mức thu nhập. Vì vậy tăng trưởng tín dụng là biến số điều hành trung tâm: NHNN đặt chỉ tiêu tăng trưởng tín dụng hằng năm cho toàn hệ thống (khoảng 15% năm 2024) và phân bổ hạn mức cho từng ngân hàng ([[credit-quota]]). Đây là khác biệt căn bản so với các nước phát triển, nơi NHTW chủ yếu điều tiết qua giá.`,
  global: `Trước 2008, tín dụng nhà ở tại Mỹ, Anh, Ireland, Tây Ban Nha tăng rất nhanh, tạo ra lượng tiền gửi và sức mua khổng lồ chảy vào bất động sản. Sau khủng hoảng, dù Fed bơm dự trữ rất lớn qua QE, tăng trưởng tín dụng ở Mỹ những năm đầu vẫn yếu vì ngân hàng thận trọng và hộ gia đình giảm nợ — minh họa rằng NHTW kiểm soát dự trữ nhưng **không trực tiếp kiểm soát tạo tín dụng**.`,
  distinctions: `- **Tiền cơ sở vs tiền rộng:** QE làm tăng tiền cơ sở nhưng không nhất thiết tăng tiền rộng ([[quantitative-easing]]).
- **Số nhân tiền vs tín dụng nội sinh:** số nhân tiền là đồng nhất thức sau sự kiện, không phải cơ chế nhân quả.
- **Ngân hàng vs công ty tài chính:** chỉ tổ chức nhận tiền gửi mới tạo ra tiền gửi khi cho vay.`,
  critical: `Một số tranh luận còn mở: NHTW thực sự kiểm soát tăng trưởng tín dụng qua lãi suất đến đâu; vai trò của thị trường vốn và “ngân hàng bóng” — tín dụng ngoài ngân hàng (trái phiếu, cho vay của công ty tài chính) cũng tạo sức mua nhưng không tạo tiền gửi. Ở Việt Nam, khi room tín dụng bị siết, dòng vốn chuyển sang kênh trái phiếu doanh nghiệp (2020–2021) — kiểm soát lượng ở một kênh có thể đẩy rủi ro sang kênh khác ít được giám sát hơn.`,
  questions: [
    { q: 'Nếu ngân hàng tạo ra tiền khi cho vay, vì sao ngân hàng vẫn cạnh tranh gay gắt để huy động tiền gửi?', a: `Vì tiền gửi tạo ra khi cho vay có thể chuyển sang ngân hàng khác khi người vay thanh toán; ngân hàng mất tiền gửi phải bù dự trữ — qua liên ngân hàng (đắt, biến động) hoặc huy động. Tiền gửi ổn định là nguồn vốn rẻ và an toàn thanh khoản (cần cho LCR/NSFR, tỷ lệ cho vay/huy động ở Việt Nam). Huy động quyết định **chi phí** và **độ an toàn** của tạo tín dụng, dù không phải là nguồn gốc cơ học của nó.` }
  ],
  sources: ['McLeay, M., Radia, A. & Thomas, R. (2014) — Money creation in the modern economy. Bank of England Quarterly Bulletin 2014 Q1', 'World Bank — World Development Indicators: Domestic credit to private sector (% of GDP)', 'Ngân hàng Nhà nước Việt Nam — Thông cáo về điều hành tín dụng hằng năm', 'Werner, R. (2014) — Can banks individually create money out of nothing? International Review of Financial Analysis']
},
{
  id: 'policy-rate', en: 'Policy Rate & Monetary Transmission', vi: 'Lãi suất điều hành & cơ chế truyền dẫn', short: 'Lãi suất điều hành', domain: 'B', cat: 3, level: 1,
  cfa: ['I-ECO', 'II-ECO', 'III-AA'], prereq: ['inflation', 'money-creation'],
  summary: 'Lãi suất điều hành là giá của tiền ngắn hạn do NHTW định hướng. Qua một chuỗi kênh truyền dẫn có độ trễ, nó tác động đến lãi suất cho vay, giá tài sản, tỷ giá, kỳ vọng — và cuối cùng là chi tiêu, việc làm và lạm phát.',
  definition: `**Lãi suất điều hành** (policy rate) là lãi suất NHTW dùng để định hướng chi phí tiền ngắn hạn: ở Mỹ là biên độ mục tiêu lãi suất quỹ liên bang (fed funds); ở khu vực euro là lãi suất tiền gửi tại ECB; ở Việt Nam là hệ thống gồm **lãi suất tái cấp vốn**, **lãi suất tái chiết khấu**, lãi suất nghiệp vụ thị trường mở (OMO) và cho vay qua đêm, kết hợp với **trần lãi suất huy động** kỳ hạn ngắn. **Lãi suất thực** = lãi suất danh nghĩa − lạm phát kỳ vọng — mới là thứ quyết định động cơ chi tiêu và tiết kiệm.`,
  intuition: `Hãy hình dung lãi suất điều hành như van tổng của hệ thống nước. NHTW vặn van, nhưng nước phải chảy qua nhiều ống (ngân hàng, thị trường trái phiếu, tỷ giá, tâm lý) mới tới vòi của từng hộ gia đình — mất nhiều tháng, và lượng nước tới nơi phụ thuộc tình trạng đường ống.`,
  mechanism: `Các kênh truyền dẫn chính:

1. **Kênh lãi suất:** lãi suất liên ngân hàng → lãi suất huy động và cho vay → chi phí vay của hộ gia đình, doanh nghiệp → tiêu dùng, đầu tư.
2. **Kênh tín dụng:** lãi suất cao làm giảm giá trị tài sản đảm bảo và khả năng trả nợ → ngân hàng cho vay ít hơn ([[money-creation]]).
3. **Kênh giá tài sản:** lãi suất cao → giá cổ phiếu, trái phiếu, bất động sản giảm → hiệu ứng tài sản và [[cost-of-capital|chi phí vốn]] tăng.
4. **Kênh tỷ giá:** lãi suất cao hơn nước ngoài → hút vốn → nội tệ lên giá → nhập khẩu rẻ hơn, xuất khẩu khó hơn ([[capital-account]], [[exchange-rate]]).
5. **Kênh kỳ vọng:** cam kết đáng tin của NHTW neo kỳ vọng lạm phát — có thể là kênh mạnh nhất.

Milton Friedman mô tả độ trễ của chính sách tiền tệ là **“dài và biến động”** — thường từ vài quý đến hơn một năm trước khi tác động đầy đủ lên lạm phát.`,
  professional: `Nhà kinh tế thị trường dự báo NHTW bằng **hàm phản ứng**: NHTW sẽ làm gì trước lạm phát và tăng trưởng hiện tại (quy tắc Taylor là một tham chiếu). Họ ước tính **lãi suất trung tính** (r*) — mức không kích thích cũng không kìm hãm — để đánh giá chính sách đang “chặt” hay “lỏng”. Họ đọc từng câu chữ trong thông cáo, biểu đồ chấm (dot plot) của Fed và phát biểu của lãnh đạo, vì **định hướng chính sách** (forward guidance) tác động đến lợi suất dài hạn ngay cả khi lãi suất chưa đổi.`,
  phrases: [
    '“Fed vẫn diều hâu (hawkish).” — ưu tiên chống lạm phát, sẵn sàng giữ lãi suất cao.',
    '“Lãi suất thực đã dương rõ — chính sách đang thắt chặt.” — lãi suất danh nghĩa vượt lạm phát kỳ vọng.',
    '“Thị trường đang định giá ba lần cắt giảm trong năm.” — kỳ vọng thể hiện qua hợp đồng tương lai lãi suất.'
  ],
  implications: `- **Đường cong lợi suất:** đầu ngắn bám theo lãi suất điều hành ([[yield-curve]]).
- **Định giá tài sản:** tỷ lệ chiết khấu thay đổi → giá cổ phiếu, trái phiếu, bất động sản thay đổi.
- **Ngân hàng:** biên lãi ròng thay đổi theo tốc độ tái định giá tài sản và nợ ([[bank-business-model]]).
- **Nợ công:** chi phí trả lãi của chính phủ tăng khi lãi suất tăng ([[public-debt]]).
- **Dòng vốn và tỷ giá:** chênh lệch lãi suất với Mỹ chi phối dòng vốn vào thị trường mới nổi.`,
  corporate: `Một doanh nghiệp vay lãi suất thả nổi, điều chỉnh 3 tháng/lần theo lãi suất huy động bình quân cộng biên độ. Khi NHNN tăng lãi suất điều hành, chi phí lãi của doanh nghiệp tăng sau 1–2 kỳ điều chỉnh. Giám đốc tài chính cân nhắc dùng hợp đồng hoán đổi lãi suất (interest rate swap) để cố định chi phí, hoặc giảm nợ bằng cách rút ngắn chu kỳ tiền mặt.`,
  vietnam: `NHNN tăng lãi suất tái cấp vốn hai lần năm 2022 (từ 4% lên 5% ngày 23/9 và lên 6% ngày 25/10/2022) để ổn định tỷ giá và lạm phát khi Fed thắt chặt, rồi giảm bốn đợt trong năm 2023, đưa lãi suất tái cấp vốn về 4,5% và tái chiết khấu về 3,0% (từ 19/6/2023). Truyền dẫn ở Việt Nam có đặc thù: (1) NHNN còn dùng **công cụ lượng** (hạn mức tín dụng) và **trần lãi suất huy động** kỳ hạn ngắn; (2) nhiều khoản vay có lãi suất điều chỉnh định kỳ theo lãi suất huy động; (3) lãi suất liên ngân hàng phản ứng mạnh với thanh khoản và tỷ giá. Vì vậy, động thái bơm/hút ròng qua OMO và tín phiếu NHNN là tín hiệu thị trường theo dõi hằng ngày.`,
  global: `Fed nâng biên độ lãi suất mục tiêu từ 0–0,25% (3/2022) lên 5,25–5,50% (7/2023) — chu kỳ thắt chặt nhanh nhất kể từ đầu thập niên 1980 — rồi bắt đầu cắt giảm từ 9/2024. Chu kỳ này cho thấy độ trễ và sự bất định của truyền dẫn: nhiều dự báo suy thoái không thành hiện thực, một phần vì phần lớn hộ gia đình Mỹ đã cố định lãi suất vay thế chấp 30 năm ở mức thấp trước đó, làm kênh lãi suất yếu đi. Ở Anh, nơi khoản vay thế chấp thường cố định lãi suất trong thời gian ngắn hơn, tác động đến hộ gia đình nhanh hơn.`,
  distinctions: `- **Lãi suất điều hành vs lãi suất thị trường:** NHTW định hướng đầu ngắn; lãi suất dài hạn do thị trường quyết định ([[yield-curve]]).
- **Lãi suất danh nghĩa vs thực.**
- **Thắt chặt bằng giá** (lãi suất) **vs bằng lượng** (hạn mức tín dụng, dự trữ bắt buộc, thắt chặt định lượng).
- Xem [[quantitative-easing]] cho công cụ khi lãi suất đã chạm sàn.`,
  critical: `Một số tranh luận lớn: (1) lãi suất trung tính r* không quan sát được và ước tính rất bất định; (2) ở nền kinh tế có thị trường vốn nông hoặc tín dụng định hướng, kênh lãi suất yếu hơn sách giáo khoa; (3) [[fiscal-dominance|thống trị tài khóa]] có thể khiến NHTW không tăng lãi suất đủ mạnh; (4) chính sách của Fed lan sang các nước khác qua chu kỳ tài chính toàn cầu, làm giảm “độc lập” thực tế của NHTW nhỏ ([[impossible-trinity]]).`,
  questions: [
    { q: 'NHTW tăng lãi suất 2 điểm phần trăm nhưng sau 6 tháng lạm phát chưa giảm. Có phải chính sách đã thất bại? Lập luận theo các kênh truyền dẫn.', a: `Chưa chắc. (1) **Độ trễ:** tác động đầy đủ thường mất nhiều quý. (2) **Lãi suất thực:** nếu lạm phát kỳ vọng tăng nhanh hơn, chính sách thực chất vẫn lỏng. (3) **Kênh tín dụng:** tăng trưởng tín dụng đã chậm lại chưa? (4) **Kênh tỷ giá:** nội tệ có ổn định không? (5) Nếu **cú sốc cung** chi phối lạm phát, lãi suất ít tác dụng ngắn hạn. (6) **Cấu trúc nợ** lãi cố định dài hạn làm truyền dẫn chậm. Cần nhìn chỉ báo dẫn dắt (tín dụng, kỳ vọng, tiền lương), không chỉ CPI.` }
  ],
  sources: ['Ngân hàng Nhà nước Việt Nam — Các quyết định điều chỉnh lãi suất (2022–2023)', 'Federal Reserve — FOMC Statements và lịch sử lãi suất mục tiêu', 'Mishkin, F. (1995) — Symposium on the Monetary Transmission Mechanism. Journal of Economic Perspectives', 'Taylor, J. (1993) — Discretion versus policy rules in practice. Carnegie-Rochester Conference Series on Public Policy', 'Luật Ngân hàng Nhà nước Việt Nam số 46/2010/QH12']
},
{
  id: 'quantitative-easing', en: 'Quantitative Easing (QE)', vi: 'Nới lỏng định lượng', short: 'Nới lỏng định lượng (QE)', domain: 'B', cat: 3, level: 3,
  cfa: ['I-ECO', 'III-AA'], prereq: ['policy-rate', 'yield-curve'],
  summary: 'Khi lãi suất ngắn hạn đã gần 0, NHTW mua quy mô lớn trái phiếu và tài sản khác bằng dự trữ mới tạo ra, để kéo giảm lãi suất dài hạn, nâng giá tài sản và phát tín hiệu cam kết nới lỏng. QE không phải “in tiền phát cho dân” — nó hoán đổi tài sản trong khu vực tư nhân.',
  definition: `Nới lỏng định lượng (QE) là chương trình NHTW mua tài sản tài chính (chủ yếu trái phiếu chính phủ; có lúc cả chứng khoán thế chấp, trái phiếu doanh nghiệp, thậm chí quỹ ETF cổ phiếu như ở Nhật) với quy mô lớn, thanh toán bằng **dự trữ ngân hàng mới tạo ra**, làm phình bảng cân đối NHTW. Chiều ngược lại là **thắt chặt định lượng** (QT): để trái phiếu đáo hạn mà không tái đầu tư, hoặc bán ra.`,
  intuition: `Hình dung thị trường trái phiếu như một kho hàng. Khi NHTW mua bớt một lượng lớn trái phiếu dài hạn, số trái phiếu còn lại cho nhà đầu tư tư nhân khan hiếm hơn → giá trái phiếu tăng, lợi suất giảm. Nhà đầu tư cầm tiền từ NHTW phải tìm chỗ khác sinh lời — họ mua trái phiếu doanh nghiệp, cổ phiếu, bất động sản — đẩy giá những tài sản đó lên theo.`,
  mechanism: `Các kênh tác động của QE:

1. **Tái cân bằng danh mục:** NHTW hút tài sản an toàn, dài hạn → nhà đầu tư chuyển sang tài sản rủi ro → lợi suất và [[credit-spread|chênh lệch tín dụng]] giảm.
2. **Phần bù kỳ hạn:** giảm lượng rủi ro kỳ hạn thị trường phải nắm → lợi suất dài hạn giảm ([[yield-curve]]).
3. **Tín hiệu:** QE cho thấy NHTW cam kết giữ lãi suất thấp lâu dài.
4. **Thanh khoản thị trường:** trong khủng hoảng (như 3/2020), NHTW mua tài sản để khôi phục hoạt động thị trường.
5. **Tỷ giá:** lãi suất thấp làm đồng tiền giảm giá và đẩy vốn sang nước khác ([[capital-account]]).

Điều QE **không** trực tiếp làm: tăng tín dụng ngân hàng. Dự trữ dư thừa không tự động thành khoản vay nếu ngân hàng không muốn cho vay hoặc doanh nghiệp không muốn vay ([[money-creation]]).`,
  professional: `Nhà đầu tư theo dõi quy mô và thành phần mua tài sản, tốc độ QT và thông điệp của NHTW vì chúng tác động đến lợi suất dài hạn và định giá mọi tài sản. Chiến lược gia thị trường mới nổi coi QE ở Mỹ là lực “đẩy” vốn sang thị trường của họ. Nhà kinh tế phân tích bảng cân đối NHTW: QE khiến NHTW nắm nhiều tài sản lãi cố định dài hạn và trả lãi trên dự trữ ngắn hạn — một vị thế **chênh lệch kỳ hạn** khổng lồ.`,
  phrases: [
    '“Taper.” — giảm dần tốc độ mua tài sản.',
    '“QT đang rút thanh khoản khỏi hệ thống.” — bảng cân đối NHTW thu hẹp, dự trữ ngân hàng giảm.',
    '“Đừng chống lại Fed.” — khi NHTW mua tài sản quy mô lớn, xu hướng giá tài sản thường đi theo.'
  ],
  implications: `- **Lợi suất dài hạn** thấp hơn → [[cost-of-capital|chi phí vốn]] giảm, định giá tài sản tăng.
- **Phân phối của cải:** người sở hữu tài sản hưởng lợi nhiều hơn người làm công ăn lương.
- **Rủi ro tài chính:** “tìm kiếm lợi suất” khuyến khích chấp nhận rủi ro ([[asset-bubble]], [[moral-hazard]]).
- **Tài khóa – tiền tệ đan xen:** NHTW nắm phần lớn nợ chính phủ có thể làm mờ ranh giới ([[fiscal-dominance]]).
- **Lãi/lỗ của NHTW:** khi lãi suất tăng, lãi trả cho dự trữ có thể vượt thu nhập từ trái phiếu cũ → NHTW lỗ.`,
  corporate: `Năm 2020–2021, khi QE và lãi suất gần 0 kéo lợi suất trái phiếu doanh nghiệp xuống thấp kỷ lục, nhiều doanh nghiệp Mỹ phát hành trái phiếu dài hạn để khóa chi phí vốn — một quyết định cấu trúc vốn khôn ngoan khi lãi suất tăng mạnh năm 2022. Doanh nghiệp vay thả nổi ngắn hạn thì chịu tác động ngược lại.`,
  vietnam: `Việt Nam không thực hiện QE theo nghĩa mua trái phiếu chính phủ quy mô lớn để kéo lợi suất dài hạn. NHNN điều tiết thanh khoản chủ yếu qua nghiệp vụ thị trường mở (mua có kỳ hạn giấy tờ có giá, phát hành tín phiếu), mua ngoại tệ (bơm tiền đồng) và các công cụ lãi suất. Tuy vậy, QE của Fed tác động gián tiếp: giai đoạn 2020–2021, lãi suất toàn cầu thấp và thanh khoản dồi dào góp phần thúc đẩy dòng vốn, giá tài sản và làn sóng nhà đầu tư cá nhân mới vào chứng khoán; khi Fed chuyển sang QT và tăng lãi suất năm 2022, áp lực tỷ giá và lãi suất trong nước tăng lên (xem [[case-vn-monetary-fx-2022]]).`,
  global: `Fed thực hiện nhiều vòng QE sau 2008 và một chương trình rất lớn năm 2020; tổng tài sản của Fed tăng từ khoảng 4.200 tỷ USD đầu năm 2020 lên gần 9.000 tỷ USD năm 2022 (Federal Reserve, báo cáo H.4.1). Từ 9/2022, Fed bắt đầu ghi nhận lỗ hoạt động do lãi trả cho dự trữ vượt thu nhập từ danh mục, hạch toán thành “tài sản hoãn lại” (deferred asset). Ngân hàng Trung ương Nhật Bản đi xa hơn: mua cả quỹ ETF cổ phiếu và áp dụng kiểm soát đường cong lợi suất (YCC) từ 9/2016 đến 3/2024.`,
  distinctions: `- **QE ≠ in tiền tài trợ ngân sách** (monetization): QE mua trên thị trường thứ cấp, có thể đảo ngược bằng QT và nhằm mục tiêu tiền tệ — dù ranh giới mờ dần khi kéo dài.
- **QE vs nới lỏng tín dụng** (credit easing): mua tài sản tư nhân để giảm chênh lệch tín dụng ở thị trường cụ thể.
- **QE vs YCC:** QE nhắm khối lượng mua; YCC nhắm mức lợi suất và sẵn sàng mua bao nhiêu cũng được để giữ mức đó.`,
  critical: `Hiệu quả của QE còn tranh cãi: nghiên cứu sự kiện cho thấy tác động lớn lên lợi suất ở các vòng đầu (lúc khủng hoảng), nhỏ hơn ở các vòng sau. Phê phán: QE làm tăng bất bình đẳng tài sản, khuyến khích đòn bẩy và doanh nghiệp “thây ma”, khiến thị trường lệ thuộc NHTW. Bảo vệ: không có QE, suy thoái 2009 và 2020 có thể sâu hơn nhiều và giảm phát đã xảy ra. Câu hỏi mở: lối thoát (QT) có êm ả không — sự cố thị trường repo Mỹ tháng 9/2019 cho thấy dự trữ ngân hàng không thể giảm tùy ý.`,
  questions: [
    { q: 'Vì sao QE có thể làm giá cổ phiếu tăng ngay cả khi lợi nhuận doanh nghiệp không thay đổi?', a: `(1) Lợi suất phi rủi ro dài hạn giảm → tỷ lệ chiết khấu giảm → giá trị hiện tại của dòng tiền tương lai tăng; (2) **tái cân bằng danh mục**: nhà đầu tư bán trái phiếu cho NHTW, chuyển tiền sang tài sản rủi ro, phần bù rủi ro vốn chủ bị nén; (3) **tín hiệu**: NHTW cam kết hỗ trợ → xác suất kịch bản xấu giảm (“Fed put”); (4) chi phí vay thấp giúp mua lại cổ phiếu bằng nợ. Rủi ro: khi QE đảo chiều, các lực này đảo chiều theo.` }
  ],
  sources: ['Federal Reserve — Factors Affecting Reserve Balances (H.4.1)', 'Bernanke, B. (2020) — The New Tools of Monetary Policy. American Economic Review', 'Bank of Japan — Thông cáo ngày 19/3/2024 về thay đổi khung chính sách tiền tệ', 'Gagnon, J., Raskin, M., Remache, J. & Sack, B. (2011) — The Financial Market Effects of the Federal Reserve’s Large-Scale Asset Purchases. International Journal of Central Banking']
},
{
  id: 'seigniorage', en: 'Seigniorage', vi: 'Lợi tức phát hành tiền (thuế đúc tiền)', short: 'Lợi tức phát hành tiền', domain: 'B', cat: 3, level: 3,
  cfa: ['I-ECO'], prereq: ['money-creation'],
  summary: 'Seigniorage là nguồn thu nhà nước có được nhờ độc quyền phát hành tiền: tiền giấy gần như không tốn chi phí sản xuất nhưng mua được hàng hóa thật. Dùng vừa phải, đó là nguồn thu bình thường; lạm dụng, nó trở thành “thuế lạm phát” đánh vào người giữ tiền.',
  definition: `**Seigniorage** (từ quyền đúc tiền của lãnh chúa — seigneur) là giá trị thực mà nhà nước thu được từ việc phát hành tiền cơ sở. Hai cách đo: (1) **seigniorage tiền mặt** = mức tăng tiền cơ sở chia cho mức giá; (2) **seigniorage cơ hội** = lãi suất × lượng tiền cơ sở — khoản lãi NHTW thu được từ tài sản mua bằng tiền không trả lãi, chuyển về ngân sách qua lợi nhuận NHTW. **Thuế lạm phát** là phần sức mua người giữ tiền mất đi do lạm phát.`,
  intuition: `Một quán ăn phát hành phiếu ăn để thu tiền trước. Khách trả tiền thật, quán in tờ phiếu với chi phí gần bằng 0 và dùng tiền đó đầu tư. Nếu quán in quá nhiều phiếu mà không tăng số món ăn, mỗi tờ phiếu đổi được ít đồ ăn hơn — người cầm phiếu đang bị “đánh thuế” ngầm.`,
  mechanism: `- Nhu cầu giữ tiền tăng theo quy mô nền kinh tế → NHTW có thể phát hành thêm tiền cơ sở tương ứng mà **không** gây lạm phát → nguồn thu lành mạnh.
- Khi chính phủ tài trợ thâm hụt bằng cách buộc NHTW in tiền vượt nhu cầu → lạm phát tăng → người giữ tiền mất sức mua (thuế lạm phát) → họ giảm giữ tiền (chuyển sang USD, vàng, hàng hóa) → cơ sở thuế co lại → cần lạm phát cao hơn nữa để thu cùng giá trị → nguy cơ **siêu lạm phát**.
- **Đô la hóa** làm giảm seigniorage của đồng nội tệ — một phần nguồn thu chuyển sang nước phát hành đồng tiền được dùng thay thế.
- Ở cấp quốc tế, nước phát hành đồng tiền dự trữ hưởng **seigniorage quốc tế**: thế giới giữ tiền mặt và tài sản USD lãi suất thấp ([[dollar-dominance]]).`,
  professional: `Nhà kinh tế dùng khái niệm này để đánh giá **sự phụ thuộc của ngân sách vào NHTW** — dấu hiệu sớm của [[fiscal-dominance|thống trị tài khóa]]. Nhà phân tích rủi ro quốc gia kiểm tra: NHTW có cho chính phủ vay trực tiếp không, luật có cấm không, lợi nhuận NHTW chuyển về ngân sách bao nhiêu. Ở các nước đô la hóa, tranh luận về “phi đô la hóa” một phần là tranh luận về giành lại seigniorage và công cụ chính sách.`,
  phrases: [
    '“Tài trợ tiền tệ cho thâm hụt (monetary financing).” — NHTW cấp tiền cho chính phủ chi tiêu; bị cấm ở nhiều nước.',
    '“Lạm phát là loại thuế không cần Quốc hội thông qua.” — nhấn mạnh tính chất ngầm của thuế lạm phát.',
    '“Seigniorage đang chảy sang Washington.” — khi nền kinh tế dùng USD thay đồng nội tệ.'
  ],
  implications: `- **Lạm phát:** phụ thuộc seigniorage cao gắn với lạm phát cao.
- **Niềm tin vào đồng tiền:** lạm dụng dẫn tới đô la hóa, vàng hóa.
- **Lợi nhuận NHTW và ngân sách:** khi lãi suất tăng, NHTW nắm danh mục trái phiếu lớn có thể lỗ, giảm khoản chuyển về ngân sách.
- **Đặc quyền quốc tế:** nước phát hành tiền dự trữ vay rẻ hơn.`,
  corporate: `Doanh nghiệp ở nước có lạm phát cao do tài trợ tiền tệ thường giữ ít tiền nội tệ, định giá hợp đồng bằng ngoại tệ, và vay nội tệ để hưởng lợi khi nợ bị lạm phát ăn mòn — hành vi hợp lý của từng cá nhân, nhưng làm cơ sở của thuế lạm phát co lại nhanh hơn.`,
  vietnam: `Giai đoạn trước Đổi Mới, thâm hụt ngân sách Việt Nam được tài trợ đáng kể bằng phát hành tiền, góp phần vào lạm phát phi mã năm 1986 (xem [[inflation]]). Từ thập niên 1990, thâm hụt chuyển sang được tài trợ bằng vay nợ, và Luật Ngân hàng Nhà nước 2010 chỉ cho phép NHNN **tạm ứng** cho ngân sách trung ương để xử lý thiếu hụt tạm thời, phải hoàn trả trong năm ngân sách (trừ trường hợp đặc biệt). Các nỗ lực giảm **đô la hóa** và **vàng hóa** từ đầu thập niên 2010 về bản chất là bảo vệ cơ sở seigniorage và hiệu lực chính sách tiền tệ.`,
  global: `Zimbabwe (2007–2008) và Venezuela (từ khoảng 2016) là ví dụ hiện đại về lạm dụng seigniorage dẫn đến siêu lạm phát. Ở chiều ngược lại, đồng USD mang lại cho Mỹ seigniorage quốc tế: nghiên cứu của Fed (Judson, 2017) ước tính một tỷ trọng lớn tiền giấy USD — đặc biệt là tờ 100 USD — được nắm giữ ở nước ngoài, tương đương một khoản vay không lãi từ phần còn lại của thế giới.`,
  distinctions: `- **Seigniorage vs thuế lạm phát:** một bên là nguồn thu của nhà nước, một bên là chi phí của người giữ tiền — trùng nhau một phần nhưng không đồng nhất.
- **Seigniorage vs [[quantitative-easing|QE]]:** QE tạo dự trữ có trả lãi, nên seigniorage cơ hội phụ thuộc chênh lệch lãi suất.
- **Tài trợ tiền tệ trực tiếp** (thị trường sơ cấp) **vs mua trên thị trường thứ cấp.**`,
  critical: `Khi tiền mặt ngày càng ít được dùng, seigniorage tiền mặt suy giảm; tiền số của NHTW (CBDC) có thể thay đổi bức tranh. Ở các nước phát triển, seigniorage là nguồn thu nhỏ so với thuế. Câu hỏi khó hơn là liệu lạm phát vừa phải có phải là cách “xóa nợ” chấp nhận được không — gắn với tranh luận về [[financial-repression|kìm hãm tài chính]].`,
  questions: [
    { q: 'Vì sao một chính phủ dựa vào in tiền để tài trợ thâm hụt thường phải in với tốc độ ngày càng nhanh để thu cùng một lượng giá trị thực?', a: `Lạm phát khiến người dân giảm giữ tiền (chuyển sang ngoại tệ, vàng, hàng hóa, chi tiêu nhanh hơn) → **cơ sở thuế lạm phát** (lượng tiền thực) co lại. Muốn thu cùng giá trị thực trên cơ sở nhỏ hơn, cần lạm phát cao hơn → người dân càng tránh giữ tiền → vòng xoáy dẫn tới siêu lạm phát.` }
  ],
  sources: ['Sargent, T. & Wallace, N. (1981) — Some Unpleasant Monetarist Arithmetic. Federal Reserve Bank of Minneapolis Quarterly Review', 'Cagan, P. (1956) — The Monetary Dynamics of Hyperinflation, trong Friedman (ed.), Studies in the Quantity Theory of Money', 'Luật Ngân hàng Nhà nước Việt Nam số 46/2010/QH12', 'Judson, R. (2017) — The Death of Cash? Not So Fast: Demand for U.S. Currency at Home and Abroad, 1990–2016. Federal Reserve Board']
},
{
  id: 'fiscal-dominance', en: 'Fiscal Dominance', vi: 'Thống trị tài khóa', domain: 'B', cat: 3, level: 3,
  cfa: ['I-ECO'], prereq: ['public-debt', 'policy-rate'],
  summary: 'Thống trị tài khóa xảy ra khi nhu cầu tài trợ của ngân sách — chứ không phải mục tiêu lạm phát — quyết định chính sách tiền tệ. NHTW không dám tăng lãi suất vì sợ chính phủ không trả nổi lãi, hoặc bị buộc phải mua nợ công.',
  definition: `Trong chế độ **thống trị tiền tệ** (monetary dominance), NHTW đặt chính sách theo mục tiêu giá cả và chính phủ phải điều chỉnh ngân sách cho phù hợp. Trong chế độ **thống trị tài khóa** (fiscal dominance), chính sách tài khóa được xác định trước và NHTW buộc phải điều chỉnh theo — giữ lãi suất thấp hoặc tài trợ thâm hụt — kể cả khi điều đó trái với ổn định giá. Khung lý thuyết kinh điển: Sargent & Wallace (1981), “Some Unpleasant Monetarist Arithmetic”.`,
  intuition: `Một gia đình nợ rất nhiều. Người giữ quỹ chung muốn tăng “lãi suất nội bộ” để mọi người bớt tiêu xài. Nhưng người đứng tên các khoản vay nói: tăng thì gia đình không trả nổi lãi. Cuối cùng người giữ quỹ phải nhường — người quyết định thật sự là người nắm khoản nợ.`,
  mechanism: `Thống trị tài khóa hình thành qua các kênh:

- **Kênh lãi suất:** nợ công lớn và kỳ hạn ngắn → mỗi lần tăng lãi suất làm chi phí lãi của ngân sách tăng mạnh → áp lực chính trị lên NHTW.
- **Kênh tài trợ trực tiếp:** NHTW bị yêu cầu mua trái phiếu chính phủ hoặc cho ngân sách vay ([[seigniorage]]).
- **Kênh ổn định tài chính:** ngân hàng nắm nhiều trái phiếu chính phủ → lãi suất tăng làm ngân hàng lỗ → NHTW e ngại.
- **Kênh kỳ vọng:** nếu thị trường tin NHTW sẽ không thắt chặt đủ vì áp lực ngân sách, kỳ vọng lạm phát tăng ngay cả khi lãi suất chưa đổi.

**Lý thuyết mức giá tài khóa** (fiscal theory of the price level) cho rằng mức giá điều chỉnh để giá trị thực của nợ công bằng giá trị hiện tại của thặng dư ngân sách tương lai — tức là chính sách tài khóa thiếu bền vững cuối cùng sẽ được “giải quyết” bằng lạm phát.`,
  professional: `Nhà đầu tư trái phiếu và tiền tệ thị trường mới nổi đánh giá **độc lập NHTW trên thực tế**: lịch sử bổ nhiệm, bãi nhiệm thống đốc; luật cấm tài trợ trực tiếp; phản ứng của NHTW khi lạm phát tăng giữa lúc ngân sách khó khăn. Ở các nước phát triển, mối lo thống trị tài khóa tăng lên khi nợ công cao và lãi suất trở lại mức bình thường — chi phí lãi chiếm tỷ trọng ngày càng lớn trong ngân sách.`,
  phrases: [
    '“Thị trường đang nghi ngờ độc lập của NHTW.” — rủi ro thống trị tài khóa được định giá vào lợi suất và tỷ giá.',
    '“NHTW đang ở phía sau đường cong (behind the curve).” — phản ứng chậm hơn mức lạm phát đòi hỏi.',
    '“Chi phí lãi ròng đã vượt chi quốc phòng.” — dấu hiệu áp lực tài khóa từ lãi suất cao, thường được nhắc với Mỹ từ năm tài khóa 2024 (CBO).'
  ],
  implications: `- **Lạm phát** cao và dai dẳng hơn; kỳ vọng mất neo ([[inflation]]).
- **Đường cong lợi suất** dốc lên do phần bù lạm phát và rủi ro ([[yield-curve]]).
- **Đồng tiền** mất giá, vốn tháo chạy ([[capital-flight]]).
- **[[sovereign-risk|Rủi ro quốc gia]]** tăng vì mất niềm tin vào khuôn khổ chính sách.`,
  corporate: `Ở nước có dấu hiệu thống trị tài khóa, giám đốc tài chính thường rút ngắn kỳ hạn hợp đồng giá, chỉ số hóa giá bán theo lạm phát hoặc ngoại tệ, giữ tài sản thanh khoản bằng ngoại tệ, và tránh vay dài hạn lãi thả nổi bằng nội tệ.`,
  vietnam: `Khung pháp lý hiện hành của Việt Nam hạn chế tài trợ trực tiếp: NHNN chỉ tạm ứng cho ngân sách trung ương để xử lý thiếu hụt tạm thời và phải hoàn trả trong năm (Luật NHNN 2010); thâm hụt được tài trợ chủ yếu bằng trái phiếu chính phủ. Với nợ công khoảng 37% GDP (2023), áp lực thống trị tài khóa theo nghĩa kinh điển là thấp. Tuy nhiên, NHNN là cơ quan thuộc Chính phủ với nhiều mục tiêu (ổn định giá trị đồng tiền, góp phần thúc đẩy phát triển kinh tế – xã hội), nên giới phân tích thường thảo luận một khái niệm gần hơn: **ưu tiên tăng trưởng** có thể đặt giới hạn cho mức độ thắt chặt tiền tệ.`,
  global: `Thổ Nhĩ Kỳ 2021–2023 là ví dụ chính sách tiền tệ bị chi phối bởi ưu tiên chính trị: NHTW cắt lãi suất dù lạm phát cao, thống đốc bị thay nhiều lần, lạm phát lên khoảng 85,5% vào tháng 10/2022 (TurkStat) và đồng lira mất giá mạnh; sau bầu cử 5/2023, NHTW quay về chính sách chính thống, nâng lãi suất lên 50% vào tháng 3/2024. Ở Mỹ, **Thỏa thuận Bộ Tài chính – Fed năm 1951** chấm dứt việc Fed neo lợi suất trái phiếu chính phủ thời hậu chiến — cột mốc của độc lập NHTW hiện đại.`,
  distinctions: `- **Thống trị tài khóa vs phối hợp chính sách:** phối hợp là tự nguyện, có giới hạn, minh bạch; thống trị là NHTW bị ép.
- **Thống trị tài khóa vs [[financial-repression|kìm hãm tài chính]]:** kìm hãm tài chính là bộ công cụ có thể phục vụ thống trị tài khóa.
- **Độc lập pháp lý vs độc lập thực tế.**`,
  critical: `Độc lập NHTW không phải lúc nào cũng tốt tuyệt đối: trong khủng hoảng sâu (2008, 2020), phối hợp tài khóa – tiền tệ là cần thiết; câu hỏi là ranh giới và lối thoát. Một số nhà kinh tế cho rằng các nền kinh tế phát triển nợ cao đang tiến dần vào vùng thống trị tài khóa “mềm”; số khác cho rằng uy tín NHTW vẫn vững. Bản thân lý thuyết mức giá tài khóa cũng còn gây tranh cãi lớn.`,
  questions: [
    { q: 'Một nước có nợ công 120% GDP, kỳ hạn bình quân 3 năm, lạm phát tăng lên 8%. Vì sao NHTW có thể khó tăng lãi suất, và hậu quả nếu không tăng là gì?', a: `Tăng lãi suất 3–4 điểm phần trăm làm chi phí lãi tăng nhanh (nợ kỳ hạn ngắn tái định giá nhanh) — có thể thêm vài phần trăm GDP chi phí lãi mỗi năm → áp lực chính trị lớn; ngân hàng nắm trái phiếu chính phủ chịu lỗ. Nếu không tăng: lãi suất thực âm sâu → kỳ vọng lạm phát mất neo, nội tệ mất giá, vốn tháo chạy, lạm phát dai dẳng — cuối cùng lãi suất thị trường vẫn tăng nhưng kèm phần bù rủi ro. Lối ra bền vững: **điều chỉnh tài khóa đáng tin** cộng **NHTW độc lập**.` }
  ],
  sources: ['Sargent, T. & Wallace, N. (1981) — Some Unpleasant Monetarist Arithmetic', 'Leeper, E. (1991) — Equilibria under “active” and “passive” monetary and fiscal policies. Journal of Monetary Economics', 'TurkStat — Consumer Price Index (10/2022); Central Bank of the Republic of Türkiye — Quyết định lãi suất 3/2024', 'Congressional Budget Office — The Budget and Economic Outlook (các số 2024–2025)']
},
{
  id: 'financial-repression', en: 'Financial Repression', vi: 'Kìm hãm tài chính', domain: 'B', cat: 3, level: 3,
  cfa: ['II-ECO', 'III-AA'], prereq: ['policy-rate', 'inflation'],
  summary: 'Kìm hãm tài chính là khi nhà nước dùng quy định để giữ chi phí vốn thấp cho khu vực được ưu tiên — thường là chính phủ — khiến người tiết kiệm nhận lãi suất thực thấp hoặc âm. Đó là một dạng thuế ngầm chuyển của cải từ người gửi tiền sang người vay.',
  definition: `Thuật ngữ do McKinnon và Shaw (1973) đưa ra, được Reinhart & Sbrancia (2015) phân tích lại trong bối cảnh nợ công. Công cụ điển hình: **trần lãi suất** tiền gửi/cho vay; yêu cầu (chính thức hay ngầm) ngân hàng, quỹ hưu trí nắm trái phiếu chính phủ; **tín dụng chỉ định** cho ngành hoặc DNNN; **kiểm soát vốn** ngăn tiền chạy ra nước ngoài; hạn chế gia nhập ngành ngân hàng; dự trữ bắt buộc cao không trả lãi.`,
  intuition: `Một làng chỉ có một quỹ tiết kiệm, trả lãi 3%/năm trong khi giá cả tăng 6%/năm, và dân làng không được mang tiền sang làng khác. Tiền tiết kiệm mất 3% sức mua mỗi năm, còn quỹ cho trưởng làng vay rẻ để làm công trình. Thực chất, dân làng đang âm thầm trả một phần chi phí công trình — mà không có lá phiếu nào về khoản thuế đó.`,
  mechanism: `1. Giữ lãi suất danh nghĩa thấp bằng quy định trong khi lạm phát cao hơn → **lãi suất thực âm**.
2. Kiểm soát vốn và hạn chế kênh đầu tư → người tiết kiệm không có lối thoát, buộc phải giữ tiền trong hệ thống.
3. Nợ công được tài trợ rẻ → tỷ lệ nợ/GDP giảm dần nhờ lạm phát và lãi suất thực âm (“thanh lý nợ”) — Reinhart & Sbrancia ước tính cơ chế này giúp nhiều nước phát triển giảm mạnh nợ công giai đoạn 1945–1980.
4. Tín dụng chỉ định → vốn chảy vào khu vực ưu tiên thay vì nơi hiệu quả nhất → méo mó [[capital-allocation|phân bổ vốn]].
5. Người tiết kiệm phản ứng bằng cách tìm kênh ngoài hệ thống — vàng, ngoại tệ, bất động sản, chuyển tiền ra nước ngoài ([[capital-flight]]) — tạo bong bóng tài sản thực hoặc áp lực tỷ giá.`,
  professional: `Nhà quản lý tài sản tư nhân hỏi: **lãi suất thực sau thuế và lạm phát là bao nhiêu?** Nếu âm kéo dài, họ dịch chuyển sang tài sản thực. Nhà phân tích rủi ro quốc gia nhận diện kìm hãm tài chính như một cách **“vỡ nợ mềm”** — xóa nợ bằng lạm phát thay vì tái cơ cấu công khai. Nhà kinh tế phát triển tranh luận về vai trò của nó trong mô hình tăng trưởng Đông Á.`,
  phrases: [
    '“Lãi suất thực âm là thuế đánh vào người tiết kiệm.” — cách nói ngắn gọn về kìm hãm tài chính.',
    '“Họ sẽ thoát nợ bằng lạm phát (inflate away the debt).” — giảm nợ thực qua lạm phát và lãi suất thấp.',
    '“Tiền đang tìm lối thoát vào vàng và bất động sản.” — phản ứng của người tiết kiệm.'
  ],
  implications: `- **[[public-debt|Nợ công]]** giảm theo thời gian dù không có thặng dư ngân sách.
- **Người tiết kiệm** (nhất là người già, người có thu nhập cố định) chịu thiệt.
- **Phân bổ vốn** kém hiệu quả, năng suất giảm.
- **Bong bóng tài sản thực** và áp lực tháo chạy vốn.
- **Ngân hàng:** biên lãi được “bảo vệ” bởi trần lãi suất huy động nhưng phải chịu chỉ định tín dụng.`,
  corporate: `Trong môi trường kìm hãm tài chính, doanh nghiệp được ưu tiên (DNNN, ngành chiến lược) vay rẻ và dễ, có thể đầu tư quá mức vào dự án ROIC thấp; doanh nghiệp tư nhân nhỏ bị xếp hàng, phải dùng tín dụng phi chính thức đắt đỏ. Chênh lệch chi phí vốn này giải thích một phần khoảng cách năng suất giữa hai khu vực.`,
  vietnam: `Một số yếu tố của kìm hãm tài chính hiện diện trong lịch sử điều hành ở Việt Nam: **trần lãi suất huy động** cho kỳ hạn ngắn do NHNN quy định; **hạn mức tăng trưởng tín dụng** ([[credit-quota]]); định hướng tín dụng vào lĩnh vực ưu tiên; kiểm soát vốn một phần. Năm 2011, khi lạm phát bình quân khoảng 18,6% trong khi trần lãi suất huy động được giữ ở 14%/năm, lãi suất thực tiền gửi âm — người dân chuyển sang vàng và USD, và NHNN phải siết quản lý thị trường vàng và ngoại tệ. Cần thấy đây là các công cụ ổn định vĩ mô trong điều kiện thị trường tài chính chưa phát triển, không đơn thuần là “thu thuế ngầm” — nhưng tác động phân phối và phân bổ vốn của chúng vẫn tồn tại.`,
  global: `Sau Thế chiến II, Mỹ và Anh giảm mạnh tỷ lệ nợ công/GDP một phần nhờ lãi suất thực âm, trần lãi suất (Regulation Q ở Mỹ) và kiểm soát vốn — Reinhart & Sbrancia (2015) ước tính “hiệu ứng thanh lý” này tương đương vài phần trăm GDP mỗi năm ở một số nước. Trung Quốc nhiều thập kỷ duy trì lãi suất tiền gửi thấp có kiểm soát để tài trợ rẻ cho DNNN và hạ tầng, đi kèm kiểm soát vốn chặt — một phần lý do hộ gia đình Trung Quốc dồn tiết kiệm vào bất động sản (xem [[case-china-property]]).`,
  distinctions: `- **Kìm hãm tài chính vs lãi suất thấp do thị trường:** kìm hãm dùng quy định ép lãi suất xuống và đi kèm hạn chế lối thoát.
- **Kìm hãm tài chính vs [[fiscal-dominance|thống trị tài khóa]]:** một bên là công cụ, một bên là trạng thái quan hệ chính sách.
- **Kìm hãm vs quy định an toàn vĩ mô:** cùng là quy định, khác mục tiêu (tài trợ rẻ vs giảm rủi ro hệ thống) — ranh giới có thể mờ.`,
  critical: `Kinh nghiệm Đông Á (Nhật, Hàn Quốc, Đài Loan thời kỳ tăng trưởng nhanh) cho thấy kìm hãm tài chính có kiểm soát từng đi kèm tăng trưởng cao — một số nhà kinh tế (như Stiglitz) lập luận rằng kìm hãm “nhẹ” có thể hữu ích khi thị trường chưa hoàn hảo. Phê phán: nó ngầm trợ cấp khu vực ưu tiên, khuyến khích đầu tư quá mức, tạo bong bóng và để lại hệ thống tài chính kém phát triển — vấn đề mà Nhật và Trung Quốc về sau phải trả giá.`,
  questions: [
    { q: 'Lãi suất tiết kiệm 4,5%, lạm phát 3,5%, lãi tiền gửi không chịu thuế, nhưng giá bất động sản tăng 15%/năm. Hộ gia đình sẽ phản ứng thế nào và điều đó có hệ quả vĩ mô gì? (số liệu giả định)', a: `Lãi suất thực dương nhẹ (khoảng 1%) nhưng thấp xa so với lợi suất kỳ vọng của bất động sản → hộ gia đình chuyển tiết kiệm sang bất động sản, có thể vay thêm → giá tiếp tục tăng (tự củng cố) → tín dụng tập trung vào bất động sản, rủi ro bong bóng, phân bổ vốn méo mó. Câu hỏi then chốt: **lợi suất bất động sản dựa trên dòng tiền cho thuê hay chỉ dựa trên kỳ vọng tăng giá?**` }
  ],
  sources: ['McKinnon, R. (1973) — Money and Capital in Economic Development; Shaw, E. (1973) — Financial Deepening in Economic Development', 'Reinhart, C. & Sbrancia, M. B. (2015) — The liquidation of government debt. Economic Policy', 'Ngân hàng Nhà nước Việt Nam — Các văn bản quy định lãi suất tối đa đối với tiền gửi bằng đồng Việt Nam', 'Lardy, N. (2008) — Financial Repression in China. Peterson Institute for International Economics Policy Brief']
},
{
  id: 'liquidity-risk', en: 'Liquidity Risk (Funding & Market Liquidity)', vi: 'Rủi ro thanh khoản', domain: 'B', cat: 10, level: 2,
  cfa: ['II-FSA', 'III-DRM', 'I-PM'], prereq: ['bank-business-model'],
  summary: 'Thanh khoản là khả năng có tiền đúng lúc cần với chi phí chấp nhận được. Một tổ chức có thể đủ tài sản để trả hết nợ nhưng vẫn sụp đổ vì không thể biến tài sản thành tiền đủ nhanh.',
  definition: `**Thanh khoản nguồn vốn** (funding liquidity) là khả năng đáp ứng nghĩa vụ thanh toán khi đến hạn (rút tiền gửi, nợ đáo hạn). **Thanh khoản thị trường** (market liquidity) là khả năng bán tài sản nhanh mà không làm giá giảm đáng kể. Basel III dùng hai thước đo: **LCR** (Liquidity Coverage Ratio) — tài sản thanh khoản chất lượng cao phải đủ bù dòng tiền ra ròng trong 30 ngày căng thẳng (≥ 100%); **NSFR** (Net Stable Funding Ratio) — nguồn vốn ổn định phải đủ tài trợ tài sản dài hạn (≥ 100%).`,
  intuition: `Bạn sở hữu căn nhà trị giá 5 tỷ đồng nhưng ngày mai phải trả khoản nợ 200 triệu, trong tài khoản chỉ còn 20 triệu. Bạn “giàu” (tài sản lớn hơn nợ) nhưng **không thanh khoản**. Nếu buộc phải bán nhà trong một tuần, bạn có thể phải giảm giá 30% — lúc đó sự giàu có của bạn thực sự mất đi một phần.`,
  mechanism: `Rủi ro thanh khoản trở nên chết người qua các vòng xoáy:

1. **Rút tiền hàng loạt** (bank run): mô hình Diamond–Dybvig (1983) cho thấy rút tiền có thể là một cân bằng tự thực hiện — mỗi người rút vì sợ người khác rút trước, kể cả khi ngân hàng lành mạnh.
2. **Xoáy thanh khoản nguồn vốn – thị trường** (Brunnermeier & Pedersen, 2009): thiếu tiền → bán tài sản → giá giảm → tài sản đảm bảo mất giá, ký quỹ tăng → thiếu tiền thêm.
3. **Bán tháo** (fire sale): bán dưới giá trị thật biến vấn đề thanh khoản thành vấn đề [[solvency|khả năng trả nợ]].
4. **Lây lan:** ngân hàng tích trữ thanh khoản, ngừng cho nhau vay → thị trường liên ngân hàng đóng băng ([[contagion]]).

Lưới an toàn: **người cho vay cuối cùng** theo nguyên tắc Bagehot (1873) — NHTW cho vay không hạn chế với lãi suất phạt, có tài sản đảm bảo tốt, cho ngân hàng còn khả năng trả nợ; và **bảo hiểm tiền gửi** ngăn rút tiền hoảng loạn. Cả hai đều tạo ra [[moral-hazard|rủi ro đạo đức]].`,
  professional: `Giám đốc ngân quỹ (treasurer) quản lý thang đáo hạn, LCR/NSFR, mức tập trung nguồn vốn và kế hoạch dự phòng thanh khoản. Nhà phân tích hỏi: **tiền gửi được bảo hiểm chiếm bao nhiêu? Khách hàng tập trung đến đâu? Tiền gửi có “dính” không? Tài sản thanh khoản thật sự bán được bao nhiêu trong một tuần căng thẳng?** Bài học từ SVB: trong thời đại ngân hàng số và mạng xã hội, tốc độ rút tiền nhanh hơn mọi giả định trong các mô hình cũ.`,
  phrases: [
    '“Đây là vấn đề thanh khoản hay vấn đề khả năng trả nợ?” — câu hỏi đầu tiên khi một tổ chức gặp khó.',
    '“Tiền gửi không bảo hiểm chạy nhanh như tin nhắn.” — bài học từ SVB năm 2023.',
    '“Thanh khoản là thứ bạn có khi không cần, và biến mất khi bạn cần.” — câu nói quen thuộc của người làm thị trường.'
  ],
  implications: `- **Sụp đổ nhanh:** tổ chức có thể đổ vỡ trong vài ngày dù đang có lãi.
- **Phần bù thanh khoản:** tài sản kém thanh khoản phải có lợi suất cao hơn.
- **Lây lan** sang tổ chức khác qua liên ngân hàng và tâm lý ([[contagion]], [[systemic-risk]]).
- **Doanh nghiệp:** khi ngân hàng căng thẳng thanh khoản, hạn mức tín dụng bị cắt → doanh nghiệp thiếu [[working-capital|vốn lưu động]].`,
  corporate: `Ở cấp doanh nghiệp, rủi ro thanh khoản vận hành tương tự: một nhà thầu có hợp đồng lãi nhưng chủ đầu tư thanh toán chậm, trong khi nợ nhà cung cấp và lương đến hạn. Giải pháp: **hạn mức tín dụng dự phòng có cam kết** (committed facility), dàn trải lịch đáo hạn nợ, giữ đệm tiền mặt tương ứng mức biến động của dòng tiền.`,
  vietnam: `Tháng 10/2022, sau khi lãnh đạo Tập đoàn Vạn Thịnh Phát bị bắt (7/10/2022), người gửi tiền đổ xô rút tiền tại Ngân hàng SCB; NHNN đặt SCB vào diện kiểm soát đặc biệt và tuyên bố bảo đảm khả năng chi trả cho người gửi — một can thiệp kiểu người cho vay cuối cùng. Cùng giai đoạn, thanh khoản hệ thống căng thẳng: lãi suất liên ngân hàng tăng vọt, các ngân hàng cạnh tranh nâng lãi suất huy động, NHNN phải bơm thanh khoản qua thị trường mở. Thị trường trái phiếu doanh nghiệp đồng thời gần như mất hoàn toàn thanh khoản thị trường (xem [[case-vn-bond-2022]]).`,
  global: `Ngày 9/3/2023, người gửi tiền rút khoảng 42 tỷ USD khỏi Silicon Valley Bank chỉ trong một ngày, và yêu cầu rút thêm khoảng 100 tỷ USD được xếp hàng cho sáng hôm sau; ngân hàng bị đóng cửa ngày 10/3/2023 (Federal Reserve, báo cáo đánh giá về giám sát SVB, 4/2023). Năm 2008, Bear Stearns và Lehman Brothers sụp đổ chủ yếu vì mất nguồn vốn repo ngắn hạn — chủ nợ từ chối tái tài trợ qua đêm (xem [[case-svb-2023]], [[case-gfc-2008]]).`,
  distinctions: `- **Thanh khoản vs [[solvency|khả năng trả nợ]]:** có tiền đúng lúc vs tài sản đủ trả nợ. Hai vấn đề có thể chuyển hóa sang nhau.
- **Thanh khoản nguồn vốn vs thanh khoản thị trường.**
- **Rủi ro thanh khoản vs rủi ro lãi suất:** SVB chịu cả hai — lỗ do lãi suất làm người gửi tiền mất niềm tin.
- Ở doanh nghiệp, khái niệm tương ứng gắn với [[working-capital|vốn lưu động]].`,
  critical: `Nguyên tắc Bagehot nghe đơn giản nhưng khó áp dụng: giữa khủng hoảng, rất khó phân biệt “thiếu thanh khoản nhưng còn khả năng trả nợ” với “đã mất khả năng trả nợ”. Quy định LCR có thể khiến các ngân hàng cùng nắm một loại tài sản thanh khoản (trái phiếu chính phủ) — tạo rủi ro tập trung mới. Và bảo đảm toàn bộ tiền gửi trên thực tế (như với SVB) có thể dập tắt rút tiền hôm nay nhưng làm giảm kỷ luật thị trường ngày mai.`,
  questions: [
    { q: 'Vì sao một ngân hàng nắm nhiều trái phiếu chính phủ — tài sản “an toàn nhất” — vẫn có thể gặp khủng hoảng thanh khoản?', a: `(1) Nếu lãi suất tăng mạnh, trái phiếu dài hạn mất giá; bán ra để lấy tiền sẽ **hiện thực hóa lỗ**, có thể làm âm vốn → người gửi mất niềm tin (SVB). (2) Phân loại “giữ đến đáo hạn” che lỗ trên sổ sách nhưng không che được với thị trường. (3) Nguồn vốn tập trung, không được bảo hiểm có thể rút nhanh hơn khả năng bán hoặc cầm cố. (4) Nếu nhiều ngân hàng cùng bán, giá giảm thêm. **An toàn tín dụng ≠ an toàn lãi suất ≠ an toàn thanh khoản.**` }
  ],
  sources: ['Diamond, D. & Dybvig, P. (1983) — Bank Runs, Deposit Insurance, and Liquidity. Journal of Political Economy', 'Brunnermeier, M. & Pedersen, L. (2009) — Market Liquidity and Funding Liquidity. Review of Financial Studies', 'Bagehot, W. (1873) — Lombard Street: A Description of the Money Market', 'Board of Governors of the Federal Reserve System (4/2023) — Review of the Federal Reserve’s Supervision and Regulation of Silicon Valley Bank', 'Basel Committee — Basel III: The Liquidity Coverage Ratio (2013); The Net Stable Funding Ratio (2014)']
},
{
  id: 'solvency', en: 'Solvency & Capital Adequacy', vi: 'Khả năng trả nợ & an toàn vốn', short: 'Khả năng trả nợ (Solvency)', domain: 'B', cat: 10, level: 2,
  cfa: ['I-FSA', 'II-FSA', 'I-FI'], prereq: ['bank-business-model'],
  summary: 'Một tổ chức có khả năng trả nợ khi giá trị tài sản vượt nghĩa vụ nợ — tức vốn chủ dương. Vốn chủ là tấm đệm hấp thụ thua lỗ; khi tấm đệm mỏng, một cú sốc nhỏ cũng đủ khiến chủ nợ chịu thiệt.',
  definition: `**Khả năng trả nợ** (solvency) phản ánh sức khỏe dài hạn: tổng tài sản (theo giá trị thực) so với tổng nợ phải trả. Lưu ý thuật ngữ: trong tiếng Việt, “khả năng thanh toán” hay bị dùng lẫn cho cả thanh khoản (liquidity) lẫn solvency — cần phân biệt rõ. Với ngân hàng, **hệ số an toàn vốn** CAR = vốn tự có / tài sản có rủi ro quy đổi (RWA). Theo Basel III: vốn cấp 1 phổ thông (CET1) tối thiểu 4,5% RWA cộng đệm bảo toàn vốn 2,5%; tổng vốn tối thiểu 8% RWA (chưa kể các đệm khác).`,
  intuition: `Một quán ăn có tổng tài sản (bếp, bàn ghế, hàng tồn) 1 tỷ đồng, nợ 900 triệu. Vốn chủ 100 triệu là tấm đệm. Nếu một lô hàng hỏng làm mất 50 triệu, quán vẫn còn vốn; nếu mất 150 triệu, quán đã mất khả năng trả nợ — dù vẫn mở cửa bán hàng, chủ nợ chắc chắn không được trả đủ. *(Ví dụ giả định)*`,
  mechanism: `- **Đòn bẩy khuếch đại lỗ:** tài sản gấp 10 lần vốn chủ thì lỗ 5% tài sản xóa 50% vốn chủ ([[financial-leverage]]).
- **Tài sản có rủi ro quy đổi** (RWA): mỗi loại tài sản có hệ số rủi ro (trái phiếu chính phủ nội tệ 0%; cho vay doanh nghiệp, bất động sản cao hơn) — quyết định cần bao nhiêu vốn.
- **Nguồn đe dọa vốn:** lỗ tín dụng (nợ xấu), lỗ thị trường ([[duration]] — trái phiếu mất giá khi lãi suất tăng), lỗ vận hành, gian lận.
- **Vốn và tạo tín dụng:** khi vốn mỏng, ngân hàng co tín dụng để giữ CAR — làm suy thoái sâu hơn ([[money-creation]]).
- **Chuyển hóa hai chiều:** mất khả năng trả nợ → người gửi rút tiền → khủng hoảng thanh khoản; và bán tháo vì thiếu thanh khoản → lỗ → mất khả năng trả nợ ([[liquidity-risk]]).
- **Nợ được “ngụy trang”:** cơ cấu lại nợ, đảo nợ (evergreening) có thể trì hoãn ghi nhận lỗ, khiến vốn báo cáo cao hơn vốn thực.`,
  professional: `Thanh tra và nhà phân tích ngân hàng nhìn **vốn thực** chứ không chỉ vốn báo cáo: cộng thêm nợ tái cơ cấu, trái phiếu doanh nghiệp rủi ro, tài sản thế chấp định giá cao, lỗ chưa ghi nhận trên trái phiếu. Chuyên viên tín dụng doanh nghiệp xem nợ ròng/vốn chủ, khả năng trả lãi và giá trị thanh lý tài sản. Trong tái cấu trúc, câu hỏi then chốt là: **“thiếu hụt vốn bao nhiêu, và ai bù — cổ đông, chủ nợ hay nhà nước?”**`,
  phrases: [
    '“Ngân hàng này vốn mỏng, cần tăng vốn trước khi tăng trưởng.” — CAR sát ngưỡng tối thiểu.',
    '“Lỗ chưa thực hiện đủ xóa vốn chủ.” — vốn kinh tế âm dù vốn kế toán dương (trường hợp SVB).',
    '“Gia hạn và giả vờ (extend and pretend).” — gia hạn nợ để tránh ghi nhận lỗ.'
  ],
  implications: `- **[[credit-spread|Chênh lệch tín dụng]]** của tổ chức tăng khi vốn mỏng.
- **Tăng trưởng tín dụng** bị giới hạn bởi vốn.
- **Cổ đông bị pha loãng** khi phải tăng vốn giữa khủng hoảng.
- **Chi phí xã hội:** ngân hàng mất khả năng trả nợ thường được cứu bằng tiền công ([[systemic-risk]], [[sovereign-risk]]).`,
  corporate: `Một doanh nghiệp xây dựng có vốn chủ 500 tỷ, tổng tài sản 4.000 tỷ, trong đó 1.500 tỷ là phải thu từ các chủ đầu tư bất động sản đang gặp khó. Nếu một nửa số phải thu đó không thu được, lỗ 750 tỷ đã vượt vốn chủ: doanh nghiệp mất khả năng trả nợ dù báo cáo vẫn lãi. Chuyên viên tín dụng phải **kiểm tra sức chịu đựng chất lượng tài sản** thay vì tin vào số dư sổ sách. *(Ví dụ giả định)*`,
  vietnam: `Việt Nam áp dụng chuẩn an toàn vốn theo Basel II (Thông tư 41/2016/TT-NHNN và các sửa đổi) với CAR tối thiểu 8%; một số ngân hàng đã áp dụng thêm các cấu phần của Basel III. Giai đoạn 2011–2015 cho thấy rõ khoảng cách giữa vốn báo cáo và vốn thực: nhiều ngân hàng nhỏ có nợ xấu ẩn và sở hữu chéo khiến vốn thực âm — NHNN phải mua lại ba ngân hàng với giá 0 đồng (2015), và Công ty Quản lý tài sản VAMC (thành lập 2013) mua nợ xấu bằng trái phiếu đặc biệt để ngân hàng có thời gian trích lập (xem [[case-vn-credit-cycle]]). Bài học: **vốn chỉ có ý nghĩa khi tài sản được định giá đúng**.`,
  global: `Cuối năm 2022, SVB có khoản lỗ chưa thực hiện khoảng 15 tỷ USD trên danh mục trái phiếu giữ đến đáo hạn — gần bằng toàn bộ vốn chủ sở hữu khoảng 16 tỷ USD (báo cáo thường niên 2022 của SVB Financial Group). Theo kế toán, ngân hàng vẫn đủ vốn; theo giá trị thị trường, vốn gần như đã bị xóa. Khi thị trường nhận ra, khủng hoảng thanh khoản xảy ra chỉ trong khoảng 48 giờ (xem [[case-svb-2023]]).`,
  distinctions: `- **Solvency vs [[liquidity-risk|thanh khoản]]:** đủ tài sản vs đủ tiền đúng lúc.
- **Vốn kế toán vs vốn kinh tế:** vốn kinh tế phản ánh giá trị thị trường và lỗ chưa ghi nhận.
- **CAR vs tỷ lệ đòn bẩy:** CAR dùng tài sản quy đổi theo rủi ro; tỷ lệ đòn bẩy Basel III (vốn cấp 1 / tổng tài sản không trọng số, tối thiểu 3%) là lưới an toàn khi trọng số rủi ro sai.`,
  critical: `Trọng số rủi ro có thể sai có hệ thống: trước 2008, tài sản xếp hạng AAA có trọng số thấp nhưng thực tế rất rủi ro; trái phiếu chính phủ Hy Lạp có trọng số 0% ở châu Âu. Ngân hàng còn có động cơ “tối ưu hóa RWA” để giảm vốn yêu cầu. Vì vậy chuyên gia luôn đối chiếu CAR với tỷ lệ vốn/tổng tài sản đơn giản và với chất lượng tài sản thực tế (Admati & Hellwig, 2013, lập luận rằng ngân hàng nên giữ vốn chủ cao hơn nhiều so với quy định hiện hành).`,
  questions: [
    { q: 'Ngân hàng X báo cáo CAR 11%, nợ xấu 1,5%. Bạn phát hiện thêm: 6% dư nợ là nợ được cơ cấu lại thời hạn, và ngân hàng nắm trái phiếu bất động sản bằng 8% tổng tài sản. Làm sao ước tính “vốn thực”?', a: `Lập **kịch bản tổn thất**: giả định tỷ lệ tổn thất cho nợ cơ cấu (ví dụ 30–50%) và trái phiếu bất động sản (ví dụ 20–40%), trừ phần dự phòng đã trích, rồi trừ lỗ ước tính khỏi vốn tự có; điều chỉnh RWA (trái phiếu bất động sản có trọng số cao). So sánh CAR điều chỉnh với ngưỡng 8%. Kiểm tra thêm định giá tài sản thế chấp và sở hữu chéo có thể làm “thổi phồng” vốn. Kết luận thường là một **khoảng**, không phải một điểm.` }
  ],
  sources: ['Basel Committee on Banking Supervision — Basel III: A global regulatory framework (2010, hoàn thiện 2017)', 'Thông tư 41/2016/TT-NHNN quy định tỷ lệ an toàn vốn đối với ngân hàng, chi nhánh ngân hàng nước ngoài', 'SVB Financial Group — Form 10-K năm 2022', 'Admati, A. & Hellwig, M. (2013) — The Bankers’ New Clothes. Princeton University Press']
},
{
  id: 'systemic-risk', en: 'Systemic Risk', vi: 'Rủi ro hệ thống (tài chính)', short: 'Rủi ro hệ thống', domain: 'B', cat: 10, level: 3,
  cfa: ['I-PM', 'III-DRM'], prereq: ['liquidity-risk', 'solvency'],
  summary: 'Rủi ro hệ thống là nguy cơ cả hệ thống tài chính ngừng vận hành — không phải vì một tổ chức yếu, mà vì các tổ chức kết nối, giống nhau và cùng phụ thuộc vào niềm tin. Cái chết của một mắt xích có thể kéo cả chuỗi.',
  definition: `Rủi ro hệ thống (systemic risk) là nguy cơ đổ vỡ hoặc căng thẳng ở một phần của hệ thống tài chính lan rộng, làm suy giảm nghiêm trọng khả năng cung cấp dịch vụ tài chính (tín dụng, thanh toán) cho nền kinh tế thực. Cần phân biệt với **systematic risk** trong lý thuyết danh mục — rủi ro thị trường không đa dạng hóa được, đo bằng beta. Chính sách nhằm vào rủi ro hệ thống gọi là **chính sách an toàn vĩ mô** (macroprudential policy).`,
  intuition: `Một tòa nhà có nhiều căn hộ dùng chung hệ thống điện. Mỗi căn có cầu dao riêng an toàn, nhưng nếu tất cả cùng bật máy lạnh trong một đợt nắng nóng, hệ thống chung quá tải và cả tòa nhà mất điện — kể cả những căn dùng điện rất cẩn thận. Rủi ro nằm ở **hệ thống chung**, không ở từng căn.`,
  mechanism: `Rủi ro hệ thống có hai chiều:

1. **Chiều thời gian** (thuận chu kỳ): đòn bẩy, tín dụng, giá tài sản cùng tăng trong bùng nổ và cùng sụp khi đảo chiều — vì các tổ chức dùng mô hình giống nhau và tài sản đảm bảo giống nhau ([[business-cycle]], [[asset-bubble]]).
2. **Chiều cấu trúc:** kết nối qua cho vay liên ngân hàng, phái sinh, hệ thống thanh toán; tập trung vào cùng loại tài sản; tổ chức “quá lớn, quá kết nối để sụp đổ”.

Kênh khuếch đại: bán tháo đồng loạt, rút thanh khoản, [[contagion|lây lan]] tâm lý, kế toán theo giá thị trường, yêu cầu ký quỹ tăng đột ngột.

Công cụ an toàn vĩ mô: đệm vốn phản chu kỳ (CCyB), phụ phí vốn với ngân hàng quan trọng hệ thống (G-SIB, D-SIB), giới hạn tỷ lệ cho vay/giá trị tài sản (LTV) và nợ/thu nhập (DTI), kiểm tra sức chịu đựng toàn hệ thống, cơ chế xử lý đổ vỡ có trật tự.`,
  professional: `Cơ quan an toàn vĩ mô (FSOC ở Mỹ, Ủy ban Chính sách tài chính ở Anh) tìm **điểm yếu chung** thay vì chỉ điểm yếu của từng tổ chức. Nhà đầu tư quản lý **rủi ro đuôi** (tail risk) bằng câu hỏi: tương quan giữa các tài sản sẽ ra sao khi khủng hoảng (thường tăng vọt)? Nhà kinh tế dùng các thước đo như CoVaR, SRISK để ước tính đóng góp của từng tổ chức vào rủi ro chung.`,
  phrases: [
    '“Trong khủng hoảng, mọi tương quan tiến về 1.” — đa dạng hóa thất bại đúng lúc cần nhất.',
    '“Quá lớn, quá kết nối để sụp đổ.” — tổ chức mà đổ vỡ của nó gây sụp đổ dây chuyền.',
    '“Rủi ro đang dịch chuyển ra khỏi hệ thống ngân hàng.” — sang các quỹ và ngân hàng bóng ít được giám sát.'
  ],
  implications: `- **Khủng hoảng tài chính** và suy thoái sâu, kéo dài.
- **Chi phí tài khóa** cứu trợ, chuyển hóa thành rủi ro chủ quyền ([[sovereign-risk]]).
- **Quy định chặt hơn** sau mỗi khủng hoảng (Basel III, Dodd-Frank).
- **Định giá:** phần bù rủi ro đuôi trong giá quyền chọn và trái phiếu.`,
  corporate: `Một tập đoàn lớn vay từ hàng chục ngân hàng, phát hành trái phiếu cho hàng chục nghìn nhà đầu tư, nhận tiền đặt cọc của hàng nghìn người mua nhà và có hàng trăm nhà thầu phụ. Nếu tập đoàn vỡ nợ, thiệt hại lan qua nhiều kênh cùng lúc — rủi ro hệ thống đến từ khu vực phi tài chính, điều Trung Quốc đã đối mặt với Evergrande (xem [[case-china-property]]).`,
  vietnam: `Rủi ro hệ thống ở Việt Nam gắn với: hệ thống tài chính dựa vào ngân hàng; tín dụng và tài sản đảm bảo tập trung vào bất động sản; **sở hữu chéo** và **cho vay nhóm liên quan** giữa ngân hàng và tập đoàn ([[connected-lending]]). Vụ SCB – Vạn Thịnh Phát (2022) cho thấy một tập đoàn có thể chi phối một ngân hàng lớn qua nhiều pháp nhân, và sự đổ vỡ lan sang thị trường trái phiếu và tâm lý người gửi tiền toàn hệ thống. **Luật Các tổ chức tín dụng 2024** siết giới hạn sở hữu cổ phần (cổ đông tổ chức tối đa 10%, cổ đông cùng người có liên quan tối đa 15% vốn điều lệ) và quy định lộ trình giảm dần giới hạn cấp tín dụng cho một khách hàng và nhóm khách hàng liên quan.`,
  global: `Năm 2008, AIG — một công ty bảo hiểm — trở thành điểm nghẽn hệ thống vì đã bán lượng lớn hợp đồng hoán đổi rủi ro tín dụng (CDS) cho các ngân hàng toàn cầu mà không đủ vốn bảo đảm. Chính phủ Mỹ phải giải cứu AIG, bắt đầu bằng khoản vay 85 tỷ USD từ Fed ngày 16/9/2008, vì để AIG đổ sẽ khiến các ngân hàng đối tác chịu lỗ dây chuyền. Năm 2023, Credit Suisse — một ngân hàng quan trọng toàn cầu — được xử lý bằng việc sáp nhập vào UBS dưới sự thúc đẩy của chính quyền Thụy Sĩ.`,
  distinctions: `- **Systemic risk vs systematic risk:** rủi ro sụp đổ hệ thống tài chính vs rủi ro thị trường (beta) — tiếng Việt hay dịch chung là “rủi ro hệ thống”, cần phân biệt theo ngữ cảnh.
- **An toàn vi mô vs an toàn vĩ mô:** từng tổ chức an toàn không có nghĩa cả hệ thống an toàn (ngụy biện hợp thành).
- **Rủi ro hệ thống vs [[contagion|lây lan]]:** lây lan là một cơ chế; rủi ro hệ thống là trạng thái tổng thể.`,
  critical: `Đo lường rủi ro hệ thống rất khó vì nó nằm ở các kết nối và hành vi tập thể khi khủng hoảng, không quan sát được lúc bình thường. Quy định chặt với ngân hàng có thể đẩy rủi ro sang khu vực ít được giám sát (quỹ, tín dụng tư nhân). Và chính việc nhà nước luôn can thiệp để ngăn rủi ro hệ thống có thể tạo ra [[moral-hazard|rủi ro đạo đức]] làm rủi ro hệ thống lớn hơn về dài hạn.`,
  questions: [
    { q: 'Mỗi ngân hàng trong hệ thống đều đủ vốn và thanh khoản theo quy định, nhưng cả hệ thống vẫn có thể khủng hoảng. Giải thích bằng ít nhất ba cơ chế.', a: `(1) **Tập trung chung:** tất cả cùng cho vay bất động sản → một cú sốc giá đánh vào toàn bộ. (2) **Bán tháo đồng loạt:** một ngân hàng bán tài sản làm giá giảm, gây lỗ cho ngân hàng khác nắm tài sản tương tự. (3) **Kết nối liên ngân hàng:** đổ vỡ của một bên tạo lỗ và nghi ngờ với bên khác → thị trường liên ngân hàng đóng băng. (4) **Lây lan tâm lý:** người gửi rút tiền ở các ngân hàng “giống” ngân hàng gặp nạn. (5) **Mô hình rủi ro giống nhau** khiến hành vi đồng pha. Vì vậy cần an toàn vĩ mô bên cạnh an toàn vi mô.` }
  ],
  sources: ['Brunnermeier, M. et al. (2009) — The Fundamental Principles of Financial Regulation. Geneva Reports on the World Economy 11', 'Adrian, T. & Brunnermeier, M. (2016) — CoVaR. American Economic Review', 'IMF/FSB/BIS (2009) — Guidance to Assess the Systemic Importance of Financial Institutions, Markets and Instruments', 'Luật Các tổ chức tín dụng số 32/2024/QH15', 'Financial Crisis Inquiry Commission (2011) — The Financial Crisis Inquiry Report']
},
{
  id: 'regulatory-capture', en: 'Regulatory Capture', vi: 'Thâu tóm cơ quan quản lý', short: 'Thâu tóm quản lý', domain: 'B', cat: 10, level: 3,
  cfa: ['I-ETH'], prereq: [],
  summary: 'Thâu tóm cơ quan quản lý xảy ra khi cơ quan được lập ra để giám sát một ngành lại dần phục vụ lợi ích của chính ngành đó thay vì lợi ích công. Nó hiếm khi là một vụ hối lộ trắng trợn; thường là sự chi phối tinh vi qua thông tin, con người và tư duy.',
  definition: `Khái niệm được George Stigler hệ thống hóa trong “The Theory of Economic Regulation” (1971): quy định thường được ngành “mua” và thiết kế chủ yếu vì lợi ích của ngành. Các hình thức: **thâu tóm vật chất** (lợi ích tài chính, “cửa xoay” — nhân sự đi lại giữa cơ quan quản lý và ngành); **thâu tóm nhận thức** (cognitive capture) — cơ quan quản lý dần chia sẻ thế giới quan và giả định của ngành; **thâu tóm thông tin** — phụ thuộc vào dữ liệu và chuyên môn do chính ngành cung cấp.`,
  intuition: `Một trọng tài bóng đá ăn uống, đi lại cùng một đội suốt mùa giải, nghe họ giải thích luật mỗi ngày và biết sau khi giải nghệ có thể làm việc cho đội đó. Không ai đưa phong bì, nhưng các quyết định “bên lề” dần nghiêng về một phía.`,
  mechanism: `Điều kiện thuận lợi cho thâu tóm:

- **Bất cân xứng lợi ích:** ngành có lợi ích tập trung và lớn; công chúng có lợi ích phân tán và nhỏ (lý thuyết hành động tập thể của Olson).
- **Bất cân xứng thông tin và chuyên môn:** ngành hiểu sản phẩm phức tạp hơn cơ quan quản lý.
- **Cửa xoay:** chuyên viên quản lý kỳ vọng việc làm lương cao trong ngành.
- **Mục tiêu kép:** cơ quan vừa phát triển ngành vừa giám sát ngành dễ xung đột vai trò.
- **Thiếu minh bạch và trách nhiệm giải trình.**

Hệ quả: giám sát lỏng lẻo, quy định tạo rào cản gia nhập bảo vệ doanh nghiệp hiện hữu, xử lý vi phạm nhẹ tay → rủi ro tích tụ ([[systemic-risk]]) và lợi ích chuyển từ công chúng sang nhóm lợi ích.`,
  professional: `Nhà đầu tư và nhà phân tích rủi ro quốc gia đánh giá **chất lượng thể chế**: cơ quan giám sát có độc lập, minh bạch, đủ nguồn lực và chịu trách nhiệm giải trình không? Chuyên gia tuân thủ hiểu rằng “được cơ quan quản lý chấp thuận” không đồng nghĩa với an toàn. Khi đánh giá doanh nghiệp, lợi nhuận đến từ “quan hệ” với cơ quan quản lý được xem là kém bền vững — có thể biến mất khi bối cảnh chính trị thay đổi.`,
  phrases: [
    '“Cửa xoay (revolving door).” — nhân sự luân chuyển giữa cơ quan quản lý và ngành được quản lý.',
    '“Quy định được viết để bảo vệ người trong cuộc.” — rào cản gia nhập phục vụ doanh nghiệp hiện hữu.',
    '“Lợi nhuận dựa trên quan hệ, không dựa trên năng lực cạnh tranh.” — rủi ro thể chế với nhà đầu tư.'
  ],
  implications: `- **Rủi ro hệ thống** tích tụ khi giám sát lỏng lẻo.
- **Phân bổ vốn kém hiệu quả** và cạnh tranh bị hạn chế ([[capital-allocation]]).
- **Chi phí cho công chúng:** giá cao hơn, cứu trợ, mất niềm tin.
- **Phần bù rủi ro thể chế** trong chi phí vốn của quốc gia ([[sovereign-risk]]).`,
  corporate: `Một doanh nghiệp có thể thu lợi lớn nhờ ưu đãi đất đai, giấy phép hay quy hoạch có được qua quan hệ. Nhà đầu tư dày dạn chiết khấu mạnh loại lợi nhuận này: khi thay đổi nhân sự hoặc có chiến dịch chống tham nhũng, nó có thể biến thành rủi ro pháp lý, đình trệ dự án và tổn thất danh tiếng.`,
  vietnam: `Các vụ án lớn trong lĩnh vực ngân hàng, trái phiếu và bất động sản được xét xử ở Việt Nam những năm gần đây — trong đó có trường hợp cán bộ thanh tra, giám sát nhận hối lộ để bỏ qua sai phạm, như được nêu trong vụ án Vạn Thịnh Phát – SCB — cho thấy rủi ro của việc cơ quan giám sát bị chi phối. Công tác phòng, chống tham nhũng được đẩy mạnh từ khoảng năm 2016, cùng các luật mới (Luật Các tổ chức tín dụng 2024; các luật Đất đai, Nhà ở, Kinh doanh bất động sản), tác động đến cách thị trường đánh giá rủi ro thể chế: một mặt tăng tuân thủ và minh bạch, mặt khác trong ngắn hạn có thể làm chậm việc phê duyệt dự án.`,
  global: `Trước khủng hoảng 2008, Cơ quan Giám sát các tổ chức tiết kiệm của Mỹ (OTS) bị phê phán vì các tổ chức có thể “chọn” cơ quan quản lý dễ dãi hơn; OTS bị giải thể theo Đạo luật Dodd-Frank (2010). Vụ Boeing 737 MAX (2018–2019) thường được dẫn làm ví dụ ngoài tài chính: Cục Hàng không Liên bang Mỹ (FAA) đã ủy quyền một phần công việc chứng nhận cho chính nhân viên Boeing — báo cáo điều tra của Hạ viện Mỹ (2020) chỉ ra nhiều vấn đề trong cơ chế này.`,
  distinctions: `- **Thâu tóm quản lý vs tham nhũng:** tham nhũng là một hình thức; thâu tóm nhận thức có thể xảy ra mà không ai vi phạm pháp luật.
- **Thâu tóm vs vận động chính sách (lobbying) hợp pháp:** ranh giới là minh bạch và cân bằng tiếng nói các bên.
- **Thâu tóm quản lý vs [[moral-hazard|rủi ro đạo đức]]:** rủi ro đạo đức là động cơ của bên được bảo vệ; thâu tóm là sự lệch lạc của bên giám sát.`,
  critical: `Lý thuyết thâu tóm đôi khi bị dùng để phản đối mọi quy định (“quy định nào rồi cũng bị thâu tóm, nên bỏ đi”). Phản biện: thị trường không được quản lý cũng có những thất bại lớn. Lời giải là **thiết kế thể chế chống thâu tóm**: minh bạch, luân chuyển, thời gian cách ly với “cửa xoay”, trách nhiệm giải trình, tiếng nói của bên thứ ba (học giả, báo chí, hiệp hội người tiêu dùng). Đây cũng là chủ đề đạo đức nghề nghiệp mà chương trình CFA nhấn mạnh.`,
  questions: [
    { q: 'Bạn là nhà đầu tư nước ngoài cân nhắc mua cổ phần một ngân hàng ở thị trường mới nổi có lợi nhuận rất cao. Dấu hiệu nào cho thấy lợi nhuận có thể dựa trên sự chi phối quản lý thay vì năng lực, và bạn định giá rủi ro đó thế nào?', a: `**Dấu hiệu:** tăng trưởng tín dụng vượt trội vào khách hàng liên quan; được giao hạn mức hoặc ưu đãi vượt các ngân hàng cùng quy mô; xử lý vi phạm nhẹ hơn mặt bằng; nhân sự cấp cao từ cơ quan quản lý; tài sản đảm bảo định giá cao; lịch sử thanh tra thiếu minh bạch. **Định giá:** chiết khấu P/B, cộng phần bù rủi ro quản trị/thể chế, lập kịch bản khi bối cảnh chính trị thay đổi, đòi điều khoản bảo vệ (quyền thông tin, ghế HĐQT).` }
  ],
  sources: ['Stigler, G. (1971) — The Theory of Economic Regulation. Bell Journal of Economics and Management Science', 'Olson, M. (1965) — The Logic of Collective Action. Harvard University Press', 'Carpenter, D. & Moss, D. (eds.) (2014) — Preventing Regulatory Capture. Cambridge University Press', 'U.S. House Committee on Transportation and Infrastructure (2020) — Final Committee Report on the Boeing 737 MAX']
}
]);
