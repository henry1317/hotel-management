import { getServices } from "../models/hotelRepository.js";

export function listServices(_request, response) {
  response.json({ services: getServices() });
}
