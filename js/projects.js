// صفحة مشاريعي: مستودعات GitHub
import { fetchRepos } from "./api.js";
import { createRepoCard, setStatus, describeError } from "./render.js";

// أسماء المستودعات اللي تبغى تعرضها. إذا كانت فاضية، أو ما طابق ولا اسم، تعرض أحدث 5.
const FEATURED = [];

const status = document.querySelector("#projects-status");
const container = document.querySelector("#github-repos");

async function loadRepos() {
  setStatus(status, "جاري التحميل...");
  try {
    const repos = await fetchRepos();
    const ownRepos = repos.filter((repo) => !repo.fork);
    const featured = ownRepos.filter((repo) => FEATURED.includes(repo.name));
    const list = featured.length > 0 ? featured : ownRepos.slice(0, 5);

    if (list.length === 0) {
      setStatus(status, "ما فيه مستودعات");
      return;
    }

    container.append(...list.map(createRepoCard));
    setStatus(status, "");
  } catch (error) {
    setStatus(status, describeError(error));
  }
}

loadRepos();
