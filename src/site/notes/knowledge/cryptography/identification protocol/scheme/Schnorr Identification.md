---
{"dg-publish":true,"dg-permalink":"knowledge/cryptography/identification-protocol/schnorr-identification/","permalink":"/knowledge/cryptography/identification-protocol/schnorr-identification/","dg-note-properties":{"aliases":["Schnorr's Identification Protocol","Schnorr Identification Protocol","Schnorr Identification Scheme"]}}
---

Reference:
- `[BS]` — D. Boneh, V. Shoup, _A Graduate Course in Applied Cryptography_, version 0.6, 2023, §19.1 (Theorem 19.1, Theorem 19.4, Theorem 19.5, the open question on active attacks), §19.2.2 (Lemma 19.8), §19.8.3–19.8.4 (Theorems 19.22–19.23), pp. 755–769, 792–795: https://toc.cryptobook.us/
- `[BP02]` — M. Bellare, A. Palacio, _GQ and Schnorr Identification Schemes: Proofs of Security against Impersonation under Active and Concurrent Attacks_, CRYPTO 2002, §1.3, §5 (Figure 4, the one-more discrete logarithm assumption, Theorem 2, Corollary 2): https://www.iacr.org/archive/crypto2002/24420162/24420162.pdf

## Intuition

> [!intuition] Why
> Alice's secret key is $\alpha$ and her public key is $u = g^\alpha$. Sending $\alpha$ would be the [[knowledge/cryptography/identification protocol/Password Protocols\|basic password protocol]] with $\alpha \mapsto g^\alpha$ as the one-way function: secure against direct attacks, broken by one eavesdropped run `[BS §19.1]`.
>
> Schnorr's protocol sends only an answer to a random challenge. An impostor who could answer two challenges would know $\alpha$, so impersonation is as hard as discrete log; and transcripts can be faked without $\alpha$, so recording runs teaches nothing.

## Scheme

Reference Name: $\mathcal I_{\mathrm{sch}}$
Instantiates:: [[knowledge/cryptography/identification protocol/Identification Protocol\|Identification Protocol]]

> [!scheme] Setting
> - $\mathbb G$: a [[knowledge/math/algebra/structures/group/special group/Cyclic Group\|Cyclic Group]] of prime order $q$ with generator $g$.
> - $\mathcal C \subseteq \mathbb Z_q$: the challenge space, of size $N$, super-poly for security.

> [!definition] Building Blocks
> - [[knowledge/cryptography/verifiable computing/proof system/interactive/scheme/Schnorr Protocol\|Schnorr Protocol]]: the Σ-protocol for $\{(\alpha, u) : g^\alpha = u\}$.

