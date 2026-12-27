# SolPulse v0.3 — Solana Lantern RPC Diff, Token-2022 Withheld-Fee & Blockhash TTL Lens

A 100% read-only, zero-dependency Solana developer diagnostic workbench built in public across 3 releases (**v0.1 → v0.2 → v0.3**) for the **Superteam Vietnam Build Station: Winter Challenge**.

## What's New in v0.3
1. **Head-to-Head Lantern Local vs. Public RPC 5x Jitter Diff:** Runs 5 sequential `getSlot` probes on two endpoints (e.g., Public Devnet vs. Local Lantern / `solana-test-validator` at `127.0.0.1:8899`), plots a dual-series SVG latency chart, computes average speedup & tail jitter delta, and offers a clearly labeled localhost reference overlay when `:8899` is offline.
2. **Token-2022 Withheld-Fee Close-Blocker & Live Mint Extension Inspector:** Inspects `account.data.parsed.info.extensions` on empty `Token-2022` ATAs to flag accounts with `transferFeeAmount.withheldAmount > 0` (which cause `spl-token close --program-2022` to fail onchain until harvested) and queries live mint extensions via `getAccountInfo`.
3. **Live Blockhash Expiry TTL & Right-Sized `+15%` ComputeBudget Generator:** Calls `getLatestBlockhash` + `getBlockHeight` to calculate remaining slot/second TTL and generates a ready-to-paste `ComputeBudgetProgram.setComputeUnitLimit` snippet from any decoded live Solana v0 transaction.

## Safety & Architecture
- **100% Read-Only:** Never asks for wallet signatures, private keys, or seed phrases.
- **Zero Build / Zero Dependencies:** Pure HTML5, CSS3, SVG, and browser `fetch` JSON-RPC 2.0.
- **License:** MIT
