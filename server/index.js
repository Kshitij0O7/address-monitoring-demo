const WebSocket = require("ws");
const config = require('./../config.json');

const server = new WebSocket.Server({ port: 3001 });

server.on("connection", (socket) => {
  console.log("Frontend connected to backend WebSocket");

  let bitqueryConnection;

  socket.on("message", (msg) => {
    const { address } = JSON.parse(msg);

    // Connect to Bitquery
    bitqueryConnection = new WebSocket(
      `wss://streaming.bitquery.io/graphql?token=${config.AUTH_TOKEN}`,
      ["graphql-ws"]
    );

    bitqueryConnection.on("open", () => {
      bitqueryConnection.send(JSON.stringify({ type: "connection_init" }));
    });

    bitqueryConnection.on("message", (data) => {
      const response = JSON.parse(data);

      if (response.type === "connection_ack") {
        // Send subscription with Ethereum and wallet filter
        const subscriptionQuery = `
        subscription {
            EVM(network: eth) {
                Transfers(where: {Transfer: {Sender: {is: "${address}"}}}) {
                Transfer {
                    Amount
                    Currency {
                    Symbol
                    }
                    Receiver
                }
                }
            }
        }
        `;

        bitqueryConnection.send(
          JSON.stringify({
            id: "1",
            type: "start",
            payload: { query: subscriptionQuery },
          })
        );
      } else if (response.type === "data") {
        const tx = response.payload.data?.EVM?.Transfers?.[0]?.Transfer;
        if (tx) {
          socket.send(JSON.stringify({ type: "transaction", payload: tx }));
        }
      } else if (response.type === "error") {
        console.error("Bitquery error:", response.payload.errors);
      }
    });

    bitqueryConnection.on("close", () => {
      console.log("Bitquery WebSocket closed");
    });

    bitqueryConnection.on("error", (err) => {
      console.error("Bitquery connection error:", err);
    });
  });

  socket.on("close", () => {
    if (bitqueryConnection) {
      bitqueryConnection.close();
    }
    console.log("Frontend WebSocket disconnected");
  });
});
