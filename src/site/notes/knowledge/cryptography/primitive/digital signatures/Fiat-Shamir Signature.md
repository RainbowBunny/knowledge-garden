---
{"dg-publish":true,"permalink":"/knowledge/cryptography/primitive/digital-signatures/fiat-shamir-signature/","dg-note-properties":{"aliases":["Fiat-Shamir Signature Scheme","Fiat-Shamir Heuristic for Signatures","GQ Signature","Guillou-Quisquater Signature"]}}
---

Reference:
- `[BS]` — D. Boneh, V. Shoup, _A Graduate Course in Applied Cryptography_, version 0.6, 2023, §19.6.1 (Definition 19.7, Theorem 19.16, bound 19.21), §19.6.1.1 (the GQ signature scheme and its optimization), pp. 784–787: https://toc.cryptobook.us/
- `[BP02]` — M. Bellare, A. Palacio, _GQ and Schnorr Identification Schemes: Proofs of Security against Impersonation under Active and Concurrent Attacks_, CRYPTO 2002, §1.4: https://www.iacr.org/archive/crypto2002/24420162/24420162.pdf

## Intuition

> [!intuition] Why
> In a Σ-protocol the verifier contributes nothing but a random challenge. A hash of the message and the commitment can play that part: the signer cannot choose the challenge after seeing it, and the message is bound into it. The conversation then becomes a signature that anyone can check, and an identification protocol secure against eavesdropping becomes a signature scheme, in the random oracle model.

## Syntax

> [!definition] Parameters
> - $\mathcal R \subseteq \mathcal X \times \mathcal Y$: an [[knowledge/cryptography/verifiable computing/relation/Effective Relation\|Effective Relation]].
> - $\mathcal T$, $\mathcal C$, $\mathcal Z$: the spaces of commitments, challenges and responses, so conversations $(t, c, z)$ lie in $\mathcal T \times \mathcal C \times \mathcal Z$; $N := |\mathcal C|$.
> - $\mathcal M$: the message space.
> - $Q_{\mathrm s}$, $Q_{\mathrm{ro}}$: the adversary's numbers of signing and random-oracle queries.

> [!definition] Building Blocks
> - $(P, V)$: a [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols\|Σ-protocol]] for $\mathcal R$.
> - $\mathsf{KeyGen}$: a key generation algorithm for $\mathcal R$, see [[knowledge/cryptography/identification protocol/Identification from Sigma Protocols\|Identification from Sigma Protocols]].
> - $H : \mathcal M \times \mathcal T \to \mathcal C$: a [[knowledge/cryptography/special function/hash function/Hash Function\|Hash Function]], modeled as a [[knowledge/cryptography/assumptions/idealized models/Random Oracle Model\|random oracle]].

> [!definition] Fiat-Shamir Signature
> - $(pk, sk) \leftarrow \mathsf{KeyGen}()$: (Randomized) Key-generation algorithm — the key generator of the building blocks, with $pk = y$ and $sk = (x, y) \in \mathcal R$.
> - $\sigma \leftarrow \mathsf{Sign}(sk, m)$: (Randomized) Signing algorithm.
>     - **Input**: $sk = (x, y)$ and $m \in \mathcal M$.
>     - **Output**: $\sigma = (t, z) \in \mathcal T \times \mathcal Z$.
>     - **Steps**:
>         1. Starts the prover $P(x, y)$ and obtains a commitment $t$.
>         2. Computes $c \leftarrow H(m, t)$.
>         3. Gives $c$ to the prover and obtains a response $z$.
>         4. Returns $\sigma = (t, z)$.
> - $b \leftarrow \mathsf{Verify}(pk, m, \sigma)$: (Deterministic) Verification algorithm.
>     - **Input**: $pk = y$, $m \in \mathcal M$, $\sigma = (t, z)$.
>     - **Output**: $1$ (accept) or $0$ (reject).
>     - **Steps**:
>         1. Computes $c \leftarrow H(m, t)$.
>         2. Returns $1$ iff $(t, c, z)$ is an accepting conversation for $y$.
>
> `[BS §19.6.1]`. The general technique is due to Fiat and Shamir `[BS]`.

> [!remark] Notation in the literature
> - `[BS]` writes $(G, S, V)$.
> - The [[knowledge/cryptography/verifiable computing/compiler/Fiat-Shamir Transform\|Fiat-Shamir Transform]] for proofs hashes the statement with the commitment, $H(y, t)$; the signature hashes the message, $H(m, t)$.

## Property

### Correctness

