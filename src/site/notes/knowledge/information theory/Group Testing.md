---
{"dg-publish":true,"permalink":"/knowledge/information-theory/group-testing/","dg-note-properties":{"aliases":["Graph Learning","Learning a Hidden Graph","Edge-Detecting Queries","Non-Adaptive Group Testing"]}}
---

Reference:
- `[LFS19]` — Z. Li, M. Fresacher, J. Scarlett, _Learning Erdős–Rényi Random Graphs via Edge Detecting Queries_, NeurIPS 2019 (per `[TS25]`); arXiv 1905.03410, §I–VI: Theorems 1–5: https://arxiv.org/abs/1905.03410
- `[TS25]` — H. Ta, J. Scarlett, _A Fast Binary Splitting Approach for Non-Adaptive Learning of Erdős–Rényi Graphs_, arXiv 2511.17240, 2025 (v3, 2026), §I–IV: Theorems 1–2, Table I: https://arxiv.org/abs/2511.17240
- `[Ta26]` — H. Ta, _Non-Adaptive Learning of Sparse Erdős–Rényi Graphs via Affine Splitting_, arXiv 2609.33704, 2026, §1–3: Table 1: https://arxiv.org/abs/2609.33704
- `[talk]` — a talk on graph learning by group testing, speaker not recorded. Claims tagged `[talk]` were not found in the papers read.
- `[Ta26]` §3.2 onward and `[TS25]` §IV were read only through a summarizer.

## Intuition

> [!intuition] Why
> Testing $N$ blood samples one at a time costs $N$ tests. If only $K$ are positive, you can pool them: a pool tests positive when it contains at least one positive sample, and about $K \log N$ well-chosen pools identify them all.
>
> Learning a hidden graph is the same game with a constraint. The unknown objects are the edges. A query picks a set of vertices and asks whether some edge lies inside it — whether, for example, a set of chemicals reacts. A query can only test all pairs inside a vertex set, not an arbitrary set of pairs, and that constraint is what makes the graph problem harder.

## Definition

> [!definition] Parameters
> - $N$ items, of which $K$ are **defective**.
> - $T$: the number of tests.
> - **Non-adaptive**: all tests are fixed in advance. **Adaptive**: each test may depend on earlier outcomes.
> - **Zero-error**: always recover the defectives. **Small-error**: recover them with probability $1 - o(1)$.

> [!definition] Group Testing
> A test is a subset $S$ of the items, and its outcome is $1$ iff $S$ contains a defective item. From the $T$ outcomes the decoder must output the set of defectives. `[LFS19 §I]`

> [!definition] Learning a Hidden Graph
> Let $G = (V, E)$ be an unknown graph on $n$ vertices. An **edge-detecting query** on $S \subseteq V$ returns
> $$Q(S) = 1 \iff E \cap \binom{S}{2} \neq \emptyset,$$
> that is, iff some edge has both endpoints in $S$. In the **Erdős–Rényi model** each edge is present independently with probability $q$, and the average number of edges is $\bar k = q \binom n2$.
>
> `[LFS19 §II]` `[Ta26 §2]`. This is group testing with $N = \binom n2$ items, the potential edges, under a structural constraint: each test must be the set of all pairs inside a vertex set `[LFS19 §I]` `[TS25 §I-A]`.

## Property

### Group testing

> [!remark] Unconstrained bounds, as cited
> Small-error non-adaptive group testing needs $O(K \log N)$ tests, while zero-error needs $\Omega(\min\{N, K^2\})$ `[LFS19 §I]` `[TS25 §I-A]`. A non-adaptive design recovers any $K$ defectives with zero error when its pools form a $(1, K)$-[[knowledge/math/combinatorics/Cover-Free Family\|cover-free family]], read with items as blocks, each block being the set of tests that contain the item. Then every item has a test that avoids any $K$ other items, so each non-defective item lies in some negative test and is cleared *(own remark, the Kautz–Singleton setting)*.

### Worst-case graphs

