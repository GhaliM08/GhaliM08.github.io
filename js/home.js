// صفحة عنّي: بطاقة الحساب من GitHub
import { fetchUser } from "./api.js";
import { createUserCard, setStatus, describeError } from "./render.js";

const status = document.querySelector("#home-status");
const container = document.querySelector("#github-profile");

async function loadProfile() {
  setStatus(status, "جاري التحميل...");
  try {
    const user = await fetchUser();
    container.append(createUserCard(user));
    setStatus(status, "");
  } catch (error) {
    setStatus(status, describeError(error));
  }
}

loadProfile();
