/* Siêu dữ liệu: lĩnh vực, nhóm thuật ngữ, cấp độ, loại quan hệ, CFA, khung so sánh quốc gia */
Atlas.add('levels', [
  { id: 1, label: 'Nền tảng' },
  { id: 2, label: 'Trung cấp' },
  { id: 3, label: 'Nâng cao' }
]);

Atlas.add('domains', [
  {
    id: 'A', short: 'Kinh tế học', name: 'Kinh tế học & hệ thống kinh tế toàn cầu', en: 'Economics & the Global Economic System',
    desc: 'Nền kinh tế tạo ra, phân phối và dao động như thế nào: giá cả, chu kỳ, nợ công, cán cân thanh toán, tỷ giá và các vấn đề thông tin – động cơ.',
    why: 'Mọi quyết định tài chính đều diễn ra **bên trong** một môi trường vĩ mô. Người làm ngân hàng định giá tín dụng theo chu kỳ, nhà đầu tư định giá tài sản theo lãi suất và lạm phát, doanh nghiệp lập kế hoạch theo tỷ giá. Không hiểu vĩ mô, bạn chỉ thấy *giá* mà không thấy *lực* đẩy giá.',
    outline: [
      { t: 'Kinh tế vi mô và vĩ mô', c: [] }, { t: 'Cung và cầu', c: [] }, { t: 'Cấu trúc thị trường và cạnh tranh', c: [] },
      { t: 'Tăng trưởng kinh tế và năng suất', c: [] }, { t: 'Lạm phát và giảm phát', c: ['inflation'] }, { t: 'Thất nghiệp', c: [] },
      { t: 'Chính sách tiền tệ và chính sách tài khóa', c: ['policy-rate', 'public-debt', 'crowding-out'] }, { t: 'Chu kỳ kinh tế', c: ['business-cycle'] },
      { t: 'Nợ công và tài chính công', c: ['public-debt', 'crowding-out'] }, { t: 'Thương mại quốc tế', c: ['current-account'] },
      { t: 'Tỷ giá hối đoái', c: ['exchange-rate'] }, { t: 'Cán cân thanh toán', c: ['balance-of-payments', 'current-account', 'capital-account'] },
      { t: 'Phát triển kinh tế', c: [] }, { t: 'Bất bình đẳng thu nhập và tài sản', c: [] }, { t: 'Kinh tế học hành vi', c: ['asset-bubble'] },
      { t: 'Thông tin bất cân xứng và động cơ', c: ['moral-hazard', 'adverse-selection'] }, { t: 'Kinh tế chính trị và thể chế kinh tế', c: ['regulatory-capture'] }
    ]
  },
  {
    id: 'B', short: 'Tiền tệ & Ngân hàng', name: 'Tiền tệ, ngân hàng & định chế tài chính', en: 'Money, Banking & Financial Institutions',
    desc: 'Tiền và tín dụng được tạo ra, định giá và phân phối ra sao; ngân hàng kiếm tiền và đổ vỡ như thế nào; NHTW và cơ quan quản lý giữ ổn định hệ thống bằng cách nào.',
    why: 'Hệ thống ngân hàng là "hệ tuần hoàn" của nền kinh tế, đặc biệt ở Việt Nam nơi tín dụng ngân hàng là kênh vốn chủ đạo. Hiểu bảng cân đối ngân hàng giúp bạn đọc được vì sao lãi suất thay đổi, vì sao tín dụng bùng nổ hay đóng băng, và vì sao khủng hoảng lan nhanh.',
    outline: [
      { t: 'Bản chất và chức năng của tiền', c: ['money-creation'] }, { t: 'Tạo tiền và tạo tín dụng', c: ['money-creation'] },
      { t: 'Ngân hàng trung ương', c: ['policy-rate', 'quantitative-easing', 'seigniorage'] }, { t: 'Ngân hàng thương mại và mô hình kinh doanh', c: ['bank-business-model'] },
      { t: 'Bảng cân đối ngân hàng', c: ['bank-business-model', 'solvency'] }, { t: 'Tiền gửi và cho vay', c: ['bank-business-model', 'money-creation'] },
      { t: 'Lãi suất', c: ['policy-rate', 'yield-curve'] }, { t: 'Thanh khoản', c: ['liquidity-risk'] }, { t: 'Chu kỳ tín dụng', c: ['business-cycle', 'asset-bubble'] },
      { t: 'Thị trường liên ngân hàng và thị trường tiền tệ', c: ['policy-rate', 'liquidity-risk'] }, { t: 'Trái phiếu chính phủ', c: ['yield-curve', 'sovereign-risk'] },
      { t: 'Trái phiếu doanh nghiệp', c: ['credit-spread'] }, { t: 'Ngân hàng bóng (shadow banking)', c: [] },
      { t: 'Khủng hoảng ngân hàng', c: ['liquidity-risk', 'systemic-risk'] }, { t: 'Quy định tài chính', c: ['solvency', 'regulatory-capture'] },
      { t: 'Ổn định tài chính', c: ['systemic-risk', 'contagion'] }, { t: 'Thống trị tài khóa và kìm hãm tài chính', c: ['fiscal-dominance', 'financial-repression'] },
      { t: 'Hệ thống tiền tệ quốc tế', c: ['dollar-dominance', 'impossible-trinity'] }
    ]
  },
  {
    id: 'C', short: 'Tài chính doanh nghiệp', name: 'Tài chính doanh nghiệp & kinh doanh', en: 'Corporate Finance & Business',
    desc: 'Doanh nghiệp tạo ra tiền, giữ tiền, vay tiền và phân bổ tiền như thế nào — và làm sao biết họ có thực sự tạo ra giá trị.',
    why: 'Doanh nghiệp là nơi vốn được biến thành sản phẩm, việc làm và lợi nhuận. Mọi giá trị trên thị trường chứng khoán, mọi khoản vay ngân hàng, cuối cùng đều dựa vào một câu hỏi: **doanh nghiệp có tạo ra dòng tiền vượt chi phí vốn hay không?**',
    outline: [
      { t: 'Mô hình kinh doanh', c: [] }, { t: 'Cấu trúc doanh thu và chi phí', c: ['operating-leverage'] }, { t: 'Khả năng sinh lời', c: ['roic'] },
      { t: 'Dòng tiền', c: ['free-cash-flow', 'earnings-quality'] }, { t: 'Vốn lưu động', c: ['working-capital', 'cash-conversion-cycle'] },
      { t: 'Báo cáo tài chính và phân tích báo cáo tài chính', c: ['earnings-quality'] }, { t: 'Cấu trúc vốn', c: ['financial-leverage', 'wacc'] },
      { t: 'Chi phí vốn', c: ['cost-of-capital', 'wacc'] }, { t: 'Tài trợ bằng nợ và vốn chủ', c: ['financial-leverage'] },
      { t: 'Phân bổ vốn', c: ['capital-allocation', 'eva'] }, { t: 'Định giá doanh nghiệp', c: ['equity-valuation'] },
      { t: 'Cổ tức và mua lại cổ phiếu', c: ['capital-allocation'] }, { t: 'Mua bán và sáp nhập (M&A)', c: ['private-equity', 'capital-allocation'] }, { t: 'Đầu tư vốn tư nhân (PE)', c: ['private-equity'] },
      { t: 'Đầu tư mạo hiểm (VC)', c: [] }, { t: 'Quản trị công ty', c: ['connected-lending'] }, { t: 'Kiệt quệ tài chính và phá sản', c: ['solvency', 'financial-leverage'] },
      { t: 'Chiến lược kinh doanh và lợi thế cạnh tranh', c: ['roic'] }
    ]
  },
  {
    id: 'D', short: 'Thị trường vốn', name: 'Thị trường vốn & đầu tư', en: 'Capital Markets & Investment',
    desc: 'Thị trường định giá rủi ro và thời gian như thế nào; nhà đầu tư chuyên nghiệp đánh giá cổ phiếu, trái phiếu và nhận diện bong bóng ra sao.',
    why: 'Giá tài sản là nơi mọi kỳ vọng về lãi suất, lợi nhuận, rủi ro và tâm lý gặp nhau. Hiểu cơ chế định giá giúp bạn phân biệt **giá** (thị trường trả) với **giá trị** (dòng tiền chiết khấu), và nhận ra khi hai thứ tách rời nhau.',
    outline: [
      { t: 'Thị trường cổ phiếu', c: ['equity-valuation'] }, { t: 'Thị trường trái phiếu', c: ['yield-curve', 'credit-spread'] }, { t: 'Định giá cổ phiếu', c: ['equity-valuation'] },
      { t: 'Định giá thu nhập cố định', c: ['duration', 'convexity'] }, { t: 'Phân tích cơ bản', c: ['equity-valuation', 'earnings-quality'] },
      { t: 'Vốn hóa thị trường', c: ['equity-valuation'] }, { t: 'Lợi nhuận và dòng tiền', c: ['free-cash-flow'] }, { t: 'Cổ tức', c: ['capital-allocation', 'equity-valuation'] },
      { t: 'Đường cong lợi suất', c: ['yield-curve'] }, { t: 'Chênh lệch tín dụng', c: ['credit-spread'] }, { t: 'Duration và rủi ro lãi suất', c: ['duration', 'convexity'] },
      { t: 'Thị trường ngoại hối', c: ['exchange-rate'] }, { t: 'Hàng hóa cơ bản', c: [] }, { t: 'Bất động sản', c: ['asset-bubble'] }, { t: 'Phái sinh', c: ['fx-hedging'] },
      { t: 'Nhà đầu tư tổ chức', c: ['asset-allocation', 'private-equity'] }, { t: 'Quản lý tài sản và danh mục', c: ['asset-allocation', 'fx-hedging'] }, { t: 'Rủi ro và lợi nhuận', c: ['cost-of-capital'] },
      { t: 'Phân bổ tài sản', c: ['asset-allocation'] }, { t: 'Tâm lý thị trường', c: ['asset-bubble'] }, { t: 'Bong bóng và sụp đổ tài chính', c: ['asset-bubble', 'contagion'] }
    ]
  },
  {
    id: 'E', short: 'Kinh tế chính trị', name: 'Kinh tế chính trị, địa chính trị & tài chính toàn cầu', en: 'Political Economy, Geopolitics & Global Finance',
    desc: 'Quan hệ giữa tiền, thể chế, nhà nước và quyền lực: nợ chủ quyền, dòng vốn quốc tế, cơ chế tỷ giá, vị thế đồng USD.',
    why: 'Các quyết định kinh tế lớn nhất không được đưa ra bởi thị trường mà bởi nhà nước và thể chế. Người làm tài chính quốc tế phải đọc được **ràng buộc chính trị** đằng sau mỗi chính sách: ai được lợi, ai chịu chi phí, và giới hạn nào không thể vượt qua.',
    outline: [
      { t: 'Chủ nghĩa tư bản và các mô hình kinh tế', c: [] }, { t: 'Chủ nghĩa tư bản nhà nước', c: ['financial-repression'] },
      { t: 'Can thiệp của chính phủ', c: ['financial-repression', 'credit-quota'] }, { t: 'Độc lập của ngân hàng trung ương', c: ['fiscal-dominance'] },
      { t: 'Nợ chủ quyền', c: ['sovereign-risk', 'public-debt'] }, { t: 'Rủi ro chính trị', c: ['sovereign-risk'] }, { t: 'Trừng phạt kinh tế', c: ['dollar-dominance'] },
      { t: 'Chiến tranh thương mại, thuế quan và trợ cấp', c: [] }, { t: 'Chuỗi cung ứng toàn cầu', c: ['export-upgrading'] }, { t: 'Vị thế thống trị của đồng USD', c: ['dollar-dominance'] },
      { t: 'Dòng vốn quốc tế', c: ['capital-account', 'capital-flight'] }, { t: 'Cạnh tranh địa chính trị', c: [] }, { t: 'Toàn cầu hóa tài chính', c: ['impossible-trinity', 'contagion'] },
      { t: 'BRICS', c: [] }, { t: 'IMF và Ngân hàng Thế giới', c: [] }, { t: 'Kiến trúc tài chính quốc tế', c: ['dollar-dominance', 'currency-peg'] },
      { t: 'Tập trung của cải và quyền lực tài chính', c: ['regulatory-capture'] }
    ]
  },
  {
    id: 'F', short: 'Việt Nam & So sánh', name: 'Việt Nam & kinh tế so sánh', en: 'Vietnam & Comparative Global Economics',
    desc: 'Những cơ chế đặc thù của Việt Nam và lý do cùng một quy luật kinh tế lại cho kết quả khác nhau ở các quốc gia.',
    why: 'So sánh cách lãi suất, tín dụng và tỷ giá đi vào bảng cân đối. **Cơ cấu ngân hàng, cơ chế quản lý tỷ giá và cách phân bổ vốn** giúp giải thích vì sao doanh nghiệp Việt Nam phản ứng khác doanh nghiệp ở nền kinh tế có thị trường vốn sâu.',
    outline: [
      { t: 'Chuyển đổi kinh tế Việt Nam và Đổi Mới', c: ['export-upgrading'] }, { t: 'Hệ thống ngân hàng và tín dụng', c: ['credit-quota', 'bank-business-model'] },
      { t: 'Doanh nghiệp nhà nước và doanh nghiệp tư nhân', c: ['connected-lending'] }, { t: 'Bất động sản và thị trường tài chính', c: ['asset-bubble'] },
      { t: 'Trái phiếu doanh nghiệp', c: ['credit-spread', 'adverse-selection'] }, { t: 'Trái phiếu chính phủ', c: ['yield-curve'] },
      { t: 'Đầu tư trực tiếp nước ngoài (FDI)', c: ['export-upgrading', 'balance-of-payments'] }, { t: 'Tăng trưởng dựa vào xuất khẩu', c: ['export-upgrading', 'current-account', 'exchange-rate'] },
      { t: 'Đầu tư công', c: ['public-debt', 'crowding-out'] }, { t: 'Chính sách tiền tệ', c: ['policy-rate', 'credit-quota'] },
      { t: 'Tỷ giá', c: ['exchange-rate', 'impossible-trinity'] }, { t: 'VN-Index và thị trường chứng khoán', c: ['equity-valuation'] },
      { t: 'Quy định tài chính', c: ['solvency', 'connected-lending'] }, { t: 'Phát triển thị trường vốn', c: ['asset-allocation', 'private-equity', 'credit-spread'] }, { t: 'Thể chế kinh tế', c: ['regulatory-capture'] }
    ]
  }
]);

