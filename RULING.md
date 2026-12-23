# Nayotake — Ruling template

English | [中文](RULING.zh.md)

Every audit result and deviation ruling the guild publishes uses this text, in this order. The deciding judge writes it as an annotation entry in its own Galeed ledger (`annotation`), signed and anchored on chain.

A field that does not apply says "none". A field is never left out.

## Template

```markdown
## Ruling <guild's running number>

Kind: audit result | deviation ruling
Date tested: <YYYY-MM-DD, UTC>
Date ruled: <YYYY-MM-DD, UTC>

### The shop
Chain: <Base | OP Mainnet | Ethereum mainnet | Sepolia>
Seller address: <0x…>
Names Nayotake as an order judge: yes, since <date> | no

### Tested against
Sulam release: <version>, recorded in Zikaron as <record id>
Checklist: <wiki page and its version or commit>

### Findings
1. <What was tested.> <What was found.>
   Evidence: <verifier report hash, signed by verifier 0x…>
   Judged against: <checklist item | changeable.toml key | recorded file>
   Finding: meets the text | breaks the text | the text does not settle this
2. …

Full test report: sha256 <hash>. It is kept by the guild and shown to a judge or another guild on request. It is not published, because it lists node addresses.

### Result
Level: <1 | 2>, <kept | not reached | lost>
Reasoning: <plain sentences: why each finding leads to this result>
Gaps in Sulam's text: none | <what the text does not settle, and the public change asked for>

### Who decided
Judge: <0x…, Galeed judge seat>
Verifiers: <0x…, 0x…>
Judge's ties to the shop's operator: none known | public work only: <what, e.g. issues on Sulam>

### Notes
Nayotake is run by SakuraRainn, one of Sulam's authors. This result has no more weight than one from any other guild.
Anyone can repeat this test from Sulam's checklist. A second opinion from another guild is welcome; if it differs, this guild will say so next to this ruling.
```

## Rules for filling it in

1. Never write node addresses, subscription links, buyer addresses or traffic data anywhere in the ruling.
2. Every finding names the published Sulam text it is judged against. A finding with no such text is "the text does not settle this".
3. Use only Sulam's level names. Never write "safe", "trusted", "official" or "no logs".
4. A failed result is published like a passed one.
5. A published ruling is never changed. A correction is a new ruling that names the one it corrects.
6. Under "Who decided", say how the judge knows the shop's operator. A personal tie never appears there: a judge with one does not rule ([Covenant: Conflicts](COVENANT.md#5-conflicts)).
