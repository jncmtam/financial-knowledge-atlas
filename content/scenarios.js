/* Các tình huống giả định. Dữ kiện định tính giữ trọng tâm vào phán đoán. */
Atlas.add('scenarios', [
  {
    id: 'lab-central-bank', title: 'Giữ giá ổn định khi tăng trưởng đang chậm', role: 'Thành viên ủy ban tiền tệ', level: 3,
    teaser: 'Giá nhập khẩu đẩy lạm phát lên trong lúc cầu tư nhân và tín dụng mới cùng suy yếu.',
    concepts: ['inflation', 'policy-rate', 'business-cycle', 'liquidity-risk', 'exchange-rate'],
    context: 'Nền kinh tế nhỏ nhập nhiều năng lượng. Giá nhiên liệu vừa tăng và nội tệ yếu. Tăng trưởng chậm; ngân hàng nhỏ phải trả lãi huy động cao hơn nhưng hệ thống vẫn hoạt động.',
    data: 'Dữ kiện giả định: lạm phát toàn phần vượt mục tiêu; lạm phát lõi gần mục tiêu nhưng một số dịch vụ tăng giá. Kỳ vọng của hộ nhích lên, còn hợp đồng lương chưa phản ứng rộng. Khoảng trống tín dụng tập trung ở doanh nghiệp yếu.',
    task: 'Đề xuất tăng, giữ hoặc giảm lãi. Trình bày kênh truyền dẫn và độ trễ. Chỉ ra công cụ nào xử lý riêng thanh khoản. Nêu dữ liệu và dấu hiệu khiến bạn đổi quyết định.',
    keypoints: [
      { label: 'Chẩn đoán giá theo nguyên nhân và kỳ vọng', kw: ['cú sốc cung', 'lạm phát lõi', 'kỳ vọng'], hint: 'Giá nhiên liệu đổi một lần và giá dịch vụ lan rộng có ý nghĩa chính sách khác nhau.' },
      { label: 'Kênh tỷ giá, tín dụng và độ trễ', kw: ['truyền dẫn', 'tỷ giá', 'độ trễ'], hint: 'Xem lãi đi vào cầu nội địa và giá nhập qua những đường nào.' },
      { label: 'Công cụ thanh khoản có mục tiêu', kw: ['thanh khoản', 'cầm cố'], hint: 'Tách hệ thống thanh toán, sức trả nợ và lập trường lãi suất.' },
      { label: 'Điều kiện thay đổi quyết định', kw: ['điều kiện', 'mốc', 'chuyển hướng'], hint: 'Đặt chỉ báo theo dõi thay vì cam kết trước một đường lãi.' }
    ],
    expert: 'Tạm giữ lãi là phương án có thể bảo vệ nếu cú sốc cung chưa lan vào giá dịch vụ và tiền lương. Nêu rõ điều kiện: dữ liệu kỳ vọng và lạm phát lõi lan rộng khiến cần siết, còn cầu, việc làm và tín dụng đủ chuẩn giảm nhanh trong khi kỳ vọng ổn định mở dư địa nới. Một đề xuất tăng lãi sớm cũng hợp lý nếu bạn giải thích vì sao chỉ báo kỳ vọng đáng tin và cái giá của phản ứng chậm lớn hơn suy giảm cầu.\n\nTách quyết định giá vốn chung khỏi việc giữ hạ tầng thanh toán hoạt động. Hỗ trợ có kỳ hạn, tài sản đủ chuẩn và giá phù hợp giúp ngân hàng còn lành mạnh xử lý thiếu tiền. Công bố tiêu chí và xem lại theo dữ liệu truyền dẫn.',
    tradeoffs: 'Siết quá sớm có thể làm yếu doanh nghiệp đang giảm đơn hàng. Chờ quá lâu có thể làm kỳ vọng trượt, khiến bước siết sau lớn hơn. Can thiệp ngoại hối sử dụng dự trữ hữu hạn.',
    unintended: 'Hỗ trợ thanh khoản thiếu điều kiện có thể giữ rủi ro ở ngân hàng yếu. Lãi suất tăng có thể làm vốn lưu động đắt lên và kéo giá một số mặt hàng theo kênh chi phí trong ngắn hạn.',
    assessment: {
      depth: 'Giải thích đường đi từ giá năng lượng tới kỳ vọng, tiền lương và lạm phát lõi.',
      logic: 'Nối chẩn đoán với công cụ, độ trễ và tín hiệu khiến quyết định đảo chiều.',
      accuracy: 'Phân biệt cú sốc cung, tổng cầu và xử lý thanh khoản có mục tiêu.',
      complete: 'Xem tác động lên người vay, người tiết kiệm, tỷ giá và ổn định ngân hàng.'
    }
  },
  {
    id: 'lab-cfo-liquidity', title: 'Giữ tiền mặt khi ngân hàng hoãn giải ngân', role: 'Giám đốc tài chính', level: 2,
    teaser: 'Doanh nghiệp còn đơn hàng, nhưng phải trả nhà cung cấp trước khi tiền khách đến.',
    concepts: ['working-capital', 'cash-conversion-cycle', 'liquidity-risk', 'credit-quota', 'solvency'],
    context: 'Một nhà sản xuất Việt Nam có lợi nhuận nhưng phải thu kéo dài, tồn kho nguyên liệu cao và ngân hàng chưa xác nhận khoản giải ngân tiếp theo.',
    data: 'Dữ kiện giả định: lương và thuế đến hạn trước đợt thu tiền lớn. Có khoản phải thu đã nghiệm thu từ khách có chất lượng tốt, cùng tồn kho mùa vụ khó bán ngay. Nhà cung cấp chính có thể ngừng giao nếu chậm thanh toán.',
    task: 'Ưu tiên các hành động trong tuần tới, xác định nguồn tiền đáng tin và đề xuất một thỏa thuận với ngân hàng hoặc đối tác. Nêu dấu hiệu thiếu tiền chuyển thành mất khả năng trả nợ.',
    keypoints: [
      { label: 'Lịch tiền mặt và khoản thanh toán thiết yếu', kw: ['dòng tiền', 'đến hạn', 'tiền mặt'], hint: 'Lập lịch theo ngày hoặc tuần và phân biệt tiền có thể dùng với hạn mức chưa cam kết.' },
      { label: 'Thu hồi phải thu và duy trì nhà cung cấp', kw: ['phải thu', 'nhà cung cấp', 'nghiệm thu'], hint: 'Định lượng khả năng thu và hậu quả nếu kéo dài phải trả.' },
      { label: 'Phương án huy động có điều kiện', kw: ['hạn mức', 'bao thanh toán', 'tài sản bảo đảm'], hint: 'Kiểm tra chi phí, quyền truy đòi và điều kiện trước khi ghi nguồn tiền.' },
      { label: 'Ranh giới giữa thiếu tiền và mất sức trả nợ', kw: ['mất khả năng', 'khả năng trả nợ', 'tái cơ cấu'], hint: 'Thử dòng tiền và giá trị doanh nghiệp trong kịch bản xấu hơn.' }
    ],
    expert: 'Lập lịch thu chi trực tiếp, bắt đầu từ số dư sử dụng được và các khoản chi bảo vệ người lao động, pháp lý và sản xuất. Xác minh thời hạn nghiệm thu, khoản thu chắc, điều kiện giải ngân của ngân hàng và mức tiền tối thiểu để duy trì hoạt động. Mỗi khoản chưa cam kết cần có kịch bản không xảy ra.\n\nTiếp cận khách chất lượng để thu sớm hoặc tài trợ khoản phải thu; đàm phán kỳ hạn với nhà cung cấp cùng cam kết rõ về nhập và thanh toán; trì hoãn chi đầu tư ít ảnh hưởng sản xuất. Nếu dòng tiền hoạt động sau điều chỉnh vẫn không đủ trả nợ và tài sản có giá trị thu hồi thấp, chuyển từ kế hoạch cầu nối sang đàm phán tái cơ cấu.',
    tradeoffs: 'Chiết khấu thu sớm tốn biên lợi nhuận. Kéo phải trả có thể ảnh hưởng chuỗi cung ứng. Thế chấp thêm giúp nhận tiền ngay nhưng giảm lựa chọn khi có cú sốc sau.',
    unintended: 'Cắt hết tồn kho làm mất khả năng giao hàng. Chuyển nợ cho đối tác nhỏ có thể khiến họ đổ vỡ và làm dòng tiền doanh nghiệp xấu thêm.',
    assessment: {
      depth: 'Nêu đúng nơi tiền đang bị giữ và hành động chuyển các khoản đó thành tiền.',
      logic: 'Xếp thứ tự theo ngày đến hạn, mức chắc chắn và tác động vận hành.',
      accuracy: 'Phân biệt hạn mức chưa cam kết, tiền khả dụng và sức trả nợ dài hạn.',
      complete: 'Tính chi phí, quyền ưu tiên, tài sản bảo đảm và tác động lên đối tác.'
    }
  },
  {
    id: 'lab-public-investment', title: 'Tài trợ hạ tầng khi ngân sách có nhiều nghĩa vụ', role: 'Nhà phân tích tài khóa', level: 3,
    teaser: 'Một tuyến vận tải có thể giảm chi phí logistics, nhưng phí sử dụng tương lai chưa chắc đủ trả nợ.',
    concepts: ['public-debt', 'crowding-out', 'sovereign-risk', 'capital-allocation', 'exchange-rate'],
    context: 'Chính phủ cân nhắc xây tuyến vận tải giảm tắc nghẽn. Có thể phát hành trái phiếu nội tệ, vay ngoại tệ lãi thấp hoặc hợp tác công tư.',
    data: 'Dữ kiện giả định: chi xây dựng trả sớm, phí sử dụng thu bằng nội tệ và có độ bất định cao. Các khoản nợ hiện hữu đáo hạn tập trung quanh lúc tuyến bắt đầu vận hành. Nhà đầu tư tư nhân yêu cầu mức doanh thu tối thiểu.',
    task: 'So sánh lựa chọn, đề xuất cách giới hạn rủi ro và cách theo dõi khả năng trả nợ. Tách giá trị kinh tế của dự án khỏi dòng tiền trả nợ của đơn vị vận hành.',
    keypoints: [
      { label: 'Phân biệt lợi ích kinh tế và doanh thu dự án', kw: ['lợi ích kinh tế', 'phí sử dụng', 'năng suất'], hint: 'Giảm thời gian vận chuyển có thể tạo lợi ích nhưng chưa tạo tiền trả nợ.' },
      { label: 'Cấu trúc nợ theo đồng tiền và kỳ hạn', kw: ['đáo hạn', 'lệch đồng tiền', 'tái cấp vốn'], hint: 'Đối chiếu tiền thu với đồng tiền, lãi và lịch trả.' },
      { label: 'Bảo lãnh có thể thành chi phí ngân sách', kw: ['bảo lãnh', 'nghĩa vụ tiềm ẩn'], hint: 'Hãy ghi nhận ai trả tiền khi lưu lượng thấp.' },
      { label: 'Điều kiện đầu tư công lấn át hoặc hỗ trợ đầu tư tư', kw: ['lấn át', 'nguồn lực', 'nút thắt'], hint: 'Xem trạng thái công suất và chi phí cơ hội của vốn.' }
    ],
    expert: 'Thẩm định giá trị xã hội bằng tiết kiệm thời gian, hậu cần, môi trường và chi phí duy trì. Lập bảng tài trợ riêng: dòng phí theo kịch bản, khoản ngân sách bù và gốc lãi theo năm. Vay nội tệ kỳ hạn phù hợp giảm lệch đồng tiền; vay ngoại tệ chỉ hấp dẫn sau điều chỉnh tỷ giá và phí phòng hộ.\n\nHợp tác công tư có thể đưa rủi ro xây dựng và vận hành tới bên quản lý tốt hơn. Bảo lãnh doanh thu tối thiểu chuyển phần cầu yếu về ngân sách, cần định giá và đặt giới hạn. Phân kỳ dự án và kiểm tra nút thắt thật sự giúp giảm chi phí nếu dự báo cầu sai.',
    tradeoffs: 'Vốn nội tệ có thể đắt và cạnh tranh tài nguyên đầu tư. Vốn ngoại tệ lãi thấp có thể đắt trong kịch bản mất giá. Chia sẻ rủi ro với tư nhân phụ thuộc thiết kế hợp đồng và khả năng giám sát.',
    unintended: 'Phí cao có thể làm người dùng quay về tuyến cũ. Bảo lãnh quá rộng có thể khuyến khích dự báo nhu cầu quá lạc quan.',
    assessment: {
      depth: 'Lập riêng bảng lợi ích xã hội và lịch trả tiền thực của dự án.',
      logic: 'Chọn công cụ tài trợ bám dòng thu, phân kỳ và mốc giám sát.',
      accuracy: 'Tính lệch đồng tiền, nợ đáo hạn và bảo lãnh trong kịch bản xấu.',
      complete: 'Xét người sử dụng, người nộp thuế, nhà đầu tư và nguồn lực thay thế.'
    }
  },
  {
    id: 'lab-country-risk', title: 'Đồng nội tệ mất giá trong một danh mục quốc tế', role: 'Nhà quản lý danh mục', level: 3,
    teaser: 'Cổ phiếu giảm, lợi suất nội tệ tăng và bất ổn chính trị khiến khả năng chuyển vốn trở thành câu hỏi then chốt.',
    concepts: ['asset-allocation', 'sovereign-risk', 'capital-flight', 'fx-hedging', 'dollar-dominance'],
    context: 'Một quỹ tính kết quả bằng USD xem xét tăng tỷ trọng ở thị trường mới nổi sau đợt giảm giá. Nước này nhập năng lượng và có khoản nợ ngoại tệ sắp đáo hạn.',
    data: 'Dữ kiện giả định: lợi suất nội tệ tăng, giao dịch kỳ hạn đắt hơn, dự trữ giảm. Một số nhà xuất khẩu có nguồn thu USD, còn ngân hàng nắm nhiều nợ chính phủ nội tệ.',
    task: 'So sánh mua ngay, mua từng phần có phòng hộ và đứng ngoài. Giải thích lợi nhuận theo USD, khả năng bán hoặc chuyển vốn, và chỉ báo quyết định thay đổi tỷ trọng.',
    keypoints: [
      { label: 'Lợi nhuận theo đồng tiền cơ sở', kw: ['theo usd', 'quy đổi', 'lợi nhuận nội tệ'], hint: 'Tách thay đổi giá tài sản, tỷ giá và chi phí phòng hộ.' },
      { label: 'Khả năng trả nợ quốc gia và thanh khoản thị trường', kw: ['dự trữ', 'đáo hạn', 'thanh khoản'], hint: 'Xem khả năng tài trợ gộp và khả năng thoát vị thế cùng lúc.' },
      { label: 'Chi phí, ký quỹ và rủi ro phòng hộ', kw: ['phòng hộ', 'ký quỹ', 'kỳ hạn'], hint: 'Kiểm tra công cụ còn thanh khoản trong kịch bản xấu.' },
      { label: 'Rủi ro chính sách và tín hiệu giảm hoặc mua thêm', kw: ['chuyển vốn', 'giới hạn', 'ngưỡng'], hint: 'Đặt ngưỡng theo nhiệm vụ quỹ và khả năng thực hiện giao dịch.' }
    ],
    expert: 'Trước hết, chuyển mọi kịch bản về USD: giá nội tệ và thu nhập tiền mặt, tỷ giá quyết toán, chi phí kỳ hạn và khả năng chuyển tiền. Với chủ quyền, đối chiếu lịch USD đến hạn và dự trữ sử dụng được. Với cổ phiếu, tách doanh thu, nợ và chi phí theo đồng tiền; một nhà xuất khẩu có thể có phòng hộ tự nhiên một phần.\n\nNếu nhiệm vụ cho phép, quy mô khởi đầu nhỏ có thể giữ quyền điều chỉnh sau khi có bằng chứng về tái cấp vốn và thanh khoản, với mức lỗ và quy tắc thoát vị thế đặt trước. Đứng ngoài là phương án hợp lý khi công cụ phòng hộ, chuyển vốn hoặc dữ liệu chưa đủ tin cậy.',
    tradeoffs: 'Phòng hộ giảm biến động tỷ giá nhưng tốn phí và có thể cần ký quỹ. Mua sau khi mọi dữ liệu rõ có thể bỏ cơ hội. Mua sớm có nguy cơ chịu mất giá và bán vào thị trường kém thanh khoản.',
    unintended: 'Nợ công giảm giá có thể làm ngân hàng thận trọng tín dụng và ảnh hưởng cổ phiếu bạn chọn. Danh mục có nhiều thị trường vẫn có thể tập trung chung một cú sốc USD.',
    assessment: {
      depth: 'Giải thích đường đi từ tỷ giá và lịch nợ tới ngân hàng, doanh nghiệp và giá tài sản.',
      logic: 'So sánh hành động cùng kịch bản, tiêu chí vào, giảm và thoát vị thế.',
      accuracy: 'Tính bằng USD, có chi phí và rủi ro phòng hộ, kiểm tra chuyển vốn.',
      complete: 'Đặt giới hạn theo nhiệm vụ quỹ và xem rủi ro thanh khoản cả danh mục.'
    }
  },
  {
    id: 'lab-earnings-quality', title: 'Lợi nhuận tăng, dòng tiền giảm', role: 'Nhà phân tích cổ phiếu', level: 2,
    teaser: 'Doanh số và lợi nhuận báo cáo tăng, trong khi công nợ và nhu cầu vay ngắn hạn cũng đi lên.',
    concepts: ['earnings-quality', 'working-capital', 'free-cash-flow', 'equity-valuation', 'roic'],
    context: 'Một doanh nghiệp niêm yết báo kết quả vượt kế hoạch. Doanh thu tập trung vào cuối kỳ và đối tác phân phối lớn vừa được kéo dài thời hạn trả.',
    data: 'Dữ kiện giả định: tiền hoạt động giảm do phải thu và tồn kho tăng. Lợi nhuận gồm khoản thanh lý tài sản. Công ty vẫn đầu tư duy trì và chưa công bố chi tiết tình trạng chuyển nợ quá hạn sau kỳ.',
    task: 'Tái lập lợi nhuận vận hành và cầu nối sang tiền. Nêu các giả thuyết có thể giải thích khác biệt, dữ liệu cần kiểm tra và điều kiện để sửa dự báo định giá.',
    keypoints: [
      { label: 'Tách khoản một lần khỏi lợi nhuận vận hành', kw: ['một lần', 'thanh lý', 'lặp lại'], hint: 'Đọc đúng khoản đóng góp của bán tài sản.' },
      { label: 'Đối chiếu tiền hoạt động và vốn lưu động', kw: ['phải thu', 'tồn kho', 'vốn lưu động'], hint: 'So tuổi nợ và vòng quay với doanh thu, mùa vụ và kỳ trước.' },
      { label: 'Xác minh doanh thu và tiền về sau kỳ', kw: ['sau kỳ', 'nghiệm thu', 'thu hồi'], hint: 'Tìm chứng cứ dòng tiền và điều kiện hoàn trả hàng.' },
      { label: 'Ảnh hưởng đến dòng tiền tự do và định giá', kw: ['dòng tiền tự do', 'định giá', 'chi đầu tư'], hint: 'Điều chỉnh giả định biên, thu tiền và chi duy trì trong kịch bản.' }
    ],
    expert: 'Bắt đầu bằng lợi nhuận vận hành đã loại khoản thanh lý, rồi giải thích chênh với tiền từ hoạt động theo khoản phi tiền, phải thu, phải trả và tồn kho. Kiểm tra sự thay đổi theo mùa, tuổi nợ, đơn đặt hàng, hoàn trả và tiền thực thu sau kỳ. Nêu cả giả thuyết mở rộng cơ hội bán và giả thuyết ghi nhận yếu hơn chất lượng tiền.\n\nDự báo dòng tiền với kỳ thu mới và chi đầu tư duy trì. Nếu chứng cứ thu tiền cải thiện, cập nhật nhu cầu vốn lưu động. Nếu khoản phải thu lão hóa, thử dự phòng, vay vốn bổ sung và tăng phần bù rủi ro; tránh phạt hai lần bằng cùng một điều chỉnh không nhất quán.',
    tradeoffs: 'Siết điều khoản bán có thể cải thiện tiền nhưng giảm doanh số. Xem tăng vốn lưu động là đầu tư có ích khi lợi nhuận biên và khả năng thu đủ bù chi phí.',
    unintended: 'Một phép chuẩn hóa tùy tiện có thể loại cả chi phí thường xuyên. Lấy bội số trung bình ngành trong khi công ty vừa đổi điều khoản bán có thể che khác biệt lớn về vốn.',
    assessment: {
      depth: 'Truy từ doanh thu và tồn kho tới tiền về, chi duy trì và giá trị.',
      logic: 'Đặt giả thuyết đối nghịch và nêu chứng cứ sẽ làm thay đổi dự báo.',
      accuracy: 'Tách khoản dồn tích, khoản một lần, tiền vận hành và tiền tự do.',
      complete: 'Tính ảnh hưởng lên biên, vốn lưu động, nợ, dự báo và giá trị.'
    }
  }
]);
