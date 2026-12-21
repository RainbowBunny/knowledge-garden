---
{"dg-publish":true,"permalink":"/knowledge/information-theory/coding-theory/quantum/quantum-error-correction/","dg-note-properties":{"aliases":["QEC","Quantum Error-Correcting Code","Quantum Code","Bit-Flip Code","Phase-Flip Code","Shor Code","Shor's Nine-Qubit Code"]}}
---

Reference:
- `[Got97]` — D. Gottesman, _Stabilizer Codes and Quantum Error Correction_, PhD thesis, California Institute of Technology, 1997; arXiv quant-ph/9705052, §1.2, §2.1–2.3: https://arxiv.org/abs/quant-ph/9705052
- `[Cam20]` — University of Cambridge, _Quantum Computing_ (CST Part II), Lecture 13: Quantum Error Correction, 2019/20, slides 5–19 (no author or date printed; the year is from the URL): https://www.cl.cam.ac.uk/teaching/1920/QuantComp/Quantum_Computing_Lecture_13.pdf
- `[talk]` — a talk on quantum error correction, speaker not recorded. Claims tagged `[talk]` were not found in the sources read.
- Both sources were read through a summarizer, not verbatim; check the wording before quoting.

## Intuition

> [!intuition] Why
> Qubits decohere, so a quantum computer needs error correction as much as a classical channel does. Three facts make the classical recipe fail `[Cam20 slide 5]`:
> - an unknown state cannot be copied, so there is no repetition by cloning;
> - measuring a state destroys the superposition it carries;
> - errors form a continuum, since $\alpha|0\rangle + \beta|1\rangle$ can drift by any amount.
>
> The way out: spread the state over several qubits by entanglement instead of copying, measure only parities that reveal the error and not the data, and use the fact that a measured error collapses to one of finitely many Pauli errors.

## Definition

> [!definition] Parameters
> - $|\psi\rangle$: the state of $k$ qubits to protect; $|\psi_L\rangle$: its encoding in $n$ qubits, the **logical** state.
> - $E$: an error, an operator on the $n$ qubits.
> - [[knowledge/complexity/quantum/Pauli Matrices\|Pauli Matrices]]: Import $(I, X, Y, Z)$ — $X$ a bit flip, $Z$ a phase flip, $Y = iXZ$ both.

> [!definition] Quantum Error-Correcting Code
> A **quantum code** encodes $k$ qubits into $n$ by mapping $|\psi\rangle$ to $|\psi_L\rangle$ in a $2^k$-dimensional subspace, the **code space**, of the $n$-qubit space. Correction runs
> $$|\psi\rangle \to |\psi_L\rangle \to E|\psi_L\rangle \to |\psi_L\rangle \to |\psi\rangle:$$
> encode, suffer an error, recover, decode `[talk]`.
>
> It is an $[[n, k, d\|n, k, d]]$ code when it has distance $d$ `[Got97 §2.3]`.

> [!definition] Pauli Group and Weight
> The **Pauli group** $\mathcal G_n$ consists of the $n$-fold tensor products of $I, X, Y, Z$ with an overall factor $\pm 1$ or $\pm i$. The **weight** of an element is the number of qubits on which it is not $I$.
>
> `[Got97 §2.3]`

## Property

> [!theorem] Discretization of errors — correcting $X$ and $Z$ corrects every one-qubit error
> **Scope**
> - A single-qubit error $A = aI + bX + cY + dZ$, applied to one qubit of an encoded state.
>
> ---
> **Property**
> Measuring the syndrome collapses $A|\psi_L\rangle$ to one of $|\psi_L\rangle$, $X|\psi_L\rangle$, $Y|\psi_L\rangle$, $Z|\psi_L\rangle$, with probabilities $|a|^2, |b|^2, |c|^2, |d|^2$ up to normalization.
> So a code that corrects $X$ and $Z$ on each qubit corrects any error on a single qubit.
>
> `[Got97 §2.2, eq. (2.7)]` `[Cam20 slides 15–19]`. The decomposition $A_k = a_k I + b_k X + c_k Y + d_k Z$ is how the talk writes it `[talk]`; Cambridge expands an arbitrary map of $|0\rangle$ and $|1\rangle$ into the same four cases.

