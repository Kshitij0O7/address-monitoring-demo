# Address Monitoring Dashboard

A simple demo to monitor on-chain activity for any blockchain address using **[Bitquery WebSocket streams](https://ide.bitquery.io)** and a Next.js front-end.  
This repo demonstrates real-time address subscription, streaming event decoding, and a lightweight UI to visualize events.

## 🎯 Target Keywords

`address monitoring, address activity stream, Bitquery WebSocket, real-time blockchain monitoring, address-alerts, on-chain events, Ethereum address monitor, Next.js dashboard, Node.js websocket, Bitquery access token, blockchain observability`

---

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/Kshitij0O7/address-monitoring-demo
cd address-monitoring-demo
```

### 2. Install dependencies

```bash
npm install
```

---

## 🔑 Get Bitquery Access Token

Create or sign in to your Bitquery account and generate an access token:

* [Sign up](https://account.bitquery.io/auth/signup?utm_source=github_readme&utm_medium=referral&utm_campaign=address_monitoring_demo&utm_content=signup_link&utm_term=bitquery_signup)

* [Access tokens page](https://account.bitquery.io/user/api_v2/access_tokens?utm_source=github_readme&utm_medium=referral&utm_campaign=address_monitoring_demo&utm_content=access_tokens&utm_term=access_token)

> Copy the token for the next step.

---

## ⚙️ Configure the Project

Create a `config.json` file in the project root and add your Bitquery token:

```json
{
  "AUTH_TOKEN": "<YOUR_BITQUERY_ACCESS_TOKEN>"
}
```

(If you prefer environment variables, you can set `AUTH_TOKEN` in your shell or CI provider and adapt `server/index.js` to read from `process.env.AUTH_TOKEN`.)

---

## ▶️ Start the Backend (WebSocket consumer)

Start the WebSocket server that subscribes to Bitquery address events:

```bash
node server/index.js
```

This process connects to Bitquery’s WebSocket stream, subscribes to the address (or addresses) you configure, and prints incoming events to console (and forwards them to the Next.js UI).

[Relevant docs](https://docs.bitquery.io/docs/subscriptions/subscription/?utm_source=github_readme&utm_medium=referral&utm_campaign=address_monitoring_demo&utm_content=graphql_subscriptions&utm_term=websocket)

---

## ▶️ Start the Frontend (Next.js)

Run the Next.js demo UI:

```bash
npm run dev
```

Open `http://localhost:3000` to view the demo dashboard and live address events.

[Helpful Next.js resource](https://nextjs.org/docs?utm_source=github_readme&utm_medium=referral&utm_campaign=address_monitoring_demo&utm_content=nextjs_docs&utm_term=nextjs)
---

## 🧪 Demo Example

Enter any blockchain address in the UI to start monitoring. Example (used in the demo):

```
0x0000000000000000000000000000000000000000
```

The dashboard will show events (transactions, token transfers, logs) streamed in real time.

---

## ✅ Notes & Tips

* Use [Node 20 LTS](https://deb.nodesource.com/setup_20.x?utm_source=github_readme&utm_medium=referral&utm_campaign=address_monitoring_demo&utm_content=node_setup&utm_term=node20) for compatibility:

* If you need Kafka/Protobuf streams for lower-level streaming (instead of GraphQL WebSocket), check [Bitquery streaming docs](https://docs.bitquery.io/docs/streams?utm_source=github_readme&utm_medium=referral&utm_campaign=address_monitoring_demo&utm_content=bitquery_streams&utm_term=streams)

## 🧾 License & Contributing

Contributions welcome. Please open issues or PRs on the repository.

---

## 📚 Helpful Links

* [Bitquery Docs](`https://docs.bitquery.io/?utm_source=github_readme&utm_medium=referral&utm_campaign=address_monitoring_demo&utm_content=bitquery_docs&utm_term=bitquery_docs)
* [Bitquery Account Signup](https://account.bitquery.io/?utm_source=github_readme&utm_medium=referral&utm_campaign=address_monitoring_demo&utm_content=bitquery_account&utm_term=bitquery_account)
