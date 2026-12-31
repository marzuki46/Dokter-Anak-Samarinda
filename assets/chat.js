"use strict";
(() => {
  const widget = document.querySelector(".chat-widget[data-whatsapp]");
  if (!widget) return;
  const number = widget.dataset.whatsapp || "";
  if (!/^62[0-9]{8,13}$/.test(number)) return;
  const launcher = widget.querySelector(".chat-launcher");
  const panel = widget.querySelector(".chat-panel");
  const closeBtn = widget.querySelector(".chat-close");
  const form = widget.querySelector(".chat-form");
  const input = widget.querySelector(".chat-input");
  const error = widget.querySelector(".chat-error");
  if (!launcher || !panel || !closeBtn || !form || !input || !error) return;

  const AUTO_KEY = "dasWaChatAutoOpened";
  const markAuto = () => { try { sessionStorage.setItem(AUTO_KEY, "1"); } catch (_) {} };
  const autoUsed = () => { try { return sessionStorage.getItem(AUTO_KEY) === "1"; } catch (_) { return false; } };
  const autoSize = () => {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 110) + "px";
  };
  const showError = (text) => {
    error.textContent = text;
    error.hidden = false;
    input.setAttribute("aria-invalid", "true");
  };
  const clearError = () => {
    if (!error.hidden) { error.hidden = true; error.textContent = ""; }
    input.removeAttribute("aria-invalid");
  };
  const setOpen = (open, moveFocus) => {
    panel.hidden = !open;
    launcher.setAttribute("aria-expanded", String(open));
    widget.classList.toggle("is-open", open);
    if (open) autoSize(); else clearError();
    if (moveFocus) (open ? input : launcher).focus();
  };

  widget.hidden = false;
  let autoTimer = 0;
  if (widget.dataset.autoLaunch === "1" && !autoUsed()) {
    autoTimer = window.setTimeout(() => {
      autoTimer = 0;
      markAuto();
      if (panel.hidden && !document.hidden) setOpen(true, false);
    }, 1100);
  }

  launcher.addEventListener("click", () => {
    if (autoTimer) { window.clearTimeout(autoTimer); autoTimer = 0; }
    const opening = panel.hidden;
    if (opening) markAuto();
    setOpen(opening, true);
  });
  closeBtn.addEventListener("click", () => { markAuto(); setOpen(false, true); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      event.preventDefault();
      markAuto();
      setOpen(false, true);
    }
  });

  widget.querySelectorAll(".chat-quick button").forEach((button) => {
    button.addEventListener("click", () => {
      input.value = button.dataset.message || button.textContent.trim();
      clearError();
      autoSize();
      input.focus();
    });
  });

  input.addEventListener("input", () => { clearError(); autoSize(); });
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = input.value.replace(/\r\n/g, "\n").trim();
    if (!message) {
      showError("Tulis pesan terlebih dahulu sebelum mengirim ke WhatsApp.");
      input.focus();
      return;
    }
    clearError();
    markAuto();
    window.location.assign("https://wa.me/" + number + "?text=" + encodeURIComponent(message.slice(0, 500)));
  });
})();
