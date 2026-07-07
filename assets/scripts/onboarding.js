function redirectToPage(pageUrl) {
  window.location.href = pageUrl;
}

document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("menu");
  const sidebar = document.getElementById("sidebar");
  const userName = document.getElementById("userName");

  const userDropdown = document.querySelector(".user-dropdown");
  const userDropdownToggle = document.querySelector(".user-dropdown__toggle");

  const customDropdowns = document.querySelectorAll("[data-dropdown]");

  function toggleSidebar() {
    sidebar.classList.toggle("collapsed");

    userName.textContent = sidebar.classList.contains("collapsed")
      ? "SP"
      : "Shubham Pandey";
  }

  function closeUserDropdown() {
    if (userDropdown) {
      userDropdown.classList.remove("user-dropdown--open");
    }
  }

  function closeCustomDropdowns() {
    customDropdowns.forEach((dropdown) => {
      dropdown.classList.remove("custom-dropdown--open");
    });
  }

  if (menuBtn && sidebar && userName) {
    menuBtn.addEventListener("click", toggleSidebar);
  }

  if (userDropdown && userDropdownToggle) {
    userDropdownToggle.addEventListener("click", function (event) {
      event.stopPropagation();

      closeCustomDropdowns();
      userDropdown.classList.toggle("user-dropdown--open");
    });

    userDropdown.addEventListener("click", function (event) {
      event.stopPropagation();
    });
  }

  customDropdowns.forEach((dropdown) => {
    const toggle = dropdown.querySelector(".custom-dropdown__toggle");
    const text = dropdown.querySelector(".custom-dropdown__text");
    const items = dropdown.querySelectorAll(".custom-dropdown__item");

    if (!toggle || !text) return;

    toggle.addEventListener("click", function (event) {
      event.stopPropagation();

      closeUserDropdown();

      customDropdowns.forEach((item) => {
        if (item !== dropdown) {
          item.classList.remove("custom-dropdown--open");
        }
      });

      dropdown.classList.toggle("custom-dropdown--open");
    });

    items.forEach((item) => {
      item.addEventListener("click", function () {
        const isIconOnlyDropdown = dropdown.classList.contains(
          "custom-dropdown--icon-only"
        );

        items.forEach((dropdownItem) => {
          dropdownItem.classList.remove("custom-dropdown__item--active");
        });

        item.classList.add("custom-dropdown__item--active");

        if (!isIconOnlyDropdown) {
          text.textContent = item.textContent.trim();
        }

        dropdown.classList.remove("custom-dropdown--open");
      });
    });

    dropdown.addEventListener("click", function (event) {
      event.stopPropagation();
    });
  });

  document.addEventListener("click", function () {
    closeUserDropdown();
    closeCustomDropdowns();
  });
});