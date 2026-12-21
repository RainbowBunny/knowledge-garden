---
{"dg-publish":true,"permalink":"/protocol-versions/","dg-note-properties":{"aliases":["Protocol Versions plugin"]}}
---

Reference:
- `RPX+22`: Rathee, Policharla, Xie, Cottone, Song. *ZEBRA: SNARK-based Anonymous Credentials for Practical, Private and Accountable On-chain Access Control.* [ePrint 2022/1286](https://eprint.iacr.org/2022/1286)

# Protocol Versions

Open this page to see how the Protocol Versions plugin shows one version of a protocol, statement or game at a time. Put every tagged block in a callout: the toolbar sits in the callout's title bar. [[Statement Syntax\|Statement Syntax]] covers how to write the statement itself.

## Writing tags

| A line ending in | is shown when |
| --- | --- |
| `[+tk]` | fix `tk` is on |
| `[-tk]` | fix `tk` is off |
| `[+tk -crprf]` | `tk` is on and `crprf` is off |
| no tag | always |

- Name a fix after the reason the version changes: the attack it stops, the property it adds, or the assumption behind a game hop.
- The versions form a chain: the base, then one fix per step. Declare the chain at the end of the callout's title, `[versions: audit, revoke, trace]`. A step written `-ddh` switches `ddh` back off, as the last hop of a hybrid argument does. Without a declaration, the fixes are switched on in the order they first appear.
- A tag can end a list item, the first cell of a table row (the whole row), one line of a table cell or paragraph, a paragraph, or a heading.
- Tags on one line combine with "and". For "or", write the line twice.
- Explain a step with a line ending in `[step: trace]` (or `[step: base]`, `[step: -ddh]`). The line stays hidden; its text appears at the top of the callout when that version is chosen.
- Choose a version in the callout's title bar. **Show changes** compares it with the previous version in the chain: lines the step brought in are green, lines it removed stay on screen in red, and both show their tags.

## Demo 1 · ZEBRA's statement, section by section

The base version is the statement of §5.1. Each step adds one property: `audit` (§5.2), `revoke` (§5.3), `trace` (§5.4). The last step, `cache`, is the batched variant of §5.6, which moves the tokens into the witness.

> [!definition] VER Relation [versions: audit, revoke, trace, cache]
> - The statement of §5.1: a valid credential, a wallet bound to its holder, and the access predicate. [step: base]
> - Auditability (§5.2): the audit token $\alpha$ encrypts $\mathrm{pk}^U$ to the auditors. [step: audit]
> - Revocation (§5.3): $\mathrm{pk}^U$ is not in the revocation list with root $\mathrm{rt}^{\mathrm{rl}}$. [step: revoke]
> - Traceability (§5.4): a tracing token $\gamma$ under a tracing key committed in $\zeta$, and the CA's signature now covers $\zeta$. [step: trace]
> - Batched verification (§5.6): $\alpha$ and $\gamma$ move into the witness, and only their cached commitment $\nu$ is public. [step: cache]
>
> **Statement** $\mathbf x$
> - $\mathrm{pk}^{CA}$: the CA's verification key. (§5.1)
> - $\mathrm{pk}^W$: the wallet address being verified. (§5.1)
> - $\phi$: the access-control predicate. (§5.1)
> - $\mathrm{pk}^A$: the auditors' threshold public key. (§5.2) [+audit]
> - $\alpha$: the audit token. (§5.2) [+audit -cache]
> - $\mathrm{rt}^{\mathrm{rl}}$: the root of the revocation list. (§5.3) [+revoke]
> - $\gamma$: the tracing token. (§5.4) [+trace -cache]
> - $\nu$: the cached commitment to the tokens. (§5.6) [+cache]
>
> ---
> **Witness** $\mathbf w$
> - $\mathrm{cred}^U$: the credential, a signature by the CA. (§5.1)
> - $\mathrm{attr}$: the credential's attributes. (§5.1)
> - $\mathrm{pk}^U$: the credential identifier. (§5.1)
> - $\sigma$: the user's signature on $\mathrm{pk}^W$. (§5.1)
> - $\rho$: the encryption randomness. (§5.2) [+audit]
> - $\alpha$: the audit token. (§5.6) [+audit +cache]
> - $P^{\mathrm{rl}}$: a non-membership proof for $\mathrm{pk}^U$. (§5.3) [+revoke]
> - $\mathrm{tk}^U$: the tracing key. (§5.4) [+trace]
> - $\eta$: the tracing nonce, public in effect as the first half of $\gamma$. (§5.4) [+trace]
> - $\zeta$: the commitment to $\mathrm{tk}^U$. (§5.4) [+trace]
> - $\omega$: the commitment randomness. (§5.4) [+trace]
> - $\gamma$: the tracing token. (§5.6) [+trace +cache]
>
> ---
> **Relation**: $(\mathbf x, \mathbf w) \in \mathcal R_{\mathsf{VER}}$ iff
> - **C1** $\mathsf{SIG.Verify}(\mathrm{pk}^{CA}, \mathrm{pk}^U \Vert \mathrm{attr}, \mathrm{cred}^U) = 1$: the credential is valid. (§5.1) [-trace]
> - **C1** $\mathsf{SIG.Verify}(\mathrm{pk}^{CA}, \mathrm{pk}^U \Vert \zeta \Vert \mathrm{attr}, \mathrm{cred}^U) = 1$: the credential is valid and carries $\zeta$. (§5.4, Fig. 3) [+trace]
> - **C2** $\mathsf{SIG.Verify}(\mathrm{pk}^U, \mathrm{pk}^W, \sigma) = 1$: the wallet belongs to the credential holder. (§5.1)
> - **C3** $\phi(\mathrm{attr}) = 1$: the attributes satisfy the predicate. (§5.1)
> - **C4** $\alpha = \mathsf{TPKE.Enc}(\mathrm{pk}^A, \mathrm{pk}^U; \rho)$: auditors can recover $\mathrm{pk}^U$. (§5.2) [+audit]
> - **C5** $\mathsf{MT.NMVerify}(\mathrm{rt}^{\mathrm{rl}}, \mathrm{pk}^U, P^{\mathrm{rl}}) = 1$: the credential is not revoked. (§5.3) [+revoke]
> - **C6** $\zeta = \mathsf{Com}(\mathrm{tk}^U; \omega)$: the tracing key is bound to the credential. (§5.4) [+trace]
> - **C7** $\gamma = \eta \Vert \mathsf{CR\text{-}PRF}(\mathrm{tk}^U, \eta)$: the tracing token is well formed. (§5.4) [+trace]
> - **C8** $\nu = \mathsf{CRH}(\alpha, \gamma)$: the cached commitment opens to the tokens. (§5.6) [+cache]
>
> `[RPX+22 §5.1–5.6, Fig. 3]`

Try: choose `+trace` to get Figure 3, then turn on **Show changes** to see what §5.4 adds to §5.3.

## Demo 2 · ZEBRA §5.4, the two tracing fixes

The base version is the tracing of [57] that §5.4 starts from. `tk` stops a rushing auditor from impersonating the user, by tracing with a separate key. `crprf` replaces the weakly robust Dodis–Yampolskiy PRF with a collision-resistant one, so the nonce needs no range. The three callouts share one chain, so choosing a version in one updates all three. The middle version (only `tk`) is an illustration, not the paper's.

> [!scheme] Credential generation [versions: tk, crprf]
> - The linking token encrypts the user's signing key $\mathrm{sk}^U$. [step: base]
> - A separate tracing key $\mathrm{tk}^U$, committed in $\zeta$: revealing it does not let anyone sign as the user. [step: tk]
> - $\beta = \mathsf{TPKE.Enc}(\mathrm{pk}^A, \mathrm{sk}^U)$ [-tk]
> - $\beta = \mathsf{TPKE.Enc}(\mathrm{pk}^A, \mathrm{tk}^U; \psi)$ [+tk]
> - $\zeta = \mathsf{Com}(\mathrm{tk}^U; \omega)$, signed by the CA as an attribute [+tk]

> [!scheme] Wallet verification [versions: tk, crprf]
> - The Dodis–Yampolskiy PRF, which is only weakly robust, so the nonce must stay in $[0, \tau]$. [step: base]
> - The tracing token now uses $\mathrm{tk}^U$. [step: tk]
> - A collision-resistant PRF: it may be evaluated anywhere, so the nonce needs no range and is published with the token. [step: crprf]
> - $\gamma = \mathsf{PRF}_{\mathsf{DY}}(\mathrm{sk}^U, \eta)$ with $\eta \in [0, \tau]$ [-tk -crprf]
> - $\gamma = \mathsf{PRF}_{\mathsf{DY}}(\mathrm{tk}^U, \eta)$ with $\eta \in [0, \tau]$ [+tk -crprf]
> - $\gamma = \eta \Vert \mathsf{CR\text{-}PRF}(\mathrm{sk}^U, \eta)$ [-tk +crprf]
> - $\gamma = \eta \Vert \mathsf{CR\text{-}PRF}(\mathrm{tk}^U, \eta)$ [+tk +crprf]

> [!scheme] Tracing [versions: tk, crprf]
> - Auditors must not see $\mathrm{sk}^U$, so they decrypt and evaluate inside MPC. [step: base]
> - Still MPC: with $\mathrm{tk}^U$ in the clear, an auditor could query the weakly robust PRF outside $[0, \tau]$. [step: tk]
> - Both reasons are gone: auditors decrypt $\beta$ and evaluate the PRF themselves. [step: crprf]
> - $t+1$ auditors run MPC to decrypt $\beta$ and evaluate the PRF on $[0, \tau]$ [-tk]
> - $t+1$ auditors run MPC to decrypt $\beta$ and evaluate the PRF on $[0, \tau]$ [+tk -crprf]
> - $t+1$ auditors decrypt $\beta$ to $\mathrm{tk}^U$ and evaluate $\mathsf{CR\text{-}PRF}$ locally [+tk +crprf]

MPC is needed unless both fixes are on, which is an "or" of two conditions, so the Tracing callout writes the MPC line twice.

## Demo 3 · A hybrid argument: ElGamal is IND-CPA under DDH

`ddh` replaces $\mathrm{pk}^y = g^{xy}$ with a uniform $g^z$, justified by DDH. `m1` encrypts $m_1$ instead of $m_0$. The last step, `-ddh`, switches the real key back in.

> [!security] IND-CPA game for ElGamal [versions: ddh, m1, -ddh]
> - Game 0: the challenge encrypts $m_0$. [step: base]
> - Hybrid 1: replace $\mathrm{pk}^y = g^{xy}$ with $g^z$; indistinguishable under DDH. [step: ddh]
> - Hybrid 2: encrypt $m_1$; identical, since $g^z$ is uniform and hides the message. [step: m1]
> - Game 1: put $\mathrm{pk}^y$ back; indistinguishable under DDH. [step: -ddh]
>
> | | challenger $\mathcal C$ | | adversary $\mathcal A$ |
> | --- | --- | --- | --- |
> | 1 | $x \leftarrow \mathbb Z_q$<br>$\mathrm{pk} \leftarrow g^x$ | $\xrightarrow{\ \mathrm{pk}\ }$ | |
> | 2 | | $\xleftarrow{\ m_0,\, m_1\ }$ | $(m_0, m_1) \leftarrow \mathcal A_\mathsf{find}(\mathrm{pk})$ |
> | 3 | $y \leftarrow \mathbb Z_q$<br>$z \leftarrow \mathbb Z_q$ [+ddh]<br>$c^* \leftarrow (g^y, \mathrm{pk}^y \cdot m_0)$ [-ddh -m1]<br>$c^* \leftarrow (g^y, \mathrm{pk}^y \cdot m_1)$ [-ddh +m1]<br>$c^* \leftarrow (g^y, g^z \cdot m_0)$ [+ddh -m1]<br>$c^* \leftarrow (g^y, g^z \cdot m_1)$ [+ddh +m1] | $\xrightarrow{\ c^*\ }$ | |
> | 4 | | $\xleftarrow{\ b'\ }$ | $b' \leftarrow \mathcal A_\mathsf{guess}(c^*)$ |
