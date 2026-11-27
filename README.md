# Financial Knowledge Atlas

Giáo trình tự học tiếng Việt về kinh tế, ngân hàng, tài chính doanh nghiệp, thị trường vốn, kinh tế chính trị và Việt Nam. Bản đồ là điểm vào chính. Chọn một khái niệm để đọc bài hoặc chọn một cạnh để xem cơ chế và điều kiện áp dụng.

## Chạy trên máy

Mở Terminal tại thư mục dự án và chạy lệnh sau.

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Mở [Atlas trên máy](http://127.0.0.1:4173/). Có thể mở trực tiếp tệp `index.html` nếu cần. Máy chủ chỉ phục vụ các tệp tĩnh và ứng dụng lưu ghi chú, trạng thái học, nháp và bài làm trong trình duyệt. Các địa chỉ hoặc cổng khác nhau có kho lưu trữ riêng. Dùng **Sổ tay & tiến độ** để xuất hoặc nhập bản sao JSON khi chuyển địa chỉ hay trình duyệt.

## Nội dung bản đầu

- 50 bài học ở sáu lĩnh vực. Mỗi bài có cơ chế, cách dùng trong nghề, ví dụ quen thuộc, ví dụ doanh nghiệp, đối chiếu Việt Nam và quốc tế, cùng câu hỏi tự luận.
- Bản đồ có 142 quan hệ được giải thích (98 quan hệ liên lĩnh vực), 65 quan hệ tiên quyết và sáu lộ trình. Có thể thu gọn cụm, lọc, tìm đường và xem hệ quả đến ba bậc.
- Từ điển có 42 biệt ngữ và cách nói nghề nghiệp bên cạnh các bài chuyên sâu. Mỗi biệt ngữ liên kết đến bài học hoặc tình huống liên quan.
- 16 tình huống thực tế, 11 hồ sơ so sánh và năm bài luyện lập luận. Phòng luyện đối chiếu từ khóa và cung cấp tiêu chí tự chấm riêng theo từng đề.
- Liên kết CFA theo đề cương chính thức năm 2027, ở mức chủ đề. Trang CFA dẫn đến đề cương từng cấp và ba lộ trình Cấp III.

## Mở rộng giáo trình

- Các tệp `content/concepts-*.js` chứa bài học. Giữ ID ổn định để liên kết và ghi chú cũ tiếp tục hoạt động. Dùng `prereq` cho bài cần học trước.
- Thêm quan hệ tại `content/relations.js` với cơ chế và điều kiện. Cập nhật `content/chains.js` nếu muốn chỉ dẫn qua nhiều bước.
- Sửa từ điển, hồ sơ quốc gia, tình huống hoặc bài luyện trong các tệp tương ứng của `content/`. Dùng `[[id|tên hiển thị]]` để dẫn nội bộ. Dùng `[Tên nguồn](https://…)` trong trường nguồn để tạo liên kết.
- Với số liệu thực tế, ghi kỳ đo, đơn vị, đồng tiền khi phù hợp và nguồn trực tiếp. Ghi rõ dữ kiện giả định trong bài tập.

Chạy `node tools/validate.js` để kiểm tra trường bắt buộc, liên kết, thứ tự tiên quyết và quan hệ liên lĩnh vực. Xem `DESIGN.md` để biết sơ đồ nội dung và tương tác.
