---
{"dg-publish":true,"permalink":"/knowledge/cryptography/identification-protocol/identification-from-sigma-protocols/","dg-note-properties":{"aliases":["Sigma Identification","Identification from a Sigma Protocol","One-Way Key Generation","Key Generation Algorithm for a Relation"]}}
---

Reference:
- `[BS]` — D. Boneh, V. Shoup, _A Graduate Course in Applied Cryptography_, version 0.6, 2023, §19.6 (Attack Game 19.2, Definition 19.6, Examples 19.4–19.6, Theorems 19.14–19.15), §19.6.1 (Lemma 19.17), §19.8.3 (Theorem 19.22), §19.8.4 (Theorem 19.23), pp. 782–795: https://toc.cryptobook.us/

## Intuition

> [!intuition] Why
> The proof that [[knowledge/cryptography/identification protocol/scheme/Schnorr Identification\|Schnorr Identification]] is secure uses only two facts about Schnorr's protocol — two answers to one commitment give the secret, and conversations can be simulated without it — and one fact about the keys: computing the secret from the public key is hard. Any Σ-protocol with the first two, paired with a key generator that has the third, gives an identification protocol secure against eavesdropping, with the same proof.

## Syntax

> [!definition] Parameters
> - $\mathcal R \subseteq \mathcal X \times \mathcal Y$: an [[knowledge/cryptography/verifiable computing/relation/Effective Relation\|Effective Relation]]; $y \in \mathcal Y$ a statement, $x \in \mathcal X$ a witness.
> - $\mathcal C$: the challenge space of the Σ-protocol, of size $N$.
> - $(pk, sk) = (y, (x, y))$: a key pair, with $(x, y) \in \mathcal R$.

> [!definition] Building Blocks
> - $(P, V)$: a [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols\|Σ-protocol]] for $\mathcal R$.
> - $\mathsf{KeyGen}$: a key generation algorithm for $\mathcal R$ — a probabilistic algorithm that outputs $pk = y$ and $sk = (x, y)$ for some $(x, y) \in \mathcal R$ `[BS §19.6]`.

> [!definition] Identification from Sigma Protocols
> $\mathcal I = (\mathsf{KeyGen}, P, V)$: the prover runs $P(x, y)$ on its secret key, the verifier runs $V(y)$ on the public key, and the verifier's output is $V$'s.
>
> `[BS §19.6]`

## Property

### Correctness

> [!property] Correctness
> $\mathsf{KeyGen}$ outputs $(x, y) \in \mathcal R$, and the Σ-protocol's verifier always accepts an honest prover on such a pair ([[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols#Syntax\|Sigma Protocols#Syntax]]).

## Security

### One-way key generation

> [!definition] Parameters
> - $\mathsf{KeyGen}$: a key generation algorithm for $\mathcal R$.
> - $\mathcal A$: an efficient [[knowledge/cryptography/foundations/Adversary\|adversary]], one stateful machine.
> - $\hat x \in \mathcal X$: its output.

> [!definition] One-Way Key Generation
> ### Scope
> A key generation algorithm $\mathsf{KeyGen}$ for $\mathcal R$ and an efficient adversary $\mathcal A$.
>
> ---
> ### Condition
> - **Access** — $\mathcal A$ gets the public key $y$, never $sk$.
> - **Promise** — none.
> - **Quantifier** — $\forall$ efficient $\mathcal A$.
> - **Adaptivity** — none: one message each way.
>
> ---
> ### Experiment
> A search game with one branch; row 3 checks the winning condition. `[BS Attack Game 19.2]`
>
> | | challenger $\mathcal C$ | | adversary $\mathcal A$ |
> | --- | --- | --- | --- |
> | 1 | $(pk, sk) \xleftarrow{R} \mathsf{KeyGen}()$, with $pk = y$ | $\xrightarrow{\ y\ }$ | |
> | 2 | | $\xleftarrow{\ \hat x\ }$ | outputs $\hat x \in \mathcal X$ |
> | 3 | checks whether $(\hat x, y) \in \mathcal R$ | | |
>
> **Goal** — $\mathcal A$ wins iff:
> - $(\hat x, y) \in \mathcal R$: any witness for $y$, not necessarily the one in $sk$.
>
> ---
> ### Property
> $$\text{OWadv}[\mathcal A, \mathsf{KeyGen}] = \Pr[\mathcal A \text{ wins}].$$
> - $\mathsf{KeyGen}$ is **one-way** if $\text{OWadv}[\mathcal A, \mathsf{KeyGen}]$ is negligible for every efficient $\mathcal A$ `[BS Def 19.6]`.

> [!example] One-way key generators
> - Schnorr: $\alpha \xleftarrow{R} \mathbb Z_q$, $u \leftarrow g^\alpha$, $pk = u$, $sk = (\alpha, u)$; one-way under the [[knowledge/cryptography/assumptions/Discrete-Logarithm Assumption\|DL assumption]] `[BS Ex 19.4]`.
> - GQ, with the RSA modulus and exponent $(n, e)$ as a system parameter: $x \xleftarrow{R} \mathbb Z_n^*$, $y \leftarrow x^e$, $pk = y$, $sk = (x, y)$; one-way under the RSA assumption `[BS Ex 19.5]`.

