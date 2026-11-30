import { postMessage } from "./api.js";
import { setStatus } from "./render.js";

const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const submitButton = form.querySelector("button[type='submit']");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const reason = String(data.get("reason") ?? "");
  const message = String(data.get("message") ?? "").trim();

  if (name === "") {
    setStatus(status, "الاسم مطلوب.");
    nameInput.focus();
    return;
  }
  if (!emailInput.checkValidity()) {
    setStatus(status, "البريد الإلكتروني غير صحيح.");
    emailInput.focus();
    return;
  }
  if (message.length < 10) {
    setStatus(status, "الرسالة لازم تكون 10 أحرف على الأقل.");
    messageInput.focus();
    return;
  }

  setStatus(status, "جاري الإرسال...");
  submitButton.disabled = true;

  try {
    await postMessage({
      title: reason,
      body: message,
      name,
      email,
      userId: 1,
    });
    setStatus(status, `شكرًا ${name}، نجح الإرسال.`);
    form.reset();
  } catch (error) {
    setStatus(status, "فشل الإرسال، جرّب مرة ثانية.");
  } finally {
    submitButton.disabled = false;
  }
});