Atlas.add('categories', [
  { id: 1, name: 'Kinh tế học & thuật ngữ vĩ mô' },
  { id: 2, name: 'Ngân hàng & tín dụng' },
  { id: 3, name: 'Chính sách tiền tệ & NHTW' },
  { id: 4, name: 'Tài chính doanh nghiệp' },
  { id: 5, name: 'Kế toán & báo cáo tài chính' },
  { id: 6, name: 'Thị trường cổ phiếu' },
  { id: 7, name: 'Trái phiếu & thu nhập cố định' },
  { id: 8, name: 'Ngân hàng đầu tư & đầu tư tổ chức' },
  { id: 9, name: 'Quản lý danh mục & tài sản' },
  { id: 10, name: 'Quản trị rủi ro & quy định' },
  { id: 11, name: 'Tài chính quốc tế & ngoại hối' },
  { id: 12, name: 'Kinh tế chính trị & địa chính trị tài chính' },
  { id: 13, name: 'Khủng hoảng tài chính & hành vi thị trường' },
  { id: 14, name: 'Chiến lược & quản trị doanh nghiệp' }
]);

Atlas.add('relTypes', [
  { id: 'causal', label: 'Nhân quả', desc: 'Thay đổi ở A gây ra (một phần) thay đổi ở B thông qua một cơ chế kinh tế có thể giải thích được.', caution: 'Nhân quả trong kinh tế hiếm khi là duy nhất: B còn chịu tác động của nhiều yếu tố khác, và thường có độ trễ.' },
  { id: 'conditional', label: 'Có điều kiện', desc: 'A tác động đến B chỉ khi một số điều kiện thể chế, thị trường hoặc bảng cân đối được thỏa mãn; độ mạnh, thậm chí chiều tác động, có thể đảo ngược.', caution: 'Luôn hỏi: điều kiện đó có đúng với quốc gia, thời điểm và doanh nghiệp đang xét không?' },
  { id: 'correlation', label: 'Tương quan', desc: 'A và B thường biến động cùng nhau hoặc A có giá trị dự báo cho B, nhưng không nhất thiết A gây ra B.', caution: 'Tương quan có thể do một nguyên nhân chung, do quan hệ ngược chiều, hoặc chỉ đúng trong một giai đoạn lịch sử.' },
  { id: 'contrast', label: 'Phân biệt', desc: 'Hai khái niệm hay bị nhầm lẫn; hiểu chỗ khác nhau là chìa khóa để chẩn đoán đúng vấn đề.', caution: '' },
  { id: 'related', label: 'Liên quan / đồng nhất thức', desc: 'Liên hệ về định nghĩa, hạch toán hoặc bổ trợ cho nhau — không phải nhân quả.', caution: 'Một đồng nhất thức kế toán (luôn đúng theo định nghĩa) không cho biết biến nào gây ra biến nào.' },
  { id: 'prereq', label: 'Tiên quyết', desc: 'Cần hiểu A để hiểu đúng B. Đây là quan hệ sư phạm (thứ tự học), không phải quan hệ kinh tế.', caution: '' }
]);

