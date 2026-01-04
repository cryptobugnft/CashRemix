# CashRemix IDE

> **A browser-based Remix-style IDE for Bitcoin Cash CashTokens**

CashRemix is a **fully client-side**, **zero-backend**, **Remix-like IDE** for developing, compiling, deploying, and interacting with **Bitcoin Cash CashToken smart contracts** written in **CashScript**.

No Node.js servers.
No local compiler.
No CLI.
Just your browser.

---

## ✨ Features

* 🧾 **CashScript Editor**

  * Monaco Editor (same as Ethereum Remix)
  * `.cash` syntax highlighting
  * Mobile-friendly

* ⚙️ **In-Browser Compilation**

  * Compiles `.cash` → artifact **entirely in browser**
  * No `.json` files written
  * No `cashc` CLI required

* 🚀 **Deploy & Interact**

  * Deploy CashScript contracts using `mainnet-js`
  * Constructor arguments auto-handled
  * View contract address and transaction ID

* 🪙 **CashToken-Native**

  * First-class support for BCH CashTokens
  * Token-aware contract architecture

* 🔎 **Blockchain Indexing**

  * Powered by `cauldron.quest`
  * View UTXOs, tokens, and contract state
  * No API keys required

* 🌐 **100% Browser-Based**

  * No backend server
  * Works on GitHub Pages & Vercel
  * Free-tier friendly

---

## 🧠 Why CashRemix?

Ethereum has **Remix IDE**.
Bitcoin Cash deserves the same developer experience.

CashRemix lowers the barrier to entry for:

* Smart contract developers
* Token creators
* Hackathons & workshops
* Mobile-first users
* BCH ecosystem onboarding

---

## 🏗️ Architecture Overview

```
Browser (Vue 3 + Vite)
│
├─ Monaco Editor (.cash)
├─ CashScript Compiler (browser)
├─ mainnet-js (wallet + tx)
└─ cauldron.quest (indexer)
```

✔ No backend
✔ No filesystem
✔ No Node server

---

## 🛠️ Tech Stack

| Layer           | Technology      |
| --------------- | --------------- |
| Frontend        | Vue 3 + Vite    |
| Editor          | Monaco Editor   |
| Smart Contracts | CashScript      |
| Wallet & TX     | mainnet-js      |
| Indexer         | cauldron.quest  |
| Storage         | IndexedDB       |
| Hosting         | GitHub / Vercel |

---

## 🚀 Getting Started

### 1. Clone the Repo

```bash
git clone https://github.com/YOURNAME/cashremix.git
cd cashremix
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Locally

```bash
npm run dev
```

Open:

```
http://localhost:5173
```

---

## 🧪 Usage

### Write a Contract

```cash
contract Vault(pubkey owner) {
  function unlock(sig s) {
    require(checkSig(s, owner));
  }
}
```

### Compile

* Click **Compile**
* Artifact is generated in-memory

### Deploy

* Click **Deploy**
* Receive:

  * Contract address
  * Transaction ID
  * Temporary wallet mnemonic

---

## 🌍 Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to GitHub Pages

```bash
npm run build
```

Upload the `dist/` folder to GitHub Pages.

---

## 🔐 Security Notes

* Wallets are generated **locally**
* No private keys are transmitted
* Page refresh resets ephemeral wallets
* For production use:

  * Integrate WalletConnect
  * Use hardware wallets
  * Enable watch-only mode

---

## 🧩 Planned Features

* 🪙 Token mint & melt UI
* 🖼️ NFT explorer
* 🧪 CashScript test runner
* 🧠 Contract debugger
* 🔌 Plugin system (Remix-style)
* 🔐 WalletConnect BCH support

---

## 🤝 Contributing

Contributions are welcome!

### Ways to Help:

* Improve CashScript editor support
* Add contract interaction UI
* Improve token visualization
* Write documentation & tutorials

```bash
git checkout -b feature/my-feature
git commit -m "Add awesome feature"
git push origin feature/my-feature
```

---

## 📜 License

MIT License
© 2026 CashRemix Contributors

---

## 🔗 Related Projects

* **CashScript** – [https://cashscript.org](https://cashscript.org)
* **mainnet-js** – [https://github.com/mainnet-cash/mainnet-js](https://github.com/mainnet-cash/mainnet-js)
* **cauldron.quest** – BCH Token Indexer
* **Bitcoin Cash** – [https://bitcoincash.org](https://bitcoincash.org)

---

## 🧡 Acknowledgements

Built for the Bitcoin Cash ecosystem
Inspired by Ethereum Remix
Powered by open-source tools

---

> **CashRemix = Remix for Bitcoin Cash CashTokens**

---

