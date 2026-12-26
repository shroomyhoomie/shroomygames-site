/* ============================================================
   COPPER & CURIOS: player-facing campaign data
   Everything in this file is PUBLIC. No DM secrets in here!
   Edit this file to update the job board, party, log and schedule.
   ============================================================ */

window.CAMPAIGN = {
  title: "Copper & Curios",
  group: "Critical Company",
  tagline: "A D&D 5e adventure for brand new heroes",
  pitch: "Hollowmere is a sleepy lakeside town where the fish are fat, the bread is warm and nothing exciting ever happens. Lately, though, something small and scaly has been raiding the mill at night, strange lights drift under the lake, and a very odd wizard has bought the crooked tower on the hill. The town needs help. The job board is full.",

  // Next session: update after each session. at = local date and time "YYYY-MM-DDTHH:MM" (powers the countdown and calendar buttons)
  next: { at: "2027-01-09T20:00", when: "Saturday, January 9 at 8pm", where: "TBD", what: "Session 2: Scale Givers. Back down the tunnel under the mill, all the way this time!" },

  // ---------- CALENDAR ----------
  // Saved copy of the calendar. The DM kit's Live Board edits the live one. date "YYYY-MM-DD", time "18:00" (leave out for all day)
  // kind: "session" or "event". The Next session banner shows on the calendar on its own.
  events: [],

  // ---------- JOB BOARD ----------
  // status: "open", "taken" or "done". danger: 0 (safe) to 3 (deadly-ish)
  // wizard: true gives it the purple paper
  jobs: [
    { id: "rats", title: "RATS! In My Cellar!!", from: "Bertha Plum, The Sleeping Drake tavern", reward: "5 gold each + free supper", danger: 1, status: "done", takenBy: "Roger & Dexter",
      text: "Something is gnawing through my cider barrels and it is NOT the cat. Brave souls wanted. Bring a broom. Or a sword. Probably a sword." },
    { id: "grain", title: "Grain Thieves", from: "Tobin Ashgrove, Millbrook Mill", reward: "25 gold", danger: 2, status: "done", takenBy: "Roger & Dexter",
      text: "Three nights now, sacks of grain gone. Tiny claw prints in the flour, leading up the old road toward the Copper Mine. I'm a miller, not a monster hunter. Please help." },
    { id: "bridge", title: "Toll Trouble at Millbrook Bridge", from: "Warden Hask, Hollowmere Watch", reward: "40 gold", danger: 2, status: "open",
      text: "A gang of 'toll collectors' has taken the bridge and is charging travelers a silver to cross. The town never approved any toll. Persuade them to leave, or make them." },
    { id: "spoons", title: "WHO Is Stealing My Spoons?!", from: "Bertha Plum, The Sleeping Drake tavern", reward: "Free supper for a month + a pie named after you", danger: 0, status: "open",
      text: "Twelve spoons. One ladle. My BEST teacup, the one with the little blue flowers. All gone! Not a single coin touched. Just spoons. Who does that?! I am serving soup with a FORK. Sharp eyes wanted." },
    { id: "glowcaps", title: "Glowcaps Needed", from: "Wren Thistlewood, Herbalist", reward: "15 gold + a healing potion", danger: 2, status: "open",
      text: "I need a basket of glowcap mushrooms from the fairy ring past the orchard. They only shine at dusk. Warning: some of the mushrooms out there scream. Do not touch the purple ones." },
    { id: "orchard", title: "Bloodsuckers in the Orchard", from: "Gemma Bramble, Bramblewick Orchard", reward: "20 gold + a barrel of cider", danger: 1, status: "soon",
      text: "Some flappy, pointy-nosed pests are draining my goats and my pickers. They come out at sundown. Bring torches and long sleeves." },
    { id: "dog", title: "LOST: One Very Good Dog", from: "Pip (age 9)", reward: "My best rock and a hug", danger: 0, status: "soon",
      text: "His name is Biscuit. He is brown and round and he snores. He ran toward the Gloomfen after a frog. PLEASE find him. The rock is very good." },
    { id: "lighthouse", title: "The Light at Lantern Point Went Out", from: "Harbormaster Odile Grey", reward: "60 gold", danger: 3, status: "soon",
      text: "The lighthouse keeper hasn't been seen in a week and the lamp is dark. Fishermen say they've seen shadows moving up there that don't belong to anyone. Experienced adventurers only." },
    { id: "collector", title: "Assistants Wanted for a Distinguished Collector", from: "Archmagister Quillibus Vane, The Curio Spire", reward: "100 gold per curiosity", danger: "?", status: "soon", wizard: true,
      text: "Discreet, capable individuals sought for the retrieval of rare curiosities. Strange objects, ancient trinkets, anything that glows. No questions asked, no questions answered. Apply in person at the Curio Spire. Please wipe your feet." }
  ],

  // ---------- PARTY ----------
  // Fill these in at Session Zero. icon: any name from icons.js (hood, shield, wizard-staff, crossed-swords, mailed-fist, open-book, ...)
  party: [
    // race and cls: fill in when known. link: the hero's D&D Beyond share link
    { name: "Roger", race: "Aasimar", cls: "Blood Hunter", level: 1, icon: "crossed-swords", blurb: "Rat-slayer of the Sleeping Drake cellar. Friend to one very small thief.", link: "" },
    { name: "Dexter Morgan", race: "Dragonborn", cls: "Wizard", level: 1, icon: "wizard-staff", blurb: "Explorer of mill tunnels. Diagnosed the rats with a terrible case of scale disease.", link: "" },
    { name: "Mr. Williams", race: "Human", cls: "Life Cleric", level: 2, icon: "hood", blurb: "Detective, healer and plague doctor, new in town. Asks a lot of questions through that beak.", link: "" }
  ],

  // ---------- MAP ----------
  // seen: the session the heroes first explored it (gets a green check and joins the trail). next: true marks the next stop with a gold star. Everything else stays foggy.
  places: [
    { id: "town", name: "Hollowmere", x: 485, y: 318, seen: 1, text: "A cozy lakeside town of fishers, bakers and gossips. Everyone knows everyone, and everyone has an opinion about the new wizard." },
    { id: "drake", name: "The Sleeping Drake", x: 560, y: 380, below: true, seen: 1, text: "The town's tavern, run by Bertha Plum. Warm fire, strong cider, and the job board by the door." },
    { id: "lake", name: "Hollow Lake", x: 330, y: 420, text: "Deep, cold and very still. Fishermen swear the water is warm in the middle, even in winter." },
    { id: "mine", name: "Old Copper Mine", x: 700, y: 190, next: true, text: "Closed for fifty years after the miners said the walls were 'breathing'. Lately someone has been digging there again." },
    { id: "mill", name: "Millbrook Mill & Bridge", x: 670, y: 428, below: true, seen: 1, text: "Tobin's mill and the stone bridge where the road leaves town." },
    { id: "orchard", name: "Bramblewick Orchard", x: 250, y: 240, text: "Apple trees, goats and the best cider in the valley." },
    { id: "ring", name: "Fairy Ring Glade", x: 140, y: 150, text: "A circle of glowing mushrooms in a mossy clearing. Some of them are rude." },
    { id: "fen", name: "Gloomfen", x: 170, y: 470, text: "A foggy marsh full of frogs, reeds and strange floating lights." },
    { id: "lighthouse", name: "Lantern Point", x: 90, y: 330, text: "A lighthouse on the rocky point. Its lamp has gone dark." },
    { id: "spire", name: "The Curio Spire", x: 500, y: 140, below: true, text: "A crooked, floating tower on the hill above town. It appeared overnight last spring. The wizard inside collects 'curiosities'." }
  ],

  // ---------- ADVENTURE LOG ----------
  // Newest first. Add a recap after each session.
  log: [
    { n: 1, title: "Rats, Flour and a Very Small Thief", date: "Dec 12, 2026", text: "Roger and Dexter answered Bertha's call and cleared the rats from the Sleeping Drake's cellar, then followed the trail to Millbrook Mill, where Tobin's son Torben was supposed to be keeping watch. They found him fast asleep and had to talk him into letting them search the cellar. More rats. A secret tunnel. Shiny copper scales scattered in the dirt. At the end of the tunnel they found the grain thief: Nib, a tiny, starving kobold who was sick with a terrible case of scale disease. Instead of turning him in, Roger and Dexter gave him every scale they had found and let him go home. Somewhere under the hill, something very big breathed out. Nobody in town knows what really happened... yet." },
    { n: 0, title: "Session Zero", date: "Dec 12, 2026", text: "Heroes were made. Dice were rolled. The adventure began the very same night." }
  ],

  // ---------- QUEST JOURNAL ----------
  // Shows until the live journal has entries. Only things the heroes already know!
  journal: [
    { kind: "quest", name: "Follow Nib to the Coppertail clan", status: "open", text: "Nib, a tiny, starving kobold, ran down a second tunnel toward the hills and the old mine. His parting words: 'Great Mother will be sad if you follow!' Who is Great Mother?" },
    { kind: "quest", name: "Grain Thieves", status: "done", text: "The grain has stopped vanishing from Tobin's mill. We know the thief was Nib, and that he's starving... but we haven't told anyone." },
    { kind: "quest", name: "RATS! In My Cellar!!", status: "done", text: "Cleared the rats from Bertha's cellar at the Sleeping Drake. 5 gold each and a free supper." },
    { kind: "npc", name: "Bertha Plum", text: "Runs the Sleeping Drake tavern. Loud, floury, generous. Hates rats." },
    { kind: "npc", name: "Tobin Ashgrove", text: "Miller at Millbrook Mill. Nervous. His grain is safe now, and he'd love to know how we did it." },
    { kind: "npc", name: "Torben Ashgrove", text: "Tobin's son. Was supposed to guard the mill... we found him fast asleep. Let us search the cellar." },
    { kind: "npc", name: "Nib", text: "A tiny kobold of the Coppertail clan, starving and sick with a terrible case of scale disease. Took grain 'for the babies'. Carries copper scales. We let him go." },
    { kind: "place", name: "The Sleeping Drake", text: "Hollowmere's tavern. Warm, loud, smells like cider and fresh bread. Formerly full of rats." },
    { kind: "place", name: "Millbrook Mill", text: "Tobin's mill by the bridge. No grain has gone missing since we visited." },
    { kind: "place", name: "The mill tunnel", text: "A kobold-sized tunnel under the mill, glittering with copper scales. It leads to a hidden grain stash, then splits toward the hills and the old mine. Something big breathes down there." }
  ],

  // ---------- HOUSE RULES ----------
  rules: [
    "Drinking a potion is a bonus action. Feeding one to a friend takes your action.",
    "Critical hits: roll your damage dice, then add the maximum of those dice on top.",
    "We level up together at big story moments (no XP math).",
    "Not sure what to do? Describe what your character wants and we'll figure out the roll together."
  ]
};
