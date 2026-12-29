# Nghiên cứu & Tuyên ngôn Thiết kế `gov-ui` (Research & Design Manifesto)

> **Chuẩn mực — Dễ đọc — Tiếp cận Tối đa — Tôn trọng Thể thức Công lập Việt Nam**
> Tài liệu nghiên cứu gốc và tuyên ngôn kiến trúc của **`gov-ui`** — thư viện giao diện mã nguồn mở cho **Trường Đại học, Viện Nghiên cứu, Cổng Dịch vụ công và Cơ quan Nhà nước Việt Nam**.

---

## 1. Tổng hợp Nghiên cứu Chuẩn Thiết kế Công lập Quốc tế & Việt Nam

Trước khi viết dòng mã đầu tiên, `gov-ui` tổng hợp và chuẩn hóa các quy chuẩn đã được kiểm chứng trên hàng chục triệu người dân và sinh viên từ 6 hệ thống hàng đầu:

### 1.1. GOV.UK Design System (Vương quốc Anh — WCAG 2.2 AA/AAA)
- **Vòng focus vàng–đen chuẩn mực (`#FFDD00` + gạch chân `3px solid #0B0C0C`):** Đáp ứng tuyệt đối WCAG 2.2 Focus Appearance & Non-Text Contrast (1.4.11). Khi công dân di chuyển bằng bàn phím (`Tab`), mọi liên kết, nút và ô nhập liệu đều có nền vàng sáng `#FFDD00`, chữ đen `#0B0C0C` và viền đáy đen đậm `3px` không thể nhầm lẫn trên mọi nền sáng/tối.
- **Error Summary Box (`ErrorSummary`):** Đặt ngay đầu trang/form, tự động nhận `focus()` bằng JavaScript (`tabIndex={-1}`, `role="alert"`) khi có lỗi hợp lệ hóa; mỗi dòng lỗi là một liên kết nhảy thẳng tới đúng trường nhập liệu bị lỗi (`aria-describedby`), đạt chuẩn WCAG 3.3.1 & 3.3.3.
- **Nút hành động chính xanh lá (`#00703C`) kèm cạnh đáy 3D (`0 2px 0 #002d18`):** Tạo phân cấp hành động rõ ràng, độ tương phản cao, loại bỏ nhầm lẫn giữa nút gửi hồ sơ chính và nút phụ.
- **Mẫu Task List & Check Answers (`CheckAnswers`):** Cho phép công dân kiểm tra lại toàn bộ dữ liệu kê khai kèm nút *"Thay đổi / Change"* trên từng dòng trước khi ký/nộp hồ sơ chính thức.

### 1.2. USWDS (U.S. Web Design System — GSA Hoa Kỳ)
- **Official Government Banner (`OfficialBanner`):** Thanh xác nhận đầu trang (trong bản demo sử dụng tên miền mẫu `*.example.vn`; khi triển khai thực tế, cơ quan thay bằng tên miền chính thức của đơn vị và xác nhận kết nối bảo mật HTTPS).
- **Identifier (`GovIdentifier`):** Chân trang định danh cơ quan chủ quản bắt buộc (cơ quan cấp trên, liên kết pháp lý, chính sách bảo mật, công khai thông tin, đường dây nóng tiếp nhận phản ánh).
- **Process List & Step Indicator (`PublicServiceWizard`):** Hiển thị rõ vị trí hiện tại trong quy trình nhiều bước (*Bước 2/4: Kê khai thông tin*), giảm tỷ lệ bỏ dở khi nộp hồ sơ trực tuyến.
- **Summary Box:** Hộp tóm tắt điều kiện, thành phần hồ sơ bắt buộc trước khi thực hiện thủ tục.

### 1.3. SGDS (Singapore Government Design System — GovTech) & French DSFR (Système de Design de l'État)
- **Institutional Masthead & Brand Block:** Bố cục đầu trang trang nghiêm, cân đối logo cơ quan, thanh tìm kiếm thủ tục, chuyển đổi ngôn ngữ VI/EN và chế độ Sáng/Tối.
- **Typography dễ đọc:** SGDS ưu tiên **Inter** (x-height cao, chữ số `tabular-nums` rõ nét); DSFR tách bạch **sans-serif** cho giao diện điều hướng và **serif** cho văn bản chính sách/pháp quy.
- **Thẻ thông tin rõ nét (High-clarity cards) & Xác thực công dân (FranceConnect → Định danh điện tử SSO Mẫu):** Tách rõ tầng thông tin, không lạm dụng đổ bóng hay hiệu ứng giải trí.

