export default function ReservationCard(reservation) {
  const { workspace, date, startHour, endHour, reason, status } = reservation;
  return `
    <article
      class="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      <h3 class="text-gray-500">
        ${workspace}
      </h3>

      <div class="bg-white rounded-xl shadow p-5">

        <p class="text-sm font-bold">
          Fecha:
          ${date}
        </p>

        <p class="text-sm font-bold">
          Horario:
          ${startHour}
          -
          ${endHour}
        </p>

        <p class="text-sm font-bold">
          Motivo:
          ${reason}
        </p>

        <p class="text-sm font-bold">
          Estado:
          <span class="">
            ${status}
          </span>
        </p>

      </div>
    </article>
  `;
}
