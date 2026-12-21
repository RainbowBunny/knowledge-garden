---
{"dg-publish":true,"permalink":"/knowledge/information-theory/coding-theory/dna-data-storage/","dg-note-properties":{"aliases":["DNA Storage","DNA-Based Data Storage","DNA Storage Channel","Coding for DNA Storage"]}}
---

Reference:
- `[SKSY24]` — O. Sabary, H. M. Kiah, P. H. Siegel, E. Yaakobi, _Survey for a Decade of Coding for DNA Storage_, IEEE Transactions on Molecular, Biological, and Multi-Scale Communications 10(2), 2024, §I–III: https://cmrr-star.ucsd.edu/static/pubs/Survey_for_a_Decade_of_Coding_for_DNA_Storage.pdf — §VI read only through a summarizer
- `[SWG26]` — B.-Y. Su, H.-P. Wang, V. Guruswami, _Frequency Coding over Noisy Sampling_, arXiv 2608.00539, 2026, abstract: https://arxiv.org/abs/2608.00539
- `[IC18]` — K. A. S. Immink, K. Cai, _Properties and Constructions of Constrained Codes for DNA-Based Data Storage_, arXiv 1812.06798, 2018, §I: https://arxiv.org/abs/1812.06798
- `[talk]` — talks on error-correcting codes for deletions and on DNA sequencing, speakers not recorded, and H.-P. Wang, "Frequency coding over noisy sampling". Claims tagged `[talk]` were not found in the papers read.
- `[SKSY24]` was read only in part, through a summarizer; check the wording before quoting.

## Intuition

> [!intuition] Why
> Data volumes grow faster than the media that hold them, and archives need media that are dense, durable and non-volatile. DNA is all three, synthesis and sequencing keep getting cheaper, and as a medium it "will never become obsolete" `[SKSY24 §I]`. The talk adds the archivist's view: DNA suits **cold data**, which is rarely read, and it answers the usual worries about integrity, aging media, changing formats and the availability of readers `[talk]`.
>
> Writing and reading DNA is noisy in ways that disk errors are not, and each kind of noise has its own code. That is why one application gathers deletion codes, constrained codes and reconstruction codes.

## Definition

> [!definition] DNA Data Storage Channel
> 1. **Encode** the data as a set of strands over $\{A, C, G, T\}$, each carrying an index, since the stored strands have no order.
> 2. **Synthesise** each strand, in many copies, and store the copies together, unordered.
> 3. **Sequence**: each read is a copy of some strand with substitutions, insertions and deletions.
> 4. **Decode**: group the reads by strand, reconstruct each strand from its reads, then decode the set.
>
> `[SKSY24 §I, §III-C]`. The four-step outline is this note's summary of the survey's description.

## Property

> [!remark] Which errors, and which code answers them
> | problem | source | code |
> | --- | --- | --- |
> | substitutions, insertions and deletions; which dominates depends on the technology — surface-based synthesis mainly deletes, next-generation sequencing mainly substitutes | `[SKSY24 §I]` | [[knowledge/information theory/coding theory/Deletion-Correcting Codes\|Deletion-Correcting Codes]] |
> | runs of one nucleotide longer than about 4 raise sequencing errors; strands far from GC balance drop out and suffer PCR errors | `[IC18 §I]` | [[knowledge/information theory/coding theory/Constrained Codes\|Constrained Codes]] |
> | strands are stored unordered | `[SKSY24 §I, §III-C]` | indices and codes over sets |
> | each strand is read many times | `[SKSY24 §II, §III-C]` | [[knowledge/information theory/coding theory/Sequence Reconstruction\|Sequence Reconstruction]] and clustering |

> [!remark] Two bits per nucleotide, at most
> Four nucleotides carry at most $\log_2 4 = 2$ bits each; `[IC18 §I]` notes that two binary digits can map to one nucleotide. Constraints cost a little of this: forbidding runs longer than 3 leaves about $1.98$ bits per nucleotide ([[knowledge/information theory/coding theory/Constrained Codes#Property\|Constrained Codes#Property]]).

> [!remark] History
> `[IC18 §I]` names Church et al. (2012) as the first large-scale archival DNA storage architecture. `[SKSY24]` surveys the decade of coding work that followed.

> [!remark] Sequencing technologies
> - **Sequencing by synthesis** (Illumina, next generation): reads of up to about $150$ bases, read by the colour of a fluorescent dye in each cycle; precise, with low error rates `[SKSY24 §VI]`.
> - **Nanopore** (third generation): bases are called from the electrical current through a pore; portable, with long reads but high error rates. The errors come from inter-symbol interference, shifts and measurement noise, modelled as three cascaded channels `[SKSY24 §VI, Fig. 5]`.
> - The talk contrasts both with **Sanger** sequencing and lists Viterbi sequence detection `[talk]`.

> [!remark] Frequency coding
> Information can also be written into **how many copies** of each short string the pool contains, and read by sampling. `[SWG26]` gives a low-complexity coded scheme achieving $\log_4 R$ bits per string, where $R$ is the average read count; the uncoded scheme of Tamir, Weinberger and Guillén i Fàbregas needs at least $\sqrt R$ distinct strings. Sequencing noise with substitution matrix $W$ costs $\log_2 \det W$ bits plus a linear term, matching Gerzon, Shomorony and Weinberger asymptotically.
>
> The talk adds that a capacity of $\log_4 N - \ell$ was conjectured by Shomorony and Heckel (2022) and shown achievable by Gerzon, Shomorony and Weinberger (2025), and that a Hadamard transform diagonalizes the substitution channel `[talk]`.

## Related

### Constructions
- [[knowledge/information theory/coding theory/Deletion-Correcting Codes\|Deletion-Correcting Codes]], [[knowledge/information theory/coding theory/Constrained Codes\|Constrained Codes]], [[knowledge/information theory/coding theory/Sequence Reconstruction\|Sequence Reconstruction]] — the codes this channel needs

### Prerequisites
- [[knowledge/information theory/coding theory/Coding Theory\|Coding Theory]]
