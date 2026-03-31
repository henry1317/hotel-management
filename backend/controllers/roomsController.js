import { getRooms } from "../models/hotelRepository.js";
import { state } from "../models/mockData.js";

export function listRooms(request, response) {
  const { type, maxPrice, startDate, endDate } = request.query;
  const rooms = getRooms({ type, maxPrice, startDate, endDate });
  response.json({ rooms });
}

export function createRoom(request, response) {
  const room = {
    id: state.rooms.length + 1,
    status: "Vacant",
    capacity: request.body.capacity || 2,
    ...request.body,
  };

  state.rooms.push(room);
  response.status(201).json({ room });
}