> [!theorem] Worst case: quadratic in the number of edges
> **Scope**
> - Graphs with at most $k$ edges; non-adaptive tests.
>
> ---
> **Property**
> Even with small error, $\Omega(\min\{k^2 \log n, n^2\})$ tests are needed. Adaptive tests need only $O(k \log n)$.
>
> As cited by `[LFS19 §I]` `[TS25 §I]` `[Ta26 §1]`.

### Erdős–Rényi graphs

> [!theorem] Learning random graphs — tests and decoding time
> **Scope**
> - $G \sim \mathrm{ER}(n, q)$, $\bar k = q \binom n2$, sparse regime $\bar k \to \infty$, $\bar k = o(n^2)$; non-adaptive tests; exact recovery with probability $1 - o(1)$.
>
> ---
> **Property**
> Any design needs $T \geq \bar k \log_2(1/q)\,(1 - \eta)$ tests `[LFS19 Thm 1]`. Known schemes:
>
> | method | tests | decoding time | source |
> | --- | --- | --- | --- |
> | COMP, DD | $O(\bar k \log n)$ | $O(n^2 T)$ | `[LFS19 Thms 2–3, §VI]` |
> | GROTESQUE | $O(\bar k \log \bar k \log^2 n)$ | $O(\bar k \log^2 \bar k + \bar k \log n)$ | `[LFS19 Thm 5]` |
> | binary splitting | $O(\bar k \log n)$ | $O(\bar k^{1.5} \log n)$ for $\bar k = \Theta(n^{2\theta})$, $\theta > 1/2$ (Thm 1); $O(\bar k^{1+\delta} \log n)$ for any fixed $\delta > 0$ (Thm 2) | `[TS25 Thms 1–2]` |
> | affine splitting | $O(\bar k \log n)$ | $O(\bar k \log n)$ | `[Ta26 §1.1]` |
>
> Since $\log(1/q) \approx \log(n^2/\bar k)$, the lower bound is $\Omega(\bar k \log n)$ whenever $\log(n^2/\bar k) = \Omega(\log n)$, so affine splitting is optimal in both tests and decoding time up to constants `[Ta26 §1.1]`.

> [!remark] Affine splitting
> - Split the vertices into blocks. Give each block $u$ a random line $P_u(r) = a_u r + b_u$ over $\mathbb F_p$, with $p \approx C\sqrt{\bar k}$.
> - Query $(r, s)$ tests the union of the blocks with $P_u(r) = s$. That is $p^2 = \Theta(\bar k)$ queries per family.
> - Two blocks with different slopes share exactly one query, at the intersection of their lines. The decoder finds it in $O(1)$ time, where binary splitting had to scan $\Theta(\sqrt{\bar k})$ candidates.
>
> `[Ta26 §3.1]`

> [!remark] Differences from the talk
> - The talk gives $O(\log n)$ tests for $k = 1$ and $O(k^2 \log n)$ for $k$ edges `[talk]`. The papers give the lower bound $\Omega(\min\{k^2 \log n, n^2\})$, not the $k = 1$ case.
> - The talk's "$O(k \log n)$ with runtime $n^3$" for COMP compares with $O(n^2 T) = O(n^2 \bar k \log n)$ decoding `[LFS19 §VI]`.
> - The talk's line "$O(k \log^2 \log n)$ — $O(k \log^2 n)$" matches no scheme read. It is probably GROTESQUE's $O(\bar k \log \bar k \log^2 n)$ tests with $O(\bar k \log^2 \bar k + \bar k \log n)$ decoding.
> - The talk calls the best scheme the "affine test"; the paper calls it affine splitting `[Ta26]`.

## Related

### Siblings
- [[knowledge/math/combinatorics/Cover-Free Family\|Cover-Free Family]] — zero-error non-adaptive pooling designs
- [[knowledge/information theory/coding theory/Sequence Reconstruction\|Sequence Reconstruction]] — another decoding problem with many noisy observations

### Prerequisites
- [[knowledge/math/graph/Random Graph\|Random Graph]], [[knowledge/math/graph/Graph Theory\|Graph Theory]]
