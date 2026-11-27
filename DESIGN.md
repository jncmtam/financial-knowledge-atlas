# Financial Knowledge Atlas — Tài liệu thiết kế

Tài liệu này ghi lại các quyết định thiết kế được thực hiện **trước khi viết code**:
taxonomy tri thức, quan hệ giữa các lĩnh vực, mô hình tương tác, giáo trình ban đầu
và cấu trúc tiên quyết.

---

## 1. Nguyên tắc định hướng

1. **Sâu hơn rộng.** Phiên bản đầu có 50 khái niệm cốt lõi được viết đầy đủ và kết nối
   chặt, thay vì hàng trăm nút rỗng. Mở rộng sau theo cùng khuôn mẫu.
2. **Cơ chế trước, công thức sau.** Người học đã có nền toán; nội dung tập trung vào
   *vì sao* và *điều gì xảy ra bên dưới*, không dạy lại toán.
3. **Mọi khái niệm phải "chạm đất".** Mỗi khái niệm có ví dụ đời thường, ví dụ doanh
   nghiệp/ngân hàng, tình huống Việt Nam và tình huống quốc tế.
4. **Phân biệt loại quan hệ.** Bản đồ phân biệt rõ *nhân quả*, *có điều kiện*,
   *tương quan*, *tiên quyết*, *phân biệt* và *liên quan/đồng nhất thức*.
5. **Trung thực về số liệu.** Số liệu thật luôn kèm nguồn, đơn vị, tiền tệ, thời điểm.
   Số liệu minh họa luôn được ghi rõ là *giả định*. Không bịa thống kê.
6. **Chạy cục bộ, không phụ thuộc đám mây.** Không cần máy chủ, API AI hay CDN.

## 2. Taxonomy tri thức

### 2.1. Sáu lĩnh vực (domain)

| Mã | Lĩnh vực | Câu hỏi trung tâm |
|---|---|---|
| A | Kinh tế học & hệ thống kinh tế toàn cầu | Nền kinh tế vận hành và dao động như thế nào? |
| B | Tiền tệ, ngân hàng & định chế tài chính | Tiền và tín dụng được tạo ra, định giá và phân phối ra sao? |
| C | Tài chính doanh nghiệp & kinh doanh | Doanh nghiệp tạo ra, quản lý và phân bổ vốn như thế nào? |
| D | Thị trường vốn & đầu tư | Thị trường định giá rủi ro và phân bổ vốn ra sao? |
| E | Kinh tế chính trị, địa chính trị & tài chính toàn cầu | Quyền lực, thể chế và quốc gia định hình dòng tiền thế nào? |
| F | Việt Nam & kinh tế so sánh | Vì sao cùng một cơ chế lại vận hành khác nhau ở Việt Nam? |

### 2.2. Mười bốn nhóm thuật ngữ (dùng cho Từ điển chuyên gia)

1. Kinh tế học & thuật ngữ vĩ mô — 2. Ngân hàng & tín dụng — 3. Chính sách tiền tệ & NHTW —
4. Tài chính doanh nghiệp — 5. Kế toán & báo cáo tài chính — 6. Thị trường cổ phiếu —
7. Trái phiếu & thu nhập cố định — 8. Ngân hàng đầu tư & đầu tư tổ chức —
9. Quản lý danh mục & tài sản — 10. Quản trị rủi ro & quy định —
11. Tài chính quốc tế & ngoại hối — 12. Kinh tế chính trị & địa chính trị tài chính —
13. Khủng hoảng tài chính & hành vi thị trường — 14. Chiến lược & quản trị doanh nghiệp.

Lĩnh vực (domain) trả lời "kiến thức này thuộc hệ thống nào"; nhóm thuật ngữ trả lời
"người chuyên nghiệp dùng nó trong bối cảnh nào". Một khái niệm có đúng một lĩnh vực
và một nhóm.

### 2.3. Ba cấp độ

- **Nền tảng (1):** cần để đọc hiểu báo cáo, tin tức tài chính một cách chính xác.
- **Trung cấp (2):** cần để phân tích doanh nghiệp, ngân hàng, chính sách.
- **Nâng cao (3):** cần để hiểu khủng hoảng, chính sách phi truyền thống, kinh tế chính trị.

### 2.4. Hai tầng nội dung trong từ điển

- **Khái niệm cốt lõi** (50): đầy đủ 12+ trường — định nghĩa, cơ chế, góc nhìn chuyên gia,
  cách dùng trong hội thoại, ví dụ đời thường / doanh nghiệp / Việt Nam / quốc tế,
  phân biệt, phản biện, câu hỏi kiểm tra, nguồn.
- **Biệt ngữ & viết tắt** (jargon): định nghĩa ngắn, câu nói mẫu của người trong nghề,
  cách diễn giải, liên kết đến khái niệm cốt lõi. Có thể "nâng cấp" thành khái niệm cốt lõi.

## 3. Mô hình quan hệ

Mỗi quan hệ là một cạnh có hướng `A → B` với:

| Trường | Ý nghĩa |
|---|---|
| `type` | `causal` (nhân quả), `conditional` (có điều kiện), `correlation` (tương quan), `contrast` (phân biệt), `related` (liên quan/đồng nhất thức). `prereq` (tiên quyết) được sinh tự động từ trường `prereq` của khái niệm. |
| `effect` | `+` cùng chiều, `-` ngược chiều, `±` tùy bối cảnh |
| `label` | Câu ngắn đọc tự nhiên: "tăng lãi suất làm chậm tạo tín dụng" |
| `why` | Giải thích cơ chế: *vì sao* quan hệ tồn tại |
| `cond` | Điều kiện để quan hệ đúng / khi nào nó đảo chiều |

