---
{"dg-publish":true,"permalink":"/knowledge/cryptography/identification-protocol/identification-protocol/","dg-note-properties":{"aliases":["ID Protocol","Identification Scheme","Interactive Protocol Algorithm","Secure Against Direct Attacks","Secure Against Eavesdropping Attacks","Secure Against Active Attacks","r-Impersonation Eavesdropping Attack"]}}
---

Reference:
- `[BS]` — D. Boneh, V. Shoup, _A Graduate Course in Applied Cryptography_, version 0.6, 2023, Ch. 18, pp. 715–741: introduction (attack models, kinds of protocol, man in the middle), §18.1 (interactive protocols), §18.2 (Definition 18.1), §18.3 (Attack Game 18.1, Definition 18.2), §18.5 (Attack Game 18.2, Definitions 18.6–18.7, stateful protocols), §18.6 (Attack Game 18.3, Definitions 18.8–18.9); Ch. 19, pp. 760–764: §19.1.1 (Definition 19.1, Theorem 19.3), §19.2.1 (Attack Game 19.1, Lemma 19.6): https://toc.cryptobook.us/
- `[BP02]` — M. Bellare, A. Palacio, _GQ and Schnorr Identification Schemes: Proofs of Security against Impersonation under Active and Concurrent Attacks_, CRYPTO 2002, §1.1, §2: https://www.iacr.org/archive/crypto2002/24420162/24420162.pdf
- `[AABN02]` — M. Abdalla, J. H. An, M. Bellare, C. Namprempre, _From Identification to Signatures via the Fiat–Shamir Transform_, EUROCRYPT 2002; full version ePrint 2002/022, Def 2.1: https://eprint.iacr.org/2002/022

## Intuition

> [!intuition] Why
> Alice wants a door lock, a car or a server to let her in, and anyone who passes for Alice gets in too. An identification protocol gives her a secret key and the verifier a matching verification key. Its security depends on what an impostor may see before trying: only public data (a **direct attack**), recordings of Alice's past logins (**eavesdropping**), or sessions in which it posed as the verifier to Alice, as a fake ATM or a phishing site does (an **active attack**) `[BS Ch. 18]`.
>
> Each model needs a stronger protocol: a hashed password, a one-time password, a challenge–response. In all of them the impostor must finally succeed without Alice's help. Identification alone does not protect the session that follows: a man in the middle can relay one run and then take over the channel `[BS Ch. 18]`.

## Syntax

> [!definition] Parameters
> - $vk$: the verification key, held by the verifier.
> - $sk$: the secret key, held by the prover.
> - $\mathrm{conf}$: a configuration, the local state of one party in one run of a protocol.

> [!definition] Interactive Protocol Algorithm
> An **interactive protocol algorithm** is an efficient probabilistic algorithm $I$ with
> $$(\mathrm{conf}_{\mathrm{new}}, \mathrm{data}_{\mathrm{out}}) \leftarrow I(\mathrm{conf}_{\mathrm{old}}, \mathrm{data}_{\mathrm{in}}):$$
> from the current configuration and an incoming message it computes the new configuration and an outgoing message.
> - Each run of a protocol is a **protocol instance**. A party starts one by supplying an **input value**, which fixes its **initial configuration**.
> - It applies $I$ to every message it receives, until it reaches a **terminal configuration**, which may specify an **output value**.
> - Configuration sizes and the number of rounds are poly-bounded.
>
> `[BS §18.1, §18.1.1]`

> [!definition] Identification Protocol
> An **identification protocol** $\mathcal I = (\mathsf{KeyGen}, P, V)$ is a triple:
> - $(vk, sk) \leftarrow \mathsf{KeyGen}()$: (Randomized) Key-generation algorithm.
>     - **Input**: none.
>     - **Output**: a verification key $vk$ and a secret key $sk$.
> - $P$: an interactive protocol algorithm, the **prover**.
>     - **Input**: a secret key $sk$ output by $\mathsf{KeyGen}$.
> - $V$: an interactive protocol algorithm, the **verifier**.
>     - **Input**: a verification key $vk$ output by $\mathsf{KeyGen}$.
>     - **Output**: accept or reject.
>
> `[BS Def 18.1]`

