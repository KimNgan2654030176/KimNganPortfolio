import { hydrateStudentInfo } from "./site-config.js";

const STORAGE_KEY = "ruri-lang";

export const TRANSLATIONS = {
  en: {
    meta: {
      titleHome: "About — Portfolio",
      titleConclusion: "Conclusion — Portfolio",
    },
    common: {
      close: "Close",
    },
    nav: {
      skip: "Skip to main content",
      menu: "Menu",
      about: "About",
      projects: "Projects",
      conclusion: "Conclusion",
      p0: "Project Overview (6 projects)",
      p1: "Project 1: Files and Folders",
      p2: "Project 2: Academic Search",
      p3: "Project 3: Writing Effective Prompts",
      p4: "Project 4: Online Collaboration",
      p5: "Project 5: Digital Content Creation",
      p6: "Project 6: Responsible AI",
    },
    hero: {
      tag: "ART STUDENT",
      sub: "A PERSONAL ARCHIVE & DIGITAL TECHNOLOGY WORKS.",
      bio: 'Hello! I\'m <strong data-student="hoTen">[Enter student\'s full name]</strong>, a student at the National University of Art Education. This is my little corner for showcasing the work I\'ve made and keeping track of the experiences and lessons from my journey of learning and creating.',
      ctaFront: "Come see my projects",
      ctaTop: "Explore 06 projects",
      hudIdle: "It's me",
      hudLocked: "AF · LOCKED",
      hudHover: "HOVER TO FOCUS",
    },
    about: {
      eyebrow: "[ 01 ] / ABOUT ME",
      eyebrowRight: "PROFILE · DIRECTION · GOALS",
      title: 'ABOUT ME<span class="accent-text">.</span>',
      lead: 'I\'m <strong data-student="hoTen">[Enter student\'s full name]</strong>, majoring in <strong data-student="nganhHoc">[Enter major]</strong> at the National University of Art Education (NUAE).',
      p1: "As an art student, I naturally think in lines, composition, and visual mood — while actively learning how digital tools and artificial intelligence can expand both my academic workflow and creative practice.",
      p2: 'Outside class, I spend time on <strong style="color:var(--ink);" data-student="soThich">[Enter hobbies, e.g. Illustration, photography, visual design]</strong>, collecting visual sketches and exploring clear, distinctive ways to present work on the web.',
      lblName: "Full Name",
      lblId: "Student ID",
      lblClass: "Class / Faculty",
      lblMajor: "Major",
      lblHobbies: "Hobbies & Interests",
      manifestoTag: "[ PERSONAL DIRECTION ]",
      manifestoText: "ARTISTIC SENSIBILITY FIRST — DIGITAL TOOLS & RESPONSIBLE AI IN COMMAND.",
      g1Tag: "LEARNING GOALS",
      g1Title: "Build a solid digital foundation",
      g1Desc: "Develop clear file and folder discipline, search and verify scholarly sources with advanced operators, collaborate smoothly online, and craft structured prompts with clear context.",
      g2Tag: "PERSONAL DIRECTION",
      g2Title: "Bridge traditional art with modern tech",
      g2Desc: "Use digital workflows and generative AI ethically as creative assistants — expanding how ideas are developed and presented while preserving original voice, authorship, and independent thinking.",
      g3Tag: "PORTFOLIO GOAL · 01",
      g3Title: "Demonstrate practiced digital skills",
      g3Desc: "Organize all 06 hands-on projects from Chapter 1 through Chapter 6 with transparent goals, workflows, and final outputs to clearly document growth across the course.",
      g4Tag: "PORTFOLIO GOAL · 02",
      g4Title: "Archive, access & share effortlessly",
      g4Desc: "Maintain a clean, public online archive that makes review straightforward for lecturers, easy to share with peers, and ready to evolve into a long-term creative portfolio.",
    },
    work: {
      eyebrow: "[ 02 ] / FEATURED PROJECTS",
      ch1: "Chapter 1",
      ch2: "Chapter 2",
      ch3: "Chapter 3",
      ch4: "Chapter 4",
      ch5: "Chapter 5",
      ch6: "Chapter 6",
      view: "View Project",
      p1Title: "Project 1: Files & Folders",
      p1Desc: "Setting up a structured study directory tree, consistent ASCII naming conventions, and cloud backup with real screenshots as evidence.",
      p2Title: "Project 2: Academic Search",
      p2Desc: "Querying scholarly literature with advanced operators on Google Scholar and building a source credibility evaluation table.",
      p3Title: "Project 3: Effective Prompting",
      p3Desc: "Side-by-side comparison of initial vs. refined prompts with clear roles, context, and constraints, paired with AI output analysis.",
    },
    more: {
      eyebrow: "[ 03 ] / MORE PROJECTS",
      title: 'THE ARCHIVE<br />CONTINUES<span class="accent-text">.</span>',
      lead: "From cloud teamwork and AI-assisted digital content creation to building personal principles for academic integrity.",
      p4Title: "Project 4: Online Collaboration",
      p5Title: "Project 5: Digital Content Creation",
      p6Title: "Project 6: Responsible AI",
      viewAll: "View all projects",
    },
    margins: {
      eyebrow: "[ 04 ] / IN THE MARGINS",
      eyebrowRight: "VISUAL STUDIES · 01—03",
      title: 'IN THE MARGINS<span class="accent-text">.</span>',
      lead: "Small visual experiments in layout, typography, and color — the editorial grammar behind this portfolio.",
      clickHint: "CLICK",
      c1Tag: "[ 01 ] · COMPOSITION",
      c2Tag: "[ 02 ] · TYPE SPECIMEN",
      c3Tag: "[ 03 ] · COLOR SYSTEM",
      cap1Left: "01 / COMPOSITION STUDY",
      cap1Right: "INTERACTIVE",
      cap2Left: "02 / TYPOGRAPHY",
      cap2Right: "SPECIMEN",
      cap3Left: "03 / PALETTE & POSTER",
      cap3Right: "IDENTITY",
      viewPoster: "View Poster",
      swPaper: "Paper",
      swInk: "Petrol Ink",
      swRose: "Editorial Rose",
      compLabels: [
        "01 / GRID & BALANCE",
        "02 / ASYMMETRIC CONTRAST",
        "03 / EDITORIAL RHYTHM",
      ],
      typeStates: [
        { glyph: "Aa.", meta: "BARLOW CONDENSED · 900" },
        { glyph: "06.", meta: "SIX COURSEWORK CHAPTERS" },
        { glyph: "AI.", meta: "HUMAN CRAFT × RESPONSIBLE AI" },
      ],
    },
    footer: {
      eyebrow: "[ 05 ] / WRAP-UP & NAVIGATION",
      titleHome: 'ONE MORE<br />THING<span class="accent-text">.</span>',
      descHome: "All practical projects, personal reflections, and coursework from Digital Technology & AI Applications are archived openly across this portfolio.",
      ctaHomeFront: "Read the Conclusion",
      ctaHomeTop: "Open Wrap-Up",
      studentLine: '<strong><span data-student="hoTen">[Enter student\'s full name]</span></strong> — Student ID: <span data-student="maSV">[Enter student ID]</span> — Class: <span data-student="lop">[Enter class]</span>',
      courseLine: 'Course: <span data-student="hocPhan">Introduction to Digital Technology &amp; AI Applications (INF2501)</span>',
    },
    conc: {
      eyebrow: "[ 09 ] / COURSE WRAP-UP",
      back: "BACK TO ABOUT ME",
      title: 'CONCLUSION &amp;<br />REFLECTION<span class="accent-text">.</span>',
      lead: "Personal reflections, core digital habits built across six chapters, proudest breakthroughs, challenges overcome, and a complete hover-preview archive of all 06 projects.",
      m1: "Practical Projects",
      m2: "Curated Web Pages",
      m3: "AI Ethics Principles",
      m4: "Living Public Archive",
      bandTitle: "COMMAND DIGITAL TOOLS.<br />KEEP THE ARTIST'S VOICE.",
      bandDesc: "Curating six chapters of coursework into a living online portfolio proved that digital technology is never rigid or cold — it is a practical studio system that sharpens research, organizes creative work, and communicates original ideas with clarity.",
      s1Eyebrow: "[ 01 ] / PERSONAL REFLECTION",
      s1Meta: "CHAPTER 01 — 06",
      railTag: "LEARNING ARC",
      arc1: "Organize data & cloud files cleanly",
      arc2: "Search & verify scholarly sources",
      arc3: "Craft structured, contextual prompts",
      arc4: "Collaborate smoothly in real time",
      arc5: "Co-create digital visual content",
      arc6: "Uphold transparent AI ethics",
      s1Title: 'EXPERIENCE &amp; GROWTH<span class="accent-text">.</span>',
      s1Lead: "Across all six chapters of Introduction to Digital Technology & AI Applications (INF2501), my workflow shifted from ad-hoc habits to deliberate, repeatable digital craft.",
      s1P1: "Starting from rebuilding how I name and back up study folders, I moved into querying peer-reviewed sources with advanced operators, refining prompts by defining role and constraints, collaborating cleanly online, and setting firm ethical lines when using generative AI.",
      s1P2: "More importantly, turning coursework into a cohesive web portfolio bridged my identity as an art student with contemporary digital presentation — treating layout, typography, and interaction as extensions of visual storytelling.",
      noteTag: "MEMORABLE STUDIO MOMENT",
      noteBody: "My biggest surprise came during Project 2 and Project 3: digging into Color Theory & WCAG 4.5:1 contrast guidelines made me look at my own graphic layouts with fresh eyes, while testing side-by-side prompts on Dong Ho folk painting and the Golden Ratio showed how sharply AI improves the moment you speak to it like a real design brief. Putting everything together into this live site finally made digital tech feel like part of my own creative toolkit.",
      s2Eyebrow: "[ 02 ] / KEY COMPETENCIES",
      s2Meta: "FOUR CORE PILLARS",
      s2Title: 'WHAT STAYS WITH ME<span class="accent-text">.</span>',
      k1Tag: "DATA DISCIPLINE",
      k1Title: "Structured files & safe cloud backup",
      k1Desc: "Consistent directory trees, clean ASCII naming rules, and versioned cloud storage so artwork, sketches, and reports are always retrievable in seconds.",
      k2Tag: "CRITICAL RESEARCH",
      k2Title: "Academic search & source verification",
      k2Desc: "Combining exact-phrase, filetype, and site operators on Google Scholar with credibility checks to separate reliable research from unverified claims.",
      k3Tag: "AI LITERACY",
      k3Title: "Contextual prompting & hallucination detection",
      k3Desc: "Structuring prompts with explicit roles, audience, and constraints — while cross-checking every AI output and refusing to trust fabricated references.",
      k4Tag: "ETHICAL COLLABORATION",
      k4Title: "Online teamwork & transparent attribution",
      k4Desc: "Co-editing cloud workspaces effectively, creating expressive digital content, and disclosing AI assistance transparently following APA 7th standards.",
      s3Eyebrow: "[ 03 ] / HIGHLIGHT & CHALLENGE",
      s3Meta: "LOOKING BACK",
      s3Sr: "Proudest Achievement and Challenge Overcome",
      hlTag: "01 · PROUDEST ACHIEVEMENT",
      hlTitle: 'DESIGNING AN ART-DRIVEN<br />PORTFOLIO SYSTEM<span class="accent-text">.</span>',
      hlBody: "Unifying all 09 pages under one editorial pink-and-ink visual language — pairing custom manga & isometric illustrations, smooth GSAP motion, and a complete Responsible AI report & infographic into a cohesive showcase instead of a generic template.",
      chTag: "02 · BIGGEST CHALLENGE OVERCOME",
      chTitle: 'BALANCING ARTISTIC FLAIR<br />WITH RUBRIC CLARITY<span class="accent-text">.</span>',
      chBody: "Making interactive motion, dark/light themes, and bilingual content feel expressive while staying fast, responsive across desktop and mobile, and effortlessly scannable so lecturers can evaluate every requirement without friction.",
      s4Eyebrow: "[ 04 ] / QUICK ARCHIVE INDEX",
      s4Meta: "HOVER ROW TO PREVIEW ARTWORK",
      s4Title: 'ALL 06 PROJECTS<span class="accent-text">.</span>',
      s4Lead: "Jump straight into any chapter's goals, workflow, screenshots, and final artifacts.",
      row1: "01 · Essential File & Folder Operations",
      row2: "02 · Academic Search & Source Evaluation",
      row3: "03 · Writing Effective Study Prompts",
      row4: "04 · Online Collaboration Tools",
      row5: "05 · Digital Content Creation with Generative AI",
      row6: "06 · Responsible AI in Study & Research",
      ch1Tag: "Completed",
      ch2Tag: "Completed",
      ch3Tag: "Completed",
      ch4Tag: "Completed",
      ch5Tag: "Completed",
      ch6Tag: "Completed",
      footerEyebrow: "[ 05 ] / CONTINUE EXPLORING",
      footerTitle: 'BACK TO THE<br />ARCHIVE<span class="accent-text">.</span>',
      footerDesc: "Browse all six chapter cards with category filters, inspect Project 6's infographic poster, or return to the About Me profile.",
      footerCtaFront: "Explore all 06 projects",
      footerCtaTop: "Open Project Archive",
      linkBai6: "Project 6 · AI Ethics",
    },
    theme: {
      toLight: "Switch to Light Mode (Paper)",
      toDark: "Switch to Dark Mode (Obsidian)",
    },
  },

  vi: {
    meta: {
      titleHome: "Giới thiệu — Portfolio",
      titleConclusion: "Tổng kết — Portfolio",
    },
    common: {
      close: "Đóng",
    },
    nav: {
      skip: "Chuyển tới nội dung chính",
      menu: "Mục lục",
      about: "Giới thiệu",
      projects: "Dự án",
      conclusion: "Tổng kết",
      p0: "Tổng quan Dự án (6 dự án)",
      p1: "Dự án 1: Tệp tin và thư mục",
      p2: "Dự án 2: Tìm kiếm học thuật",
      p3: "Dự án 3: Viết Prompt hiệu quả",
      p4: "Dự án 4: Hợp tác trực tuyến",
      p5: "Dự án 5: Sáng tạo nội dung số",
      p6: "Dự án 6: AI có trách nhiệm",
    },
    hero: {
      tag: "SINH VIÊN NGHỆ THUẬT",
      sub: "KHÔNG GIAN LƯU TRỮ CÁ NHÂN & DỰ ÁN CÔNG NGHỆ SỐ.",
      bio: 'Chào bạn! Mình là <strong data-student="hoTen">[Điền họ và tên sinh viên]</strong>, sinh viên Trường Đại học Sư phạm Nghệ thuật Trung ương. Đây là góc nhỏ để mình trưng bày các sản phẩm đã làm và lưu lại những trải nghiệm, bài học từ hành trình học tập và sáng tạo.',
      ctaFront: "Cùng xem dự án của mình nhé",
      ctaTop: "Khám phá 06 dự án",
      hudIdle: "Chính mình",
      hudLocked: "AF · ĐÃ KHÓA NÉT",
      hudHover: "RÊ CHUỘT ĐỂ LẤY NÉT",
    },
    about: {
      eyebrow: "[ 01 ] / GIỚI THIỆU BẢN THÂN",
      eyebrowRight: "HỒ SƠ · ĐỊNH HƯỚNG · MỤC TIÊU",
      title: 'VỀ MÌNH<span class="accent-text">.</span>',
      lead: 'Mình là <strong data-student="hoTen">[Điền họ và tên sinh viên]</strong>, chuyên ngành <strong data-student="nganhHoc">[Điền ngành học]</strong> tại Trường Đại học Sư phạm Nghệ thuật Trung ương (NUAE).',
      p1: "Là một sinh viên nghệ thuật, mình quen tư duy bằng nét vẽ, bố cục và cảm xúc thị giác — đồng thời chủ động tìm hiểu cách công cụ số và trí tuệ nhân tạo hỗ trợ việc học tập lẫn thực hành sáng tạo.",
      p2: 'Ngoài giờ lên lớp, mình dành thời gian cho <strong style="color:var(--ink);" data-student="soThich">[Điền sở thích, ví dụ: Vẽ minh họa, nhiếp ảnh, thiết kế thị giác]</strong>, sưu tầm phác thảo và thử nghiệm những cách trình bày sản phẩm thật rõ nét trên web.',
      lblName: "Họ và tên",
      lblId: "Mã sinh viên",
      lblClass: "Lớp / Khoa",
      lblMajor: "Ngành học",
      lblHobbies: "Sở thích & Mối quan tâm",
      manifestoTag: "[ ĐỊNH HƯỚNG CÁ NHÂN ]",
      manifestoText: "GIỮ VỮNG CẢM QUAN NGHỆ SĨ — LÀM CHỦ CÔNG CỤ SỐ & AI CÓ TRÁCH NHIỆM.",
      g1Tag: "MỤC TIÊU HỌC TẬP",
      g1Title: "Xây nền tảng kỹ năng số vững vàng",
      g1Desc: "Rèn kỷ luật tổ chức tệp tin – thư mục khoa học, tra cứu và kiểm chứng học liệu bằng toán tử nâng cao, làm việc nhóm mượt mà trên mây và viết Prompt rõ ngữ cảnh.",
      g2Tag: "ĐỊNH HƯỚNG PHÁT TRIỂN",
      g2Title: "Giao thoa nghệ thuật truyền thống & công nghệ",
      g2Desc: "Ứng dụng công cụ số và AI tạo sinh như trợ lý sáng tạo có đạo đức — mở rộng cách triển khai ý tưởng mà vẫn giữ trọn cá tính nghệ thuật, quyền tác giả và tư duy độc lập.",
      g3Tag: "MỤC TIÊU PORTFOLIO · 01",
      g3Title: "Minh chứng trọn vẹn kỹ năng số đã học",
      g3Desc: "Hệ thống hóa đầy đủ 06 dự án thực hành từ Chương 1 đến Chương 6 với mục tiêu, quy trình thực hiện và sản phẩm cuối cùng để thể hiện rõ quá trình tiến bộ.",
      g4Tag: "MỤC TIÊU PORTFOLIO · 02",
      g4Title: "Lưu trữ, truy cập & chia sẻ thuận tiện",
      g4Desc: "Duy trì kho lưu trữ trực tuyến gọn gàng, công khai giúp giảng viên thuận tiện chấm điểm, dễ dàng chia sẻ với bạn bè và tiếp tục phát triển thành Portfolio cá nhân lâu dài.",
    },
    work: {
      eyebrow: "[ 02 ] / DỰ ÁN TIÊU BIỂU",
      ch1: "Chương 1",
      ch2: "Chương 2",
      ch3: "Chương 3",
      ch4: "Chương 4",
      ch5: "Chương 5",
      ch6: "Chương 6",
      view: "Xem dự án",
      p1Title: "Dự án 1: Tệp tin & Thư mục",
      p1Desc: "Thiết lập cây thư mục học tập khoa học, quy chuẩn đặt tên ASCII đồng nhất và sao lưu đám mây kèm ảnh chụp minh chứng thực tế.",
      p2Title: "Dự án 2: Tìm kiếm học thuật",
      p2Desc: "Tra cứu tài liệu khoa học bằng toán tử nâng cao trên Google Scholar và lập bảng đánh giá độ tin cậy của từng nguồn tham khảo.",
      p3Title: "Dự án 3: Viết Prompt hiệu quả",
      p3Desc: "So sánh trực tiếp Prompt ban đầu và Prompt cải tiến có vai trò, ngữ cảnh, ràng buộc rõ ràng kèm phân tích chất lượng phản hồi từ AI.",
    },
    more: {
      eyebrow: "[ 03 ] / CÁC DỰ ÁN TIẾP THEO",
      title: 'HÀNH TRÌNH<br />TIẾP NỐI<span class="accent-text">.</span>',
      lead: "Từ cộng tác trực tuyến trên đám mây và sáng tạo nội dung số với AI đến xây dựng bộ nguyên tắc liêm chính học thuật.",
      p4Title: "Dự án 4: Hợp tác trực tuyến",
      p5Title: "Dự án 5: Sáng tạo nội dung số",
      p6Title: "Dự án 6: AI có trách nhiệm",
      viewAll: "Xem tất cả dự án",
    },
    margins: {
      eyebrow: "[ 04 ] / BÊN LỀ SỔ PHÁC THẢO",
      eyebrowRight: "THỰC HÀNH THỊ GIÁC · 01—03",
      title: 'BÊN LỀ XƯỞNG VẼ<span class="accent-text">.</span>',
      lead: "Vài thử nghiệm nhỏ về bố cục, chữ viết và bảng màu — ngôn ngữ thị giác làm nên toàn bộ Portfolio này.",
      clickHint: "BẤM ĐỔI",
      c1Tag: "[ 01 ] · BỐ CỤC",
      c2Tag: "[ 02 ] · CHỮ HIỂN THỊ",
      c3Tag: "[ 03 ] · BẢNG MÀU",
      cap1Left: "01 / NGHIÊN CỨU BỐ CỤC",
      cap1Right: "TƯƠNG TÁC",
      cap2Left: "02 / TYPOGRAPHY",
      cap2Right: "MẪU CHỮ",
      cap3Left: "03 / BẢNG MÀU & POSTER",
      cap3Right: "NHẬN DIỆN",
      viewPoster: "Xem Poster",
      swPaper: "Giấy kem",
      swInk: "Mực đậm",
      swRose: "Hồng tạp chí",
      compLabels: [
        "01 / LƯỚI & CÂN BẰNG",
        "02 / TƯƠNG PHẢN BẤT ĐỐI XỨNG",
        "03 / NHỊP ĐIỆU TẠP CHÍ",
      ],
      typeStates: [
        { glyph: "Aa.", meta: "BARLOW CONDENSED · 900" },
        { glyph: "06.", meta: "SÁU CHƯƠNG THỰC HÀNH" },
        { glyph: "AI.", meta: "CHẤT NGHỆ SĨ × AI CÓ TRÁCH NHIỆM" },
      ],
    },
    footer: {
      eyebrow: "[ 05 ] / TỔNG KẾT & ĐIỀU HƯỚNG",
      titleHome: 'KHÉP LẠI<br />HÀNH TRÌNH<span class="accent-text">.</span>',
      descHome: "Toàn bộ 06 dự án thực hành, cảm nhận cá nhân và sản phẩm học phần Nhập môn Công nghệ số & Ứng dụng AI đều được hệ thống hóa công khai tại đây.",
      ctaHomeFront: "Đọc trang Tổng kết",
      ctaHomeTop: "Mở trang Tổng kết",
      studentLine: '<strong><span data-student="hoTen">[Điền họ và tên sinh viên]</span></strong> — MSSV: <span data-student="maSV">[Điền mã sinh viên]</span> — Lớp: <span data-student="lop">[Điền lớp]</span>',
      courseLine: 'Học phần: <span data-student="hocPhan">Nhập môn Công nghệ số và ứng dụng trí tuệ nhân tạo (INF2501)</span>',
    },
    conc: {
      eyebrow: "[ 09 ] / TỔNG KẾT HỌC PHẦN",
      back: "QUAY LẠI GIỚI THIỆU",
      title: 'TỔNG KẾT &amp;<br />CẢM NHẬN<span class="accent-text">.</span>',
      lead: "Cảm nhận cá nhân, những kỹ năng số cốt lõi đã tích lũy xuyên suốt 6 chương học, điểm tâm đắc, thách thức vượt qua và danh mục liên kết nhanh tới trọn bộ 06 dự án.",
      m1: "Dự án thực hành",
      m2: "Trang web biên tập",
      m3: "Nguyên tắc AI đạo đức",
      m4: "Kho lưu trữ công khai",
      bandTitle: "CHỦ ĐỘNG CÔNG CỤ SỐ.<br />GIỮ VỮNG CHẤT NGHỆ SĨ.",
      bandDesc: "Quá trình hệ thống hóa trọn vẹn 6 chương học thành một Portfolio trực tuyến sống động giúp mình nhận ra công nghệ số không hề khô khan — đó là hệ thống thực tế giúp tổ chức tư liệu sáng tác gọn gàng và thể hiện năng lực cá nhân sắc nét hơn.",
      s1Eyebrow: "[ 01 ] / TRẢI NGHIỆM & CẢM NHẬN",
      s1Meta: "CHƯƠNG 01 — 06",
      railTag: "HÀNH TRÌNH HỌC TẬP",
      arc1: "Tổ chức tệp tin & đám mây khoa học",
      arc2: "Tra cứu & kiểm chứng học liệu thật",
      arc3: "Viết Prompt rõ vai trò và ngữ cảnh",
      arc4: "Cộng tác trực tuyến mượt mà theo nhóm",
      arc5: "Sáng tạo nội dung số cùng AI tạo sinh",
      arc6: "Giữ vững đạo đức & minh bạch AI",
      s1Title: 'TRẢI NGHIỆM &amp; TRƯỞNG THÀNH<span class="accent-text">.</span>',
      s1Lead: "Xuyên suốt 6 chương của môn Nhập môn Công nghệ số và ứng dụng trí tuệ nhân tạo (INF2501), thói quen học tập của mình chuyển dịch từ làm theo cảm tính sang quy trình số chủ động, bài bản.",
      s1P1: "Bắt đầu từ việc sắp xếp lại từng cây thư mục và quy tắc đặt tên tệp, mình dần thành thạo toán tử tra cứu học thuật, tinh chỉnh Prompt có ràng buộc rõ ràng, phối hợp nhóm trực tuyến và thiết lập ranh giới đạo đức vững chắc khi sử dụng AI.",
      s1P2: "Quan trọng hơn, việc chuyển hóa các dự án học phần thành website Portfolio hoàn chỉnh đã kết nối bản sắc sinh viên nghệ thuật với tư duy trình bày số hiện đại — coi bố cục, chữ viết và tương tác như một phần của ngôn ngữ thị giác.",
      noteTag: "KHOẢNH KHẮC ĐÁNG NHỚ NHẤT",
      noteBody: "Điều khiến mình bất ngờ nhất lại nằm ở Dự án 2 và Dự án 3: khi tự tìm hiểu học liệu về Lý thuyết Màu sắc cùng chuẩn tương phản 4.5:1, mình nhìn lại các bài thiết kế đồ họa của bản thân kỹ hơn hẳn; còn lúc chạy thử song song 9 câu Prompt về tranh Đông Hồ và Tỷ lệ vàng, mình mới thấy AI trả lời khác biệt rõ rệt thế nào khi đặt đúng vai trò và đề bài. Gom toàn bộ quá trình đó lên chính trang web này khiến công nghệ số thật sự trở thành một phần trong bộ đồ nghề sáng tạo của mình.",
      s2Eyebrow: "[ 02 ] / KỸ NĂNG CỐT LÕI",
      s2Meta: "BỐN TRỤ CỘT QUAN TRỌNG",
      s2Title: 'GIÁ TRỊ ĐỌNG LẠI<span class="accent-text">.</span>',
      k1Tag: "KỶ LUẬT DỮ LIỆU",
      k1Title: "Tổ chức thư mục & sao lưu đám mây an toàn",
      k1Desc: "Cây thư mục mạch lạc, quy ước đặt tên không dấu nhất quán và sao lưu phân phiên bản để mọi bản vẽ, phác thảo và báo cáo luôn tìm thấy trong vài giây.",
      k2Tag: "NGHIÊN CỨU PHẢN BIỆN",
      k2Title: "Tìm kiếm học thuật & kiểm chứng độ tin cậy",
      k2Desc: "Kết hợp toán tử tìm kiếm chính xác, định dạng tệp và tên miền trên Google Scholar cùng bộ tiêu chí kiểm chứng để lọc ra nguồn học thuật đáng tin cậy.",
      k3Tag: "NĂNG LỰC AI",
      k3Title: "Viết Prompt giàu ngữ cảnh & nhận diện ảo giác",
      k3Desc: "Cấu trúc Prompt có vai trò, đối tượng và ràng buộc rõ ràng — đồng thời luôn đối chiếu lại dữ kiện, không bao giờ tin mù quáng trích dẫn do AI tự tạo.",
      k4Tag: "CỘNG TÁC MINH BẠCH",
      k4Title: "Làm việc nhóm số & trích dẫn đúng chuẩn",
      k4Desc: "Đồng biên tập hiệu quả trên không gian đám mây, sáng tạo sản phẩm số có thẩm mỹ và khai báo minh bạch vai trò của AI theo chuẩn APA 7th.",
      s3Eyebrow: "[ 03 ] / TÂM ĐẮC & THÁCH THỨC",
      s3Meta: "NHÌN LẠI HÀNH TRÌNH",
      s3Sr: "Điểm tâm đắc nhất và thách thức đã vượt qua",
      hlTag: "01 · ĐIỂM TÂM ĐẮC NHẤT",
      hlTitle: 'XÂY DỰNG HỆ THỐNG<br />PORTFOLIO ĐẬM CHẤT NGHỆ<span class="accent-text">.</span>',
      hlBody: "Thống nhất trọn bộ 09 trang theo ngôn ngữ tạp chí mỹ thuật hồng – mực đen, kết hợp minh họa manga & isometric đồng bộ, hiệu ứng GSAP mượt mà cùng báo cáo & Poster Infographic AI có trách nhiệm hoàn chỉnh thay vì dùng mẫu có sẵn khô cứng.",
      chTag: "02 · THÁCH THỨC LỚN NHẤT ĐÃ VƯỢT QUA",
      chTitle: 'CÂN BẰNG THẨM MỸ NGHỆ THUẬT<br />VỚI BỐ CỤC CHẤM ĐIỂM RÕ RÀNG<span class="accent-text">.</span>',
      chBody: "Làm sao để hiệu ứng tương tác, chế độ Sáng/Tối và song ngữ Anh–Việt vừa giàu cá tính mỹ thuật vừa tải nhanh, hiển thị chuẩn trên cả máy tính lẫn điện thoại để giảng viên dễ dàng theo dõi và đánh giá từng tiêu chí.",
      s4Eyebrow: "[ 04 ] / DANH MỤC LIÊN KẾT NHANH",
      s4Meta: "RÊ CHUỘT ĐỂ XEM ẢNH BÌA TỪNG DỰ ÁN",
      s4Title: 'TRỌN BỘ 06 DỰ ÁN<span class="accent-text">.</span>',
      s4Lead: "Truy cập trực tiếp mục tiêu, quy trình thực hiện, minh chứng và sản phẩm hoàn chỉnh của từng chương.",
      row1: "01 · Thao tác cơ bản với tệp tin và thư mục",
      row2: "02 · Tìm kiếm và đánh giá thông tin học thuật",
      row3: "03 · Viết Prompt hiệu quả cho tác vụ học tập",
      row4: "04 · Sử dụng công cụ hợp tác trực tuyến",
      row5: "05 · Sáng tạo nội dung số với AI tạo sinh",
      row6: "06 · Sử dụng AI có trách nhiệm trong học tập & nghiên cứu",
      ch1Tag: "Hoàn thiện",
      ch2Tag: "Hoàn thiện",
      ch3Tag: "Hoàn thiện",
      ch4Tag: "Hoàn thiện",
      ch5Tag: "Hoàn thiện",
      ch6Tag: "Hoàn thiện",
      footerEyebrow: "[ 05 ] / TIẾP TỤC KHÁM PHÁ",
      footerTitle: 'QUAY LẠI KHO<br />DỰ ÁN<span class="accent-text">.</span>',
      footerDesc: "Xem trọn bộ 06 thẻ dự án kèm bộ lọc theo chủ đề, phóng to Poster Infographic Dự án 6 hoặc quay về trang Giới thiệu cá nhân.",
      footerCtaFront: "Khám phá đủ 06 dự án",
      footerCtaTop: "Mở Kho Dự án",
      linkBai6: "Dự án 6 · AI có trách nhiệm",
    },
    theme: {
      toLight: "Chuyển sang giao diện Sáng (Giấy mỹ thuật)",
      toDark: "Chuyển sang giao diện Tối (Obsidian)",
    },
  },
};

