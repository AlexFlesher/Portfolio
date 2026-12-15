const theme = document.getElementById("themeToggle");
const menu = document.getElementById("menu");
const links = document.getElementById("links");

function setTheme(light) {
    document.body.classList.toggle("light-mode", light);
    let label = "Use light theme";
    if (light) label = "Use dark theme";
    theme.title = label;
    theme.setAttribute("aria-label", label);
}

try {
    setTheme(localStorage.getItem("portfolioTheme") === "light");
} catch {
    setTheme(false);
}

theme.addEventListener("click", () => {
    const light = !document.body.classList.contains("light-mode");
    setTheme(light);
    let preference = "dark";
    if (light) preference = "light";
    try {
        localStorage.setItem("portfolioTheme", preference);
    } catch {
        // Keep the theme active even when browser storage is disabled.
    }
});

function setMenu(open) {
    links.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
}

menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
document.addEventListener("click", event => {
    if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && links.classList.contains("open")) {
        setMenu(false);
        menu.focus();
    }
});

const toggleBtn = document.getElementById('toggleAbout');
const professional = document.querySelector('.aboutContent.professional');
const personal = document.querySelector('.aboutContent.personal');

toggleBtn.addEventListener('click', () => {
  const showingProfessional = professional.classList.contains('active');

  // Fade out current
  const outgoing = showingProfessional ? professional : personal;
  const incoming = showingProfessional ? personal : professional;

  outgoing.classList.remove('active');
  setTimeout(() => {
    incoming.classList.add('active');
  }, 50); // slight delay helps avoid overlap

  // Update button text
  toggleBtn.textContent = showingProfessional ? 'Switch to Professional' : 'Switch to Personal';
});

//---------------------------------------------------------------------------------------------------//

//----------------------------------------------- About Section Animation -------------------------------------------------//

document.addEventListener("DOMContentLoaded", () => {
  const aboutBox = document.querySelector('.aboutText');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        aboutBox.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  observer.observe(aboutBox);
});

document.querySelector('.contactEmail').addEventListener('click', () => {
  window.location.href = 'mailto:alexflesher03@gmail.com?subject=Schedule%20a%20Call&body=Hi%20Alex,%0AI\'d%20like%20to%20schedule%20a%20call%20with%20you.';
});

// Startup animation
window.addEventListener("load", () => {
  const overlay = document.getElementById("introOverlay");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  overlay.showModal();
  const typingText = document.getElementById("typingText");
  const typingContainer = document.querySelector('.typingContainer');
  const messages = [
    "> Initializing portfolio...",
    "> Loading UI modules...",
    "> Injecting creativity...",
    "> System ready. Welcome, User!"
  ];

  let skipped = false;
  let sequenceDone = false;

  const delay = (ms) => new Promise(res => setTimeout(res, ms));

  async function typeMessage(message) {
    typingText.textContent = "";
    for (let i = 0; i <= message.length; i++) {
      if (skipped) return;
      typingText.textContent = message.slice(0, i);
      await delay(30);
    }
  }

  async function eraseMessage() {
    while (typingText.textContent.length > 0) {
      if (skipped) return;
      typingText.textContent = typingText.textContent.slice(0, -1);
      await delay(15);
    }
  }

  async function runSequence() {
    for (let i = 0; i < messages.length - 1 && !skipped; i++) {
      await typeMessage(messages[i]);
      if (skipped) break;
      await delay(1000);
      await eraseMessage();
      if (skipped) break;
      await delay(300);
    }

    // Final message
    if (!skipped) {
      await typeMessage(messages[messages.length - 1]);
      await delay(1000);
    }

    typingText.textContent = messages[messages.length - 1];
    typingContainer.classList.add('glow-green');
    document.getElementById('skipHint').classList.add('fade-out');
    await delay(1500);
    typingContainer.style.opacity = "0";
    overlay.style.opacity = "0";
    await delay(1000);
    overlay.close();
    sequenceDone = true;
  }

  function skipToEnd() {
    if (!sequenceDone && !skipped) {
      skipped = true;
    }
  }

  overlay.addEventListener("click", skipToEnd);
  overlay.addEventListener("cancel", skipToEnd);
  runSequence();
});


// Open the PDF directly if the browser does not support modal dialogs.
const openResume = document.getElementById("openResume");
const resumeDialog = document.getElementById("resumeDialog");
const viewer = resumeDialog.querySelector(".resumeViewer");

openResume.addEventListener("click", event => {
    if (!resumeDialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    if (navigator.pdfViewerEnabled && !window.matchMedia("(pointer: coarse)").matches) {
        const frame = document.createElement("iframe");
        frame.title = "Alex Flesher Resume";
        frame.src = openResume.href + "#view=FitH";
        viewer.replaceChildren(frame);
    } else {
        // Some mobile browsers download embedded PDFs instead of displaying them.
        const preview = document.createElement("img");
        preview.alt = "Alex Flesher's resume. Use Download PDF for the text version.";
        preview.src = "assets/resume-preview.png";
        viewer.replaceChildren(preview);
    }
    resumeDialog.showModal();
});

document.getElementById("closeResume").addEventListener("click", () => resumeDialog.close());
resumeDialog.addEventListener("click", event => {
    if (event.target !== resumeDialog) return;
    const box = resumeDialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) resumeDialog.close();
});
resumeDialog.addEventListener("close", () => viewer.replaceChildren());