> [!remark] Notation in the literature
> - `[BS Def 18.1]` writes $(G, P, V)$, with $G$ taking no input; the vault calls key generation $\mathsf{KeyGen}$. In the asymptotic form every algorithm also takes the security parameter and a system parameter `[BS §18.1.1]`.
> - `[BP02 §1.1, §2]` speaks of impersonation under passive, active and concurrent attack and formally defines the last, **imp-ca**. Passive is eavesdropping. Its active attack lets the cheating verifier talk to the prover one session at a time; its concurrent attack interleaves sessions, which is the active attack of `[BS]`.

> [!remark] Kinds of identification protocol
> - **Secret or public $vk$.** Some protocols need the verifier to keep $vk$ secret. A public $vk$ is preferable: compromising the verifier then does no damage.
> - **Stateless or stateful.** In a stateless protocol $vk$ and $sk$ never change. In a stateful one the prover updates $sk$ and the verifier updates $vk$ after each run, the verifier only when it accepts `[BS §18.5]`, so the two must stay synchronized.
> - **One-sided or mutual.** Here only the verifier checks the prover. `[BS]` treats mutual identification with key exchange, in its Chapter 21.
>
> `[BS Ch. 18]`

## Property

### Correctness

> [!definition] Correctness
> For every $(vk, sk)$ output by $\mathsf{KeyGen}$, when $P(sk)$ and $V(vk)$ interact, $V(vk)$ outputs accept with probability $1$.
>
> `[BS Def 18.1]`

## Security

Three attack models, from weakest to strongest `[BS Ch. 18]`. Each ends with an impersonation attempt in which $\mathcal A$ plays the prover against the honest verifier; they differ in what $\mathcal A$ may do before.

> [!definition] Parameters
> - $\mathcal I = (\mathsf{KeyGen}, P, V)$: an identification protocol.
> - $\mathcal A$: an efficient [[knowledge/cryptography/foundations/Adversary\|adversary]], one stateful machine.
> - $a_j$: the $j$-th message $\mathcal A$ sends as the prover; $b_j$: the verifier's reply.
> - $T_i$: the transcript of an honest run of $P(sk)$ with $V(vk)$; $Q$: the number of transcripts.
> - $x_{k, j}$: the $j$-th message $\mathcal A$ sends to the $k$-th instance of the prover; $y_{k, j}$: that instance's reply.
> - $\mathrm{out} \in \{\text{accept}, \text{reject}\}$: the verifier's output.

### Direct attacks

> [!definition] Secure Identification: Direct Attacks
> ### Scope
> An identification protocol $\mathcal I = (\mathsf{KeyGen}, P, V)$ and an efficient adversary $\mathcal A$.
>
> ---
> ### Condition
> - **Access** — $\mathcal A$ gets $vk$ and nothing else: no transcript, no interaction with the prover, never $sk$.
> - **Promise** — none.
> - **Quantifier** — $\forall$ efficient $\mathcal A$.
> - **Adaptivity** — one impersonation attempt, after $vk$ is sent; each message of $\mathcal A$ may depend on everything it has seen.
>
> ---
> ### Experiment
> A search game with one branch: the challenger plays the honest verifier $V(vk)$, and its last row computes the verifier's output. `[BS Attack Game 18.1]`
>
> | | challenger $\mathcal C$ (honest verifier $V(vk)$) | | adversary $\mathcal A$ (cheating prover) |
> | --- | --- | --- | --- |
> | 1 | $(vk, sk) \xleftarrow{R} \mathsf{KeyGen}()$ | $\xrightarrow{\ vk\ }$ | |
> | 2 | | $\xleftarrow{\ a_j\ }$ | **Impersonation attempt** (repeated, one row pair per round of the protocol): sends the prover's next message $a_j$, not necessarily computed by $P$ |
> | | runs $V(vk)$ on $a_j$<br>$b_j \leftarrow$ the verifier's next message | $\xrightarrow{\ b_j\ }$ | |
> | 3 | $\mathrm{out} \leftarrow$ the output of $V(vk)$ | | |
>
> In a protocol where the verifier speaks first, such as a challenge–response protocol, each row pair of row 2 starts with $b_j$.
>
> **Goal** — $\mathcal A$ wins iff:
> - $\mathrm{out} = \text{accept}$.
>
> ---
> ### Property
> $$\text{ID1adv}[\mathcal A, \mathcal I] = \Pr[\mathcal A \text{ wins}].$$
> - $\mathcal I$ is **secure against direct attacks** if $\text{ID1adv}[\mathcal A, \mathcal I]$ is negligible for every efficient $\mathcal A$ `[BS Def 18.2]`.
>
> A *search* game, see [[knowledge/cryptography/foundations/Security Game\|Security Game]].

