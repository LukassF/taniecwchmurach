import process from "node:process";

let lastCapturedError: unknown;

function capture(error: unknown) {
  lastCapturedError = error;
}

process.on("uncaughtException", capture);
process.on("unhandledRejection", capture);

export function consumeLastCapturedError(): unknown {
  const error = lastCapturedError;
  lastCapturedError = undefined;
  return error;
}
