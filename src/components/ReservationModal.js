

import { notifications } from '@components/notifications.js';

// Recarga la vista actual llamando al router
async function reloadView() {
    import('@/router/router.js').then(m => m.router());
}

export function showModal(product = null) {
    const user = JSON.parse(localStorage.getItem('user'));
    const isEdit = !!product;
    const isAdmin = user.role === 'admin';

    const modalHtml = `
        <div id="modal-backdrop" class="fixed inset-0 bg-gray-900/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <div class="bg-white dark:bg-gray-800 rounded-[2.5rem] p-10 w-full max-w-lg shadow-2xl space-y-6">
                <div>
                    <h2 class="text-3xl font-black text-gray-900 dark:text-white">${isEdit ? 'Editar' : 'Nueva'} Reserva</h2>
                    <p class="text-gray-500 font-medium">Completa la información del espacio.</p>
                </div>
                
                <form id="product-form" class="grid grid-cols-2 gap-4">
                    <!-- Espacio / Sala -->
                    <div class="col-span-2">
                        <label class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Espacio de Trabajo</label>
                        <input name="workspace" value="${reserva?.workspace || ''}" class="input mt-1 h-14 px-6 rounded-2xl" required placeholder="Ej. Sala B">
                    </div>
                    
                    <!-- Fecha -->
                    <div class="col-span-2">
                        <label class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Fecha</label>
                        <input name="date" type="date" value="${reserva?.date || ''}" class="input mt-1 h-14 px-6 rounded-2xl" required>
                    </div>
                    
                    <!-- Hora Inicio -->
                    <div>
                        <label class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Hora Inicio</label>
                        <input name="startHour" type="time" value="${reserva?.startHour || ''}" class="input mt-1 h-14 px-6 rounded-2xl" required>
                    </div>
                    
                    <!-- Hora Fin -->
                    <div>
                        <label class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Hora Fin</label>
                        <input name="endHour" type="time" value="${reserva?.endHour || ''}" class="input mt-1 h-14 px-6 rounded-2xl" required>
                    </div>
                    
                    <!-- Motivo -->
                    <div class="col-span-2">
                        <label class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Motivo del uso</label>
                        <input name="reason" value="${reserva?.reason || ''}" class="input mt-1 h-14 px-6 rounded-2xl" required placeholder="Ej. Daily Meeting">
                    </div>

                    <!-- Botones de Acción -->
                    <div class="col-span-2 flex gap-3 pt-4">
                        <button type="button" id="cancel-modal" class="flex-1 py-4 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-2xl font-bold hover:bg-gray-200 transition-colors">Cancelar</button>
                        <button type="submit" class="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition-all">Guardar Reserva</button>
                    </div>
                </form>
            </div>
        </div>

    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    document.getElementById('cancel-modal').onclick = () => document.getElementById('modal-backdrop').remove();

    document.getElementById('product-form').onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const newData = Object.fromEntries(fd.entries());
        
        const final = isEdit ? { ...product, ...newData } : newData;
        final.price = parseFloat(final.price);
        final.stock = parseInt(final.stock);

        if (isEdit) await updateReservation(product.id, final);
        else await createReservation(final);

        document.getElementById('modal-backdrop').remove();
        notifications.success('Guardado');
        reloadView();
    };
}