> [!remark] Notation in the literature
> - `[BS]` splits the game into a *key generation phase* and an *impersonation attempt*. Here the adversary is one stateful machine and the phases are rows, see [[knowledge/cryptography/foundations/Security Game\|Security Game]].
> - For a three-move protocol, a direct attack is the passive attack of `[AABN02 Def 2.1]` with no transcript queries: the impersonator outputs a commitment and a state, receives a random challenge, and answers from that state.
> - Security against direct attacks is very weak: the hashed password protocol has it and breaks after one eavesdropped run `[BS §18.3]`.

### Eavesdropping attacks

> [!definition] Secure Identification: Eavesdropping Attacks
> ### Scope
> An identification protocol $\mathcal I = (\mathsf{KeyGen}, P, V)$ and an efficient adversary $\mathcal A$.
>
> ---
> ### Condition
> - **Access** — $\mathcal A$ gets $vk$ and the transcripts of $Q$ honest runs of $P(sk)$ with $V(vk)$. It never talks to the prover and never gets $sk$.
> - **Promise** — none.
> - **Quantifier** — $\forall$ efficient $\mathcal A$, whatever number $Q$ of transcripts it asks for.
> - **Adaptivity** — the impersonation attempt comes after the transcripts.
>
> ---
> ### Experiment
> A search game with one branch; the last row computes the verifier's output. `[BS Attack Game 18.2]`
>
> | | challenger $\mathcal C$ | | adversary $\mathcal A$ |
> | --- | --- | --- | --- |
> | 1 | $(vk, sk) \xleftarrow{R} \mathsf{KeyGen}()$ | $\xrightarrow{\ vk\ }$ | |
> | 2 | | $\xleftarrow{\ \text{request}\ }$ | **Eavesdropping** (repeated, $Q$ times): asks for a transcript |
> | | runs $P(sk)$ with $V(vk)$<br>$T_i \leftarrow$ the conversation | $\xrightarrow{\ T_i\ }$ | |
> | 3 | | $\xleftarrow{\ a_j\ }$ | **Impersonation attempt** (repeated, one row pair per round): sends the prover's next message $a_j$, not necessarily computed by $P$ |
> | | runs $V(vk)$ on $a_j$<br>$b_j \leftarrow$ the verifier's next message | $\xrightarrow{\ b_j\ }$ | |
> | 4 | $\mathrm{out} \leftarrow$ the output of $V(vk)$ | | |
>
> **Goal** — $\mathcal A$ wins iff:
> - $\mathrm{out} = \text{accept}$.
>
> ---
> ### Property
> $$\text{ID2adv}[\mathcal A, \mathcal I] = \Pr[\mathcal A \text{ wins}].$$
> - $\mathcal I$ is **secure against eavesdropping attacks** if $\text{ID2adv}[\mathcal A, \mathcal I]$ is negligible for every efficient $\mathcal A$ `[BS Def 18.6]`.

> [!definition] Weak security against eavesdropping — a secret $vk$
> For protocols whose $vk$ must stay secret `[BS §18.5]`:
> - row 1 sends nothing to $\mathcal A$;
> - row 3 may be repeated: $\mathcal A$ makes several impersonation attempts, one after another, and wins if any is accepted.
>
> Several attempts are needed because, once $vk$ is secret, talking to the verifier may leak information about it; with a public $vk$ the adversary can run the verifier itself. The advantage is $\text{wID2adv}[\mathcal A, \mathcal I]$, and $\mathcal I$ is **weakly secure against eavesdropping attacks** if it is negligible for every efficient $\mathcal A$ `[BS Def 18.7]`.

> [!remark] Stateful protocols
> When $P$ and $V$ update their keys after each run, rows 2 and 3 interleave. The game runs in rounds, and in each round $\mathcal A$ either eavesdrops, after which $P$ updates $sk$ and $V$ updates $vk$, or makes an impersonation attempt. $V$ does not update $vk$ after a failed attempt, so honest runs stay synchronized. The game ends at the first accepted attempt.
>
> `[BS §18.5]`

