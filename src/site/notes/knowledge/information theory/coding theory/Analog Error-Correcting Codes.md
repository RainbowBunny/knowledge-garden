---
{"dg-publish":true,"permalink":"/knowledge/information-theory/coding-theory/analog-error-correcting-codes/","dg-note-properties":{"status":"seed","aliases":["Analog Error-Correcting Code","Analog ECC","Height Profile","m-Height"]}}
---

Reference:
- `[SC26]` — W. Song, K. Cai, _Analog Error Correcting Codes with Constant Redundancy_, arXiv 2603.07117, 2026 (v3), abstract and introduction: https://arxiv.org/abs/2603.07117
- `[talk]` — K. Cai, "Analog error-correcting codes with constant redundancy". Claims tagged `[talk]` were not checked.

## Intuition

> [!intuition] Why
> Resistive non-volatile memory crossbars can compute a vector–matrix product in one step: by Ohm's and Kirchhoff's laws, the column currents are the product `[talk]`. The result is analog and noisy. Small noise is everywhere, from reading, writing, resistance variation and drift, and is tolerable. Occasionally a stuck or shorted cell produces a large outlier.
>
> An analog error-correcting code appends redundant columns to the matrix, so that outliers can be located while the small noise is tolerated. The relevant measure is no longer the Hamming distance but the **height** of the code.

## To learn

- **Model** `[talk]`:
  - The memory computes $y = uA + \varepsilon + e = c + \varepsilon + e$, with $A = (A', A'')$, the ideal product $c = uA$, small noise $\varepsilon$ and outlier errors $e$.
  - With thresholds $\delta, \Delta$, a code corrects $\tau$ errors and detects $\sigma$ more if $\Delta \geq \Gamma_{2\tau + \sigma}(\mathcal C)\, \delta$.
  - $\Gamma_m$ is the $m$-height, computed by rearranging the entries of a codeword.
- **Origin.** Roth introduced analog error-correcting codes and the height profile `[SC26 §I]`; the bibliographic entry was not read. The talk dates it 2020 `[talk]`.
- **Constant redundancy.** `[SC26]` bounds the height profile of codes whose parity-check columns have unit Euclidean norm, and gives a simple single-error decoder. It constructs single-error-correcting codes with redundancy $3$ for every length, with smaller height profile than the known $[n, n - 2]$ MDS constructions.
- **Known single-error results in the talk** `[talk]`: $\Gamma = O(n^2)$ with $r = 2$; $O(n\sqrt n)$ with $r = 3$; $O(n^{1 + 1/(t+1)})$ in general.

## Related

- [[knowledge/information theory/coding theory/Coding Theory\|Coding Theory]], [[knowledge/information theory/coding theory/Code Distance\|Code Distance]]
