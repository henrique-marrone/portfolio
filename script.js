const menu = document.getElementById("menu");
const closeButton = document.getElementById("close-mobile");
const nav = document.getElementById("nav-mobile");
const navLink = document.querySelectorAll(".nav-link");

menu.addEventListener("click", () => {
  nav.classList.add("show");
});

closeButton.addEventListener("click", () => {
  nav.classList.remove("show");
});

navLink.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
  });
});

const btnWork = document.getElementById("btn-work");

btnWork.addEventListener("click", () => {
  const projectSection = document.getElementById("project");

  projectSection.scrollIntoView({
    behavior: "smooth"
  });
});

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = form.querySelector('input[placeholder="Nome..."]').value;
  const email = form.querySelector('input[placeholder="E-mail..."]').value;
  const phone = form.querySelector('input[placeholder="Telefone..."]').value;
  const subject = form.querySelector('input[placeholder="Assunto..."]').value;
  const message = form.querySelector('textarea').value;

 const text = `
Olá Henrique!

Nome: ${name}
Email: ${email}
Telefone: ${phone}
Assunto: ${subject}

Mensagem:
${message}
`;

  const yourNumber = "5534997965082"; // COLOQUE SEU NÚMERO AQUI COM DDI + DDD

  const url = `https://wa.me/${yourNumber}?text=${encodeURIComponent(text)}`;

  window.open(url, "_blank");
});

const btnContact = document.getElementById("btn-contact");

btnContact.addEventListener("click", () => {
  const contactSection = document.getElementById("contact");

  contactSection.scrollIntoView({
    behavior: "smooth"
  });
});