### Active attacks

> [!definition] Secure Identification: Active Attacks
> ### Scope
> An identification protocol $\mathcal I = (\mathsf{KeyGen}, P, V)$ and an efficient adversary $\mathcal A$.
>
> ---
> ### Condition
> - **Access** — $\mathcal A$ gets $vk$ and may run the protocol with as many instances of $P(sk)$ as it likes, playing the verifier but not necessarily following $V$. It never gets $sk$.
> - **Promise** — none.
> - **Quantifier** — $\forall$ efficient $\mathcal A$.
> - **Adaptivity** — the sessions with the prover may run concurrently and be interleaved arbitrarily; the impersonation attempt comes after them.
>
> ---
> ### Experiment
> A search game with one branch; the last row computes the verifier's output. `[BS Attack Game 18.3]`
>
> | | challenger $\mathcal C$ | | adversary $\mathcal A$ |
> | --- | --- | --- | --- |
> | 1 | $(vk, sk) \xleftarrow{R} \mathsf{KeyGen}()$ | $\xrightarrow{\ vk\ }$ | |
> | 2 | | $\xleftarrow{\ k,\, x_{k, j}\ }$ | **Active probing** (repeated, concurrent, interleaved): sends the $k$-th prover instance its next message $x_{k, j}$, or starts a new instance |
> | | runs the $k$-th instance of $P(sk)$ on $x_{k, j}$<br>$y_{k, j} \leftarrow$ its next message | $\xrightarrow{\ y_{k, j}\ }$ | |
> | 3 | | $\xleftarrow{\ a_j\ }$ | **Impersonation attempt** (repeated, one row pair per round): sends the prover's next message $a_j$ |
> | | runs $V(vk)$ on $a_j$<br>$b_j \leftarrow$ the verifier's next message | $\xrightarrow{\ b_j\ }$ | |
> | 4 | $\mathrm{out} \leftarrow$ the output of $V(vk)$ | | |
>
> **Goal** — $\mathcal A$ wins iff:
> - $\mathrm{out} = \text{accept}$.
>
> ---
> ### Property
> $$\text{ID3adv}[\mathcal A, \mathcal I] = \Pr[\mathcal A \text{ wins}].$$
> - $\mathcal I$ is **secure against active attacks** if $\text{ID3adv}[\mathcal A, \mathcal I]$ is negligible for every efficient $\mathcal A$ `[BS Def 18.8]`.

> [!definition] Weak security against active attacks — a secret $vk$
> For protocols whose $vk$ must stay secret `[BS §18.6]`:
> - row 1 sends nothing to $\mathcal A$;
> - in row 2, $\mathcal A$ may also run concurrent sessions with instances of the verifier $V(vk)$, and learns whether each accepts;
> - in row 3, $\mathcal A$ may run concurrently against several verifiers, and wins if any accepts.
>
> The advantage is $\text{wID3adv}[\mathcal A, \mathcal I]$, and $\mathcal I$ is **weakly secure against active attacks** if it is negligible for every efficient $\mathcal A$ `[BS Def 18.9]`.

> [!remark] Concurrent or sequential
> Requiring the sessions of row 2 to run one after another gives a weaker model, the active attack of `[BP02 §1.1]`. Every protocol in `[BS]` that is secure against active attacks is secure in the concurrent model above.
>
> `[BS §18.6]`

> [!remark] No one-message protocol resists active attacks
> Posing as the verifier, $\mathcal A$ receives a valid prover message, which it replays to the real verifier. Active security therefore needs a challenge from the verifier — [[knowledge/cryptography/identification protocol/Challenge-Response Identification\|Challenge-Response Identification]].
>
> `[BS §18.6]`

### Repeated impersonation

> [!definition] $r$-Impersonation Eavesdropping Attack
> For a stateless $\mathcal I$ with a public $vk$ and an integer $r \geq 1$: the eavesdropping game, except that in row 3 $\mathcal A$ runs concurrently against up to $r$ verifier instances, all with the same $vk$, and wins if any of them accepts. Its advantage is $\text{rID2adv}[\mathcal A, \mathcal I, r]$.
>
> `[BS Attack Game 19.1]`

