---
{"dg-publish":true,"permalink":"/knowledge/math/graph/de-bruijn-graph/","dg-note-properties":{"aliases":["de Bruijn Graph","De Bruijn Sequence","de Bruijn Sequence","De Bruijn Sequences","Perfect Map","De Bruijn Array","Feedback Shift Register","M-Sequence"]}}
---

Reference:
- `[Etz24]` — T. Etzion, _On de Bruijn Array Codes, Part I: Nonlinear Codes_, arXiv 2407.18122, 2024 (v2), §I–II: Definitions 1–2, Lemma 1, Theorem 1: https://arxiv.org/abs/2407.18122
- `[CEK+20]` — Y. M. Chee, T. Etzion, H. M. Kiah, A. Vardy, V. K. Vu, E. Yaakobi, _Constrained de Bruijn Codes: Properties, Enumeration, Constructions, and Applications_, arXiv 2005.03102, 2020 (parts at ISIT 2018, 2019), §I–II: Definition 1, Theorems 1, 3: https://arxiv.org/abs/2005.03102
- `[EtzB24]` — T. Etzion, _Sequences and the de Bruijn Graph: Properties, Constructions, and Applications_, Elsevier, 2024 — the book the talk follows; not opened.
- `[talk]` — a talk on the de Bruijn graph and its sequences, "the graph who always reinvents itself". Claims tagged `[talk]` were not found in the papers read.

## Intuition

