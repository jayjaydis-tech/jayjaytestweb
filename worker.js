import { onRequest } from "./functions/api/payment.js";

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === "/api/payment") {
      return onRequest({ request, env });
    }
    return new Response("Not found", { status: 404 });
  }
};
