---
{"dg-publish":true,"permalink":"/knowledge/cryptography/primitive/functional-encryption/decentralized-functional-encryption/","dg-note-properties":{"aliases":["Decentralized FE","Multi-Client Functional Encryption","MCFE","Decentralized Multi-Client Functional Encryption","DMCFE","Dynamic Decentralized Functional Encryption","DDFE","Verifiable DMCFE"]}}
---

Reference:
- `[CDG+18]` — J. Chotard, E. Dufour-Sans, R. Gay, D. H. Phan, D. Pointcheval, _Decentralized Multi-Client Functional Encryption for Inner Product_, ASIACRYPT 2018; ePrint 2017/989, abstract only (the PDF could not be read): https://eprint.iacr.org/2017/989
- `[CDSG+20]` — J. Chotard, E. Dufour-Sans, R. Gay, D. H. Phan, D. Pointcheval, _Dynamic Decentralized Functional Encryption_, CRYPTO 2020; ePrint 2020/197, §1–3, Definition 1: https://eprint.iacr.org/2020/197
- `[NPP23]` — D. D. Nguyen, D. H. Phan, D. Pointcheval, _Verifiable Decentralized Multi-Client Functional Encryption for Inner Product_, ASIACRYPT 2023; ePrint 2023/268, §1, §3.2, §4 (Definition 8), §5, §6: https://eprint.iacr.org/2023/268
- `[NPS24]` — K. Nguyen, D. Pointcheval, R. Schädlich, _Decentralized Multi-Client Functional Encryption with Strong Security_, IACR Communications in Cryptology 1(2), 2024, abstract: https://cic.iacr.org/p/1/2/3
- `[NPS25]` — K. Nguyen, D. Pointcheval, R. Schädlich, _Dynamic Decentralized Functional Encryption: Generic Constructions with Strong Security_, PKC 2025; ePrint 2025/290, §1, §2.4–2.5 (Definitions 4, 6, 7), Table 1: https://eprint.iacr.org/2025/290
- `[HPP20]` — C. Hébant, D. H. Phan, D. Pointcheval, _Linearly-Homomorphic Signatures and Scalable Mix-Nets_, PKC 2020; ePrint 2019/547 — title checked only: https://eprint.iacr.org/2019/547
- `[talk]` — a talk titled _Decentralized Cryptography through Functional Encryption_, speaker not recorded. It also cites Chaum 1981 (mix-nets) and Kiayias–Yung 2002 (self-tallying elections), not opened here. Claims tagged `[talk]` were not found in the papers read.
- The papers were read through a summarizer — abstracts, introductions and parts of the technical sections — not verbatim; check the wording before quoting.

## Intuition

> [!intuition] Why
> Several hospitals want joint statistics on their patients without pooling the data. Public-key encryption is all or nothing: the cloud learns nothing, or everything. [[knowledge/cryptography/primitive/functional encryption/Functional Encryption\|Functional Encryption]] lets a key holder learn one function of the data, such as a weighted sum, and nothing else `[talk]`.
>
> With many data owners, one authority holding the master key becomes the party everyone must trust. Decentralized FE removes it: each client encrypts its own input under its own key, the clients jointly produce the functional keys, and only ciphertexts made under the same **label** — typically a time period — combine. The dynamic version also lets anyone join at any time, by publishing a public key `[CDSG+20]`.

## Definition

> [!definition] Multi-Client Functional Encryption
> Several clients each encrypt one input under a label; a functional key evaluates a function on the inputs of all clients, but only on ciphertexts with the same label, typically a timestamp. A **trusted authority** holds the master key and issues functional keys.
>
> As described in `[CDSG+20 §1]`, after Goldwasser et al. 2014 and Gordon et al. 2013. Without labels, any ciphertexts may be combined; that is multi-input FE.

> [!definition] Decentralized Multi-Client Functional Encryption
> Multi-client FE without the authority: each client holds its own secret key, encrypts non-interactively, and produces a **share** of each functional key; the shares combine into the key. Interaction is needed only at setup.
>
> `[CDG+18]`, which builds it for inner products, adaptively secure against corrupted clients, in the random oracle model. `[CDSG+20 §1]` notes that its setup is interactive and adding clients is not easy.

