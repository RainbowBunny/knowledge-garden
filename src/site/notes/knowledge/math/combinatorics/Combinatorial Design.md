---
{"dg-publish":true,"permalink":"/knowledge/math/combinatorics/combinatorial-design/","dg-note-properties":{"aliases":["t-Design","t-Designs","Block Design","Steiner System","Graphical Design","Graphical t-Design","Kramer-Mesner Method","q-Steiner System","Chouinard's Conjecture"]}}
---

Reference:
- `[Che26]` — Y. M. Chee, _Chouinard's Conjecture for Graphical t-Designs_, arXiv 2608.21846, 2026, §1–6: eq. (1), Definition 2.1, Theorems 1.1, 2.2, 2.3, 5.7, Lemmas 3.1, 4.1–4.3, Proposition 4.4: https://arxiv.org/abs/2608.21846
- `[Kee14]` — P. Keevash, _The Existence of Designs_, arXiv 1401.3665, 2014; decennial edition v4, 2024, abstract: https://arxiv.org/abs/1401.3665
- `[BEÖVW13]` — M. Braun, T. Etzion, P. Östergård, A. Vardy, A. Wassermann, _Existence of q-Analogs of Steiner Systems_, arXiv 1304.1462, 2013, abstract: https://arxiv.org/abs/1304.1462
- `[CT26]` — Z. Chowdhury, R. R. Thomas, _Uniformly Weighted Graphical Designs_, arXiv 2608.27624, 2026, Definition 1.1: https://arxiv.org/abs/2608.27624
- `[talk]` — talks by Y. M. Chee ("On the Edges of $K_n$") and T. Etzion (combinatorial problems in coding theory). Claims tagged `[talk]` were not found in the papers read.

## Intuition

> [!intuition] Why
> A design is a set system that is as balanced as possible: every $t$ points lie together in the same number of blocks. Balance is what makes designs useful elsewhere — codes with large distance, key-distribution and secret-sharing schemes, experiments where no pair of treatments is favoured.
>
> Small designs can be built by hand. Large ones are hard: for decades no simple design with $t \geq 6$ was known. One way to make the search tractable is to fix a symmetry group in advance and choose whole orbits of blocks. That is the Kramer–Mesner method. Graphical designs take the extreme case, where the group is $S_n$ acting on the edges of $K_n$.

## Definition

> [!definition] Parameters
> - $V$: a set of $v$ **points**; a **block** is a $k$-subset of $V$.
> - $t \leq k \leq v$: the **strength**; $\lambda \geq 1$: the **index**.

> [!definition] Combinatorial Design
> A **$t$-$(v, k, \lambda)$ design** is a multiset $\mathcal B$ of blocks such that every $t$-subset of $V$ lies in exactly $\lambda$ blocks, counted with multiplicity. It is
> - **simple** if no block is repeated;
> - **nontrivial** if $t < k < v$ and $\mathcal B$ is neither empty nor contains every $k$-subset.
>
> Counting pairs (block, $t$-subset inside it) gives the number of blocks
> $$b = \lambda \binom{v}{t} \Big/ \binom{k}{t}.$$
>
> `[Che26 §2, eq. (1)]`. Allowing blocks of several sizes gives **$t$-wise balanced designs** `[Che26 §2]`.

> [!definition] Steiner System
> A **Steiner system** $S(t, k, v)$ is a $t$-$(v, k, 1)$ design: every $t$-subset lies in exactly one block, so it has $\binom{v}{t} / \binom{k}{t}$ blocks `[talk]`.

> [!definition] Graphical Design
> Take as points the $\binom{n}{2}$ edges of $K_n$, so that a block is a graph with $k$ edges on the vertex set. A design on these points is **graphical** if its multiset of blocks is invariant under $S_n$ acting on the vertices; equivalently, the multiplicity of a block depends only on the isomorphism type of the graph it forms. A graph is **$t$-edge-balanced** if its isomorphism class is a graphical $t$-design.
>
> `[Che26 Def 2.1, §1]`

> [!remark] Notation in the literature
> `[CT26]` uses "graphical design" for something else: a weighted set of *vertices* of a graph that averages every Laplacian eigenfunction up to a given eigenvalue — a quadrature rule on a graph. The two notions share only the name.

## Property

### Existence

> [!theorem] Designs exist — Keevash's existence theorem
> **Property**
> The natural divisibility conditions are sufficient for the existence of designs, for all sufficiently large $v$; in particular Steiner systems $S(t, k, v)$ exist for every $t$.
>
> `[Kee14]`, which answers Steiner's question of 1853. The proof decomposes the cliques of a simplicial complex that satisfies a pseudorandomness condition.