function resolveKey(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

export function getLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "vi" || saved === "en") return saved;
  } catch {}
  return document.documentElement.lang === "vi" ? "vi" : "en";
}

export function t(path, lang = getLang()) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const val = resolveKey(dict, path);
  if (val !== undefined) return val;
  return resolveKey(TRANSLATIONS.en, path);
}

function ensureLangToggleMounted() {
  let btn = document.getElementById("lang-toggle");
  if (btn) return btn;

  const headerRight = document.querySelector(".header-right");
  if (!headerRight) return null;

  btn = document.createElement("button");
  btn.id = "lang-toggle";
  btn.className = "lang-toggle";
  btn.type = "button";
  btn.setAttribute("aria-label", "Switch language (English / Vietnamese)");
  btn.setAttribute("title", "Switch EN / VI");
  btn.innerHTML =
    '<span class="lang-opt" data-lang-opt="en">EN</span>' +
    '<span class="lang-sep" aria-hidden="true">/</span>' +
    '<span class="lang-opt" data-lang-opt="vi">VI</span>';

  const themeSlot = headerRight.querySelector(".theme-switch-slot");
  if (themeSlot) {
    headerRight.insertBefore(btn, themeSlot);
  } else {
    headerRight.appendChild(btn);
  }
  return btn;
}

