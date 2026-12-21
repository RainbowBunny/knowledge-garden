---
{"dg-publish":true,"permalink":"/statement-syntax/","dg-note-properties":{}}
---

# Statement Syntax

Open this page when writing or reviewing a definition, proposition, lemma, theorem, or corollary. It specifies the Markdown for one statement. [[Note Layouts\|Note Layouts]] specifies the surrounding note, including the layouts for a cryptographic interface, scheme, or security game.

## Choose a form

| What you want to say | Form to use | Example to open |
| --- | --- | --- |
| What an object is | A named definition, with its parameters just above it | [[knowledge/math/algebra/structures/group/subgroup/Sylow Subgroup#Definition\|Sylow Subgroup#Definition]] |
| What a property means for an existing object | A definition with Scope, optional Condition, and Property giving the defining criterion | [[knowledge/math/property/map/Continuity#Definition\|Continuity#Definition]] |
| What follows for objects in this note | A result in the object's Property or Security section, with bold labels | [[knowledge/math/algebra/structures/group/subgroup/Sylow Subgroup#Property\|Sylow Subgroup#Property]] |
| A named result that other notes invoke | A result in its own note, with headings inside its callout | [[knowledge/math/algebra/structures/polynomial/Hilbert Basis Theorem#Definition\|Hilbert Basis Theorem#Definition]] |
| A security notion that compares two worlds | An instance of the generic distinguishing game: name the two challengers, fill only the cells where they differ | [[knowledge/cryptography/foundations/Security Game#Distinguishing Game\|Security Game#Distinguishing Game]] |

## Grammar

Read each line from left to right. Square brackets enclose an optional part. A vertical bar separates choices. `kind(…)` is a callout of that kind whose body holds the listed slots in that order; **bold** slots are `**Scope**`-style labels and **heading** slots are `### Scope`-style headings inside the callout. The names below describe slots. The copyable blocks show the literal Markdown.

```text
object definition   ::= [Parameters] [Building Blocks] Definition
property definition ::= [Parameters] Definition(Scope [Condition] Property)
result kind         ::= theorem | proposition | lemma | corollary
title               ::= Name — a few words that state the result
proof               ::= [intuition(Why)] proof(Proof, argument, citation)
local result        ::= result kind(title, bold Scope, bold Property, citation) [proof]
standalone result   ::= [Parameters] result kind(title, heading Scope, [heading Condition], heading Property, citation) [proof]
```

### Definition

```markdown
> [!definition] Parameters
> - $x$: <type and role>.

> [!definition] <Term>
> <Defining sentence using $x$.>
>
> `[Key Def 1.2]`
```

Declare each symbol once in Parameters, or import it from the note that declares it using `- [[Source note]]: Import $x$.` Drop Parameters when there are no symbols to declare. When the term adds an axiom to an existing structure, put `Extends:: [[Parent]]` at the start of its definition and name the added axiom in the sentence. For a property such as continuity, bind the map and its type under Scope and write the “if and only if” criterion under Property. For crypto algorithms, use the Parameters, Building Blocks, and algorithm signatures in [[Note Layouts\|Note Layouts]].

### Proposition or theorem inside a note

```markdown
> [!proposition] <Name> — <what follows>
> **Scope**
> - $x$: <type>.
> - <hypothesis on $x$>.
>
> ---
> **Property**
> <conclusion about $x$>.
>
> `[Key Prop 2.3]`

> [!intuition] Why
> <the idea of the proof, in a sentence or two>.

> [!proof] Proof
> <argument from the hypotheses>.
```

Use the result kind given by the source when it supplies one. Keep each hypothesis on its own line. State each conclusion separately and keep quantifiers with the variables they bind. Include the proof callout when giving an argument. Title it `Proof`, or `Proof — <what it proves>` when a note holds several proofs; put the idea of the argument in an `[!intuition] Why` callout directly above it, so the proof callout holds only the argument. The citation goes at the end of its callout, never in the title. A citation key resolves to a full entry under `Reference:` above the note's first heading. Replace the sample keys and locators with the ones you used.

### Theorem in its own note

```markdown
## Definition

> [!theorem] <Name> — <what follows>
> ### Scope
> - $X$: <type>.
>
> ---
> ### Condition
> - <additional hypothesis>.
>
> ---
> ### Property
> <conclusion about $X$>.
>
> `[Key Thm 3.1]`
```

Omit the Condition section when there is no additional hypothesis: the Scope already fixes the objects.

Keep a result with its object while that is where readers use it. When another note needs to apply it, give the result a home and link to it from each use. [[knowledge/math/algebra/structures/polynomial/Hilbert Basis Theorem\|Hilbert Basis Theorem]] illustrates both forms on one page. Its main theorem uses headings and its corollaries use bold labels.

## Around a statement

- **Why the concept exists**: a `## Intuition` section with one `[!intuition] Why` callout, before `## Definition` ([[Note Layouts#Slot glossary\|Note Layouts#Slot glossary]]).
- **How the sources differ**: a `[!remark] Notation in the literature` callout right after the definition, with the source's names and a table when there are several sources.
- **A two-world security notion**: the generic [[knowledge/cryptography/foundations/Security Game#Distinguishing Game\|Security Game#Distinguishing Game]], instantiated as in [[Note Layouts\|Note Layouts]] § *Game form*.

## Optional formalization

Attach evidence to the individual definition or result. A note may contain several claims, each with different hypotheses. Place a short remark after the relevant statement and its prose proof, if present.

```markdown
> [!remark] Formalization of <statement title>
> - System and target: <Lean or EasyCrypt>, <source file link>, `<qualified declaration>`.
> - Coverage: <which definition or conclusion this encodes, including any narrower hypotheses>.
> - Status: <draft or checked>, <revision and check command or build record when checked>.
```

Use **Lean** for a definition or theorem expressed through types and propositions. Use **EasyCrypt** when the proof is naturally about probabilistic programs or a relation between security games. Record the model, adversary assumptions, and bound when they determine the scope of a cryptographic result. [Lean reference](https://lean-lang.org/doc/reference/latest/) · [EasyCrypt](https://www.easycrypt.info/)

Prefer a link to an existing library declaration when it matches. For original work, a suggested home for the first source files is `formalization/lean/` or `formalization/easycrypt/`. Create the relevant project when there is a statement to check. A pinned external project works too.

**Draft** covers a translation in progress, an unrun snippet, or a proof with an admitted step. Use **checked** once the identified revision passes the stated check with the proof obligations discharged under the recorded assumptions. For a definition, say that its declaration type-checks. For a theorem, compare its hypotheses and conclusion with the prose. For example, a proof about commutative rings covers only the commutative case of the vault's Hilbert Basis Theorem. Record that restriction even when the proof checks.
