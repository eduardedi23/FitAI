const WORKOUT_LIBRARY = {
  acasa: {
    label: "Acasă (fără echipament)",
    splits: {
      "3": {
        name: "Full Body (3 zile / săptămână)",
        days: {
          "Ziua 1 - Full Body A": [
            { name: "Genuflexiuni libere (Squats)", sets: "3 serii × 12-18 rep · 60s pauză", video: "videos/genuflexiuni-libere.mp4" },
            { name: "Flotări clasice (sau în genunchi)", sets: "3 serii × 8-12 rep · 60s pauză", video: "videos/flotari-clasice.mp4" },
            { name: "Podul fundului (Glute Bridges)", sets: "3 serii × 15-20 rep · 45s pauză", video: "videos/glute-bridges.mp4" },
            { name: "Superman (extensii spate)", sets: "3 serii × 12-15 rep · 45s pauză", video: "videos/superman-spate.mp4" },
            { name: "Planșă (Plank)", sets: "3 serii × 30-45 sec · 45s pauză", video: "videos/plank.mp4" }
          ],
          "Ziua 2 - Full Body B": [
            { name: "Fandări înainte alternative", sets: "3 serii × 10 rep / picior · 60s pauză", video: "videos/fandari-inainte.mp4" },
            { name: "Flotări inclinate (mâinile pe pat/canapea)", sets: "3 serii × 10-15 rep · 60s pauză", video: "videos/flotari-inclinate.mp4" },
            { name: "Pike Push-ups (umeri)", sets: "3 serii × 6-10 rep · 75s pauză", video: "videos/pike-pushups.mp4" },
            { name: "Ridicări pe vârfuri pentru gambe", sets: "3 serii × 15-20 rep · 45s pauză", video: "videos/ridicari-varfuri.mp4" },
            { name: "Planșă laterală (Side Plank)", sets: "3 serii × 20-30 sec / parte · 45s pauză", video: "videos/side-plank.mp4" }
          ],
          "Ziua 3 - Full Body C": [
            { name: "Fandări înapoi alternative", sets: "3 serii × 10 rep / picior · 60s pauză", video: "videos/fandari-inapoi.mp4" },
            { name: "Flotări diamant (tricepsi)", sets: "3 serii × 8-12 rep · 60s pauză", video: "videos/flotari-diamant.mp4" },
            { name: "Dips între două scaune / marginea patului", sets: "3 serii × 8-12 rep · 60s pauză", video: "videos/dips-scaun.mp4" },
            { name: "Îngerii în zăpadă pe burtă", sets: "3 serii × 12 rep · 45s pauză", video: "videos/reverse-snow-angels.mp4" },
            { name: "Crunch-uri abdominale", sets: "3 serii × 12-20 rep · 45s pauză", video: "videos/crunch.mp4" }
          ]
        }
      },
      "4": {
        name: "Upper / Lower (4 zile / săptămână)",
        days: {
          "Upper A (Piept / Spate / Brațe)": [
            { name: "Flotări clasice", sets: "3 serii × 8-12 rep · 60s pauză", video: "videos/flotari-clasice.mp4" },
            { name: "Flotări inclinate", sets: "3 serii × 10-15 rep · 60s pauză", video: "videos/flotari-inclinate.mp4" },
            { name: "Superman (extensii spate)", sets: "3 serii × 12-15 rep · 45s pauză", video: "videos/superman-spate.mp4" },
            { name: "Dips între două scaune", sets: "3 serii × 8-12 rep · 60s pauză", video: "videos/dips-scaun.mp4" }
          ],
          "Lower A (Picioare / Abdomen)": [
            { name: "Genuflexiuni libere (Squats)", sets: "4 serii × 12-18 rep · 60s pauză", video: "videos/genuflexiuni-libere.mp4" },
            { name: "Podul fundului (Glute Bridges)", sets: "3 serii × 15-20 rep · 45s pauză", video: "videos/glute-bridges.mp4" },
            { name: "Ridicări pe vârfuri pentru gambe", sets: "3 serii × 15-20 rep · 45s pauză", video: "videos/ridicari-varfuri.mp4" },
            { name: "Planșă (Plank)", sets: "3 serii × 30-45 sec · 45s pauză", video: "videos/plank.mp4" }
          ],
          "Upper B (Umeri / Piept / Trunchi)": [
            { name: "Pike Push-ups (umeri)", sets: "3 serii × 6-10 rep · 75s pauză", video: "videos/pike-pushups.mp4" },
            { name: "Flotări diamant (tricepsi)", sets: "3 serii × 8-12 rep · 60s pauză", video: "videos/flotari-diamant.mp4" },
            { name: "Îngerii în zăpadă pe burtă", sets: "3 serii × 12 rep · 45s pauză", video: "videos/reverse-snow-angels.mp4" },
            { name: "Planșă laterală (Side Plank)", sets: "3 serii × 20-30 sec / parte · 45s pauză", video: "videos/side-plank.mp4" }
          ],
          "Lower B (Picioare / Core)": [
            { name: "Fandări înainte alternative", sets: "3 serii × 10 rep / picior · 60s pauză", video: "videos/fandari-inainte.mp4" },
            { name: "Fandări înapoi alternative", sets: "3 serii × 10 rep / picior · 60s pauză", video: "videos/fandari-inapoi.mp4" },
            { name: "Ridicări de picioare din culcat", sets: "3 serii × 10-15 rep · 45s pauză", video: "videos/leg-raises.mp4" },
            { name: "Crunch-uri abdominale", sets: "3 serii × 12-20 rep · 45s pauză", video: "videos/crunch.mp4" }
          ]
        }
      },
      "5": {
        name: "Push / Pull / Legs + Upper / Lower (5 zile)",
        days: {
          "Ziua 1 - Push (Piept / Umeri / Tricepsi)": [
            { name: "Flotări clasice", sets: "3 serii × 8-12 rep · 60s pauză", video: "videos/flotari-clasice.mp4" },
            { name: "Pike Push-ups (umeri)", sets: "3 serii × 6-10 rep · 75s pauză", video: "videos/pike-pushups.mp4" },
            { name: "Flotări diamant", sets: "3 serii × 8-12 rep · 60s pauză", video: "videos/flotari-diamant.mp4" }
          ],
          "Ziua 2 - Pull & Core (Spate / Postură / Abdomen)": [
            { name: "Superman (extensii spate)", sets: "3 serii × 12-15 rep · 45s pauză", video: "videos/superman-spate.mp4" },
            { name: "Îngerii în zăpadă pe burtă", sets: "3 serii × 12 rep · 45s pauză", video: "videos/reverse-snow-angels.mp4" },
            { name: "Planșă (Plank)", sets: "3 serii × 30-45 sec · 45s pauză", video: "videos/plank.mp4" }
          ],
          "Ziua 3 - Legs (Picioare & Fesieri)": [
            { name: "Genuflexiuni libere (Squats)", sets: "4 serii × 12-18 rep · 60s pauză", video: "videos/genuflexiuni-libere.mp4" },
            { name: "Fandări înainte alternative", sets: "3 serii × 10 rep / picior · 60s pauză", video: "videos/fandari-inainte.mp4" },
            { name: "Podul fundului (Glute Bridges)", sets: "3 serii × 15-20 rep · 45s pauză", video: "videos/glute-bridges.mp4" },
            { name: "Ridicări pe vârfuri pentru gambe", sets: "3 serii × 15-20 rep · 45s pauză", video: "videos/ridicari-varfuri.mp4" }
          ],
          "Ziua 4 - Upper Mix": [
            { name: "Flotări inclinate", sets: "3 serii × 10-15 rep · 60s pauză", video: "videos/flotari-inclinate.mp4" },
            { name: "Dips între două scaune", sets: "3 serii × 8-12 rep · 60s pauză", video: "videos/dips-scaun.mp4" },
            { name: "Superman (extensii spate)", sets: "3 serii × 12-15 rep · 45s pauză", video: "videos/superman-spate.mp4" }
          ],
          "Ziua 5 - Lower & Core Mix": [
            { name: "Fandări înapoi alternative", sets: "3 serii × 10 rep / picior · 60s pauză", video: "videos/fandari-inapoi.mp4" },
            { name: "Podul fundului (Glute Bridges)", sets: "3 serii × 15-20 rep · 45s pauză", video: "videos/glute-bridges.mp4" },
            { name: "Ridicări de picioare din culcat", sets: "3 serii × 10-15 rep · 45s pauză", video: "videos/leg-raises.mp4" },
            { name: "Planșă laterală (Side Plank)", sets: "3 serii × 20-30 sec / parte · 45s pauză", video: "videos/side-plank.mp4" }
          ]
        }
      }
    }
  },

  gantere: {
    label: "Acasă / Sală (cu gantere)",
    splits: {
      "3": {
        name: "Full Body cu Gantere (3 zile / săptămână)",
        days: {
          "Ziua 1 - Full Body A": [
            { name: "Goblet Squat (genuflexiune cu ganteră)", sets: "3 serii × 10-12 rep · 75s pauză", video: "videos/goblet-squat.mp4" },
            { name: "Împins la piept cu gantere", sets: "3 serii × 8-12 rep · 75s pauză", video: "videos/impins-piept-gantere.mp4" },
            { name: "Ramat cu o ganteră", sets: "3 serii × 10-12 rep / braț · 75s pauză", video: "videos/ramat-o-gantera.mp4" },
            { name: "Împins deasupra capului cu gantere", sets: "3 serii × 8-12 rep · 75s pauză", video: "videos/shoulder-press-gantere.mp4" },
            { name: "Planșă (Plank)", sets: "3 serii × 30-45 sec · 45s pauză", video: "videos/plank.mp4" }
          ],
          "Ziua 2 - Full Body B": [
            { name: "Îndreptări românești cu gantere (RDL)", sets: "3 serii × 10-12 rep · 75s pauză", video: "videos/rdl-gantere.mp4" },
            { name: "Împins înclinat cu gantere", sets: "3 serii × 8-12 rep · 75s pauză", video: "videos/impins-inclinat-gantere.mp4" },
            { name: "Ramat cu două gantere din aplecat", sets: "3 serii × 10-12 rep · 75s pauză", video: "videos/ramat-doua-gantere.mp4" },
            { name: "Ridicări laterale cu gantere", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/ridicari-laterale-gantere.mp4" },
            { name: "Flexii biceps cu gantere", sets: "3 serii × 10-12 rep · 60s pauză", video: "videos/flexii-biceps-gantere.mp4" }
          ],
          "Ziua 3 - Full Body C": [
            { name: "Fandări bulgărești cu gantere", sets: "3 serii × 8-10 rep / picior · 75s pauză", video: "videos/bulgarian-split-squat.mp4" },
            { name: "Hip Thrust cu gantera", sets: "3 serii × 12-15 rep · 75s pauză", video: "videos/hip-thrust-gantere.mp4" },
            { name: "Fluturări cu gantere (Piept)", sets: "3 serii × 10-15 rep · 60s pauză", video: "videos/fluturari-gantere.mp4" },
            { name: "Extensii tricepsi deasupra capului", sets: "3 serii × 10-15 rep · 60s pauză", video: "videos/extensii-tricepsi-gantera.mp4" },
            { name: "Flexii ciocan (Hammer Curls)", sets: "3 serii × 10-12 rep · 60s pauză", video: "videos/hammer-curls.mp4" }
          ]
        }
      },
      "4": {
        name: "Upper / Lower cu Gantere (4 zile / săptămână)",
        days: {
          "Upper A (Piept / Spate / Umeri)": [
            { name: "Împins la piept cu gantere", sets: "3-4 serii × 8-12 rep · 75s pauză", video: "videos/impins-piept-gantere.mp4" },
            { name: "Ramat cu o ganteră", sets: "3-4 serii × 10-12 rep / braț · 75s pauză", video: "videos/ramat-o-gantera.mp4" },
            { name: "Împins deasupra capului cu gantere", sets: "3 serii × 8-12 rep · 75s pauză", video: "videos/shoulder-press-gantere.mp4" },
            { name: "Ridicări laterale cu gantere", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/ridicari-laterale-gantere.mp4" }
          ],
          "Lower A (Picioare / Fesieri)": [
            { name: "Goblet Squat (genuflexiune cu ganteră)", sets: "4 serii × 10-12 rep · 75s pauză", video: "videos/goblet-squat.mp4" },
            { name: "Îndreptări românești cu gantere (RDL)", sets: "3-4 serii × 10-12 rep · 75s pauză", video: "videos/rdl-gantere.mp4" },
            { name: "Hip Thrust cu gantera", sets: "3 serii × 12-15 rep · 75s pauză", video: "videos/hip-thrust-gantere.mp4" },
            { name: "Planșă (Plank)", sets: "3 serii × 30-45 sec · 45s pauză", video: "videos/plank.mp4" }
          ],
          "Upper B (Piept / Spate / Brațe)": [
            { name: "Împins înclinat cu gantere", sets: "3 serii × 8-12 rep · 75s pauză", video: "videos/impins-inclinat-gantere.mp4" },
            { name: "Ramat cu două gantere din aplecat", sets: "3 serii × 10-12 rep · 75s pauză", video: "videos/ramat-doua-gantere.mp4" },
            { name: "Fluturări aplecat (spatele umărului)", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/rear-delt-gantere.mp4" },
            { name: "Flexii biceps cu gantere", sets: "3 serii × 10-12 rep · 60s pauză", video: "videos/flexii-biceps-gantere.mp4" },
            { name: "Extensii tricepsi deasupra capului", sets: "3 serii × 10-15 rep · 60s pauză", video: "videos/extensii-tricepsi-gantera.mp4" }
          ],
          "Lower B (Picioare / Core)": [
            { name: "Fandări bulgărești cu gantere", sets: "3 serii × 8-10 rep / picior · 75s pauză", video: "videos/bulgarian-split-squat.mp4" },
            { name: "Pullover cu gantera", sets: "3 serii × 10-12 rep · 60s pauză", video: "videos/pullover-gantera.mp4" },
            { name: "Kickback tricepsi cu gantera", sets: "3 serii × 12 rep / braț · 60s pauză", video: "videos/tricepsi-kickback.mp4" },
            { name: "Ridicări de picioare din culcat", sets: "3 serii × 10-15 rep · 45s pauză", video: "videos/leg-raises.mp4" }
          ]
        }
      },
      "5": {
        name: "Push / Pull / Legs + Upper / Lower (5 zile)",
        days: {
          "Push (Piept / Umeri / Tricepsi)": [
            { name: "Împins la piept cu gantere", sets: "3-4 serii × 8-12 rep · 75s pauză", video: "videos/impins-piept-gantere.mp4" },
            { name: "Împins deasupra capului cu gantere", sets: "3 serii × 8-12 rep · 75s pauză", video: "videos/shoulder-press-gantere.mp4" },
            { name: "Ridicări laterale cu gantere", sets: "3-4 serii × 12-15 rep · 60s pauză", video: "videos/ridicari-laterale-gantere.mp4" },
            { name: "Extensii tricepsi deasupra capului", sets: "3 serii × 10-15 rep · 60s pauză", video: "videos/extensii-tricepsi-gantera.mp4" }
          ],
          "Pull (Spate / Bicepsi)": [
            { name: "Ramat cu o ganteră", sets: "3-4 serii × 10-12 rep / braț · 75s pauză", video: "videos/ramat-o-gantera.mp4" },
            { name: "Ramat cu două gantere din aplecat", sets: "3 serii × 10-12 rep · 75s pauză", video: "videos/ramat-doua-gantere.mp4" },
            { name: "Fluturări aplecat (spatele umărului)", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/rear-delt-gantere.mp4" },
            { name: "Flexii biceps cu gantere", sets: "3 serii × 10-12 rep · 60s pauză", video: "videos/flexii-biceps-gantere.mp4" }
          ],
          "Legs (Picioare & Fesieri)": [
            { name: "Goblet Squat", sets: "4 serii × 10-12 rep · 75s pauză", video: "videos/goblet-squat.mp4" },
            { name: "Îndreptări românești cu gantere (RDL)", sets: "3-4 serii × 10-12 rep · 75s pauză", video: "videos/rdl-gantere.mp4" },
            { name: "Fandări bulgărești cu gantere", sets: "3 serii × 8-10 rep / picior · 75s pauză", video: "videos/bulgarian-split-squat.mp4" },
            { name: "Hip Thrust cu gantera", sets: "3 serii × 12-15 rep · 75s pauză", video: "videos/hip-thrust-gantere.mp4" }
          ],
          "Upper Focus": [
            { name: "Împins înclinat cu gantere", sets: "3 serii × 8-12 rep · 75s pauză", video: "videos/impins-inclinat-gantere.mp4" },
            { name: "Fluturări cu gantere", sets: "3 serii × 10-15 rep · 60s pauză", video: "videos/fluturari-gantere.mp4" },
            { name: "Ridicări frontale cu gantere", sets: "3 serii × 12 rep · 60s pauză", video: "videos/ridicari-frontale-gantere.mp4" },
            { name: "Flexii ciocan (Hammer Curls)", sets: "3 serii × 10-12 rep · 60s pauză", video: "videos/hammer-curls.mp4" }
          ],
          "Lower & Core Focus": [
            { name: "Goblet Squat", sets: "3 serii × 10-12 rep · 75s pauză", video: "videos/goblet-squat.mp4" },
            { name: "Pullover cu gantera", sets: "3 serii × 10-12 rep · 60s pauză", video: "videos/pullover-gantera.mp4" },
            { name: "Kickback tricepsi cu gantera", sets: "3 serii × 12 rep / braț · 60s pauză", video: "videos/tricepsi-kickback.mp4" },
            { name: "Planșă (Plank)", sets: "3 serii × 30-45 sec · 45s pauză", video: "videos/plank.mp4" }
          ]
        }
      }
    }
  },

  sala: {
    label: "Abonament la sală (Haltere, Cabluri, Aparate)",
    splits: {
      "3": {
        name: "Full Body la Sală (3 zile / săptămână)",
        days: {
          "Ziua 1 - Full Body A": [
            { name: "Genuflexiuni cu haltera pe spate (Barbell Squat)", sets: "3-4 serii × 6-10 rep · 120s pauză", video: "videos/barbell-squat.mp4" },
            { name: "Împins la piept cu haltera (Bench Press)", sets: "3-4 serii × 6-10 rep · 120s pauză", video: "videos/bench-press.mp4" },
            { name: "Tracțiuni la helcometru (Lat Pulldown)", sets: "3-4 serii × 10-12 rep · 75s pauză", video: "videos/lat-pulldown.mp4" },
            { name: "Face Pulls la cablu", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/face-pulls.mp4" },
            { name: "Extensii tricepsi la cablu", sets: "3 serii × 10-15 rep · 60s pauză", video: "videos/tricep-pushdown.mp4" }
          ],
          "Ziua 2 - Full Body B": [
            { name: "Îndreptări românești cu haltera (Barbell RDL)", sets: "3 serii × 8-12 rep · 90s pauză", video: "videos/barbell-rdl.mp4" },
            { name: "Împins la piept la aparat (Chest Press)", sets: "3 serii × 10-12 rep · 75s pauză", video: "videos/chest-press.mp4" },
            { name: "Ramat la cablu / aparat (Seated Cable Row)", sets: "3-4 serii × 10-12 rep · 75s pauză", video: "videos/cable-row.mp4" },
            { name: "Împins militar cu haltera (Overhead Press)", sets: "3 serii × 8-10 rep · 90s pauză", video: "videos/barbell-ohp.mp4" },
            { name: "Flexii biceps la cablu", sets: "3 serii × 10-15 rep · 60s pauză", video: "videos/bicep-curl-cable.mp4" }
          ],
          "Ziua 3 - Full Body C": [
            { name: "Presă pentru picioare (Leg Press)", sets: "3-4 serii × 10-12 rep · 90s pauză", video: "videos/leg-press.mp4" },
            { name: "Flexii femurali la aparat (Leg Curl)", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/leg-curl.mp4" },
            { name: "Fluturări la aparat / Pec Deck", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/pec-deck.mp4" },
            { name: "Ramat din aplecat cu haltera", sets: "3 serii × 8-12 rep · 90s pauză", video: "videos/barbell-row.mp4" },
            { name: "Planșă (Plank)", sets: "3 serii × 30-45 sec · 45s pauză", video: "videos/plank.mp4" }
          ]
        }
      },
      "4": {
        name: "Upper / Lower la Sală (4 zile / săptămână)",
        days: {
          "Upper A (Piept / Spate / Umeri)": [
            { name: "Împins la piept cu haltera (Bench Press)", sets: "3-4 serii × 6-10 rep · 120s pauză", video: "videos/bench-press.mp4" },
            { name: "Ramat la cablu (Seated Cable Row)", sets: "3-4 serii × 10-12 rep · 75s pauză", video: "videos/cable-row.mp4" },
            { name: "Împins militar cu haltera (Overhead Press)", sets: "3 serii × 8-10 rep · 90s pauză", video: "videos/barbell-ohp.mp4" },
            { name: "Face Pulls la cablu", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/face-pulls.mp4" }
          ],
          "Lower A (Picioare / Abdomen)": [
            { name: "Genuflexiuni cu haltera pe spate (Barbell Squat)", sets: "3-4 serii × 6-10 rep · 120s pauză", video: "videos/barbell-squat.mp4" },
            { name: "Flexii femurali la aparat (Leg Curl)", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/leg-curl.mp4" },
            { name: "Extensii cvadriceps la aparat (Leg Extension)", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/leg-extension.mp4" },
            { name: "Planșă (Plank)", sets: "3 serii × 30-45 sec · 45s pauză", video: "videos/plank.mp4" }
          ],
          "Upper B (Piept / Spate / Brațe)": [
            { name: "Împins la piept la aparat (Chest Press)", sets: "3 serii × 10-12 rep · 75s pauză", video: "videos/chest-press.mp4" },
            { name: "Tracțiuni la helcometru (Lat Pulldown)", sets: "3-4 serii × 10-12 rep · 75s pauză", video: "videos/lat-pulldown.mp4" },
            { name: "Fluturări la aparat / Pec Deck", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/pec-deck.mp4" },
            { name: "Flexii biceps la cablu", sets: "3 serii × 10-15 rep · 60s pauză", video: "videos/bicep-curl-cable.mp4" },
            { name: "Extensii tricepsi la cablu", sets: "3 serii × 10-15 rep · 60s pauză", video: "videos/tricep-pushdown.mp4" }
          ],
          "Lower B (Picioare / Core)": [
            { name: "Îndreptări românești cu haltera (Barbell RDL)", sets: "3 serii × 8-12 rep · 90s pauză", video: "videos/barbell-rdl.mp4" },
            { name: "Presă pentru picioare (Leg Press)", sets: "3-4 serii × 10-12 rep · 90s pauză", video: "videos/leg-press.mp4" },
            { name: "Ridicări pe vârfuri pentru gambe", sets: "3 serii × 15-20 rep · 45s pauză", video: "videos/ridicari-varfuri.mp4" },
            { name: "Ridicări de picioare din culcat", sets: "3 serii × 10-15 rep · 45s pauză", video: "videos/leg-raises.mp4" }
          ]
        }
      },
      "5": {
        name: "Push / Pull / Legs + Upper / Lower (5 zile)",
        days: {
          "Push (Piept / Umeri / Tricepsi)": [
            { name: "Împins la piept cu haltera (Bench Press)", sets: "3-4 serii × 6-10 rep · 120s pauză", video: "videos/bench-press.mp4" },
            { name: "Împins militar cu haltera (Overhead Press)", sets: "3 serii × 8-10 rep · 90s pauză", video: "videos/barbell-ohp.mp4" },
            { name: "Fluturări la aparat / Pec Deck", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/pec-deck.mp4" },
            { name: "Extensii tricepsi la cablu", sets: "3 serii × 10-15 rep · 60s pauză", video: "videos/tricep-pushdown.mp4" }
          ],
          "Pull (Spate / Bicepsi)": [
            { name: "Tracțiuni la helcometru (Lat Pulldown)", sets: "3-4 serii × 10-12 rep · 75s pauză", video: "videos/lat-pulldown.mp4" },
            { name: "Ramat din aplecat cu haltera", sets: "3 serii × 8-12 rep · 90s pauză", video: "videos/barbell-row.mp4" },
            { name: "Face Pulls la cablu", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/face-pulls.mp4" },
            { name: "Flexii biceps la cablu", sets: "3 serii × 10-15 rep · 60s pauză", video: "videos/bicep-curl-cable.mp4" }
          ],
          "Legs (Picioare & Fesieri)": [
            { name: "Genuflexiuni cu haltera pe spate (Barbell Squat)", sets: "3-4 serii × 6-10 rep · 120s pauză", video: "videos/barbell-squat.mp4" },
            { name: "Presă pentru picioare (Leg Press)", sets: "3 serii × 10-12 rep · 90s pauză", video: "videos/leg-press.mp4" },
            { name: "Flexii femurali la aparat (Leg Curl)", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/leg-curl.mp4" },
            { name: "Extensii cvadriceps la aparat (Leg Extension)", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/leg-extension.mp4" }
          ],
          "Upper Mix": [
            { name: "Împins la piept la aparat (Chest Press)", sets: "3 serii × 10-12 rep · 75s pauză", video: "videos/chest-press.mp4" },
            { name: "Ramat la cablu (Seated Cable Row)", sets: "3 serii × 10-12 rep · 75s pauză", video: "videos/cable-row.mp4" },
            { name: "Ridicări laterale cu gantere", sets: "3 serii × 12-15 rep · 60s pauză", video: "videos/ridicari-laterale-gantere.mp4" }
          ],
          "Lower & Core Mix": [
            { name: "Îndreptări românești cu haltera (Barbell RDL)", sets: "3 serii × 8-12 rep · 90s pauză", video: "videos/barbell-rdl.mp4" },
            { name: "Ridicări pe vârfuri pentru gambe", sets: "3 serii × 15-20 rep · 45s pauză", video: "videos/ridicari-varfuri.mp4" },
            { name: "Planșă (Plank)", sets: "3 serii × 30-45 sec · 45s pauză", video: "videos/plank.mp4" }
          ]
        }
      }
    }
  }
};
