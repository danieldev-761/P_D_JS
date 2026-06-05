import { http } from "@/api/http";

export const getReservations = () =>
  http.get("/reservations/?_embed=user");

export const createReservation = (data) =>
  http.post("/reservations", data);

export const updateReservation = (id, data) =>
  http.put(`/reservations/${id}`, data);

export const deleteReservation = (id) =>
  http.delete(`/reservations/${id}`);

export const PartialUpdateReservation = (id, data) =>
  http.patch(`/reservations/${id}`, data);