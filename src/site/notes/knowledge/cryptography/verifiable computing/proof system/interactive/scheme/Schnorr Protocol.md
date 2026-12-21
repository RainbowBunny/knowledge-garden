---
{"dg-publish":true,"permalink":"/knowledge/cryptography/verifiable-computing/proof-system/interactive/scheme/schnorr-protocol/","dg-note-properties":{"aliases":["Schnorr's Sigma Protocol","Schnorr Sigma Protocol","Schnorr Proof of Knowledge"]}}
---

Reference:
- `[BS]` — D. Boneh, V. Shoup, _A Graduate Course in Applied Cryptography_, version 0.6, 2023, §19.1 (Figure 19.1, the proof idea of Theorem 19.1, Theorem 19.4, small challenge spaces), §19.2.2 (proof of Theorem 19.7), §19.4 (Examples 19.1–19.3), pp. 755–774: https://toc.cryptobook.us/
- `[Dam10]` — I. Damgård, _On Σ-protocols_, lecture notes, Cryptologic Protocol Theory, Aarhus University, 2010, v2, §1 (Schnorr's protocol), §2 (Definition 1), §3 (Theorem 1): https://users-cs.au.dk/~ivan/Sigma.pdf

## Intuition

> [!intuition] Why
> The prover knows $\alpha = \log_g u$ and wants to show it without revealing it. She commits to a random exponent by sending $u_t = g^{\alpha_t}$, and the verifier's random challenge $c$ forces the answer $\alpha_z = \alpha_t + \alpha c$. One answer reveals nothing, since $\alpha_t$ masks $\alpha$; answers to two different challenges for the same commitment give $\alpha$. So whoever can answer more than one challenge knows $\alpha$.
>
> It is the simplest Σ-protocol: [[knowledge/cryptography/identification protocol/scheme/Schnorr Identification\|Schnorr Identification]] adds a key generator, and [[knowledge/cryptography/primitive/digital signatures/scheme/Schnorr Signature\|Schnorr Signature]] replaces the verifier by a hash.

## Scheme

Reference Name: $\mathsf{Schnorr}$
Instantiates:: [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols\|Sigma Protocols]]

> [!scheme] Setting
> - $\mathbb G$: a [[knowledge/math/algebra/structures/group/special group/Cyclic Group\|Cyclic Group]] of prime order $q$ with generator $g$, a system parameter known to everyone.
> - $\mathcal R = \{(\alpha, u) \in \mathbb Z_q \times \mathbb G : g^\alpha = u\}$: an [[knowledge/cryptography/verifiable computing/relation/Effective Relation\|Effective Relation]] whose statements are group elements and whose witnesses are their [[knowledge/complexity/problem/group/Discrete Logarithm Problem\|discrete logarithms]]. Every statement has exactly one witness.
>
> `[BS Ex 19.1]`

> [!definition] Parties
> - Prover $P$: holds $(\alpha, u) \in \mathcal R$.
> - Verifier $V$: holds $u$.

> [!definition] Parameters
> - $\mathcal C \subseteq \mathbb Z_q$: the challenge space, of size $N$.
> - $\alpha_t \in \mathbb Z_q$: the prover's fresh randomness.

> [!scheme] Schnorr Protocol
> $$\begin{array}{lcl}
> \textbf{Prover } P(\alpha, u) & & \textbf{Verifier } V(u) \\[4pt]
> \alpha_t \xleftarrow{R} \mathbb Z_q & & \\[4pt]
> u_t \leftarrow g^{\alpha_t} & \xrightarrow{\ u_t\ } & \\[4pt]
> & \xleftarrow{\ c\ } & c \xleftarrow{R} \mathcal C \\[4pt]
> \alpha_z \leftarrow \alpha_t + \alpha c \in \mathbb Z_q & \xrightarrow{\ \alpha_z\ } & g^{\alpha_z} \stackrel{?}{=} u_t \cdot u^c
> \end{array}$$
> The verifier accepts iff the check holds. A conversation $(u_t, c, \alpha_z) \in \mathbb G \times \mathcal C \times \mathbb Z_q$ is **accepting for $u$** iff $g^{\alpha_z} = u_t \cdot u^c$.
>
> `[BS §19.1, Fig 19.1]`

> [!remark] Notation in the literature
> | source | messages | statement, witness | challenge |
> | --- | --- | --- | --- |
> | `[BS §19.1]` | $u_t$, $c$, $\alpha_z$ | $u = g^\alpha$ | $c \in \mathcal C \subseteq \mathbb Z_q$ |
> | `[Dam10 §1]` | $a$, $e$, $z$ | $h = g^w$, in the subgroup of order $q$ of $\mathbb Z_p^*$, $q \mid p - 1$ | $e \in \{0, \dots, 2^t - 1\}$ with $2^t < q$ |
>
> - `[Dam10 §1]`'s verifier also checks that $p$ and $q$ are prime and that $g$ and $h$ have order $q$; when the parameters are fixed this is done once.
> - `[BS Ex 19.1]` notes that the prover uses only $\alpha$, not the statement $u$.
> - The previous version of this note wrote the statement as $x = g^h$; the relation is $u = g^\alpha$, in Damgård's letters $h = g^w$.

## Property

