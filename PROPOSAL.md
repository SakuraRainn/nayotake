# Nayotake — Project Proposal

English | [中文](PROPOSAL.zh.md)

Status: draft · 2026-12-23

## Summary

Nayotake is a Galeed guild for Sulam shops, and a public website. It does two jobs:

- **Judging orders.** A Sulam seller chooses judges and guilds for each Eravon offer. A seller who names the Nayotake guild agrees that, when a buyer picks it, a judge drawn from the guild rules on that order's dispute, under the guild's covenant and at the guild's quoted fees.
- **Auditing conformance.** The guild tests Sulam shops against Sulam's published audit checklist (level 2, "Audited") and rules on deviations. It publishes every result, failed ones included.

Its English name is The Nayotake Guild and its Chinese name is 柔竹行会. The name comes from なよ竹のかぐや姫, the princess in *The Tale of the Bamboo Cutter* (竹取物語).

SakuraRainn, one of Sulam's authors, runs the guild. The website says so on every result page. An audit result counts because anyone can repeat it from Sulam's checklist and the published report, not because of who ran it. Any other guild can test the same shops.

## Roles

| Role | Who | What they do |
|---|---|---|
| **Guild** | Run by the project's owner | Publishes the roster, card, covenant, quote and audit results in Galeed. Runs the website. Runs no proxy shop. |
| **Members** | Judges on the guild's roster | Rule on order cases the guild is drawn for, and on deviations found in audits, by the covenant. |
| **Verifiers** | Galeed verifiers the guild works with | Test shops' nodes and sign reports. |
| **Seller** | A Sulam shop's operator | Chooses whether to name the guild in their offers. |
| **Buyer** | Anyone paying a Sulam shop | Picks a judge or guild from the offer's candidates when paying. |

## Promises

These are hard limits. A change that would weaken one is never made quietly.

