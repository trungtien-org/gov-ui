# Gov UI — Nghiên cứu Đối chiếu Trực tiếp các Hệ thống Thiết kế Chính phủ (Wave 5 · v2.2.0)

> **Phương pháp khảo sát:** Ngày `2026-12-29`, đội ngũ phát triển `gov-ui` đã mở trực tiếp và chụp ảnh kiểm định bằng trình duyệt headless Playwright (`1440×900`) các trang tài liệu, thành phần và kho mã nguồn của 4 hệ thống thiết kế khu vực công tiêu biểu (`GOV.UK Design System`, `U.S. Web Design System — USWDS`, `Nigerian Design System — NDS`, và `Ghana Government Design System — GGDS`), kết hợp rà soát cấu trúc gói và phản hồi cộng đồng.
>
> **Cam kết bản quyền & dữ liệu:** Toàn bộ thành phần trong `gov-ui` được thiết kế và cài đặt mới hoàn toàn trên React 19 + Tailwind CSS v4 + `@base-ui/react`; **không sao chép mã nguồn, hình ảnh hay tài sản độc quyền** từ bất kỳ hệ thống nào. Mọi dữ liệu minh họa trong `gov-ui` tuân thủ chuẩn RFC 2606 (`*.example.vn`, `MHU`, `Demo-CA`, `1800 0000`) và được kiểm tra tự động bởi `scripts/check-no-real-entities.mjs`.

---

## 1. Bảng Đối chiếu Trực tiếp 4 Hệ thống Thiết kế Khu vực Công

| Hệ thống | Nguồn kiểm định trực tiếp | Điểm mạnh nổi bật quan sát được | Hạn chế / Lưu ý áp dụng cho bối cảnh Việt Nam & Đại học |
|---|---|---|---|
| **GOV.UK Design System** | `design-system.service.gov.uk` (Trang chủ, `Summary list`, `Phase banner`, `Error summary`, `Step by step navigation`) | • **Tiêu chuẩn vàng WCAG AAA:** Tương phản đơn sắc `#0B0C0C` / `#FFFFFF` (19.6:1), nút chính xanh `#00703C` có gờ đáy, focus vàng `#FFDD00` + gạch chân đen `3px`.<br>• **`Error summary` kỷ luật cao:** Khung viền đỏ đậm ở đầu form, tự động chuyển tiêu điểm (`tabIndex=-1`, `role="alert"`), mỗi dòng lỗi là liên kết nhảy thẳng tới ô nhập.<br>• **`Summary list` (`Check answers`):** Các dòng đối soát rõ ràng có nút `Change` kèm ngữ cảnh ẩn cho trình đọc màn hình (`visually-hidden`).<br>• **`Phase banner` & `Step by step`:** Nhãn `Alpha/Beta` mảnh ngay dưới header giúp công dân biết dịch vụ đang thí điểm; quy trình đánh số dọc giúp hiểu rõ các bước thủ tục. | • Một phong cách đơn sắc duy nhất — chưa có chế độ chuyển nhanh giữa cổng dịch vụ công, cổng đại học, bàn làm việc văn thư mật độ cao và văn bản in A4 Nghị định 30.<br>• Nền tảng Nunjucks/HTML thuần, cần kiến trúc React 19 + Tailwind v4 + Registry JSON cho hệ sinh thái ứng dụng hiện đại. |
| **U.S. Web Design System (USWDS)** | `designsystem.digital.gov` (Trang chủ, `Site alert`, `Step indicator` v3.14.0) | • **`Official Banner` & `Identifier`:** Thanh định danh đầu trang có nút mở giải thích cách nhận biết cổng chính thức + HTTPS; chân trang chuẩn hóa cơ quan chủ quản và liên kết bắt buộc.<br>• **Minh bạch kiểm định ngay trên trang component:** Mỗi trang tài liệu gắn nhãn trạng thái kiểm thử truy cập (ví dụ `Passed WCAG 2.1 AA`) cùng mục lục bên phải ("When to use", "Accessibility guidance").<br>• **`Step indicator`:** Hỗ trợ đánh số bước, đếm tiến độ (`Step X of Y`) và đánh dấu `aria-current="step"`. | • Hệ thống CSS/Sass truyền thống dung lượng lớn khi nhúng đầy đủ; thiếu định dạng văn bản hành chính Việt Nam (Nghị định 30/2020/NĐ-CP) và tối ưu dấu xếp tầng tiếng Việt. |
| **Nigerian Design System (NDS)** | `www.design.gov.ng` (Trang chủ, `For developers`, `Components`) & cộng đồng AI Skills | • **Bề mặt tĩnh lặng, ưu tiên băng thông thấp:** Nền trắng sạch, tương phản rõ, bố cục 3 cột (sidebar danh mục + nội dung + mục lục "On this page") dễ tra cứu.<br>• **Đường dẫn bắt đầu đánh số (`01 / 02 / 03`):** Hướng dẫn `Choose how you build` trực quan cho nhà phát triển chọn nhanh kênh tích hợp.<br>• **Tiên phong truyền thông AI Skills cho chính phủ:** Đặt kỹ năng cho tác nhân AI (AI coding agents) làm điểm nhấn giúp các cơ quan dựng cổng nhanh, đúng quy chuẩn. | • Tập trung vào website thông tin cơ quan; chưa có sẵn bộ studio tương tác (soạn thảo văn bản pháp quy A4, kiểm toán độ tương phản, bàn làm việc quản lý văn bản mật độ cao) hay giao thức stdio MCP Server tích hợp. |
| **Ghana Government Design System (GGDS)** | `github.com/ghana-gds/ggds` & `ghana-gds.github.io/ggds/` (v0.6.2) + bài học từ các phản biện thiết kế công lập | • **Bài học "đừng làm" từ phản biện cộng đồng:** Tránh giao diện rời rạc giữa các bộ ngành, tương phản kém trên màn hình giá rẻ, tài liệu thiếu ví dụ chạy thật, và bỏ quên người dùng bàn phím/di động.<br>• **Giải pháp thực dụng của GGDS v0.6.2:** Hero chia đôi rõ mục tiêu ("Build government websites people can trust" + 4 lối tắt "Start here"), gắn nhãn phiên bản (`Draft 0.6.2`), cung cấp công cụ kiểm tra tự động (`@ggds/check`), bảng ví dụ ứng dụng thực tế và README minh bạch đầy đủ. | • Chủ yếu phát hành HTML/CSS thuần và template tĩnh; thiếu tương tác dạng ứng dụng React 19 hiện đại, thiếu hệ thống bảng điểm đại học, biểu mẫu một cửa kiểm lỗi tức thì và MCP/AI Skills. |