function translateSharedChrome(lang) {
  const nav = TRANSLATIONS[lang].nav;
  const common = TRANSLATIONS[lang].common;

  const skip = document.querySelector(".skip-link");
  if (skip && !skip.hasAttribute("data-i18n")) skip.textContent = nav.skip;

  const menuSpan = document.querySelector(".menu-button span");
  if (menuSpan && !menuSpan.hasAttribute("data-i18n")) menuSpan.textContent = nav.menu;

  const aboutLink = document.querySelector('.site-menu > li > a[href="index.html"]');
  if (aboutLink && !aboutLink.hasAttribute("data-i18n")) aboutLink.textContent = nav.about;

  const projSpan = document.querySelector(".dropdown-trigger > span");
  if (projSpan && !projSpan.hasAttribute("data-i18n")) projSpan.textContent = nav.projects;

  const concLink = document.querySelector('.site-menu > li > a[href="conclusion.html"]');
  if (concLink && !concLink.hasAttribute("data-i18n")) concLink.textContent = nav.conclusion;

  const mapSub = {
    "projects.html": nav.p0,
    "bai1.html": nav.p1,
    "bai2.html": nav.p2,
    "bai3.html": nav.p3,
    "bai4.html": nav.p4,
    "bai5.html": nav.p5,
    "bai6.html": nav.p6,
  };
  for (const [href, label] of Object.entries(mapSub)) {
    const a = document.querySelector(`#projects-submenu a[href="${href}"]`);
    if (!a) continue;
    const tag = a.querySelector(".plate-num-tag");
    const existingLabel = a.querySelector("[data-i18n]");
    if (existingLabel) {
      existingLabel.textContent = label;
    } else if (tag) {
      // Preserve plate number tag cleanly on subpages without data-i18n spans
      while (tag.nextSibling) tag.nextSibling.remove();
      a.appendChild(document.createTextNode(label));
    }
  }

  const closeBtn = document.querySelector(".lightbox-close");
  if (closeBtn && !closeBtn.hasAttribute("data-i18n")) closeBtn.textContent = common.close;
}

