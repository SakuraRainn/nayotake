# Nayotake — Project Proposal

English | [中文](PROPOSAL.zh.md)

Status: draft · 2026-12-18

## Summary

Nayotake is a Galeed guild for Sulam shops, and a public website.

The guild takes its name from なよ竹のかぐや姫, the princess in *The Tale of the Bamboo Cutter* (竹取物語).

A Sulam seller chooses judges and guilds for each Eravon offer. A seller who names the Nayotake guild agrees that, when a buyer picks it, a judge drawn from the guild rules on that order's dispute, under the guild's covenant and at the guild's quoted fees.

The website lists the shops whose offers name the guild. It shows only what the chain shows: that the offers name the guild, since when, and the guild's fees.

## Roles

| Role | Who | What they do |
|---|---|---|
| **Guild** | Run by the project's owner | Publishes the roster, card, covenant and quote in Galeed. Runs the website. Runs no proxy shop. |
| **Members** | Judges on the guild's roster | Rule on cases the guild is drawn for, by the covenant. |
| **Seller** | A Sulam shop's operator | Chooses whether to name the guild in their offers. |
| **Buyer** | Anyone paying a Sulam shop | Picks a judge or guild from the offer's candidates when paying. |

## Promises

These are hard limits. A change that would weaken one is never made quietly.

| # | Promise | How it can be checked |
|---|---|---|
| S1 | A shop is listed when its Eravon offers name the Nayotake guild as a judge candidate. Nothing else counts. | The offers on chain. |
| S2 | The seller chooses in by naming the guild in their offers, and leaves by publishing offers without it. There is no application and no approval. Orders already paid keep the judges their offers named. | The offers on chain. |
| S3 | The guild's fees are set only in its Galeed quote and paid by Eravon to the seated judge, outside Sulam's split. The most the guild can be paid from one order, standby fee plus case fee, is under 3% of the order amount: premiumBps + feeBps < 300, feeFixed = 0, feeMin = 0. The 3% is fixed. It does not follow later changes to Sulam's donation share. | The guild's quote. |
| S4 | The website states only what the chain shows. It never calls a shop "safe", "correct", "conformant" or "no logs". "Conformant" belongs to Sulam's conformance levels ([Sulam: Transparency and conformance (G1)](../sulam/docs/proposal/mechanisms.md#transparency-and-conformance-g1)). | The website's text. |
| S5 | The website has no analytics and no visitor logs, and shows no buyer addresses. | The website's source and its server configuration. |
| S6 | The guild's owner runs no proxy shop. | Not checkable from outside; stated. |

## Building blocks

- **Eravon** (v0.1.5): offers, quotes and order contracts. An offer's terms list its judge candidates, and the seller signs the offer for each candidate (`CLI-SCHEMA.md`: `seller-terms-build`, `seller-offer-sign`). The standby fee is taken from the seller's fund when an order opens (`base/eravon-standard/src/Eravon.sol`). A case fee arises only when a dispute opens.
- **Galeed** (v0.1.4): the guild seat, its roster, card, covenant and dues declarations. Only judges sign ledger entries. The guild and verifier seats sign none (`docs/manual/MANUAL-en.md`).
- **Sulam**: the shops. Sulam's guarantees G1–G10 are what the covenant judges disputes by (to be decided, see [Open questions](#open-questions)).

## The website

- Static. Hosted by the project's owner.
- For each listed shop: that its offers name the guild, since when, and the guild's current fees as read from its quote.
- No analytics, no visitor logs, no buyer addresses (S5).

## Open questions

1. Drafted, not approved: the guild never judges or lists a shop run by one of its members.
2. The covenant: which rules the guild judges Sulam disputes by.
3. How the website finds every offer that names the guild (chain events, Eravon's board, or an index), and on which chains: Base, OP Mainnet, Ethereum mainnet, and Sepolia for tests.
4. Which Eravon endings pay the standby fee to the judge.
5. Whether a guild or verifier can sign a report outside a dispute case in Galeed. S1 does not need one.
6. A shop with some offers that name the guild and some that don't: is it listed, and how is that shown?
7. Where the chain is read: when the site is built, or in the visitor's browser. Reading in the browser sends the visitor's IP to an RPC provider.
