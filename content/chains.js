/* Các bước của lộ trình có nội dung giải thích riêng theo từng kịch bản. */
Atlas.add('chains', [
  {
    id: 'rates-to-competitiveness', title: 'Từ lãi suất đến sức cạnh tranh xuất khẩu', tagline: 'Chính sách, tín dụng, doanh nghiệp và ngoại hối',
    desc: 'Theo một đợt thắt chặt tiền tệ qua nguồn vốn, quyết định đầu tư, lợi nhuận, giá tài sản và tỷ giá.',
    caveat: 'Đây là một kịch bản có điều kiện. Giá tăng có thể do lợi nhuận tốt, phần bù giảm hoặc thay đổi dòng vốn. Tỷ giá và sức cạnh tranh cần xem cùng lạm phát và hàm lượng nhập khẩu.',
    steps: [
      { id: 'inflation', why: 'Giá tăng rộng và kỳ vọng lạm phát đi lên có thể khiến ngân hàng trung ương phản ứng.' },
      { id: 'policy-rate', why: 'Lãi suất điều hành cao làm giá tiền ngắn hạn và lãi vay mới có thể tăng.' },
      { id: 'cost-of-capital', why: 'Nguồn tài trợ đắt hơn nâng mức bù đắp cần có cho rủi ro dự án.' },
      { id: 'wacc', why: 'Tính lại chi phí tổng hợp của nợ và vốn chủ trên cơ sở phù hợp với dòng tiền.' },
      { id: 'capital-allocation', why: 'Dự án lợi nhuận thấp hơn ngưỡng mới bị hoãn. Kiểm tra thêm vốn lưu động và lịch đáo hạn.' },
      { id: 'free-cash-flow', why: 'Cắt đầu tư có thể giải phóng tiền ngay nhưng làm giảm năng lực kiếm tiền về sau.' },
      { id: 'equity-valuation', why: 'Nhà đầu tư cập nhật dòng tiền và suất chiết khấu. Cả hai có thể đẩy giá theo hướng khác nhau.' },
      { id: 'capital-flight', why: 'Khi định giá xấu đi cùng niềm tin yếu, bên tài trợ bên ngoài có thể rút vị thế. Cần chứng cứ từ dòng vốn và nợ đến hạn.' },
      { id: 'exchange-rate', why: 'Mua ngoại tệ để rút vốn hoặc trả nợ có thể gây áp lực lên nội tệ.' },
      { id: 'export-upgrading', why: 'Nội tệ yếu vừa đổi doanh thu quy đổi, vừa làm linh kiện và máy móc nhập đắt hơn. Đọc tác động cạnh tranh qua giá trị nội địa.' }
    ]
  },
  {
    id: 'rates-to-bank-run', title: 'Từ lãi suất đến rút tiền hàng loạt', tagline: 'Tài sản dài hạn, tiền gửi ngắn hạn và lan truyền',
    desc: 'Đọc cú sốc lợi suất như một bài toán ghép bảng cân đối với hành vi người gửi tiền.',
    caveat: 'Một khoản lỗ thị giá không lập tức gây đổ vỡ. Cấu trúc tiền gửi, tài sản cầm cố, dự phòng và thông tin thị trường quyết định đường đi.',
    steps: [
      { id: 'policy-rate', why: 'Lãi suất ngắn hạn tăng. Tiền gửi có thể ra đi để tìm lợi suất hoặc để khách trang trải chi tiêu.' },
      { id: 'yield-curve', why: 'Lợi suất các kỳ hạn thay đổi vì kỳ vọng và phần bù; dùng cú sốc đúng kỳ hạn tài sản.' },
      { id: 'duration', why: 'Trái phiếu duration dài nhạy hơn với cùng mức tăng lợi suất. Lỗ thị giá chưa nhất thiết là tiền đã chi.' },
      { id: 'liquidity-risk', why: 'Khi tiền bị rút, ngân hàng cần bán hoặc thế chấp tài sản ngay, có thể phải hiện thực hóa lỗ.' },
      { id: 'contagion', why: 'Người gửi tiền và nhà tài trợ xem lại các ngân hàng có bảng cân đối tương tự.' },
      { id: 'systemic-risk', why: 'Khi nhiều tổ chức cùng co lại, cung tín dụng và hoạt động thanh toán có thể bị ảnh hưởng rộng.' }
    ]
  },
  {
    id: 'credit-to-property', title: 'Tín dụng, giá tài sản và chất lượng ngân hàng', tagline: 'Vòng phản hồi giữa tài sản bảo đảm và khả năng vay',
    desc: 'Từ điều kiện cấp tín dụng thuận lợi tới cách một cú đảo chiều giá đi qua bảng cân đối.',
    caveat: 'Tăng tín dụng có thể tài trợ đầu tư năng suất. Cần xem tiêu chuẩn vay, giá thuê, thu nhập và khả năng bán tài sản bảo đảm.',
    steps: [
      { id: 'money-creation', why: 'Khoản vay mới tạo thêm tiền gửi và mở sức mua cho người có thể vay.' },
      { id: 'asset-bubble', why: 'Giá lên và kỳ vọng bán lại có thể kéo người mua mới vào, nhất là khi thẩm định dựa nhiều vào giá tài sản.' },
      { id: 'financial-leverage', why: 'Tài sản định giá cao hỗ trợ vay thêm. Nợ còn phải trả ngay cả khi kỳ vọng tăng giá đảo chiều.' },
      { id: 'solvency', why: 'Thu nhập và giá trị thu hồi giảm có thể làm mất khả năng trả nợ của người vay, rồi ăn vào vốn ngân hàng.' },
      { id: 'systemic-risk', why: 'Tập trung tín dụng và tài sản bảo đảm cùng ngành khiến cú sốc có thể vượt khỏi từng khoản vay.' }
    ]
  },
  {
    id: 'peg-to-debt', title: 'Neo tỷ giá, dòng vốn và nợ ngoại tệ', tagline: 'Từ cam kết tỷ giá đến rủi ro tái cấp vốn',
    desc: 'Xem cách thị trường thử một cam kết tỷ giá khi nhiều nghĩa vụ ngoại tệ đến hạn.',
    caveat: 'Giữ neo có thể thành công khi dự trữ, tài trợ và tín nhiệm đủ tốt. Rủi ro nổi lên khi kỳ hạn, đồng tiền và khả năng huy động lệch nhau.',
    steps: [
      { id: 'currency-peg', why: 'Cam kết tỷ giá giảm biến động quan sát được và có thể làm người vay đánh giá thấp rủi ro mất giá.' },
      { id: 'impossible-trinity', why: 'Vốn dễ di chuyển khiến việc giữ neo đòi lãi suất, dự trữ hoặc hạn chế giao dịch phù hợp.' },
      { id: 'capital-flight', why: 'Khi kỳ vọng phá neo tăng, cư dân tìm nơi giữ tài sản an toàn và chủ nợ có thể ngừng đảo nợ.' },
      { id: 'exchange-rate', why: 'Dự trữ bị rút hoặc tỷ giá phải điều chỉnh. Mức điều chỉnh phụ thuộc cấu trúc chính sách.' },
      { id: 'sovereign-risk', why: 'Nợ ngoại tệ có thể nặng lên, đặc biệt khi nhà nước phải hỗ trợ ngân hàng hay doanh nghiệp quan trọng.' },
      { id: 'credit-spread', why: 'Thị trường yêu cầu thêm phần bù cho rủi ro tín dụng, chuyển tiền và thanh khoản.' }
    ]
  },
  {
    id: 'cash-conversion-to-value', title: 'Từ hàng tồn kho đến giá trị cổ phần', tagline: 'Vốn lưu động, tiền từ hoạt động và định giá',
    desc: 'Theo một quyết định nới điều khoản tín dụng khách hàng từ kế toán dồn tích đến tiền thực nhận.',
    caveat: 'Hàng tồn và công nợ tăng có thể là đầu tư tăng trưởng đúng đắn. Kiểm tra độ bền doanh số, chất lượng phải thu và chi phí huy động vốn.',
    steps: [
      { id: 'working-capital', why: 'Bán trả chậm ghi nhận khoản phải thu. Doanh nghiệp vẫn phải trả lương và nhà cung cấp.' },
      { id: 'cash-conversion-cycle', why: 'Ngày phải thu dài hơn làm vòng quay tiền kéo dài nếu tồn kho và phải trả giữ nguyên.' },
      { id: 'liquidity-risk', why: 'Khoảng thiếu tiền cần hạn mức, thu nợ nhanh hoặc kéo dài thanh toán có kiểm soát.' },
      { id: 'free-cash-flow', why: 'Thu tiền sớm hoặc hoãn đầu tư có thể tăng tiền còn lại trong kỳ. Cần trừ chiết khấu thu sớm và kiểm tra khoản đầu tư có phải chi bù về sau.' },
      { id: 'equity-valuation', why: 'Cập nhật khả năng thu hồi, nhu cầu tái đầu tư và giá trị dòng tiền còn lại cho nhà đầu tư.' }
    ]
  },
  {
    id: 'public-debt-to-prices', title: 'Nợ công, dư địa tiền tệ và lạm phát', tagline: 'Kỳ hạn nợ, niềm tin và phân phối chi phí',
    desc: 'Theo áp lực tái cấp vốn của ngân sách tới điều hành lãi suất và kỳ vọng giá.',
    caveat: 'Nợ cao không tự động dẫn tới lạm phát. Dự báo cần lịch tái cấp vốn, nguồn thu và uy tín thực thi đã quan sát.',
    steps: [
      { id: 'public-debt', why: 'Nợ ngắn hoặc thả nổi làm chi phí vay phản ứng nhanh khi lợi suất tăng.' },
      { id: 'fiscal-dominance', why: 'Nếu thiếu lựa chọn tài khóa, áp lực giảm chi phí lãi có thể lấn mục tiêu ổn định giá.' },
      { id: 'policy-rate', why: 'Tin rằng lãi sẽ thấp hơn mức cần thiết có thể làm thay đổi kỳ vọng của người gửi tiết kiệm và người đặt giá.' },
      { id: 'inflation', why: 'Cầu nội tệ suy yếu hoặc kỳ vọng tăng giá có thể đẩy giá lên tùy công suất và truyền dẫn tỷ giá.' }
    ]
  }
]);
