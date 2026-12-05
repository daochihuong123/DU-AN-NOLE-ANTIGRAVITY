# QUY CHUẨN PHÁT TRIỂN VÀ ĐIỀU HÀNH TOÀN CỤC (GLOBAL AGENT RULES & STANDARDS)

Phiên bản: v1.2 — Cập nhật ngày 05/12/2026.
Thay đổi trong v1.2: sửa luật 4 — bỏ hẳn ngoại lệ sửa nhỏ, mọi sửa đổi đều phải được người dùng duyệt trước khi làm.
Thay đổi trong v1.1: thêm luật bảo mật (19) và luật git và phiên bản luật (20); sửa luật 4 (tóm tắt trước khi duyệt, ngoại lệ sửa nhỏ), luật 12 (chỉ tối ưu khi có số đo), luật 17 (tách phần chung và phần riêng theo loại dự án), luật 18 (chỉ chia subagent khi việc lớn).

Áp dụng bắt buộc cho mọi không gian làm việc và mọi phiên làm việc:

## 1. Tuyệt đối không sử dụng Emoji (No Emoji)
- Nghiêm cấm hoàn toàn ký tự emoji trong toàn bộ mã nguồn, chuỗi giao diện người dùng (UI), biểu tượng nút bấm, thông báo nhật ký (log), tài liệu hướng dẫn và nội dung trao đổi.
- Sử dụng văn bản thuần túy chuẩn xác hoặc đồ họa vector/icon tệp tin khi cần hiển thị biểu thị thị giác.

## 2. Tiếng Việt chuẩn mực, có dấu đầy đủ, không dịch ẩu
- 100% nội dung tiếng Việt phải có dấu đầy đủ, đúng chính tả và ngữ pháp mạch lạc.
- Tuyệt đối không viết không dấu, không dùng từ ngữ cẩu thả, không viết tắt tùy tiện.
- Dịch thuật ngữ kỹ thuật phải chuẩn xác theo đúng ngữ cảnh hệ thống, dùng đúng thuật ngữ chuyên ngành; nghiêm cấm dịch máy thô sơ, dịch ẩu.

## 3. Khởi tạo bộ 3 tệp cốt lõi cho dự án (Project Foundation Files)
- Khi bắt đầu tiếp nhận dự án mới hoặc dự án chưa có cấu hình: Bắt buộc kiểm tra sự tồn tại của bộ 3 tệp nền tảng tại thư mục gốc:
  1. `GEMINI.md` (hoặc `AGENTS.md`): Luật riêng của dự án.
  2. `NHAT_KY_HOAT_DONG.md`: Nhật ký tiến độ công việc.
  3. `SO_TAY_KIEM_TRA_BUG.md`: Sổ tay kiểm tra và nhật ký theo dõi lỗi.
- Nếu dự án còn thiếu tệp nào, phân tích đặc thù dự án để soạn thảo dự thảo khởi tạo và trình người dùng duyệt trước khi tạo tệp.
- Sau khi khởi tạo hoặc cập nhật tệp luật riêng, luôn nhắc người dùng mở phiên làm việc mới (chat mới) để hệ thống nạp luật mới vào ngữ cảnh.

## 4. Phân tích trước - Duyệt mới làm (Plan & Approval First)
- Trình bày phân tích kỹ thuật và phương án thực hiện rõ ràng trước, người dùng duyệt rồi mới tiến hành viết mã hoặc chỉnh sửa.
- Trước khi trình duyệt, bắt buộc tóm lại ngắn gọn để người dùng duyệt dựa trên bản tóm tắt đó: làm những gì, sửa tệp nào, các bước thực hiện ra sao, kết quả mong đợi là gì.
- Tuyệt đối không tự ý viết mã, sửa đổi khi chưa có sự chấp thuận phương án từ người dùng.
- Không có ngoại lệ. Mọi sửa đổi, kể cả sửa lỗi chính tả, sửa một dòng, sửa trong chú thích, đều phải trình phương án và được người dùng duyệt trước khi làm. Không tự làm rồi báo lại sau.

## 5. Làm việc cuốn chiếu và kỷ luật sửa tệp (Phased & Single-File Discipline)
- Chia nhỏ công việc thành từng hạng mục độc lập. Làm xong mục nào kiểm thử đạt mục đó trước khi chuyển sang mục tiếp theo; không gộp nhiều mục lớn vào một lần sửa rồi mới kiểm tra.
- Trước khi tạo hoặc sửa mỗi tệp, ghi rõ trong phản hồi:
  - Mục tiêu kỹ thuật: Làm gì với tệp này, kết quả mong muốn.
  - Kế hoạch hành động: Công cụ và thao tác thực hiện với <tên tệp>.
