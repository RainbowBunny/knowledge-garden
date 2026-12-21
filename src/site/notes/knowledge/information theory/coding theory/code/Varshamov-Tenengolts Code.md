---
{"dg-publish":true,"permalink":"/knowledge/information-theory/coding-theory/code/varshamov-tenengolts-code/","dg-note-properties":{"aliases":["VT Code","Varshamov–Tenengolts Code","VT Codes","Single-Deletion-Correcting Code"]}}
---

Reference:
- `[Slo02]` — N. J. A. Sloane, _On Single-Deletion-Correcting Codes_, survey, Ohio State University, 2001, pp. 273–291; arXiv math/0207197, §2: Definition 2.1, Corollary 2.3, equation (10), Theorem 2.5, the decoding algorithm: https://arxiv.org/abs/math/0207197 — read through a summarizer, not verbatim.

## Intuition

> [!intuition] Why
> One deletion destroys alignment but leaves two clues: how many $1$s the word lost, which the weight shows, and how much a weighted checksum $\sum i \, x_i$ dropped. Deleting a $0$ lowers the checksum by the number of $1$s to its right, which is at most the weight; deleting a $1$ lowers it by more than the weight. Fixing the checksum modulo $n + 1$ therefore tells the decoder which symbol was lost and where to put it back, at the cost of about $\log n$ bits — essentially the least possible for one deletion.

## Definition

> [!definition] Parameters
> - $n$: the length; $a \in \{0, 1, \dots, n\}$: the residue.
> - $x = (x_1, \dots, x_n) \in \{0, 1\}^n$: a binary word.

> [!definition] Varshamov-Tenengolts Code
> $$\mathrm{VT}_a(n) = \Big\{ x \in \{0, 1\}^n : \sum_{i=1}^{n} i \, x_i \equiv a \pmod{n + 1} \Big\},$$
> where the sum is computed in the integers.
>
> `[Slo02 Def 2.1]`. Varshamov and Tenengolts introduced these codes in 1965 for asymmetric errors; Levenshtein observed that they correct one deletion `[Slo02 §2]`.

## Property

> [!theorem] One deletion — every $\mathrm{VT}_a(n)$ corrects a single deletion
> **Scope**
> - $n \geq 1$; $0 \leq a \leq n$.
>
> ---
> **Property**
> $\mathrm{VT}_a(n)$ is a [[knowledge/information theory/coding theory/Deletion-Correcting Codes\|single-deletion-correcting code]].
>
> `[Slo02 §2]`, credited to Levenshtein (1965), who proved it with the decoding algorithm below.

> [!algorithm] Levenshtein's decoder
> Let $x \in \mathrm{VT}_a(n)$ lose the symbol $s$ at position $p$, leaving $x' = (x'_1, \dots, x'_{n-1})$. Write $L_0$, $L_1$ for the numbers of $0$s and $1$s left of $s$, and $R_0$, $R_1$ for those right of it.
> 1. Compute the weight $w = L_1 + R_1$ of $x'$.
> 2. Compute the deficiency $D = \big(a - \sum_{i=1}^{n-1} i \, x'_i\big) \bmod (n + 1)$.
> 3. If $D \leq w$, a $0$ was deleted: insert a $0$ with exactly $D$ ones to its right.
> 4. Otherwise a $1$ was deleted: insert a $1$ with exactly $D - w - 1$ zeros to its left.
>
> Deleting a $0$ lowers the checksum by $R_1 \leq w$; deleting a $1$ lowers it by $p + R_1 = 1 + w + L_0 > w$. Both are less than $n + 1$, so the residue determines them. Sloane states the case analysis; the formula for $D$ in step 2 is this note's reading of it.
>
> `[Slo02 §2]`

> [!proposition] Size — about $2^n / n$, the most possible
> **Scope**
> - $n \geq 1$; $A(n, 1)$ the largest size of a single-deletion-correcting code of length $n$.
>
> ---
> **Property**
> $$|\mathrm{VT}_0(n)| \geq 2^n / (n + 1),$$
> $$|\mathrm{VT}_0(n)| \geq |\mathrm{VT}_a(n)| \text{ for every } a,$$
> $$A(n, 1) \sim 2^n / n \text{ as } n \to \infty.$$
> So $\mathrm{VT}_0(n)$ has redundancy at most $\log_2(n + 1)$, and the optimal redundancy for one deletion is $\log_2 n + o(1)$.
>
> `[Slo02 (10), Cor 2.3(iii), Thm 2.5]`. The first bound is due to Varshamov, the asymptotic to Levenshtein. Sloane also reports, after Levenshtein (1992), that every $\mathrm{VT}_a(n)$ is a perfect single-deletion code.

## Example

> [!example] $\mathrm{VT}_0(4)$ *(own example)*
> The subsets of $\{1, 2, 3, 4\}$ with sum divisible by $5$ are $\emptyset$, $\{1, 4\}$, $\{2, 3\}$ and $\{1, 2, 3, 4\}$, so
> $$\mathrm{VT}_0(4) = \{0000, 1001, 0110, 1111\},$$
> four words, against the bound $2^4 / 5 = 3.2$.
> - Send $1001$ and delete its first symbol: $x' = 001$, $w = 1$, $\sum i \, x'_i = 3$, $D = (0 - 3) \bmod 5 = 2 > w$. A $1$ was lost, with $D - w - 1 = 0$ zeros to its left: $1001$.
> - Send $0110$ and delete its last symbol: $x' = 011$, $w = 2$, $\sum i \, x'_i = 5$, $D = 0 \leq w$. A $0$ was lost, with $0$ ones to its right: $0110$.

## Related

### Constructions
- [[knowledge/information theory/coding theory/Deletion-Correcting Codes\|Deletion-Correcting Codes]] — the general problem, with $t$ deletions

### Siblings
- [[knowledge/information theory/coding theory/code/Hamming Codes\|Hamming Codes]] — the single-substitution analogue, also with about $\log n$ redundancy

### Prerequisites
- [[knowledge/information theory/coding theory/Coding Theory\|Coding Theory]], [[knowledge/information theory/coding theory/Deletion-Correcting Codes\|Deletion-Correcting Codes]]
