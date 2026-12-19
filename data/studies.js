// Page data, loaded by index.html. Same content as data/studies.json: edit both together.
window.IM_DATA = {
  "hypothesis": {
    "code": "IM",
    "name": "Invasional meltdown hypothesis",
    "hik_definition": "The presence of non-native species in an ecosystem facilitates invasion by additional species, increasing their likelihood of survival or ecological impact.",
    "hik_url": "https://v2020.hi-knowledge.org/invasion-biology/",
    "origin": "Introduced by Simberloff & Von Holle (1999, Biological Invasions 1: 21-32) for groups of non-native species that facilitate one another's invasion, so that their establishment and/or impact accelerates.",
    "origin_doi": "https://doi.org/10.1023/A:1010086329619"
  },
  "studies": [
    {
      "id": "kobak2013",
      "short": "Kobak et al. 2013",
      "title": "The impact of zebra mussel (Dreissena polymorpha) periostracum and biofilm cues on habitat selection by a Ponto-Caspian amphipod Dikerogammarus haemobaphes",
      "color_slot": 1,
      "citation": "Kobak J, Kakareko T, Jermacz Ł, Poznańska M (2013). The impact of zebra mussel (Dreissena polymorpha) periostracum and biofilm cues on habitat selection by a Ponto-Caspian amphipod Dikerogammarus haemobaphes. Hydrobiologia 702: 215-226.",
      "doi": "https://doi.org/10.1007/s10750-012-1322-7",
      "fulltext": "https://link.springer.com/article/10.1007/s10750-012-1322-7",
      "access": "Open access (CC BY)",
      "im_definition": "an ecosystem becomes more susceptible to new invasions as the number of previous successful invaders grows",
      "one_line": "Lab choice experiments: do invasive amphipods seek out zebra mussel habitat, and which cue attracts them?",
      "species": [
        "Dikerogammarus haemobaphes (Ponto-Caspian amphipod)",
        "Dreissena polymorpha (zebra mussel)"
      ],
      "interaction": "A → B",
      "interaction_text": "One invader (zebra mussel) provides habitat used by another (amphipod).",
      "hik": {
        "verdict": "Supported",
        "interaction": "A - B",
        "effect": "one non native prefers non native habitat",
        "level": "Individual",
        "outcome": "Resource",
        "design": "Experimental",
        "setting": "Lab",
        "weight": 2.83
      },
      "H": {
        "summary": "IM is invoked as background: zebra mussel beds may help Ponto-Caspian amphipods colonise new waters. The tested hypotheses are narrower and mechanistic: shell biofilm and the shell's outer protein layer (periostracum) are the cues that attract the amphipod.",
        "items": [
          {
            "text": "Defines IM as rising susceptibility with the number of earlier invaders (citing Simberloff & Von Holle 1999).",
            "quote": "more susceptible to new biological invasions with the increasing number of previous successful invaders",
            "loc": {
              "section": "Introduction (2nd paragraph)"
            },
            "url": "https://link.springer.com/article/10.1007/s10750-012-1322-7#Sec1"
          },
          {
            "text": "Notes that native taxa also benefit from mussel colonies, which questions the role of dreissenids in meltdown.",
            "quote": "thus questioning the role of dreissenids in the invasional meltdown",
            "loc": {
              "section": "Introduction (3rd paragraph)"
            },
            "url": "https://link.springer.com/article/10.1007/s10750-012-1322-7#Sec1"
          },
          {
            "text": "States the cue hypotheses tested.",
            "quote": "biofilm presence and quality, as well as the periostracum in itself could attract gammarids",
            "loc": {
              "section": "Introduction (last paragraph)"
            },
            "url": "https://link.springer.com/article/10.1007/s10750-012-1322-7#Sec1"
          }
        ]
      },
      "O": {
        "summary": "Paired-choice trials: 8 amphipods released between two tiles carrying different substrata (living mussels, empty shells with or without biofilm/periostracum, varnished shells, stones). After 20 h a glass barrier split the tank and animals on each side were counted. Response: % of individuals on each substratum, tested against 50% (one-sample t-tests) and by ANOVA.",
        "variables": [
          "% of gammarids on each substratum",
          "biofilm presence and age",
          "periostracum presence",
          "time since mussel death"
        ],
        "items": [
          {
            "text": "18 substratum types (living mussels, shells, stones); 19 pairwise tests listed with their purpose.",
            "loc": {
              "section": "Materials and methods",
              "table": "Table 1"
            },
            "url": "https://link.springer.com/article/10.1007/s10750-012-1322-7#Tab1"
          },
          {
            "text": "Experimental tank layout (dimensions in the figure).",
            "loc": {
              "section": "Materials and methods",
              "figure": "Fig. 1"
            },
            "url": "https://link.springer.com/article/10.1007/s10750-012-1322-7#Fig1"
          },
          {
            "text": "8 gammarids per tank (about 330 ind. per m²), 20 h in darkness, 19.9 °C, 500 µS/cm; 10-15 replicates per test.",
            "loc": {
              "section": "Materials and methods: Experimental procedure"
            },
            "url": "https://link.springer.com/article/10.1007/s10750-012-1322-7"
          },
          {
            "text": "One-sample t-tests against 50%, t-tests and one-way ANOVA with Tukey post hoc tests.",
            "loc": {
              "section": "Materials and methods: Statistical analysis"
            },
            "url": "https://link.springer.com/article/10.1007/s10750-012-1322-7"
          }
        ]
      },
      "C": {
        "summary": "European inland waters invaded by both species. Animals and mussel colonies collected by SCUBA (3-4 m) in the Smukalski Reservoir on the River Brda near Bydgoszcz, Poland; all trials in the lab (about 20 °C, conductivity about 500 µS/cm, darkness, sand bottom). No predators, no native competitors, no field component.",
        "tags": [
          "Europe (Poland)",
          "reservoir",
          "laboratory",
          "individual behaviour",
          "2 species"
        ],
        "items": [
          {
            "text": "Collection site and method for gammarids and mussels.",
            "loc": {
              "section": "Materials and methods: Animals"
            },
            "url": "https://link.springer.com/article/10.1007/s10750-012-1322-7#Sec2"
          }
        ]
      },
      "E": {
        "verdict": "Supports",
        "summary": "The amphipod reliably chose biofilmed shells (even 1-2-day-old biofilm), responded to periostracum when biofilm was absent, and preferred freshly emptied shells over living mussels. This supports a mechanism by which one invader can help another (A → B). It does not measure invasion success itself; the authors infer that the preference may aid spread.",
        "items": [
          {
            "text": "Strong preference for biofilmed shells.",
            "quote": "a strong preference of gammarids for biofilmed shells",
            "loc": {
              "section": "Abstract",
              "page": "p. 215"
            },
            "url": "https://link.springer.com/article/10.1007/s10750-012-1322-7#Abs1"
          },
          {
            "text": "Biofilmed shells chosen over cleaned shells in all replicates (Fig. 2c-d); periostracum attracted only on biofilm-free shells (Fig. 2f; t23 = 2.38, P = 0.026).",
            "loc": {
              "section": "Results",
              "figure": "Fig. 2"
            },
            "url": "https://link.springer.com/article/10.1007/s10750-012-1322-7#Fig2"
          },
          {
            "text": "A 1-day-old biofilm was already detected; biofilm age mattered (F3,36 = 6.97, P = 0.001).",
            "loc": {
              "section": "Results",
              "figure": "Fig. 3"
            },
            "url": "https://link.springer.com/article/10.1007/s10750-012-1322-7#Fig3"
          },
          {
            "text": "Living mussels preferred over old shells (Fig. 4a-b); fresh shells 2-5 days after death preferred over living mussels (F2,42 = 5.48, P = 0.008).",
            "loc": {
              "section": "Results",
              "figure": "Fig. 4"
            },
            "url": "https://link.springer.com/article/10.1007/s10750-012-1322-7#Fig4"
          },
          {
            "text": "Caveat in the authors' own discussion: natives benefit from mussel beds too.",
            "quote": "Zebra mussels affect positively not only other aliens, but also many local species",
            "loc": {
              "section": "Discussion: Responses of macroinvertebrates to mussel beds"
            },
            "url": "https://link.springer.com/article/10.1007/s10750-012-1322-7#Sec12"
          },
          {
            "text": "Authors' conclusion about spread of Ponto-Caspian gammarids.",
            "quote": "dreissenid colonies may promote the spread of Ponto-Caspian gammarids",
            "loc": {
              "section": "Discussion: Responses of macroinvertebrates to mussel beds (last paragraph)"
            },
            "url": "https://link.springer.com/article/10.1007/s10750-012-1322-7#Sec12"
          }
        ]
      }
    },
    {
      "id": "kestrup2009",
      "short": "Kestrup & Ricciardi 2009",
      "title": "Are interactions among Ponto-Caspian invaders driving amphipod species replacement in the St. Lawrence River?",
      "color_slot": 2,
      "citation": "Kestrup ÅM, Ricciardi A (2009). Are interactions among Ponto-Caspian invaders driving amphipod species replacement in the St. Lawrence River? Journal of Great Lakes Research 35: 392-398.",
      "doi": "https://doi.org/10.1016/j.jglr.2009.03.001",
      "fulltext": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf",
      "access": "Subscription journal; author copy on the authors' lab website",
      "im_definition": "invaders that share an evolutionary history facilitate one another",
      "one_line": "Lab and field experiments: does an invasive fish help an invasive amphipod replace a native one?",
      "species": [
        "Echinogammarus ischnus (Ponto-Caspian amphipod)",
        "Gammarus fasciatus (native amphipod)",
        "Neogobius melanostomus (round goby)",
        "Dreissena spp. (mussel-shell habitat)"
      ],
      "interaction": "Multi-species",
      "interaction_text": "An invasive predator might favour an invasive amphipod by eating its native competitor; mussel shells provide the habitat.",
      "hik": {
        "verdict": "Questioned",
        "interaction": "Multi species interaction",
        "effect": "predation/habitat provision/predation of a native competitor",
        "level": "Individual/Population",
        "outcome": "Survival, Growth and or Reproduction/Abundance and or Density",
        "design": "Experimental",
        "setting": "Lab",
        "weight": 64.0
      },
      "H": {
        "summary": "IM is stated as a testable prediction: round goby predation facilitates the replacement of the native amphipod by the invasive one, because the native lacks shared evolutionary history with the goby. Broken into four sub-hypotheses (habitat use, prey selection, vulnerability in mixed groups, goby vs native predators).",
        "items": [
          {
            "text": "Links the prediction to the meltdown model of facilitation among invaders with shared evolutionary history.",
            "quote": "“invasional meltdown” model that predicts increased facilitation amongst invaders",
            "loc": {
              "section": "Introduction",
              "page": "p. 393"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=2"
          },
          {
            "text": "The facilitation prediction.",
            "quote": "We hypothesize that predation by the round goby facilitates the replacement",
            "loc": {
              "section": "Introduction",
              "page": "p. 393"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=2"
          },
          {
            "text": "The list of four hypotheses tested.",
            "quote": "We tested whether (1) the presence of E. ischnus alters the use",
            "loc": {
              "section": "Introduction",
              "page": "p. 393"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=2"
          }
        ]
      },
      "O": {
        "summary": "Three experiments. (1) Lab habitat choice: amphipods at two densities on mussel-shell patches, single vs mixed species, 24 h. (2) Lab predation: one goby with 40 amphipods for 24 h; mortality and the share of survivors on patches. (3) Field predation: dreissenid-covered bricks, caged (0.64 cm mesh) vs open, at a high-goby and a low-goby site for 38-40 days; amphipod abundance and the proportion of the invader.",
        "variables": [
          "amphipods on mussel patches",
          "mortality",
          "proportion surviving on patches",
          "amphipod abundance on bricks",
          "proportion of E. ischnus"
        ],
        "items": [
          {
            "text": "Habitat choice experiment design (54 L aquaria, 20 or 40 adults, about 10 replicates).",
            "loc": {
              "section": "Methods: Habitat choice experiment",
              "page": "p. 393"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=2"
          },
          {
            "text": "Lab predation design (one goby starved 24 h, 40 amphipods, 24 h foraging, 7 replicates).",
            "loc": {
              "section": "Methods: Goby predation, lab experiment",
              "page": "p. 393-394"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=2"
          },
          {
            "text": "Field predation design: bricks retrieved after 38 and 40 days; mesh 0.64 cm.",
            "quote": "Bricks were retrieved after 38 and 40 days",
            "loc": {
              "section": "Methods: Goby predation, field experiment",
              "page": "p. 394"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=3"
          }
        ]
      },
      "C": {
        "summary": "Upper St. Lawrence River, Quebec, where the invader has not replaced the native everywhere (unlike Lakes Erie and Ontario). Amphipods from dreissenid-covered rocks at Pointe-du-Moulin (Île Perrot), gobies from Lake Saint-François; water conductivity 280-300 µS/cm. Field sites differ in goby density (Coteau Landing = high, Pointe-du-Moulin = low).",
        "tags": [
          "North America (Canada)",
          "river",
          "lab + field",
          "4 species",
          "conductivity matters"
        ],
        "items": [
          {
            "text": "Collection sites, lab conductivity (280-300 µS) and temperature (19 °C).",
            "loc": {
              "section": "Methods: Collection and treatment",
              "page": "p. 393"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=2"
          },
          {
            "text": "Background: replacement on dreissenid-colonised substrate in the lower Great Lakes.",
            "loc": {
              "section": "Introduction",
              "page": "p. 392-393"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=1"
          },
          {
            "text": "Field sites: Coteau Landing (high goby) and Pointe-du-Moulin (low goby), similar substrate and water (conductance 290-302 µS).",
            "loc": {
              "section": "Methods: Goby predation, field experiment",
              "page": "p. 394"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=3"
          }
        ]
      },
      "E": {
        "verdict": "Questions",
        "summary": "No facilitation found: the goby did not select the native amphipod, and the native was not more vulnerable when the invader was present. In the field the invader was, if anything, more exposed to native predators. The authors conclude that local abiotic conditions (conductivity, calcium) matter more than shared evolutionary history among invaders.",
        "items": [
          {
            "text": "Equal vulnerability to goby predation.",
            "quote": "Both species were equally vulnerable to predation by the round goby",
            "loc": {
              "section": "Abstract",
              "page": "p. 392"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=1"
          },
          {
            "text": "Lab predation: no species difference in mortality (single: t = 0.289, p = 0.778; mixed: t = 0.881, p = 0.412).",
            "loc": {
              "section": "Results: Goby predation, lab experiment",
              "figure": "Fig. 2",
              "page": "p. 395"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=4"
          },
          {
            "text": "Patches acted as refuges for both species (F1,51 = 38.36, p < 0.001), no species effect.",
            "loc": {
              "section": "Results",
              "figure": "Fig. 3",
              "page": "p. 395"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=4"
          },
          {
            "text": "Field, low-goby site: invader share 0.25 in cages vs 0.09 on open bricks (t = -5.871, p < 0.001).",
            "quote": "Our results suggest that E. ischnus is more vulnerable to native predators",
            "loc": {
              "section": "Results / Abstract",
              "figure": "Fig. 5",
              "page": "p. 396"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=5"
          },
          {
            "text": "Mussel habitat did not favour the invader over the native.",
            "quote": "E. ischnus does not appear to be better adapted than G. fasciatus",
            "loc": {
              "section": "Discussion: Habitat choice experiment",
              "page": "p. 396"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=5"
          },
          {
            "text": "Conclusion: tolerance of local water chemistry (calcium, conductivity) matters more than other Ponto-Caspian species.",
            "quote": "shared evolutionary histories does not guarantee",
            "loc": {
              "section": "Conclusions",
              "page": "p. 397"
            },
            "url": "https://www.redpath-staff.mcgill.ca/ricciardi/Kestrup&Ricciardi2009_JGLR.pdf#page=6"
          }
        ]
      }
    },
    {
      "id": "burlakova2014",
      "short": "Burlakova et al. 2014",
      "title": "Competitive replacement of invasive congeners may relax impact on native species: interactions among zebra, quagga, and native unionid mussels",
      "color_slot": 3,
      "citation": "Burlakova LE, Tulumello BL, Karatayev AY, Krebs RA, Schloesser DW, Paterson WL, Griffith TA, Scott MW, Crail T, Zanatta DT (2014). Competitive replacement of invasive congeners may relax impact on native species: interactions among zebra, quagga, and native unionid mussels. PLoS ONE 9(12): e114926.",
      "doi": "https://doi.org/10.1371/journal.pone.0114926",
      "fulltext": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0114926",
      "access": "Open access (CC0 public domain)",
      "im_definition": "invaders' combined effects are superadditive rather than additive or subadditive",
      "one_line": "Field survey: when quagga mussels replace zebra mussels, does harm to native mussels grow or shrink?",
      "species": [
        "Dreissena polymorpha (zebra mussel)",
        "Dreissena rostriformis bugensis (quagga mussel)",
        "Unionidae (26 native mussel species)"
      ],
      "interaction": "A ↔ B",
      "interaction_text": "Two congeneric invaders compete; the question is their combined impact on natives.",
      "hik": {
        "verdict": "Questioned",
        "interaction": "A = B",
        "effect": "competitive replacement of zebra with quagga mussels may result in reduced overall impact on unionid community",
        "level": "Population",
        "outcome": "Abundance and or Density",
        "design": "Observational",
        "setting": "Field",
        "weight": 16.97
      },
      "H": {
        "summary": "IM appears as one end of a scale: are multiple invaders' effects superadditive ('invasional meltdown') or subadditive ('invasional interference')? The tested hypotheses concern impact on natives: the two Dreissena species differ in how heavily they foul native unionid mussels, and unionid species differ in resistance.",
        "items": [
          {
            "text": "Frames the question as superadditive vs subadditive effects.",
            "quote": "whether the effects of multiple invaders will be superadditive, or subadditive",
            "loc": {
              "section": "Abstract"
            },
            "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0114926#abstract0"
          },
          {
            "text": "Contrasts positive interactions among invaders with the overlooked opposite, 'invasional interference'.",
            "loc": {
              "section": "Introduction (1st paragraph)"
            },
            "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0114926#s1"
          },
          {
            "text": "Hypothesis 1.",
            "quote": "(1) dreissenid species differ in their intensity of unionid infestation",
            "loc": {
              "section": "Introduction (final paragraph)"
            },
            "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0114926#s1"
          },
          {
            "text": "Names the three possible outcomes: additive, superadditive ('invasional meltdown'), subadditive ('invasional interference').",
            "loc": {
              "section": "Conclusions"
            },
            "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0114926#s5"
          }
        ]
      },
      "O": {
        "summary": "Large field survey (2011-2012) of 4329 unionids of 26 species at 198 nearshore sites, collected by hand (wading, snorkelling, SCUBA to 3 m) at standard 0.5 ha sites. Waterbodies classified as zebra- or quagga-dominated. Response: % of unionids infested, evidence of past infestation, number and wet weight of attached dreissenids per host, and the dreissenid-to-unionid weight ratio (D/U); compared with early-1990s data.",
        "variables": [
          "% unionids infested",
          "past infestation (byssal threads)",
          "dreissenids per host",
          "D/U weight ratio",
          "share of zebra mussels among attached"
        ],
        "items": [
          {
            "text": "Map of sampling locations.",
            "loc": {
              "section": "Materials and Methods",
              "figure": "Fig 1"
            },
            "url": "https://doi.org/10.1371/journal.pone.0114926.g001"
          },
          {
            "text": "Sampling: wading, snorkelling to about 1.5 m, SCUBA 1.5-3 m; 0.5 ha sites searched for two person-hours.",
            "loc": {
              "section": "Materials and Methods: Study area and survey methods"
            },
            "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0114926#s2"
          },
          {
            "text": "Infestation parameters (prevalence, past infestation, D/U ratio) and tests (t-tests on logit-transformed data, Friedman ANOVA vs 1990-1993 data).",
            "loc": {
              "section": "Materials and Methods: Data Analysis"
            },
            "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0114926#s2"
          }
        ]
      },
      "C": {
        "summary": "Shallow nearshore soft-sediment habitats of the lower Great Lakes region, about 25 years after Dreissena arrived: Lakes Erie and Ontario (quagga-dominated), Lake St. Clair and the Detroit River (about 90% zebra), and three inland Michigan lakes (zebra only). The context is the long-term decline of native unionid mussels.",
        "tags": [
          "North America (USA/Canada)",
          "lakes + river",
          "field survey",
          "~25 years post-invasion",
          "impact on natives"
        ],
        "items": [
          {
            "text": "Quagga mussels dominate lakes Erie and Ontario; zebra mussels are 90% of Dreissena in Lake St. Clair and the Detroit River; inland Michigan lakes have zebra mussels only.",
            "loc": {
              "section": "Materials and Methods: Study area and survey methods"
            },
            "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0114926#s2"
          },
          {
            "text": "Per-waterbody infestation data.",
            "loc": {
              "section": "Results",
              "table": "Table 1"
            },
            "url": "https://doi.org/10.1371/journal.pone.0114926.t001"
          }
        ]
      },
      "E": {
        "verdict": "Questions",
        "summary": "Interference rather than meltdown: in quagga-dominated lakes only about a third of unionids were infested (vs 46% to over 90% where zebra mussels dominate), and the D/U ratio was about ten times lower. Zebra mussels made up over 80% of attached biomass. Replacement of one invader by the other may therefore reduce total impact (subadditive).",
        "items": [
          {
            "text": "About a third of unionids infested in quagga lakes vs 46% (St. Clair), 85% (Detroit River), >90% (Michigan lakes); D/U ratio an order of magnitude higher where zebra mussels dominate.",
            "loc": {
              "section": "Results",
              "figure": "Fig 2",
              "table": "Table 1"
            },
            "url": "https://doi.org/10.1371/journal.pone.0114926.g002"
          },
          {
            "text": "Zebra mussels about twice as numerous per host and over 80% of attached biomass.",
            "loc": {
              "section": "Results",
              "table": "Table 2"
            },
            "url": "https://doi.org/10.1371/journal.pone.0114926.t002"
          },
          {
            "text": "D/U ratio differs among 1990-1993 Lake Erie, today's quagga lakes and today's zebra waterbodies (Friedman P = 0.028).",
            "loc": {
              "section": "Results",
              "table": "Table 3"
            },
            "url": "https://doi.org/10.1371/journal.pone.0114926.t003"
          },
          {
            "text": "Infestation by unionid species in the two kinds of waterbody.",
            "loc": {
              "section": "Results",
              "figure": "Fig 3"
            },
            "url": "https://doi.org/10.1371/journal.pone.0114926.g003"
          },
          {
            "text": "Authors' conclusion.",
            "quote": "may result in reduced overall impact on unionid community",
            "loc": {
              "section": "Conclusions"
            },
            "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0114926#s5"
          },
          {
            "text": "Authors' own caveat on what infestation measures.",
            "quote": "infestation accounts for a large part, but not all of the impact",
            "loc": {
              "section": "Conclusions"
            },
            "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0114926#s5"
          }
        ]
      }
    }
  ],
  "differences": [
    {
      "kind": "meaning",
      "dimension": "Definition of IM the paper uses",
      "values": {
        "kobak2013": "Susceptibility rises with the number of earlier invaders",
        "kestrup2009": "Invaders with a shared evolutionary history facilitate one another",
        "burlakova2014": "Combined effects of invaders are superadditive"
      },
      "why": "Each paper cites Simberloff & Von Holle (1999) but restates the idea differently: as a property of the ecosystem, of invader pairs, or of their joint impact. These are related but not interchangeable claims."
    },
    {
      "kind": "meaning",
      "dimension": "What 'meltdown' refers to",
      "values": {
        "kobak2013": "An invader makes a habitat more attractive to another invader",
        "kestrup2009": "An invader helps another invader replace a native competitor",
        "burlakova2014": "Two invaders' combined harm to natives is more than additive"
      },
      "why": "Hi Knowledge's definition covers both 'survival' and 'ecological impact'. Kobak and Kestrup test the first (does one invader help another succeed?); Burlakova tests the second (do invaders together harm natives more?). A result in one sense says nothing about the other."
    },
    {
      "kind": "meaning",
      "dimension": "Who benefits or suffers",
      "values": {
        "kobak2013": "The second invader (amphipod)",
        "kestrup2009": "The second invader, at the native amphipod's expense",
        "burlakova2014": "Native unionid mussels (the victims)"
      },
      "why": "The response variable sits on a different organism. 'Support' for meltdown means the invader does better in two studies, but the native does worse in the third."
    },
    {
      "kind": "measurement",
      "dimension": "Ecological level",
      "values": {
        "kobak2013": "Individual behaviour",
        "kestrup2009": "Individual survival + local abundance",
        "burlakova2014": "Population (infestation across lakes)"
      },
      "why": "Same kind of question can give different answers at different levels; a preference shown by individuals does not guarantee a population-level advantage."
    },
    {
      "kind": "measurement",
      "dimension": "Design and duration",
      "values": {
        "kobak2013": "Lab paired-choice trials, 20 h",
        "kestrup2009": "Lab trials (24 h) + field caging (38-40 days)",
        "burlakova2014": "Field survey 2011-2012 + comparison with 1990s data"
      },
      "why": "Experiments isolate a mechanism but leave out other species and conditions; surveys capture real outcomes but compare places rather than manipulating them."
    },
    {
      "kind": "measurement",
      "dimension": "Response variable",
      "values": {
        "kobak2013": "% of amphipods on each substratum",
        "kestrup2009": "Mortality; share of invader on bricks",
        "burlakova2014": "% unionids infested; D/U weight ratio"
      },
      "why": "Each study turns 'facilitation' or 'impact' into a different number, so effect sizes cannot be compared directly."
    },
    {
      "kind": "measurement",
      "dimension": "Comparison that carries the test",
      "values": {
        "kobak2013": "Substratum A vs substratum B",
        "kestrup2009": "Predator present vs excluded; high- vs low-goby site",
        "burlakova2014": "Zebra- vs quagga-dominated waterbodies (space for time)"
      },
      "why": "The contrast defines what 'with vs without the other invader' means in practice."
    },
    {
      "kind": "context",
      "dimension": "Region and water body",
      "values": {
        "kobak2013": "Reservoir on the River Brda, Poland",
        "kestrup2009": "Upper St. Lawrence River, Canada",
        "burlakova2014": "Lower Great Lakes, inland Michigan lakes"
      },
      "why": "All three involve Dreissena, but on two continents and in different water bodies."
    },
    {
      "kind": "context",
      "dimension": "Conditions the authors say matter",
      "values": {
        "kobak2013": "Lab cues only (biofilm, periostracum)",
        "kestrup2009": "Water chemistry (conductivity, calcium)",
        "burlakova2014": "Depth, wave exposure, attachment strength of each mussel"
      },
      "why": "Each study points to a different moderator; meltdown may hold under some conditions and not others."
    }
  ],
  "hik_freshwater": {
    "source": "Hi Knowledge IM expert sheet (Relevant papers), rows with habitat = Freshwater",
    "rows": [
      {
        "type": "A → B (one-way)",
        "Supported": 16,
        "Undecided": 2,
        "Questioned": 5
      },
      {
        "type": "A ↔ B (two-way)",
        "Supported": 4,
        "Undecided": 1,
        "Questioned": 9
      },
      {
        "type": "Multi-species",
        "Supported": 3,
        "Undecided": 2,
        "Questioned": 4
      }
    ]
  },
  "framework": {
    "H": "Hypothesis: what does the study claim?",
    "O": "Operationalization: how is it tested, with which variables?",
    "C": "Context: which ecological or experimental conditions matter?",
    "E": "Evidence: does it support, question, or stay neutral?"
  }
};
