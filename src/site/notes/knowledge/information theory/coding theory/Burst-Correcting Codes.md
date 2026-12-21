---
{"dg-publish":true,"permalink":"/knowledge/information-theory/coding-theory/burst-correcting-codes/","dg-note-properties":{"status":"seed","aliases":["Burst-Correcting Code","Burst Error","b-Burst"]}}
---

Reference:
- `[talk]` — T. Etzion, "Combinatorial problems in coding theory during the AI era". Nothing here was checked against a paper yet.

## Intuition

> [!intuition] Why
> Errors on storage and communication channels often come in bursts: a scratch or a fade corrupts several consecutive symbols. A **$b$-burst** is an error pattern confined to $b$ consecutive positions. A code for bursts can be much shorter than one that corrects the same number of independent errors.

## To learn

The following is from the talk `[talk]`.
- **Perfect codes.** A linear $b$-burst-correcting code with redundancy $r$ is **perfect** when its $r \times n$ parity-check matrix $H$ obtains every nonzero vector of length $r$ exactly once as the syndrome of a burst.
- **Cyclic bound.** A cyclic $b$-burst-correcting code over $\mathbb F_q$ with redundancy $r$ has $n \leq (q^{r - b + 1} - 1)/(q - 1)$. Codes attaining it are called optimum, not perfect.
- **History:**
  - Abramson (1959): $b = 2$;
  - 1962: $b = 3, 4$;
  - 1968: all $b > 1$;
  - Abdel-Ghaffar (1988): any finite field;
  - acyclic codes.
- **Doubling.** Etzion (2001) turns a parity-check matrix of a binary $2$-burst-correcting code of even length $n$ and redundancy $r$ into one of length $4n$ and redundancy $r + 2$.

## Related

- [[knowledge/information theory/coding theory/Cyclic Codes\|Cyclic Codes]] — where the classical constructions live
- [[knowledge/information theory/coding theory/Coding Theory Bounds\|Coding Theory Bounds]]
