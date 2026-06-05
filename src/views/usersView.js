import Sidebar from "@/components/Sidebar";
import { getSession } from "@/utils";
import { usersController } from "@/controllers/users.controller";

export function usersView() {
  const user = getSession();

  setTimeout(() => {
    usersController();
  }, 50);

  return `

    <div class="flex">

      ${Sidebar()}

        <div class="max-w-6xl mx-auto px-4 py-8 space-y-6">
        <div class="flex justify-between items-center">
            <div>
            <h1 class="text-3xl font-black text-slate-800 tracking-tight dark:text-white">Usuarios del Sistema</h1>
            <p class="text-slate-500 font-medium dark:text-slate-400">Lista extraída de los registros activos en la plataforma.</p>
            </div>
        </div>

        <!-- Contenedor de la Tabla -->
        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-slate-100 dark:border-gray-700 overflow-hidden">
            <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                <tr class="bg-slate-50 dark:bg-gray-700/50 border-b border-slate-100 dark:border-gray-700 text-slate-400 dark:text-slate-300 text-[10px] font-black uppercase tracking-widest">
                    <th class="px-6 py-4">ID</th>
                    <th class="px-6 py-4">Nombre Completo</th>
                    <th class="px-6 py-4">Correo Electrónico</th>
                    <th class="px-6 py-4">Rol de Sistema</th>
                </tr>
                </thead>
                <tbody id="usersTableBody" class="divide-y divide-slate-50 dark:divide-gray-700 text-sm font-medium text-slate-700 dark:text-slate-200">
                <!-- Los usuarios se inyectarán de forma dinámica aquí -->
                <tr>
                    <td colspan="4" class="text-center py-12 text-slate-400 dark:text-slate-500">
                    Cargando perfiles de usuario...
                    </td>
                </tr>
                </tbody>
            </table>
            </div>
        </div>
        </div>
    </div>
  `;
};
