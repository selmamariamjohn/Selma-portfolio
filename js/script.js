// Portfolio interactions — plain JavaScript, no libraries.
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");

  // Mobile navigation: open/close the menu and close it after a link is selected.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  navItems.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Light/dark theme toggle. The dark palette is the default.
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const lightMode = document.body.classList.contains("light-theme");
    themeToggle.textContent = lightMode ? "☾" : "☼";
    themeToggle.setAttribute("aria-label", lightMode ? "Switch to dark theme" : "Switch to light theme");
  });

  // Simple typing effect for the role line.
  const roleElement = document.getElementById("typedRole");
  const roles = ["BCA 1st-Year Student", "Curious Learner", "Aspiring Developer"];
  let roleIndex = 0, characterIndex = roles[0].length, deleting = true;
  function typeRole() {
    const current = roles[roleIndex];
    if (deleting) {
      characterIndex--;
      roleElement.textContent = current.slice(0, characterIndex);
      if (characterIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    } else {
      const next = roles[roleIndex];
      characterIndex++;
      roleElement.textContent = next.slice(0, characterIndex);
      if (characterIndex >= next.length) {
        deleting = true;
        setTimeout(typeRole, 1500);
        return;
      }
    }
    setTimeout(typeRole, deleting ? 45 : 85);
  }
  // Start after a short pause so the initial role can be read.
  setTimeout(typeRole, 2200);

  // Reveal elements as they enter the viewport. Keep them visible if unsupported.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Highlight the navigation item for the section currently on screen.
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navItems.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Show the back-to-top control after scrolling.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Certificate details dialog. Add a file path to data-file to enable its link.
  const certificateDialog = document.getElementById("certificateDialog");
  document.querySelectorAll(".cert-preview").forEach(button => {
    button.addEventListener("click", () => {
      document.getElementById("dialogTitle").textContent = button.dataset.title;
      document.getElementById("dialogOrg").textContent = `Issuing organisation: ${button.dataset.org}`;
      document.getElementById("dialogDate").textContent = `Completion date: ${button.dataset.date}`;
      const fileLink = document.getElementById("dialogFile");
      if (button.dataset.file) {
        fileLink.href = button.dataset.file;
        fileLink.hidden = false;
      } else {
        fileLink.hidden = true;
        fileLink.removeAttribute("href");
      }
      certificateDialog.showModal();
    });
  });
  document.getElementById("dialogClose").addEventListener("click", () => certificateDialog.close());
  certificateDialog.addEventListener("click", event => {
    if (event.target === certificateDialog) certificateDialog.close();
  });

  // Front-end validation only. No message is sent to a server.
  const contactForm = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let error = "";

    if (name.length < 2) error = "Please enter a name with at least 2 characters.";
    else if (!emailPattern.test(email)) error = "Please enter a valid email address.";
    else if (subject.length < 2) error = "Please add a short subject.";
    else if (message.length < 10) error = "Please write a message with at least 10 characters.";

    feedback.className = "form-feedback";
    if (error) {
      feedback.textContent = error;
      feedback.classList.add("error");
    } else {
      feedback.textContent = "Your entries look valid. This demo does not send messages; connect a backend or form service to receive submissions.";
      feedback.classList.add("success");
      contactForm.reset();
    }
  });

  // Keep the footer year current.
  document.getElementById("year").textContent = new Date().getFullYear();
});
