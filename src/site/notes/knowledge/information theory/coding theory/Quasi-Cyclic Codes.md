---
{"dg-publish":true,"permalink":"/knowledge/information-theory/coding-theory/quasi-cyclic-codes/","dg-note-properties":{"status":"seed","aliases":["Quasi-Cyclic Code","QC Code","QC Codes","Spectral Bound"]}}
---

Reference:
- `[LELÖ23]` — G. Luo, M. F. Ezerman, S. Ling, B. Özkaya, _Improved Spectral Bound for Quasi-Cyclic Codes_, arXiv 2311.08156, 2023, abstract: https://arxiv.org/abs/2311.08156
- `[talk]` — G. Luo, "Explicit constructions of quasi-cyclic codes with a Kronecker product approach". Claims tagged `[talk]` were not checked.

## Intuition

> [!intuition] Why
> A cyclic code is invariant under shifting a codeword by one position. A **quasi-cyclic code of index $\ell$** splits each codeword into $\ell$ blocks and is invariant when all blocks are shifted together `[talk]`. The family is much larger than cyclic codes and contains good codes, and it is the structure behind compact code-based keys such as [[knowledge/cryptography/primitive/key establishment/kem/scheme/Hamming Quasi-Cyclic\|Hamming Quasi-Cyclic]].

## To learn

- **Spectral bound.** `[LELÖ23]` gives an improved spectral bound on the minimum distance, from the eigenvalues and eigenspaces of the code. It beats the Jensen bound in almost all cases tried, and it comes with a general construction of quasi-cyclic codes with a designed distance.
- **From the talk** `[talk]`:
  - The Lally–Fitzpatrick algebraic structure: a codeword is a vector $(c_0(X), \dots, c_{\ell-1}(X))$ of polynomials, studied through Gröbner bases.
  - Eigencodes $\mathbb C(\mathcal V)$ and the spectral bound of Ling, Luo, Ezerman and Özkaya.
  - Kronecker-product parity-check matrices, built from parity-check matrices $H_i$ of $[n, n - \mu_i, d_i]$ codes, give a distance bound.
  - Distance-optimal codes $[(\ell 2^m - 1)/t,\ (\ell 2^m - 1)/t - m - \ell,\ 4]_2$, and a family $[2n,\ 2n - 2 - (u + \lceil u/2 \rceil - 2) m,\ 2u]_2$.
  - The BCH bound, applied through the zero set.

## Related

- [[knowledge/information theory/coding theory/Cyclic Codes\|Cyclic Codes]] — the index-1 case
- [[knowledge/cryptography/assumptions/code-based/Quasi-Cyclic Syndrome Decoding Assumption\|Quasi-Cyclic Syndrome Decoding Assumption]], [[knowledge/cryptography/primitive/key establishment/kem/scheme/Hamming Quasi-Cyclic\|Hamming Quasi-Cyclic]] — the cryptographic use
