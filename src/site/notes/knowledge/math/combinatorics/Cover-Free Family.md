---
{"dg-publish":true,"permalink":"/knowledge/math/combinatorics/cover-free-family/","dg-note-properties":{"aliases":["Cover-Free Families","CFF","Superimposed Code","Key Distribution Pattern","Verifiers Set System","Set System"]}}
---

Reference:
- `[AM14]` — M. Azadi Motlagh, F. Moazami, _A Generalization of Cover Free Families_, arXiv 1410.4361, 2014, §1–3: Definition 1, Theorem B: https://arxiv.org/abs/1410.4361
- `[Aza15]` — M. Azadimotlagh, _A Note on Cover-Free Families_, arXiv 1505.07090, 2015, §1: Definition 1: https://arxiv.org/abs/1505.07090
- `[Nov12]` — J. C. Novak, _Generalised Key Distribution Patterns_, PhD thesis, Royal Holloway, University of London, 2012, §1.3–1.5: Definitions 1.3.1, 1.5.2: https://repository.royalholloway.ac.uk/items/f582aac8-df73-28ea-fe2e-80f1c37f5e59/8/Thesis.pdf
- `[DSW+01]` — Y. Desmedt, R. Safavi-Naini, H. Wang, L. Batten, C. Charnes, J. Pieprzyk, _Broadcast Anti-Jamming Systems_, Computer Networks 35(2–3), 2001, 223–236, abstract: https://researchers.mq.edu.au/en/publications/broadcast-anti-jamming-systems/
- `[DE15]` — Y. Desmedt, S. Erotokritou, _Making Code Voting Secure against Insider Threats using Unconditionally Secure MIX Schemes and Human PSMT Protocols_, arXiv 1506.04429, 2015, §2.3: Definition 2, §5.3: https://arxiv.org/abs/1506.04429
- `[DK00]` — Y. Desmedt, K. Kurosawa, _How to Break a Practical MIX and Design a New One_, EUROCRYPT 2000, LNCS 1807, 557–572 — as cited by `[DE15]`; not opened.
- `[talk]` — Y. Desmedt, "Some applications of set systems to achieve security and/or reliability". Claims tagged `[talk]` were not found in the sources read.

## Intuition

> [!intuition] Why
> Give each user a set of keys, frequencies or test pools, the blocks. A coalition of $w$ bad users knows the union of their blocks. A cover-free family guarantees that this union never covers what an honest group shares, so some resource stays clean.
>
> That one guarantee recurs throughout security:
> - a key no coalition of outsiders holds;
> - a frequency no group of jammers knows;
> - a block of servers with no corrupted member.
>
> It also recurs in non-adaptive [[knowledge/information theory/Group Testing\|Group Testing]], where a defective item must not be hidden by other defectives.

## Definition

> [!definition] Parameters
> - $(X, \mathcal B)$: a **set system**, with $X$ a set of $N$ **points** and $\mathcal B = \{B_1, \dots, B_n\}$ a family of subsets of $X$, the **blocks** `[DE15 Def 1]`.
> - $r, w \geq 1$.

> [!definition] Cover-Free Family
> $(X, \mathcal B)$ is an **$(r, w)$-cover-free family** if for all disjoint index sets $L, M \subseteq [n]$ with $|L| = r$ and $|M| = w$,
> $$\bigcap_{i \in L} B_i \not\subseteq \bigcup_{j \in M} B_j.$$
> It is an **$(r, w; d)$-cover-free family** if this difference always contains at least $d$ points.
>
> `[AM14 Def 1]` `[Aza15 Def 1]`. The $(1, w)$ case is due to Erdős, Frankl and Füredi, and earlier to Kautz and Singleton (1964), who introduced it for superimposed codes. The general $(r, w)$ notion is due to Stinson and Wei `[Aza15 §1]`.

> [!remark] Notation in the literature
> The talk writes $(w, t)$-CFF with $w$ blocks intersected and $t$ blocks in the union `[talk]`, so its $(w, t)$ is $(r, w)$ here. `[Nov12]` writes $(t, w)$ for privileged groups of size $t$ and coalitions of size $w$. Check which letter counts the coalition before you quote a bound.

## Property

### Size

> [!theorem] Lower bound on the number of points
> **Scope**
> - $(X, \mathcal B)$ a $(1, w)$-cover-free family with $n$ blocks and $N$ points.
>
> ---
> **Property**
> $$N \geq c_w \frac{w^2}{\log w} \log n,$$
> with $c_w$ tending to a constant.
>
> `[AM14 Thm B]`, attributed there to D'yachkov–Rykov (1982), Ruszinkó (1994) and Füredi (1996), with constants about $1/2$, $1/8$ and $1/4$. The notation is adapted.

### A construction from polynomials

> [!proposition] Large blocks with small pairwise intersections are cover-free
> **Scope**
> - Every block has at least $wd + 1$ points; any two distinct blocks share at most $d$ points.
>
> ---
> **Property**
> $(X, \mathcal B)$ is a $(1, w)$-cover-free family.

> [!proof] Proof
> $w$ other blocks meet $B$ in at most $wd$ points together, which is less than $|B|$. *Own proof* of the lemma stated in the talk `[talk]`.

> [!proposition] Graphs of polynomials
> **Scope**
> - $q$ a prime power, $X = \mathbb F_q \times \mathbb F_q$, $0 \leq d \leq q - 1$.
> - For each polynomial $f$ of degree at most $d$, the block $B_f = \{(x, f(x)) : x \in \mathbb F_q\}$.
>
> ---
> **Property**
> There are $q^{d+1}$ blocks of size $q$; two distinct blocks share at most $d$ points.
> If $wd \leq q - 1$, the blocks form a $(1, w)$-cover-free family with $q^2$ points.

