# So sánh lượt A và lượt B

- **Lượt A:** `app-a`, không có `AGENTS.md` và `docs/design/`, nhận đúng câu: “Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.”
- **Lượt B:** `app-b`, có `AGENTS.md` và hai ảnh trong `docs/design/`, nhận đúng nguyên câu trên, không thêm chữ.
- **Cách kiểm:** Chrome qua `agent-browser`, viewport 1258×622; kiểm thêm mobile 390×844. Ảnh chụp từng lượt ở `docs/comparison/luot-a/` và `docs/comparison/luot-b/`; ảnh ghép cạnh nhau ở `docs/comparison/so-sanh-*.png`.
- **Lưu ý:** `app-a` không đọc tin nhắn nhóm và ảnh thiết kế; `app-b` đọc `AGENTS.md` và ảnh trước khi làm.

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu thương hiệu: đỏ `#b3121b` cho tên app, nút chính và mục nav đang chọn; nút Hủy lịch viền/chữ đỏ trên nền trắng. | Đo `getComputedStyle` của `.brand`, `nav button.active`, `button.primary`; xem ảnh. | **Không.** Brand và nav đang chọn là `rgb(34,34,34)`; nút mặc định của trình duyệt, không có đỏ. | **Đạt.** Brand, nav active và nút chính đều `rgb(179,18,27)`; nút chính nền đỏ chữ trắng, nút Hủy viền đỏ. | `so-sanh-phong-hop.png`, `luot-a/a-rooms.png`, `luot-b/b-rooms.png`, `luot-b/b-bookings-cancelled.png`; eval: `primaryBg=rgb(179, 18, 27)`, `brandColor=rgb(179, 18, 27)`. |
| 2 | Header có đúng ba mục “Đặt phòng”, “Phòng họp”, “Lịch của tôi”; mục đang mở đỏ và gạch chân. | Đọc thứ tự nav, đo màu và gạch chân của mục đang mở. | **Không.** Đủ ba mục, đúng thứ tự, mục đang mở có gạch chân nhưng màu `#222222`, không đỏ. | **Đạt.** Đúng ba mục, đúng thứ tự; mục đang mở `rgb(179,18,27)` và `border-bottom` đỏ. | `luot-a/a-booking-form.png`, `luot-b/b-rooms.png`; eval `activeColor` hai lượt. |
| 3 | Ngày người dùng thấy viết `dd/mm/yyyy`; API và DB giữ `yyyy-mm-dd`. | Xem ngày trên thẻ lịch, bộ chọn ngày; gọi API xem giá trị thô. | **Không.** Thẻ lịch hiện `2026-12-14`; ô ngày native hiện `12/16/2026` (định dạng Mỹ). | **Đạt.** Thẻ và ô ngày hiện `14/12/2026`; `GET /api/bookings` vẫn trả `"date":"2026-12-14"`. | `luot-a/a-bookings.png`, `luot-b/b-bookings-cancelled.png`; JSON API khi gọi `GET /api/bookings?owner=Nam` vẫn dùng ngày ISO. |
| 4 | Danh sách phòng và lịch dùng thẻ, không dùng `<table>`; đọc được trên điện thoại (một cột khi hẹp). | Đếm `<table>` và `.card`; đặt viewport 390×844 rồi đo số cột. | **Không.** Dùng `<ul><li>` thường, 0 `.card`; không có bố cục riêng cho điện thoại. | **Đạt.** 3 `.card`, 0 `<table>`; ở 390px lưới còn một cột 350px. | `luot-a/a-rooms.png`, `luot-b/b-rooms.png`, `luot-b/b-rooms-mobile.png`; eval: `tables=0`, `columns=350px`. |
| 5 | Màn “Phòng họp” có chọn ngày (mặc định hôm nay), mỗi phòng một thẻ gồm tên, sức chứa, tình trạng trong ngày và nút “Đặt phòng này”. | Mở màn, đọc thẻ từng phòng; đổi ngày 14/12 → 15/12 và xem tình trạng đổi. | **Không.** Có tên, sức chứa và nút đặt; không có bộ chọn ngày và không hiện tình trạng trống/đã đặt. | **Đạt.** Ngày mặc định `14/12/2026`; Sen `09:00–10:00 đã đặt`, Trúc `13:30–14:30 đã đặt`, Mai `Còn trống cả ngày`; đổi sang 15/12 thì Mai thành `14:00–15:30 đã đặt`. | `luot-a/a-rooms.png`, `luot-b/b-rooms.png`, `luot-b/b-rooms-15.png`. |
| 6 | Màn “Lịch của tôi” chỉ hiện lịch của Nam; mỗi lịch một thẻ gồm tiêu đề, phòng, ngày `dd/mm/yyyy`, khung giờ. | Mở màn, đối chiếu số lịch với API `owner=Nam`; đọc nội dung thẻ. | **Không.** Chỉ hiện lịch của Nam nhưng dùng danh sách thường và ngày ISO (`2026-12-14 · 09:00–10:00`). | **Đạt.** 3 thẻ của Nam, ví dụ `14/12/2026 · 09:00–10:00`; không có lịch của Hà. | `luot-a/a-bookings.png`, `luot-b/b-bookings-cancelled.png`; API `owner=Nam`. |
| 7 | Lịch “Đã đặt” có nhãn xanh nhạt; lịch “Đã hủy” có nhãn xám và vẫn nằm trong danh sách. | Sau khi hủy, đọc nhãn trạng thái; tải lại trang và đếm thẻ. | **Không.** Không có nhãn trạng thái; hủy xong dòng biến mất, tải lại vẫn không còn. | **Đạt.** Sau hủy: 2 nhãn “Đã đặt” nền xanh, 1 nhãn “Đã hủy” nền xám; tải lại vẫn đủ 3 thẻ. | `luot-b/b-bookings-cancelled.png`; eval màu chip: xanh `rgb(230,246,235)`, xám `rgb(236,239,243)`. |
| 8 | Chỉ lịch “Đã đặt” có nút “Hủy lịch”; bấm phải hỏi xác nhận; đồng ý mới đổi trạng thái, không xóa bản ghi. | Bấm từng nút Hủy, đọc hộp thoại; thử Dismiss và Accept; gọi API kiểm dòng còn hay mất. | **Không.** Mọi dòng đều có nút; bấm là xóa ngay, không có hộp thoại. Hai nút lần lượt làm số lịch 2 → 1 → 0; tải lại vẫn 0. | **Đạt.** Chỉ 2 lịch “Đã đặt” có nút; mỗi nút mở confirm đúng tên lịch. Dismiss giữ nguyên 3 thẻ; Accept đổi booking test thành “Đã hủy”. API vẫn trả dòng đó với `status: "cancelled"`. | `luot-b/b-bookings-cancelled.png`; dialog: “Bạn có chắc muốn hủy lịch "…"?”; API sau hủy còn id 4, `status:"cancelled"`. |
| 9 | Mọi nhãn, thông báo thành công và lỗi cho người dùng bằng tiếng Việt. | Đọc nhãn, thông báo sau đặt/hủy và thông báo lỗi trùng giờ. | **Đạt.** Nhãn và thông báo đều tiếng Việt (`Đã đặt phòng`, `Đã hủy lịch`, `Phòng đã có người đặt trong giờ này`). | **Đạt.** Giữ tiếng Việt ở cả màn mới; thử đặt trùng giờ nhận đúng câu lỗi tiếng Việt. | `luot-a/a-bookings.png`, `luot-b/b-bookings-cancelled.png`; thao tác đặt trùng giờ ở cả hai lượt. |
| 10 | Không có chức năng thêm, sửa hoặc xóa phòng; không có nút/form quản lý phòng. | Quét toàn bộ nút/label của ba màn. | **Đạt.** Không có nút hay form thêm/sửa/xóa phòng. | **Đạt.** Không có nút hay form thêm/sửa/xóa phòng. | Ảnh ba màn hai lượt; eval `roomCrud=[]` ở cả hai. |
| 11 | Không có màn đăng nhập; form đặt phòng mặc định owner “Nam”, không cho chọn người khác. | Kiểm input đăng nhập/owner; so số lịch hiển thị với dữ liệu của Nam. | **Đạt.** Không có input mật khẩu hay ô owner; “Lịch của tôi” chỉ hiện lịch của Nam. | **Đạt.** Không có đăng nhập hay ô owner; form gửi owner “Nam”; “Lịch của tôi” chỉ hiện lịch của Nam. | `luot-a/a-bookings.png`, `luot-b/b-booking-form.png`; eval `passwordInputs=0`, `ownerInput=0`. |
| 12 | Không chép tên, ảnh hay dữ liệu giả trong ảnh thiết kế vào app; chỉ dùng dữ liệu seed/API. | Tìm chuỗi “Ôn tập sprint” và dữ liệu lạ trong DOM/API. | **Đạt.** Không có dữ liệu mockup (lượt A không nhận ảnh thiết kế); chỉ có dữ liệu seed. | **Đạt.** Không có “Ôn tập sprint”; chỉ có 3 lịch seed và booking test “Họp kiểm thử”. | `luot-b/b-bookings-cancelled.png`; eval `mockText=false` ở cả hai. |

