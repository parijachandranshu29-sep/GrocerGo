import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import { API_BASE_URL } from "./api";

export function subscribeToOrder(orderId, onUpdate) {
  const client = new Client({
    webSocketFactory: () => new SockJS(`${API_BASE_URL}/ws`),
    reconnectDelay: 3000,
    onConnect: () => {
      client.subscribe(`/topic/orders/${orderId}`, (message) => {
        onUpdate(JSON.parse(message.body));
      });
    },
  });
  client.activate();
  return () => client.deactivate();
}
