---
{"dg-publish":true,"permalink":"/knowledge/information-theory/coding-theory/permutation-codes/","dg-note-properties":{"status":"seed","aliases":["Permutation Code","Multipermutation Code","Rank Modulation"]}}
---

Reference:
- `[WBNVW26]` — B. Wu, Q. D. Bui, K. Niu, V. K. Vu, S. Wang, _Order-Optimal Systematic Permutation Codes for Correcting t Deletions_, arXiv 2609.37578, 2026, abstract: https://arxiv.org/abs/2609.37578
- `[CZ22]` — Y. M. Chee, H. Zhang, _Neural Network Decoders for Permutation Codes Correcting Different Errors_, arXiv 2206.03315, 2022, abstract: https://arxiv.org/abs/2206.03315
- `[talk]` — talks by S. Wang (permutation codes for deletions) and H. Zhang (Viterbi-like algorithms with neural networks). Claims tagged `[talk]` were not checked.

## Intuition

> [!intuition] Why
> A **permutation code** is a set of permutations of $\{1, \dots, n\}$. Two applications motivate it:
> - **Power-line communication** with $M$-ary frequency-shift keying, where each symbol is a frequency. A permutation uses every frequency exactly once, so a narrowband disturbance or an impulse damages only one row or column of the time–frequency matrix `[talk]`.
> - **Rank modulation** in flash memory, which stores data in the relative order of cell levels `[CZ22]`.

## To learn

- **Deletions.** `[WBNVW26]` builds systematic codes correcting $t$ deletions under two models:
  - **symbol-invariant deletions**, where the surviving values stay unchanged: $4t$ markers, redundancy $4t \log n + O_t(1)$;
  - **permutation-invariant deletions**, where the surviving sequence is standardized back to a permutation: $7t - 1$ markers, redundancy $(7t - 1)\log n + O_t(1)$.

  Encoding and decoding take $n^{O(t)}$ time. The paper also treats multipermutations, and the two models coincide when $\lambda > t$. The talk sketched the decoder: interleaved markers, gap vectors with known sums, and a colouring that makes each guess complete in at most one way `[talk]`.
- **Decoding with neural networks.** `[CZ22]` gives one-shot neural decoders, with decoding treated as $n$ classification tasks — the first general decoders for any error type in PLC and rank modulation. The talk extends Viterbi-like decoding over a trellis of time and insertion/deletion offsets with networks that predict the distance of a received subarray to each codeword `[talk]`.

## Related

- [[knowledge/information theory/coding theory/Deletion-Correcting Codes\|Deletion-Correcting Codes]] — the binary case
