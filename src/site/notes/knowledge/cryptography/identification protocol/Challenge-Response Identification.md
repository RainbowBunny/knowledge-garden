---
{"dg-publish":true,"permalink":"/knowledge/cryptography/identification-protocol/challenge-response-identification/","dg-note-properties":{"aliases":["Challenge-Response Protocol","Challenge-Response","ChalResp","MAC Challenge-Response","Signature Challenge-Response"]}}
---

Reference:
- `[BS]` — D. Boneh, V. Shoup, _A Graduate Course in Applied Cryptography_, version 0.6, 2023, §18.6.1 (Figure 18.11, Theorem 18.6, the CRYPTOCard case study, challenge–response from passwords), §18.6.1.1 (Theorem 18.7), pp. 740–742: https://toc.cryptobook.us/

## Intuition

> [!intuition] Why
> Against an adversary that can pose as the verifier, nothing the prover says may be reusable. So the verifier speaks first, with a fresh random challenge, and the prover answers with a MAC or a signature on it. To pass, an impostor must answer a challenge it has almost certainly never seen answered, which means forging a MAC or a signature.
>
> Two messages is the minimum: a one-message protocol can always be replayed ([[knowledge/cryptography/identification protocol/Identification Protocol#Active attacks\|Identification Protocol#Active attacks]]).

## Syntax

> [!definition] Parameters
> - $k \in \mathcal K$: the shared key.
> - $c \in \mathcal M$: the **challenge**; $t \in \mathcal T$: the **response**.

> [!definition] Building Blocks
> - $\Pi_{\mathrm{mac}} = (S_{\mathrm{mac}}, V_{\mathrm{mac}})$: a MAC defined over $(\mathcal K, \mathcal M, \mathcal T)$, see [[knowledge/cryptography/primitive/message authentication/Message Integrity\|Message Integrity]].

> [!definition] Challenge-Response Identification
> $\mathsf{ChalResp}_{\mathrm{mac}} = (\mathsf{KeyGen}, P, V)$:
> - $(vk, sk) \leftarrow \mathsf{KeyGen}()$: (Randomized) Key-generation algorithm.
>     - **Input**: none.
>     - **Output**: $sk = k$ and $vk = k$.
>     - **Steps**:
>         1. Samples $k \xleftarrow{R} \mathcal K$.
>         2. Returns $sk = k$ and $vk = k$.
> - The protocol, between $P(sk = k)$ and $V(vk = k)$:
>     1. $V$ samples $c \xleftarrow{R} \mathcal M$ and sends it to $P$.
>     2. $P$ computes $t \leftarrow S_{\mathrm{mac}}(k, c)$ and sends it to $V$.
>     3. $V$ outputs $V_{\mathrm{mac}}(k, c, t)$.
>
> `[BS §18.6.1, Fig 18.11]`. Both keys are the MAC key, so $vk$ must stay secret.

> [!remark] Notation in the literature
> `[BS §18.6.1]` calls the MAC $\mathcal I$; here it is $\Pi_{\mathrm{mac}}$, since $\mathcal I$ names the identification protocol.

## Property

### Correctness

> [!property] $\mathsf{ChalResp}_{\mathrm{mac}}$ Correctness
> An honest tag always verifies, so $V$ accepts. *Follows from the correctness of the MAC.*

## Security

> [!security] Weakly secure against active attacks
> **Scope**
> - $\Pi_{\mathrm{mac}}$ a secure MAC ([[knowledge/cryptography/primitive/message authentication/Message Integrity#MAC Security\|Message Integrity#MAC Security]]); $|\mathcal M|$ super-poly.
>
> ---
> **Property**
> $\mathsf{ChalResp}_{\mathrm{mac}}$ is [[knowledge/cryptography/identification protocol/Identification Protocol#Active attacks\|weakly secure against active attacks]].
>
> Proof sketch `[BS]`: since $|\mathcal M|$ is super-poly, the challenge of an impersonation attempt is, except with negligible probability, one the adversary has not seen in its sessions with the prover. Answering it is then a MAC forgery.
>
> `[BS Thm 18.6]`

## Cryptanalysis

> [!attack] A key derived from a weak password
> If $k = H(pw)$ for a password from a small dictionary $\mathcal D$, one eavesdropped conversation $(c, t)$ allows an offline dictionary attack: try each $w \in \mathcal D$ and output the first with $V_{\mathrm{mac}}(H(w), c, t) = \text{accept}$.
>
> `[BS §18.6.1]`

## Variant

### Signature challenge–response

> [!scheme] $\mathsf{ChalResp}_{\mathrm{sig}}$
> Replace the MAC by a [[knowledge/cryptography/primitive/digital signatures/Digital Signature\|signature scheme]] $(\mathsf{KeyGen}, \mathsf{Sign}, \mathsf{Verify})$ over $(\mathcal M, \mathcal T)$: key generation is that of the signature scheme, the prover answers $t \leftarrow \mathsf{Sign}(sk, c)$, and the verifier outputs $\mathsf{Verify}(vk, c, t)$.
>
> `[BS §18.6.1.1]`

> [!security] Secure against active attacks
> **Scope**
> - The signature scheme secure ([[knowledge/cryptography/primitive/digital signatures/Digital Signature#Unforgeability\|Digital Signature#Unforgeability]]); $|\mathcal M|$ super-poly.
>
> ---
> **Property**
> $\mathsf{ChalResp}_{\mathrm{sig}}$ is [[knowledge/cryptography/identification protocol/Identification Protocol#Active attacks\|secure against active attacks]], with a public $vk$.
>
> Proof sketch `[BS]`: as for the MAC version, with a signature forgery in place of a MAC forgery.
>
> `[BS Thm 18.7]`

> [!remark] MAC or signature
> The signature version needs no secret at the verifier. The MAC version has short responses, which matters when a person types both messages: the CRYPTOCard token reads an eight-character challenge and displays a 48-bit response, computed with a PRF from 3DES or AES `[BS §18.6.1]`. No secure signature is that short.
>
> `[BS §18.6.1.1]`

## Related

### Siblings
- [[knowledge/cryptography/identification protocol/Hash-Based One-Time Password\|Hash-Based One-Time Password]], [[knowledge/cryptography/identification protocol/scheme/S-Key Protocol\|S-Key Protocol]] — secure against eavesdropping, broken by active attacks
- [[knowledge/cryptography/identification protocol/scheme/Schnorr Identification\|Schnorr Identification]] — a three-message protocol with a public $vk$, proved secure against eavesdropping

### Prerequisites
- [[knowledge/cryptography/identification protocol/Identification Protocol\|Identification Protocol]], [[knowledge/cryptography/primitive/message authentication/Message Integrity\|Message Integrity]], [[knowledge/cryptography/primitive/digital signatures/Digital Signature\|Digital Signature]]
