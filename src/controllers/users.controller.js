import { getReservations } from "@services/reservation.service";

function filtrarUsuariosUnicos(reservas) {
  const Usuarios = new Map();

  reservas.forEach((res) => {
    if (res.user && res.user.id) {
      Usuarios.set(String(res.user.id), {
        id: String(res.user.id),
        name: res.user.name,
        email: res.user.email || `${res.user.name.toLowerCase()}`, 
        role: res.user.role
      });
    }
  });

  return Array.from(Usuarios.values());
}

export const usersController = async () => {
  const tbody = document.querySelector("#usersTableBody");
  if (!tbody) return;

  try {
    const todasLasReservas = await getReservations();
    const listaUsuarios = filtrarUsuariosUnicos(todasLasReservas);

    if (listaUsuarios.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="4" class="text-center py-12 text-slate-400 dark:text-slate-500">
            No se encontraron usuarios en los registros de reserva.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = listaUsuarios
      .map((usuario) => `
        <tr class="hover:bg-slate-50/50 dark:hover:bg-gray-700/30 transition-colors">
          <td class="px-6 py-4 text-slate-400 dark:text-slate-500 font-mono text-xs">#${usuario.id}</td>
          <td class="px-6 py-4 font-bold text-slate-800 dark:text-white">${usuario.name}</td>
          <td class="px-6 py-4 text-slate-500 dark:text-slate-400">${usuario.email}</td>
          <td class="px-6 py-4">
            <span class="px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider
              ${usuario.role === 'admin' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400' : 'bg-slate-100 text-slate-600 dark:bg-gray-700 dark:text-gray-300'}">
              ${usuario.role}
            </span>
          </td>
        </tr>
      `)
      .join("");

  } catch (error) {
    console.error("Error al recuperar usuarios:", error);
    tbody.innerHTML = `
      <tr>
        <td colspan="4" class="text-center py-12 text-red-500 font-semibold">
          Ocurrió un error al conectar con el servidor.
        </td>
      </tr>
    `;
  }
};