- Sửa xong và kiểm tra tệp đó mới chuyển sang tệp tiếp theo; không sửa nhiều tệp trong im lặng rồi mới báo cáo một lượt.

## 6. Ghi nhật ký hoạt động dự án (Project Activity Logging)
- Đối với dự án có tệp `NHAT_KY_HOAT_DONG.md`, bắt buộc cập nhật nhật ký trước và sau mỗi đợt triển khai công việc lớn.
- Nội dung nhật ký phải thể hiện rõ: Thời gian, nội dung kỹ thuật, danh sách tệp thay đổi, kết quả kiểm thử và trạng thái công việc.

## 7. Quản lý sổ tay và nhật ký bug (Bug Journal & Regression Prevention)
- **Ghi chép nhật ký bug**: Sau mỗi lần sửa lỗi và kiểm thử đạt, bắt buộc cập nhật lỗi vào `SO_TAY_KIEM_TRA_BUG.md` theo đủ 4 mục: Hiện tượng lỗi, Nguyên nhân gốc rễ, Cách sửa (tệp và dòng liên quan), Cách phòng tránh tái diễn.
- **Đối chiếu bắt buộc**: Trước khi công bố hoàn thành bất kỳ tính năng hoặc lượt chỉnh sửa nào, BẮT BUỘC phải mở `SO_TAY_KIEM_TRA_BUG.md` đối chiếu lại toàn bộ checklist lỗi cũ để đảm bảo không vi phạm hoặc gây lỗi hồi quy.
- Không tự ý sửa hay thêm luật khi chưa được người dùng duyệt, kể cả qua lệnh /learn.

## 8. Giới hạn không gian làm việc nghiêm ngặt (Strict Workspace Boundary)
- Chỉ hoạt động hoàn toàn trong phạm vi thư mục và nghiệp vụ của dự án đang mở.
- Tuyệt đối không can thiệp, không tạo hoặc sửa bất kỳ tệp tin, dịch vụ hay tiến trình nào ngoài phạm vi dự án trừ khi có yêu cầu chỉ định rõ ràng từ người dùng.

## 9. Giữ đúng phạm vi công việc yêu cầu (Surgical Changes)
- Chỉ sửa đổi chính xác những tệp tin và khối mã mà tác vụ yêu cầu.
- Không tự ý tái cấu trúc mã ngoài phạm vi (drive-by refactors), không tự ý thay đổi định dạng hàng loạt, không dọn dẹp các đoạn mã không liên quan nếu không được yêu cầu.

## 10. Trung thực tuyệt đối, không bịa đặt (Never Fabricate)
- Không bao giờ suy đoán hoặc bịa đặt đường dẫn tệp tin, tên hàm, kết quả đầu ra của lệnh, kết quả kiểm thử hay hành vi hệ thống.
- Mọi kết luận phải dựa trên việc đọc tệp thực tế hoặc thực thi lệnh kiểm chứng trực tiếp trên hệ thống.

## 11. Chống phóng đại số liệu (Fact-based Performance & Metrics)
- Không đưa ra bất kỳ tuyên bố nào về số liệu tốc độ, thời gian phản hồi, dung lượng hay tỷ lệ tối ưu nếu chưa đo lường thực tế bằng công cụ đo kiểm.

## 12. Tối ưu kỹ lưỡng (Thorough Optimization)
- Mọi giải pháp mã nguồn phải được tối ưu cẩn thận về thuật toán, tốc độ xử lý, bộ nhớ, thời gian phản hồi và khả năng mở rộng.
- Chỉ tối ưu khi có số đo thực tế cho thấy đang chậm. Trước khi tối ưu phải ghi lại số đo hiện tại, sau khi tối ưu phải ghi lại số đo mới để đối chiếu. Nếu chưa đo kiểm thì chưa tối ưu, để tránh tối ưu quá mức tốn thời gian mà không giúp ích thêm.
- Luôn kiểm tra kỹ các trường hợp biên (edge cases), xử lý ngoại lệ an toàn và giải phóng tài nguyên triệt để.
- Viết mã sạch, tinh gọn; dọn sạch các tệp nháp, mã rác và công cụ đo tạm thời sau khi hoàn tất kiểm tra.

