# Tiến độ làm bài: Todo App (ReactJS)

> **Lưu ý:** File này dùng để theo dõi tiến độ từng bước theo đúng barem điểm của đề bài. Đánh dấu `[x]` khi bạn đã tự hoàn thành và kiểm tra xong phần đó.

---

## Tổng quan cấu trúc dự án hiện tại
- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4 (`src/App.css`, `src/App.jsx`)
- **Điểm cần đạt:** 10/10đ (Chú ý các điều kiện liệt: giao diện đạt > 90% và chuyển tab phải hiển thị bằng dữ liệu).

---

## Giai đoạn 1: Thiết kế Data & State (Nền tảng)
- [x] **1.1. Xác định cấu trúc một Task** (`src/constant/template.js`)
  - Mỗi task cần tối thiểu: `id` (duy nhất), `text` (hoặc `title` - nội dung công việc), `active` (boolean: `true` là đang làm, `false` là đã xong).
- [x] **1.2. Khai báo State chính trong `App.jsx` (hoặc component cha)**
  - State lưu danh sách tasks (`taskobj`, mảng các object, đồng bộ với `localStorage`).
  - State lưu tab đang chọn (`currentTab`: `'all'` | `'active'` | `'completed'`).
  - State lưu giá trị ô input thêm task (`inputvalue`, chuỗi).

---

## Giai đoạn 2: Thiết kế Giao diện - 3.0đ *(Bắt buộc > 90% mẫu)*
- [x] **2.1. Tiêu đề ứng dụng (`#todo`)**
  - Căn giữa, chữ đậm, kích thước lớn.
- [x] **2.2. Thanh 3 Tab (`All`, `Active`, `Completed`)**
  - Xếp ngang, chia đều hoặc căn giữa hợp lý, có đường gạch chân mờ phía dưới toàn thanh tab.
  - Tab đang được chọn có thanh highlight (gạch chân đậm/màu xanh dương) bên dưới để phân biệt rõ ràng.
- [x] **2.3. Form thêm Task (Input + Nút Add)**
  - Ô input bo góc, có placeholder (ví dụ: `add details`).
  - Nút `Add` màu nổi bật (xanh dương), bo góc, nằm ngang hàng với ô input.
- [x] **2.4. Danh sách Task**
  - Mỗi dòng gồm: Checkbox bên trái + Nội dung task.
  - Task có `active === false` (đã hoàn thành): chữ bị gạch ngang (`line-through`) và màu nhạt hơn.
  - Riêng ở Tab `Completed`: mỗi dòng có thêm icon/nút xóa (thùng rác) ở bên phải.
- [x] **2.5. Nút xóa tất cả (`delete all`)**
  - Chỉ hiển thị ở Tab `Completed` (nút màu đỏ, căn phải phía dưới danh sách).

---

## Giai đoạn 3: Chức năng chuyển Tab & Hiển thị dữ liệu - 1.5đ *(Bắt buộc dùng dữ liệu)*
- [x] **3.1. Xử lý sự kiện click chuyển Tab**
  - Khi bấm vào tab nào thì cập nhật state `currentTab` tương ứng.
- [x] **3.2. Lọc danh sách hiển thị theo Tab (Derived State)**
  - **All (0.5đ):** Hiển thị toàn bộ mảng `tasks`.
  - **Active (0.5đ):** Chỉ lọc các task có `active === true`.
  - **Completed (0.5đ):** Chỉ lọc các task có `active === false`.

---

## Giai đoạn 4: Chức năng thêm Task - 1.5đ
- [x] **4.1. Ẩn/Hiện form Add theo Tab (0.5đ)**
  - Form Add **chỉ hiển thị và dùng được** ở Tab `All` và Tab `Active`.
  - Khi chuyển sang Tab `Completed`, ẩn form Add đi.
- [x] **4.2. Xử lý Submit Form Add (1.0đ)**
  - Ngăn reload trang mặc định của form (`e.preventDefault()`).
  - Kiểm tra không cho thêm nếu input rỗng (dùng `.trim()`).
  - Tạo task mới với `active: true`, thêm vào mảng `tasks` (không mutate mảng cũ), sau đó xóa trắng ô input.

---

## Giai đoạn 5: Chức năng Tick Done / Undo Task - 3.0đ
- [x] **5.1. Đồng bộ trạng thái Checkbox**
  - Thuộc tính `checked` của checkbox phải phản ánh đúng `!task.active` (vì `active: true` nghĩa là chưa xong, `active: false` nghĩa là đã xong).
- [x] **5.2. Xử lý khi bấm vào Checkbox**
  - Dựa vào `id` của task được bấm, dùng `.map()` để đảo ngược giá trị `active` (`!task.active`) của đúng task đó.
  - Kiểm tra lại: khi `active` thành `false`, chữ tự động gạch ngang; khi bấm lại để `active` thành `true`, chữ bỏ gạch ngang.

---

## Giai đoạn 6: Chức năng Xóa Task (Chỉ ở Tab Completed) - 1.0đ
- [x] **6.1. Xóa từng Task đã completed (0.5đ)**
  - Nút/icon xóa từng dòng chỉ hiện khi đang ở Tab `Completed`.
  - Khi bấm, dùng `.filter()` để loại bỏ task có `id` tương ứng khỏi mảng `tasks`.
- [x] **6.2. Xóa tất cả Task đã completed (0.5đ)**
  - Nút `delete all` chỉ hiện ở Tab `Completed` (nên chỉ hiện khi có ít nhất 1 task đã completed hoặc luôn hiện ở tab này tùy mẫu).
  - Khi bấm, dùng `.filter()` để chỉ giữ lại các task có `active === true` (tức là xóa hết các task `active === false`, **không** xóa nhầm các task đang `active`).

---

## Giai đoạn 7: Kiểm tra chéo lần cuối (Self-Review)
- [ ] Chạy `pnpm dev` và test trực tiếp trên trình duyệt mọi trường hợp biên (thêm chuỗi rỗng, chuyển tab qua lại xem dữ liệu có khớp không, tick done ở tab Active xem có biến mất khỏi Active và sang Completed không, bấm delete all ở Completed xem tab Active có còn nguyên không).
- [ ] Kiểm tra lại giao diện so với đề mẫu (> 90%).
- [ ] Kiểm tra console trình duyệt không có lỗi đỏ (ví dụ thiếu `key` prop khi render `.map()`).
