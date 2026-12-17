# darknews

Trình đọc tin tức RSS gọn nhẹ, giao diện tối, tiếng Việt. Darknews gom tin từ báo Việt Nam và các nguồn quốc tế (EN, UK, RU, ZH), tự phân loại theo chủ đề và hiển thị theo giờ Việt Nam.

![Darknews trên desktop](brief-1440.png)

## Tính năng

- **Gom tin RSS** từ VnExpress, Tuổi Trẻ, Thanh Niên, Dân trí, VietnamNet, VOV, BBC Tiếng Việt và các nguồn quốc tế: BBC, The Guardian, The Hacker News, Укрінформ, Українська правда, ТАСС, BBC Русская служба, UN News 中文, DW 中文, BBC 中文.
- **Chủ đề**: Tổng quan · Thế giới · Công nghệ · Bảo mật · AI · Nga – Ukraine · Đã lưu. Bảo mật, AI và chiến sự Ukraine được nhận diện tự động bằng từ khóa đa ngôn ngữ (`classify` trong `news.mjs`).
- **Lọc ngôn ngữ**: Tất cả / Tiếng Việt / Quốc tế, mỗi bài có nhãn ngôn ngữ.
- **Nga – Ukraine**: lọc theo bên liên quan (Ukraine, Nga, Mỹ, Châu Âu, NATO, Trung Quốc).
- **Tìm kiếm** không phân biệt dấu (phím tắt `/`), **lưu bài** vào `localStorage`, khung đọc nhanh.
- **Ảnh minh họa** lấy từ `media:*`, `enclosure` hoặc thẻ `<img>` trong mô tả, chỉ nhận URL `https`.
- **Tình trạng nguồn**: theo dõi lần kiểm tra và lần lấy tin thành công gần nhất của từng feed.
- Chỉ giữ tin trong **14 ngày** gần nhất.

## Yêu cầu

- Node.js **22.5+** (dùng `node:sqlite` có sẵn; đã chạy trên Node 24).

## Chạy trên máy

```bash
npm install
npm start              # http://127.0.0.1:4173, làm mới tin mỗi 5 phút
```

Các tùy chọn khác:

```bash
node server.mjs --offline   # phục vụ dữ liệu đã có trong news.sqlite, không tải RSS
node server.mjs --sync      # tải toàn bộ feed một lần rồi thoát
npm test                    # chạy test bằng node --test
```

Dữ liệu local nằm trong `news.sqlite` (đã được bỏ qua trong git).

## Triển khai lên Netlify

`netlify.toml` đã cấu hình sẵn:

- `npm run build` chép `app.html`, `app.js`, `style.css` vào `dist/`.
- Function `refresh` chạy theo lịch **mỗi 5 phút**, tải feed và lưu ảnh chụp tin vào Netlify Blobs (store `darknews-rss`, tối đa 3.500 bài).
- `/api/news` được chuyển tới function `news`, trả JSON có cache CDN 60 giây.

```bash
npx netlify deploy --prod
```

## Cấu trúc

| Tệp | Vai trò |
| --- | --- |
| `app.html`, `app.js`, `style.css` | Giao diện web (vanilla JS, không framework) |
| `server.mjs` | Server local: lưu SQLite, API `/api/news`, phục vụ tệp tĩnh |
| `news.mjs` | Parse RSS, làm sạch HTML, lấy ảnh, phân loại chủ đề |
| `feeds.mjs`, `international.mjs` | Danh sách nguồn: `[tên, url, chủ đề, ngôn ngữ]` |
| `cloud.mjs`, `netlify/functions/` | Đồng bộ tin trên Netlify (Blobs + scheduled function) |
| `build.mjs`, `netlify.toml` | Build và cấu hình triển khai |
| `news.test.mjs` | Test cho parser và bộ phân loại |
| `probe.mjs` | Kiểm tra nhanh các feed quốc tế |

### Thêm nguồn tin

Thêm một dòng vào `feeds.mjs` (tiếng Việt) hoặc `international.mjs`:

```js
['Tên nguồn', 'https://example.com/rss.xml', 1, 'EN']
// chủ đề: 1 Thế giới · 2 Công nghệ · 3 Bảo mật · 4 AI
```

## Bản thử nghiệm giao diện

Các tệp `prototype-*.html`, `diemtin-hud.html`, `diemtin-terminal.html` là bản mẫu giao diện chạy ngoại tuyến (dữ liệu giả lập), kèm ảnh chụp `*-1440.png` / `*-390.png` cho desktop và di động. `hud-build.mjs` và `terminal-build.mjs` tạo ra hai bản "Điểm Tin" từ mã giao diện chính.

## Ghi chú

Nội dung tin thuộc về các tòa soạn gốc; darknews chỉ hiển thị tiêu đề, đoạn tóm tắt và liên kết về bài gốc.
