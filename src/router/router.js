import loginView from "@/views/loginView";
import { homeView } from "@/views/homeView";
import { usersView } from "@/views/usersView";

import { homeController } from "@/controllers/home.controller";
import { usersController } from "@/controllers/users.controller"; 
import { isAuthenticated, getSession, removeSession } from "@/utils"; 

const routes = {
  "/": loginView,
  "/home": homeView,
  "/users": usersView 
};

export const navigateTo = (path) => {
  if (window.location.pathname !== path) {
    history.pushState({}, "", path);
    router();
  }
};

export const router = async () => {
  const app = document.querySelector("#app");
  if (!app) return;

  let path = window.location.pathname;
  const usuarioAutenticado = isAuthenticated();
  const datosUsuario = getSession(); 

  if ((path === "/home" || path === "/users") && !usuarioAutenticado) {
    history.replaceState({}, "", "/");
    path = "/";
  } 

  else if (path === "/" && usuarioAutenticado) {
    history.replaceState({}, "", "/home");
    path = "/home";
  } 

  else if (path === "/users" && datosUsuario?.role !== "admin") {
    alert("Acceso denegado: Solo los administradores pueden ver esta sección.");
    history.replaceState({}, "", "/home");
    path = "/home";
  }


  const view = routes[path] || loginView;
  app.innerHTML = view();


  if (path === "/home") {
    await homeController();
  } else if (path === "/users") {
    await usersController(); 
  }

  updateActiveLinks();
};


document.body.addEventListener("click", (e) => {
  const targetLink = e.target.closest("a");
  

  if (targetLink && targetLink.getAttribute("href")?.startsWith("/")) {
    e.preventDefault();
    const route = targetLink.getAttribute("href");
    navigateTo(route);
    return;
  }


  const botonLogout = e.target.closest("#logoutBtn");
  if (botonLogout) {

    removeSession();
    e.preventDefault();
    
    navigateTo("/");
  }
});

window.addEventListener("popstate", router);

function updateActiveLinks() {
    const path = window.location.pathname;
    document.querySelectorAll('.data-link').forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === path) {
            link.classList.add('bg-indigo-50', 'text-indigo-600', 'dark:bg-indigo-900/30', 'dark:text-indigo-400');
            link.classList.remove('text-gray-500', 'hover:bg-gray-50', 'dark:text-gray-400', 'dark:hover:bg-gray-800');
        } else {
            link.classList.remove('bg-indigo-50', 'text-indigo-600', 'dark:bg-indigo-900/30', 'dark:text-indigo-400');
            link.classList.add('text-gray-500', 'hover:bg-gray-50', 'dark:text-gray-400', 'dark:hover:bg-gray-800');
        }
    });
}
