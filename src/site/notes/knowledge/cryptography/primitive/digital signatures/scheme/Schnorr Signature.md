---
{"dg-publish":true,"permalink":"/knowledge/cryptography/primitive/digital-signatures/scheme/schnorr-signature/","dg-note-properties":{"aliases":["Schnorr Signature Scheme","Schnorr's Signature Scheme"]}}
---

Reference:
- `[BS]` — D. Boneh, V. Shoup, _A Graduate Course in Applied Cryptography_, version 0.6, 2023, §19.2 (the scheme), §19.2.2 (Theorem 19.7, bounds 19.6 and 19.10, Figures 19.3–19.4), §19.2.3 (concrete parameters, the optimized variant), §19.3 (ECDSA, bad randomness, strong security), Exercise 19.1, pp. 762–771, 808: https://toc.cryptobook.us/
- `[BP02]` — M. Bellare, A. Palacio, _GQ and Schnorr Identification Schemes: Proofs of Security against Impersonation under Active and Concurrent Attacks_, CRYPTO 2002, §1.4: https://www.iacr.org/archive/crypto2002/24420162/24420162.pdf

## Intuition

> [!intuition] Why
> [[knowledge/cryptography/identification protocol/scheme/Schnorr Identification\|Schnorr Identification]] with the verifier replaced by a hash: the challenge is $c = H(m, u_t)$. The signer cannot choose $c$ after fixing $u_t$, so $c$ behaves like an honest verifier's random challenge, and hashing $m$ into it makes the conversation a statement about $m$ that anyone can check.
>
> Forging then means impersonating the prover, which is as hard as discrete log — in the random oracle model, and with a loose reduction.

## Scheme

Reference Name: $\mathcal S_{\mathrm{sch}}$
Instantiates:: [[knowledge/cryptography/primitive/digital signatures/Digital Signature\|Digital Signature]]

> [!scheme] Setting
> - $\mathbb G$: a [[knowledge/math/algebra/structures/group/special group/Cyclic Group\|Cyclic Group]] of prime order $q$ with generator $g$.
> - $\mathcal C \subseteq \mathbb Z_q$: the challenge space, of size $N$; $\mathcal M$: the message space.

> [!definition] Building Blocks
> - [[knowledge/cryptography/identification protocol/scheme/Schnorr Identification\|Schnorr Identification]] — its key generator and its conversations $(u_t, c, \alpha_z)$.
> - $H : \mathcal M \times \mathbb G \to \mathcal C$: a [[knowledge/cryptography/special function/hash function/Hash Function\|Hash Function]], modeled as a [[knowledge/cryptography/assumptions/idealized models/Random Oracle Model\|random oracle]].

> [!scheme] Schnorr Signature
> - $(pk, sk) \leftarrow \mathsf{KeyGen}()$: (Randomized) Key-generation algorithm.
>     - **Input**: none.
>     - **Output**: $pk = u$ and $sk = \alpha$.
>     - **Steps**:
>         1. Samples $\alpha \xleftarrow{R} \mathbb Z_q$.
>         2. Computes $u \leftarrow g^\alpha$.
>         3. Returns $pk = u$ and $sk = \alpha$.
> - $\sigma \leftarrow \mathsf{Sign}(sk, m)$: (Randomized) Signing algorithm.
>     - **Input**: $sk = \alpha$ and $m \in \mathcal M$.
>     - **Output**: $\sigma = (u_t, \alpha_z) \in \mathbb G \times \mathbb Z_q$.
>     - **Steps**:
>         1. Samples $\alpha_t \xleftarrow{R} \mathbb Z_q$.
>         2. Computes $u_t \leftarrow g^{\alpha_t}$.
>         3. Computes $c \leftarrow H(m, u_t)$.
>         4. Computes $\alpha_z \leftarrow \alpha_t + \alpha c$.
>         5. Returns $\sigma = (u_t, \alpha_z)$.
> - $b \leftarrow \mathsf{Verify}(pk, m, \sigma)$: (Deterministic) Verification algorithm.
>     - **Input**: $pk = u$, $m \in \mathcal M$ and $\sigma = (u_t, \alpha_z)$.
>     - **Output**: $1$ (accept) or $0$ (reject).
>     - **Steps**:
>         1. Computes $c \leftarrow H(m, u_t)$.
>         2. Returns $1$ iff $g^{\alpha_z} = u_t \cdot u^c$.
>
> `[BS §19.2]`

