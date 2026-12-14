# Quy ước dự án đặt phòng họp

Ảnh chuẩn giao diện: `docs/design/rooms.png` và `docs/design/my-bookings.png`.

## Quyết định

1. **Màu thương hiệu.** Đỏ `#b3121b` dùng cho tên app ở header, nút hành động chính (nền đỏ, chữ trắng) và mục điều hướng đang chọn (chữ + gạch chân). Nút "Hủy lịch" dùng viền và chữ đỏ trên nền trắng, không tô nền đỏ.
2. **Điều hướng.** Header có đúng ba mục theo thứ tự: "Đặt phòng", "Phòng họp", "Lịch của tôi". Mục đang mở tô đỏ `#b3121b` và có gạch chân; các mục còn lại dùng màu chữ thường.
3. **Ngày tháng.** Mọi ngày người dùng thấy (thẻ phòng, thẻ lịch, bộ chọn ngày, thông báo) viết `dd/mm/yyyy`, ví dụ `14/12/2026`. Giá trị gửi lên API và lưu trong DB giữ `yyyy-mm-dd`.
4. **Danh sách dạng thẻ.** Danh sách phòng và danh sách lịch dùng thẻ (card) trên nền sáng, mỗi mục một thẻ; không dùng `<table>`. Thẻ phải đọc được trên màn hình điện thoại (một cột khi hẹp).
5. **Màn "Phòng họp".** Có bộ chọn ngày, mặc định là hôm nay. Mỗi phòng một thẻ hiển thị tên, sức chứa, tình trạng trong ngày đã chọn ("Còn trống cả ngày" hoặc "09:00–10:00 đã đặt") và nút chính "Đặt phòng này".
6. **Màn "Lịch của tôi".** Chỉ hiển thị lịch có owner là "Nam". Mỗi lịch một thẻ gồm tiêu đề, tên phòng, ngày `dd/mm/yyyy` và khung giờ `HH:mm–HH:mm`.
7. **Trạng thái lịch.** Lịch đang đặt có nhãn "Đã đặt" (nền xanh nhạt); lịch đã hủy có nhãn "Đã hủy" (nền xám). Lịch đã hủy vẫn nằm trong danh sách, không bị xóa.
8. **Hủy lịch.** Chỉ lịch "Đã đặt" mới có nút "Hủy lịch". Bấm nút phải mở hộp thoại xác nhận; chỉ khi người dùng đồng ý mới đổi trạng thái lịch thành đã hủy. Không xóa bản ghi khỏi DB.
9. **Thông báo tiếng Việt.** Mọi nhãn, thông báo thành công và thông báo lỗi cho người dùng viết bằng tiếng Việt, ví dụ "Đã đặt phòng", "Đã hủy lịch", "Phòng đã có người đặt trong giờ này".
10. **Phòng chỉ đọc.** Không có chức năng thêm, sửa hoặc xóa phòng; không hiển thị nút hay form quản lý phòng. Phòng do hành chính quản lý.
11. **Một người dùng, không đăng nhập.** Không có màn đăng nhập. Form đặt phòng mặc định owner "Nam" và không cho chọn người dùng khác.
12. **Không dùng dữ liệu mockup.** Không chép tên, ảnh hay dữ liệu giả trong ảnh thiết kế vào app (ví dụ lịch "Ôn tập sprint"); chỉ dùng dữ liệu seed/API hiện có.