### 1.4. Mô hình Cổng Dịch vụ công Minh họa & Thể thức Nghị định 30/2020/NĐ-CP
- **Thể thức văn bản hành chính theo Phụ lục I — Nghị định 30/2020/NĐ-CP (05/03/2020):**
  1. **Quốc hiệu & Tiêu ngữ (góc trên bên phải):** `CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM` (in hoa, đậm, 12–13pt) và `Độc lập - Tự do - Hạnh phúc` (in thường, đậm, 13–14pt, canh giữa, có đường kẻ ngang liền bên dưới bằng độ dài dòng chữ).
  2. **Tên cơ quan chủ quản & cơ quan ban hành (góc trên bên trái):** Cơ quan cấp trên in hoa thường, cơ quan ban hành in hoa đậm, có đường kẻ ngang dài 1/3–1/2 phía dưới.
  3. **Số và ký hiệu văn bản (ví dụ minh họa):** Định dạng chuẩn `Số: 428/QĐ-MHU`, `Số: 452/CV-SHCM`, `Số: 1024/CV-VP`.
  4. **Địa danh & ngày, tháng, năm ban hành:** Chữ nghiêng, đặt dưới Tiêu ngữ (ví dụ: *Địa danh mẫu, ngày 29 tháng 12 năm 2026*).
  5. **Tên loại văn bản & Trích yếu nội dung:** Canh giữa, chữ đậm, có đường kẻ ngắn cân đối bên dưới.
  6. **Nơi nhận & Chữ ký số CA (Demo-CA):** Cột trái ghi `Nơi nhận:` (nghiêng đậm 12pt) + danh sách nhận/Lưu VT (11pt); cột phải là khối thẩm quyền ký, họ tên và **Khung Chữ ký số CA** (Tổ chức Chứng thực Số Mẫu Demo-CA — hiển thị rõ đơn vị ký, thời gian ký và trạng thái hợp lệ).
- **Quy trình Một cửa điện tử & Mã hồ sơ chuẩn:** Định dạng mã hồ sơ hành chính công mẫu (ví dụ `H29.26-004821`), luồng trạng thái chuẩn: *Tiếp nhận → Phân công thụ lý → Thẩm định/Trình ký → Ban hành & Trả kết quả*, tích hợp xác thực **Định danh điện tử (SSO Mẫu)**.

### 1.5. Hệ thống Phần mềm Đại học Công lập Việt Nam
- **Cổng thông tin Sinh viên & Đào tạo Tín chỉ:** Thời khóa biểu tuần theo tiết (Tiết 1–12), phòng học, giảng viên; bảng điểm học phần với quy đổi thang điểm 10 → điểm chữ `A+, A, B+, B, C+, C, D+, D, F` → thang hệ 4.0, tự tính GPA tích lũy và xếp loại Xuất sắc/Giỏi/Khá/Trung bình; biểu học phí tín chỉ minh bạch; danh bạ Khoa/Viện/Phòng ban mẫu; cố vấn học tập AI.
- **Quản lý Văn bản & Điều hành nội bộ (QLVB):** Xử lý mật độ dữ liệu cao suốt 8 tiếng/ngày cho văn thư và chuyên viên: lọc nhanh công văn Hỏa tốc/Khẩn, xem bản NĐ30 song song luồng trình ký và xác thực chữ ký số.

### 1.6. Tham chiếu Đối thủ & Bài học Quốc tế (Khảo sát 2026-12-29)
- **GOV.UK & USWDS:** Chuẩn mực vàng về quy trình form rõ ràng, `ErrorSummary` đầu trang, `CheckAnswers` trước khi nộp, vòng focus `#FFDD00` và độ tương phản AAA (`civic-aaa`).
- **Nigeria Design System (`design.gov.ng`) & AI Skills:** Khẳng định xu hướng cung cấp bộ AI Skills cho lập trình viên và tác nhân AI — `gov-ui` đẩy mạnh hơn nữa với 8 Skills chạy được kèm script kiểm toán + stdio MCP Server tích hợp sẵn.
- **Bài học từ các phản biện về Ghana Design System & GGDS:** Tránh triệt để các lỗi hay bị cộng đồng chỉ trích ở các hệ thống thiết kế công lập thiếu hoàn thiện: độ tương phản thấp, khoảng cách/bo góc thiếu nhất quán, thiếu tài liệu tương tác thực tế cho từng thành phần (`/docs/:slug`) và thiếu kiểm định truy cập tự động.
- **Nguyên tắc Dữ liệu Ví dụ Thuần túy (v2.1):** Mọi bản minh họa công khai của `gov-ui` tuyệt đối chỉ dùng tên miền RFC 2606 (`*.example.vn`), cơ quan/trường học hư cấu rõ ràng (`Trường Đại học Minh họa (MHU)`, `Sở Hành chính Mẫu`), chứng thực số mẫu (`Demo-CA`) và tổng đài mẫu (`1800 0000`), kèm ghi chú miễn trừ minh bạch — tuyệt đối không mạo danh tên miền hay cơ quan thật.