> [!definition] Dynamic Decentralized Functional Encryption
> A DDFE scheme has five algorithms `[CDSG+20 Def 1]`:
> - $\mathsf{Setup}$: public parameters.
> - $\mathsf{KeyGen}$: run by each user alone. A user **joins** by publishing its public key; there is no trusted party and no interactive setup.
> - $\mathsf{Encrypt}(\mathrm{sk}, m)$: the message carries the set of senders and a label $\ell$.
> - $\mathsf{DKeyGen}(\mathrm{sk}, k)$: a user's share of a functional key.
> - $\mathsf{Decrypt}$: from lists of key shares and ciphertexts; the value is revealed only when every sender in the set has encrypted under the same label.
>
> It subsumes multi-input, multi-client and ad hoc multi-input FE `[CDSG+20]`.

> [!remark] Notation in the literature
> `[NPS25 Def 4]` splits setup into a global $\mathsf{GSetup}$ and a local $\mathsf{LSetup}$ run by each user, calls the key-share algorithm $\mathsf{KeyGen}$, and tags both messages and keys. It treats DMCFE as the special case where the set of users is fixed by an interactive setup `[NPS25 §2.5]`.

## Property

### The dimensions

| dimension | values | where |
| --- | --- | --- |
| functionality | inner product; attribute-weighted sums with access control; all-or-nothing encapsulation; sum | `[CDSG+20 §1]`, `[NPS25 Defs 6–7]` |
| function privacy | standard, where the key vector is public; **function hiding**, where it is private and only the key tag is public | `[NPS25 Def 6]` |
| setup | interactive (DMCFE) or non-interactive (DDFE) | `[CDG+18]`, `[CDSG+20]` |
| participation | static set of clients, or dynamic join | `[CDSG+20]`, `[NPS25 §2.5]` |
| security | selective or adaptive; standard model or random oracle | `[NPS25 Table 1]` |

### Building blocks

> [!remark] Single-input FE plus a zero-sum sharing
> The talk's takeaway: an FE scheme for one input, plus a pseudorandom sharing of zero among the clients, gives decentralized FE for joint functions `[talk]`. In `[CDSG+20 §1]`, inner-product DDFE is built from all-or-nothing encapsulation, a decentralized sum, single-input inner-product FE and a PRF.

> [!remark] Why the shares sum to zero *(own reading of )*
> In the one-time decentralized sum of `[NPP23]`, client $i$ masks its input with $\prod_{j > i} T_j^{t_i} \prod_{j < i} T_j^{-t_i}$, where $T_j = g^{t_j}$. The exponents form the matrix $M_{ij} = \operatorname{sign}(j - i)\, t_i t_j$, the Hadamard product of an anti-symmetric sign matrix with the symmetric matrix $t t^\top$. That product is anti-symmetric — $(A \circ S)^\top = A^\top \circ S^\top = -(A \circ S)$ — so its entries sum to zero and the masks cancel in the product of all ciphertexts. The talk states the Hadamard fact in the dynamic setting `[talk]`.
>
> `[NPP23 §3.2]`

## Variant

### Verifiable DMCFE

> [!definition] Verifiability
> The threat: a malicious client sends a fake input or a dishonest key share and makes the joint result meaningless. Verifiability is computational, and the adversary, controlling corrupted clients, wins if
> - both verifications pass but no valid tuple of inputs explains the decrypted value; or
> - a verification fails and blames an honest client.
>
> Valid inputs are those satisfying a predicate, here a range.
>
> `[NPP23 §1, §4 Def 8]`

> [!scheme] The added checks
> - $\mathsf{VerifyCT}$: checks each client's proof that its ciphertext is well formed, with its input in a range; outputs $1$, or $0$ and the failing clients.
> - $\mathsf{VerifyDK}$: checks that each key coordinate $y_i$ lies in $[0, 2^m - 1]$, then each key share's Σ-protocol proof; outputs $1$, or $0$ and the failing clients.
>
> A general NIZK for a PRF evaluation would be very expensive, so the construction removes the PRF and uses [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols\|Sigma Protocols]] and range proofs instead `[NPP23 §1.1, §3.1]`.
>
> `[NPP23 §4–5]`