---

## 2. Tiêu chí "Nên làm / Tuyệt đối tránh" rút ra cho `gov-ui`

### Nên làm (Adopted Standards)
1. **Biểu mẫu công vụ không bao giờ đánh đố công dân:** Bắt buộc kết hợp `ErrorSummary` ở đầu form (tự lấy focus bàn phím, mỗi lỗi nhảy đúng trường), `CheckAnswers` (`SummaryList`) trước khi nộp chính thức với nút `Thay đổi` có nhãn `sr-only` rõ ngữ cảnh, và `StepByStep` đánh số minh bạch.
2. **Thông báo trạng thái dịch vụ rõ ràng (`PhaseBanner`):** Dịch vụ đang thí điểm (`Alpha` / `Beta` / `Thí điểm`) phải có thanh trạng thái gọn nhẹ + kênh góp ý ngay trên đầu biểu mẫu hoặc dưới header.
3. **Minh bạch chuẩn truy cập & dữ liệu minh họa:** Mọi trang tài liệu `/docs/:slug` hiển thị trạng thái chuẩn `WCAG 2.2 AA/AAA` + `0 Real Entities`; toàn bộ dữ liệu demo giữ 100% giả định (`*.example.vn`, `MHU`, `Demo-CA`, `1800 0000`).
4. **AI-Native rõ ràng ngay trong tài liệu:** Học cách Nigeria Design System và GGDS trình bày lối vào đánh số `01 / 02 / 03` (`shadcn Registry` → `8 AI Skills` → `stdio MCP Server`) kèm mẫu prompt sao chép 1 chạm.

### Tuyệt đối tránh (Anti-Patterns)
1. **Không trang trí cầu kỳ / không dùng font kỳ dị:** Bề mặt OKLCH tĩnh lặng, hệ font phổ thông sắc nét (`Be Vietnam Pro`, `Inter`, `Source Serif 4`, `IBM Plex Mono`), không viền dày lòe loẹt hay bóng đổ thừa.
2. **Không để lỗi di động hoặc mất ngữ cảnh trình đọc màn hình:** Mọi nút "Thay đổi" trong bảng tóm tắt phải kèm ngữ cảnh hàng (`sr-only`), mọi trang đạt `0px` tràn ngang tại `390px`.
3. **Không đưa lệnh cài giả hoặc thực thể cơ quan thật:** Luôn đặt lệnh chạy thật 100% (`npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/<slug>.json`) lên vị trí đầu tiên và minh bạch trạng thái chưa phát hành npmjs.org.

---

## 3. Các Nâng cấp Chắt lọc Đưa vào `gov-ui v2.2.0`

| # | Nâng cấp | Nguồn cảm hứng đối chiếu | Thay đổi cụ thể trong `gov-ui v2.2.0` |
|---|---|---|---|
| **1** | **Khối mới `PhaseBanner` (`phase-banner`)** | GOV.UK `Phase banner` + GGDS status strip | Thêm khối `PhaseBanner` (4 trạng thái `alpha` / `beta` / `pilot` / `live`), tích hợp tùy chọn vào `PublicServiceWizard`, có trang tài liệu tương tác `/docs/phase-banner` và chuẩn focus `#FFDD00` trong `civic-aaa`. |
| **2** | **Khối mới `StepByStep` (`step-by-step`)** | GOV.UK `Step by step navigation` + USWDS `Step indicator` | Thêm khối `StepByStep` dẫn đường quy trình hành chính đánh số `1..N`, đánh dấu `aria-current="step"`, hỗ trợ mở/đóng chi tiết từng bước & hiển thị thời hạn SLA, trang tài liệu `/docs/step-by-step`. |
| **3** | **Tinh chỉnh `ErrorSummary`, `CheckAnswers` & `PublicServiceWizard`** | GOV.UK `Error summary` + `Summary list` | `ErrorSummary` dùng `React.useId()` tránh trùng ID, tự focus trường con đầu tiên và có viền đỏ sắc nét đúng chuẩn trong `civic-aaa`. `CheckAnswers` bổ sung ngữ cảnh `sr-only` cho từng nút `Thay đổi` và tích hợp trực tiếp vào Bước 4 của `PublicServiceWizard` để quay lại sửa đúng bước 1/2/3. |
| **4** | **Nổi bật AI Skills / Agent Integration & Nhãn Kiểm định WCAG** | Nigeria Design System (NDS) + USWDS + GGDS | Nâng cấp trang `/skills` với lộ trình 3 bước `01 / 02 / 03` + mẫu prompt copy 1 chạm cho AI Agent; bổ sung nhãn `WCAG 2.2 AA/AAA` trên `/docs/:slug` và viết lại toàn diện `README.md` (cùng `packages/*/README.md`) với ảnh chụp thật `v2.2.0` và danh mục đầy đủ 108 mục. |
