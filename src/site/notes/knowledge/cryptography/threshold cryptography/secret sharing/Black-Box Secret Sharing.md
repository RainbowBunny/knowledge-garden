---
{"dg-publish":true,"permalink":"/knowledge/cryptography/threshold-cryptography/secret-sharing/black-box-secret-sharing/","dg-note-properties":{"status":"seed","aliases":["Black-Box Secret Sharing","Secret Sharing over Abelian Groups","Reed-Solomon Codes over Modules"]}}
---

Reference:
- `[CF02]` — R. Cramer, S. Fehr, _Optimal Black-Box Secret Sharing over Arbitrary Abelian Groups_, CRYPTO 2002; ePrint 2002/036, abstract: https://ia.cr/2002/036
- `[talk]` — Y. Desmedt, "Extending Reed–Solomon codes to modules, revisited". Claims tagged `[talk]` were not checked.

## Intuition

> [!intuition] Why
> [[knowledge/cryptography/threshold cryptography/secret sharing/scheme/Shamir Secret Sharing\|Shamir Secret Sharing]] is Reed–Solomon encoding over a field. Threshold cryptography over groups of unknown order, such as threshold RSA, needs the shares to live in an arbitrary abelian group, where no field is available. **Black-box** secret sharing uses only the group operations. The question is how much the shares must expand compared with the secret.

## To learn

- **Optimal expansion.** `[CF02]` gives threshold black-box secret sharing over any finite abelian group with minimal expansion factor. It uses low-degree integral extensions of $\mathbb Z$ and Vandermonde matrices with coprime determinants. The previous best general approach was Desmedt and Frankel (1994), interpolating over cyclotomic number fields.
- **From the talk** `[talk]`:
  - Desmedt (ISIT 1995) generalized Reed–Solomon codes to any abelian group.
  - Every $(n - k) \times (n - k)$ minor of the Vandermonde matrix must be invertible, so the differences $\alpha_i - \alpha_j$ must be units. The talk takes $R = \mathbb Z[u] \cong \mathbb Z[x] / \big((x^q - 1)/(x - 1)\big)$ for a prime $q > n - 1$.
  - Efficient decoding is open. Peterson–Gorenstein–Zierler fails because the syndromes leave the ring. A Berlekamp–Massey decoder would make discrete logarithms and factoring easy.
  - King (2000) used Karnin–Greene–Hellman to show the expansion is at least $\log_2 n$; Cramer and Fehr reach $O(\log n)$.
  - Cramer–Fehr raises to a multiple of $n!$, as Shoup avoided in threshold RSA, which is slow. A CRT compromise over several primes $q_j$ helps.
  - The motivation is to avoid zero-knowledge interactive proofs in robust threshold RSA.

## Related

- [[knowledge/cryptography/threshold cryptography/secret sharing/Threshold Secret-Sharing\|Threshold Secret-Sharing]], [[knowledge/cryptography/threshold cryptography/secret sharing/scheme/Shamir Secret Sharing\|Shamir Secret Sharing]], [[knowledge/information theory/coding theory/code/Reed-Solomon\|Reed-Solomon]]