Atlas.add('cfa', {
  note: 'Atlas đối chiếu cấp chủ đề theo chương trình CFA năm 2027. Cấp III có phần lõi và ba lộ trình chuyên sâu. Dùng các đề cương chính thức dưới đây để tra yêu cầu học tập và tỷ trọng cho đúng năm thi.',
  sources: [
    '[CFA Institute, khung kiến thức và tỷ trọng năm 2027](https://www.cfainstitute.org/programs/cfa-program/candidate-resources/cbok)',
    '[CFA Institute, đề cương Cấp I](https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-i-exam)',
    '[CFA Institute, đề cương Cấp II](https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-ii-exam)',
    '[CFA Institute, đề cương Cấp III và các lộ trình](https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-iii-exam)',
    '[CFA Institute, Bộ quy tắc đạo đức và chuẩn mực nghề nghiệp](https://www.cfainstitute.org/standards/professionals/code-ethics-standards)'
  ],
  levels: { I: 'Công cụ và khái niệm nền tảng — hiểu và áp dụng.', II: 'Phân tích và định giá — vận dụng vào tình huống phức tạp.', III: 'Quản lý danh mục và tài sản — tổng hợp và ra quyết định.' },
  areas: [
    { code: 'I-ETH', level: 'I', name: 'Ethical and Professional Standards', vi: 'Đạo đức & chuẩn mực nghề nghiệp', short: 'Đạo đức' },
    { code: 'I-ECO', level: 'I', name: 'Economics', vi: 'Kinh tế học', short: 'Kinh tế' },
    { code: 'I-FSA', level: 'I', name: 'Financial Statement Analysis', vi: 'Phân tích báo cáo tài chính', short: 'BCTC' },
    { code: 'I-CI', level: 'I', name: 'Corporate Finance', vi: 'Tài chính doanh nghiệp', short: 'Tài chính DN' },
    { code: 'I-EQ', level: 'I', name: 'Equities', vi: 'Cổ phiếu', short: 'Cổ phiếu' },
    { code: 'I-FI', level: 'I', name: 'Fixed Income', vi: 'Thu nhập cố định', short: 'Thu nhập cố định' },
    { code: 'I-DER', level: 'I', name: 'Derivatives and Risk Management', vi: 'Phái sinh và quản trị rủi ro', short: 'Phái sinh' },
    { code: 'I-ALT', level: 'I', name: 'Alternative Investments', vi: 'Đầu tư thay thế', short: 'Đầu tư thay thế' },
    { code: 'I-PM', level: 'I', name: 'Portfolio Construction', vi: 'Xây dựng danh mục', short: 'Danh mục' },
    { code: 'II-ETH', level: 'II', name: 'Ethical and Professional Standards', vi: 'Đạo đức & chuẩn mực nghề nghiệp', short: 'Đạo đức' },
    { code: 'II-ECO', level: 'II', name: 'Economics', vi: 'Kinh tế học', short: 'Kinh tế' },
    { code: 'II-FSA', level: 'II', name: 'Financial Statement Analysis', vi: 'Phân tích báo cáo tài chính', short: 'BCTC' },
    { code: 'II-CI', level: 'II', name: 'Corporate Finance', vi: 'Tài chính doanh nghiệp', short: 'Tài chính DN' },
    { code: 'II-EQ', level: 'II', name: 'Equities', vi: 'Cổ phiếu', short: 'Cổ phiếu' },
    { code: 'II-FI', level: 'II', name: 'Fixed Income', vi: 'Thu nhập cố định', short: 'Thu nhập cố định' },
    { code: 'II-DER', level: 'II', name: 'Derivatives and Risk Management', vi: 'Phái sinh và quản trị rủi ro', short: 'Phái sinh' },
    { code: 'II-ALT', level: 'II', name: 'Alternative Investments', vi: 'Đầu tư thay thế', short: 'Đầu tư thay thế' },
    { code: 'II-PM', level: 'II', name: 'Portfolio Construction', vi: 'Xây dựng danh mục', short: 'Danh mục' },
    { code: 'III-AA', level: 'III', group: 'Phần lõi (Core)', name: 'Asset Allocation', vi: 'Phân bổ tài sản (gồm kỳ vọng thị trường vốn)', short: 'Phân bổ tài sản' },
    { code: 'III-PC', level: 'III', group: 'Phần lõi (Core)', name: 'Portfolio Construction', vi: 'Xây dựng danh mục (cổ phiếu, trái phiếu)', short: 'Xây dựng danh mục' },
    { code: 'III-PERF', level: 'III', group: 'Phần lõi (Core)', name: 'Performance Measurement', vi: 'Đo lường hiệu quả', short: 'Đo lường hiệu quả', links: ['tracking-error', 'performance-attribution'] },
    { code: 'III-DRM', level: 'III', group: 'Phần lõi (Core)', name: 'Derivatives and Risk Management', vi: 'Phái sinh & quản trị rủi ro (gồm quản lý tiền tệ)', short: 'Quản trị rủi ro' },
    { code: 'III-ETH', level: 'III', group: 'Phần lõi (Core)', name: 'Ethical and Professional Standards', vi: 'Đạo đức & chuẩn mực nghề nghiệp', short: 'Đạo đức' },
    { code: 'III-PMP', level: 'III', group: 'Lộ trình chuyên sâu (Pathways)', name: 'Portfolio Management Pathway', vi: 'Lộ trình Quản lý danh mục', short: 'Quản lý danh mục' },
    { code: 'III-PMK', level: 'III', group: 'Lộ trình chuyên sâu (Pathways)', name: 'Private Markets Pathway', vi: 'Lộ trình Thị trường tư nhân', short: 'Thị trường tư nhân' },
    { code: 'III-PW', level: 'III', group: 'Lộ trình chuyên sâu (Pathways)', name: 'Private Wealth Pathway', vi: 'Lộ trình Quản lý tài sản tư nhân', short: 'Tài sản tư nhân' }
  ],
  standards: [
    { code: 'I', name: 'Professionalism', desc: 'Tuân thủ pháp luật, độc lập – khách quan, không trình bày sai lệch, không có hành vi sai trái, duy trì năng lực chuyên môn.', links: ['regulatory-capture', 'case-vn-bond-2022', 'connected-lending'] },
    { code: 'II', name: 'Integrity of Capital Markets', desc: 'Không sử dụng thông tin trọng yếu chưa công bố; không thao túng giá hoặc khối lượng giao dịch.', links: ['case-vn-capital-market', 'asset-bubble'] },
    { code: 'III', name: 'Duties to Clients', desc: 'Trung thành, thận trọng, đối xử công bằng; đánh giá **tính phù hợp (suitability)** của sản phẩm với khách hàng; trình bày kết quả trung thực; bảo mật.', links: ['case-vn-bond-2022', 'adverse-selection'] },
    { code: 'IV', name: 'Duties to Employers', desc: 'Trung thành với người sử dụng lao động, công khai các thỏa thuận thù lao bổ sung, trách nhiệm của người giám sát.', links: ['moral-hazard'] },
    { code: 'V', name: 'Investment Analysis, Recommendations, and Actions', desc: 'Khuyến nghị phải có cơ sở hợp lý và được thẩm định cẩn trọng; truyền đạt rõ giả định và rủi ro; lưu trữ hồ sơ.', links: ['earnings-quality', 'equity-valuation', 'lab-earnings-quality'] },
    { code: 'VI', name: 'Conflicts of Interest', desc: 'Tránh xung đột lợi ích hoặc công bố đầy đủ và rõ ràng; ưu tiên giao dịch của khách hàng; công khai phí giới thiệu.', links: ['connected-lending', 'moral-hazard'] },
    { code: 'VII', name: 'Responsibilities as a CFA Institute Member or Candidate', desc: 'Giữ gìn uy tín của chương trình CFA và cách sử dụng danh hiệu.', links: [] }
  ]
});

