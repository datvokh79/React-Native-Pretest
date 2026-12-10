# Ghi nhớ nhanh – Ứng dụng React Native

Bài kiểm tra môn **Lập trình trên thiết bị di động** (React Native / Expo).

- **Họ tên:** Võ Tiến Đạt
- **Mã số sinh viên:** CDCNTT18B09
- **Lớp:** CDCNTT18B
- **Link Expo Snack:** https://expo.dev/accounts/tiendatkh79/snacks

## 1. Giới thiệu

"Ghi nhớ nhanh" là ứng dụng nhỏ gồm một ô nhập, nút **Lưu**, nút **Xóa** và vùng hiển thị kết quả. Ứng dụng không dùng API, đăng nhập hay cơ sở dữ liệu.

### Chức năng

- Hiển thị tiêu đề "Ghi nhớ nhanh", `TextInput`, nút "Lưu", nút "Xóa" và `Text` kết quả.
- Ô nhập cập nhật theo thao tác người dùng, dữ liệu được quản lý bằng state (`useState`).
- **Lưu:** hiển thị `Nội dung đã lưu: <giá trị>` sau khi loại khoảng trắng đầu/cuối. Nếu nội dung rỗng hoặc chỉ có khoảng trắng thì **không ghi đè** kết quả cũ và hiện dòng nhắc.
- **Xóa:** làm rỗng ô nhập và kết quả, trở về "Chưa lưu nội dung".

## 2. Cấu trúc thư mục

```
.
├── App.js       # Mã nguồn ứng dụng
└── README.md    # Tài liệu này
```

## 3. Cách chạy

**Cách 1: Expo Snack (nhanh nhất)**
1. Mở [snack.expo.dev](https://snack.expo.dev).
2. Xóa mã mẫu, dán toàn bộ nội dung `App.js` vào.
3. Xem trước bằng web, Android hoặc iOS ngay trong Snack.

**Cách 2: Expo cục bộ**
```bash
npx create-expo-app@latest ghi-nho-nhanh
cd ghi-nho-nhanh
# Thay nội dung App.js trong dự án bằng App.js của repository này
npx expo start
```

## 4. Phần 1 – Phân tích yêu cầu

**State cần quản lý**

| State | Giá trị ban đầu | Vai trò |
|---|---|---|
| `text` | `''` | Nội dung đang gõ trong ô nhập |
| `savedText` | `''` | Nội dung đã lưu, hiển thị ở vùng kết quả |
| `hint` | `''` | Lời nhắc khi bấm Lưu với nội dung không hợp lệ |

Hai state `text` và `savedText` theo mẫu `name` / `displayName` ở Bài 2, mục 2.3.3 của tài liệu.

**Luồng xử lý**
- **Nhập:** `onChangeText` cập nhật `text`, giao diện render lại.
- **Lưu:** tính `text.trim()`. Nếu rỗng thì thoát sớm, giữ nguyên `savedText`. Nếu có nội dung thì cập nhật `savedText`.
- **Xóa:** đặt `text`, `savedText`, `hint` về rỗng.

**Đầu vào không hợp lệ:** ô nhập trống hoặc chỉ có dấu cách. Hàm `handleSave` thoát sớm, kết quả cũ được giữ nguyên và hiện dòng nhắc "Vui lòng nhập nội dung trước khi lưu."

> Ghi chú: tài liệu môn học không có ví dụ về `trim()`. Phần này làm theo yêu cầu của đề, dựa trên mẫu kiểm tra rỗng ở Bài 2.

## 5. Phần 2 – Lập trình ứng dụng

Toàn bộ mã nằm trong [`App.js`](./App.js). Các điểm chính:

```jsx
function handleSave() {
  const trimmed = text.trim();
  if (trimmed === '') {
    setHint('Vui lòng nhập nội dung trước khi lưu.');
    return; // không ghi đè savedText cũ
  }
  setSavedText(trimmed);
  setText(trimmed);
  setHint('');
}

function handleClear() {
  setText('');
  setSavedText('');
  setHint('');
}
```

## 6. Phần 3 – Phát hiện và sửa lỗi

Đoạn mã đề bài:

```jsx
<Button title="Tăng" onPress={increase()} />
```

- **Dòng lỗi:** `onPress={increase()}`.
- **Nguyên nhân:** `increase()` là lời gọi hàm, chạy ngay khi component render và `onPress` nhận kết quả trả về (`undefined`) thay vì một hàm. Vì `increase` gọi `setCount` nên state đổi trong lúc render, gây render lại liên tục (vòng lặp vô hạn), React báo lỗi "Too many re-renders".
- **Cách sửa:** truyền tham chiếu hàm, không gọi trực tiếp.

```jsx
<Button title="Tăng" onPress={() => increase()} />
```

## 7. Phần 4 – Kiểm thử

| Ca kiểm thử | Trạng thái ban đầu | Hành động | Kết quả mong đợi | Kết quả quan sát |
|---|---|---|---|---|
| T1 – Dữ liệu hợp lệ | Mới mở app, ô nhập trống | Gõ `  React Native  ` (2 dấu cách ở mỗi đầu), bấm **Lưu** | Hiện `Nội dung đã lưu: React Native`, không có dấu cách thừa. | Hiện `Nội dung đã lưu: React Native`, nội dung được loại bỏ khoảng trắng ở hai đầu. |
| T2 – Chuỗi rỗng | Đã lưu `React Native`, ô nhập được xóa trống bằng bàn phím | Bấm **Lưu** | Kết quả vẫn là `Nội dung đã lưu: React Native`, hiện dòng nhắc lỗi. | Hiện thông báo: `Vui lòng nhập nội dung trước khi lưu.` Nội dung đã lưu trước đó không thay đổi. |
| T3 – Chỉ có khoảng trắng | Đã lưu `React Native`, ô nhập chứa 5 dấu cách | Bấm **Lưu** | Kết quả vẫn là `Nội dung đã lưu: React Native`, hiện dòng nhắc lỗi. | Hiện thông báo: `Vui lòng nhập nội dung trước khi lưu.` Nội dung đã lưu trước đó không thay đổi. |
| T4 – Thao tác Xóa | Đã lưu `React Native`, ô nhập đang chứa `Học bài` | Bấm **Xóa** | Ô nhập rỗng, kết quả về `Chưa lưu nội dung`. | Ô nhập được làm trống, kết quả hiển thị `Chưa lưu nội dung`. |