**Lộ trình nhân quả (chain)** là chuỗi khái niệm kể một câu chuyện cụ thể (ví dụ
"Từ lãi suất đến sức cạnh tranh quốc tế"). Mỗi bước có lời giải thích riêng cho câu
chuyện đó, độc lập với cạnh chung trên bản đồ.

### Kết nối liên lĩnh vực chủ đạo

- A ↔ B: lạm phát ↔ lãi suất điều hành ↔ tạo tín dụng ↔ chu kỳ kinh tế.
- B ↔ C: chính sách tín dụng → chi phí vốn, vốn lưu động của doanh nghiệp.
- C ↔ D: dòng tiền tự do, ROIC, chi phí vốn → định giá cổ phiếu.
- B ↔ D: đường cong lợi suất → biên lãi ròng ngân hàng; duration → rủi ro vốn ngân hàng.
- A ↔ E: cán cân thanh toán ↔ tỷ giá ↔ tháo chạy vốn ↔ rủi ro quốc gia.
- E ↔ B: vị thế USD, bộ ba bất khả thi → giới hạn chính sách tiền tệ trong nước.
- F ↔ tất cả: room tín dụng, cho vay bên liên quan là các "biến thể Việt Nam" của
  cơ chế chung.

## 4. Mô hình tương tác

1. **Bản đồ tri thức (trung tâm).** Đồ thị lực có 6 cụm lĩnh vực. Thu gọn / mở rộng cụm,
   phóng to / kéo, nhấp nút → thẻ khái niệm, nhấp cạnh → *vì sao có quan hệ*, lọc theo
   loại quan hệ và cấp độ, tìm kiếm, xem hệ quả trực tiếp/gián tiếp (1–3 bậc), tìm đường
   nhân quả giữa hai khái niệm, chạy lộ trình nhân quả có sẵn.
2. **Trang khái niệm** theo khung 9 bước học sâu + phần phân biệt, nguồn, ghi chú cá nhân,
   trạng thái học và các câu hỏi tự luận có gợi ý đáp án.
3. **Từ điển** có tìm kiếm không dấu, lọc theo 14 nhóm, cấp độ, lĩnh vực; chế độ thẻ ôn nhanh.
4. **Tình huống thực tế** với bối cảnh, cơ chế, các bên, động cơ, hệ quả, bài học, bảng số
   liệu có nguồn, và nút "xem trên bản đồ".
5. **Tư duy như chuyên gia:** viết phân tích trước → đối chiếu tự động theo ý chính
   (gợi ý) → xem phân tích chuyên gia → tự chấm theo 4 tiêu chí riêng của tình huống → tùy chọn sao chép
   prompt để nhờ một trợ lý AI bất kỳ chấm (không bắt buộc API).
6. **Sổ tay & tiến độ:** lưu cục bộ (localStorage), xuất/nhập JSON.

## 5. Giáo trình ban đầu và cấu trúc tiên quyết

Lộ trình được tính tự động bằng sắp xếp tô-pô theo `prereq`, ưu tiên cấp độ thấp.
Các khái niệm "gốc" (không có tiên quyết) là điểm khởi đầu:

- A: Lạm phát, Cán cân thanh toán, Rủi ro đạo đức, Lựa chọn bất lợi
- B: Mô hình kinh doanh ngân hàng
- C: Vốn lưu động, Đòn bẩy hoạt động, Đòn bẩy tài chính, Chi phí vốn

Khái niệm nâng cao (cấp 3) và tiên quyết chính:

| Khái niệm nâng cao | Cần học trước |
|---|---|
| Nới lỏng định lượng | Lãi suất điều hành, Đường cong lợi suất |
| Thống trị tài khóa | Nợ công, Lãi suất điều hành |
| Kìm hãm tài chính | Lãi suất điều hành, Lạm phát |
| Rủi ro hệ thống | Rủi ro thanh khoản, Khả năng trả nợ |
| Bộ ba bất khả thi | Neo tỷ giá, Cán cân vốn, Lãi suất điều hành |
| Vị thế USD | Tỷ giá, Cán cân thanh toán |
| Bong bóng tài sản | Tạo tiền qua tín dụng, Đòn bẩy tài chính |
| Độ lồi | Duration |

## 6. Kiến trúc kỹ thuật

```
index.html                 # vỏ ứng dụng
assets/css/style.css       # giao diện (sáng/tối)
assets/js/core.js          # kho dữ liệu, chỉ mục, markdown tối giản, lưu trữ, kiểm tra nội dung
assets/js/graph.js         # mô phỏng lực + kết xuất SVG (không thư viện ngoài)
assets/js/views.js         # các màn hình
assets/js/app.js           # router, tìm kiếm, khởi động
content/*.js               # TOÀN BỘ nội dung — chỉnh sửa/mở rộng tại đây
tools/validate.js          # kiểm tra liên kết và tham chiếu (Node)
```

Nội dung là các tệp JavaScript gọi `Atlas.add('concepts', [...])`, nên ứng dụng chạy được
cả khi mở trực tiếp `index.html` (file://) lẫn qua máy chủ cục bộ.
