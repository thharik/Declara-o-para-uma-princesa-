const screens = [...document.querySelectorAll(".screen")];
const progressBar = document.getElementById("progressBar");
const revealBtn = document.getElementById("revealBtn");
const finalDeclaration = document.getElementById("finalDeclaration");
const goFinal = document.getElementById("goFinal");
const restartBtn = document.getElementById("restartBtn");
const whatsappBtn = document.getElementById("whatsappBtn");
const heartsContainer = document.getElementById("hearts");

let currentStep = 1;

const WHATSAPP_MESSAGE =
  "Eu vi sua declaração... e queria te contar o que senti lendo tudo isso ❤️";

function showStep(step) {
  currentStep = Math.max(1, Math.min(step, screens.length));

  screens.forEach((screen) => {
    const screenStep = Number(screen.dataset.step);
    screen.classList.toggle("active", screenStep === currentStep);
  });

  progressBar.style.width = `${(currentStep / screens.length) * 100}%`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-next]").forEach((button) => {
  button.addEventListener("click", () => showStep(currentStep + 1));
});

document.querySelectorAll(".detail-card").forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("open");
  });
});

revealBtn.addEventListener("click", () => {
  revealBtn.classList.add("hidden");
  finalDeclaration.classList.add("show");
  finalDeclaration.setAttribute("aria-hidden", "false");
  goFinal.classList.remove("hidden");
  createHearts(24);
});

goFinal.addEventListener("click", () => showStep(6));

restartBtn.addEventListener("click", () => {
  finalDeclaration.classList.remove("show");
  finalDeclaration.setAttribute("aria-hidden", "true");
  revealBtn.classList.remove("hidden");
  goFinal.classList.add("hidden");
  document.querySelectorAll(".detail-card").forEach((card) => card.classList.remove("open"));
  showStep(1);
});

/*
  RESPOSTA SEM NÚMERO DE WHATSAPP

  No celular:
  - abre a tela de compartilhamento do aparelho;
  - a pessoa escolhe WhatsApp;
  - escolhe o contato;
  - confirma o envio.

  No computador/navegadores sem compartilhamento nativo:
  - abre o WhatsApp Web com a mensagem pronta;
  - a pessoa escolhe a conversa e envia.

  Nada é enviado automaticamente.
*/
whatsappBtn.addEventListener("click", async (event) => {
  event.preventDefault();

  if (navigator.share) {
    try {
      await navigator.share({
        title: "Minha resposta",
        text: WHATSAPP_MESSAGE
      });
      return;
    } catch (error) {
      if (error && error.name === "AbortError") {
        return;
      }
    }
  }

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

function createHearts(amount = 18) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${14 + Math.random() * 20}px`;
    heart.style.setProperty("--duration", `${3.8 + Math.random() * 2.8}s`);
    heart.style.animationDelay = `${Math.random() * 1.2}s`;
    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 7500);
  }
}

showStep(1);