> [!remark] Combine-then-Descend
> The one-time decentralized sum works in a class group with a subgroup in which discrete logarithms are easy. Each client sends $f^{x_i}$ times its mask; the product of all ciphertexts is $f^{\sum x_i}$ — combine — and the discrete logarithm in the easy subgroup recovers $\sum x_i$ — descend. This gives constant-size proofs and no limit on the size of the sum. The one-time scheme is extended to many labels by encrypting key shares with the DMCFE of `[CDG+18]` `[NPP23 §5.2]`.
>
> `[NPP23 §1, §3.2]`

> [!security] Assumptions
> The verifiable DMCFE is statically secure under SXDH, on [[knowledge/math/algebra/structures/elliptic curve/Bilinear Pairings\|pairing]] groups, and HSM, on class groups, and verifiable in the random oracle model.
>
> `[NPP23 §5]`

### Dynamic, adaptive and function hiding

> [!security] Generic compilers
> A compiler from DMCFE to DDFE gives:
> - the first adaptively secure DDFE for inner products, under SXDH in the random oracle model;
> - the first DDFE for inner products from LWE, in the standard model;
> - function-hiding DDFE for inner products, adaptively secure with a bounded number of repeated key tags, from `[NPS24]`.
>
> A second compiler gives the first DDFE for attribute-weighted sums with access control, for polynomially many function tags and a constant number of users per evaluation. All earlier DDFE schemes were selectively secure, used pairing assumptions and had no access control.
>
> `[NPS25 §1, Table 1]`

> [!remark] Differences between the sources
> - `[CDSG+20 §1]` states its inner-product DDFE is selectively secure under DDH in the random oracle model; `[NPS25 Table 1]` lists it under SXDH.
> - The talk attributes the updatable zero-sharing behind function-hiding DDFE to "AGT21" and names a "statistical injection lemma" for adaptive security `[talk]`. `[NPS25]` cites a function-hiding MCFE by Agrawal, Goyal and Tomida, lifted to DDFE, but neither name was found in the parts read.

## Example

> [!example] Tallying votes
> Decentralized FE for sums fits elections: each voter encrypts a ballot under the election label and only the tally is revealed. The talk relates it to mix-nets (Chaum 1981), self-tallying elections (Kiayias–Yung 2002) with offline mix-nets, and verifiability from linearly homomorphic signatures `[HPP20]`, with two properties for the tags: tag unlinkability (security) and tag-binding unforgeability (soundness).
>
> `[talk]`

> [!question] Open problems
> From the talk `[talk]`:
> - verifiable and dynamic decentralized FE;
> - preserving adaptive security for attribute-weighted-sum DDFE;
> - improvements to OMIX;
> - decentralized FE for quadratic functions;
> - post-quantum function-hiding inner-product FE;
> - applications of FE inside other primitives.
>
> From `[NPP23 §6.3]`: security beyond the static model for verifiable DMCFE, dynamic join, and the cost of verification for function-hiding DMCFE.

## Related

### Siblings
- [[knowledge/cryptography/primitive/functional encryption/Functional Encryption\|Functional Encryption]] — the single-authority, single-input form
- [[knowledge/cryptography/primitive/functional encryption/Inner-Product Functional Encryption\|Inner-Product Functional Encryption]] — the functionality almost every scheme here computes
- [[knowledge/cryptography/secure computation/Secure Multi-party Computation\|Secure Multi-party Computation]] — what decentralized FE avoids running at setup or per key

### Prerequisites
- [[knowledge/cryptography/primitive/functional encryption/Functional Encryption\|Functional Encryption]], [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols\|Sigma Protocols]], [[knowledge/math/algebra/structures/elliptic curve/Bilinear Pairings\|Bilinear Pairings]]
