import ReservationCard from "@components/ReservationCard";
import { getSession } from "@/utils";
import { getReservations, createReservation, updateReservation, deleteReservation } from "@services/reservation.service";

let reservaSeleccionada = null; 
let usuarioActual = null;
let todasLasReservas = []; 
let listaUsuarios = []; 


document.addEventListener("click", async (event) => {
  if (event.target && event.target.id === "crearReserva") {
    reservaSeleccionada = null; 
    mostrarModal(false);
  }

  if (event.target && event.target.id === "cancel-modal") {
    cerrarModal();
  }


  const botonEditar = event.target.closest(".btn-editar-reserva");
  if (botonEditar) {
    const idReserva = botonEditar.getAttribute("data-id");
    reservaSeleccionada = todasLasReservas.find((res) => String(res.id) === String(idReserva));
    if (reservaSeleccionada) {
      mostrarModal(true);

    if (!esAdmin && datosReserva["status"] === "approved") {

        
      botonEditar.disabled = true;
      botonEditar.classList.add("opacity-50", "cursor-not-allowed"); 

      alert("Error: Reserva ya aprobada");
    }

    }
  }

  
  const botonEliminar = event.target.closest(".btn-eliminar-reserva");
  if (botonEliminar) {
    const idReserva = botonEliminar.getAttribute("data-id");
    const confirmar = confirm("¿Estás seguro de que deseas eliminar esta reserva?");
    
    if (confirmar) {
      try {
        await deleteReservation(idReserva);
        alert("Reserva eliminada con éxito");
        await cargarYRenderizarReservas(); 
      } catch (error) {
        alert("No se pudo eliminar la reserva del servidor");
      }
    }
  }
});

document.addEventListener("submit", async (event) => {
  if (event.target && event.target.id === "reservation-form") {
    event.preventDefault();
    await guardarReserva(event.target);
  }
});

function extraerUsuariosUnicos(reservas) {
  const mapeoUsuarios = new Map();
  reservas.forEach((res) => {
    if (res.user && res.user.id) {
      mapeoUsuarios.set(String(res.user.id), {
        id: String(res.user.id),
        name: res.user.name,
        role: res.user.role
      });
    }
  });
  return Array.from(mapeoUsuarios.values());
}

async function cargarYRenderizarReservas() {
  const container = document.querySelector("#reservationsContainer");
  if (!container) return;
  if (!usuarioActual) return;

  try {
    todasLasReservas = await getReservations();
    listaUsuarios = extraerUsuariosUnicos(todasLasReservas);

    const filteredReservations =
      String(usuarioActual.role).trim().toLowerCase() === "admin"
        ? todasLasReservas
        : todasLasReservas.filter((res) => String(res.userId) === String(usuarioActual.id));

    container.innerHTML = filteredReservations?.length
      ? filteredReservations.map((res) => ReservationCard(res)).join("")
      : `
        <div class="w-full text-center py-8 col-span-2">
          <p class="text-slate-500">No hay reservas disponibles</p>
        </div>
      `;
  } catch (error) {
    console.error("Error al renderizar reservas:", error);
  }
}

function esReservaDuplicada(nuevaReserva) {
  return todasLasReservas.some((res) => {
    if (reservaSeleccionada && String(res.id) === String(reservaSeleccionada.id)) {
      return false;
    }
    const mismoEspacio = String(res.workspace).trim().toLowerCase() === String(nuevaReserva.workspace).trim().toLowerCase();
    const mismaFecha = res.date === nuevaReserva.date;

    if (mismoEspacio && mismaFecha) {
      return nuevaReserva.startHour < res.endHour && nuevaReserva.endHour > res.startHour;
    }
    return false;
  });
}

async function guardarReserva(formElement) {
  const formData = new FormData(formElement);
  const esAdmin = usuarioActual && String(usuarioActual.role).trim().toLowerCase() === "admin";
  
  const horaInicio = formData.get("startHour");
  const horaFin = formData.get("endHour");
  
  if (horaInicio >= horaFin) {
    alert("La hora de fin debe ser posterior a la hora de inicio.");
    return;
  }

  let asignadoUserId = usuarioActual.id;



  if (esAdmin) {
    asignadoUserId = formData.get("userId"); 
  } else if (reservaSeleccionada) {
    asignadoUserId = reservaSeleccionada.userId;
  }

  const datosReserva = {
    userId: asignadoUserId,
    workspace: formData.get("workspace"),
    date: formData.get("date"),
    startHour: horaInicio,
    endHour: horaFin,
    reason: formData.get("reason"),
    status: formData.get("status") || "pending"
  };
  


  if (esReservaDuplicada(datosReserva)) {
    alert("Error: Ya existe una reserva activa para este espacio en el horario seleccionado.");
    return;
  }

  try {
    if (reservaSeleccionada) {
      await updateReservation(reservaSeleccionada.id, datosReserva);
      alert("Reserva actualizada con éxito");
    } else {
      await createReservation(datosReserva);
      alert("Reserva creada con éxito");
    }

    cerrarModal();
    await cargarYRenderizarReservas(); 
  } catch (error) {
    alert("Ocurrió un error al procesar la reserva en el servidor");
  }
}

