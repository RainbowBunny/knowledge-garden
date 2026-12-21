---
{"dg-publish":true,"permalink":"/knowledge/information-theory/coding-theory/perfect-codes-in-the-johnson-scheme/","dg-note-properties":{"status":"seed","aliases":["Johnson Scheme","Johnson Graph","Delsarte's Conjecture","Perfect Constant-Weight Code"]}}
---

Reference:
- `[EZZ26]` — T. Etzion, X. Zhang, W. Zhong, _There Are No Nontrivial Perfect Codes in the Johnson Scheme_, arXiv 2609.23128, 2026 (v5), abstract: https://arxiv.org/abs/2609.23128
- `[talk]` — T. Etzion, "Combinatorial problems in coding theory during the AI era". Claims tagged `[talk]` were not checked.

## Intuition

> [!intuition] Why
> The **Johnson scheme** $J(n, w)$ is the set of binary words of length $n$ and weight $w$, equivalently the $w$-subsets of an $n$-set. A code in it is **$e$-perfect** if the balls of radius $e$ around the codewords partition $J(n, w)$. In the Hamming space perfect codes exist — Hamming and Golay codes — so it is natural to ask whether the Johnson scheme has any. Delsarte conjectured in 1973 that it has no nontrivial ones.

## To learn

- **Status.** `[EZZ26]` proves Delsarte's conjecture. The method:
  - bound the design strength of a perfect code;
  - show that the ball size divides a gcd of binomial coefficients;
  - use Lloyd polynomials, estimates on primes and linear forms in logarithms to exclude every radius except $1$ and $2$;
  - handle radii $1$ and $2$ by further arithmetic.
- **Distance.** The Johnson distance is half the Hamming distance. An $e$-perfect code has minimum Johnson distance $2e + 1$, so minimum Hamming distance $4e + 2$ `[talk]`. *Own check*: two words of equal weight differ in an even number of positions.
- **History in the talk** `[talk]`:
  - Lloyd's theorem for the Johnson scheme: Biggs 1973, Bannai 1977;
  - Delsarte's code–anticode bound: an $e$-perfect code needs $n \leq (w - 1)(2e + 1)/e$;
  - Martin 1992: completely regular subsets;
  - Etzion 1996: excluded radii using Steiner systems embedded in a putative perfect code;
  - Etzion and Schwartz 2004: excluded radii using strength and number theory;
  - Gordon 2006: no $1$-perfect codes for $n \leq 2^{250}$;
  - Silberstein 2007: improved Roos's bound for $1$-perfect codes.

## Related

- [[knowledge/math/combinatorics/Combinatorial Design\|Combinatorial Design]] — the designs carried by perfect codes
- [[knowledge/information theory/coding theory/Coding Theory Bounds\|Coding Theory Bounds]], [[knowledge/information theory/coding theory/code/Hamming Codes\|Hamming Codes]], [[knowledge/information theory/coding theory/code/Golay Codes\|Golay Codes]] — perfect codes in the Hamming space
