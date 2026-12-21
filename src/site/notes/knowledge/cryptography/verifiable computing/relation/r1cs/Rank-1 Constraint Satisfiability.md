---
{"dg-publish":true,"permalink":"/knowledge/cryptography/verifiable-computing/relation/r1cs/rank-1-constraint-satisfiability/","dg-note-properties":{"aliases":["R1CS","Rank-1 Constraint System","R1CS Relation","R1CS Instance"]}}
---

Reference:
- `[ISW21]` — Y. Ishai, H. Su, D. J. Wu, _Shorter and Faster Post-Quantum Designated-Verifier zkSNARKs from Lattices_, ACM CCS 2021; ePrint 2021/977, §2: Definition 2.3, Remark 2.4, pp. 9–10: https://eprint.iacr.org/2021/977
- `[Gro16]` — J. Groth, _On the Size of Pairing-Based Non-interactive Arguments_, EUROCRYPT 2016, LNCS 9666; ePrint 2016/260, §2.3, pp. 9–10: https://eprint.iacr.org/2016/260
- `[BCTV14]` — E. Ben-Sasson, A. Chiesa, E. Tromer, M. Virza, _Succinct Non-Interactive Zero Knowledge for a von Neumann Architecture_, USENIX Security 2014; extended version of 9 May 2015, ePrint 2013/879, §2.2–2.3: Definition 2.1, proof of Lemma 2.4, pp. 8–9: https://eprint.iacr.org/2013/879
- Page numbers are from the extracted text of each PDF; check them against the typeset version you cite.

## Intuition

> [!intuition] Why
> A proof system needs one fixed format to prove statements in. R1CS is the simplest format that can express any computation: every constraint says that one linear combination of the variables times another equals a third. Additions are free inside the linear combinations, and each multiplication costs one constraint.
>
> The name: $(\mathbf z^\top \mathbf a)(\mathbf z^\top \mathbf b) = \mathbf z^\top (\mathbf a \mathbf b^\top) \mathbf z$, so each constraint is a quadratic form whose matrix $\mathbf a \mathbf b^\top$ has rank one *(own remark)*. Quadratic arithmetic programs encode the same constraints as one polynomial identity, which is what pairing- and lattice-based SNARKs check.

## Definition

> [!definition] Parameters
> - $\mathbb F$: a finite field.
> - $n$: the statement size; $N_w$: the number of variables; $N_g$: the number of constraints, with $n \leq N_w$.
> - $\mathbf x \in \mathbb F^n$: a statement; $\mathbf w \in \mathbb F^{N_w}$: a witness.

> [!definition] Rank-1 Constraint Satisfiability
> An **R1CS instance** over $\mathbb F$ is a tuple
> $$\mathcal{CS} = \big(n, N_g, N_w, \{\mathbf a_i, \mathbf b_i, \mathbf c_i\}_{i \in [N_g]}\big), \quad \mathbf a_i, \mathbf b_i, \mathbf c_i \in \mathbb F^{N_w + 1}.$$
> $\mathcal{CS}$ is **satisfiable** for the statement $\mathbf x$ if there is a witness $\mathbf w \in \mathbb F^{N_w}$ such that
> - $\mathbf x = (w_1, \dots, w_n)$;
> - $[1 \mid \mathbf w^\top]\, \mathbf a_i \cdot [1 \mid \mathbf w^\top]\, \mathbf b_i = [1 \mid \mathbf w^\top]\, \mathbf c_i$ for every $i \in [N_g]$.
>
> One writes $\mathcal{CS}(\mathbf x, \mathbf w) = 1$, and the **R1CS relation** is
> $$\mathcal R_{\mathcal{CS}} = \{ (\mathbf x, \mathbf w) \in \mathbb F^n \times \mathbb F^{N_w} : \mathcal{CS}(\mathbf x, \mathbf w) = 1 \}.$$
>
> `[ISW21 Def 2.3]`, which cites Gennaro et al. (2013), Setty et al. (2013) and Ben-Sasson et al. (2019) for the notion.