function mostrarModal(isEdit = false) {
  cerrarModal();
  const reserva = isEdit ? reservaSeleccionada : {};
  const esAdmin = usuarioActual && String(usuarioActual.role).trim().toLowerCase() === "admin";
  
  let selectUsuarioHTML = "";
  if (esAdmin) {
    const opcionesUsuarios = listaUsuarios
      .map((u) => `<option value="${u.id}" ${String(reserva.userId) === String(u.id) ? "selected" : ""}>${u.name} (${u.role})</option>`)
      .join("");

    selectUsuarioHTML = `
      <div class="col-span-2">
          <label class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Asignar a Usuario</label>
          <select name="userId" class="input mt-1 h-14 px-6 rounded-2xl" required>
              ${opcionesUsuarios}
          </select>
      </div>
    `;
  }

  const modalHTML = `
    <div id="modal-backdrop" class="fixed inset-0 bg-gray-900/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
        <div class="bg-white white:bg-gray-800 rounded-[2rem] p-10 w-full max-w-lg shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div>
                <h2 class="text-3xl font-black text-gray-900 dark:text-white">${isEdit ? "Editar" : "Nueva"} Reserva</h2>
                <p class="text-gray-500 font-medium">Completa la información del espacio.</p>
            </div>
            <form id="reservation-form" class="grid grid-cols-2 gap-4">
                
                ${selectUsuarioHTML}

                <div class="col-span-2">
                    <label class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Espacio de Trabajo</label>
                    <input name="workspace" value="${reserva.workspace || ""}" class="input mt-1 h-14 px-6 rounded-2xl" required>
                </div>
                <div class="col-span-2">
                    <label class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Fecha</label>
                    <input name="date" type="date" value="${reserva.date || ""}" class="input mt-1 h-14 px-6 rounded-2xl" required>
                </div>
                <div>
                    <label class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Hora Inicio</label>
                    <input name="startHour" type="time" value="${reserva.startHour || ""}" class="input mt-1 h-14 px-6 rounded-2xl" required>
                </div>
                <div>
                    <label class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Hora Fin</label>
                    <input name="endHour" type="time" value="${reserva.endHour || ""}" class="input mt-1 h-14 px-6 rounded-2xl" required>
                </div>
                <div class="col-span-2">
                    <label class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Motivo</label>
                    <input name="reason" value="${reserva.reason || ""}" class="input mt-1 h-14 px-6 rounded-2xl" required>
                </div>
                <div class="col-span-2">
                      <label class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Status</label>
                      <select name="status" class="input mt-1 h-14 px-6 rounded-2xl" ${!esAdmin && isEdit ? 'disabled' : 'required'}>
                          <option value="pending" ${reserva.status === 'pending' ? 'selected' : ''}>Pendiente</option>
                          <option value="approved" ${reserva.status === 'approved' ? 'selected' : ''}>Aprobada</option>
                          <option value="rejected" ${reserva.status === 'rejected' ? 'selected' : ''}>Rechazada</option>
                          <option value="cancelled" ${reserva.status === 'cancelled' ? 'selected' : ''}>Cancelada</option>
                      </select>
                </div>
                <div class="col-span-2 flex gap-3 pt-4">
                    <button type="button" id="cancel-modal" class="flex-1 py-4 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-2xl font-bold hover:bg-red-200 transition-colors cursor-pointer">Cancelar</button>
                    <button type="submit" class="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition-all cursor-pointer">Guardar</button>
                </div>
            </form>
        </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modalHTML);
}

function cerrarModal() {
  const modal = document.getElementById("modal-backdrop");
  if (modal) modal.remove();
}

export const homeController = async () => {
  usuarioActual = await getSession(); 
  await cargarYRenderizarReservas(); 
};