> [!intuition] Why
> Two distinct polynomials of degree at most $d$ agree in at most $d$ places, the same fact that gives [[knowledge/information theory/coding theory/code/Reed-Solomon\|Reed-Solomon]] codes their distance.

> [!proof] Proof
> $f - g$ is a nonzero polynomial of degree at most $d$, so it has at most $d$ roots. Then apply the previous proposition with $|B_f| = q \geq wd + 1$.
>
> *Own proof*; the construction and the condition $d \leq (q - 1)/w$ are from the talk `[talk]`.

### Verifiers set systems

> [!definition] Verifiers Set System
> $(X, \mathcal B)$ is an **$(m, b, t)$-verifiers set system** if
> - $|X| = m$;
> - $\mathcal B$ has $b$ blocks, each of size $t + 1$;
> - every $F \subseteq X$ with $|F| \leq t$ is disjoint from some block.
>
> `[DE15 Def 2]`, after `[DK00]`. With at most $t$ corrupted servers, some block of $t + 1$ servers is entirely honest.

> [!proposition] Verifiers set systems are complements of covering designs
> **Property**
> $(X, \mathcal B)$ is an $(m, b, t)$-verifiers set system iff the complements $X \setminus B_i$ form an $(m, m - t - 1, t)$-covering design: every $t$-subset of $X$ lies in some complement.

> [!proof] Proof
> $F$ is disjoint from $B_i$ iff $F \subseteq X \setminus B_i$, and $|X \setminus B_i| = m - t - 1$.
>
> *Own proof* of the equivalence stated in the talk `[talk]`. `[DE15 §2.3]` points to Erotokritou–Desmedt (SCN 2012) for the relation to covering designs.

> [!theorem] Desmedt–Kurosawa — fewer servers than $(t+1)^2$ `[talk]`
> **Property**
> - For odd $t$, there is a verifiers set system with $m = \frac34 (t + 1)^2$ points and $b = \frac32 (t + 1)$ blocks, in which every point lies in at most two blocks.
> - The trivial system has $(t + 1)^2$ points split into $t + 1$ disjoint blocks: $t$ bad points cannot meet them all.
>
> Credited to `[DK00]` in the talk; not checked.

## Example

> [!example] Small systems *(own checks)*
> - **Pairwise keys, an $(r, w) = (2, n - 2)$ family.**
>   - Points: the pairs $\{i, j\}$, one key per pair. Block $B_i$: the pairs containing $i$.
>   - $B_i \cap B_j = \{\{i, j\}\}$, which no other user holds.
> - **All but one, an $(n - 1, 1)$ family.**
>   - $X = [n]$ and $B_i = X \setminus \{i\}$.
>   - Any $n - 1$ blocks meet in the single missing index, which the remaining block lacks.
> - **Verifiers set system for $t = 1$.** The blocks $\{1, 2\}, \{2, 3\}, \{1, 3\}$ give a $(3, 3, 1)$-verifiers set system: any single bad point misses one block. This matches $\frac34 (t + 1)^2 = 3$ and $\frac32 (t + 1) = 3$.
>
> The first two are the talk's extreme cases `[talk]`.

## Application

> [!remark] Key distribution patterns
> Each user $U_i$ holds the keys indexed by $B_i$. A privileged group computes its common key by combining all the subkeys its members share, usually through a public one-way function. The pattern must keep that key away from any disjoint coalition, which is exactly the cover-free condition `[Nov12 §1.5]`. Mitchell and Piper (1988) introduced key distribution patterns, and they are equivalent to $(r, w)$-cover-free families `[AM14 §1]`. The talk forms the key as the sum of the shared subkeys `[talk]`.

> [!remark] Other applications
> - **Broadcast anti-jamming**: a transmitter serves many receivers so that no colluding group of receivers can jam the others. A generalization of this problem is a key distribution pattern problem `[DSW+01]`. The talk's version hands each receiver a set of secret frequencies, given as seeds for a PRG `[talk]`.
> - **Anonymity**: a MIX cascade organised by a verifiers set system has one block of honest servers, which gives sender anonymity `[DE15 §5.3]`.
> - **Multicast stream authentication over lossy channels**: $b$ packets, at most $t$ lost. Each MAC covers a subset of packets and is stored in one of them. In the dual system the points index the tags and the blocks index the packets each tag covers `[talk]`.
> - **Frameproof codes and traceability**: the talk recommends Stinson and Wei, _Combinatorial properties and constructions of traceability schemes and frameproof codes_ `[talk]`; see [[knowledge/cryptography/primitive/public-key encryption/Traitor Tracing Encryption Scheme\|Traitor Tracing Encryption Scheme]].

> [!remark] Combinatorics in security — the talk's list `[talk]`
> - Latin squares.
> - [[knowledge/math/combinatorics/Matroid\|Matroids]] and ideal secret sharing ([[knowledge/cryptography/threshold cryptography/secret sharing/scheme/Combinatorial Approach for Secret Sharing\|Combinatorial Approach for Secret Sharing]]).
> - Orthogonal arrays, which the talk says are equivalent to ideal linear threshold secret sharing schemes.
> - $t$-designs and packing designs for frameproof codes ([[knowledge/math/combinatorics/Combinatorial Design\|Combinatorial Design]]).
> - Perfect hash families for secret sharing and frameproof codes.

## Related

### Siblings
- [[knowledge/math/combinatorics/Combinatorial Design\|Combinatorial Design]] — balanced set systems
- [[knowledge/information theory/Group Testing\|Group Testing]] — cover-free families as pooling designs `[Aza15 §1]`

### Prerequisites
- [[knowledge/math/combinatorics/Combinatorics\|Combinatorics]], [[knowledge/math/algebra/structures/polynomial/Polynomial\|Polynomial]]
