import loginView from "@/views/loginView";
import { homeView } from "@/views/homeView";

import { isAuthenticated } from "@/utils";

const routes = {
  "/": loginView,
  "/home": homeView,
};

export const navigateTo = (path) => {
  history.pushState({}, "", path);
  router();
};

export const router = () => {
  const app = document.querySelector("#app");

  let path = window.location.pathname;

  const view = routes[path] || loginView;

  app.innerHTML = view();
};

window.addEventListener("popstate", router);

updateActiveLinks();

function updateActiveLinks() {
    const path = window.location.pathname;
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === path) {
            link.classList.add('bg-indigo-50', 'text-indigo-600', 'dark:bg-indigo-900/30', 'dark:text-indigo-400');
        } else {
            link.classList.remove('bg-indigo-50', 'text-indigo-600', 'dark:bg-indigo-900/30', 'dark:text-indigo-400');
            link.classList.add('text-gray-500', 'hover:bg-gray-50', 'dark:text-gray-400', 'dark:hover:bg-gray-800');
        }
    });
}