Atlas.add('countryDims', [
  { id: 'regime', label: 'Khung chính sách tiền tệ', hint: 'Mục tiêu và công cụ chính' },
  { id: 'cbi', label: 'Độc lập của NHTW', hint: 'Về pháp lý và thực tế' },
  { id: 'fx', label: 'Chế độ tỷ giá', hint: '' },
  { id: 'capital', label: 'Tài khoản vốn', hint: 'Mức độ mở cửa với dòng vốn' },
  { id: 'structure', label: 'Cấu trúc hệ thống tài chính', hint: 'Dựa vào ngân hàng hay thị trường' },
  { id: 'state', label: 'Vai trò nhà nước', hint: 'DNNN, định hướng tín dụng' },
  { id: 'market', label: 'Đặc điểm thị trường vốn', hint: '' },
  { id: 'risks', label: 'Điểm dễ tổn thương', hint: '' },
  { id: 'lesson', label: 'Bài học cho Việt Nam', hint: '' }
]);

Atlas.add('worldFactors', [
  { title: '1. Thể chế', body: 'Độ độc lập của NHTW, chất lượng thực thi pháp luật, bảo vệ nhà đầu tư và quyền chủ nợ quyết định một chính sách được thị trường tin đến mức nào. Cùng một mức tăng lãi suất có thể neo kỳ vọng ở nước này nhưng bị xem là chưa đủ ở nước khác.' },
  { title: '2. Giai đoạn phát triển', body: 'Nền kinh tế thu nhập trung bình cần vốn cho đầu tư, phụ thuộc FDI và xuất khẩu, thị trường vốn còn nông; nền kinh tế phát triển có tích lũy lớn, thị trường sâu và nhiều công cụ phòng hộ.' },
  { title: '3. Chế độ tiền tệ', body: 'Nước phát hành đồng tiền dự trữ (USD) có không gian chính sách khác hẳn nước vay nợ bằng ngoại tệ. Chọn ổn định tỷ giá đồng nghĩa phải từ bỏ một phần độc lập tiền tệ hoặc kiểm soát vốn ([[impossible-trinity]]).' },
  { title: '4. Khung pháp lý', body: 'Quy định về vốn ngân hàng, giới hạn tín dụng, phát hành trái phiếu, sở hữu nước ngoài định hình dòng tiền. Ví dụ: khi [[credit-quota|hạn mức tín dụng]] trở thành ràng buộc, khả năng vay phản ứng với hạn mức ngay cả khi lãi suất giữ nguyên.' },
  { title: '5. Cấu trúc kinh tế', body: 'Tỷ trọng xuất khẩu, FDI, DNNN, bất động sản trong nền kinh tế và mức độ đô la hóa quyết định kênh nào của chính sách mạnh nhất. Nền kinh tế nhỏ và mở chịu tác động tỷ giá mạnh hơn nhiều so với Mỹ.' }
]);
