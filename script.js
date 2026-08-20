// ==============================
// MENU MOBILE
// ==============================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

// Fecha o menu depois que o usuário escolhe uma seção.
document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});

// ==============================
// TEMA CLARO / ESCURO
// ==============================
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    themeToggle.textContent = isDark ? "☀" : "☾";
});

// ==============================
// VALIDAÇÃO DO FORMULÁRIO
// ==============================
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // Expressão simples para verificar o formato básico do e-mail.
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nome || !email || !mensagem) {
        formMessage.textContent = "Preencha todos os campos.";
        formMessage.className = "form-message error";
        return;
    }

    if (!emailValido.test(email)) {
        formMessage.textContent = "Digite um e-mail válido.";
        formMessage.className = "form-message error";
        return;
    }

    // A atividade pede apenas a simulação do envio.
    formMessage.textContent = "Mensagem enviada com sucesso!";
    formMessage.className = "form-message success";

    contactForm.reset();
});

// ==============================
// DESTAQUE DO LINK ATIVO
// ==============================
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 130;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    links.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
});