export function applyLanguage(lang, { animate = false } = {}) {
  const safeLang = lang === "vi" ? "vi" : "en";
  document.documentElement.lang = safeLang;
  try {
    localStorage.setItem(STORAGE_KEY, safeLang);
  } catch {}

  for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.getAttribute("data-i18n");
    const val = t(key, safeLang);
    if (typeof val === "string") {
      el.textContent = val;
    }
  }

  for (const el of document.querySelectorAll("[data-i18n-html]")) {
    const key = el.getAttribute("data-i18n-html");
    const val = t(key, safeLang);
    if (typeof val === "string") {
      el.innerHTML = val;
    }
  }

  translateSharedChrome(safeLang);
  hydrateStudentInfo(safeLang);

  // Sync toggle button visual state
  const btn = ensureLangToggleMounted();
  if (btn) {
    btn.setAttribute("data-lang", safeLang);
    btn.setAttribute(
      "title",
      safeLang === "en" ? "Chuyển sang Tiếng Việt (VI)" : "Switch to English (EN)"
    );
    for (const opt of btn.querySelectorAll("[data-lang-opt]")) {
      opt.classList.toggle("is-active", opt.getAttribute("data-lang-opt") === safeLang);
    }
  }

  // Sync theme switch tooltip
  const themeInput = document.getElementById("theme-toggle");
  const themeLabel = themeInput?.closest("label");
  if (themeLabel) {
    const isDark = document.documentElement.dataset.theme === "dark";
    themeLabel.setAttribute("title", isDark ? t("theme.toLight", safeLang) : t("theme.toDark", safeLang));
  }

  // Notify dynamic interactive modules (Hero HUD, Practice Notes, Ethics Lab, etc.)
  window.dispatchEvent(new CustomEvent("portfolio-lang-change", { detail: { lang: safeLang, animate } }));
}

export function initI18n() {
  const btn = ensureLangToggleMounted();
  const initialLang = getLang();
  applyLanguage(initialLang, { animate: false });

  if (btn && btn.dataset.bound !== "true") {
    btn.dataset.bound = "true";
    btn.addEventListener("click", () => {
      const next = getLang() === "en" ? "vi" : "en";
      applyLanguage(next, { animate: true });
    });
  }
}
