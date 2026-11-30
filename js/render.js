// بناء العناصر من البيانات بـ createElement، والنصوص كلها بـ textContent.

// بطاقة الحساب في صفحة عنّي
export function createUserCard(user) {
  const card = document.createElement("div");
  card.className = "github-card";

  const avatar = document.createElement("img");
  avatar.src = user.avatar_url;
  avatar.alt = `صورة حساب ${user.login} على GitHub`;
  avatar.width = 120;
  avatar.height = 120;

  const name = document.createElement("h3");
  name.textContent = user.name || user.login;

  const login = document.createElement("p");
  login.textContent = `@${user.login}`;

  const bio = document.createElement("p");
  bio.textContent = user.bio || "لا يوجد نبذة";

  const stats = document.createElement("ul");
  stats.className = "github-stats";
  stats.append(
    createStat("المتابعون", user.followers),
    createStat("المستودعات العامة", user.public_repos),
  );

  const link = document.createElement("a");
  link.href = user.html_url;
  link.textContent = "زيارة حسابي على GitHub";

  card.append(avatar, name, login, bio, stats, link);
  return card;
}

function createStat(label, value) {
  const item = document.createElement("li");
  item.textContent = `${label}: ${value}`;
  return item;
}

// بطاقة مستودع في صفحة مشاريعي، بنفس كلاس بطاقات المشاريع
export function createRepoCard(repo) {
  const card = document.createElement("article");

  const title = document.createElement("h3");
  const link = document.createElement("a");
  link.href = repo.html_url;
  link.textContent = repo.name;
  title.append(link);

  const description = document.createElement("p");
  description.textContent = repo.description || "بدون وصف";

  card.append(title, description);

  if (repo.language) {
    const language = document.createElement("p");
    language.textContent = `اللغة: ${repo.language}`;
    card.append(language);
  }

  return card;
}

// رسالة الحالة (تحميل، خطأ، نجاح...). تُكتب في الفقرة اللي فيها aria-live.
export function setStatus(element, text) {
  element.textContent = text;
}

// تحويل خطأ الطلب إلى رسالة عربية للمستخدم
export function describeError(error) {
  switch (error.kind) {
    case "not-found":
      return "الحساب مو موجود. غالبًا اسم المستخدم في الكود فيه خطأ.";
    case "rate-limit":
      return "وصلت للحد المسموح من الطلبات، جرّب بعد شوي.";
    default:
      return "تعذّر جلب البيانات، تأكد من الإنترنت وجرّب مرة ثانية.";
  }
}
