---
{"dg-publish":true,"permalink":"/knowledge/information-theory/coding-theory/weight/lee-weight/","dg-note-properties":{"status":"seed","aliases":["Lee Distance","Lee Metric"]}}
---

Reference:
- `[talk]` — L. Sok, "On lower bounds of Lee minimum distance of algebraic geometry codes". No paper was found for the talk; nothing here was checked.

## Intuition

> [!intuition] Why
> On a channel where a symbol in $\mathbb Z_q$ tends to drift to a neighbouring value, for example phase or amplitude levels, an error from $a$ to $a + 1$ is milder than one from $a$ to $a + 5$. The **Lee weight** counts how far around the circle $\mathbb Z_q$ a symbol is from $0$:
> $$\mathrm{wt}_L(a) = \min(a, q - a), \qquad d_L(x, y) = \sum_i \mathrm{wt}_L(x_i - y_i).$$
> `[talk]`

## To learn

- Writing symbols in unary turns the Lee distance into a Manhattan, or Hamming, distance on binary words — an isometry `[talk]`.
- Lower bounds on the minimum Lee distance of algebraic geometry codes, built from divisors on curves `[talk]`.

## Related

- [[knowledge/information theory/coding theory/weight/Hamming Weight\|Hamming Weight]], [[knowledge/information theory/coding theory/weight/Hamming Distance\|Hamming Distance]] — the metric it refines
- [[knowledge/information theory/coding theory/Code Distance\|Code Distance]]
