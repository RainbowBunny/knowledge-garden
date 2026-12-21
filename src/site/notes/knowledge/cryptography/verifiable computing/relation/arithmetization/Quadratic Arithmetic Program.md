---
{"dg-publish":true,"permalink":"/knowledge/cryptography/verifiable-computing/relation/arithmetization/quadratic-arithmetic-program/","dg-note-properties":{"aliases":["QAP","Quadratic Arithmetic Programs","QAP Relation","QAP Satisfaction"]}}
---

Reference:
- `[BCTV14]` — E. Ben-Sasson, A. Chiesa, E. Tromer, M. Virza, _Succinct Non-Interactive Zero Knowledge for a von Neumann Architecture_, USENIX Security 2014; extended version of 9 May 2015, ePrint 2013/879, §2.3: Definitions 2.2–2.3, Lemma 2.4, Remark 2.5, pp. 8–9: https://eprint.iacr.org/2013/879
- `[GGPR13]` — R. Gennaro, C. Gentry, B. Parno, M. Raykova, _Quadratic Span Programs and Succinct NIZKs without PCPs_, EUROCRYPT 2013; §4: Definition 7, Theorem 5, pp. 19–20 of the EUROCRYPT archive version: https://www.iacr.org/archive/eurocrypt2013/78810623/78810623.pdf — full version ePrint 2012/215: https://eprint.iacr.org/2012/215
- `[PHGR13]` — B. Parno, J. Howell, C. Gentry, M. Raykova, _Pinocchio: Nearly Practical Verifiable Computation_, IEEE Symposium on Security and Privacy 2013; ePrint 2013/279, §2.2.1: Definition 2, pp. 3–4: https://eprint.iacr.org/2013/279
- `[Gro16]` — J. Groth, _On the Size of Pairing-Based Non-interactive Arguments_, EUROCRYPT 2016, LNCS 9666; ePrint 2016/260, §2.3, pp. 9–11: https://eprint.iacr.org/2016/260
- `[N]` — A. Nitulescu, _A Gentle Introduction to SNARKs_, survey: https://www.di.ens.fr/~nitulesc/files/Survey-SNARKs.pdf — the source of the previous version of this note.
- Page numbers are from the extracted text of each PDF; check them against the typeset version you cite.

## Intuition

> [!intuition] Why
> An [[knowledge/cryptography/verifiable computing/relation/r1cs/Rank-1 Constraint Satisfiability\|R1CS]] instance is $N_g$ separate equations. A QAP turns them into one: interpolate the coefficients of each variable across $N_g$ points, so that the constraint system holds exactly when one polynomial vanishes at all of those points — that is, when it is divisible by the target polynomial $Z$. A verifier can then test a single random point instead of $N_g$ equations, and that test is what [[knowledge/cryptography/verifiable computing/proof system/non-interactive/scheme/Groth16\|Groth16]], [[knowledge/cryptography/verifiable computing/proof system/oracle/scheme/QAP-based Linear PCP\|linear PCPs]] and [[knowledge/cryptography/verifiable computing/proof system/non-interactive/scheme/LUNA\|LUNA]] compile into a succinct proof. QAPs were introduced by Gennaro, Gentry, Parno and Raykova `[GGPR13]` `[BCTV14 §2.3]`.

## Definition

> [!definition] Parameters
> - $\mathbb F$: a finite field.
> - $m$: the **size**; $d$: the **degree**; $n \leq m$: the statement size.
> - $\mathbb F^{\leq d-1}[X]$: the polynomials of degree at most $d - 1$.

> [!definition] Quadratic Arithmetic Program
> A **QAP of size $m$ and degree $d$** over $\mathbb F$ is a tuple $(\vec A, \vec B, \vec C, Z)$ where
> - $\vec A = (A_0, \dots, A_m)$, $\vec B = (B_0, \dots, B_m)$, $\vec C = (C_0, \dots, C_m)$ are vectors of $m + 1$ polynomials in $\mathbb F^{\leq d-1}[X]$;
> - $Z \in \mathbb F[X]$ has degree exactly $d$.
>
> `[BCTV14 Def 2.2]`

> [!definition] QAP Satisfaction
> $(\vec A, \vec B, \vec C, Z)$ is **satisfied** by $(\mathbf x, \mathbf s)$ if
> - $\mathbf x \in \mathbb F^n$, $\mathbf s \in \mathbb F^m$ and $n \leq m$;
> - $x_i = s_i$ for every $i \in [n]$;
> - $Z(X)$ divides
> $$\Big(A_0(X) + \sum_{i=1}^m s_i A_i(X)\Big) \cdot \Big(B_0(X) + \sum_{i=1}^m s_i B_i(X)\Big) - \Big(C_0(X) + \sum_{i=1}^m s_i C_i(X)\Big).$$
>
> These pairs form the relation $\mathcal R_{(\vec A, \vec B, \vec C, Z)}$, and its language $\mathcal L_{(\vec A, \vec B, \vec C, Z)}$ is the set of statements $\mathbf x$ for which some $\mathbf s$ exists.
>
> `[BCTV14 Def 2.3]`

