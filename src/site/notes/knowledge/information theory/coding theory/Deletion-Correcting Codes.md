---
{"dg-publish":true,"permalink":"/knowledge/information-theory/coding-theory/deletion-correcting-codes/","dg-note-properties":{"aliases":["Deletion Code","Deletion-Correcting Code","t-Deletion-Correcting Code","k-Deletion Code","Edit-Correcting Code","Insertion-Deletion Code","Deletion Distance"]}}
---

Reference:
- `[Slo02]` — N. J. A. Sloane, _On Single-Deletion-Correcting Codes_, survey, Ohio State University, 2001, pp. 273–291 (as cited by `[BGZ16]`); arXiv math/0207197, §1–2: https://arxiv.org/abs/math/0207197
- `[BGZ16]` — J. Brakensiek, V. Guruswami, S. Zbarsky, _Efficient Low-Redundancy Codes for Correcting Multiple Deletions_, SODA 2016; IEEE Transactions on Information Theory 64(5), 2018; arXiv 1507.06175, Theorem 1: https://arxiv.org/abs/1507.06175
- `[SB19]` — J. Sima, J. Bruck, _Optimal k-Deletion Correcting Codes_, ISIT 2019; arXiv 1910.12247, Theorem 1: https://arxiv.org/abs/1910.12247
- `[GH21]` — V. Guruswami, J. Håstad, _Explicit Two-Deletion Codes with Redundancy Matching the Existential Bound_, IEEE Transactions on Information Theory 67, 2021, 6384–6394; arXiv 2007.10592, §1, Theorems 1.1–1.2: https://arxiv.org/abs/2007.10592
- `[ABGHK22]` — N. Alon, G. Bourla, B. Graham, X. He, N. Kravitz, _Logarithmically Larger Deletion Codes of All Distances_, arXiv 2209.11882, 2022, §1: equation (1), Theorem 1: https://arxiv.org/abs/2209.11882
- `[EnG26]` — E. En Gad, _Polynomially Larger Deletion Codes by Linear Hashing of Substring Counts_, arXiv 2609.19493, 2026, abstract (read through a mirror): https://arxiv.org/pdf/2609.19493
- `[BWHV26]` — Q. D. Bui, S. Wang, M. Hagiwara, V. K. Vu, _Seed Recycling: Explicit Codes for Mixed Synchronization Errors Matching the Leading Term of the Gilbert–Varshamov Bound_, arXiv 2610.15631 v2, 2026, §1–3.2: Theorems 1.1, 2.1, Definition 3.1, Lemma 3.2, eqs. (1), (4), Tables 1–2: https://arxiv.org/abs/2610.15631 — §3.3 onward read only through a summarizer.
- `[GSY26]` — R. Gabrys, S. Singhvi, E. Yaakobi, _Making Every Edit Count: Efficient Binary Edit Correction at the Gilbert–Varshamov Bound_, arXiv 2611.04023, 2026, §1, Theorem 1: https://arxiv.org/pdf/2611.04023
- `[XC26]` — H. Xie, Z. Chen, _Explicit Edit Codes via Multicoloring_, arXiv 2611.16835, 2026, abstract: https://arxiv.org/abs/2611.16835
- `[SGB20]` — Sima, Gabrys, Bruck, syndrome compression — as cited by `[BWHV26 §1, Table 2]` (keys SGB20b, SGB20c) and `[GSY26 §1]`; not opened.
- `[LGF25]` — Li, Gabrys, Farnoud, distributed graph colouring — as cited by `[BWHV26 §1, Table 2]` (key LGF25; `[GSY26 §1]` has LGF26); not opened.
- `[talk]` — a talk on error-correcting codes for deletions, speaker not recorded. Claims tagged `[talk]` were not found in the papers read.
- The papers were read through a summarizer (abstracts, introductions, main theorems), not verbatim; check the wording before quoting.

## Intuition

