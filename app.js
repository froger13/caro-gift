/**
 * Navidad en el Dulce Reino — Regalo para Caro
 * Descifra las credenciales usando Web Crypto API (AES-GCM 256-bit)
 * con la llave que viene en el #k=... del código QR.
 */

/* =========================================================================
   CONFIGURACIÓN CIFRADA (Generada con generador.html)
   Reemplaza `iv` y `data` con el bloque que te dará generador.html
   ========================================================================= */
const GIFT_CONFIG = {
  iv: "O5JO80gEsa4Y22V2",
  data: "vg7slRHTWwCMjdQt4wVJN3hd6QUVZAfhzRDxtsbRRdxs7ykhzD09x2z1jqGz1xEqhdlV1uv5YWmsVEtGLOixgaZilri1e9KCS8s",
};

const state = {
  email: "",
  password: "",
  passwordVisible: false,
};

function base64UrlToBytes(base64Url) {
  const padded = base64Url
    .replace(/-/g, "+")
    .replace(/_/g, "/")
    .padEnd(Math.ceil(base64Url.length / 4) * 4, "=");
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function getKeyFromHash() {
  const rawHash = window.location.hash.replace(/^#/, "");
  if (!rawHash) return null;
  const params = new URLSearchParams(rawHash);
  return params.get("k");
}

async function decryptGift(keyBase64Url, ivBase64Url, cipherBase64Url) {
  const keyBytes = base64UrlToBytes(keyBase64Url);
  const ivBytes = base64UrlToBytes(ivBase64Url);
  const cipherBytes = base64UrlToBytes(cipherBase64Url);

  const cryptoKey = await window.crypto.subtle.importKey(
    "raw",
    keyBytes,
    { name: "AES-GCM" },
    false,
    ["decrypt"],
  );

  const decryptedBuffer = await window.crypto.subtle.decrypt(
    { name: "AES-GCM", iv: ivBytes },
    cryptoKey,
    cipherBytes,
  );

  const decodedText = new TextDecoder().decode(decryptedBuffer);
  return JSON.parse(decodedText);
}

function showView(viewId) {
  const sections = ["view-sealed", "view-revealed", "view-locked"];
  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.hidden = id !== viewId;
    }
  });
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2200);
}

async function copyText(text, buttonEl, label) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const tempInput = document.createElement("textarea");
      tempInput.value = text;
      tempInput.style.position = "fixed";
      tempInput.style.opacity = "0";
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
    }

    const originalText = buttonEl.textContent;
    buttonEl.textContent = "¡Listo!";
    buttonEl.classList.add("copied");
    showToast(`${label} copiado al portapapeles`);

    setTimeout(() => {
      buttonEl.textContent = originalText;
      buttonEl.classList.remove("copied");
    }, 1800);
  } catch {
    showToast("Mantén presionado el texto para copiarlo");
  }
}

function renderSnowflakes() {
  const container = document.getElementById("snow-layer");
  if (!container) return;

  const glyphs = ["❄", "❅", "•", "✦"];
  const count = 26;

  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = glyphs[i % glyphs.length];
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${10 + Math.random() * 12}px`;
    flake.style.opacity = `${0.35 + Math.random() * 0.55}`;
    flake.style.animationDuration = `${7 + Math.random() * 9}s`;
    flake.style.animationDelay = `${Math.random() * 8}s`;
    container.appendChild(flake);
  }
}

function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reducedMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = [
    "#ff6fb5",
    "#ffd166",
    "#e63946",
    "#5ce1e6",
    "#ffffff",
    "#ffb3d9",
  ];
  const particles = Array.from({ length: 90 }, () => ({
    x: canvas.width * 0.5 + (Math.random() - 0.5) * 140,
    y: canvas.height * 0.42,
    vx: (Math.random() - 0.5) * 11,
    vy: -6 - Math.random() * 8,
    size: 6 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.25,
    life: 1,
  }));

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    particles.forEach((p) => {
      if (p.life <= 0) return;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.rotation += p.vRot;
      p.life -= 0.012;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    });

    if (alive) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  requestAnimationFrame(tick);
}

function updatePasswordDisplay() {
  const passEl = document.getElementById("cred-password");
  const btnEye = document.getElementById("btn-toggle-pass");
  if (!passEl || !btnEye) return;

  if (state.passwordVisible) {
    passEl.textContent = state.password;
    passEl.dataset.visible = "true";
    btnEye.textContent = "Ocultar";
    btnEye.setAttribute("aria-label", "Ocultar contraseña");
    btnEye.setAttribute("aria-pressed", "true");
  } else {
    passEl.textContent = "•".repeat(Math.max(8, state.password.length));
    passEl.dataset.visible = "false";
    btnEye.textContent = "Ver";
    btnEye.setAttribute("aria-label", "Mostrar contraseña");
    btnEye.setAttribute("aria-pressed", "false");
  }
}

function bindEvents() {
  const openBtn = document.getElementById("btn-open-gift");
  if (openBtn) {
    openBtn.addEventListener("click", () => {
      const emailEl = document.getElementById("cred-email");
      if (emailEl) emailEl.textContent = state.email;
      updatePasswordDisplay();
      showView("view-revealed");
      launchConfetti();
    });
  }

  const togglePassBtn = document.getElementById("btn-toggle-pass");
  if (togglePassBtn) {
    togglePassBtn.addEventListener("click", () => {
      state.passwordVisible = !state.passwordVisible;
      updatePasswordDisplay();
    });
  }

  const copyButtons = document.querySelectorAll(".btn-copy");
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-copy-target");
      if (target === "email") {
        copyText(state.email, btn, "Correo");
      } else if (target === "password") {
        copyText(state.password, btn, "Contraseña");
      }
    });
  });
}

async function init() {
  renderSnowflakes();
  bindEvents();

  const key = getKeyFromHash();
  const isConfigured = Boolean(GIFT_CONFIG.iv && GIFT_CONFIG.data);

  if (!isConfigured || !key) {
    showView("view-locked");
    return;
  }

  try {
    const credentials = await decryptGift(
      key,
      GIFT_CONFIG.iv,
      GIFT_CONFIG.data,
    );
    if (!credentials || !credentials.email || !credentials.password) {
      throw new Error("Invalid payload");
    }
    state.email = String(credentials.email);
    state.password = String(credentials.password);
    showView("view-sealed");
  } catch {
    showView("view-locked");
  }
}

init();
