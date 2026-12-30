# @devclub/keynest

Load your KeyNest secrets into `process.env`.

```js
import { loadEnv } from "@devclub/keynest";
import dotenv from "dotenv";
dotenv.config();

await loadEnv({
  apiUrl: "http://localhost:4000",
  clientId: process.env.KEYNEST_CLIENT_ID,
  clientSecret: process.env.KEYNEST_CLIENT_SECRET,
  privateKey: process.env.PRIVATE_KEY,
});

// Import code that reads these variables only after this point.
const { startServer } = await import("./server.js");
```

Put the credentials in a `.env` file that you never commit, and start your app
and load it with `dotenv` (`npm install dotenv`). The private key spans several lines, so keep
it inside quotes:

```bash
KEYNEST_CLIENT_ID=your_client_id
KEYNEST_CLIENT_SECRET=your_client_secret
PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
...
-----END PRIVATE KEY-----"
```
