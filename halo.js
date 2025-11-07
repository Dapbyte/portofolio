      // Menu Toggle
      let menuIcon = document.querySelector("#menu-icon");
      let navbar = document.querySelector(".navbar");

      menuIcon.onclick = () => {
        menuIcon.classList.toggle("bx-x");
        navbar.classList.toggle("active");
      };

      // Scroll Active Link
      let sections = document.querySelectorAll("section");
      let navLinks = document.querySelectorAll("header nav a");

      window.onscroll = () => {
        sections.forEach((sec) => {
          let top = window.scrollY;
          let offset = sec.offsetTop - 150;
          let height = sec.offsetHeight;
          let id = sec.getAttribute("id");

          if (top >= offset && top < offset + height) {
            navLinks.forEach((link) => {
              link.classList.remove("active");
              document
                .querySelector("header nav a[href*=" + id + "]")
                .classList.add("active");
            });
          }
        });

        // Sticky Header
        let header = document.querySelector(".header");
        header.classList.toggle("sticky", window.scrollY > 100);

        // Remove menu on scroll
        menuIcon.classList.remove("bx-x");
        navbar.classList.remove("active");
        function animateSkills() {
  document.querySelectorAll(".skill-fill").forEach((bar) => {
    const rect = bar.getBoundingClientRect();

    // Jika sudah masuk viewport
    if (rect.top < window.innerHeight - 80) {
      const target = bar.dataset.progress;
      bar.style.width = target + "%";
    }
  });
}

window.addEventListener("scroll", animateSkills);
window.addEventListener("load", animateSkills);
        
      };