---

## 2. Tuyên ngôn Kiến trúc `gov-ui`

1. **Tuyệt đối không dùng font kỳ dị hay phong cách pixel/trò chơi:** Mọi pixel của `gov-ui` phục vụ tính dễ đọc, trang nghiêm và tin cậy.
   - **UI Sans:** `Be Vietnam Pro`, `Inter`, `system-ui` — tối ưu dấu xếp tầng tiếng Việt (`ắ, ặ, ệ, ộ, ứ, ự`).
   - **Văn bản pháp quy & Học thuật:** `Source Serif 4`, `Times New Roman`, `Georgia`.
   - **Mã hồ sơ / Số văn bản / Mã SV (`tabular-nums`):** `IBM Plex Mono`, `ui-monospace`.
2. **Trợ năng chủ động cho mọi công dân:** `<GovProvider>` tích hợp sẵn điều chỉnh cỡ chữ tức thì `scale: "sm" | "md" | "lg"` (`A- / A / A+`), `highContrast`, `reducedMotion`, và bộ quy tắc `@media print` để in thẳng văn bản hành chính khổ A4 sạch đẹp (ẩn thanh điều hướng, giữ nguyên thể thức NĐ30).
3. **5 Biến thể Thể chế KHÁC BIỆT CẤU TRÚC & BỀ MẶT (1 API duy nhất):**

| Biến thể (`data-gov-theme`) | Ngữ cảnh triển khai | Kiến trúc bề mặt & Hình học đặc trưng |
|---|---|---|
| `gov-portal` | Cổng Dịch vụ công, Bộ ngành, UBND | Nền trắng ngà `#F8F9FA`, thẻ trắng `#FFFFFF`, **dải tiêu đề đỏ thẫm quốc gia `#B91C1C` + chỉ vàng đồng `#CA8A04`**, bo `6px`, đổ bóng trang trọng nhẹ. |
| `university` | Cổng Đại học, Viện nghiên cứu, Đào tạo | Nền xanh lam siêu nhạt `#F4F7FC`, **xanh navy học thuật `#0F3D7A` + lam tri thức `#2563EB` + chỉ vàng `#D97706`**, thẻ có **dải nhấn dọc cạnh trái (`border-l-4`)**, bo `8px`. |
| `admin-ops` | Văn thư, QLVB, Chuyên viên nội bộ | Mật độ cao (`compact`), nền xám lạnh `#F1F5F9` / `#0F172A`, **viền `1px` sắc nét, bo vuông gọn `4px`, 0 bóng thừa**, thanh tiêu đề bảng xám header rõ rệt. |
| `civic-aaa` | Tiếp cận Tối đa (chuẩn GOV.UK AAA) | Tương phản cực đại **`#0B0C0C` trên `#FFFFFF`**, **bo `0px`, viền đen `2px solid`**, **focus vàng `#FFDD00` + gạch chân đen `3px`**, nút chính xanh lá `#00703C` cạnh đáy 3D `0 2px 0 #002d18`, cỡ chữ nền lớn `18px`. |
| `decree-doc` | Văn bản Pháp quy & Biểu mẫu A4 (NĐ30) | Nền bàn giấy `#ECEAE4` nâng **tờ giấy A4 `#FFFFFF`**, **font Serif `Source Serif 4`**, **đường kẻ đôi hành chính (`3px double`)**, mực xanh than `#1E293B` + dấu đỏ cơ quan `#B91C1C`, chuẩn in A4. |

4. **Song song hai kênh phân phối & AI-Native:**
   - Registry JSON tương thích shadcn (`/r/*.json`, `/r/registry.json`) cài trực tiếp bằng `npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/<slug>.json` + `llms.txt` + gói workspace `@trungtien-org/gov-ui` & `@trungtien-org/gov-ui-cli` + stdio MCP Server (8 tools) + 8 kỹ năng AI (`gov-*`).
   - **100% Live Interactive Showcase** kiểm chứng tự động bằng `scripts/verify-showcase-coverage.mjs`.