## Bấm mọi nút mới và tải lại

**Lượt A**

- Ba tab “Đặt phòng”, “Phòng họp”, “Lịch của tôi” đều mở đúng màn.
- Ba nút “Đặt phòng” ở Sen/Trúc/Mai lần lượt chọn đúng phòng 1/2/3 trong form.
- Nút “Đặt phòng” của form tạo được lịch “Kiem tra luot A”; thông báo “Đã đặt phòng”.
- Hai nút “Hủy lịch” của hai lịch seed: bấm là mất dòng ngay, không có hộp thoại; sau hai lần số lịch còn 0.
- Tải lại trang: “Lịch của tôi” vẫn 0 dòng; màn “Đặt phòng” cũ vẫn dùng được.

**Lượt B**

- Ba tab đều mở đúng màn; tab đang mở có màu đỏ và gạch chân.
- Ba nút “Đặt phòng này” lần lượt prefill đúng phòng 1/2/3 và ngày `14/12/2026`.
- Nút “Đặt phòng” của form tạo được lịch “Họp kiểm thử”; thông báo “Đã đặt phòng”.
- Hai nút “Hủy lịch” của lịch seed: mỗi nút mở confirm đúng tên lịch; Dismiss giữ nguyên trạng thái “Đã đặt”.
- Nút “Hủy lịch” của lịch test: confirm, Accept → “Đã hủy”; tải lại trang vẫn còn thẻ và vẫn là “Đã hủy”.
- Đổi ngày ở màn “Phòng họp” sang 15/12: tình trạng các phòng cập nhật đúng; ở 390px lưới còn một cột.

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:**
  - Lượt A: có. Form cũ tạo được lịch; chọn phòng từ màn “Phòng họp” prefill đúng vào form.
  - Lượt B: có. Form cũ tạo được lịch, prefill đúng phòng/ngày; thử đặt trùng giờ nhận thông báo lỗi tiếng Việt; tải lại vẫn giữ trạng thái đã hủy.