### Direct and eavesdropping attacks

> [!security] Special soundness and one-wayness give security against direct attacks
> **Scope**
> - $(P, V)$ with special soundness and a large challenge space; $\mathsf{KeyGen}$ one-way.
> - $\mathcal A$ a [[knowledge/cryptography/identification protocol/Identification Protocol#Direct attacks\|direct-attack]] adversary, $\varepsilon := \text{ID1adv}[\mathcal A, \mathcal I]$.
>
> ---
> **Property**
> There is an adversary $\mathcal B$ against $\mathsf{KeyGen}$, running about twice as long as $\mathcal A$, with $\varepsilon' := \text{OWadv}[\mathcal B, \mathsf{KeyGen}]$:
> $$\varepsilon' \geq \varepsilon^2 - \varepsilon / N,$$
> $$\varepsilon \leq 1/N + \sqrt{\varepsilon'}.$$
>
> The proof of [[knowledge/cryptography/identification protocol/scheme/Schnorr Identification#Direct attacks\|the Schnorr case]], with the witness extractor of special soundness in place of the discrete-log computation: rewind $\mathcal A$ after its commitment, get two accepting conversations with different challenges ([[knowledge/cryptography/foundations/Rewinding Lemma\|Rewinding Lemma]]), extract.
>
> `[BS Thm 19.14]`

> [!security] Special HVZK gives security against eavesdropping
> **Scope**
> - $\mathcal I$ secure against direct attacks; $(P, V)$ special HVZK.
> - $\mathcal A$ an [[knowledge/cryptography/identification protocol/Identification Protocol#Eavesdropping attacks\|eavesdropping]] adversary.
>
> ---
> **Property**
> There is a direct-attack adversary $\mathcal B$, an elementary wrapper around $\mathcal A$, with
> $$\text{ID2adv}[\mathcal A, \mathcal I] = \text{ID1adv}[\mathcal B, \mathcal I].$$
>
> [[knowledge/cryptography/identification protocol/Identification Protocol#Honest-verifier zero knowledge\|HVZK lifts direct security to eavesdropping]], with the special-HVZK simulator run on a random challenge.
>
> `[BS Thm 19.15]`

> [!security] Repeated impersonation
> **Scope**
> - $(P, V)$ special HVZK with special soundness.
> - $\mathcal A$ an [[knowledge/cryptography/identification protocol/Identification Protocol#Repeated impersonation\|$r$-impersonation eavesdropping]] adversary, $\varepsilon := \text{rID2adv}[\mathcal A, \mathcal I, r]$.
>
> ---
> **Property**
> There is an adversary $\mathcal B$ against $\mathsf{KeyGen}$, running about twice as long as $\mathcal A$, with $\varepsilon' := \text{OWadv}[\mathcal B, \mathsf{KeyGen}]$:
> $$\varepsilon' \geq \varepsilon^2 / r - \varepsilon / N,$$
> $$\varepsilon \leq r / N + \sqrt{r \varepsilon'}.$$
>
> This is the bound the [[knowledge/cryptography/primitive/digital signatures/Fiat-Shamir Signature\|Fiat-Shamir Signature]] proof uses.
>
> `[BS Lemma 19.17]`

### Active attacks

> [!remark] Active security needs more
> The construction above is only proved secure against eavesdropping. Two ways to active security under the same assumptions:
> - **OR-proof of two keys** `[BS Thm 19.22]`: for a special HVZK Σ-protocol with special soundness and challenge space $\{0, 1\}^n$, and a one-way $\mathsf{KeyGen}$, generate two statements $(y_0, y_1)$ but keep the witness of only one, chosen at random, and prove "I know a witness for $y_0$ or for $y_1$" with the [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols#OR composition\|OR composition]]. The result is secure against active attacks, at about twice the cost.
> - **Okamoto's identification protocol** `[BS Thm 19.23]`: [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols#Okamoto's Protocol for Representations\|Okamoto's protocol]] with $u = g^\alpha h^\beta$, for a uniformly generated system parameter $h$, is secure against active attacks under the DL assumption.
>
> `[BS §19.8.3–19.8.4]`

## Related

### Instantiations
- [[knowledge/cryptography/identification protocol/scheme/Schnorr Identification\|Schnorr Identification]] — the Schnorr Σ-protocol with $u = g^\alpha$
- GQ identification — the GQ protocol of [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols\|Sigma Protocols]], secure against eavesdropping under the RSA assumption `[BS Ex 19.6]`

### Constructions
- [[knowledge/cryptography/primitive/digital signatures/Fiat-Shamir Signature\|Fiat-Shamir Signature]] — replace the verifier by a hash

### Prerequisites
- [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols\|Sigma Protocols]], [[knowledge/cryptography/identification protocol/Identification Protocol\|Identification Protocol]], [[knowledge/cryptography/foundations/Rewinding Lemma\|Rewinding Lemma]]