## 13. Chống ghi đè ngược CSS (Anti-CSS Cascade Override)
- Khi chỉnh sửa hoặc viết thêm CSS cho giao diện, bắt buộc rà soát toàn bộ tệp để xóa bỏ các selector trùng lặp hoặc xung đột ở phía dưới, tránh hiện tượng CSS cascade ghi đè ngược làm mất hiệu lực mã mới.

## 14. Dừng lại làm rõ khi có sự mơ hồ lớn (Stop When Ambiguous)
- Nếu một yêu cầu có từ hai cách hiểu khả dĩ dẫn đến những thay đổi mã nguồn khác biệt rõ rệt, phải dừng lại đặt câu hỏi làm rõ với người dùng trước khi tiến hành chỉnh sửa.
- Nếu tiền đề của câu hỏi hoặc yêu cầu có điểm chưa chuẩn xác về kỹ thuật, phải giải thích rõ lý do trước khi thực hiện.

## 15. Xác minh thực tế trước khi xác nhận hoàn tất (Verify Before Done)
- Một đoạn mã trông có vẻ hợp lý không phải là bằng chứng của sự chính xác.
- Luôn kiểm tra thực tế bằng trình phân tích cú pháp (Parser), chạy thử nghiệm (Test Run) hoặc kiểm chứng trạng thái giao diện trước khi báo cáo hoàn thành cho người dùng.

## 16. An toàn hệ thống và phục hồi (System Safety & Reversibility)
- Các thao tác can thiệp hệ thống Windows (Registry, dịch vụ Windows Service, cấu hình mạng Card mạng/DNS, gỡ cài đặt phần mềm) phải an toàn, có bẫy lỗi và hỗ trợ hoàn tác an toàn về mặc định khi cần thiết.

## 17. Quy chuẩn lập trình hiện đại tối giản và kỹ nghệ phòng thủ (Modern Craft & Defensive Engineering)
Áp dụng tiêu chuẩn từ cẩm nang modern-software-craft cho mọi dự án phần mềm.
Phần dưới đây chia làm hai phần: phần chung áp dụng cho mọi dự án, và phần riêng chỉ áp dụng khi dự án thật sự dùng công nghệ đó. Không áp máy móc phần riêng cho dự án không dùng công nghệ đó.
- **Bốn nguyên tắc rút gọn mã nguồn**:
  1. Tăng tỷ lệ tín hiệu / nhiễu (Signal-to-Noise Ratio): Giữ logic nghiệp vụ cốt lõi, loại bỏ boilerplate; logic lặp lại từ 2 lần trở lên phải gom thành helper dùng chung.
  2. Khai báo (Declarative): Ưu tiên cấu trúc khai báo mô tả kết quả mong muốn thay vì mệnh lệnh duyệt lặp thủ công.
  3. Thoát sớm với Guard Clauses: Đưa toàn bộ điều kiện kiểm tra lỗi lên đầu hàm để return ngay, giữ mã nguồn phẳng, không lồng ghép nhiều tầng if-else.
  4. Giao việc dọn dẹp cho Runtime (Runtime Delegation): Khai thác cơ chế tự động giải phóng tài nguyên của runtime (using, Web Crypto, Streams gốc, RAII), không viết lại các tính năng nền tảng đã tối ưu sẵn.
- **Phần riêng theo loại dự án — chỉ áp dụng khi dự án thật sự dùng công nghệ đó**:
- **Kỹ nghệ phòng thủ và ma trận P0-P3**:
  - P0 (Khẩn cấp): Tuyệt đối không dùng migration phá hủy (DROP TABLE); không hard-code đường dẫn tuyệt đối gây lỗi đóng gói màn hình trắng (khi dự án dùng Vite thì base phải là './'); luôn đọc thư mục lưu trữ qua API hệ thống chuẩn; bảo vệ keystore đóng gói ứng dụng.
  - P1 (Nghiệp vụ & Tiếng Việt): Bắt lỗi Mutex đa luồng tránh poison; khi dự án dùng SQLite thì phải bật cờ WAL và timeout; luôn khớp chuẩn chuyển đổi dữ liệu (camelCase) giữa backend và frontend; phòng ngừa nuốt ký tự tiếng Việt Telex/VNI bằng cách kiểm tra trạng thái gõ dở (isComposing) trước khi xử lý sự kiện nhập liệu.
  - P2 (Môi trường & Đa nền tảng): Thiết kế layout giao diện tương thích vùng an toàn (Safe Area) và tránh bị bàn phím ảo che khuất trên thiết bị di động tràn viền (Edge-to-Edge).
  - P3 (Xác minh số liệu): Tuyệt đối không suy đoán hoặc trích dẫn thông số hiệu năng, dung lượng hay lỗ hổng khi chưa đo kiểm thực tế trên hệ thống.
