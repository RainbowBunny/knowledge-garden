---
{"dg-publish":true,"permalink":"/knowledge/information-theory/coding-theory/sequence-reconstruction/","dg-note-properties":{"aliases":["Sequence Reconstruction Problem","Levenshtein's Sequence Reconstruction Problem","Reconstruction Code","List Decoding","List-Decoding"]}}
---

Reference:
- `[SKSY24]` — O. Sabary, H. M. Kiah, P. H. Siegel, E. Yaakobi, _Survey for a Decade of Coding for DNA Storage_, IEEE Transactions on Molecular, Biological, and Multi-Scale Communications 10(2), 2024, §I–III: eq. (1): https://cmrr-star.ucsd.edu/static/pubs/Survey_for_a_Decade_of_Coding_for_DNA_Storage.pdf
- `[JLL22]` — V. Junnila, T. Laihonen, T. Lehtilä, _The Levenshtein's Sequence Reconstruction Problem and the Length of the List_, arXiv 2211.08812, 2022 (part of it at ISIT 2022), §1: Theorems 1, 4, 5: https://arxiv.org/abs/2211.08812
- `[talk]` — a talk on error-correcting codes for deletions, speaker not recorded. Claims tagged `[talk]` were not found in the papers read.
- Both papers were read only in part, through a summarizer; check the wording before quoting.

## Intuition

> [!intuition] Why
> Ordinary decoding gets one noisy copy and must return one word. Two relaxations help when that asks too much.
> - **List decoding** returns a short list that contains the sent word `[talk]`.
> - **Sequence reconstruction**, posed by Levenshtein, gets many noisy copies of one word, each through its own channel, and asks how many copies make the word unique `[SKSY24 §II]`.
>
> DNA storage produces exactly this situation: each strand is stored in many copies and read many times `[SKSY24 §I, §III-C]`. The two ideas meet when there are too few copies for a unique answer and the decoder returns a list `[JLL22 §1]`.

## Definition

> [!definition] Parameters
> - $\mathcal C$: a code of length $n$.
> - $B(c)$: the **error ball** of $c$, the outputs one channel can produce from $c$; for example all words within Hamming distance $t$, or all words with $t$ deletions.
> - $N$: the number of channels, so the number of distinct outputs received.

> [!definition] Sequence Reconstruction
> A codeword $x \in \mathcal C$ is sent over $N$ channels, each producing an output in $B(x)$; the $N$ outputs are distinct. The decoder must recover $x$ from them. The difficulty is measured by the **largest intersection**
> $$\nu(\mathcal C; B) = \max_{c \neq c' \in \mathcal C} |B(c) \cap B(c')|.$$
> A code is an **$(n, N; B)$-reconstruction code** if $\nu(\mathcal C; B) < N$, and $\rho(n, N; B)$ is the least redundancy of such a code.
>
> `[SKSY24 §II, eq. (1), §II-B]`, posed by Levenshtein in 2001.

> [!definition] List Size
> Let $\mathcal C$ correct $e$ substitution errors and let each channel make at most $t = e + \ell$ substitutions, $\ell \geq 1$. For outputs $Y = \{y_1, \dots, y_N\}$, the decoder returns
> $$T(Y) = \mathcal C \cap \bigcap_{i=1}^N B_t(y_i),$$
> the codewords consistent with every output. The **list size** $\mathcal L$ is the largest $|T(Y)|$ over all possible $Y$.
>
> `[JLL22 §1]`

## Property

> [!theorem] Levenshtein's threshold — $\nu + 1$ outputs determine the word
> **Scope**
> - $\mathcal C$, $B$ and $N$ as above.
>
> ---
> **Property**
> Every set of $N$ distinct outputs determines $x$ if and only if $N \geq \nu(\mathcal C; B) + 1$.

> [!intuition] Why
> Two codewords can share at most $\nu$ outputs; one more output tells them apart.

> [!proof] Proof
> If $N \leq \nu$, pick $c \neq c'$ with $|B(c) \cap B(c')| = \nu$; any $N$ outputs in the intersection fit both. If $N \geq \nu + 1$, two codewords $c \neq c'$ that both fit the outputs would have $N > \nu$ common outputs, which is impossible.
>
> *Own proof*; `[SKSY24 §II]` states that Levenshtein showed at least $\nu(\mathcal C; B) + 1$ reads are needed.

> [!theorem] Channels needed for a unique answer under substitutions
> **Scope**
> - $\mathcal C$ correcting $e$ errors, channels with at most $t = e + \ell$ substitutions.
>
> ---
> **Property**
> $\mathcal L \leq 1$ when
> $$N \geq \sum_{i=0}^{\ell - 1} \binom{n - 2e - 1}{i} \sum_{k = e + 1 + i - \ell}^{t - i} \binom{2e + 1}{k} + 1.$$
>
> `[JLL22 Thm 1]`, due to Levenshtein.

> [!theorem] With fewer channels, a short list
> **Scope**
> - As above; $V(n, r)$ the size of a Hamming ball of radius $r$.
>
> ---
> **Property**
> If $N \geq V(n, \ell - 1) + 1$, then $\mathcal L < 2^\ell$: the list size does not depend on $n$.
> If $N \leq V(n, \ell - 1)$, then $\mathcal L \geq \lfloor n / (e + 1) \rfloor$: the list grows with $n$.
>
> `[JLL22 Thms 4–5]`, quoted there from earlier work. So $V(n, \ell - 1) + 1$ channels is the threshold for a list of constant size.

> [!remark] Applications named in the talk `[talk]`
> - List decoding: wireless networks, and [[knowledge/cryptography/primitive/public-key encryption/Traitor Tracing Encryption Scheme\|traitor tracing]].
> - Reconstruction: repeated speech.
>
> DNA storage is the application in the papers read `[SKSY24 §I]` `[JLL22 §1]`.

## Related

### Siblings
- [[knowledge/information theory/coding theory/Deletion-Correcting Codes\|Deletion-Correcting Codes]] — the single-copy problem for deletions
- [[knowledge/information theory/coding theory/Constrained Codes\|Constrained Codes]] — the other coding tool of DNA storage
- [[knowledge/information theory/coding theory/DNA Data Storage\|DNA Data Storage]] — where each strand is read many times

### Prerequisites
- [[knowledge/information theory/coding theory/Coding Theory#Decoding Rule\|Coding Theory#Decoding Rule]], [[knowledge/information theory/coding theory/weight/Hamming Sphere\|Hamming Sphere]], [[knowledge/information theory/coding theory/Code Distance\|Code Distance]]
