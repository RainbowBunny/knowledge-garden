---
{"dg-publish":true,"dg-permalink":"knowledge/cryptography/identification-protocol/s-key-protocol/","permalink":"/knowledge/cryptography/identification-protocol/s-key-protocol/","dg-note-properties":{"aliases":["S/Key","S/Key Protocol","SKey"]}}
---

Reference:
- `[BS]` — D. Boneh, V. Shoup, _A Graduate Course in Applied Cryptography_, version 0.6, 2023, §18.5.2 (the S/key protocol, Figure 18.9, Theorem 18.5, Remark 18.1), §18.6 (active attacks), pp. 737–739: https://toc.cryptobook.us/

## Intuition

> [!intuition] Why
> The verifier of [[knowledge/cryptography/identification protocol/Hash-Based One-Time Password\|HOTP]] holds the prover's key, so stealing it breaks everything. S/Key publishes only the end of a hash chain, $H^{(n+1)}(k)$, and reveals the chain backwards, one link per login. Each password is a preimage of the previous one, so an eavesdropper who has seen $H^{(i)}(k)$ would have to invert $H$ to produce the next password, $H^{(i-1)}(k)$.
>
> The verifier stores only the last link it accepted, which can be public. The chain is finite, so a key pair serves $n$ logins.

## Scheme

Reference Name: $\mathsf{SKey}_n$
Instantiates:: [[knowledge/cryptography/identification protocol/Identification Protocol\|Identification Protocol]]

> [!definition] Parameters
> - $n$: the number of runs a key pair supports, poly-bounded, such as $10^6$.
> - $H^{(j)}$: the $j$-th iterate of $H$, so $H^{(j)}(x) = H(H(\cdots H(x) \cdots))$ with $j$ applications, and $H^{(0)}(x) = x$.

> [!definition] Building Blocks
> - $H : \mathcal X \to \mathcal X$: a function **one-way on $n$ iterates** — for every $j = 1, \dots, n$, given $H^{(j)}(k)$ for a random $k \in \mathcal X$, it is hard to find any preimage under $H$ `[BS §18.5.2]`. See [[knowledge/cryptography/special function/one-way function/One-Way Functions\|One-Way Functions]].

> [!scheme] S/Key Protocol
> - $(vk, sk) \leftarrow \mathsf{KeyGen}()$: (Randomized) Key-generation algorithm.
>     - **Input**: none.
>     - **Output**: $sk = (k, n)$ and $vk = H^{(n+1)}(k)$.
>     - **Steps**:
>         1. Samples $k \xleftarrow{R} \mathcal X$.
>         2. Returns $sk = (k, n)$ and $vk = H^{(n+1)}(k)$.
> - The protocol, between $P(sk = (k, i))$ and $V(vk)$:
>     1. $P$ sends $t = H^{(i)}(k)$ to $V$, and sets $sk \leftarrow (k, i - 1)$.
>     2. $V$ outputs accept iff $H(t) = vk$. If it accepts, it sets $vk \leftarrow t$.
>
> `[BS §18.5.2]`. The passwords are $H^{(n)}(k), H^{(n-1)}(k), \dots$, each used once; after $n$ runs a new key pair is needed.

## Property

### Correctness

> [!property] $\mathsf{SKey}_n$ Correctness
> Before the run with counter $i$, the verifier holds $vk = H^{(i+1)}(k)$. The prover sends $t = H^{(i)}(k)$, so $H(t) = vk$; the verifier accepts and stores $H^{(i)}(k)$, the key for the next run. *Not stated in `[BS]`; it follows from the description.*

## Security

> [!security] Secure against eavesdropping
> **Scope**
> - $H : \mathcal X \to \mathcal X$ one-way on $n$ iterates.
>
> ---
> **Property**
> $\mathsf{SKey}_n$ is [[knowledge/cryptography/identification protocol/Identification Protocol#Eavesdropping attacks\|secure against eavesdropping]], with a public $vk$.
>
> Proof sketch `[BS]`: since $vk$ is public, the adversary may be taken to eavesdrop $Q$ runs and then make one attempt. The reduction guesses $Q$, places its iterated one-way challenge at the matching position of the chain, and builds the $Q$ transcripts from it; a successful impersonation yields a preimage. If the adversary succeeds with probability $\varepsilon$, the reduction wins with probability $\varepsilon / n$.
>
> `[BS Thm 18.5]`

> [!remark] Hardening the chain
> - Against preprocessing attacks on $H$, key generation can choose a public salt and prepend it to every input of $H$.
> - Against an attack on iterated hashing from `[BS]`'s Exercise 14.18, use a different hash function at each step of the chain.
>
> `[BS Remark 18.1]`

> [!warning] One-way is not enough
> A one-way function need not be one-way on $n$ iterates, even for $n = 2$ (`[BS]`'s Exercise 14.16). Standard hash functions such as SHA256 are believed to be one-way on iterates for reasonable $n$ `[BS §18.5.2]`.

## Cryptanalysis

> [!attack] Not secure against active attacks
> Posing as the verifier, an adversary obtains the next link of the chain from the prover and uses it at the real verifier.
>
> `[BS §18.6]`

> [!remark] Long passwords
> For $H$ to be one-way, $\mathcal X$ must be large: $t$ needs at least 128 bits, which is at least 22 printable characters. That makes S/Key awkward as a password the user types, unlike the six digits of TOTP.
>
> `[BS §18.5.2]`

## Related

### Siblings
- [[knowledge/cryptography/identification protocol/Hash-Based One-Time Password\|Hash-Based One-Time Password]] — the same goal with a PRF; shorter passwords, but a secret $vk$
- [[knowledge/cryptography/primitive/digital signatures/Winternitz Signature\|Winternitz Signature]] — hash chains used for signatures

### Prerequisites
- [[knowledge/cryptography/identification protocol/Identification Protocol\|Identification Protocol]], [[knowledge/cryptography/special function/one-way function/One-Way Functions\|One-Way Functions]]
