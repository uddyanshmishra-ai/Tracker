document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const menuBtn = document.getElementById("menubtn");
  const closeBtn = document.getElementById("close");
  const mainContent = document.querySelector(".main-content");

  // Open Sidebar
  menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    mainContent.classList.toggle("shift");
  });

  // Close Sidebar
  closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("open");
    mainContent.classList.remove("shift");
  });

  document.addEventListener("click", (e) => {
    if (
      sidebar.classList.contains("open") &&
      !sidebar.contains(e.target) &&
      e.target !== menuBtn
    ) {
      sidebar.classList.remove("open");
      mainContent.classList.remove("shift");
    }
  });
});