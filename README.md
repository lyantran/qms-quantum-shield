# QMS Quantum Shield

**See the risk before you sign.** A read-only, quantum-safe swap and liquidity risk console for **QMS Testnet (Chain ID 19480)** and **Qwap**, built for the QMS Builder Program Cohort II.

![QMS Quantum Shield](assets/screenshot.png)

## Pitch
QMS brings post-quantum security to an EVM chain, but users still sign blind: stuck pending swaps, wrong network, and unlimited router approvals. Quantum Shield is the pre-signing layer. It reads live chain state and turns it into one Shield Score and a plain verdict before Rabby ever opens.

## What is new in this upgrade
- **Wallet scan** for any address: QMS balance, nonce, pending nonce, in-flight count, EOA vs contract or smart account, explorer link.
- **Allowance risk scoring** SAFE, LOW, MEDIUM, HIGH, CRITICAL, judged against the wallet real token balance with symbol and decimals read onchain. Unlimited is critical, over 10x balance is high.
- **Recent tx history** scanned live from recent QMS blocks, with method decoding for approve, transfer, swap and liquidity calls, direction and value.
- **Deeper tx forensics**: confirmed, reverted, pending or stuck nonce gap verdict, confirmations, gas used, actual fee, log count and decoded method.
- **Live Shield Score** combining chain identity, block freshness, RPC latency, wallet and allowance risk. Copy last report for Discord support.
- Rabby connect switches to QMS Testnet first, adds the chain if missing, and reacts to account and chain changes.

## Features
- Live telemetry from `rpc.testnet.qms.finance`: chain ID, latest block and age, gas price, RPC latency, auto refresh 15s.
- Read only by design: no custody, no seed phrase, never signs, never approves, never requests unlimited allowance.
- No build step and no dependencies. Plain HTML, CSS and JavaScript.

## Quick start
```bash
git clone https://github.com/lyantran/qms-quantum-shield
cd qms-quantum-shield
python3 -m http.server 8080
# open http://localhost:8080
node --test
```

## Onchain proof, testnet
- Network: QMS Testnet, Chain ID `19480` (`0x4c18`)
- RPC: `https://rpc.testnet.qms.finance`
- Explorer: `https://testnet.qmsscan.io`
- Qwap router checked by default: `0x59Ca63b6C1e0B42377edB27d93AA9c1a211f1cb1`
- Demo: https://lyantran.github.io/qms-quantum-shield/

## QMS Testnet registry
Quantum Shield now includes `QuantumShieldRegistry`, an immutable and custody-free contract for public Shield report attestations. It stores only a SHA-256 report hash, subject, spender, score, verdict and observed QMS block. It never holds tokens and never requests an approval.

Deployment is intentionally wallet-signed by the project owner from the demo:
1. Open the demo and connect Rabby on QMS Testnet.
2. Choose **Deploy registry on QMS** and review the Rabby popup.
3. After the receipt, choose **Publish Shield attestation** and sign once more.
4. Use **Read registry** to verify the contract code, attestation count and latest record from live RPC.

Contract source: `contracts/QuantumShieldRegistry.sol`
Compiled artifact and ABI: `deployment/QuantumShieldRegistry.json`
Compiler: Solidity 0.8.28, optimizer 200 runs, Cancun
Creation bytecode hash: `0xa28e7ac56ad5e9775d17da07278a46fa2491d5e150cb4402fb2d737ffbc98763`
Live RPC simulation on 2026-12-23: deployment estimate 610,518 gas at about 0.1 gwei, roughly 0.000061 testnet QMS.
Deployment status: prepared and simulated, awaiting owner Rabby signature. No mainnet funds are used.

## Roadmap
Pool depth and price impact simulator for Qwap QMS/USDC, one-click revoke guidance, post-quantum signature status panel when QMS exposes it, stuck-tx alerts.

## License
MIT, see [LICENSE](LICENSE).
