# Methodology

**Goal.** Show how one invasion-biology hypothesis is interpreted, operationalized and tested in three freshwater
studies, and separate differences in *measurement* from differences in *meaning*.

**1. Choosing the hypothesis.** I compared the expert-annotated Hi Knowledge sheets for eight hypotheses (biotic
resistance, enemy release, propagule pressure, disturbance, invasional meltdown, phenotypic plasticity, limiting
similarity, island susceptibility). For each, I counted papers whose habitat field is purely "Freshwater" and
tabulated their verdicts and study designs. Invasional meltdown (IM) had the most purely freshwater papers (46 of
208) and the most even spread of verdicts (23 supported, 18 questioned, 5 undecided), with both experimental and
observational designs.

**2. Choosing the three studies.** From the 46 freshwater IM papers I selected three that (a) belong to one invasion
system (Ponto-Caspian invaders and *Dreissena* mussels), so species background is roughly constant; (b) fall into
the three interaction types used by the annotators (A → B, multi-species, A ↔ B); (c) differ in design (lab
choice experiment, lab + field experiments, and large field survey) and level (individual to population).

**3. Extraction (H-O-C-E).** For each paper I recorded:
*H* — the version of IM the paper invokes and the hypotheses it actually tests.
*O* — design, response variables, replication and statistics.
*C* — region, water body, species and the conditions the authors say matter.
*E* — key results and the authors' conclusion.
Every statement carries a location (section and, where available, page, figure or table) and a link to that place.
Short verbatim excerpts (under 15 words) are included only to help locate passages. All locations and figures
were checked against the full texts (Springer HTML, PLoS HTML, authors' PDF).

**4. Classifying differences.** Every difference between the studies was judged with one question: *could
their results contradict each other?* If yes, they test the same claim and the difference is in **measurement**
(level, design, variable, scale). If no, they test different claims under the same label: a difference in
**meaning**. Differences in conditions such as region or water chemistry, which change neither claim nor measure,
were tagged **context**. Kobak and Kestrup both ask whether invaders gain from *Dreissena* habitat, so their
differences in level and design are measurement; Burlakova asks about combined impact on natives, so its difference
from the other two is meaning. Each difference is shown in the app with its classification and justification.

**5. Implementation.** A static page (HTML, CSS, vanilla JavaScript, with no build step, backend or dependencies). In the
browser, the page reads all extracted content from `data/studies.js` (the same content as `data/studies.json`). The chart counts were taken from the 46
purely freshwater rows of the Hi Knowledge extract `data/hik_IM_freshwater_studies.csv`. Interactions: study
and species highlighting, H-O-C-E matrix with row toggles and focus, a source drawer for every location, a filterable
measurement/meaning/context table, and a stacked bar chart (with hover details and table view) of
the freshwater IM annotations by interaction type.