> [!theorem] Error-correction conditions — when a set of errors can be corrected
> **Scope**
> - A code with basis codewords $|\psi_i\rangle$; a set of errors $\{E_a\}$.
>
> ---
> **Property**
> The code corrects every $E_a$ iff there are constants $C_{ab}$ with
> $$\langle \psi_i | E_a^\dagger E_b | \psi_j \rangle = C_{ab}\, \delta_{ij}.$$
>
> `[Got97 §2.3, eq. (2.10)]`, after Knill and Laflamme, and Bennett et al. The **distance** is the least weight of an $E \in \mathcal G_n$ for which the condition fails; distance $2t + 1$ corrects $t$ errors, and distance $s + 1$ detects $s$ `[Got97 §2.3]`.

## Example

> [!example] Three-qubit bit-flip code
> $|0\rangle \mapsto |000\rangle$ and $|1\rangle \mapsto |111\rangle$, so $\alpha|0\rangle + \beta|1\rangle \mapsto \alpha|000\rangle + \beta|111\rangle$, made with CNOT gates: entanglement replaces cloning. Two parity checks, of qubits $1, 2$ and of qubits $2, 3$, give a syndrome that names the flipped qubit without measuring $\alpha$ or $\beta$; applying $X$ there corrects it.
>
> `[Cam20 slides 6–8]`

> [!example] Three-qubit phase-flip code
> $|0\rangle \mapsto |{+}{+}{+}\rangle$ and $|1\rangle \mapsto |{-}{-}{-}\rangle$. A phase flip exchanges $|+\rangle$ and $|-\rangle$, so in the Hadamard basis it is a bit flip, corrected by $Z$ on the flipped qubit.
>
> `[Cam20 slides 9–10]`, and [[knowledge/complexity/quantum/Pauli Matrices#Property\|Pauli Matrices#Property]] for $HXH = Z$.

> [!example] Shor's nine-qubit code
> Concatenate the two: encode by the phase-flip code, then each qubit by the bit-flip code.
> $$|0_L\rangle = \tfrac{1}{2\sqrt 2} (|000\rangle + |111\rangle)^{\otimes 3},$$
> $$|1_L\rangle = \tfrac{1}{2\sqrt 2} (|000\rangle - |111\rangle)^{\otimes 3}.$$
> Bit flips are corrected inside each block of three, phase flips by comparing signs between blocks. It is a $[[9, 1, 3\|9, 1, 3]]$ code and corrects any single-qubit error.
>
> `[Cam20 slides 11–14]` `[Got97 §2.2, eqs. (2.1)–(2.2)]`. Gottesman omits the normalization $1/(2\sqrt 2)$; its distance $3$ is in `[Got97 §3.1]`.

## Related

### Descendants
- [[knowledge/information theory/coding theory/quantum/Stabilizer Code\|Stabilizer Code]] — codes described by the Pauli operators that fix them
- [[knowledge/information theory/coding theory/quantum/CSS Code\|CSS Code]] — stabilizer codes built from a nested pair of classical codes

### Siblings
- [[knowledge/information theory/coding theory/Coding Theory\|Coding Theory]] — the classical theory these codes borrow from
- [[knowledge/information theory/coding theory/Symbol-Pair Codes\|Symbol-Pair Codes]] — a classical metric used to decode CSS codes

### Prerequisites
- [[knowledge/complexity/quantum/Quantum State\|Quantum State]], [[knowledge/complexity/quantum/Quantum Bit\|Quantum Bit]], [[knowledge/complexity/quantum/Pauli Matrices\|Pauli Matrices]]