> [!property] Correctness
> $\mathsf{Verify}$ recomputes the challenge $c = H(m, t)$ that $\mathsf{Sign}$ used, and $(t, c, z)$ is an honest conversation, hence accepting ([[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols#Syntax\|Sigma Protocols#Syntax]]).

## Security

Each building block carries a hypothesis: $(P, V)$ has unpredictable commitments ([[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols#Unpredictable commitments\|Sigma Protocols#Unpredictable commitments]]), $\mathcal I = (\mathsf{KeyGen}, P, V)$ is secure against eavesdropping, and $H$ is a random oracle.

> [!security] Unforgeable if the identification protocol resists eavesdropping
> **Scope**
> - $H$ a random oracle; $(P, V)$ with $\delta$-unpredictable commitments.
> - $\mathcal I = (\mathsf{KeyGen}, P, V)$ secure against eavesdropping.
> - $\mathcal A$ an adversary in the game of [[knowledge/cryptography/primitive/digital signatures/Digital Signature#Random-oracle version\|Digital Signature#Random-oracle version]], with at most $Q_{\mathrm s}$ signing and $Q_{\mathrm{ro}}$ random-oracle queries.
>
> ---
> **Property**
> There is a $(Q_{\mathrm{ro}} + 1)$-impersonation eavesdropping adversary $\mathcal B$ ([[knowledge/cryptography/identification protocol/Identification Protocol#Repeated impersonation\|Identification Protocol#Repeated impersonation]]), an elementary wrapper around $\mathcal A$, with
> $$\text{SIG}^{\mathrm{ro}}\text{adv}[\mathcal A, \mathcal S] \leq Q_{\mathrm s} (Q_{\mathrm s} + Q_{\mathrm{ro}} + 1)\, \delta + \text{rID2adv}[\mathcal B, \mathcal I, Q_{\mathrm{ro}} + 1].$$
>
> The proof is that of [[knowledge/cryptography/primitive/digital signatures/scheme/Schnorr Signature#Security\|the Schnorr case]], with $\delta$ in place of $1/q$ `[BS]`.
>
> `[BS Thm 19.16]`

> [!security] Down to one-way key generation
> **Scope**
> - As above, with $(P, V)$ special HVZK and with special soundness.
>
> ---
> **Property**
> There is an adversary $\mathcal B$ against $\mathsf{KeyGen}$ ([[knowledge/cryptography/identification protocol/Identification from Sigma Protocols#One-way key generation\|Identification from Sigma Protocols#One-way key generation]]), running about twice as long as $\mathcal A$, with
> $$\text{SIG}^{\mathrm{ro}}\text{adv}[\mathcal A, \mathcal S] \leq Q_{\mathrm s} (Q_{\mathrm s} + Q_{\mathrm{ro}} + 1)\, \delta + \frac{Q_{\mathrm{ro}} + 1}{N} + \sqrt{(Q_{\mathrm{ro}} + 1)\, \text{OWadv}[\mathcal B, \mathsf{KeyGen}]}.$$
>
> From [[knowledge/cryptography/identification protocol/Identification from Sigma Protocols#Direct and eavesdropping attacks\|the repeated-impersonation lemma]]. So a special HVZK Σ-protocol with special soundness, unpredictable commitments and a large challenge space, with a one-way key generator, gives a secure signature scheme when $H$ is a random oracle `[BS §19.6.1]`.
>
> `[BS (19.21)]`

> [!remark] Passive security is enough
> The signature proof needs only security of the identification protocol against passive (eavesdropping) attacks, so whether the protocol resists active attacks does not matter for the signature.
>
> `[BP02 §1.4]`

## Variant

### GQ signature

> [!scheme] GQ Signature
> The construction applied to the GQ Σ-protocol of [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols#A Sigma Protocol for RSA\|Sigma Protocols#A Sigma Protocol for RSA]]. An RSA modulus and exponent $(n, e)$, with $e$ a large prime, are a system parameter that many users may share; $H : \mathcal M \times \mathcal T \to \mathcal C$ with $\mathcal C \subseteq \{0, \dots, e - 1\}$.
> - $\mathsf{KeyGen}()$: samples $x \xleftarrow{R} \mathbb Z_n^*$, computes $y \leftarrow x^e$; returns $pk = y$, $sk = x$.
> - $\mathsf{Sign}(sk = x, m)$:
>     1. Samples $x_t \xleftarrow{R} \mathbb Z_n^*$.
>     2. Computes $y_t \leftarrow x_t^e$.
>     3. Computes $c \leftarrow H(m, y_t)$.
>     4. Computes $x_z \leftarrow x_t \cdot x^c$.
>     5. Returns $\sigma = (y_t, x_z)$.
> - $\mathsf{Verify}(pk = y, m, (y_t, x_z))$: computes $c \leftarrow H(m, y_t)$; returns $1$ iff $x_z^e = y_t \cdot y^c$.
>
> `[BS §19.6.1.1]`

> [!security] GQ signatures are secure under RSA, in the random oracle model
> GQ identification is secure against eavesdropping under the RSA assumption when the challenge space is large `[BS Ex 19.6]`, and the GQ Σ-protocol has $1/\phi(n)$-unpredictable commitments. Signing needs two exponentiations with exponents $e$ and $c$, both as short as 128 bits — much faster than RSA full-domain-hash signing, which suits weak devices such as a chip card.
>
> `[BS §19.6.1.1]`

### Short signatures

> [!scheme] Optimized signature
> Sign with $(c, z)$ instead of $(t, z)$, where $c = H(m, t)$ and the verifier recomputes $t$ from $(c, z)$ and $pk$. Forging the short form is equivalent to forging the original. `[BS]` shows it for Schnorr and GQ and says it applies to most instances, in its Exercise 19.19. For Schnorr see [[knowledge/cryptography/primitive/digital signatures/scheme/Schnorr Signature#Short signatures\|Schnorr Signature#Short signatures]].
>
> `[BS §19.2.3, §19.6.1.1]`

## Related

### Instantiations
- [[knowledge/cryptography/primitive/digital signatures/scheme/Schnorr Signature\|Schnorr Signature]] — from Schnorr's Σ-protocol

### Siblings
- [[knowledge/cryptography/verifiable computing/compiler/Fiat-Shamir Transform\|Fiat-Shamir Transform]] — the same hashing, for non-interactive proofs
- [[knowledge/cryptography/primitive/digital signatures/scheme/Lyubashevsky Signature\|Lyubashevsky Signature]] — a lattice signature with the same commit–challenge–response shape

### Prerequisites
- [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols\|Sigma Protocols]], [[knowledge/cryptography/identification protocol/Identification from Sigma Protocols\|Identification from Sigma Protocols]], [[knowledge/cryptography/primitive/digital signatures/Digital Signature\|Digital Signature]], [[knowledge/cryptography/assumptions/idealized models/Random Oracle Model\|Random Oracle Model]]
