---
{"dg-publish":true,"permalink":"/knowledge/cryptography/foundations/rewinding-lemma/","dg-note-properties":{"aliases":["Rewinding","Reset Lemma"]}}
---

Reference:
- `[BS]` — D. Boneh, V. Shoup, _A Graduate Course in Applied Cryptography_, version 0.6, 2023, §19.1: Lemma 19.2 and its use in the proof of Theorem 19.1, pp. 757–760: https://toc.cryptobook.us/
- `[BP02]` — M. Bellare, A. Palacio, _GQ and Schnorr Identification Schemes: Proofs of Security against Impersonation under Active and Concurrent Attacks_, CRYPTO 2002, §3, Lemma 1 (the Reset Lemma): https://www.iacr.org/archive/crypto2002/24420162/24420162.pdf

## Intuition

> [!intuition] Why
> A cheating prover that answers a random challenge with probability $\varepsilon$ is, in a proof, a program we control. Run it to its commitment, ask a challenge, then rewind it to just after the commitment and ask a second, independent challenge. If it succeeds on a fraction of challenges for each commitment, it succeeds twice with probability about $\varepsilon^2$.
>
> Two accepting answers to different challenges for one commitment are exactly what special soundness turns into a secret key. This is how security reductions extract a secret from an impersonator — and why they are loose, losing a square.

## Definition

> [!theorem] Rewinding Lemma — two independent challenges both succeed with probability at least $\varepsilon^2 - \varepsilon / N$
> ### Scope
> - $S$, $T$: finite non-empty sets; $f : S \times T \to \{0, 1\}$.
> - $X$, $Y$, $Y'$: mutually independent random variables, $X$ with values in $S$, and $Y$, $Y'$ uniform on $T$.
> - $\varepsilon := \Pr[f(X, Y) = 1]$; $N := |T|$.
>
> ---
> ### Property
> $$\Pr[f(X, Y) = 1 \wedge f(X, Y') = 1 \wedge Y \neq Y'] \geq \varepsilon^2 - \varepsilon / N.$$
>
> `[BS Lemma 19.2]`

> [!proof] Proof
> - Put $g(s) := \Pr[f(s, Y) = 1]$. By independence and total probability, $E[g(X)] = \varepsilon$.
> - Fix $s$, and let $N_s$ be the number of $t \in T$ with $f(s, t) = 1$, so $g(s) = N_s / N$. There are $N_s$ choices of $Y$ with $f(s, Y) = 1$, and for each at least $N_s - 1$ choices of $Y' \neq Y$ with $f(s, Y') = 1$. So the event holds for $s$ with probability at least $N_s (N_s - 1) / N^2 = g(s)^2 - g(s) / N$.
> - Averaging over $X$: the probability is at least $E[g(X)^2] - E[g(X)] / N \geq E[g(X)]^2 - \varepsilon / N = \varepsilon^2 - \varepsilon / N$, using $E[Z^2] \geq E[Z]^2$, a case of Jensen's inequality.
>
> `[BS]`

## Property

### Use in a reduction

> [!remark] What $X$, $Y$ and $f$ are
> - $Y$ and $Y'$: the two challenges.
> - $X$: every other random choice — the adversary's coins, the key, the challenger's coins — and with them the commitment.
> - $f$: $1$ iff the resulting conversation is accepting.
>
> The lemma then bounds the probability of two accepting conversations with the same commitment and different challenges. The reduction that does this runs the adversary twice, so it is not an [[knowledge/cryptography/foundations/Elementary Wrapper\|elementary wrapper]].
>
> `[BS proof of Thm 19.1]`

> [!remark] Solving for $\varepsilon$
> From $\varepsilon' \geq \varepsilon^2 - \varepsilon / N$ it follows that $\varepsilon \leq 1 / N + \sqrt{\varepsilon'}$. If $\varepsilon > 1/N$, then
> $$(\varepsilon - 1/N)^2 = \varepsilon^2 - 2\varepsilon/N + 1/N^2 \leq \varepsilon^2 - \varepsilon / N \leq \varepsilon',$$
> and otherwise the bound holds trivially.
>
> `[BS proof of Thm 19.1]`

> [!remark] Notation in the literature
> `[BP02 Lemma 1]` states the same fact solved for the acceptance probability, as the **Reset Lemma**: $\mathrm{acc} \leq 1 / |\mathrm{ChSet}| + \sqrt{\mathrm{res}}$, where $\mathrm{res}$ is the probability that resetting yields two accepting conversations with the same commitment and different challenges. Its proof also uses Jensen's inequality.

## Related

### Constructions
- [[knowledge/cryptography/identification protocol/scheme/Schnorr Identification\|Schnorr Identification]] — secure against direct attacks under the discrete log assumption
- [[knowledge/cryptography/identification protocol/Identification from Sigma Protocols\|Identification from Sigma Protocols]] — the same argument for any Σ-protocol with special soundness
- [[knowledge/cryptography/primitive/digital signatures/scheme/Schnorr Signature\|Schnorr Signature]] — combined with guessing the random-oracle query

### Siblings
- [[knowledge/cryptography/foundations/Elementary Wrapper\|Elementary Wrapper]] — the kind of reduction a rewinding argument is not

### Prerequisites
- [[knowledge/cryptography/verifiable computing/proof system/interactive/Sigma Protocols\|Sigma Protocols]] — special soundness, which turns the two conversations into a witness
