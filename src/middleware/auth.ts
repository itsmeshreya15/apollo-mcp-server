import { IncomingMessage, ServerResponse } from "http";

export function checkAuth(req: IncomingMessage, res: ServerResponse, next: Function) {
  const key = req.headers["x-api-key"];

  if (key !== process.env.API_KEY) {
    res.statusCode = 401;
    res.end("Unauthorized");
    return;
  }

  next();
}