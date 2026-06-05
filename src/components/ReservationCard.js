export default function ReservationCard(reservation) {
  const { id, workspace, date, startHour, endHour, reason, status} = reservation;

  const userName = reservation.user.name;
  
  return `
    <article class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col justify-between space-y-4">
      
      <div class="space-y-3">
        <div class="flex justify-between items-start">
          <h3 class="text-xl font-black text-slate-800 tracking-tight">
            ${workspace}
          </h3>

          <h3 class="text-xl font-black text-slate-800 tracking-tight">
            ${userName}
          </h3>

          <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider 
            ${status === 'approved' ? 'bg-emerald-100 text-emerald-700' : 
              status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}">
            ${status}
          </span>
        </div>

        <div class="space-y-1.5 text-sm text-slate-600 font-medium">
          <p class="flex items-center gap-2">
            <span class="text-slate-400 font-bold uppercase text-[10px] tracking-wider w-16">Fecha:</span>
            ${date}
          </p>
          <p class="flex items-center gap-2">
            <span class="text-slate-400 font-bold uppercase text-[10px] tracking-wider w-16">Horario:</span>
            ${startHour} - ${endHour}
          </p>
          <p class="flex items-center gap-2">
            <span class="text-slate-400 font-bold uppercase text-[10px] tracking-wider w-16">Motivo:</span>
            ${reason}
          </p>
        </div>
      </div>

      <!-- Botones de Acción -->
      <div class="flex justify-end gap-2 pt-2 border-t border-slate-50">
        <button 
          data-id="${id}" 
          class="btn-editar-reserva px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer disabled="false"
        >
          Editar
        </button>
        <button 
          data-id="${id}" 
          class="btn-eliminar-reserva px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold rounded-xl transition-all cursor-pointer"
        >
          Eliminar
        </button>
      </div>

    </article>
  `;
}