| # | Promise | How it can be checked |
|---|---|---|
| S1 | A shop is on the guild list when its Eravon offers name the Nayotake guild as a judge candidate. Nothing else puts a shop on that list. Audit results are a separate list (S7). | The offers on chain. |
| S2 | The seller chooses in by naming the guild in their offers, and leaves by publishing offers without it. There is no application and no approval. Orders already paid keep the judges their offers named. | The offers on chain. |
| S3 | The guild's fees are set only in its Galeed quote and paid by Eravon to the seated judge, outside Sulam's split. The most the guild can be paid from one order, standby fee plus case fee, is under 3% of the order amount: premiumBps + feeBps < 300, feeFixed = 0, feeMin = 0. The 3% is fixed. It does not follow later changes to Sulam's donation share. | The guild's quote. |
| S4 | The website states only what the chain and the published reports show. Conformance appears only as Sulam's own level names, each with its date and its published report. It never calls a shop "safe", "trusted" or "official", and never says "no logs": logging is shown only as Sulam's "claimed" or "attested" ([Sulam: Transparency and conformance (G1)](../sulam/docs/proposal/mechanisms.md#transparency-and-conformance-g1)). | The website's text. |
| S5 | The website has no analytics and shows no buyer addresses. It is hosted on GitHub Pages, which logs visitors' IP addresses; the website says so. | The website's source. |
| S6 | The guild's owner runs no proxy shop. | Not checkable from outside; stated. |
| S7 | An audit result never depends on whether the shop names the guild or pays it. The guild may audit any shop, on request or on its own. The audited shop pays nothing for the audit. Failed results are published like passed ones. | The published results, and the offers on chain. |
| S8 | Every audit result and deviation ruling is published and signed in Galeed by the judge who decided, in the form under [Conformance](#conformance). It never contains node addresses, subscription links or buyer data. | The published rulings. |

## Conformance

- **What is tested.** Sulam's level 2 checklist, from outside, as a buyer would ([Sulam: Transparency and conformance (G1)](../sulam/docs/proposal/mechanisms.md#transparency-and-conformance-g1)). The guild buys a subscription; verifiers test the nodes and sign reports.
- **What a deviation is judged against.** Only Sulam's published text: the audit checklist, the changeable settings (`release/changeable.toml`) and the release recorded in Zikaron. Where that text does not settle a case, the ruling says so, and the gap is closed by a public change to Sulam's text, not by the judge's reading of the authors' intent.
- **How a ruling is published.** As an annotation entry in the deciding judge's own Galeed ledger, signed by that judge and anchored on chain (Galeed v0.1.4, `base/docs/galeed-v1.md` §6.5; command `annotation`). The guild seat signs no ledger entries. Every ruling uses the fixed template in `RULING.md`.
- **Keys.** The guild's and its judges' keys are never Sulam's release keys.
- **Members' shops.** The guild's judges never rule on a shop run by one of its members, in an order case or in an audit.
- **Cost and frequency.** The guild pays for its first audits. A shop is audited again about once a month. Who pays after the first audits is an open question; it is never the audited shop (S7).

## Building blocks

- **Eravon** (v0.1.5): offers, quotes and order contracts. An offer's terms list its judge candidates, and the seller signs the offer for each candidate (`CLI-SCHEMA.md`: `seller-terms-build`, `seller-offer-sign`).
  - An offer that names a guild also pins one covenant version (`amanahHash`). An order opens only if every judge on the guild's latest panel holds that same version (`base/eravon-standard/src/EravonVerifier.sol`, `panel`). So a new covenant version stops older offers from opening orders until sellers sign them again. Orders already open keep their panel.
  - The standby fee is taken from the seller's fund when an order opens. It goes to the seated judge when the judge rules, when the buyer confirms or the confirmation window runs out, when the seller refunds after delivery was claimed, and when the parties settle while the judge's window is open. It goes back to the seller when nothing was delivered, when the seller refunds before delivery, when no judge accepted, when the judge resigned, and when the judge stayed silent (`base/eravon-standard/src/Eravon.sol`, `_finish` and its callers). A case fee arises only when a dispute opens.
- **Galeed** (v0.1.4): the guild seat, its roster, card, covenant and dues declarations. Only judges sign ledger entries; the guild seat publishes its documents to the registry contract from its own key (`docs/manual/MANUAL-en.md`, `docs/manual/DESK-en.md`).
  - The guild pointer is `galeed:guild:<chainId>:<address>`. Read on chain, it gives the guild's current address, roster, card and covenant with its quotes (`base/docs/galeed-roster-v1.md` §5.4, §6.1). A seller names the guild in an offer by this pointer.
  - The covenant version an offer pins is the sha256 of the covenant's text only (roster §3b.3). A judge is drawn only if its ledger holds that text.
  - The guild's quote binds every member alike. The guild charges no dues: it publishes no dues declaration.
- **Sulam**: the shops, its guarantees G1–G10, and its conformance levels and checklist.

## The website

- Static. Hosted on GitHub Pages from this repository. GitHub logs visitors' IP addresses; the site says so on every page.
- The chain is read when the site is built, not in the visitor's browser, so visitors contact no blockchain provider. The site is rebuilt daily, and each page shows when the chain was read.
- The homepage introduces the guild and shows the guild pointer once it reads on chain. The guild, the covenant, rulings, judges, the shop list and audit results each have their own page.
- Shop list (S1): a shop is listed when at least one of its offers names the guild. For each shop: since when, which of the offers the site can see name the guild and which don't, and the guild's current fees as read from its quote.
- Audit results (S7): each result with its date, its level, and its ruling.
- No analytics, no buyer addresses (S5).

## Open questions

1. How the website finds every offer that names the guild, and on which chains: Base, OP Mainnet, Ethereum mainnet, and Sepolia for tests. Offers are signed off chain, so the site sees only two kinds: offers sellers post on Eravon's board (`Posted`, which carries the offer document), and orders once they open under the guild's panel (`PanelFrozen`, which names the guild; Eravon v0.1.5, `base/eravon-standard/src/Eravon.sol`, `EravonBoard.sol`). The `Opened` event also carries the buyer's address, which the site never shows (S5).
2. Who pays for audits after the first ones.
3. The Chinese name 柔竹 has not been checked in China's trademark register (CNIPA, classes 45, 42, 35).
