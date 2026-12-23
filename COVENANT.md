# The Nayotake Guild — Covenant

English | [中文](COVENANT.zh.md)

Status: draft · 2026-12-23 · not published

This is the text of the guild's covenant (约法). When published in Galeed it is one text in both languages. The Chinese text decides where the two differ.

## Settings published with the text

| Setting | Value | Why |
|---|---|---|
| Acceptance | Accept on draw (`autoAccept`) | A drawn judge is seated at once. The refund window is only 3 days. |
| Venues | Eravon standard, on Base, OP Mainnet and Ethereum mainnet | Sulam's chains (G4). Sepolia uses a separate test covenant. |
| Quote token | USDC and USDT on each chain | Sulam shops take one of these (G4). |
| Standby fee (`premiumBps`) | 50 (0.5%) | Taken from the seller when an order opens. It goes to the judge, except that it returns to the seller when nothing is delivered, the seller refunds before delivery, no judge accepts, or the judge resigns or stays silent. |
| Case fee (`feeBps`) | 200 (2%) | Paid only when a dispute opens. |
| `feeFixed`, `feeMin` | 0, 0 | S3. Standby plus case fee stays under 3%. |
| Ruling window | 48 hours | Long enough to read the case, short enough for the buyer. |
| Judge silent (`lapseDefault`) | All of the amount to the buyer | A buyer never loses because a judge did not act. |
| Judge resigns | Full refund | The same reason. |
| Dues | None | The guild takes no share of its judges' fees. |

## 1. What this covenant covers

1. Order cases at Eravon venues for Sulam shops, under the offer's signed terms.
2. Conformance rulings on Sulam shops (section 7).
3. It does not cover a shop's acceptable-use decisions (Sulam G7), legal requests (G8), or cut-offs after the refund window (G9). A judge declines those.

## 2. What decides a case

In this order:

1. The offer's terms, as signed by the seller.
2. The Sulam guarantees those terms adopt.
3. This covenant.

Where the terms and this covenant differ, the terms decide, unless they ask the judge to break the law or this covenant's section 5.

## 3. Order cases

1. **A refund request inside the confirmation window** is ruled 100% to the buyer when the terms promise Sulam's refund guarantee (G5). The judge does not ask why, and needs no verifier report.
2. **A quality dispute inside the window**, under terms that do not promise a full refund, is ruled from a verifier's signed report on the nodes in the subscription:

   | What the report shows | Buyer's share |
   |---|---|
   | No node reachable, or every handshake fails | 100% |
   | More than half the nodes fail | 75% |
   | Some nodes fail, or speed is under half of what the plan states | 50% |
   | Minor faults the plan does not promise against | 25% |
   | The service works as the plan states | 0% |

3. **No delivery.** Eravon refunds the buyer itself when the delivery window passes. No ruling is needed.
4. A judge rules only on what the chain, the signed terms, signed files and verifier reports show. A claim nobody can show is not a finding.

## 4. Evidence and privacy

1. Rulings are public for good. A ruling never contains node addresses, subscription links, buyer IP addresses, wallet addresses beyond what the chain already shows, or traffic data.
2. Evidence sent to the judge stays encrypted to the judge's key. The judge keeps it only as long as the dossier rule in Galeed says, then destroys it.

## 5. Conflicts

1. A judge never sits on a case for a shop it runs, works for, or is paid by outside this guild, or for a shop run by another member of this guild. It resigns, and the resignation term gives the buyer a full refund.
2. A judge never sits on a case where it has a personal tie to either party: family, friendship, money owed either way, a shared business, or a dispute of its own. Knowing a party only through public work on Sulam or another project is not such a tie; the judge says so in the ruling. Where a tie exists, it resigns.
3. Eravon already leaves the seller's and the buyer's keys out of every draw.

## 6. Time and precedent

1. A judge rules within the ruling window. A judge who misses it is recorded as lapsed in the guild's review.
2. A judge follows the guild's earlier rulings on the same facts, or says in the ruling why not.

## 7. Conformance rulings

1. A conformance ruling judges a shop only against Sulam's published text: the audit checklist, the changeable settings (`release/changeable.toml`) and the release recorded in Zikaron.
2. Where that text does not settle a question, the ruling says so and asks for a public change to Sulam's text. The judge does not fill the gap with a reading of the authors' intent.
3. The result never depends on whether the shop names this guild or pays it.
4. The ruling uses the template in `RULING.md`, and the judge writes it as an annotation in its own Galeed ledger.
5. Sections 4 and 5 apply to conformance rulings too.

## 8. Changes to this covenant

1. A new version applies only to orders opened under offers that name it. Open cases keep the version they started with.
2. A new version makes sellers sign their offers again before new orders open. So the guild changes the covenant rarely, and announces a change on its website at least 30 days before publishing it, except to fix an error that harms buyers.
