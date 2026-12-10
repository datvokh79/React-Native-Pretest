# Bài tập React Native – Ghi nhớ nhanh

**Họ tên:** Võ Tiến Đạt  
**Mã sinh viên:** CDCNTT18B09  
**Lớp:** CĐ-CNTT18B  

**Link Expo Snack:** https://expo.dev/accounts/tiendatkh79/snacks

## 1. Giới thiệu

Trong bài này, em làm một ứng dụng nhỏ có tên **Ghi nhớ nhanh** bằng React Native. Ứng dụng cho phép nhập nội dung, lưu lại để hiển thị và xóa nội dung khi không cần nữa.

Giao diện gồm một ô nhập văn bản, nút Lưu, nút Xóa và một khu vực hiển thị nội dung đã lưu.

Bài tập này chủ yếu giúp em thực hành cách sử dụng `useState`, `TextInput` và xử lý sự kiện khi nhấn nút.

## 2. Các chức năng đã làm

- Nhập nội dung cần ghi nhớ vào ô nhập.
- Nhấn **Lưu** để hiển thị nội dung đã nhập.
- Nội dung được loại bỏ khoảng trắng ở đầu và cuối trước khi lưu.
- Nếu chưa nhập nội dung hoặc chỉ nhập dấu cách, ứng dụng sẽ hiện thông báo nhắc nhập.
- Khi lưu nội dung không hợp lệ, nội dung đã lưu trước đó vẫn được giữ nguyên.
- Nhấn **Xóa** để làm trống cả ô nhập và phần nội dung đã lưu.

## 3. Những kiến thức sử dụng

Trong bài em sử dụng:

- `useState`: Quản lý nội dung đang nhập, nội dung đã lưu và thông báo.
- `TextInput`: Nhập nội dung từ bàn phím.
- `Text`: Hiển thị tiêu đề, thông báo và kết quả.
- `Pressable`: Tạo hai nút Lưu và Xóa.
- `onChangeText`: Nhận nội dung khi người dùng nhập.
- `onPress`: Gọi hàm khi người dùng nhấn nút.
- `trim()`: Loại bỏ khoảng trắng ở đầu và cuối chuỗi.

## 4. Các biến State

Em sử dụng ba state để quản lý dữ liệu:

| Tên state | Giá trị ban đầu | Công dụng |
|---|---|---|
| `text` | `''` | Lưu nội dung đang nhập |
| `savedText` | `''` | Lưu nội dung đã được xác nhận |
| `hint` | `''` | Hiển thị thông báo khi nhập chưa hợp lệ |

Em tách `text` và `savedText` riêng để nội dung đang nhập không làm thay đổi ngay kết quả đã lưu.

## 5. Cách xử lý các nút

**Nút Lưu**

Khi nhấn Lưu, chương trình sử dụng `trim()` để kiểm tra nội dung. Nếu chuỗi sau khi loại bỏ khoảng trắng bị rỗng thì hiện thông báo và không cập nhật nội dung cũ.

Nếu nội dung hợp lệ, chương trình cập nhật `savedText` và xóa thông báo.

Đoạn code xử lý:

```jsx
function handleSave() {
  const trimmed = text.trim();

  if (trimmed === '') {
    setHint('Vui lòng nhập nội dung trước khi lưu.');
    return;
  }

  setSavedText(trimmed);
  setText(trimmed);
  setHint('');
}
```

**Nút Xóa**

Khi nhấn Xóa, cả ba state đều được đưa về chuỗi rỗng:

```jsx
function handleClear() {
  setText('');
  setSavedText('');
  setHint('');
}
```

## 6. Phần phát hiện và sửa lỗi

Đề bài có đoạn code:

```jsx
<Button title="Tăng" onPress={increase()} />
```

Theo em, lỗi nằm ở phần `onPress={increase()}` vì dấu ngoặc làm cho hàm `increase` được gọi ngay khi component render, thay vì chờ người dùng nhấn nút.

Nếu hàm `increase` có cập nhật state thì có thể dẫn đến việc render lặp lại và báo lỗi `Too many re-renders`.

Cách sửa là truyền hàm vào `onPress` thay vì gọi hàm trực tiếp:

```jsx
<Button title="Tăng" onPress={() => increase()} />
```

## 7. Kiểm tra ứng dụng

Em sử dụng các trường hợp sau để kiểm tra chức năng:

| Trường hợp | Thao tác | Kết quả |
|---|---|---|
| T1 – Nhập nội dung | Nhập `React Native` rồi nhấn Lưu | Hiển thị nội dung đã lưu. |
| T2 – Để trống | Xóa nội dung đang nhập rồi nhấn Lưu | Hiện thông báo nhắc nhập, nội dung cũ vẫn còn. |
| T3 – Chỉ nhập dấu cách | Nhập một số dấu cách rồi nhấn Lưu | Hiện thông báo nhắc nhập, nội dung cũ vẫn còn. |
| T4 – Xóa dữ liệu | Nhấn nút Xóa | Ô nhập và nội dung đã lưu đều trở về rỗng. |

## 8. Cấu trúc thư mục

Bài tập này sử dụng cấu trúc đơn giản, gồm hai file:

```text
GhiNhoNhanh/
├── App.js
└── README.md
```

- `App.js`: Chứa giao diện và các hàm xử lý của ứng dụng.
- `README.md`: Ghi lại nội dung và cách thực hiện bài tập.

## 9. Cách chạy ứng dụng

**Chạy bằng Expo Snack:**

1. Truy cập https://snack.expo.dev/.
2. Tạo Snack mới.
3. Dán nội dung code vào file `App.js`.
4. Chọn thiết bị xem trước để chạy ứng dụng.

**Chạy trên máy tính:**

Nếu đã có môi trường Expo, mở terminal tại thư mục dự án và chạy:

```bash
npx expo start
```

Sau đó chọn thiết bị hoặc mở ứng dụng bằng Expo Go để xem kết quả.

---

![Kết Quả khi lưu](screenshots/KetQua_Luu.png)

---

![Kết Quả khi Xóa](screenshots/KetQua_Xoa.png)