### Completeness

> [!property] $\mathsf{Schnorr}$ Completeness
> If $u_t = g^{\alpha_t}$ and $\alpha_z = \alpha_t + \alpha c$, then
> $$g^{\alpha_z} = g^{\alpha_t + \alpha c} = g^{\alpha_t} \cdot (g^\alpha)^c = u_t \cdot u^c.$$
>
> `[BS §19.1]`

### Unpredictable commitments

> [!property] $1/q$-unpredictable commitments
> $u_t = g^{\alpha_t}$ is uniform on $\mathbb G$, so any fixed $\hat u$ is hit with probability $1/q$ ([[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols#Unpredictable commitments\|Sigma Protocols#Unpredictable commitments]]). The proof of `[BS Thm 19.7]` uses this.

## Security

### Special soundness

> [!security] Special soundness — two challenges give the discrete logarithm
> **Scope**
> - $u \in \mathbb G$, and two accepting conversations $(u_t, c, \alpha_z)$ and $(u_t, c', \alpha_z')$ for $u$ with $c \neq c'$.
>
> ---
> **Property**
> The witness extractor outputs
> $$\alpha = \Delta\alpha / \Delta c \in \mathbb Z_q, \quad \text{where } \Delta\alpha := \alpha_z - \alpha_z' \text{ and } \Delta c := c - c',$$
> and then $g^\alpha = u$.
>
> Dividing the two checks cancels $u_t$: $g^{\Delta\alpha} = u^{\Delta c}$. Since $\Delta c \neq 0$ and $q$ is prime, $1/\Delta c$ exists in $\mathbb Z_q$, and raising both sides to it gives $g^{\Delta\alpha / \Delta c} = u$ `[BS §19.1]`. This is [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols#Special Soundness\|special soundness]].
>
> `[BS Ex 19.2]` `[Dam10 §1]`

> [!remark] A proof of knowledge
> With a large challenge space, a prover that makes the verifier accept with non-negligible probability can be rewound to two accepting conversations ([[knowledge/cryptography/foundations/Rewinding Lemma\|Rewinding Lemma]]), from which the extractor computes $\alpha$: it "knows" $\alpha$ `[BS §19.4.1]`. `[Dam10 Thm 1]` makes this precise: a Σ-protocol with $t$-bit challenges is a proof of knowledge with knowledge error $2^{-t}$.

### Special honest-verifier zero knowledge

> [!security] Special HVZK — accepting conversations without $\alpha$
> **Scope**
> - $u \in \mathbb G$ and a challenge $c \in \mathcal C$.
>
> ---
> **Property**
> The simulator $\mathsf{Sim}(u, c)$ samples $\alpha_z \xleftarrow{R} \mathbb Z_q$, computes $u_t \leftarrow g^{\alpha_z} / u^c$, and outputs $(u_t, \alpha_z)$.
> $(u_t, c, \alpha_z)$ is always accepting, and for $c \xleftarrow{R} \mathcal C$ it has the distribution of a real conversation.
>
> In a real conversation, $c$ and $\alpha_z$ are independent and uniform on $\mathcal C$ and $\mathbb Z_q$, because $\alpha_t$ is uniform, and $u_t$ is determined by them through the check. The simulator samples the same triple in reverse order. This is [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols#Special Honest Verifier Zero Knowledge\|special HVZK]].
>
> `[BS Thm 19.4, Ex 19.3]` `[Dam10 §1]`

> [!warning] Honest verifier only
> The simulator chooses the challenge itself. A cheating verifier may choose $c$ depending on $u_t$, and since the challenge space must be exponentially large, a simulator cannot guess $c$ in advance and rewind. Schnorr's protocol is not known to be zero knowledge against arbitrary verifiers.
>
> `[Dam10 §1]`

> [!warning] Small challenge spaces are insecure
> A cheating prover can run the simulator on a guessed challenge $c$, send its $u_t$, and answer with its $\alpha_z$ when the verifier happens to pick $c$: success probability $1/N$. So $N$ must be super-poly.
>
> `[BS §19.1]`

## Related

### Constructions
- [[knowledge/cryptography/identification protocol/scheme/Schnorr Identification\|Schnorr Identification]] — with the key generator $\alpha \xleftarrow{R} \mathbb Z_q$, $u \leftarrow g^\alpha$
- [[knowledge/cryptography/primitive/digital signatures/scheme/Schnorr Signature\|Schnorr Signature]] — its [[knowledge/cryptography/primitive/digital signatures/Fiat-Shamir Signature\|Fiat-Shamir Signature]]
- [[knowledge/cryptography/verifiable computing/compiler/Fiat-Shamir Transform\|Fiat-Shamir Transform]] — a non-interactive proof of knowledge of a discrete logarithm

### Siblings
- The other Σ-protocols of [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols\|Sigma Protocols]]: Okamoto's, Chaum–Pedersen, GQ; the generic linear protocol has Schnorr as the case $u = g^x$

### Prerequisites
- [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols\|Sigma Protocols]], [[knowledge/complexity/problem/group/Discrete Logarithm Problem\|Discrete Logarithm Problem]], [[knowledge/math/algebra/structures/group/special group/Cyclic Group\|Cyclic Group]]