> [!intuition] Why
> A de Bruijn sequence lists every word of length $n$ exactly once, overlapped as tightly as possible: each new symbol completes a new word. Reading any $n$ consecutive symbols therefore tells you where you are in the sequence. That is why the same object turns up in
> - stream ciphers;
> - interconnection networks for parallel computers;
> - structured-light cameras and self-locating patterns;
> - DNA codes ([[knowledge/information theory/coding theory/Constrained Codes#Definition\|positioning sequences]]).
>
> The de Bruijn graph makes this precise. Its vertices are the words, and its edges shift one symbol in. A de Bruijn sequence is a walk that visits every vertex once.

## Definition

> [!definition] Parameters
> - $\Sigma$: an alphabet of size $\sigma \geq 2$; $n \geq 1$.

> [!definition] De Bruijn Graph
> The **de Bruijn graph** $G_{\sigma, n}$ is the directed graph with
> - vertices the $\sigma^n$ words of length $n$;
> - an edge $(x_1, \dots, x_n) \to (x_2, \dots, x_n, z)$ for each $z \in \Sigma$, labelled by the word $(x_1, \dots, x_n, z)$ of length $n + 1$.
>
> It has $\sigma^{n+1}$ edges, and every vertex has in-degree and out-degree $\sigma$.
>
> `[Etz24 §I]`. De Bruijn defined it in 1946, and Good did so in parallel `[CEK+20 §I]`.

> [!definition] De Bruijn Sequence
> A **de Bruijn sequence of span $n$** is a cyclic sequence of length $\sigma^n$ in which every word of length $n$ appears exactly once as a window. `[Etz24 §I]`

## Property

> [!proposition] Sequences are Hamiltonian cycles, and Eulerian cycles one order down
> **Property**
> De Bruijn sequences of span $n$ correspond one-to-one to Hamiltonian cycles in $G_{\sigma, n}$ and to Eulerian cycles in $G_{\sigma, n-1}$.
>
> `[Etz24 §I]` `[CEK+20 §I]`. The windows of the sequence are the vertices of $G_{\sigma, n}$ in cycle order, and the edges of $G_{\sigma, n-1}$, whose labels have length $n$.

> [!theorem] Counting de Bruijn sequences
> **Property**
> The number of de Bruijn sequences of span $n$ is
> $$\frac{(\sigma!)^{\sigma^{n-1}}}{\sigma^n}.$$
> For $\sigma = 2$ this is $2^{2^{n-1} - n}$.
>
> `[CEK+20 §II-A]`. Flye Sainte-Marie counted the binary sequences in 1894; van Aardenne-Ehrenfest and de Bruijn generalized to any $\sigma$ in 1951, counting Eulerian cycles through spanning trees `[CEK+20 §I]`. The binary case is this note's arithmetic: $(2!)^{2^{n-1}} / 2^n$.

> [!proposition] The de Bruijn graph is a UPP graph *(own derivation)*
> **Property**
> For any two vertices $x, y$ of $G_{\sigma, n}$ there is exactly one walk of length $n$ from $x$ to $y$. Equivalently, the adjacency matrix $A$ satisfies $A^n = J$, the all-ones matrix.
>
> Each step shifts in one symbol, so after $n$ steps the vertex is exactly the $n$ symbols shifted in, and the only walk from $x$ to $y$ shifts in $y_1, \dots, y_n$. The talk calls such graphs **UPP graphs** (unique path property) and states that any UPP graph has $\sigma^n$ vertices, in- and out-degree $\sigma$, and exactly $\sigma$ self-loops `[talk]`.

### Shift registers

> [!definition] Feedback Shift Register
> A **feedback shift register** of length $n$ with feedback function $f : \{0, 1\}^n \to \{0, 1\}$ maps the state $(x_1, \dots, x_n)$ to $(x_2, \dots, x_n, f(x_1, \dots, x_n))$. Its $2^n$ states and transitions form a subgraph of $G_{2, n}$, the **state diagram**. The register is **nonsingular** if the state diagram consists only of disjoint cycles.
>
> `[Etz24 §II-A]`. A binary register is nonsingular iff $f = x_1 + g(x_2, \dots, x_n)$, after Golomb `[CEK+20 §II-B]`. A binary de Bruijn sequence is the output of a nonsingular register whose state diagram is a single cycle through all $2^n$ states *(own remark)*.

> [!definition] M-Sequence
> A linear recurrence over $\mathbb F_q$ with a primitive characteristic polynomial of degree $n$ produces a sequence of period $q^n - 1$ in which every nonzero window of length $n$ appears once: an **m-sequence**, or pseudo-noise sequence. There are $\varphi(q^n - 1)/n$ of them.
>
> `[CEK+20 §II-B, Thm 1]`. Inserting one zero into the run of $n - 1$ zeros gives a de Bruijn sequence *(own remark)*. M-sequences have the **shift-and-add** property: the sum of an m-sequence and a shift of it is another shift `[talk]`.

> [!theorem] Linear complexity of de Bruijn sequences
> **Scope**
> - $S$ a binary de Bruijn sequence of span $n \geq 3$; $c(S)$ the length of the shortest linear recurrence that generates it.
>
> ---
> **Property**
> $$2^{n-1} + n \leq c(S) \leq 2^n - 1,$$
> and $c(S) \neq 2^{n-1} + n + 1$. Both bounds are attained.
>
> `[Etz24 Thm 1]`. The talk adds the Games–Chan algorithm, which computes the linear complexity of a sequence of period $2^n$ efficiently `[talk]`. Large linear complexity is why de Bruijn sequences are considered for [[knowledge/cryptography/primitive/symmetric encryption/Stream Ciphers\|Stream Ciphers]].

### Arrays

> [!definition] De Bruijn Array
> A **de Bruijn array**, or **perfect map**, is a doubly periodic $r \times s$ binary array in which every binary $n \times m$ matrix appears exactly once as a window. Necessarily $rs = 2^{nm}$.
>
> `[Etz24 Def 1, Lemma 1]`. Reed and Stewart first presented perfect maps. Paterson showed that the obvious necessary conditions are sufficient `[Etz24 §I]`.

> [!remark] Pseudo-random arrays `[talk]`
> A **pseudo-random array** is an $r \times s$ array with $rs = 2^{nm} - 1$ in which every nonzero $n \times m$ matrix appears once and the shift-and-add property holds. Folding an m-sequence diagonally into an array gives one, for example length $15$ into $3 \times 5$.

## Example

> [!example] Span 3 *(own example)*
> The cyclic sequence $00010111$ has the windows $000, 001, 010, 101, 011, 111, 110, 100$: all eight binary words of length $3$, once each. The count formula gives $2^{4 - 3} = 2$ binary de Bruijn sequences of span $3$, this one and its reversal.

## Application

> [!remark] Where it reappears
> - **Locating patterns.** Perfect maps are used in structured-light systems, camera localization, one-shot shape acquisition, touch-screen displays, coded aperture imaging and surface measurement `[Etz24 §I]`.
> - **Interconnection networks** `[talk]`:
>   - the **shuffle–exchange network** on $2^n$ vertices has edges SHUFFLE $(x_1, \dots, x_n) \mapsto (x_2, \dots, x_n, x_1)$ and EXCHANGE, which flips $x_n$;
>   - its multistage version and Beneš networks for telephone traffic;
>   - VLSI layouts of the de Bruijn graph.
> - **Constrained codes for DNA**: de Bruijn sequences are the extreme positioning sequences ([[knowledge/information theory/coding theory/Constrained Codes\|Constrained Codes]]). `[CEK+20 Thm 3]` characterizes them as the cyclic sequences of length $q^k$ in its constrained family.

## Related

### Siblings
- [[knowledge/information theory/coding theory/Constrained Codes\|Constrained Codes]] — positioning and robust positioning sequences

### Prerequisites
- [[knowledge/math/graph/Graph Theory\|Graph Theory]], [[knowledge/complexity/problem/graph/Directed Hamiltonian Path\|Directed Hamiltonian Path]], [[knowledge/math/combinatorics/Combinatorics\|Combinatorics]]
