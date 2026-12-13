// Fill in student details here — automatically synced across all 9 pages.
// Replace bracketed [...] placeholders with real student info whenever ready.
export const STUDENT_INFO = {
  hoTen: "[Enter student's full name]",
  maSV: "[Enter student ID]",
  lop: "[Enter class]",
  khoa: "[Enter faculty]",
  nganhHoc: "[Enter major]",
  soThich: "[Enter hobbies, e.g. Illustration, photography, visual design]",
  giangVien: "[Enter lecturer's name]",
  hocPhan: "Introduction to Digital Technology & AI Applications (INF2501)",
};

const VI_DEFAULTS = {
  hoTen: "[Điền họ và tên sinh viên]",
  maSV: "[Điền mã sinh viên]",
  lop: "[Điền lớp]",
  khoa: "[Điền khoa]",
  nganhHoc: "[Điền ngành học]",
  soThich: "[Điền sở thích, ví dụ: Vẽ minh họa, nhiếp ảnh, thiết kế thị giác]",
  giangVien: "[Điền tên giảng viên]",
  hocPhan: "Nhập môn Công nghệ số và ứng dụng trí tuệ nhân tạo (INF2501)",
};

export function hydrateStudentInfo(lang = document.documentElement.lang === "vi" ? "vi" : "en") {
  for (const el of document.querySelectorAll("[data-student]")) {
    const key = el.getAttribute("data-student");
    if (!key || !STUDENT_INFO[key]) continue;
    const raw = STUDENT_INFO[key];
    // If still using the default placeholder (or course title), adapt to selected language.
    if (lang === "vi" && (raw.startsWith("[") || key === "hocPhan") && VI_DEFAULTS[key]) {
      el.textContent = VI_DEFAULTS[key];
    } else {
      el.textContent = raw;
    }
  }
}
