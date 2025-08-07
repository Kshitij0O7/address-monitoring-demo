# How to Use the Project

## Installation

- Clone the repository

```bash
git clone https://github.com/Kshitij0O7/address-monitoring-demo
```

- Install the dependencies

```bash
cd address-monitoring-demo
npm i
```

## Starting Project

1. Get your [Bitquery Access Token](https://account.bitquery.io/user/api_v2/access_tokens)
2. Create a `config.json` file in the project root directory and add the `AUTH_TOKEN` value as follows:
   ```json
   {
    "AUTH_TOKEN":"<Your Bitquery Access Token>"
   }
   ```
3. Run the websocket using the command given below:

```bash
node server/index.js
```

4. Run the NEXTJS page using the command given below:

```bash
npm run dev
```

5. Enter any address for running the demo, we are using `0x0000000000000000000000000000000000000000` as the demo address.
