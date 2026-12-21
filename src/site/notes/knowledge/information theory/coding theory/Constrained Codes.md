---
{"dg-publish":true,"permalink":"/knowledge/information-theory/coding-theory/constrained-codes/","dg-note-properties":{"aliases":["Constrained Code","Constraint Code","Constrained Coding","GC-Content Balance","GC Balance","Homopolymer Run Constraint","Runlength Constraint","Positioning Sequence","Robust Positioning Sequence"]}}
---

Reference:
- `[IC18]` — K. A. S. Immink, K. Cai, _Properties and Constructions of Constrained Codes for DNA-Based Data Storage_, arXiv 1812.06798, 2018, §I–V: eqs. (2), (20), Table I, Construction I: https://arxiv.org/abs/1812.06798
- `[CDKLW19]` — Y. M. Chee, D. T. Dao, H. M. Kiah, S. Ling, H. Wei, _Robust Positioning Patterns with Low Redundancy_, arXiv 1912.13301, 2019 (part of it at SODA 2019), §1–3: Proposition 2.1, Corollary 3.12, Theorem 3.13: https://arxiv.org/abs/1912.13301
- `[talk]` — a talk on error-correcting codes for deletions, speaker not recorded. Claims tagged `[talk]` were not found in the papers read.
- `[CDKLW19]` was read only in part, through a summarizer; check the wording before quoting.

## Intuition

> [!intuition] Why
> An error-correcting code repairs errors after they happen. A constrained code makes them rarer by never writing the patterns the medium handles badly. In DNA storage, long runs of one nucleotide and strands with too much or too little G and C are synthesised and sequenced with more errors, so the stored words avoid both `[IC18 §I]`.
>
> A positioning sequence is a constraint of another kind: every window of the sequence must be different, so that reading one short window tells you where you are. A robust positioning sequence keeps this true after a few read errors, by making the windows a code `[CDKLW19 §1]`.
>
> The talk divides coding into error-correcting, constrained and rewriting codes `[talk]`.

## Definition

> [!definition] Parameters
> - $\Sigma = \{G, C, A, T\}$, identified with $\{0, 1, 2, 3\}$ in this order `[IC18 §II]`.
> - $x = (x_1, \dots, x_n) \in \Sigma^n$: a strand of length $n$.
> - $m \geq 1$: the longest allowed run.

> [!definition] GC-Content Balance
> The **AT-content** $w_4(x)$ of $x$ is the number of positions holding $A$ or $T$, and its **relative unbalance** is
> $$\alpha(x) = \left| \frac{w_4(x)}{n} - \frac12 \right|.$$
> $x$ is **balanced** if $\alpha(x) = 0$: half its symbols are $G$ or $C$. For DNA a **weak balance constraint**, a small bound on $\alpha$, is enough.
>
> `[IC18 §II]`

> [!definition] Homopolymer Run Constraint
> $x$ satisfies the **maximum run constraint** $m$ if no symbol occurs more than $m$ times in a row: no substring $s^{m+1}$ with $s \in \Sigma$.
>
> `[IC18 §IV]`

> [!definition] Positioning Sequence
> A $q$-ary sequence $s$ is a **positioning sequence** of strength $n$ if its length-$n$ windows, the substrings $s_i \dots s_{i+n-1}$, are pairwise distinct.
>
> It is an **$(n, d)$-robust positioning sequence** (RPS) if any two distinct windows are at [[knowledge/information theory/coding theory/weight/Hamming Distance\|Hamming Distance]] at least $d$: the windows form a code of length $n$ and minimum distance $d$. $P_q(n, d)$ is the largest length of such a sequence.
>
> `[CDKLW19 §1–2]`. The two-dimensional versions are positioning patterns and robust positioning arrays.

