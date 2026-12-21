---
{"dg-publish":true,"permalink":"/knowledge/information-theory/coding-theory/symbol-pair-codes/","dg-note-properties":{"aliases":["Symbol-Pair Code","Symbol-Pair Metric","Pair Distance","Pair Weight","Symbol-Pair Read Channel"]}}
---

Reference:
- `[CJK+12]` — Y. M. Chee, L. Ji, H. M. Kiah, C. Wang, J. Yin, _Maximum Distance Separable Codes for Symbol-Pair Read Channels_, arXiv 1211.1728, 2012, §1–2: Proposition 2.1, Theorem 2.1: https://arxiv.org/abs/1211.1728
- `[CB11]` — Y. Cassuto, M. Blaum, _Codes for Symbol-Pair Read Channels_, ISIT 2010; IEEE Transactions on Information Theory 57(12), 2011, 8011–8020 — as cited by `[CJK+12]`; not opened.
- `[JPS24]` — V. P. Jha, U. Parampalli, A. K. Singh, _A Symbol-Pair Decoder for CSS Codes_, arXiv 2409.10979, 2024, abstract: https://arxiv.org/abs/2409.10979
- `[talk]` — a talk on quantum error correction, speaker not recorded. Its symbol-pair construction, attributed to Jha, Parampalli and Singh, could not be read; claims tagged `[talk]` are unverified.
- The sources were read through a summarizer, not verbatim; check the wording before quoting.

## Intuition

> [!intuition] Why
> Some storage devices cannot read one symbol at a time: each read returns a symbol together with its neighbour. Errors then hit *pairs*, and the right measure of distance counts the overlapping pairs in which two words differ `[CJK+12 §1]`. A code is good for this channel when that pair distance is large.
>
> The same count appears in quantum codes. A Pauli error on $n$ qubits is a pair of binary vectors, its $X$ part and its $Z$ part, and its weight counts the positions where either part is nonzero. Pairing each bit with its neighbour turns the symbol-pair weight into this quantum weight, which is how symbol-pair decoders can be lifted to [[knowledge/information theory/coding theory/quantum/CSS Code\|CSS codes]] `[JPS24]`.

## Definition

> [!definition] Parameters
> - $u = (u_0, \dots, u_{n-1}) \in \mathbb F_q^n$; indices are taken modulo $n$.

> [!definition] Symbol-Pair Metric
> The **pair-read vector** of $u$ is
> $$\pi(u) = \big((u_0, u_1), (u_1, u_2), \dots, (u_{n-2}, u_{n-1}), (u_{n-1}, u_0)\big).$$
> The **pair distance** is the Hamming distance between pair-read vectors,
> $$D_p(u, v) = D_H(\pi(u), \pi(v)) = |\{ i \in \mathbb Z_n : (u_i, u_{i+1}) \neq (v_i, v_{i+1}) \}|,$$
> and the **pair weight** is $\mathrm{wt}_p(u) = D_p(u, 0)$. A **symbol-pair code** of length $n$ and pair distance $d$ is an $(n, d)_q$ symbol-pair code.
>
> `[CJK+12 §2, Def 4.2]`, after `[CB11]`.

## Property

> [!proposition] Pair distance against Hamming distance
> **Scope**
> - $u, v \in \mathbb F_q^n$ with $0 < D_H(u, v) < n$.
>
> ---
> **Property**
> $$D_H(u, v) + 1 \leq D_p(u, v),$$
> $$D_p(u, v) \leq 2 D_H(u, v).$$
> When $D_H(u, v)$ is $0$ or $n$, $D_p(u, v) = D_H(u, v)$.
>
> `[CJK+12 Prop 2.1]`, due to `[CB11]`.

> [!theorem] Singleton bound for symbol-pair codes — at most $q^{n - d + 2}$ codewords
> **Scope**
> - $q \geq 2$, $2 \leq d \leq n$; $C$ an $(n, d)_q$ symbol-pair code.
>
> ---
> **Property**
> $$|C| \leq q^{n - d + 2}.$$
> Codes meeting it are **MDS symbol-pair codes**.
>
> `[CJK+12 Thm 2.1]`. Deleting the last $d - 2$ coordinates keeps the codewords distinct, since $d - 2$ consecutive coordinates contribute at most $d - 1$ to the pair distance. MDS symbol-pair codes can be as long as $\Omega(q^2)$, against $O(q)$ conjectured for classical MDS codes `[CJK+12]`.

### From symbol-pair codes to quantum codes

> [!remark] The symplectic weight is a pair weight *(own derivation)*
> Write an $n$-qubit Pauli error, up to phase, as $(x \mid z) \in \mathbb F_2^{2n}$, its $X$ and $Z$ parts; its **symplectic weight** is $|\{ i : (x_i, z_i) \neq (0, 0) \}|$. For the cyclic shift $R(a)_i = a_{i+1}$, the embedding
> $$\mathrm{Emb}_R(a) = (a \mid R(a))$$
> has symplectic weight $|\{ i : (a_i, a_{i+1}) \neq (0, 0) \}| = \mathrm{wt}_p(a)$. So a binary code with large pair distance embeds as a set of Pauli operators with large weight. The embedding $\mathrm{Emb}_R$ and the reading of $R$ as the shift are from the talk `[talk]`; `[JPS24]` relates symplectic weight to symbol-pair weight and uses it to decode CSS codes built from cyclic codes beyond their Hamming-metric capability.

> [!remark] The construction sketched in the talk `[talk]`
> - $\mathrm{Emb}_R$ maps a basis of $C$ to a basis of $\mathrm{Emb}_R(C)$.
> - The image is symplectic self-orthogonal, so it defines a stabilizer: an additive quantum code from a binary code in the symbol-pair metric, attributed to Jha, Parampalli and Singh.
> - A relaxation, RL-isotropy, and constructions from cyclic LCD codes ([[knowledge/information theory/coding theory/Linear Code#Linear complementary dual codes\|Linear Code#Linear complementary dual codes]]).
>
> Not checked: the paper could not be opened. Self-orthogonality is a condition on $C$ — for the shift embedding it reads $a \cdot R(b) + R(a) \cdot b = 0$ for all $a, b \in C$ *(own derivation)*.

## Related

### Siblings
- [[knowledge/information theory/coding theory/weight/Hamming Distance\|Hamming Distance]] — the one-symbol-at-a-time metric
- [[knowledge/information theory/coding theory/Deletion-Correcting Codes\|Deletion-Correcting Codes]] — another channel the Hamming metric does not fit

### Constructions
- [[knowledge/information theory/coding theory/quantum/CSS Code\|CSS Code]], [[knowledge/information theory/coding theory/quantum/Stabilizer Code\|Stabilizer Code]] — quantum codes that symbol-pair decoders apply to

### Prerequisites
- [[knowledge/information theory/coding theory/Linear Code\|Linear Code]], [[knowledge/information theory/coding theory/Coding Theory\|Coding Theory]]
