---
{"dg-publish":true,"permalink":"/knowledge/cryptography/verifiable-computing/relation/arithmetization/r1-cs-to-qap-reduction/","dg-note-properties":{"aliases":["QAP for R1CS","R1CS-to-QAP","R1CS to QAP"]}}
---

Reference:
- `[Gro16]` — J. Groth, _On the Size of Pairing-Based Non-interactive Arguments_, EUROCRYPT 2016, LNCS 9666; ePrint 2016/260, §2.3, pp. 9–11: https://eprint.iacr.org/2016/260
- `[ISW21]` — Y. Ishai, H. Su, D. J. Wu, _Shorter and Faster Post-Quantum Designated-Verifier zkSNARKs from Lattices_, ACM CCS 2021; ePrint 2021/977, §2: Definition 2.3, pp. 9–10: https://eprint.iacr.org/2021/977
- `[BCTV14]` — E. Ben-Sasson, A. Chiesa, E. Tromer, M. Virza, _Succinct Non-Interactive Zero Knowledge for a von Neumann Architecture_, USENIX Security 2014; extended version of 9 May 2015, ePrint 2013/879, §2.3: Definitions 2.2–2.3, Lemma 2.4 and its proof, Remark 2.5, pp. 8–9: https://eprint.iacr.org/2013/879
- Page numbers are from the extracted text of each PDF; check them against the typeset version you cite.

## Intuition

> [!intuition] Why
> Each R1CS constraint fixes, for every variable, three coefficients. Interpolating them across $N_g$ distinct points turns the coefficients of variable $j$ into three polynomials $A_j$, $B_j$, $C_j$, and the $N_g$ equations into the single statement that $A(X)B(X) - C(X)$ vanishes at all the points. The interpolation changes nothing but the packaging, so the two relations are the same.

## Syntax

> [!definition] Parameters
> - [[knowledge/cryptography/verifiable computing/relation/r1cs/Rank-1 Constraint Satisfiability\|Rank-1 Constraint Satisfiability]]: Import $(\mathbb F, n, N_g, N_w, \mathbf a_i, \mathbf b_i, \mathbf c_i)$; write $a_{i,j}$ for entry $j \in \{0, \dots, N_w\}$ of $\mathbf a_i$, with entry $0$ the coefficient of the constant $1$, and $b_{i,j}$, $c_{i,j}$ likewise.
> - $S = \{r_1, \dots, r_{N_g}\} \subseteq \mathbb F$: distinct public interpolation points, so $|\mathbb F| \geq N_g$.

> [!definition] R1CS to QAP Reduction
> Given an R1CS instance $\mathcal{CS} = (n, N_g, N_w, \{\mathbf a_i, \mathbf b_i, \mathbf c_i\}_{i \in [N_g]})$ over $\mathbb F$:
> 1. For $j = 0, \dots, N_w$, let $A_j$ be the [[knowledge/math/algebra/structures/polynomial/Lagrange Interpolation\|interpolating polynomial]] of degree at most $N_g - 1$ with $A_j(r_i) = a_{i,j}$ for every $i \in [N_g]$; define $B_j$ and $C_j$ from the $b_{i,j}$ and $c_{i,j}$ in the same way.
> 2. Let $Z(X) = Z_S(X) = \prod_{i=1}^{N_g} (X - r_i)$, the [[knowledge/math/algebra/structures/polynomial/Vanishing Polynomial\|vanishing polynomial]] of $S$.
> 3. Return the [[knowledge/cryptography/verifiable computing/relation/arithmetization/Quadratic Arithmetic Program\|QAP]] $(\vec A, \vec B, \vec C, Z)$, of size $N_w$ and degree $N_g$.
>
> `[Gro16 §2.3]`, there for $n$ equations with points $r_1, \dots, r_n$, $u_i(r_q) = u_{i,q}$ and $t(x) = \prod_q (x - r_q)$, following Gennaro, Gentry, Parno and Raykova and "assuming $\mathbb F$ is large enough".

> [!remark] Notation in the literature
> `[Gro16 §2.3]` writes $u_i, v_i, w_i$ for $A_j, B_j, C_j$, $t$ for $Z$, $n$ for the number of constraints and $m$ for the number of variables. A previous version of this note wrote $\alpha_i$ for the points and listed the polynomials as indexed by $i \in [N_g]$; they are indexed by the variables, $j \in \{0, \dots, N_w\}$.

## Property

### Correctness

> [!theorem] The reduction preserves the relation
> **Scope**
> - $\mathcal{CS}$ an R1CS instance and $(\vec A, \vec B, \vec C, Z)$ its image under the reduction.
> - $\mathbf x \in \mathbb F^n$, $\mathbf w \in \mathbb F^{N_w}$.
>
> ---
> **Property**
> $$(\mathbf x, \mathbf w) \in \mathcal R_{\mathcal{CS}} \iff (\mathbf x, \mathbf w) \in \mathcal R_{(\vec A, \vec B, \vec C, Z)}.$$

> [!intuition] Why
> Evaluating the combined polynomials at $r_i$ gives back the $i$-th constraint.

> [!proof] Proof
> Put $\mathbf z = (1, \mathbf w)$ and $A(X) = \sum_{j=0}^{N_w} z_j A_j(X)$, and $B$, $C$ likewise. By interpolation,
> $$A(r_i) = \langle \mathbf z, \mathbf a_i \rangle,$$
> $$B(r_i) = \langle \mathbf z, \mathbf b_i \rangle,$$
> $$C(r_i) = \langle \mathbf z, \mathbf c_i \rangle,$$
> so $P = AB - C$ satisfies $P(r_i) = \langle \mathbf z, \mathbf a_i \rangle \langle \mathbf z, \mathbf b_i \rangle - \langle \mathbf z, \mathbf c_i \rangle$. The $r_i$ are distinct, so $Z \mid P$ iff $P(r_i) = 0$ for all $i$ ([[knowledge/cryptography/verifiable computing/relation/arithmetization/Quadratic Arithmetic Program#Property\|Quadratic Arithmetic Program#Property]]), that is, iff every constraint of $\mathcal{CS}$ holds. Both relations also ask that $\mathbf x$ be the first $n$ entries of the assignment.
>
> `[Gro16 §2.3]` argues the same equivalence for its equations; the indexing to `[ISW21 Def 2.3]` and `[BCTV14 Def 2.3]` is this note's.

> [!remark] Non-degeneracy is not automatic `[BCTV14 Lemma 2.4, Remark 2.5]`
> `[BCTV14]` also asks that $A_0, \dots, A_n$ be linearly independent, so that a proof binds the statement, and its circuit-to-QAP map adds $n + 1$ constraints to ensure it. The plain reduction above does not guarantee this; a construction that needs it should add those constraints to the R1CS first.

## Related

### Constructions
- [[knowledge/cryptography/verifiable computing/proof system/oracle/scheme/QAP-based Linear PCP\|QAP-based Linear PCP]] — uses this QAP

### Prerequisites
- [[knowledge/cryptography/verifiable computing/relation/r1cs/Rank-1 Constraint Satisfiability\|Rank-1 Constraint Satisfiability]], [[knowledge/cryptography/verifiable computing/relation/arithmetization/Quadratic Arithmetic Program\|Quadratic Arithmetic Program]], [[knowledge/math/algebra/structures/polynomial/Lagrange Interpolation\|Lagrange Interpolation]], [[knowledge/math/algebra/structures/polynomial/Vanishing Polynomial\|Vanishing Polynomial]]