> [!remark] De Bruijn sequences are the extreme case
> A [[knowledge/math/graph/De Bruijn Graph#Definition\|de Bruijn sequence]] of order $n$ contains every length-$n$ string exactly once, so it is a positioning sequence of the largest possible length, with $d = 1$ *(own remark)*. `[CDKLW19 §1]` lists de Bruijn sequences, m-sequences, perfect maps and pseudorandom arrays as the classical positioning patterns.

## Property

> [!theorem] Capacity of the run constraint
> **Scope**
> - $q$-ary words with maximum run $m$.
>
> ---
> **Property**
> The capacity is $C_q(m) = \log_2 \lambda$, where $\lambda$ is the largest real root of
> $$x^{m+1} - q x^m + q - 1 = 0.$$
> For DNA, $C_4(3) \approx 1.9824$ bits per nucleotide, against $2$ with no constraint.
>
> `[IC18 (20), Table I]`. The base-2 logarithm is read off Table I: for $m = 3$ the root is $\lambda \approx 3.9514$ and $\log_2 \lambda \approx 1.9824$. For $m = 1$ the equation is $(x - 1)(x - 3) = 0$, giving $\log_2 3$, the rate of words with no repeated neighbours *(own check)*.

> [!algorithm] Construction I — balanced strands from a balanced binary word
> Take a balanced binary word $u \in \{0, 1\}^n$ and free bits $y_1, \dots, y_n$, and write the nucleotides
> $$v_i = y_i + 2u_i \in \{0, 1, 2, 3\}.$$
> Then $v_i \in \{A, T\} = \{2, 3\}$ exactly when $u_i = 1$, so $w_4(v)$ is the weight of $u$ and $v$ is balanced. Each nucleotide carries one free bit, and the balanced code costs the rest.
>
> `[IC18 §III-A, Construction I, eq. (2)]`. The indexing of the free bits is simplified here.

> [!remark] The talk's mapping is the same split *(own derivation)*
> The talk maps $A, T$ to $00, 11$ and $C, G$ to $01, 10$ `[talk]`. A nucleotide is then $G$ or $C$ exactly when its two bits differ, so a strand is GC-balanced exactly when the XORs of its bit pairs form a balanced binary word. The XOR plays the part of $u_i$ in Construction I, and one bit of each pair stays free.

> [!theorem] Robust positioning sequences with low redundancy
> **Scope**
> - Binary $(n, d)$-RPS; their redundancy is $n - \log_2 N$ for a sequence of length $N$, the redundancy of its windows as a code *(own reading)*.
>
> ---
> **Property**
> Every $(n, d)$-RPS has redundancy at least $\lfloor (d - 1)/2 \rfloor \log n + O(1)$, by sphere packing.
> There are binary $(n, d)$-RPS with redundancy at most $3d \log n + 6.5 \log n + O(1)$.
> They have a locating algorithm that corrects $\lfloor (d - 1)/2 \rfloor$ errors in a window in time $O(n^3)$.
>
> `[CDKLW19 Prop 2.1, Cor 3.12, Thm 3.13]`. The paper also builds binary robust positioning arrays within a constant factor of optimal redundancy (§1); one of their constants differs between the introduction and §4 in the version read.

> [!remark] Other constraints in the talk `[talk]`
> The talk lists ICI constraints (presumably inter-cell interference in flash memory) together with de Bruijn sequences and graphs, positioning sequences and robust positioning sequences. ICI was not in the papers read.

## Related

### Siblings
- [[knowledge/information theory/coding theory/Deletion-Correcting Codes\|Deletion-Correcting Codes]] — the errors these constraints make rarer
- [[knowledge/information theory/coding theory/Sequence Reconstruction\|Sequence Reconstruction]] — decoding from many noisy reads
- [[knowledge/information theory/coding theory/DNA Data Storage\|DNA Data Storage]] — the application behind GC balance and run constraints

### Prerequisites
- [[knowledge/information theory/coding theory/Coding Theory\|Coding Theory]], [[knowledge/information theory/coding theory/weight/Hamming Distance\|Hamming Distance]], [[knowledge/math/graph/De Bruijn Graph\|De Bruijn Graph]]
