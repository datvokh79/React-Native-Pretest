# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CDCNTT18B09
- Mã lớp: CNTT18B
- Ngày thực hiện: 2026-12-03
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Dữ liệu đầu vào:
- Chuỗi văn bản người dùng gõ vào ô nhập (TextInput hoặc TextField)
- Hai nút bấm: Lưu và Xóa

Kết quả giao diện cần hiển thị:
- Ô nhập luôn phản ánh đúng nội dung đang gõ, và về rỗng sau khi bấm Xóa
- Kết quả hiển thị:
   Nội dung đã lưu (đã bỏ khoảng trắng đầu/cuối) và dòng "Chưa lưu nội dung" khi chưa có gì được lưu hoặc sau khi Xóa

### 1.2. Các state và vai trò

- text: Lưu nội dung đang gõ trong ô nhập. Ô nhập liên kết với state này (value={text}, onChangeText={setText}), nên Xóa chỉ cần đặt lại thành ''
- savedText: Lưu nội dung đã được chấp nhận sau khi bấm Lưu. Vùng kết quả hiển thị state này; nếu rỗng thì hiện "Chưa lưu nội dung"

### 1.3. Luồng nhập / Lưu / Xóa

Khi nhập:
Người dùng gõ onChangeText / onChanged được gọi với giá trị mới
Cập nhật text (setText(value))
Giao diện render lại, ô nhập hiển thị đúng nội dung. savedText không đổi

Khi nhấn Lưu
Sự kiện onPress / onPressed gọi hàm handleSave
Tính trimmed = text.trim()
Kiểm tra trimmed: 
- Rỗng → dừng hàm, không gọi setSavedText, savedText cũ được giữ nguyên
- Có nội dung → setSavedText(trimmed)
Giao diện render lại: vùng kết quả hiển thị savedText mới

Khi nhấn Xóa
Sự kiện onPress / onPressed gọi hàm handleClear
Đặt text = '' và savedText = '' (với Flutter còn gọi controller.clear() nếu dùng controller)
Giao diện render lại: ô nhập trống, vùng kết quả hiện "Chưa lưu nội dung"

### 1.4. Đầu vào không hợp lệ và cách xử lý

Tình huống: người dùng chỉ nhập toàn dấu cách (ví dụ " ") hoặc để ô trống rồi bấm Lưu

Cách xử lý
text.trim() trả về chuỗi rỗng nên nội dung bị coi là không hợp lệ
Hàm handleSave thoát sớm và không gọi setSavedText, nên kết quả đã lưu trước đó vẫn được giữ nguyên
Nếu muốn thân thiện hơn, đặt hint = 'Vui lòng nhập nội dung trước khi lưu' để hiển thị nhắc nhở, và xóa hint khi lưu thành công

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@tiendatkh79/bai-kiem-tra

### Ghi chú triển khai

Ứng dụng dùng hai state: text (nội dung đang gõ) và savedText (nội dung đã lưu)
Khi bấm Lưu, hàm handleSave dùng trim(); nếu kết quả rỗng thì thoát sớm, không ghi đè savedText; ngược lại cập nhật savedText và hiển thị "Nội dung đã lưu: …"
Nút Xóa đặt cả hai state về rỗng, giao diện trở về "Chưa lưu nội dung"

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Nguyên nhân: increase() có cặp ngoặc nên là một lời gọi hàm, và nó chạy ngay trong lúc component render. Prop onPress nhận về kết quả của lần gọi đó, chứ không phải hàm increase. Hàm increase lại gọi setCount, nên state bị đổi ngay trong lúc render

Hiện tượng có thể xảy ra: vòng lặp render vô hạn.
- Render lần đầu, increase() được gọi nên setCount(0 + 1) đổi state.
- State đổi nên React render lại component.
- Lần render mới lại gặp increase(), tiếp tục đổi state, và cứ thế lặp lại.

### 3.3. Cách sửa

<Button title="Tăng" onPress={() => increase()} />
bọc trong hàm mũi tên (gọi khi bấm)

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, kết quả hiện "Chưa lưu nội dung"

**Hành động:**

Gõ  React Native  (2 dấu cách mỗi đầu), xong bấm Lưu

**Kết quả mong đợi:**

Kết quả hiện "Nội dung đã lưu: React Native", không còn dấu cách thừa ở hai đầu. Không có dòng nhắc lỗi

**Kết quả quan sát:**

Nội dung đã lưu: React Native

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Đã lưu "React Native" (kết quả đang hiện "Nội dung đã lưu: React Native"). Sau đó xóa hết chữ trong ô nhập bằng bàn phím, không dùng nút Xóa, nên ô nhập rỗng

**Hành động:**

Bấm Lưu

**Kết quả mong đợi:**

Kết quả vẫn là "Nội dung đã lưu: React Native" (không bị ghi đè). Hiện dòng nhắc "Vui lòng nhập nội dung trước khi lưu

**Kết quả quan sát:**

Hiện thông báo đỏ: Vui lòng nhập nội dung trước khi lưu

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Đã lưu "React native". Ô nhập chứa chuỗi chỉ gồm 5 dấu cách

**Hành động:**

Bấm Lưu

**Kết quả mong đợi:**

Kết quả vẫn là "Nội dung đã lưu: React Native", không bị ghi đè bằng chuỗi trắng. Hiện dòng nhắc lỗi như T2.

**Kết quả quan sát:**

Hiện thông báo đỏ: Vui lòng nhập nội dung trước khi lưu

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Đã lưu "React Native". Ô nhập đang chứa "Học bài" (gõ nhưng chưa lưu).

**Hành động:**

Bấm Xóa

**Kết quả mong đợi:**

Ô nhập rỗng (hiện lại placeholder). Kết quả trở về "Chưa lưu nội dung"

**Kết quả quan sát:**

Ô nhập rỗng, kết quả chưa có nội dung

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/datvokh79/BKT_React-Native
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
