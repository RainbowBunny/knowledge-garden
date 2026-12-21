---
{"dg-publish":true,"permalink":"/knowledge/cryptography/identification-protocol/scheme/fiat-shamir-identification/","dg-note-properties":{"aliases":["Fiat-Shamir Identification Protocol","Fiat-Shamir Protocol","Feige-Fiat-Shamir Identification","Feige-Fiat-Shamir Protocol"]}}
---

Reference:
- `[HAC]` — A. J. Menezes, P. C. van Oorschot, S. A. Vanstone, _Handbook of Applied Cryptography_, CRC Press, 1996, Chapter 10, §10.4.1–10.4.2: Protocol 10.24, Note 10.25, Protocol 10.26, Notes 10.28–10.29, pp. 405–412: https://cacr.uwaterloo.ca/hac/about/chap10.pdf — §10.4 was read through a summarizer, not verbatim; check the wording before quoting.

## Intuition

> [!intuition] Why
> Squaring modulo $n = pq$ is easy; taking square roots is as hard as factoring $n$. Alice's public key is a square $v = s^2 \bmod n$, and she proves she knows the root $s$ without revealing it. She commits to a fresh random square $x = r^2$. On challenge $0$ she reveals $r$, showing that $x$ was honestly made; on challenge $1$ she reveals $r s$, a root of $x v$.
>
> An impostor can prepare an answer to either challenge, but not to both, since the two answers together give a root of $v$. So it is caught with probability $1/2$ in each round, and $t$ rounds leave it a chance of $2^{-t}$. Each single answer is a random-looking root of something the verifier could have produced itself, so the verifier learns nothing about $s$.

## Scheme

Reference Name: $\mathsf{FS}$
Instantiates:: [[knowledge/cryptography/identification protocol/Identification Protocol\|Identification Protocol]]

> [!scheme] Setting
> - A trusted center publishes $n = pq$ and keeps the primes $p$, $q$ secret.

> [!definition] Parameters
> - $t$: the number of rounds.
> - $s$: the prover's secret, coprime to $n$; $v = s^2 \bmod n$: its public key.
> - $r$: the prover's fresh randomness in each round; $x$: the **witness**, its commitment; $e$: the challenge; $y$: the response.

> [!scheme] Fiat-Shamir Identification
> - $(vk, sk) \leftarrow \mathsf{KeyGen}()$: (Randomized) Key-generation algorithm.
>     - **Input**: none, besides the public $n$.
>     - **Output**: $vk = v$ and $sk = s$.
>     - **Steps**:
>         1. Samples $s$ coprime to $n$.
>         2. Computes $v \leftarrow s^2 \bmod n$ and registers it with the center.
>         3. Returns $vk = v$ and $sk = s$.
> - The protocol, between $P(sk = s)$ and $V(vk = v)$, repeated $t$ times:
>     1. $P$ samples $r$, computes $x \leftarrow r^2 \bmod n$, and sends $x$.
>     2. $V$ samples $e \xleftarrow{R} \{0, 1\}$ and sends $e$.
>     3. $P$ computes $y \leftarrow r \cdot s^e \bmod n$ and sends $y$.
>     4. $V$ rejects if $y = 0$; otherwise the round passes iff $y^2 \equiv x \cdot v^e \pmod n$.
>
>     $V$ accepts iff all $t$ rounds pass.
>
> `[HAC Protocol 10.24]`

> [!remark] What each challenge tests
> - $e = 0$: $P$ reveals $r$, so $x$ is a square that $P$ knows a root of. This reveals nothing about $s$.
> - $e = 1$: $P$ reveals $r s$, which shows knowledge of a root of $x v$, and is evidence that $v$ is a square modulo $n$.
>
> `[HAC §10.4.2]`

## Property

### Correctness

> [!property] $\mathsf{FS}$ Correctness
> $y^2 = r^2 s^{2e} = x \cdot v^e \pmod n$. *Checked here from the steps.*

### A Σ-protocol with one-bit challenges

> [!remark] Special soundness *(own derivation)*
> If one witness $x$ has accepted answers $y_0$ for $e = 0$ and $y_1$ for $e = 1$, then $y_0^2 = x$ and $y_1^2 = x v$, so $(y_1 / y_0)^2 = v$: the quotient is a square root of $v$ — unless $y_0$ is not a unit, in which case $\gcd(y_0, n)$ is a factor of $n$. This is [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols#Special Soundness\|special soundness]] with challenge space $\{0, 1\}$, which is why one round is passed by guessing with probability $1/2$.

## Security

> [!security] Soundness — cheating probability $2^{-t}$
> **Scope**
> - $t$ rounds of the protocol; an impostor who does not know a square root of $v$.
>
> ---
> **Property**
> It passes each round with probability at most $1/2$, and all $t$ rounds with probability $2^{-t}$.
>
> The protocol is a proof of knowledge of $s$. Its security rests on the difficulty of extracting square roots modulo $n$, which is equivalent to factoring $n$ `[HAC §10.4.2, Note 10.28(ii)]`.
>
> `[HAC §10.4.2]`

> [!security] Zero knowledge
> The pairs $(x, y)$ that $P$ reveals could equally well be simulated by the verifier alone, so the protocol reveals nothing about $s$.
>
> `[HAC Note 10.25]`

> [!remark] Small challenges make simulation easy *(own remark)*
> A simulator can guess $e$ in advance, set $x = y^2 / v^e$ for a random $y$, and retry when the verifier asks the other challenge, which happens with probability $1/2$. This is why one-bit challenges give zero knowledge even against a cheating verifier, at the price of $t$ rounds; [[knowledge/cryptography/verifiable computing/proof system/interactive/scheme/Schnorr Protocol\|Schnorr Protocol]] takes a large challenge space instead and is only known to be honest-verifier zero knowledge.

## Variant

### Feige–Fiat–Shamir

> [!scheme] Feige-Fiat-Shamir Identification
> The center chooses $n = pq$ as before. Each prover holds $k$ secrets $s_1, \dots, s_k$ and sign bits $b_1, \dots, b_k$, and publishes
> $$v_j = (-1)^{b_j} (s_j^2)^{-1} \bmod n, \quad j = 1, \dots, k.$$
> In each round the challenge is a $k$-bit vector $(e_1, \dots, e_k)$, the response is $y = r \prod_j s_j^{e_j} \bmod n$, and the verifier checks that $z = y^2 \prod_j v_j^{e_j} \bmod n$ equals $\pm x$ and that $z \neq 0$.
>
> `[HAC Protocol 10.26]`

> [!security] Cheating probability $2^{-kt}$
> With $k$ secrets and $t$ rounds an impostor succeeds with probability $2^{-kt}$; `[HAC]` gives $k = 5$, $t = 4$ for $2^{-20}$. Running the rounds in parallel keeps security but loses the zero-knowledge property `[HAC Note 10.29]`.
>
> `[HAC Note 10.28]`

## Related

### Siblings
- [[knowledge/cryptography/identification protocol/scheme/Schnorr Identification\|Schnorr Identification]] — the discrete-log analogue, with one round and a large challenge space
- [[knowledge/cryptography/identification protocol/Identification from Sigma Protocols\|Identification from Sigma Protocols]] — the general construction this protocol is an instance of

### Constructions
- [[knowledge/cryptography/primitive/digital signatures/Fiat-Shamir Signature\|Fiat-Shamir Signature]] — the transform named after the same authors, which replaces the verifier's challenge by a hash

### Prerequisites
- [[knowledge/cryptography/identification protocol/Identification Protocol\|Identification Protocol]], [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols\|Sigma Protocols]]