> [!scheme] Schnorr Identification
> - $(vk, sk) \leftarrow \mathsf{KeyGen}()$: (Randomized) Key-generation algorithm.
>     - **Input**: none.
>     - **Output**: $vk = u$ and $sk = \alpha$.
>     - **Steps**:
>         1. Samples $\alpha \xleftarrow{R} \mathbb Z_q$.
>         2. Computes $u \leftarrow g^\alpha$.
>         3. Returns $vk = u$ and $sk = \alpha$.
> - The protocol, between $P(sk = \alpha)$ and $V(vk = u)$ — [[knowledge/cryptography/verifiable computing/proof system/interactive/scheme/Schnorr Protocol#Scheme\|Schnorr's protocol]] for the statement $u$:
>     1. $P$ samples $\alpha_t \xleftarrow{R} \mathbb Z_q$, computes $u_t \leftarrow g^{\alpha_t}$, and sends $u_t$.
>     2. $V$ samples $c \xleftarrow{R} \mathcal C$ and sends $c$.
>     3. $P$ computes $\alpha_z \leftarrow \alpha_t + \alpha c \in \mathbb Z_q$ and sends $\alpha_z$.
>     4. $V$ outputs accept iff $g^{\alpha_z} = u_t \cdot u^c$.
>
> `[BS §19.1]`

> [!remark] Notation in the literature
> - `[BS §19.1]` writes $\mathcal I_{\mathrm{sch}} = (G, P, V)$.
> - `[BP02 §5, Fig 4]` takes $\mathbb G$ to be the subgroup of order $q$ of $\mathbb Z_p^*$ for a prime $q \mid p - 1$, writes $X = g^x$, $Y = g^y$, $z = y + cx$, and draws challenges from $\{0, 1\}^{l}$ with $2^l < q$.

## Property

### Correctness

> [!property] $\mathcal I_{\mathrm{sch}}$ Correctness
> Every honest run is accepting: [[knowledge/cryptography/verifiable computing/proof system/interactive/scheme/Schnorr Protocol#Completeness\|Schnorr Protocol#Completeness]] `[BS §19.1]`.

## Security

### Direct attacks

> [!security] Secure against direct attacks under DL
> **Scope**
> - The [[knowledge/cryptography/assumptions/Discrete-Logarithm Assumption\|DL assumption]] for $\mathbb G$; $N = |\mathcal C|$ super-poly.
> - $\mathcal A$ a [[knowledge/cryptography/identification protocol/Identification Protocol#Direct attacks\|direct-attack]] adversary, $\varepsilon := \text{ID1adv}[\mathcal A, \mathcal I_{\mathrm{sch}}]$.
>
> ---
> **Property**
> There is a DL adversary $\mathcal B$, running about twice as long as $\mathcal A$, with $\varepsilon' := \text{DLadv}[\mathcal B, \mathbb G]$:
> $$\varepsilon' \geq \varepsilon^2 - \varepsilon / N,$$
> $$\varepsilon \leq 1/N + \sqrt{\varepsilon'}.$$
>
> $\mathcal B$ is not an [[knowledge/cryptography/foundations/Elementary Wrapper\|elementary wrapper]] around $\mathcal A$: it runs $\mathcal A$ twice, and the reduction is loose, $\varepsilon' \approx \varepsilon^2$ `[BS §19.1]`.
>
> `[BS Thm 19.1]`

> [!proof] Proof — the reduction
> | | DL challenger | | $\mathcal B$ | | $\mathcal A$ |
> | --- | --- | --- | --- | --- | --- |
> | 1 | $\alpha \xleftarrow{R} \mathbb Z_q$<br>$u \leftarrow g^\alpha$ | $\xrightarrow{\ u\ }$ | uses $u$ as $vk$ | $\xrightarrow{\ u\ }$ | |
> | 2 | | | | $\xleftarrow{\ u_t\ }$ | sends a commitment $u_t$ |
> | 3 | | | $c \xleftarrow{R} \mathcal C$ | $\xrightarrow{\ c\ }$ | |
> | | | | | $\xleftarrow{\ \alpha_z\ }$ | answers $\alpha_z$ |
> | 4 | | | rewinds $\mathcal A$ to the end of row 2<br>$c' \xleftarrow{R} \mathcal C$ | $\xrightarrow{\ c'\ }$ | |
> | | | | | $\xleftarrow{\ \alpha_z'\ }$ | answers $\alpha_z'$ |
> | 5 | | $\xleftarrow{\ \hat\alpha\ }$ | $\hat\alpha \leftarrow (\alpha_z - \alpha_z') / (c - c')$ | | |
>
> - By the [[knowledge/cryptography/foundations/Rewinding Lemma\|Rewinding Lemma]] — with $Y = c$, $Y' = c'$, $X$ every other random choice, and $f = 1$ iff the conversation is accepting — both conversations accept and $c \neq c'$ with probability at least $\varepsilon^2 - \varepsilon / N$.
> - Then $\hat\alpha = \alpha$, by [[knowledge/cryptography/verifiable computing/proof system/interactive/scheme/Schnorr Protocol#Special soundness\|special soundness]]. That is the first line.
> - The second line follows as in [[knowledge/cryptography/foundations/Rewinding Lemma#Use in a reduction\|Rewinding Lemma#Use in a reduction]].
>
> Rewinding is possible only inside the proof, where $\mathcal B$ controls $\mathcal A$'s execution; an attacker cannot rewind the honest prover `[BS §19.1]`.
>
> `[BS proof of Thm 19.1]`

### Eavesdropping attacks

> [!security] HVZK
> $\mathcal I_{\mathrm{sch}}$ is [[knowledge/cryptography/identification protocol/Identification Protocol#Honest-verifier zero knowledge\|HVZK]]: on input $u$, the simulator samples $\alpha_z \xleftarrow{R} \mathbb Z_q$ and $c \xleftarrow{R} \mathcal C$, sets $u_t \leftarrow g^{\alpha_z} / u^c$, and outputs $(u_t, c, \alpha_z)$ — see [[knowledge/cryptography/verifiable computing/proof system/interactive/scheme/Schnorr Protocol#Special honest-verifier zero knowledge\|Schnorr Protocol#Special honest-verifier zero knowledge]].
>
> `[BS Thm 19.4]`

> [!security] Secure against eavesdropping under DL
> **Scope**
> - $\mathcal A$ an [[knowledge/cryptography/identification protocol/Identification Protocol#Eavesdropping attacks\|eavesdropping]] adversary.
>
> ---
> **Property**
> There is a direct-attack adversary $\mathcal B$, an elementary wrapper around $\mathcal A$, with
> $$\text{ID2adv}[\mathcal A, \mathcal I_{\mathrm{sch}}] = \text{ID1adv}[\mathcal B, \mathcal I_{\mathrm{sch}}].$$
> With the previous theorem, $\mathcal I_{\mathrm{sch}}$ is secure against eavesdropping under the DL assumption.
>
> `[BS Thm 19.5]`

> [!remark] Why simulation does not help an impostor
> Impersonating is hard knowing only $vk$, yet producing conversations is easy knowing only $vk$. The difference is the order: the impostor must send $u_t$ before it sees the verifier's $c$, while the simulator picks $c$ first and computes $u_t$ last.
>
> `[BS §19.1]`

### Repeated impersonation

> [!security] $r$ verifiers, with one rewinding
> **Scope**
> - $\mathcal A$ an [[knowledge/cryptography/identification protocol/Identification Protocol#Repeated impersonation\|$r$-impersonation eavesdropping]] adversary, $\varepsilon := \text{rID2adv}[\mathcal A, \mathcal I_{\mathrm{sch}}, r]$.
>
> ---
> **Property**
> There is a DL adversary $\mathcal B$, running about twice as long as $\mathcal A$, with $\varepsilon' := \text{DLadv}[\mathcal B, \mathbb G]$:
> $$\varepsilon' \geq \varepsilon^2 / r - \varepsilon / N,$$
> $$\varepsilon \leq r / N + \sqrt{r \varepsilon'}.$$
>
> $\mathcal B$ answers the transcript requests with the simulator and rewinds $\mathcal A$ at the verifier where it succeeded. Guessing the verifier first and then rewinding would give $\varepsilon \leq r/N + r \sqrt{\varepsilon'}$; doing both at once puts $r$ under the square root `[BS §19.2.2]`. This is the bound behind [[knowledge/cryptography/primitive/digital signatures/scheme/Schnorr Signature#Security\|Schnorr Signature#Security]].
>
> `[BS Lemma 19.8]`

### Active attacks

> [!security] Active attacks — open under DL, proved under one-more DL
> - `[BS §19.1]`: whether $\mathcal I_{\mathrm{sch}}$ is secure against [[knowledge/cryptography/identification protocol/Identification Protocol#Active attacks\|active attacks]] is open. No effective active attack is known, and no proof rules one out under the DL assumption.
> - `[BP02 Thm 2, Cor 2]` prove security against active and concurrent attacks if the **one-more discrete logarithm** problem is hard: given a discrete-log oracle and a challenge oracle that returns random group elements, output the logarithms of all $n$ challenges with fewer than $n$ oracle calls. With $l$-bit challenges, $2^l < q$, the impersonation advantage is at most $2^{-l} + \sqrt{\mathrm{Adv}^{\mathrm{omdl}}}$, and $l = \omega(\log k)$ makes it negligible.
> - One-more DL is a stronger assumption than DL, so the two statements agree.

> [!remark] Variants that resist active attacks under DL
> - The OR-proof construction of [[knowledge/cryptography/identification protocol/Identification from Sigma Protocols#Active attacks\|Identification from Sigma Protocols#Active attacks]], applied to Schnorr `[BS Thm 19.22]`.
> - Okamoto's identification protocol, with $u = g^\alpha h^\beta$ `[BS Thm 19.23]`.
>
> Both cost about twice as much as $\mathcal I_{\mathrm{sch}}$ `[BS §19.8.3]`.
>
> `[BS §19.8.3–19.8.4]`

## Related

### Constructions
- [[knowledge/cryptography/primitive/digital signatures/scheme/Schnorr Signature\|Schnorr Signature]] — the verifier replaced by a hash

### Siblings
- [[knowledge/cryptography/identification protocol/Password Protocols\|Password Protocols]] — sending $\alpha$ itself, with $\alpha \mapsto g^\alpha$ as the hash
- [[knowledge/cryptography/identification protocol/Challenge-Response Identification\|Challenge-Response Identification]] — active security from a signature scheme
- [[knowledge/cryptography/identification protocol/Identification from Sigma Protocols\|Identification from Sigma Protocols]] — the same construction for any Σ-protocol

### Prerequisites
- [[knowledge/cryptography/verifiable computing/proof system/interactive/scheme/Schnorr Protocol\|Schnorr Protocol]], [[knowledge/cryptography/identification protocol/Identification Protocol\|Identification Protocol]], [[knowledge/cryptography/assumptions/Discrete-Logarithm Assumption\|Discrete-Logarithm Assumption]], [[knowledge/cryptography/foundations/Rewinding Lemma\|Rewinding Lemma]]
