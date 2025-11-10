# Anju_1 — Decentralized Medical Record System

A full-stack starter you can run locally and deploy to a test network (e.g., BuildBear).

## What you get
- **Solidity contract** for access-controlled medical records stored as IPFS CIDs.
- **Hardhat** project (compile, test, deploy, ABI copy).
- **React + Vite** frontend with MetaMask connection, IPFS upload (Pinata), and record viewer.
- Clean separation of **on-chain permissions** and **off-chain file storage**.

---

## Prerequisites
- Node.js 18+ and npm
- VS Code
- MetaMask (already installed)
- BuildBear (use your RPC URL, chain ID and funded private key)
- Pinata account (or any IPFS pinning provider). For Pinata, create a **JWT**.

---

## 1) Configure env vars
Create a `.env` in the project root:

```
PRIVATE_KEY=0xYOUR_PRIVATE_KEY_WITHOUT_QUOTES
BUILD_BEAR_RPC=https://rpc.YOUR_BUILD_BEAR_ENDPOINT
BUILD_BEAR_CHAIN_ID=12345
```

> The private key should control a funded test account on your chosen network (e.g., BuildBear).

Create `frontend/.env` for the web app:

```
VITE_CONTRACT_ADDRESS=0xYourDeployedContractAddress
VITE_PINATA_JWT=eyJhbGciOi...   # Pinata JWT (no quotes)
VITE_IPFS_GATEWAY=https://gateway.pinata.cloud/ipfs/
```

You can change the gateway to your favorite IPFS gateway.

---

## 2) Install & compile
```bash
npm install
npx hardhat compile
```

## 3) Test (optional quick check)
```bash
npx hardhat test
```

## 4) Deploy to BuildBear (or any network you configure)
```bash
npm run deploy:buildbear
npm run copy-abi   # copies ABI into frontend
```

This prints the deployed contract address. Place that address in `frontend/.env` as `VITE_CONTRACT_ADDRESS`.

---

## 5) Run the frontend
```bash
cd frontend
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173). Connect MetaMask (use the same network).

---

## Contract overview

- Patients can **approve** or **revoke** providers.
- Either the patient or an **approved provider** can add a record for that patient.
- Each record stores: IPFS **CID**, free-form **metadata**, **uploader**, and **timestamp**.
- Frontend uploads files to IPFS (Pinata) and saves only the CID on chain.

**Data model on-chain**
- `approveProvider(provider, approved)` — Patient toggles provider access.
- `addRecord(patient, cid, meta)` — Patient or approved provider can add a record for `patient`.
- `getRecordIdsByPatient(patient)` — Get all record IDs for a patient.
- `getRecord(id)` — Fetch a specific record.

---

## Notes & tips
- IPFS uploads happen client-side. Keep PHI/PII encrypted client-side **before** upload if needed.
- Use content encryption + shared keys between patient & provider for privacy beyond this demo.
- Consider using Ceramic/Orbis or a proper indexing layer for large-scale queries.
- Replace Pinata with web3.storage or your preferred pinning service by editing `frontend/src/lib/ipfs.js`.

---

## Scripts
- `scripts/deploy.js` — deploys the contract
- `scripts/copy-abi.js` — copies `artifacts/.../MedicalRecord.json` ABI into `frontend/src/abi`

---

Enjoy building! 🚀