> [!remark] Notation in the literature
> - `[BS §19.2]` writes $\mathcal S_{\mathrm{sch}} = (G, S, V)$.
> - It is the [[knowledge/cryptography/primitive/digital signatures/Fiat-Shamir Signature\|Fiat-Shamir Signature]] of [[knowledge/cryptography/verifiable computing/proof system/interactive/scheme/Schnorr Protocol\|Schnorr's Σ-protocol]] `[BS §19.6.1]`.
> - The previous version of this note computed $u_t \leftarrow u^{\alpha_t}$; the book has $u_t \leftarrow g^{\alpha_t}$, which the verification equation needs.

## Property

### Correctness

> [!property] $\mathcal S_{\mathrm{sch}}$ Correctness
> $\mathsf{Verify}$ recomputes the $c$ that $\mathsf{Sign}$ used, and $(u_t, c, \alpha_z)$ is an honest conversation, so $g^{\alpha_z} = u_t \cdot u^c$ ([[knowledge/cryptography/verifiable computing/proof system/interactive/scheme/Schnorr Protocol#Completeness\|Schnorr Protocol#Completeness]]).

### Size

- Over the elliptic-curve group P256 with 128-bit challenges, each of $u_t$ and $\alpha_z$ takes 256 bits: a signature is about 512 bits `[BS §19.2.3]`.

## Security

> [!security] Unforgeable if Schnorr identification resists eavesdropping
> **Scope**
> - $H$ a random oracle.
> - $\mathcal A$ an adversary in the game of [[knowledge/cryptography/primitive/digital signatures/Digital Signature#Random-oracle version\|Digital Signature#Random-oracle version]], with at most $Q_{\mathrm s}$ signing and $Q_{\mathrm{ro}}$ random-oracle queries.
>
> ---
> **Property**
> There is a $(Q_{\mathrm{ro}} + 1)$-impersonation eavesdropping adversary $\mathcal B$ ([[knowledge/cryptography/identification protocol/Identification Protocol#Repeated impersonation\|Identification Protocol#Repeated impersonation]]), an elementary wrapper around $\mathcal A$, with
> $$\text{SIG}^{\mathrm{ro}}\text{adv}[\mathcal A, \mathcal S_{\mathrm{sch}}] \leq \frac{Q_{\mathrm s} (Q_{\mathrm s} + Q_{\mathrm{ro}} + 1)}{q} + \text{rID2adv}[\mathcal B, \mathcal I_{\mathrm{sch}}, Q_{\mathrm{ro}} + 1].$$
>
> `[BS Thm 19.7]`

> [!proof] Proof — idea
> - **Signing without $\alpha$.** $\mathcal B$ answers the $i$-th signing query with an eavesdropped conversation $(u_{ti}, c_i, \alpha_{zi})$ and programs $H(m_i, u_{ti}) := c_i$. This fails only if $H$ was already queried at $(m_i, u_{ti})$. Since $u_{ti}$ is uniform on $\mathbb G$, that has probability at most $(Q_{\mathrm s} + Q_{\mathrm{ro}} + 1)/q$ per query, hence the first term (Game 0 to Game 1).
> - **A forgery is an impersonation.** A forgery is on a message never signed, so its hash point is fresh, and the oracle's answer there acts as a verifier's random challenge. $\mathcal B$ does not know which oracle query the forgery will use, so it starts an impersonation attempt at each of them: $r = Q_{\mathrm{ro}} + 1$ verifiers.
>
> `[BS §19.2.2]`

> [!security] Down to discrete log
> **Scope**
> - As above; $\mathbb G$ with the [[knowledge/cryptography/assumptions/Discrete-Logarithm Assumption\|DL assumption]].
>
> ---
> **Property**
> There is a DL adversary $\mathcal B$, running about twice as long as $\mathcal A$, with
> $$\text{SIG}^{\mathrm{ro}}\text{adv}[\mathcal A, \mathcal S_{\mathrm{sch}}] \leq \frac{Q_{\mathrm s} (Q_{\mathrm s} + Q_{\mathrm{ro}} + 1)}{q} + \frac{Q_{\mathrm{ro}} + 1}{N} + \sqrt{(Q_{\mathrm{ro}} + 1)\, \text{DLadv}[\mathcal B, \mathbb G]}.$$
>
> This is $(19.10)$, from [[knowledge/cryptography/identification protocol/scheme/Schnorr Identification#Repeated impersonation\|Lemma 19.8]]. Chaining the guessing lemma with Theorems 19.5 and 19.1 instead gives $(19.6)$, with $(Q_{\mathrm{ro}} + 1)\sqrt{\text{DLadv}[\mathcal B, \mathbb G]}$ as the last term, which is much looser.
>
> `[BS (19.6), (19.10)]`

> [!remark] Strongly unforgeable
> `[BS]` states that Schnorr signatures are strongly secure ([[knowledge/cryptography/primitive/digital signatures/Digital Signature#Strong Unforgeability\|Digital Signature#Strong Unforgeability]]), leaving the proof to its Exercise 19.17; ECDSA is not.
>
> `[BS §19.3]`

> [!remark] Passive security is enough
> The proof needs Schnorr identification secure only against eavesdropping, so the open question about active attacks ([[knowledge/cryptography/identification protocol/scheme/Schnorr Identification#Active attacks\|Schnorr Identification#Active attacks]]) does not affect the signature.
>
> `[BP02 §1.4]`

## Cryptanalysis

> [!attack] Reusing $\alpha_t$ reveals the key
> Two signatures on $m \neq m'$ with the same $\alpha_t$ share $u_t$, and their challenges $c = H(m, u_t)$ and $c' = H(m', u_t)$ differ except with small probability. Subtracting $\alpha_z = \alpha_t + \alpha c$ and $\alpha_z' = \alpha_t + \alpha c'$ gives
> $$\alpha = (\alpha_z - \alpha_z') / (c - c').$$
> *Derived here.* `[BS §19.3]` describes the same failure for ECDSA — a fixed nonce broke the Sony PlayStation 3 — and says Schnorr suffers from it too.

> [!attack] Related $\alpha_t$ also reveal the key
> If a faulty signer chooses $\alpha_{t1} = a \alpha_{t0} + b$ for known $a, b \in \mathbb Z_q$, then two message–signature pairs and $pk$ give $sk$ with high probability.
>
> `[BS Ex 19.1]`

> [!remark] Deterministic signing
> The defence is to derive $\alpha_t$ deterministically from the key and the message with a secure PRF (`[BS]`'s Exercise 13.6), so that security does not depend on the signer's source of randomness.
>
> `[BS §19.2, §19.3]`

## Variant

### Short signatures

> [!scheme] Optimized Schnorr Signature
> A signature on $m$ is a pair $(c, \alpha_z)$ with
> $$c = H(m, u_t), \quad \text{where } u_t := g^{\alpha_z} / u^c.$$
> - $(u_t, \alpha_z) \mapsto (H(m, u_t), \alpha_z)$ turns a regular signature into an optimized one, and $(c, \alpha_z) \mapsto (g^{\alpha_z} / u^c, \alpha_z)$ turns it back, so forging either form is equally hard.
> - Storing $u^{-1}$ in the public key speeds up verification.
> - With 128-bit challenges over P256, a signature shrinks from about 512 to $128 + 256 = 384$ bits.
>
> `[BS §19.2.3]`

## Related

### Siblings
- [[knowledge/cryptography/primitive/digital signatures/Digital Signature Algorithm\|Digital Signature Algorithm]] — NIST chose a more ad hoc discrete-log scheme in 1991 because Schnorr's was patented; its elliptic-curve version is ECDSA `[BS §19.3]`
- [[knowledge/cryptography/primitive/digital signatures/scheme/ElGamal Signature\|ElGamal Signature]] — an earlier discrete-log signature; only a modified version has a security proof
- [[knowledge/cryptography/primitive/digital signatures/scheme/Lyubashevsky Signature\|Lyubashevsky Signature]] — the same shape over lattices

### Prerequisites
- [[knowledge/cryptography/identification protocol/scheme/Schnorr Identification\|Schnorr Identification]], [[knowledge/cryptography/primitive/digital signatures/Fiat-Shamir Signature\|Fiat-Shamir Signature]], [[knowledge/cryptography/primitive/digital signatures/Digital Signature\|Digital Signature]], [[knowledge/cryptography/assumptions/idealized models/Random Oracle Model\|Random Oracle Model]]