> [!remark] History given in the talk `[talk]`
> - Witt (1938): a $5$-$(24, 8, 1)$ design from the Mathieu group $M_{24}$.
> - Kramer and Mesner (1976): prescribe a group and solve a linear system.
> - Magliveras and Leavitt (1984): the first $6$-designs, $6$-$(33, 8, 36)$.
> - Teirlinck (1987): nontrivial simple $t$-designs exist for every $t$.
> - Betten, Kerber, Kohnert, Laue and Wassermann (1995): simple $7$-$(33, 8, 10)$ designs, with $P\Gamma L(2, 32)$. Simple designs with $t = 8$ followed in 1997.
> - Glock, Kühn, Lo and Osthus (2016): a second proof of existence, by iterative absorption.
>
> The talk named two routes:
> - from small $t$ upward: Wilson's fundamental construction, PBD-closure, difference methods;
> - from large $t$ downward: Teirlinck's theorem, large sets of designs, then Kramer–Mesner with basis reduction.

### The Kramer–Mesner method

> [!proposition] Designs from orbits
> **Scope**
> - $G$ a group acting on $V$; $T_1, \dots, T_r$ its orbits on $t$-subsets and $K_1, \dots, K_m$ its orbits on $k$-subsets.
> - $A_{tk} \in \mathbb Z^{r \times m}$: entry $(i, j)$ is the number of blocks of $K_j$ that contain a fixed $t$-subset of $T_i$.
>
> ---
> **Property**
> If $x \in \{0, 1\}^m$ satisfies $A_{tk}\, x = \lambda \mathbf 1$, then $\bigcup_{j : x_j = 1} K_j$ is a simple $t$-$(v, k, \lambda)$ design with $G$ among its automorphisms.

> [!intuition] Why
> A block set that is a union of $G$-orbits looks the same from every $t$-subset in one orbit, so there is one equation per $t$-orbit instead of one per $t$-subset.

> [!proof] Proof
> Entry $(i, j)$ does not depend on the chosen $t$-subset of $T_i$, because $G$ maps the subsets of $T_i$ onto each other and maps $K_j$ to itself. A $t$-subset in $T_i$ therefore lies in $\sum_j A_{ij} x_j = \lambda$ chosen blocks.
>
> *Own proof*. The method and the matrix are as described in the talk `[talk]`. `[Che26 §1]` dates the method to Kramer and Mesner (1976). It also says that Chee (1991) introduced Kramer–Mesner matrices whose entries are polynomials in $n$, which is what makes graphical designs tractable.

### Graphical designs and Chouinard's conjecture

> [!theorem] Chouinard's inequality
> **Property**
> Every nontrivial graphical $t$-$(\binom n2, k, \lambda)$ design with $t > 1$ has $n < 2t + \lambda + 4$.
>
> `[Che26 Thm 2.3]`, due to Chouinard (1996).

> [!theorem] Chouinard's conjecture for designs — finitely many for each $\lambda$
> **Property**
> For each $\lambda$, there are only finitely many nontrivial graphical $t$-$(\binom n2, k, \lambda)$ designs with $t \geq 2$. Explicitly, with $T_\lambda = \max(10^5, 7\lambda + 43)$, every one has $t < 2.3\, T_\lambda^2$, $n < 4.7\, T_\lambda^2$ and $k < 11.1\, T_\lambda^4$.
>
> `[Che26 Thm 1.1, Thm 5.7]`. Simplicity is not needed. Chouinard's conjecture itself is stated for simple graphical $t$-wise balanced designs, and that general case remains open `[Che26 §1, §6]`.

> [!intuition] Why
> A design with strength $t$ must contain many blocks through a cleverly chosen $t$-edge graph, so $k - t$ must be large. A Ray-Chaudhuri–Wilson counting bound keeps $k$ small. For large $t$ the two cannot both hold.

> [!proof] Proof outline
> 1. A derivation at a full star lowers $t$ while keeping $\binom n2 - t$ and $k - t$. This reduces to $2 \leq t \leq n$, where Chouinard's inequality bounds $n$ `[Che26 Lemma 3.2, Prop 3.3]`.
> 2. **Lower bound on $k - t$.** Take a test graph $T$ with $t$ edges made of $\Omega(t)$ isolated vertices, $\Omega(t)$ disjoint edges and $\Omega(t)$ copies of $K_4$. Every orbit of $\mathrm{Aut}(T)$ on the non-edges of $T$ has size $\Omega(t^2)$, and $\lambda \geq L / (k - t)$ for the smallest such orbit, so $k - t \geq \Omega(t^2) / \lambda$ `[Che26 Lemmas 4.1–4.3]`.
> 3. **Upper bound on $k$.** The Ray-Chaudhuri–Wilson bound gives $k = O(t^{3/2})$ `[Che26 Thm 2.2, Prop 4.4]`.
> 4. Together, $\lambda \geq \Omega(t^{1/2})$, so $t$ is bounded in terms of $\lambda$ `[Che26 §4]`.

