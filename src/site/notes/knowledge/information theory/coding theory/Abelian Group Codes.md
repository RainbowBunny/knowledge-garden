---
{"dg-publish":true,"permalink":"/knowledge/information-theory/coding-theory/abelian-group-codes/","dg-note-properties":{"status":"seed","aliases":["Abelian Code","Abelian Codes","Group Code","Group Codes","Wozencraft Ensemble"]}}
---

Reference:
- `[GL23]` — V. Guruswami, S. Li, _A Deterministic Construction of a Large Distance Code from the Wozencraft Ensemble_, arXiv 2305.02484, 2023 (v3, 2025); DOI 10.1109/TIT.2024.3510698, abstract: https://arxiv.org/abs/2305.02484
- `[talk]` — X. Cao, "Constructions of ternary abelian group codes with large minimum distance". Claims tagged `[talk]` were not checked.

## Intuition

> [!intuition] Why
> Index the coordinates of a code by the elements of a finite abelian group $G$. A codeword is then an element $\sum_g a_g g$ of the [[knowledge/math/algebra/structures/ring/example/Group Algebra\|Group Algebra]] $\mathbb F_q[G]$, and a code invariant under the group action is an ideal. Cyclic codes are the case of a cyclic group *(own remark)*. Other groups give more room to find explicit codes whose rate and relative distance both stay bounded away from $0$.

## To learn

- **Explicit good codes.** The talk's history `[talk]`:
  - repetition codes have $d = n$ but rate tending to $0$;
  - the Gilbert–Varshamov bound shows that good codes exist;
  - Forney (1966) introduced concatenation;
  - Justesen (1972) gave explicit asymptotically good binary codes.
- **Wozencraft ensemble.** `[GL23]` deterministically finds rate-$1/2$ codes in the Wozencraft ensemble over any fixed $\mathbb F_q$ with distance $\Omega(\sqrt k)$, for message length $k$. The construction uses Sidon sets and the cyclic structure of $\mathbb F_{q^k}$. It needs $k + 1$ prime and $q$ a primitive root modulo $k + 1$; Artin's conjecture gives infinitely many such $k$. The talk dated this 2025 and wrote $d = O(\sqrt k)$ `[talk]`; the paper's bound is a lower bound.
- **From the talk** `[talk]`:
  - abelian group codes, defined as ideals of $\mathbb F_q[G]$;
  - distance bounds from characters;
  - an uncertainty principle on a binary space;
  - a construction from the set $\mathrm{Tr}(x^3) = 1$ in $\mathbb F_{2^m}$, decomposed along $\mathbb F_4$.
- **LCD codes.** The talk's note writes $\mathcal C \cup \mathcal C^\perp = \{0\}$; the condition is $\mathcal C \cap \mathcal C^\perp = \{0\}$. See [[knowledge/information theory/coding theory/Linear Code#Linear complementary dual codes\|Linear Code#Linear complementary dual codes]].
- **Check.** The talk says every element of $\mathbb F_{2^m}^*$ is a square and a cube `[talk]`. Squaring is a bijection in characteristic $2$. Cubing is a bijection only when $\gcd(3, 2^m - 1) = 1$, that is, when $m$ is odd *(own check)*.

## Related

- [[knowledge/information theory/coding theory/Cyclic Codes\|Cyclic Codes]], [[knowledge/information theory/coding theory/Linear Code\|Linear Code]], [[knowledge/math/algebra/structures/ring/example/Group Algebra\|Group Algebra]]