> [!remark] Matrix form and the extended witness *(own restatement)*
> Stack the constraints as rows of $\mathbf A, \mathbf B, \mathbf C \in \mathbb F^{N_g \times (N_w + 1)}$ and put $\mathbf z = (1, \mathbf w) \in \mathbb F^{N_w + 1}$, the **extended witness**. The constraints are then
> $$\mathbf A \mathbf z \circ \mathbf B \mathbf z = \mathbf C \mathbf z,$$
> with $\circ$ the entrywise product. Writing $\mathbf w = (\mathbf x, \mathbf w')$ with $\mathbf w' \in \mathbb F^{N_w - n}$ the private part gives $\mathbf z = (1, \mathbf x, \mathbf w')$, the form used in [[knowledge/cryptography/verifiable computing/relation/r1cs/Split-R1CS\|Split-R1CS]] and [[knowledge/cryptography/verifiable computing/proof system/oracle/scheme/QAP-based Linear PCP\|QAP-based Linear PCP]].

> [!remark] Notation in the literature
> | source | variables | constraint | statement |
> | --- | --- | --- | --- |
> | `[ISW21 Def 2.3]` | $\mathbf w \in \mathbb F^{N_w}$, constant $1$ prepended | $[1 \mid \mathbf w^\top] \mathbf a_i \cdot [1 \mid \mathbf w^\top] \mathbf b_i = [1 \mid \mathbf w^\top] \mathbf c_i$, $i \in [N_g]$ | the first $n$ entries of $\mathbf w$; the witness includes the statement |
> | `[Gro16 §2.3]` | $a_0 = 1, a_1, \dots, a_m$ | $\sum_{i=0}^m a_i u_{i,q} \cdot \sum_{i=0}^m a_i v_{i,q} = \sum_{i=0}^m a_i w_{i,q}$, $q = 1, \dots, n$ | $(a_1, \dots, a_\ell)$; the witness is $(a_{\ell+1}, \dots, a_m)$ only |
> | `[BCTV14 proof of Lemma 2.4]` | $(1, \mathbf s)$, $\mathbf s \in \mathbb F^m$ | $\langle (1, \mathbf s), \mathbf A(\omega) \rangle \cdot \langle (1, \mathbf s), \mathbf B(\omega) \rangle = \langle (1, \mathbf s), \mathbf C(\omega) \rangle$ at each root $\omega$ of $Z$ | the first $n$ entries of $\mathbf s$ |
>
> `[Gro16]` and `[BCTV14]` use these constraints without the name R1CS; `[Gro16 §2.3]` shows that addition and multiplication gates are special cases — $a_i \cdot a_j = a_k$ is $u_{i,q} = v_{j,q} = w_{k,q} = 1$ with the other constants $0$. A previous version of this note wrote $\mathbf w \in \mathbb F^{N_v - n}$ for the private part only; with `[ISW21]`'s $N_w$ the witness has all $N_w$ entries.

## Property

> [!proposition] Circuits as R1CS — one constraint per bilinear gate
> **Scope**
> - A Boolean circuit $C : \{0, 1\}^n \times \{0, 1\}^h \to \{0, 1\}$, or an arithmetic circuit $C : \mathbb F^n \times \mathbb F^h \to \mathbb F^\ell$, with $\alpha$ wires and $\beta$ bilinear gates.
>
> ---
> **Property**
> Boolean circuit satisfiability for $C$ becomes an R1CS instance with $N_w = \alpha$ and $N_g = \beta + h + 1$.
> Arithmetic circuit satisfiability for $C$ becomes an R1CS instance with $N_w = \alpha$ and $N_g = \beta + \ell$.
>
> `[ISW21 Remark 2.4]`, which credits Gennaro et al. (2013) and Ben-Sasson et al. (2013). A gate is **bilinear** if its output is $\langle \mathbf a, (1, \mathbf y) \rangle \cdot \langle \mathbf b, (1, \mathbf y) \rangle$ for its inputs $\mathbf y$ `[BCTV14 §2.2, footnote 1]`; the $h + 1$ extra Boolean constraints force the witness bits into $\{0, 1\}$ and the output to the accepting value *(own reading)*.

> [!remark] NP-completeness *(own remark)*
> Arithmetic circuit satisfiability is NP-complete, and the proposition reduces it to R1CS, so R1CS is NP-complete. A proof system for R1CS therefore gives one for every NP relation, through a reduction $(\mathbf x, \mathbf w) \mapsto (\phi(\mathbf x), \psi(\mathbf x, \mathbf w))$ — provided the witness map can be inverted (for knowledge soundness) and the reduction reveals nothing beyond $\mathbf x$ (for zero knowledge). This compilation, arithmetization, has a real cost in $N_g$.

## Example

> [!example] $y = x^3$ *(own example)*
> Variables $\mathbf w = (y, x, s)$, so $n = 1$, $N_w = 3$ and $\mathbf z = (1, y, x, s)$. Two constraints, $N_g = 2$:
> - $x \cdot x = s$: $\mathbf a_1 = \mathbf b_1 = (0, 0, 1, 0)$, $\mathbf c_1 = (0, 0, 0, 1)$;
> - $s \cdot x = y$: $\mathbf a_2 = (0, 0, 0, 1)$, $\mathbf b_2 = (0, 0, 1, 0)$, $\mathbf c_2 = (0, 1, 0, 0)$.
>
> The statement $y = 8$ has the witness $\mathbf w = (8, 2, 4)$.

## Related

### Descendants
- [[knowledge/cryptography/verifiable computing/relation/r1cs/Split-R1CS\|Split-R1CS]] — the variables split between two provers

### Constructions
- [[knowledge/cryptography/verifiable computing/relation/arithmetization/R1CS to QAP Reduction\|R1CS to QAP Reduction]] — the same constraints as one polynomial divisibility
- [[knowledge/cryptography/verifiable computing/proof system/oracle/scheme/QAP-based Linear PCP\|QAP-based Linear PCP]] — a 4-query linear PCP for R1CS

### Siblings
- [[knowledge/cryptography/verifiable computing/relation/arithmetization/Quadratic Arithmetic Program\|Quadratic Arithmetic Program]] — the polynomial form of R1CS
- [[knowledge/complexity/circuit/Arithmetic Circuit\|Arithmetic Circuit]], [[knowledge/complexity/circuit/Boolean Circuit\|Boolean Circuit]] — what R1CS instances are compiled from

### Prerequisites
- [[knowledge/cryptography/verifiable computing/relation/Effective Relation\|Effective Relation]]
