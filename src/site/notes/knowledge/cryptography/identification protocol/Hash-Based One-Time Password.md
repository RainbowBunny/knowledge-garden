---
{"dg-publish":true,"permalink":"/knowledge/cryptography/identification-protocol/hash-based-one-time-password/","dg-note-properties":{"aliases":["HOTP","TOTP","Time-Based One-Time Password","HMAC-Based One-Time Password","One-Time Password"]}}
---

Reference:
- `[BS]` — D. Boneh, V. Shoup, _A Graduate Course in Applied Cryptography_, version 0.6, 2023, §18.5.1 (HOTP, Theorem 18.4), §18.5.1.1 (TOTP), §18.5.2 and §18.6 (limitations), pp. 735–738: https://toc.cryptobook.us/
- `[RFC4226]` — D. M'Raihi et al., _HOTP: An HMAC-Based One-Time Password Algorithm_, RFC 4226, IETF, 2005: https://www.rfc-editor.org/info/rfc4226 — title checked only.
- `[RFC6238]` — D. M'Raihi et al., _TOTP: Time-Based One-Time Password Algorithm_, RFC 6238, IETF, 2011: https://www.rfc-editor.org/info/rfc6238 — title checked only.

## Intuition

> [!intuition] Why
> A password that changes after every login is useless to an eavesdropper: the one it records has already been used. HOTP derives the $i$-th password from a shared PRF key and a counter, so the prover and the verifier compute the same sequence without talking to each other.
>
> The price is that the verifier holds the same key as the prover. Its $vk$ must stay secret, which is why HOTP is only weakly secure; [[knowledge/cryptography/identification protocol/scheme/S-Key Protocol\|S/Key]] removes that requirement.

## Scheme

Reference Name: $\mathsf{HOTP}$
Instantiates:: [[knowledge/cryptography/identification protocol/Identification Protocol\|Identification Protocol]]

> [!definition] Parameters
> - $N$: the counter range, a large integer such as $2^{128}$, so that the counter never wraps around in practice.
> - $k \in \mathcal K$: the shared key.
> - $i \in \mathbb Z_N$: the counter.

> [!definition] Building Blocks
> - $F$: a [[knowledge/cryptography/special function/pseudorandom function/Pseudorandom Function\|PRF]] defined over $(\mathcal K, \mathbb Z_N, \mathcal Y)$.

> [!scheme] Hash-Based One-Time Password
> - $(vk, sk) \leftarrow \mathsf{KeyGen}()$: (Randomized) Key-generation algorithm.
>     - **Input**: none.
>     - **Output**: $sk = (k, 0)$ and $vk = (k, 0)$.
>     - **Steps**:
>         1. Samples $k \xleftarrow{R} \mathcal K$.
>         2. Returns $sk = (k, 0)$ and $vk = (k, 0)$.
> - The protocol, between $P(sk = (k, i))$ and $V(vk = (k, i))$:
>     1. $P$ sends $r = F(k, i)$ to $V$, and sets $sk \leftarrow (k, i + 1)$.
>     2. $V$ outputs accept iff $r = F(k, i)$. If it accepts, it sets $vk \leftarrow (k, i + 1)$.
>
> `[BS §18.5.1]`

> [!remark] Notation in the literature
> - `[BS §18.5.1]` expands HOTP as *hash-based one-time password*; `[RFC4226]` is titled *HMAC-Based One-Time Password Algorithm*.
> - `[BS]` reports that implementations typically use HMAC-SHA256 as the PRF, truncated to six decimal digits.
> - The protocol is stateful, and both keys are secret ([[knowledge/cryptography/identification protocol/Identification Protocol#Syntax\|kinds of identification protocol]]).

## Property

### Correctness

> [!property] $\mathsf{HOTP}$ Correctness
> In every honest run, $P$ and $V$ hold the same counter $i$, so $V$ receives $F(k, i)$ and accepts, and both move to $i + 1$. *Not stated in `[BS]`; it follows from the description.*

## Security

> [!security] Weakly secure against eavesdropping
> **Scope**
> - $F$ a secure PRF over $(\mathcal K, \mathbb Z_N, \mathcal Y)$, with $N$ and $|\mathcal Y|$ super-poly.
>
> ---
> **Property**
> $\mathsf{HOTP}$ is [[knowledge/cryptography/identification protocol/Identification Protocol#Eavesdropping attacks\|weakly secure against eavesdropping]].
>
> Proof sketch `[BS]`: replacing $F$ by a random function $f : \mathbb Z_N \to \mathcal Y$ changes the adversary's success negligibly. Then an impersonation attempt succeeds with probability at most $1/|\mathcal Y|$, and since $N$ is large the counter does not wrap around.
>
> `[BS Thm 18.4]`

## Cryptanalysis

> [!attack] A stolen password stays valid until the next login
> The password changes only when the user logs in. If logins are monthly, each one-time password is valid for a month, and an attacker who obtains the current one can use it, or sell it, until then.
>
> `[BS §18.5.1]`

> [!attack] Stealing $vk$ breaks it
> The verifier stores the PRF key. An adversary who steals $vk$ undetected can compute every future password; this has happened in well-publicized cases.
>
> `[BS §18.5.2]`

> [!attack] Not secure against active attacks
> Posing as the verifier, an adversary obtains a fresh one-time password from the prover and uses it at the real verifier.
>
> `[BS §18.6]`

## Variant

### Time-based one-time password

> [!scheme] Time-Based One-Time Password
> $\mathsf{HOTP}$ with the counter driven by the clock: $i$ increases by one every 30 seconds, whether or not the user logs in.
> - The verifier computes $i$ from its own clock.
> - To absorb clock skew, it accepts any of $F(k, i - c), \dots, F(k, i + c)$ for a small $c$, such as $c = 5$.
> - Within that window of $2c + 1$ steps, it rejects passwords already used, which stops replays.
>
> No counter has to be typed or resynchronized, and each password is valid only briefly. The standard is `[RFC6238]`.
>
> `[BS §18.5.1.1]`

## Related

### Siblings
- [[knowledge/cryptography/identification protocol/scheme/S-Key Protocol\|S-Key Protocol]] — secure against eavesdropping with a public $vk$, for a bounded number of runs
- [[knowledge/cryptography/identification protocol/Password Protocols\|Password Protocols]] — the same one-message shape, with a fixed password
- [[knowledge/cryptography/identification protocol/Challenge-Response Identification\|Challenge-Response Identification]] — the next step, against active attacks

### Prerequisites
- [[knowledge/cryptography/identification protocol/Identification Protocol\|Identification Protocol]], [[knowledge/cryptography/special function/pseudorandom function/Pseudorandom Function\|Pseudorandom Function]]
