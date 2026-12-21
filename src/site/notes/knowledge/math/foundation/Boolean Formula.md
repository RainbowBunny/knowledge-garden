---
{"dg-publish":true,"permalink":"/knowledge/math/foundation/boolean-formula/","dg-note-properties":{}}
---

Reference:
- `[AB09]` — S. Arora, B. Barak, *Computational Complexity: A Modern Approach*, Cambridge University Press, 2009, §2.3.

## Definition

> [!definition] Boolean Formula
> A **Boolean formula** over the variables $u_1, \dots, u_n$ is built from the variables with the operators $\land$, $\lor$, $\neg$. An assignment $z \in \{0, 1\}^n$ **satisfies** $\varphi$ if $\varphi(z) = 1$, and $\varphi$ is **satisfiable** if some assignment satisfies it. `[AB09 §2.3]`

## Related

- [[knowledge/complexity/problem/logic/Satisfiability\|Satisfiability]] defines literals, clauses, CNF, and the decision problem SAT.
- [[knowledge/math/foundation/Quantified Boolean Formula\|Quantified Boolean Formula]] binds Boolean variables with quantifiers.
- [[knowledge/cryptography/verifiable computing/relation/arithmetization/Arithmetization of a Boolean formula\|Arithmetization of a Boolean formula]] translates the connectives into field operations.