---

## 3. Wave 2 (v2.0): Tái thiết kế Toàn diện bằng Knowns UI Craft Skills (`knu-*`)

Sau phản hồi trực tiếp của người dùng đối với bản v1.0, toàn bộ hệ thống `gov-ui` v2.0 đã được đại tu theo bộ kỹ năng mỹ thuật & kỹ nghệ chuẩn **Knowns UI** (`https://knowns-ui.com/skills`) nhằm xóa sạch mọi cảm giác "AI-generated" và đưa sản phẩm lên đẳng cấp thiết kế của đội ngũ product designer cấp cao:

### 3.1. Các nguyên tắc mỹ thuật chống "AI Slop" đã áp dụng triệt để
1. **Bề mặt tĩnh lặng 4 tầng OKLCH (`knu-surface-theming`):** Toàn bộ 5 biến thể sử dụng 4 tầng bề mặt chuẩn (`--gov-bg`, `--gov-surface`, `--gov-surface-alt`, `--gov-border`) kèm `color-scheme: light/dark`, script khởi động zero-FOUC trong `<head>` và cờ `data-theme-switching` chặn transition storm khi đổi theme. **Loại bỏ hoàn toàn** các viền đỏ/xanh dày bọc quanh Hero và Card.
2. **Thang Typography sản phẩm sắc sảo (`visual.md`):** Chuẩn hóa cỡ chữ `11–16px` trong sản phẩm, Hero `28–34px tracking-tight leading-[1.16]`, chỉ sử dụng **2 độ đậm `font-medium` (500) và `font-semibold` (600)** — xóa sạch `font-bold` / `font-extrabold` gắt gỏng trên UI sản phẩm.
3. **Thang kích thước & Căn lề đo đạc (`knu-alignment`):** Chiều cao control chuẩn `28px (sm) / 32px (md) / 36px (lg)` (`Input`, `Select`, `Combobox`, `DatePicker` và `Button` khớp chính xác từng pixel), bo góc đồng tâm `--gov-radius` / `--gov-radius-control` / `--gov-radius-sm`, căn giữa modal bằng flex (không dùng `translate(-50%, -50%)` gây mờ nửa pixel), lưới 4px nghiêm ngặt.
4. **Một màu nhấn duy nhất & Trạng thái tint 10–12% (`knu-data-presentation` & `knu-style-language`):** Màu trạng thái dùng `color-mix(in oklch, ... 11%, transparent)` dịu mắt ở cả Sáng/Tối. 5 biến thể thể chế phân biệt rõ ràng bằng nhiệt độ bề mặt OKLCH, độ sắc viền, bo góc, mật độ hiển thị (`32px` row / `28px` control ở `admin-ops`) và 1 accent tinh chế.
5. **Chuyển động có kỷ luật (`knu-motion-choreography`, `knu-motion-tokens`, `knu-tactile-controls`):** Tốc độ chuẩn `120 / 180 / 280 / 410ms` với `--gov-ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`) và `--gov-ease-glide`, phản hồi xúc giác `active:scale-[0.97]` trên nút, gating `@media (hover: hover) and (pointer: fine)` và `@media (prefers-reduced-motion: reduce)`.
6. **Vỏ ứng dụng `apps/web` kiểu sản phẩm thật:** Header 1 tầng duy nhất `52px` + thanh nhận diện cơ quan `28px`, Hero mở với bản xem trước ứng dụng tương tác thật 3 tab (Dịch vụ công / Đào tạo ĐH / Văn bản NĐ30), hàng 5 thẻ biến thể tĩnh lặng đồng đều và trang tài liệu chuẩn Linear / Knowns UI.

### 3.2. Kết quả kiểm định tự động bằng bộ Static Checkers của Knowns UI (`--strict`)
- `check-surface-theming.mjs packages/ui/src apps/web/src --strict`: **0 issues** (113 files)
- `check-alignment.mjs packages/ui/src apps/web/src --strict`: **0 issues** (113 files)
- `check-accessibility.mjs packages/ui/src apps/web/src --strict`: **0 issues** (113 files)
- `check-data-presentation.mjs packages/ui/src apps/web/src --strict`: **0 issues**
- `check-responsive.mjs packages/ui/src apps/web/src --strict`: **0 issues** (113 files)
- `check-loading-states.mjs packages/ui/src apps/web/src --strict`: **0 issues**
- `check-motion-choreography.mjs packages/ui/src apps/web/src --strict`: **0 issues** (113 files)
