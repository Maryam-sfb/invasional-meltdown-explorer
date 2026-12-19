# Invasional Meltdown Hypothesis Explorer

An interactive web application that shows how the **invasional meltdown hypothesis** is interpreted, operationalized and tested in three freshwater studies, and
which differences between them are differences in *measurement* vs *meaning*.

**Live application:** https://Maryam-sfb.github.io/invasional-meltdown-explorer/ 

## What you can do in the app

| Section | Interaction |
|---|---|
| **Hypothesis** | The Hi Knowledge definition, its origin, the H-O-C-E framework and a chart of all 46 purely freshwater IM studies in Hi Knowledge by interaction type and verdict; the three studies were selected from these. |
| **Studies** | Species network of the shared invasion system. Click a study card to highlight it everywhere; click a species to see which studies include it. |
| **H-O-C-E** | Side-by-side matrix (Hypothesis, Operationalization, Context, Evidence). Toggle rows, focus one study. Every cell has source chips (section, page, figure, table); click one to open the passage, a short quote and a deep link into the paper. |
| **Differences** | Every difference between the studies, dimension by dimension, tagged as *meaning*, *measurement* or *context*, filterable with a justification per row, plus a box of key takeaways. |

## Interface

These screenshots follow the order of the page.

**1. Hypothesis, framework and freshwater IM studies.** The Hi Knowledge definition of invasional meltdown, its
origin (Simberloff & Von Holle 1999), the four-part H-O-C-E framework used throughout the app and a chart (with a
table view) of all 46 purely freshwater IM studies in Hi Knowledge by interaction type and verdict, from which the
three studies were selected.

![Hypothesis and framework](screenshots/01-overview.png)

**2. Three studies on freshwater ecosystems.** A species network of the *Dreissena*-centred invader community. Line
colour marks the study, arrows mark the interaction each study tests, and grey nodes are native species. The study
cards on the right summarise each paper, the definition of IM it uses, and its verdict. Clicking a card or a species
highlights it across the page.

![Studies and species network](screenshots/02-studies.png)

**3. H-O-C-E comparison (task steps 2 and 3).** The three studies side by side: what each claims (H), how it tests
the claim (O), under which conditions (C), and what it finds (E). The chips under each cell are precise source
locations (section, page, figure, table). Rows can be toggled, and one study can be put in focus.

![H-O-C-E matrix](screenshots/03-hoce-matrix.png)

**4. Source drawer (traceability).** Clicking a source chip opens the passage behind a statement: its location, the
full reference, a short verbatim excerpt and a direct link to that place in the paper, plus links to related
passages in the same and the other studies.

![Source drawer](screenshots/06-source-drawer.png)

**5. Differences (task step 4), filtered to "meaning".** Every difference, dimension by dimension, tagged as meaning,
measurement or context, with a one-sentence justification per row, followed by a box of key takeaways.

![Meaning filter](screenshots/07-meaning-filter.png)

## Publications

1. Kobak J, Kakareko T, Jermacz Ł, Poznańska M (2013). The impact of zebra mussel (*Dreissena polymorpha*)
   periostracum and biofilm cues on habitat selection by a Ponto-Caspian amphipod *Dikerogammarus haemobaphes*.
   *Hydrobiologia* 702: 215–226. https://doi.org/10.1007/s10750-012-1322-7 (open access, CC BY)
2. Kestrup ÅM, Ricciardi A (2009). Are interactions among Ponto-Caspian invaders driving amphipod species
   replacement in the St. Lawrence River? *Journal of Great Lakes Research* 35: 392–398.
   https://doi.org/10.1016/j.jglr.2009.03.001 (author copy on the authors' website)
3. Burlakova LE, Tulumello BL, Karatayev AY, et al. (2014). Competitive replacement of invasive congeners may relax
   impact on native species: interactions among zebra, quagga, and native unionid mussels. *PLoS ONE* 9(12):
   e114926. https://doi.org/10.1371/journal.pone.0114926 (open access, CC0)

Hypothesis source: Hi Knowledge, https://v2020.hi-knowledge.org/invasion-biology/, based on Jeschke JM &
Heger T (eds.) (2018) *Invasion Biology: Hypotheses and Evidence*. CABI. Original hypothesis: Simberloff D &
Von Holle B (1999) Positive interactions of nonindigenous species: invasional meltdown? *Biological Invasions*
1: 21–32. https://doi.org/10.1023/A:1010086329619

## Extracted and processed material

| File | Content |
|---|---|
| `data/studies.json` | All extracted content: H-O-C-E per study with locations, links and short quotes; each paper's definition of IM; difference classification; the chart counts. |
| `data/studies.js` | The same content as `studies.json`, as a script the page loads (so the page also works when opened as a local file). |
| `data/hik_IM_freshwater_studies.csv` / `.xls` | Freshwater rows of the Hi Knowledge invasional meltdown expert sheet (verdict, interaction type, level, outcome, habitat, design). 46 rows are purely freshwater and one is terrestrial/freshwater. The chart counts were taken from the 46 purely freshwater rows. |
| `data/hik_selected_annotations.csv` / `.xls` | Full Hi Knowledge annotation rows for the three selected studies. |

## Methodology

Summary below. (full one-page version in [`docs/methodology.md`](docs/methodology.md)).

1. **Hypothesis selection.** Counted purely freshwater papers and their verdicts in eight Hi Knowledge expert
   sheets. Invasional meltdown had the most (46) and the most even verdict split (23 / 18 / 5).
2. **Study selection.** Three papers from one invasion system (Ponto-Caspian invaders and *Dreissena*), one per
   annotated interaction type (A → B, multi-species, A ↔ B), differing in design and ecological level.
3. **H-O-C-E extraction** with a location (section, page, figure, table) and link for every statement, checked
   against the full texts.
4. **Classification** of every difference as meaning, measurement or context, with a written justification.

## Run locally

There is no build step, backend or dependencies. The page is plain HTML, CSS and JavaScript. Open `index.html` in a browser or use the live GitHub Pages site.

## Repository structure

```
index.html            page structure, headings and introductions
css/style.css         styles 
js/app.js             loads the data, renders and handles interactions
data/studies.js       page data (loaded by index.html)
data/studies.json     the same content as plain JSON
data/hik_*.csv/.xls   Hi Knowledge expert-sheet extracts
docs/methodology.md   one-page methodology
screenshots/          interface screenshots
```

## Use of AI-assisted tools

The choice of the hypothesis and three publications, their interpretation and data extraction were done by the author. 

Claude Opus 5.5 was used to review 46 freshwater studies and help writing the JavaScript.