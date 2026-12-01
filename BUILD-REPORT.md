# BUILD REPORT — One Pack, One Seriously Upgraded Bowl
## `u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4`

- Built: 1 Dec 2026 ~23:45–23:55 WIB (builder subagent, fresh session)
- Kit: fresh download in the parent dir (`u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4-kit/`). RULES.txt + competition.yaml read; entrypoint `main.ts` at repo root, run with plain `node main.ts` (grader runs Node 22.23.4; local Node v24.22.1).
- NOT done here (parent's steps): no GitHub repo created, no commit, push, bundle, or submit.

## Recipe and why it was chosen

Concept: **Miso-Butter Garlic Noodles** — one named flavour-bomb upgrade, not a list of random additions. The sachet broth is transformed by miso + butter + garlic + soy + sesame oil, and the bowl is anchored by a jammy 6½-minute egg.

- Broth boost (exact): 1 tbsp miso, 15 g butter, 2 garlic cloves, 1 tsp soy sauce, 1 tsp sesame oil, dissolved with the sachet in 500 ml water.
- Protein: 80 g chicken thigh, sliced, fried on medium-high 3 min till golden.
- Vegetables: 60 g mushrooms (simmered 2 min in the broth), 1 spring onion (at serving).
- Egg: 6 min 30 sec boil in a small pan, 2 min ice bath, halved at serving.
- Toppings: 1 tsp sesame, 1/2 tsp chilli oil, 1/4 lime.
- Steps: 5 numbered steps, every one with a time and a heat (high / medium-high / medium / off heat). Total 15 min, stated up front.
- Two genuinely different variations: Spicy (chilli crisp + sriracha, butter out) and Veggie (100 g firm tofu, fried 3 min, chicken out).
- Three kitchen-true tips: cook noodles separately so the broth stays rich; never boil miso — add it off heat; prep toppings while the egg boils.
- No brand dependency: "1 pack instant noodles, any flavour".

## Deviation from the brief (kit rules win)

**The ENGINE15 brief's target of 1,800–2,400 characters of recipe text was NOT followed.** The kit's sealed gate (RULES.txt + competition.yaml) requires `/output/entry.txt` to be UTF-8 text of **1 to 1000 characters** — a 1,800+ char entry would be scored Invalid (0) and never reach the judge. The recipe was therefore compressed to **993 characters / 995 bytes**, keeping every required element (broth boost, protein, vegetables, egg, toppings, timed steps with heat, 2 variations, 3 tips, 15 min total). Cost of the compression: the ingredient list drops "You need" to "Need", "white miso" to "miso", tips are single short sentences, and there is no room for a judge-addressed note line.

**The brief's "prints the recipe to stdout" was extended, not replaced:** per the kit rules the program's judged output is `/output/entry.txt`, so `main.ts` writes the file AND prints the same text to stdout. Both are byte-identical across runs (verified below).

## Revision (Engine 18, one pass)

First draft (997 chars) had a kitchen-logic gap: step 4 said "simmer mushrooms in broth" but no step ever made the broth — the 500 ml water was spent boiling the egg. Revised: the egg now boils in a small pan, the chicken is listed sliced (so the 3-minute fry is believable), and step 4 dissolves the sachet in its own 500 ml of water. Output 997 → 993 chars.

## Program layout

- `main.ts` (repo root entrypoint, per kit RULES.txt): holds the recipe in a `const RECIPE` template literal, self-checks the 1–1000 char gate and throws rather than writing an invalid entry, creates the output dir (`/output`, or `$MAKEFUN_OUTPUT_DIR` outside the grader), writes `entry.txt` as UTF-8, then prints the recipe to stdout.
- Deterministic: fixed string literal, no network, no randomness, no timestamps.

## Determinism verification (run twice, 1 Dec 2026 ~23:55 WIB)

- Run 1: `node main.ts` exit 0, `entry.txt` 993 chars / 995 bytes, sha256 `ab21bbb4e29160c44f8d6f5d02f7c2c87509d0fe51981a8f69363d77a5b350b7`
- Run 2: `node main.ts` exit 0, `entry.txt` 993 chars / 995 bytes, sha256 `ab21bbb4e29160c44f8d6f5d02f7c2c87509d0fe51981a8f69363d77a5b350b7`
- `cmp` on both `entry.txt` copies: IDENTICAL. `cmp` on both stdout captures: IDENTICAL.
- Pre-revision runs (997-char draft) also matched each other (sha256 `df61127213e3c3d05262ad469793ba892756586cdc68a0040fe5c5ee1505527d`), but that draft was superseded by the revision above.

## Entry tree

```
entry/
├── main.ts          # the program (entrypoint)
├── README.md        # 3 live make.fun badges, run command, description
├── LICENSE          # MIT
└── BUILD-REPORT.md  # this file
```

No provider API keys, no secrets, no copied text from any other entry or website. All words are original.

## Engine 18 revision (parent, 1 Des 2026 ~23:59 WIB)

Engine 16 critic verdict: (b) PASS as revised. Single biggest weakness: garlic never cooked/prepped (2 cloves stirred raw into off-heat broth). Applied exactly the critic's revision:
- Step 4: `simmer mushrooms 2 min; off heat, stir in miso, butter, garlic, soy, sesame oil` → `simmer mushrooms and minced garlic 2 min; off heat, stir in miso, butter, soy, sesame oil`
- Compensating trims: `1/2 tsp chilli oil` → `½ tsp chilli oil`, `1/4 lime` → `¼ lime`, `Boil a small pan of water` → `Boil a pan of water`
- Re-verified by parent: two runs exit 0, entry.txt 993 chars / 997 bytes, sha256 `87db1afc82956f255f15f6b38b810618502862bcc060a1820f4cd40b26f9e412`, IDENTICAL. (Pre-revision sha256 was `ab21bbb4e29160c44f8d6f5d02f7c2c87509d0fe51981a8f69363d77a5b350b7`.)
- No other critic findings were changed (concept familiarity, salt stack, tip 3, step-order timing) — one revision only, per Engine 18.