> [!theorem] Guessing the verifier — $r$ attempts help by at most a factor $r$
> **Scope**
> - $\mathcal I$ an identification protocol; $\mathcal A$ an $r$-impersonation eavesdropping adversary.
>
> ---
> **Property**
> There is an eavesdropping adversary $\mathcal B$, an [[knowledge/cryptography/foundations/Elementary Wrapper\|elementary wrapper]] around $\mathcal A$, with
> $$\text{rID2adv}[\mathcal A, \mathcal I, r] \leq r \cdot \text{ID2adv}[\mathcal B, \mathcal I].$$
>
> `[BS Lemma 19.6]`. $\mathcal B$ picks $w \in \{1, \dots, r\}$ at random, forwards $vk$ and the transcripts to $\mathcal A$, plays every verifier $j \neq w$ itself, and relays verifier $w$ to its own challenger. It wins when $\mathcal A$'s accepted verifier is the $w$-th, which happens with probability at least $1/r$ when $\mathcal A$ wins.

### Honest-verifier zero knowledge

> [!definition] Honest Verifier Zero Knowledge
> $\mathcal I$ is **honest verifier zero knowledge** (HVZK) if there is an efficient probabilistic algorithm $\mathsf{Sim}$, the **simulator**, such that for every $(vk, sk)$ output by $\mathsf{KeyGen}$, the output of $\mathsf{Sim}(vk)$ has the same distribution as the transcript of a run of $P(sk)$ with $V(vk)$.
>
> `[BS Def 19.1]`. *Honest verifier*: the simulation covers runs with the real verifier $V$, not with a cheating one, such as an active adversary.

> [!theorem] HVZK lifts direct security to eavesdropping security
> **Scope**
> - $\mathcal I$ HVZK with simulator $\mathsf{Sim}$.
> - $\mathcal A$ an eavesdropping adversary that obtains up to $Q$ transcripts.
>
> ---
> **Property**
> There is a direct-attack adversary $\mathcal B$, an elementary wrapper around $\mathcal A$ that runs $\mathsf{Sim}$ at most $Q$ times, with
> $$\text{ID2adv}[\mathcal A, \mathcal I] = \text{ID1adv}[\mathcal B, \mathcal I].$$
> Hence direct security and HVZK give security against eavesdropping.
>
> `[BS Thm 19.3]`. $\mathcal B$ runs $\mathcal A$ and answers each transcript request with $\mathsf{Sim}(vk)$ instead of asking a challenger.

## Related

### Instantiations
- [[knowledge/cryptography/identification protocol/Password Protocols\|Password Protocols]] — secure against direct attacks
- [[knowledge/cryptography/identification protocol/Hash-Based One-Time Password\|Hash-Based One-Time Password]] — HOTP and TOTP, weakly secure against eavesdropping
- [[knowledge/cryptography/identification protocol/scheme/S-Key Protocol\|S-Key Protocol]] — secure against eavesdropping with a public $vk$, for a bounded number of runs
- [[knowledge/cryptography/identification protocol/Challenge-Response Identification\|Challenge-Response Identification]] — secure against active attacks, weakly with a MAC
- [[knowledge/cryptography/identification protocol/scheme/Schnorr Identification\|Schnorr Identification]] — secure against eavesdropping under the discrete log assumption

### Constructions
- [[knowledge/cryptography/identification protocol/Identification from Sigma Protocols\|Identification from Sigma Protocols]] — a Σ-protocol and a one-way key generator give an identification protocol
- [[knowledge/cryptography/primitive/digital signatures/Fiat-Shamir Signature\|Fiat-Shamir Signature]] — an identification protocol secure against eavesdropping becomes a signature scheme

### Siblings
- [[knowledge/cryptography/primitive/digital signatures/Digital Signature\|Digital Signature]] — signatures give active security through challenge–response, and Σ-protocol identification gives signatures through Fiat–Shamir
- [[knowledge/cryptography/cryptanalysis/Man-in-the-Middle Attack\|Man-in-the-Middle Attack]] — what identification alone does not prevent

### Prerequisites
- [[knowledge/cryptography/foundations/Adversary\|Adversary]], [[knowledge/cryptography/foundations/Security Game\|Security Game]], [[knowledge/cryptography/foundations/Elementary Wrapper\|Elementary Wrapper]]
