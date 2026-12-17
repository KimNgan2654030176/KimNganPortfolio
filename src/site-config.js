// Fill in student details here — automatically synced across all 9 pages.
// Real details synced from submitted coursework (Bài 1 & Bài 2); replace remaining [...] placeholders when ready.
export const STUDENT_INFO = {
  hoTen: "Cung Kim Ngân",
  maSV: "2654030176",
  lop: "[Enter class]",
  khoa: "[Enter faculty]",
  nganhHoc: "Graphic Design",
  soThich: "[Enter hobbies, e.g. Illustration, photography, visual design]",
  giangVien: "[Enter lecturer's name]",
  hocPhan: "Introduction to Digital Technology & AI Applications (INF2501)",
};

const VI_OVERRIDES = {
  lop: "[Điền lớp]",
  khoa: "[Điền khoa]",
  nganhHoc: "Thiết kế đồ họa",
  soThich: "[Điền sở thích, ví dụ: Vẽ minh họa, nhiếp ảnh, thiết kế thị giác]",
  giangVien: "[Điền tên giảng viên]",
  hocPhan: "Nhập môn Công nghệ số và ứng dụng trí tuệ nhân tạo (INF2501)",
};

export function hydrateStudentInfo(lang = document.documentElement.lang === "vi" ? "vi" : "en") {
  for (const el of document.querySelectorAll("[data-student]")) {
    const key = el.getAttribute("data-student");
    if (!key || !STUDENT_INFO[key]) continue;
    const raw = STUDENT_INFO[key];
    if (lang === "vi" && VI_OVERRIDES[key] && (raw.startsWith("[") || key === "hocPhan" || key === "nganhHoc")) {
      el.textContent = VI_OVERRIDES[key];
    } else {
      el.textContent = raw;
    }
  }
}