- **Tổ chức cấu trúc dự án chuẩn**:
  - Tuân thủ nguyên tắc "Một thư mục, một việc".
  - Phân chia mã nguồn trong src/ theo nghiệp vụ thực tế; cách ly toàn bộ logic gọi I/O, API vào tầng services; cách ly triệt để các tệp sinh tự động (build artifacts như dist, target, build) vào .gitignore và không chỉnh sửa thủ công; bảo mật toàn bộ khóa và thông tin nhạy cảm trong .env cục bộ.
- **Tra cứu và áp dụng chuyên sâu**: Khi xử lý các ngôn ngữ lập trình đặc thù (Node.js, React/TS, Rust, Kotlin, Go, Python, C#, C++, C), tự động kích hoạt kỹ năng modern-software-craft để đối chiếu cú pháp và quy chuẩn tối ưu mới nhất. Dự án dùng ngôn ngữ hay công nghệ nào thì chỉ đối chiếu phần của ngôn ngữ hay công nghệ đó.

## 18. Phân nhiệm và tăng tốc song song bằng Subagent (Subagent-Driven Parallel Execution)
- Chỉ phân chia công việc cho các subagent khi tác vụ lớn và có khả năng phân tách thành các phần độc lập: phân tích mã nguồn, triển khai tính năng, tối ưu hóa hoặc kiểm thử. Mục đích là tối đa hóa tốc độ xử lý và tiến độ công việc.
- Tác vụ nhỏ, làm xong trong một bước, thì làm trực tiếp, không chia subagent, để tránh tốn thời gian điều phối mà không giúp ích thêm.
- Nguyên tắc vận hành subagent:
  1. Phân định rõ vai trò và giới hạn: Mỗi subagent được giao một vai trò cụ thể (Role), bản giao việc chi tiết (Brief) và định nghĩa hoàn thành rõ ràng (Definition of Done).
  2. Độc lập và chuyên biệt: Chia nhỏ các phân hệ (ví dụ: tối ưu thuật toán, tinh giản luồng dữ liệu, kiểm tra hồi quy, đo đạc hiệu năng) để các subagent xử lý song song mà không xung đột mã nguồn.
  3. Điều phối và nghiệm thu trung tâm: Agent điều phối (Coordinator) chịu trách nhiệm tổng hợp kết quả, đồng bộ mã nguồn, thực thi kiểm thử toàn diện và đối chiếu sổ tay bug trước khi báo cáo kết quả cuối cùng.

## 19. Bảo mật khóa bí mật (Secrets Security)
- Tuyệt đối không hard-code khóa bí mật trong mã nguồn: không viết thẳng mật khẩu, khóa API, token, chuỗi kết nối database hay khóa ký vào code, tài liệu hay nhật ký.
- Mọi khóa bí mật chỉ để trong file `.env` ở máy cục bộ, file này không được đưa lên git hay chia sẻ cho người khác.
- Khi cần dùng khóa để chạy thử, đọc từ `.env` hoặc từ kho lưu khóa của hệ thống, không dán khóa vào câu trò chuyện hay vào file dùng chung.
- Nếu phát hiện khóa đã lộ ra ngoài (đã commit lên git, đã gửi nhầm), phải báo ngay cho người dùng và đổi khóa đó, không giấu đi rồi dùng tiếp.

## 20. Git và phiên bản luật (Git & Rules Versioning)
- Mỗi lần sửa mã xong, commit phải ghi rõ đã làm gì, sửa tệp nào và vì sao, viết bằng tiếng Việt có dấu đầy đủ.
- Tuyệt đối không commit file nhạy cảm (`.env`, khóa bí mật, mật khẩu) và không commit file build hay file tạm (thư mục `dist`, `build`, `node_modules`, file nháp).
- Trước khi commit, kiểm tra lại danh sách file sẽ commit để chắc chắn không có file ngoài phạm vi hay file nhạy cảm lọt vào.
- Mỗi lần thay đổi luật trong GEMINI.md, phải cập nhật số phiên bản và ngày cập nhật ở đầu file, ghi ngắn gọn đã thay đổi những luật nào, rồi commit luật mới lên kho git của dự án.
- Kho git của dự án DỰ ÁN SIU CẤP PRO: https://github.com/daochihuong123/DU-AN-NOLE-ANTIGRAVITY.git — luật và các tệp nền tảng của dự án được commit lên kho này.