> [!intuition] Why
> A substitution changes one symbol and leaves every other symbol in place. A deletion shifts everything after it, so one deletion can make a word disagree with the original in almost every position, and the [[knowledge/information theory/coding theory/weight/Hamming Distance\|Hamming Distance]] says nothing useful. Deletions and insertions arise whenever sender and receiver lose synchronization, as in [[knowledge/information theory/coding theory/DNA Data Storage\|DNA Data Storage]] and racetrack memories `[BWHV26 §1]`.
>
> The question is the same as for substitutions: how much redundancy $n - \log_2 |\mathcal C|$ does it take to correct $t$ errors? For $t$ substitutions, BCH codes need about $t \log n$, which meets the sphere-packing bound `[talk]`. For $t$ deletions the best redundancy lies between $t \log n$ and $2t \log n$ `[GH21 §1]`, and almost all the work on deletion codes is about closing that gap with explicit codes.

## Definition

> [!definition] Parameters
> - $n$: the length; $t$: the number of errors, fixed while $n \to \infty$.
> - $\mathcal C \subseteq \{0, 1\}^n$: a binary code.
> - $r(\mathcal C) = n - \log_2 |\mathcal C|$: its **redundancy** `[GSY26 Thm 1]`.

> [!definition] Deletion-Correcting Code
> $\mathcal C$ **corrects $t$ deletions** if every word obtained from a codeword by deleting $t$ symbols determines that codeword; equivalently, no two distinct codewords have a common subsequence of length $n - t$.
>
> The largest such code, of size $D(n, t)$, is an independent set of maximum size in the **$t$-deletion graph** on $\{0, 1\}^n$, which joins two words with a common subsequence of length $n - t$ `[ABGHK22 §1]`.

> [!definition] Deletion Distance
> The **deletion distance** $\mathrm{dd}(u, v)$ is half the smallest number of deletions and insertions that change $u$ into $v$. $\mathcal C$ corrects $e$ deletions iff $\mathrm{dd}(u, v) \geq e + 1$ for all distinct $u, v \in \mathcal C$.
>
> `[Slo02 §1]`

> [!remark] Deletions, insertions and edits
> - A code that corrects $t$ deletions also corrects any combination of $t$ insertions and deletions; `[BGZ16]` credits this to Levenshtein (1966).
> - A code **corrects $t$ edits** if it corrects any combination of at most $t$ insertions, deletions and substitutions `[GSY26 Thm 1]`. Counting all three operations gives the edit (Levenshtein) distance `[talk]`.

## Property

### Deletions and erasures

> [!proposition] Deletions are harder than erasures — and a Singleton-type bound
> **Scope**
> - $\mathcal C \subseteq \{0, 1\}^n$ corrects $t$ deletions.
>
> ---
> **Property**
> $\mathcal C$ corrects $t$ erasures.
> $|\mathcal C| \leq 2^{n - t}$.

> [!intuition] Why
> An erasure is a deletion whose position the receiver is told. Forgetting the positions turns erasures into deletions, and dropping the last $t$ symbols is one particular deletion pattern.

> [!proof] Proof
> Erasures: from a word with $t$ erased positions, drop those positions; what is left is the codeword with $t$ deletions, which determines it. Bound: if two codewords agreed outside their last $t$ positions, deleting those $t$ symbols from both would leave a common subsequence of length $n - t$; so dropping the last $t$ symbols is injective on $\mathcal C$.
>
> *Own derivation*. The talk states that deletions are stronger than erasures and lists the Singleton bound `[talk]`; for fixed $t$ the bound is far weaker than Levenshtein's below.

### Redundancy bounds

