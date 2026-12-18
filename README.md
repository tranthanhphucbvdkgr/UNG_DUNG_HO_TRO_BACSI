# 👁️ Ứng dụng hỗ trợ bác sĩ – Khoa Mắt, TTYT Giồng Riềng

Bộ công cụ chuyên khoa mắt chạy hoàn toàn trên trình duyệt: **tra cứu ICD-10**, **kiểm tra mã BHYT**, **khám sức khỏe** (lái xe – người dân, người lao động), **quy trình thủ thuật** và tab **Hỗ trợ điều dưỡng** (mở [Nursing Support](https://tranthanhphucbvdkgr.github.io/Nursing_Support/) ngay trong ứng dụng).

## 🌐 Dùng trực tuyến
- 🏠 [**Trang chủ – Ứng dụng hỗ trợ bác sĩ**](https://tranthanhphucbvdkgr.github.io/UNG_DUNG_HO_TRO_BACSI/)
- 🚀 [**Mở ứng dụng Khoa Mắt**](https://tranthanhphucbvdkgr.github.io/UNG_DUNG_HO_TRO_BACSI/ung-dung.html)
- 👩‍⚕️ [**Nursing Support**](https://tranthanhphucbvdkgr.github.io/Nursing_Support/)

## 📱 App Android – Doctors Support
- Tải [`tai-ve/DoctorsSupport.apk`](tai-ve/DoctorsSupport.apk), mở file trên điện thoại, cho phép cài từ nguồn không xác định (nếu Play Protect cảnh báo, chọn "Vẫn cài đặt"). Android 5.0 trở lên.
- Chạy offline; tab Hỗ trợ điều dưỡng, đối chiếu tờ HDSD FDA và nút hỏi ChatGPT/Claude cần mạng. Sao lưu, tải mẫu, in phiếu dùng hộp thoại lưu/in của Android.
- Mã nguồn trong `android/`; đóng gói bằng `android/build.sh` (khóa ký giữ riêng, không đưa lên kho).

## 🧩 Tiện ích trình duyệt (Chrome / Edge)
1. Tải [`tai-ve/KhoaMat_Extension.zip`](tai-ve/KhoaMat_Extension.zip) và giải nén vào một thư mục cố định.
2. Mở `chrome://extensions` hoặc `edge://extensions`, bật **Chế độ dành cho nhà phát triển**.
3. Bấm **Tải tiện ích đã giải nén** → chọn thư mục vừa giải nén.
4. Logo hiện ở góc phải dưới mọi trang web: bấm để mở, bấm lần nữa để thu nhỏ (phím tắt `Alt + K`).
   - Trang mới (New tab), trang Cài đặt và Cửa hàng tiện ích không cho tiện ích hiển thị: bấm biểu tượng tiện ích trên thanh công cụ để mở ứng dụng.

Bản `.crx` và tệp cho phép cài nằm trong thư mục [`tai-ve`](tai-ve) – xem `HUONG_DAN_CAI_CRX.txt`.

## 📁 Cấu trúc kho
| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang chủ để chia sẻ |
| `ung-dung.html` | Ứng dụng (một tệp, chạy offline) |
| `extension/` | Mã nguồn tiện ích trình duyệt (Manifest V3) |
| `tai-ve/` | Tệp tải về: tiện ích .zip/.crx, mẫu nhập quy trình Word/Excel |

## 📚 Nguồn dữ liệu và căn cứ
- **Danh mục mã bệnh ICD-10 theo Thông tư 06/2026/TT-BYT** ngày 02/4/2026 của Bộ Y tế (hiệu lực 01/7/2026): 15.844 mã, đọc trực tiếp từ Phụ lục chính thức (tệp `06-byt-kem.pdf`, Cổng TTĐT Chính phủ), gồm tên Việt – Anh, chương, khối, hướng dẫn mã hóa bổ sung WHO 2019 và các cột quy tắc 24–29. Ứng dụng cảnh báo 208 mã có trong QĐ 4469/QĐ-BYT nhưng đã bị hủy.
- **Tab Tương tác thuốc** (từ bản 4.1): 206 hoạt chất (gồm 32 thuốc nhỏ mắt), 13 biệt dược phối hợp, 14 nhóm thực phẩm/chất, 25 bệnh nền gắn mã ICD-10; hơn 400 quy tắc tương tác thuốc – thuốc, thuốc – thực phẩm, thuốc – bệnh, theo tuổi/thai kỳ do trợ lý AI biên soạn từ kiến thức dược lý chuẩn (tờ HDSD, Dược thư, BNF, Stockley), **chưa qua thẩm định của Hội đồng Thuốc và Điều trị**, chỉ để tham khảo. Khi có mạng, đối chiếu thêm tờ HDSD của FDA Mỹ qua [openFDA](https://open.fda.gov/) (dữ liệu công cộng CC0).
- Luật BHYT sửa đổi số 51/2024/QH15; Thông tư 36/2024/TT-BYT; Thông tư 25/2026/TT-BYT; QĐ 1613/BYT-QĐ.

> Ứng dụng hỗ trợ tra cứu, không thay thế hướng dẫn chuyên môn và quy định hiện hành. Dữ liệu người dùng nhập chỉ lưu trên trình duyệt của máy đang dùng.

---
Được tạo bởi Cử nhân Điều dưỡng **Trần Thanh Phúc** · [Zalo](https://zalo.me/0946156601) · [Facebook](https://www.facebook.com/tranthanhphucbvdkgr)