> [!remark] Graphical designs in the literature `[Che26 §1]`
> - Alltop (1966) introduced graphical $t$-designs.
> - Kramer and Mesner (1976) found all simple graphical designs with $n \leq 6$.
> - Chouinard, Kramer and Kreher (1983) classified the simple graphical $t$-wise balanced designs of index $1$ and $2$.
> - Chee (1991) treated block sizes $3$ and $4$; Chee (1992) showed there are no nontrivial graphical quintuple systems.
> - Chee (2001) proved finiteness for $k \leq 4t/3$; Betten, Klin, Laue and Wassermann (1999) proved it for $k = t + 1$.
> - Chee first put Chouinard's conjecture in print, having learned of it from Kramer in 1989.

> [!remark] Further claims in the talk `[talk]`
> - Cameron and Praeger (1993) proved a homogeneity property of block-transitive groups of $t$-designs, which implies there is no $4$-edge-balanced graph.
> - A 2026 theorem constructs $t$-designs for every $t$ in a structured graphical setting. The steps are Carathéodory's theorem, counting repeated blocks through twins, and a lower bound on the number of twins. `[CT26]` has neither ingredient in the part read, and its "graphical designs" are the other notion, so the talk's source is unknown.
> - The same questions arise for $S_n$ acting on the $m$-subsets of an $n$-set (hypergraphical designs), for $S_m \times S_n$ on the edges of $K_{m,n}$, and for $PGL$ and $AGL$.

### $q$-analogs

> [!definition] q-Steiner System
> Replace the $v$-set by the vector space $\mathbb F_q^n$ and $k$-subsets by $k$-dimensional subspaces, the Grassmannian $G_q(n, k)$. A **$q$-Steiner system** $S_q[t, k, n]$ is a set of $k$-dimensional subspaces such that every $t$-dimensional subspace lies in exactly one of them `[talk]` `[BEÖVW13]`.

> [!theorem] The first q-Steiner systems
> **Property**
> $S_2[2, 3, 13]$ systems exist; there are several nonisomorphic ones.
>
> `[BEÖVW13]`, the first nontrivial $q$-Steiner systems with $t \geq 2$. Their automorphism groups contain the normalizer of a Singer subgroup of $GL(13, 2)$, and finding one reduces to an exact cover problem.

> [!remark] Differences from the talk
> - The talk wrote the system as $S(2, 3, 12)_2$, built from a primitive element of $\mathbb F_{2^{13}}$; the paper's parameters are $[2, 3, 13]$ `[BEÖVW13]`.
> - Open, according to the talk `[talk]`:
>   - the $q$-Fano plane $S_q[2, 3, 7]$;
>   - a conjecture that $S_q[2, 3, p]$ exists for primes $p$ with $6 \mid p - 1$.

## Example

> [!example] The Fano plane
> The seven lines of the projective plane of order $2$ form a $2$-$(7, 3, 1)$ design, a Steiner system $S(2, 3, 7)$: $b = \binom72 / \binom32 = 7$ `[talk]`.

> [!example] Two graphical Steiner systems *(own check)*
> - On $K_6$ ($v = 15$): the $20$ triangles together with the $15$ perfect matchings form a $2$-$(15, 3, 1)$ design. Two edges that share a vertex lie in exactly one triangle and in no matching. Two disjoint edges lie in no triangle, and in exactly one perfect matching, completed by the edge on the remaining two vertices. The count $20 + 15 = 35 = \binom{15}{2} / \binom32$ agrees.
> - On $K_5$ ($v = 10$): the $5$ stars $K_{1,4}$, the $15$ four-cycles and the $10$ graphs "triangle plus the disjoint edge" form a $3$-$(10, 4, 1)$ design. Each 3-edge graph extends in exactly one way:
>   - a 3-edge path closes to a four-cycle;
>   - a $K_{1,3}$ extends to the spanning star at its centre;
>   - a triangle takes the edge on the other two vertices;
>   - a 2-edge path plus a disjoint edge closes the path to a triangle.
>
> Both examples are from the talk `[talk]`. `[Che26 §1]` notes that Kramer and Mesner attribute a graphical $3$-$(10, 4, 1)$ design on $K_5$ to R. M. Wilson.

## Related

### Siblings
- [[knowledge/math/combinatorics/Cover-Free Family\|Cover-Free Family]] — set systems for security, where designs give constructions
- [[knowledge/math/combinatorics/Matroid\|Matroid]] — another set system, behind ideal secret sharing

### Constructions
- [[knowledge/information theory/coding theory/Perfect Codes in the Johnson Scheme\|Perfect Codes in the Johnson Scheme]] — perfect codes would give designs

### Prerequisites
- [[knowledge/math/combinatorics/Combinatorics\|Combinatorics]], [[knowledge/math/algebra/structures/action/Group Action\|Group Action]], [[knowledge/math/algebra/structures/action/Orbit\|Orbit]]