> [!theorem] Levenshtein's bounds — optimal redundancy lies between $t \log n$ and $2t \log n$
> **Scope**
> - $t \geq 1$ fixed, $n \to \infty$; $D(n, t)$ the largest size of a binary $t$-deletion-correcting code.
>
> ---
> **Property**
> $$\Omega_t\!\left(2^n / n^{2t}\right) \leq D(n, t),$$
> $$D(n, t) \leq O_t\!\left(2^n / n^t\right).$$
> So the optimal redundancy is at least $t \log n - O_t(1)$ and at most $2t \log n + O_t(1)$.
>
> `[ABGHK22 (1)]` `[GH21 §1]`. Levenshtein, 1965. The lower bound on $D(n, t)$ is the greedy, Gilbert–Varshamov-type argument, as for [[knowledge/information theory/coding theory/Coding Theory Bounds#Sphere-Covering Lower Bounds\|substitutions]].

> [!theorem] Beyond the greedy bound — existence of larger codes
> **Scope**
> - $t \geq 2$ fixed, $n \to \infty$.
>
> ---
> **Property**
> $$D(n, t) \geq \Omega_t\!\left(2^n \log n / n^{2t}\right),$$
> that is, redundancy $2t \log n - \log \log n + O_t(1)$ `[ABGHK22 Thm 1]`. There are codes with redundancy
> $$(2t - 1) \log n + O_t(\log \log n)$$
> `[EnG26]`.
>
> Both are existential. The first improves the greedy bound by a $\log n$ factor in size, by counting triangles in the deletion graph; the redundancy form is computed here from the size bound. The second lowers the leading coefficient from $2t$ to $2t - 1$, by random linear hashing of substring counts; for two deletions it gives $3 \log n + O(\log \log n)$.

### Explicit constructions

| errors | redundancy | source |
| --- | --- | --- |
| 1 deletion | $\log n + O(1)$ | [[knowledge/information theory/coding theory/code/Varshamov-Tenengolts Code\|Varshamov-Tenengolts Code]], `[Slo02 §2]` |
| $t$ deletions | $O(t^2 \log t \log n)$, encoding and decoding in $O_t(n \log^4 n)$ | `[BGZ16 Thm 1]` |
| $t$ deletions | $8t \log n + o(\log n)$ | `[SB19 Thm 1]` |
| $t$ deletions, syndrome compression | $4t \log n + o(\log n)$ | `[SGB20]`, as cited by `[BWHV26 §1]` |
| $t$ edits, distributed graph colouring | $4t \log n + O(\log \log n)$ | `[LGF25]`, as cited by `[BWHV26 §1]` |
| $t \geq 3$ deletions, best explicit before 2026 | $(4t - 1) \log n + o(\log n)$ | as summarised by `[BWHV26]` |
| 2 deletions | about $8 \log n$ (Gabrys–Sala); about $7 \log n$ (Sima et al.) | as cited by `[GH21 §1]` |
| 2 deletions | $4 \log n + O(\log \log n)$ | `[GH21 Thm 1.1]` |
| 2 deletions, list of size 2 | $3 \log n + O(\log \log n)$ | `[GH21 Thm 1.2]` |
| $t$ edits and adjacent transpositions | $2t \log n + 2t \log \log n + O_t(\log \log \log n)$ | `[BWHV26 Thm 1.1(a)]` |
| $t$ edits | $2t \log n + O_t(1)$ | `[GSY26 Thm 1]` |
| $t$ edits, $q$-ary | $2t \log_q n + O_{q, t}(\log \log n)$ | `[XC26]` |

> [!remark] Where the explicit codes stand
> Since late 2026 explicit codes reach the greedy bound $2t \log n + O_t(1)$ `[GSY26]`, so the talk's question — $t$ deletions with $2t \log n$ redundancy, explicitly `[talk]` — has an answer. The open gap is now between $t \log n$ and the existential $(2t - 1) \log n$; for two deletions, between $2 \log n$ and $3 \log n$. `[GH21 §1]` asked whether two deletions can be corrected with less than $4 \log n$ redundancy; `[EnG26]` answers yes, non-constructively.

> [!remark] Differences between the sources
> - `[GSY26 §1]` cites Bui, Wang and Vu for explicit codes with $(2t + 1) \log n + O_t(\log \log n)$ redundancy, while the abstract of `[BWHV26]` states $2t \log n + 2t \log \log n + O_t(\log \log \log n)$; the two may be different versions of the work.
> - The talk lists a construction with $4k \log n$ redundancy attributed to Bruck `[talk]`; in `[SB19]` the $4k \log n$ appears only as one of the two hashes that make up its $8k \log n$ redundancy.
> - The talk dates the $2t \log n - \log \log n$ existence result to 2024 `[talk]`; its arXiv version is from 2022 `[ABGHK22]`.
> - `[BGZ16]`: the published versions claimed that linear $k$-deletion codes have rate at most about $1/(k + 1)$; the arXiv version withdraws that claim.
> - The talk describes the tag as $(a, h_a(x))$, so that only the seed needs protection `[talk]`. In `[BWHV26 eq. (4), §3.1]` the tag is $(a, \lambda, \pi(\lambda P_x(a)))$, and the whole tag is protected by the tag code.
> - The talk dates distributed graph colouring to 2025 `[talk]`; `[BWHV26]` cites it as LGF25 and `[GSY26]` as LGF26.

### Hashing techniques

> [!intuition] Why
> Most explicit constructions share one skeleton `[BWHV26 §1.2]`. Send the message $x$ unchanged, followed by a short **tag** computed from it, and protect only the tag with a stronger code. The tag only has to separate $x$ from its **confusable** words $\Gamma(x)$, the at most $L$ words that the channel can turn into an output shared with $x$; for $t$ deletions $L = O_t(n^{2t})$ *(own remark)*. A tag with $L + 1$ values can always do this, which is the greedy bound: redundancy $\log(L + 1) = 2t \log n + O_t(1)$ `[BWHV26 §1]`. The techniques differ in how close to $\log L$ bits an explicit tag gets.

> [!definition] Polynomial Hash and Good Seed
> Pad $x \in \{0, 1\}^m$ to $k = \lceil m / b \rceil$ blocks of $b$ bits, read them as $X_0, \dots, X_{k-1} \in \mathbb F_{2^b}$, and put
> $$P_x(Z) = \sum_{i=0}^{k-1} X_i Z^i.$$
> A **seed** $a \in \mathbb F_{2^b}$ is **good** for $x$ if $P_x(a) \neq P_{x'}(a)$ for every $x' \in \Gamma(x)$. $\mathrm{Good}_1(x)$ is the set of good seeds.
>
> `[BWHV26 §2.1]`

> [!proposition] More than half of the seeds are good
> **Scope**
> - $|\Gamma(x)| \leq L$, $Q = 2^b$, and $2^b \geq 2L \lceil m / b \rceil$.
>
> ---
> **Property**
> $$|\mathrm{Good}_1(x)| \geq Q - L(k - 1) > Q / 2.$$

> [!intuition] Why
> Each competitor can spoil only as many seeds as a polynomial of degree $k - 1$ has roots.

> [!proof] Proof
> For $x' \in \Gamma(x)$, $P_x - P_{x'}$ is a nonzero polynomial of degree at most $k - 1$, so at most $k - 1$ seeds are roots of it. A seed is bad only if it is a root for some $x'$, so at most $L(k - 1)$ seeds are bad, and $L(k - 1) < Lk \leq Q / 2$ by the condition on $b$.
>
> `[BWHV26 §2.1, eq. (1)]`

> [!algorithm] Seed recycling — the seed carries message bits
> 1. Read $b - 1$ further message bits $\sigma$ as a rank $v = 1 + \mathrm{val}(\sigma) \leq 2^{b-1}$, and let the seed $a$ be the $v$-th element of $\mathrm{Good}_1(x)$ in a fixed order on $\mathbb F_{2^b}$. There are more than $2^{b-1}$ good seeds, so $a$ exists.
> 2. Choose a second seed $\lambda$ in the same way, from further message bits $\tau$, among the seeds good for $(x, a)$; this needs $2^r \geq 2L$.
> 3. Form the tag $\mathrm{Tag}(x, \sigma, \tau) = \big(a, \lambda, \pi(\lambda \cdot P_x(a))\big)$ of $2b + r$ bits, where $\pi$ keeps $r$ bits.
> 4. Send $x \,\|\, \mathcal A(\mathrm{Tag}(x, \sigma, \tau))$, the tag encoded by a **tag code** $\mathcal A$.
>
> The decoder recovers $x$, rebuilds the same ordered lists of good seeds, and reads $\sigma$ and $\tau$ back from the ranks of $a$ and $\lambda$.
>
> `[BWHV26 §1.2, §2.1–2.2, eqs. (2), (4), §3.1]`

> [!theorem] Seed recycling costs less than $\log L + 4$ bits
> **Scope**
> - The tag above, with $r = \lceil \log(2L) \rceil$.
>
> ---
> **Property**
> The tag has $2b + r$ bits and carries $2(b - 1)$ message bits, so its net cost is $r + 2 < \log L + 4$.
> Protecting it adds $N - h$ bits, where $h = 2b + r$ and $N$ is the length of the encoded tag, for a total redundancy of $(r + 2) + (N - h)$.
>
> `[BWHV26 Thm 2.1(c), Lemma 3.2]`. A splittability condition on the error model (Def 3.1) is what lets the tag be protected on its own. §3.3 bounds $N - h$ for Damerau–Levenshtein errors, which leads to `[BWHV26 Thm 1.1(a)]`; that section was read only through a summarizer.

> [!remark] Three ways to build the tag
> | technique | net tag cost | source |
> | --- | --- | --- |
> | syndrome compression | $2 \log L + o(\log n)$ | `[SGB20]`, as cited by `[BWHV26 Table 2]` |
> | distributed graph colouring, with Linial's colouring | $2 \log L + O(\log \log n)$ | `[LGF25]`, as cited by `[BWHV26 Table 2]` |
> | seed recycling | $< \log L + 4$, plus the cost of protecting the tag | `[BWHV26 Thm 2.1(c)]` |
>
> With $L = O_t(n^{2t})$, a cost of $2 \log L$ is about $4t \log n$, the redundancy of the first two in the table of explicit constructions, and $\log L$ is about $2t \log n$, the greedy bound *(own remark)*.

## Variant

> [!definition] Damerau–Levenshtein Distance
> An **adjacent transposition** swaps two neighbouring symbols, $u_i u_{i+1} \mapsto u_{i+1} u_i$. The **Damerau–Levenshtein distance** $d_{\mathrm{DL}}(u, v)$ is the least number of insertions, deletions, substitutions and adjacent transpositions that turn $u$ into $v$.
>
> `[BWHV26 §1]`, after Damerau (1964); the formal definition in `[BWHV26 §4]` was read only through a summarizer. With $d_{\mathrm L}$ the edit distance, $d_{\mathrm{DL}} \leq d_{\mathrm L} \leq 2 d_{\mathrm{DL}}$: every edit is also allowed in $d_{\mathrm{DL}}$, and a transposition is at most two substitutions *(own derivation)*.

> [!remark] Other channels named in the talk `[talk]`
> - **Sticky** insertions and deletions, which the talk calls useful because other problems can be transformed into that form.
> - **Criss-cross** errors.
>
> Neither was found in the papers read. `[BWHV26 §1]` names $q$-ary deletions, permutation codes and $\ell$-symbol read channels as related channels it does not treat; [[knowledge/information theory/coding theory/Symbol-Pair Codes\|Symbol-Pair Codes]] are the case $\ell = 2$.

> [!remark] Deletions in permutations
> For permutation codes there are two deletion models: the surviving values stay unchanged, or the surviving sequence is standardized back to a permutation. Order-optimal systematic codes reach redundancy $4t \log n + O_t(1)$ and $(7t - 1)\log n + O_t(1)$ respectively (Wu, Bui, Niu, Vu and Wang, 2026); see [[knowledge/information theory/coding theory/Permutation Codes\|Permutation Codes]].

## Related

### Instantiations
- [[knowledge/information theory/coding theory/code/Varshamov-Tenengolts Code\|Varshamov-Tenengolts Code]] — one deletion with $\log n + O(1)$ redundancy

### Siblings
- [[knowledge/information theory/coding theory/Coding Theory Bounds\|Coding Theory Bounds]] — the same questions for substitutions, measured with the [[knowledge/information theory/coding theory/weight/Hamming Distance\|Hamming Distance]]
- [[knowledge/information theory/coding theory/Cyclic Codes\|Cyclic Codes]] — BCH codes, near-optimal for substitutions
- [[knowledge/information theory/coding theory/Constrained Codes\|Constrained Codes]] — avoid the patterns that cause errors, instead of correcting them
- [[knowledge/information theory/coding theory/Sequence Reconstruction\|Sequence Reconstruction]] — many noisy copies instead of one

### Prerequisites
- [[knowledge/information theory/coding theory/Coding Theory\|Coding Theory]]
