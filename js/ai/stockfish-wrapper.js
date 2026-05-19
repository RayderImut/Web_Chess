export function createStockfishWrapper(workerPath = "vendor/stockfish/stockfish.js") {
  if (typeof Worker === "undefined") return null;

  try {
    const worker = new Worker(workerPath);
    let ready = false;
    const queue = [];

    worker.onmessage = (event) => {
      const line = String(event.data ?? "");
      if (line.includes("uciok")) {
        ready = true;
        while (queue.length) worker.postMessage(queue.shift());
      }
    };

    const send = (msg) => {
      if (ready) worker.postMessage(msg);
      else queue.push(msg);
    };

    send("uci");

    return {
      worker,
      send,
      destroy() {
        worker.terminate();
      },
    };
  } catch {
    return null;
  }
}

export async function getStockfishMove() {
  return null;
}