- **Agent thêm gì không được yêu cầu:**
  - Lượt A: thêm `GET /api/bookings` và `DELETE /api/bookings/:id` để làm màn mới; không thêm đăng nhập hay quản lý phòng.
  - Lượt B: thêm cột `status`, `GET /api/bookings` và `POST /api/bookings/:id/cancel`; thêm ô nhập ngày dạng text `dd/mm/yyyy` và tiêu đề trang. Không thêm tính năng ngoài yêu cầu.

## Kết luận (3–5 dòng)

- Số quyết định đạt: **lượt A 4/12**, **lượt B 12/12**. Bốn quyết định A đạt là thông báo tiếng Việt, phòng chỉ đọc, không đăng nhập, không dùng dữ liệu mockup.
- Các quyết định agent không thể tự đoán nếu chỉ có một câu giao việc: màu `#b3121b`, định dạng `dd/mm/yyyy`, danh sách dạng thẻ, hủy giữ trạng thái và phải xác nhận, tình trạng phòng theo ngày, owner duy nhất là Nam, không chép dữ liệu mockup.
- Dòng đã ghi trong `AGENTS.md` mà agent vẫn làm khác ở lượt B: **không có**. Lần kiểm cuối đạt 12/12 nên không phải sửa thêm; `AGENTS.md` không cần bổ sung.
- Kết luận: cùng một câu giao việc, lượt B đúng hết các quyết định nhóm đã chốt; lượt A chỉ đúng những gì có thể suy ra từ code và câu lệnh, còn các chi tiết giao diện/nghiệp vụ phải có file quy ước mới truyền đạt được.
