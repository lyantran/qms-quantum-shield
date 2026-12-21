# QMS Quantum Shield

**See the risk before you sign.** A quantum-safe swap & liquidity risk console for **QMS Testnet (Chain ID 19480)** and **Qwap**, built for the QMS Builder Program Cohort 2.

![QMS Quantum Shield](assets/screenshot.png)

## Pitch
QMS brings post-quantum security to an EVM chain — but users still sign blind: stuck pending swaps, wrong-network modals, and unlimited router approvals. Quantum Shield is the pre-signing layer: live chain telemetry, pending-transaction forensics, and an exact-allowance guard in one Rabby-ready console.

## Features
- **Live QMS telemetry** — chain ID, latest block + age, gas price from `rpc.testnet.qms.finance`, auto-refresh 15s, Shield Score verdict.
- **Pending tx forensics** — paste a hash; reads tx + receipt + account nonce to explain “stuck” Qwap swaps, with explorer link.
- **Allowance guard** — `allowance(owner, spender)` via `eth_call`; zero/exact passes, unlimited is flagged red.
- **Rabby connect** — EIP-1193, auto-adds QMS Testnet (19480) with official RPC/explorer.
- **Signing checklist** — chain identity, block freshness, allowance policy, custody, quantum posture.
- Read-only by design: no custody, no seed phrase, never requests unlimited approval.

## Quick start
```bash
git clone <repo> && cd qms-quantum-shield
python3 -m http.server 8080   # open http://localhost:8080
node --test                   # 3 tests
```
No build step, no dependencies — deploy the folder to GitHub Pages / Vercel / Netlify / Cloudflare Pages as-is.

## Onchain proof (testnet)
- Network: QMS Testnet, Chain ID `19480` (`0x4c18`), RPC `https://rpc.testnet.qms.finance`, explorer `https://testnet.qmsscan.io`
- Qwap router checked by default: `0x59Ca63b6C1e0B42377edB27d93AA9c1a211f1cb1`
- Sample pending-swap forensics hash prefilled in the UI.

## Roadmap
Pool depth/price-impact simulator for Qwap QMS/USDC, revoke-allowance one-click, post-quantum signature status panel when QMS exposes it, Discord/Telegram stuck-tx alerts.

## License
MIT — see [LICENSE](LICENSE).