> [!remark] Notation in the literature
> | source | polynomials | target | assignment | statement |
> | --- | --- | --- | --- | --- |
> | `[BCTV14 Defs 2.2–2.3]` | $\vec A, \vec B, \vec C$, $m + 1$ each, degree $\leq d - 1$ | $Z$, degree $d$ | $(1, \mathbf s)$, $\mathbf s \in \mathbb F^m$ | the first $n$ entries of $\mathbf s$ |
> | `[GGPR13 Def 7]` | $\mathcal V = \{v_k\}$, $\mathcal W = \{w_k\}$, $\mathcal Y = \{y_k\}$, $k \in \{0, \dots, m\}$ | **divisor** $D(x)$ | $a_1, \dots, a_m$ | inputs on labels $1..n$, outputs on labels $m - n' + 1..m$; the QAP **computes** $f$ |
> | `[PHGR13 Def 2]` | $\mathcal V, \mathcal W, \mathcal Y$ as in GGPR | **target** $t(x)$ | $c_1, \dots, c_m$ | the $N = n + n'$ inputs and outputs $c_1..c_N$ are **valid** iff witnesses $c_{N+1}..c_m$ exist |
> | `[Gro16 §2.3]` | $u_i, v_i, w_i$, $i = 0..m$, degree $< n$ | $t(X) = \prod_{q=1}^n (X - r_q)$ | $a_0 = 1, a_1..a_m$ | $(a_1, \dots, a_\ell)$, witness $(a_{\ell+1}, \dots, a_m)$ |
> | `[N]`, previous version of this note | $\mathbf A(x), \mathbf B(x), \mathbf C(x)$, $N_v + 1$ each, degree $\leq N_g - 1$ | $t(x)$, degree $N_g$ | $\mathbf z = (1 \| \mathbf x \| \mathbf w)$ | $\mathbf x \in \mathbb F^n$ |
>
> In each, the size $m$ is the number of variables and the degree, $\deg Z$, $\deg D$ or $\deg t$, the number of quadratic constraints. `[Gro16 §2.3]` writes the condition as a congruence modulo $t(X)$; `[GGPR13]` and `[PHGR13]` as divisibility of $p(x) = v(x) w(x) - y(x)$.

## Property

> [!proposition] Divisibility is vanishing at the roots
> **Scope**
> - $Z(X) = \prod_{q=1}^{d} (X - r_q)$ with $r_1, \dots, r_d \in \mathbb F$ distinct.
> - $P(X) = A(X) B(X) - C(X)$ for $A = A_0 + \sum_i s_i A_i$, and $B$, $C$ likewise.
>
> ---
> **Property**
> $Z \mid P$ iff $P(r_q) = 0$ for every $q \in [d]$.
> When it holds, $P = H \cdot Z$ for a unique $H$ of degree at most $d - 2$.
>
> `[Gro16 §2.3]` uses the first line to pass from the constraints at the points $r_q$ to the congruence modulo $t(X)$. The degree bound is *own derivation*: $\deg P \leq 2(d - 1)$ and $\deg Z = d$.

> [!theorem] Circuits have QAPs of size and degree linear in the number of gates
> **Scope**
> - An arithmetic circuit $C : \mathbb F^n \times \mathbb F^h \to \mathbb F^\ell$ with $a$ wires and $b$ bilinear gates.
>
> ---
> **Property**
> There are polynomial-time maps $\mathsf{QAPinst}$, $\mathsf{QAPwit}$ such that $\mathsf{QAPinst}(C)$ is a QAP of size $m = a$ and degree $d = n + b + \ell + 1$ with:
> - **completeness** — if $(\mathbf x, \mathbf a) \in \mathcal R_C$, then $(\mathbf x, \mathsf{QAPwit}(C, \mathbf x, \mathbf a)) \in \mathcal R_{\mathsf{QAPinst}(C)}$;
> - **proof of knowledge** — if $(\mathbf x, \mathbf s) \in \mathcal R_{\mathsf{QAPinst}(C)}$, then $(\mathbf x, \mathbf a) \in \mathcal R_C$ for the prefix $\mathbf a$ of $\mathbf s$;
> - **non-degeneracy** — $A_0, \dots, A_n$ are linearly independent.
>
> `[BCTV14 Lemma 2.4]`. The lemma announces three properties and lists four, counting efficiency; Remark 2.5 explains the $n + 1$ extra constraints that buy non-degeneracy. Earlier counts: a circuit with $s$ fan-in-two multiplication gates has a QAP of size $n + s$ and degree $s$ `[GGPR13 Thm 5]`; one with $d$ multiplication gates and $N$ inputs and outputs, of degree $d$ and size $d + N$ `[PHGR13 §2.2.1]`. The two use different bookkeeping.

## Related

### Constructions
- [[knowledge/cryptography/verifiable computing/relation/arithmetization/R1CS to QAP Reduction\|R1CS to QAP Reduction]] — every R1CS instance is a QAP of size $N_w$ and degree $N_g$
- [[knowledge/cryptography/verifiable computing/proof system/oracle/scheme/QAP-based Linear PCP\|QAP-based Linear PCP]] — a 4-query linear PCP that checks the divisibility at one random point
- [[knowledge/cryptography/verifiable computing/proof system/non-interactive/scheme/Groth16\|Groth16]] — a pairing-based zk-SNARK for QAPs

### Siblings
- [[knowledge/cryptography/verifiable computing/relation/r1cs/Rank-1 Constraint Satisfiability\|Rank-1 Constraint Satisfiability]] — the same constraints as a list of equations
- [[knowledge/cryptography/verifiable computing/relation/arithmetization/Quadratic Span Program\|Quadratic Span Program]], [[knowledge/cryptography/verifiable computing/relation/arithmetization/Square Span Program\|Square Span Program]] — the other polynomial encodings of `[GGPR13]` and its successors

### Prerequisites
- [[knowledge/math/algebra/structures/polynomial/Polynomial\|Polynomial]], [[knowledge/math/algebra/structures/polynomial/Lagrange Interpolation\|Lagrange Interpolation]], [[knowledge/math/algebra/structures/polynomial/Vanishing Polynomial\|Vanishing Polynomial]]
