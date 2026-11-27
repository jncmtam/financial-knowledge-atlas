/* Khung so sánh thể chế. Mỗi hồ sơ ghi nguồn để đối chiếu với kỳ nghiên cứu. */
Atlas.add('countries', [
  {
    id: 'vn', name: 'Việt Nam', en: 'Vietnam', flag: '🇻🇳',
    quick: { fx: 'Tỷ giá trung tâm và biên giao dịch', cbi: 'NHNN thuộc Chính phủ', structure: 'Ngân hàng giữ vai trò lớn', capital: 'Mở có quản lý' },
    summary: 'Cải cách Đổi Mới, FDI và xuất khẩu mở rộng năng lực sản xuất. Truyền dẫn tài chính còn dựa nhiều vào bảng cân đối ngân hàng và điều kiện giải ngân.',
    dims: {
      regime: 'NHNN kết hợp công cụ lãi suất, điều tiết thanh khoản, ngoại hối và công cụ theo lượng. [[credit-quota]] mô tả cơ chế hạn mức trong giai đoạn được IMF ghi nhận.',
      cbi: 'NHNN là cơ quan của Chính phủ. Đọc quyền hạn và cơ chế phối hợp theo luật, cùng vai trò của Quốc hội và Chính phủ trong các mục tiêu kinh tế.',
      fx: 'Tỷ giá trung tâm VND/USD điều chỉnh và ngân hàng giao dịch theo biên. Can thiệp có thể tác động đồng thời đến dự trữ và thanh khoản VND.',
      capital: 'FDI và các kênh đầu tư danh mục cùng tồn tại với yêu cầu khác nhau về tài khoản, giao dịch và chuyển vốn.',
      structure: 'Tín dụng ngân hàng có vai trò lớn. Định chế bảo hiểm, trái phiếu và cổ phiếu bổ sung vốn dài hạn với độ sâu và kỳ hạn khác nhau.',
      state: 'Doanh nghiệp nhà nước, ngân hàng có vốn nhà nước và đầu tư công tham gia các lĩnh vực quan trọng. Phân tích cần xem quyền kiểm soát và nguồn vốn theo từng pháp nhân.',
      market: 'VN-Index phản ánh cổ phiếu trong phạm vi chỉ số; trái phiếu chính phủ và doanh nghiệp có cơ sở nhà đầu tư và thanh khoản riêng.',
      risks: 'Căng thẳng bất động sản, vốn ngắn hạn, sức ép USD và nhu cầu từ các thị trường xuất khẩu có thể tương tác.',
      lesson: 'Khi phân tích cú sốc, đặt tín dụng ngân hàng, thị trường trái phiếu và tỷ giá trên cùng một dòng thời gian.'
    },
    concepts: ['credit-quota', 'exchange-rate', 'export-upgrading', 'connected-lending'],
    cases: ['case-vn-credit-cycle', 'case-vn-monetary-fx-2022', 'case-vn-capital-market'],
    sources: ['[IMF, tham vấn Việt Nam 2025](https://www.imf.org/-/media/files/publications/cr/2025/english/1vnmea2025001-source-pdf.pdf)', '[Ngân hàng Thế giới, tham gia chuỗi giá trị](https://www.worldbank.org/en/country/vietnam/publication/viet-nam-2045-trading-up-in-a-changing-world)']
  },
  {
    id: 'us', name: 'Hoa Kỳ', en: 'United States', flag: '🇺🇸',
    quick: { fx: 'Thả nổi', cbi: 'Fed tự chủ công cụ trong nhiệm vụ luật định', structure: 'Thị trường vốn sâu', capital: 'Mở rộng' },
    summary: 'Thị trường Kho bạc, tài trợ tư nhân và vai trò quốc tế của USD khiến điều kiện tiền tệ Hoa Kỳ lan rộng ra ngoài biên giới.',
    dims: {
      regime: 'Fed điều hành điều kiện tiền tệ qua lãi suất và bảng cân đối, phục vụ ổn định giá và việc làm tối đa theo nhiệm vụ luật định.',
      cbi: 'Quốc hội giao nhiệm vụ và giám sát. Ủy ban Thị trường Mở Liên bang quyết định công cụ tiền tệ.',
      fx: 'USD thả nổi. Biến động USD đi vào giá nhập khẩu, xuất khẩu và nội dung dự báo của Fed.',
      capital: 'Giao dịch xuyên biên giới rộng; quy định về trừng phạt và rà soát một số đầu tư là những ràng buộc theo mục đích.',
      structure: 'Ngân hàng, thị trường công khai và quỹ tín dụng tư nhân cùng tài trợ doanh nghiệp. Repo và quỹ tiền tệ là kênh tài trợ quan trọng.',
      state: 'Kho bạc cung cấp trái phiếu chuẩn. Cơ chế bảo hiểm tiền gửi và cơ quan tín dụng nhà ở tác động động cơ của bên đi vay và cho vay.',
      market: 'Thị trường Kho bạc là đường chuẩn cho nhiều giao dịch. Cổ phiếu, trái phiếu doanh nghiệp, công cụ phòng hộ và chứng khoán hóa có quy mô lớn.',
      risks: 'Cú sốc nguồn tài trợ ngắn hạn, định giá tài sản và độ nhạy lãi của tiền gửi có thể xuất hiện ở ngân hàng lẫn phi ngân hàng.',
      lesson: 'Muốn mở rộng tài trợ qua thị trường cần củng cố hạ tầng, công bố và giám sát tài trợ phi ngân hàng song song.'
    },
    concepts: ['dollar-dominance', 'yield-curve', 'systemic-risk'], cases: ['case-gfc-2008', 'case-svb-2023', 'case-jpmorgan'],
    sources: ['[Fed, nhiệm vụ và phương pháp điều hành](https://www.federalreserve.gov/monetarypolicy.htm)', '[Fed, vai trò quốc tế của USD](https://www.federalreserve.gov/econres/notes/feds-notes/the-international-role-of-the-u-s-dollar-2025-edition-20250718.html)']
  },
  {
    id: 'cn', name: 'Trung Quốc', en: 'China', flag: '🇨🇳',
    quick: { fx: 'Tỷ giá có quản lý', cbi: 'PBOC trong hệ thống điều phối nhà nước', structure: 'Ngân hàng lớn và thị trường nội địa', capital: 'Mở theo kênh và điều kiện' },
    summary: 'Tín dụng do ngân hàng dẫn dắt, đầu tư hạ tầng và bất động sản đem lại quy mô nhưng có thể tích lũy rủi ro ở bảng cân đối địa phương và doanh nghiệp.',
    dims: {
      regime: 'PBOC kết hợp công cụ giá và lượng, cùng các công cụ hướng tín dụng qua ngân hàng theo mục tiêu chính sách.',
      cbi: 'Đọc quyết định tiền tệ cùng điều phối vĩ mô và chính sách của nhà nước.',
      fx: 'Nhân dân tệ được quản lý với tỷ giá tham chiếu. Thị trường trong và ngoài Trung Quốc có cơ cấu thanh khoản và ràng buộc khác nhau.',
      capital: 'Kênh đầu tư danh mục và đầu tư ra ngoài có điều kiện. Nhu cầu tài sản nội địa và ngoài nước có thể phản ánh hạn chế chuyển đổi.',
      structure: 'Ngân hàng lớn, tài trợ qua thị trường trái phiếu và các kênh phi ngân hàng cùng cấp vốn; mức tiếp cận khác theo ngành và sở hữu.',
      state: 'Doanh nghiệp nhà nước, ngân hàng và chính quyền địa phương giữ vai trò lớn trong đầu tư.',
      market: 'Cổ phiếu và trái phiếu nội địa lớn, với đặc điểm tiếp cận khác nhau theo thị trường, loại chứng khoán và nhà đầu tư.',
      risks: 'Bán trước nhà, ngân sách địa phương và niềm tin người mua có thể tạo vòng lặp suy yếu.',
      lesson: 'Theo dõi tiền trả trước của người mua và nguồn chi hoàn thành dự án cùng nợ của nhà phát triển.'
    },
    concepts: ['financial-repression', 'asset-bubble', 'exchange-rate', 'systemic-risk'], cases: ['case-china-property'],
    sources: ['[IMF, tham vấn Trung Quốc 2023](https://www.elibrary.imf.org/view/journals/002/2024/038/article-A001-en.xml)']
  },
  {
    id: 'jp', name: 'Nhật Bản', en: 'Japan', flag: '🇯🇵',
    quick: { fx: 'Thả nổi', cbi: 'BOJ tự chủ công cụ, có phối hợp', structure: 'Ngân hàng lớn và thị trường phát triển', capital: 'Mở rộng' },
    summary: 'Sau bong bóng tài sản, xử lý nợ và thay đổi kỳ vọng giá kéo dài. Việc rời khung kiểm soát đường cong năm 2024 cho thấy chuyển chế độ ảnh hưởng cách đọc lợi suất.',
    dims: {
      regime: 'BOJ dùng lãi suất ngắn hạn làm công cụ chính trong khung công bố tháng 3/2024, sau giai đoạn kiểm soát đường cong.',
      cbi: 'BOJ có nhiệm vụ ổn định giá và quyền tự chủ tiền tệ theo luật, đồng thời trao đổi với chính phủ về định hướng kinh tế.',
      fx: 'Yên thả nổi. Can thiệp ngoại hối nếu có thuộc quyết định của Bộ Tài chính, BOJ thực hiện với vai trò đại lý.',
      capital: 'Giao dịch vốn mở rộng. Nhà đầu tư Nhật nắm nhiều tài sản quốc tế và có thể thay đổi tỷ lệ phòng hộ.',
      structure: 'Ngân hàng, bảo hiểm, quỹ hưu trí và nhà đầu tư thị trường trái phiếu cùng tạo cầu tài sản dài hạn.',
      state: 'Tài khóa và ngân hàng trung ương là hai bảng cân đối lớn. Cần xem kỳ hạn nợ khi lãi thay đổi.',
      market: 'Trái phiếu chính phủ bằng yên và thị trường cổ phiếu sâu. Thanh khoản một số kỳ hạn chịu ảnh hưởng từ nắm giữ của BOJ.',
      risks: 'Già hóa và tăng trưởng danh nghĩa thấp từng ảnh hưởng cầu; điều chỉnh lãi suất có thể đổi chi phí phòng hộ và giá danh mục.',
      lesson: 'Theo dõi chất lượng tài sản ngân hàng và cầu vay sau giảm lãi, đồng thời kiểm tra dấu hiệu phục hồi của kỳ vọng giá.'
    },
    concepts: ['quantitative-easing', 'yield-curve', 'inflation', 'public-debt'], cases: ['case-japan-lost-decades'],
    sources: ['[BOJ, thay đổi khung chính sách tháng 3/2024](https://www.boj.or.jp/en/about/press/koen_2024/ko240502a.htm)']
  },
  {
    id: 'sg', name: 'Singapore', en: 'Singapore', flag: '🇸🇬',
    quick: { fx: 'Rổ tiền, biên và độ dốc', cbi: 'MAS theo nhiệm vụ luật định', structure: 'Trung tâm tài chính quốc tế', capital: 'Mở rộng' },
    summary: 'Với độ mở lớn và nhập khẩu ảnh hưởng mạnh đến giá, Singapore điều hành bằng tỷ giá hiệu lực danh nghĩa theo rổ.',
    dims: {
      regime: 'MAS quản lý SGD theo rổ tiền và vùng mục tiêu. Có thể thay đổi điểm giữa, độ dốc hoặc độ rộng.',
      cbi: 'MAS thực thi nhiệm vụ tiền tệ và giám sát trong khung luật định. Đánh giá quyền công cụ cùng cơ chế giải trình và phối hợp.',
      fx: 'Mục tiêu là SGD theo rổ, không phải cam kết một tỷ giá song phương so với USD.',
      capital: 'Trung tâm tài chính mở với hoạt động định chế xuyên biên giới. Chi phí lãi chịu ảnh hưởng lớn từ tài trợ toàn cầu.',
      structure: 'Ngân hàng trong nước và quốc tế đi cùng quản lý tài sản, bảo hiểm và thị trường phòng hộ.',
      state: 'Nhà nước tham gia sâu qua nhà ở, hạ tầng và tổ chức đầu tư dài hạn, theo các nhiệm vụ riêng.',
      market: 'Thị trường cho vay, ngoại hối và quản lý tài sản hướng mạnh ra quốc tế. Độ sâu khác nhau giữa từng sản phẩm SGD.',
      risks: 'Cầu thương mại toàn cầu, giá nhập và bất động sản truyền qua nhiều kênh. SGD mạnh tác động khác nhau lên các doanh nghiệp.',
      lesson: 'Chọn công cụ theo kênh truyền dẫn mạnh. Mô hình tỷ giá theo rổ đòi hỏi năng lực can thiệp và cấu trúc kinh tế phù hợp.'
    },
    concepts: ['exchange-rate', 'impossible-trinity', 'inflation', 'fx-hedging'],
    sources: ['[MAS, khung chính sách tiền tệ Singapore](https://www.mas.gov.sg/monetary-policy/Singapores-Monetary-Policy-Framework/faqs/section-2)']
  },
  {
    id: 'kr', name: 'Hàn Quốc', en: 'South Korea', flag: '🇰🇷',
    quick: { fx: 'Tỷ giá linh hoạt, có can thiệp', cbi: 'BOK quyết định công cụ theo luật', structure: 'Ngân hàng và thị trường phát triển', capital: 'Mở với công cụ an toàn vĩ mô' },
    summary: 'Công nghiệp xuất khẩu tạo nguồn ngoại tệ, song cú sốc chu kỳ công nghệ và nghĩa vụ hộ gia đình có thể làm khó điều hành.',
    dims: {
      regime: 'Ngân hàng Trung ương Hàn Quốc (BOK) đặt mục tiêu lạm phát và điều hành lãi suất cơ bản.',
      cbi: 'Ủy ban Chính sách Tiền tệ quyết định công cụ theo khuôn khổ BOK; ổn định tài chính được xem xét cùng mục tiêu giá.',
      fx: 'Won biến động theo thị trường. Nhà chức trách có thể can thiệp khi biến động gây bất ổn.',
      capital: 'Có dòng vốn quốc tế lớn và các biện pháp an toàn vĩ mô với tài trợ ngoại tệ của định chế.',
      structure: 'Ngân hàng, bảo hiểm và thị trường cổ phiếu, trái phiếu cùng cung cấp tài chính; tài trợ hộ gia đình quan trọng.',
      state: 'Chính sách công nghiệp và lịch sử phát triển tập đoàn lớn ảnh hưởng cách vốn và năng lực kỹ thuật tập trung.',
      market: 'Doanh nghiệp xuất khẩu lớn có ảnh hưởng lên chỉ số. Điều kiện huy động của doanh nghiệp nhỏ có thể khác.',
      risks: 'Cầu bán dẫn, nợ hộ gia đình và giá nhà tạo những kênh truyền dẫn khác nhau của một thay đổi lãi suất.',
      lesson: 'Đầu tư vào năng lực nhà cung cấp và kỹ thuật có thể tăng giá trị nội địa, kèm quản trị rủi ro tập trung.'
    },
    concepts: ['export-upgrading', 'capital-flight', 'business-cycle', 'policy-rate'], cases: ['case-asia-1997'],
    sources: ['[BOK, cơ chế mục tiêu lạm phát](https://www.bok.or.kr/eng/main/contents.do?menuNo=400015)', '[IMF, khủng hoảng châu Á](https://www.imf.org/external/np/exr/ib/2000/062300.htm)']
  },
  {
    id: 'eu', name: 'Liên minh châu Âu / khu vực euro', en: 'European Union / euro area', flag: '🇪🇺',
    quick: { fx: 'Euro thả nổi đối ngoại, dùng chung nội vùng euro', cbi: 'ECB độc lập theo hiệp ước', structure: 'Ngân hàng và thị trường phân bố theo nước', capital: 'Tự do lưu chuyển trong EU, có ngoại lệ' },
    summary: 'So sánh tiền tệ lấy khu vực dùng euro làm trọng tâm. Các thành viên EU chưa dùng euro có khung tiền tệ riêng.',
    dims: {
      regime: 'ECB điều hành tiền tệ toàn khu vực euro hướng tới ổn định giá, với công cụ chung cho các nền kinh tế có chu kỳ khác nhau.',
      cbi: 'ECB và các ngân hàng trung ương quốc gia thuộc hệ thống euro thực hiện nhiệm vụ theo hiệp ước, với cơ chế giải trình.',
      fx: 'Euro thả nổi với bên ngoài. Giữa các thành viên khu vực euro không có tỷ giá nội vùng để hấp thụ cú sốc.',
      capital: 'Tự do lưu chuyển vốn hỗ trợ hội nhập, trong khi thuế, phá sản, giám sát và mức độ sâu của thị trường còn khác theo nước.',
      structure: 'Nhiều doanh nghiệp nhỏ dựa vào ngân hàng địa phương. Cơ chế giám sát chung hỗ trợ xử lý rủi ro xuyên biên giới ở khu vực euro.',
      state: 'Ngân sách và nợ công phần lớn ở cấp quốc gia. ESM là một cơ chế tài trợ ổn định cho nước thành viên theo điều kiện.',
      market: 'Trái phiếu theo từng chủ quyền tạo chênh lệch lợi suất dù cùng đồng tiền. Các thị trường cổ phiếu và hạ tầng tập trung khác nhau.',
      risks: 'Cú sốc giá năng lượng, phân kỳ tín dụng và vòng lặp nợ công–ngân hàng có thể làm điều kiện vay khác nhau.',
      lesson: 'Hội nhập sâu đòi cơ chế xử lý tổn thất và khủng hoảng cùng với tự do vốn hoặc chia sẻ phương tiện thanh toán.'
    },
    concepts: ['sovereign-risk', 'credit-spread', 'impossible-trinity', 'contagion'], cases: ['case-euro-crisis'],
    sources: ['[ECB, chiến lược chính sách tiền tệ](https://www.ecb.europa.eu/mopo/strategy/html/index.en.html)', '[ESM, hỗ trợ tài chính](https://www.esm.europa.eu/financial-assistance)']
  },
  {
    id: 'uk', name: 'Vương quốc Anh', en: 'United Kingdom', flag: '🇬🇧',
    quick: { fx: 'Thả nổi', cbi: 'Chính phủ đặt nhiệm vụ, BoE quyết định công cụ', structure: 'Ngân hàng và trung tâm thị trường quốc tế', capital: 'Mở rộng' },
    summary: 'Đồng bảng thả nổi, cùng vị thế trung tâm tài chính, giúp thấy cách tiền tệ, thị trường vốn và quản lý thanh khoản tương tác.',
    dims: {
      regime: 'Ủy ban Chính sách Tiền tệ của BoE điều hành lãi suất và các công cụ theo nhiệm vụ ổn định giá do Chính phủ xác định.',
      cbi: 'BoE có quyền quyết định công cụ trong nhiệm vụ và giải trình với công chúng, Bộ Tài chính và Quốc hội.',
      fx: 'Bảng Anh thả nổi. Mức truyền dẫn vào giá phụ thuộc hàng nhập, kỳ hạn hợp đồng và khả năng điều chỉnh giá.',
      capital: 'Luồng vốn quốc tế rộng. Ngân hàng và thị trường chịu yêu cầu giám sát và quản lý tài sản bảo đảm.',
      structure: 'Tín dụng ngân hàng cho hộ, cùng thị trường trái phiếu chính phủ, quỹ hưu trí và tài trợ qua thị trường có vai trò lớn.',
      state: 'Nhà nước đặt nhiệm vụ ổn định giá và khung tài khóa. Trái phiếu chính phủ là tài sản tham chiếu và tài sản bảo đảm.',
      market: 'London là trung tâm ngoại hối, phái sinh và tài trợ quốc tế. Thị trường gilt kết nối chặt với nghĩa vụ hưu trí.',
      risks: 'Cú sốc trên lãi suất dài có thể tạo gọi ký quỹ trước khi tài sản dài hạn kịp bán.',
      lesson: 'Đo khả năng chi tiền của danh mục phòng hộ, kể cả khi phòng hộ giảm biến động kinh tế dài hạn.'
    },
    concepts: ['duration', 'liquidity-risk', 'asset-allocation', 'fx-hedging'],
    sources: ['[Bank of England, chính sách tiền tệ](https://www.bankofengland.co.uk/monetary-policy)', '[Bank of England, báo cáo ổn định tài chính 12/2022](https://www.bankofengland.co.uk/financial-stability-report/2022/december-2022)']
  },
  {
    id: 'ch', name: 'Thụy Sĩ', en: 'Switzerland', flag: '🇨🇭',
    quick: { fx: 'Thả nổi, có can thiệp', cbi: 'SNB độc lập trong nhiệm vụ ổn định giá', structure: 'Tài chính quốc tế và quản lý tài sản', capital: 'Mở rộng' },
    summary: 'Franc thường được tìm đến khi thị trường lo ngại. Dòng tiền trú ẩn làm thay đổi bài toán ổn định giá và năng lực cạnh tranh.',
    dims: {
      regime: 'SNB đặt điều kiện tiền tệ bằng lãi suất chính sách và có thể sử dụng ngoại hối khi cần.',
      cbi: 'SNB độc lập theo khung hiến định và luật, có nghĩa vụ giải trình.',
      fx: 'Franc linh hoạt với tác động đáng kể từ dòng vốn trú ẩn; SNB có thể can thiệp trong khuôn khổ tiền tệ.',
      capital: 'Trung tâm quốc tế với dòng tiền lớn; quy định chống rửa tiền và quản lý rủi ro có vai trò quan trọng.',
      structure: 'Ngân hàng, quản lý tài sản và bảo hiểm phát triển. Quy mô ngân hàng lớn so với nền kinh tế làm nổi câu hỏi xử lý khi gặp khó.',
      state: 'Khung giám sát và ổn định tài chính cần phối hợp giữa SNB, cơ quan giám sát và chính phủ.',
      market: 'Thị trường franc phục vụ tài trợ nội địa; nhiều tổ chức vận hành danh mục và nguồn vốn quốc tế.',
      risks: 'Franc tăng quá nhanh có thể nén giá nhập và biên nhà xuất khẩu. Thua lỗ định giá danh mục ngoại hối tác động bảng cân đối SNB.',
      lesson: 'Phân biệt dòng vốn trú ẩn với dòng vốn vào vì chênh lãi, và xem chi phí bảng cân đối của việc can thiệp.'
    },
    concepts: ['exchange-rate', 'capital-flight', 'fx-hedging', 'systemic-risk'],
    sources: ['[SNB, chiến lược tiền tệ](https://www.snb.ch/en/the-snb/mandates-goals/monetary-policy/strategy)']
  },
  {
    id: 'in', name: 'Ấn Độ', en: 'India', flag: '🇮🇳',
    quick: { fx: 'Linh hoạt, RBI có can thiệp', cbi: 'Ủy ban chính sách trong khung luật định', structure: 'Ngân hàng và thị trường nội địa đang mở rộng', capital: 'Mở theo loại giao dịch' },
    summary: 'Quy mô cầu nội địa, dịch vụ xuất khẩu và nhập khẩu năng lượng tạo các kênh truyền dẫn khác mô hình chế tạo xuất khẩu của Việt Nam.',
    dims: {
      regime: 'RBI vận hành khung mục tiêu lạm phát và triển khai công cụ thanh khoản trong thị trường tiền tệ.',
      cbi: 'Ủy ban Chính sách Tiền tệ quyết định lãi suất chính sách theo cơ chế luật định và nhiệm vụ giá.',
      fx: 'Rupee điều chỉnh theo thị trường, RBI có thể tham gia để quản lý biến động.',
      capital: 'Độ mở khác theo FDI, đầu tư danh mục và giao dịch vay ngoại tệ. Tư cách nhà đầu tư và loại tài sản có ý nghĩa.',
      structure: 'Ngân hàng công và tư tồn tại cùng tài trợ phi ngân hàng và thị trường trái phiếu, cổ phiếu.',
      state: 'Ngân hàng khu vực công và đầu tư hạ tầng ảnh hưởng đến phân phối vốn. Cần tách chính sách ưu tiên với chất lượng thẩm định.',
      market: 'Thị trường cổ phiếu có vai trò huy động và phân bổ tài sản; nợ chính phủ và nợ doanh nghiệp có cơ sở người nắm khác nhau.',
      risks: 'Giá năng lượng và thực phẩm ảnh hưởng lạm phát; chênh lệch thu ngoại tệ từ dịch vụ và chi nhập khẩu tác động cán cân.',
      lesson: 'Tách thu ngoại tệ theo hàng, dịch vụ và thu nhập. Đọc tác động giá dầu trước khi quy biến động tỷ giá cho vốn danh mục.'
    },
    concepts: ['current-account', 'inflation', 'policy-rate', 'asset-allocation'],
    sources: ['[RBI, tổng quan chính sách tiền tệ](https://www.rbi.org.in/scripts/FS_Overview.aspx?fn=2752)']
  },
  {
    id: 'idn', name: 'Indonesia', en: 'Indonesia', flag: '🇮🇩',
    quick: { fx: 'Linh hoạt, có can thiệp', cbi: 'Bank Indonesia trong khung luật định', structure: 'Tín dụng ngân hàng và thị trường nội địa', capital: 'Mở với công cụ ổn định' },
    summary: 'Indonesia là đối chiếu Đông Nam Á có thị trường nội địa lớn và mức phơi nhiễm đáng kể với hàng hóa cơ bản.',
    dims: {
      regime: 'Bank Indonesia đặt mục tiêu lạm phát, dùng lãi suất, thanh khoản và công cụ ổn định ngoại hối trong tổ hợp chính sách.',
      cbi: 'Bank Indonesia quyết định công cụ theo nhiệm vụ luật định, đồng thời phối hợp ổn định kinh tế và hệ thống tài chính.',
      fx: 'Rupiah được phép điều chỉnh, can thiệp có thể làm dịu biến động mất trật tự.',
      capital: 'Dòng vốn quốc tế tham gia thị trường nội địa. Phản ứng của nhà đầu tư nợ trước cú sốc USD cần theo dõi.',
      structure: 'Ngân hàng giữ vai trò lớn. Thị trường trái phiếu chính phủ đóng vai trò dẫn chuẩn và bổ sung kênh tài trợ.',
      state: 'Doanh nghiệp nhà nước và đầu tư hạ tầng là những đối tượng quan trọng khi đọc ngân sách và nhu cầu tín dụng.',
      market: 'Phản ứng trước chu kỳ hàng hóa xuất khẩu và lãi suất quốc tế khác nhau giữa cổ phiếu, nợ nội tệ và hối đoái.',
      risks: 'Giá hàng hóa và tâm lý đầu tư quốc tế có thể di chuyển cùng nhau hoặc bù nhau, tạo rủi ro điều kiện.',
      lesson: 'So sánh cú sốc dầu, than hay nguyên liệu bằng vị thế thương mại ròng và nghĩa vụ ngoại tệ của từng nước.'
    },
    concepts: ['exchange-rate', 'capital-flight', 'current-account', 'public-debt'], cases: ['case-asia-1997'],
    sources: ['[Bank Indonesia, khung và công cụ tiền tệ](https://www.bi.go.id/en/fungsi-utama/moneter/default.aspx)', '[IMF, khủng hoảng tài chính châu Á](https://www.imf.org/external/np/exr/ib/2000/062300.htm)']
  }
]);
