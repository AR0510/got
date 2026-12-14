export const KINGDOMS = [
  {
    slug: "the-north",
    name: "The North",
    seat: "Winterfell",
    subtitle: "Survival, Honor & Ancient Traditions",
    effect: "snow",
    effectLabel: "Falling Snow",
    image: "/images/kingdom-north.jpg",
    accent: "sky",
    rulingHouses: ["House Stark", "House Bolton", "The Night's Watch"],
    summary:
      "A vast, unforgiving expanse of snow-swept forests, ancient Weirwood trees, and stone fortresses where winter is not just a season—it is a test of survival and honor.",
    atmosphereDescription:
      "Cold winds sweep down from the Wall across Winterfell's godswood, carrying steady snowfall over old promises and older secrets.",
    conflicts: [
      {
        title: "Honor vs. Southern Treachery",
        description:
          "After Ned Stark is summoned to King's Landing as Hand of the King, Robb and Catelyn Stark lead the North into open war when political betrayal shatters the realm's fragile peace.",
      },
      {
        title: "The Night's Watch & Beyond the Wall",
        description:
          "While southern lords fight over a metal chair, Jon Snow, Jeor Mormont, and Samwell Tarly confront the White Walkers and forge an uneasy alliance with Tormund and the Free Folk.",
      },
      {
        title: "Reclaiming Winterfell",
        description:
          "Sansa Stark and Jon Snow rally loyal northern houses to take back their ancestral home from Roose and Ramsay Bolton.",
      },
    ],
    landmarks: ["Winterfell & The Godswood", "Castle Black & The Wall", "The Dreadfort"],
  },
  {
    slug: "crownlands",
    name: "The Crownlands",
    seat: "King's Landing & The Red Keep",
    subtitle: "Royalty, Wealth & Political Ambition",
    effect: "autumn-gold",
    effectLabel: "Golden Autumn Light",
    image: "/images/kingdom-crownlands.jpg",
    accent: "amber",
    rulingHouses: ["House Lannister", "House Baratheon", "House Tyrell"],
    summary:
      "The sunlit, golden-walled capital of the Seven Kingdoms, where gilded courtiers walk marble halls and every whispered alliance can win a crown—or end a bloodline.",
    atmosphereDescription:
      "Warm autumn sunlight slants across the Red Keep's towers, casting golden embers over royal processions, Small Council chambers, and the Iron Throne.",
    conflicts: [
      {
        title: "The Court of King Joffrey & Tommen",
        description:
          "From Joffrey's cruel reign to Tommen's fragile rule under the High Sparrow, the Red Keep remains a powder keg managed by Tyrion, Tywin, and Cersei Lannister.",
      },
      {
        title: "Whisperers in the Shadows",
        description:
          "Lord Varys and Petyr 'Littlefinger' Baelish wage an unseen war of informants, blackmail, and shifting loyalties behind the throne.",
      },
      {
        title: "Roses vs. Lions",
        description:
          "Olenna and Margaery Tyrell match wits with Cersei Lannister for influence over the Iron Throne while Bronn and Sandor Clegane enforce order by steel.",
      },
    ],
    landmarks: ["The Red Keep", "The Iron Throne Hall", "Great Sept of Baelor"],
  },
  {
    slug: "ocean-realms",
    name: "The Iron Islands & Stormlands",
    seat: "Pyke & Storm's End",
    subtitle: "Naval Power, Trade & Independence",
    effect: "ocean-waves",
    effectLabel: "Moving Ocean Waves",
    image: "/images/kingdom-ocean.jpg",
    accent: "cyan",
    rulingHouses: ["House Greyjoy", "House Baratheon of Dragonstone"],
    summary:
      "Jagged sea cliffs, salt-lashed battlements, and war fleets commanding the Sunset Sea and Shipbreaker Bay—where maritime strength decides who controls Westeros's shores.",
    atmosphereDescription:
      "Restless ocean swells crash against ironstone towers and storm-beaten walls as longships and war galleys prepare to set sail.",
    conflicts: [
      {
        title: "The Ironborn Bid for Independence",
        description:
          "Refusing to kneel to mainland kings, House Greyjoy launches coastal raids while Yara and Theon wrestle with legacy, ambition, and redemption.",
      },
      {
        title: "Stannis's Naval Assault",
        description:
          "Stannis Baratheon marshals fleets with Davos Seaworth and Melisandre to storm Blackwater Bay and claim the throne by right of blood.",
      },
      {
        title: "Control of the Narrow Sea",
        description:
          "Trade lanes, blockades, and pirate fleets decide which armies starve and which reach the capital.",
      },
    ],
    landmarks: ["Sea Towers of Pyke", "Storm's End", "Blackwater Bay"],
  },
  {
    slug: "essos-and-dorne",
    name: "Essos & Dorne",
    seat: "Sunspear, Braavos & Meereen",
    subtitle: "Ancient Traditions, Mysticism & Secrets",
    effect: "drifting-leaves",
    effectLabel: "Drifting Autumn Leaves",
    image: "/images/kingdom-east.jpg",
    accent: "rose",
    rulingHouses: ["House Targaryen", "House Martell", "The Faceless Men"],
    summary:
      "From the sun-baked spears of Dorne to the ancient free cities of Essos, this frontier holds forgotten Valyrian magic, secret assassin guilds, and the last dragons.",
    atmosphereDescription:
      "Crimson and amber leaves drift across ancient courtyards and secret temples as old prophecies awaken across the Narrow Sea.",
    conflicts: [
      {
        title: "The Mother of Dragons' Campaign",
        description:
          "Supported by Jorah Mormont, Missandei, Grey Worm, and Daario Naharis, Daenerys Targaryen shatters slavery in Essos and sails west with three dragons.",
      },
      {
        title: "Dorne's Unbowed Vengeance",
        description:
          "Oberyn Martell and Ellaria Sand demand justice for Elia Martell's murder, igniting a deadly reckoning with House Lannister.",
      },
      {
        title: "No One in Braavos",
        description:
          "Inside the House of Black and White, Jaqen H'ghar guides Arya Stark through the lethal secrets of the Faceless Men.",
      },
    ],
    landmarks: ["House of Black and White", "Sunspear", "Meereen & Dragonstone"],
  },
];

export const HOUSES = [
  {
    id: "stark",
    name: "House Stark",
    words: "Winter Is Coming",
    seat: "Winterfell",
    kingdomSlug: "the-north",
    color: "#94a3b8",
  },
  {
    id: "lannister",
    name: "House Lannister",
    words: "Hear Me Roar!",
    seat: "Casterly Rock",
    kingdomSlug: "crownlands",
    color: "#f59e0b",
  },
  {
    id: "targaryen",
    name: "House Targaryen",
    words: "Fire and Blood",
    seat: "Dragonstone",
    kingdomSlug: "essos-and-dorne",
    color: "#ef4444",
  },
  {
    id: "baratheon",
    name: "House Baratheon",
    words: "Ours Is the Fury",
    seat: "Storm's End",
    kingdomSlug: "ocean-realms",
    color: "#eab308",
  },
  {
    id: "greyjoy",
    name: "House Greyjoy",
    words: "We Do Not Sow",
    seat: "Pyke",
    kingdomSlug: "ocean-realms",
    color: "#38bdf8",
  },
  {
    id: "tyrell",
    name: "House Tyrell",
    words: "Growing Strong",
    seat: "Highgarden",
    kingdomSlug: "crownlands",
    color: "#22c55e",
  },
  {
    id: "martell",
    name: "House Martell",
    words: "Unbowed, Unbent, Unbroken",
    seat: "Sunspear",
    kingdomSlug: "essos-and-dorne",
    color: "#f97316",
  },
  {
    id: "bolton",
    name: "House Bolton",
    words: "Our Blades Are Sharp",
    seat: "The Dreadfort",
    kingdomSlug: "the-north",
    color: "#f43f5e",
  },
  {
    id: "nights-watch",
    name: "Night's Watch & Free Folk",
    words: "Sword in the Darkness",
    seat: "The Wall & Beyond",
    kingdomSlug: "the-north",
    color: "#60a5fa",
  },
  {
    id: "independent",
    name: "Independent & Orders",
    words: "Shadows, Steel & Vows",
    seat: "Across the Realm",
    kingdomSlug: "crownlands",
    color: "#a78bfa",
  },
];

const RAW_CHARACTERS = [
  // House Stark & The North
  {
    slug: "jon-snow",
    name: "Jon Snow",
    title: "Lord Commander of the Night's Watch · King in the North",
    houseId: "stark",
    houseName: "House Stark",
    kingdomSlug: "the-north",
    role: "Protector of the Realm",
    quote: "The true enemy won't wait out the storm. He brings the storm.",
    bio: "Raised at Winterfell as Eddard Stark's bastard son, Jon chooses the black cloak of the Night's Watch and rises through hardship to unite rival peoples against the coming Long Night.",
    whatTheyDo:
      "Defends the Wall, brokers an unprecedented truce with the Free Folk, rallies northern houses to retake Winterfell, and leads the defense against the White Walkers.",
    conflicts: [
      "Reconciling his Night's Watch vows with his loyalty to House Stark and the Free Folk.",
      "Facing the Night King's army of the dead at Hardhome and Winterfell.",
      "Bearing the secret of his true Targaryen heritage and claim to the Iron Throne.",
    ],
    allies: ["Samwell Tarly", "Arya Stark", "Tormund Giantsbane", "Davos Seaworth"],
    rivals: ["Ramsay Bolton", "The Night King", "Cersei Lannister"],
  },
  {
    slug: "eddard-stark",
    name: 'Eddard "Ned" Stark',
    title: "Warden of the North · Hand of the King",
    houseId: "stark",
    houseName: "House Stark",
    kingdomSlug: "the-north",
    role: "Lord of Winterfell",
    quote: "The man who passes the sentence should swing the sword.",
    bio: "Guided by unyielding northern honor, Ned Stark leaves Winterfell to serve King Robert Baratheon in King's Landing—only to uncover a deadly secret at the heart of the crown.",
    whatTheyDo:
      "Governs the North with justice, investigates the death of Jon Arryn, and uncovers the truth behind the Lannister succession.",
    conflicts: [
      "Clashing with Cersei Lannister and Littlefinger inside the Red Keep's web of deceit.",
      "Choosing between personal honor and protecting his daughters when trapped in King's Landing.",
    ],
    allies: ["Robert Baratheon", "Catelyn Stark", "Jon Snow"],
    rivals: ["Cersei Lannister", "Joffrey Baratheon", "Petyr Baelish"],
  },
  {
    slug: "catelyn-stark",
    name: "Catelyn Stark",
    title: "Lady of Winterfell · Daughter of House Tully",
    houseId: "stark",
    houseName: "House Stark",
    kingdomSlug: "the-north",
    role: "Matriarch & Counsel",
    quote: "Family, Duty, Honor.",
    bio: "Fiercely devoted to her children, Catelyn Stark navigates treason, abduction, and wartime diplomacy as she tries to keep her fractured family alive across Westeros.",
    whatTheyDo:
      "Uncovers threats against Bran, arrests Tyrion Lannister, negotiates alliances with House Frey and Renly Baratheon, and counsels Robb Stark during the War of the Five Kings.",
    conflicts: [
      "Risking Robb's war effort by releasing Jaime Lannister in hopes of saving Sansa and Arya.",
      "Facing devastating betrayal at the Twins during the Red Wedding.",
    ],
    allies: ["Eddard Stark", "Robb Stark", "Brienne of Tarth"],
    rivals: ["Tywin Lannister", "Walder Frey", "Roose Bolton"],
  },
  {
    slug: "robb-stark",
    name: "Robb Stark",
    title: "King in the North · The Young Wolf",
    houseId: "stark",
    houseName: "House Stark",
    kingdomSlug: "the-north",
    role: "Northern War King",
    quote: "The North remembers.",
    bio: "Thrust into leadership as a teenager after his father's arrest, Robb Stark wins every battle he fights on the field—only to be undone by broken oaths and political betrayal.",
    whatTheyDo:
      "Rallies the northern bannermen, captures Jaime Lannister, outmaneuvers Tywin Lannister in the Riverlands, and fights for northern independence.",
    conflicts: [
      "Breaking his marriage pact with House Frey after marrying Talisa Maegyr.",
      "Maintaining unity among restless northern lords like Roose Bolton and Rickard Karstark.",
    ],
    allies: ["Catelyn Stark", "Talisa Maegyr", "Grey Wind"],
    rivals: ["Tywin Lannister", "Walder Frey", "Roose Bolton"],
  },
  {
    slug: "sansa-stark",
    name: "Sansa Stark",
    title: "Lady of Winterfell · Queen in the North",
    houseId: "stark",
    houseName: "House Stark",
    kingdomSlug: "the-north",
    role: "Stateswoman & Strategist",
    quote: "I am a slow learner, it's true. But I learn.",
    bio: "Once a hopeful girl dreaming of southern chivalry, Sansa endures captivity in King's Landing and the Vale to emerge as one of the sharpest political minds in Westeros.",
    whatTheyDo:
      "Learns statecraft under harsh captors, escapes south to reunite with Jon Snow, secures the Knights of the Vale, and governs Winterfell.",
    conflicts: [
      "Surviving Joffrey's court, Ramsay Bolton's cruelty, and Littlefinger's manipulation.",
      "Protecting northern independence from southern crowns and dragon queens alike.",
    ],
    allies: ["Jon Snow", "Arya Stark", "Brienne of Tarth"],
    rivals: ["Joffrey Baratheon", "Cersei Lannister", "Ramsay Bolton"],
  },
  {
    slug: "arya-stark",
    name: "Arya Stark",
    title: "Warrior of Winterfell · Faceless Initiate",
    houseId: "stark",
    houseName: "House Stark",
    kingdomSlug: "essos-and-dorne",
    role: "Assassin & Wanderer",
    quote: "A girl is Arya Stark of Winterfell. And I'm going home.",
    bio: "Spirited and fiercely independent, Arya survives the fall of her family by fleeing across war-torn Westeros and training with the mysterious Faceless Men in Braavos.",
    whatTheyDo:
      "Travels in disguise across the Riverlands, trains in the House of Black and White in Essos, and returns north to strike down House Stark's enemies.",
    conflicts: [
      "Balancing her thirst for vengeance against her love for her surviving siblings.",
      "Resisting the loss of her Stark identity while learning the Faceless Men's arts.",
    ],
    allies: ["Jon Snow", "Sansa Stark", "Sandor Clegane"],
    rivals: ["Cersei Lannister", "Walder Frey", "The Night King"],
  },
  {
    slug: "bran-stark",
    name: 'Brandon "Bran" Stark',
    title: "The Three-Eyed Raven · King of the Six Kingdoms",
    houseId: "stark",
    houseName: "House Stark",
    kingdomSlug: "the-north",
    role: "Keeper of Memory",
    quote: "I can never be lord of anything. I'm the Three-Eyed Raven.",
    bio: "After a fall in Winterfell leaves him unable to walk, Bran journeys north beyond the Wall to unlock greenseeing visions that span the past, present, and future.",
    whatTheyDo:
      "Uncovers hidden truths about Westeros's history, acts as living memory during the war with the dead, and bridges ancient magic with the realm's fate.",
    conflicts: [
      "Bearing the mark of the Night King during the assault on the Three-Eyed Raven's cave.",
      "Holding knowledge that reshapes claims to the Iron Throne.",
    ],
    allies: ["Jon Snow", "Sansa Stark", "Samwell Tarly"],
    rivals: ["The Night King", "Jaime Lannister"],
  },
  {
    slug: "rickon-stark",
    name: "Rickon Stark",
    title: "Youngest Son of Winterfell",
    houseId: "stark",
    houseName: "House Stark",
    kingdomSlug: "the-north",
    role: "Heir of the North",
    quote: "Winterfell is our home.",
    bio: "The youngest Stark child, Rickon flees Winterfell with Osha and his direwolf Shaggydog when war engulfs the North, only to become a pawn in Ramsay Bolton's final trap.",
    whatTheyDo:
      "Escapes the sack of Winterfell in hiding before being betrayed by northern turncoats and held hostage prior to the Battle of the Bastards.",
    conflicts: [
      "Surviving on the run after losing his parents and home at a young age.",
      "Used by Ramsay Bolton to provoke Jon Snow before Winterfell's gates.",
    ],
    allies: ["Bran Stark", "Jon Snow", "Osha"],
    rivals: ["Ramsay Bolton", "Theon Greyjoy"],
  },
  {
    slug: "brienne-of-tarth",
    name: "Brienne of Tarth",
    title: "Knight of the Seven Kingdoms",
    houseId: "independent",
    houseName: "Independent & Orders",
    kingdomSlug: "the-north",
    role: "Sworn Shield & Paladin",
    quote: "All I ever wanted was to fight for a lord I believed in.",
    bio: "Towering in stature and steadfast in oath, Brienne refuses the cynicism of Westeros, wielding the Valyrian steel blade Oathkeeper to protect the Stark sisters.",
    whatTheyDo:
      "Escorts Jaime Lannister across war-torn territory, searches tirelessly for Sansa and Arya Stark, and defends Winterfell in the Great War.",
    conflicts: [
      "Keeping sacred oaths in a realm where promises are routinely broken.",
      "Earning respect as a knight in a world bound by rigid tradition.",
    ],
    allies: ["Sansa Stark", "Catelyn Stark", "Jaime Lannister"],
    rivals: ["Sandor Clegane (briefly)", "House Bolton"],
  },
  {
    slug: "tormund-giantsbane",
    name: "Tormund Giantsbane",
    title: "Leader of the Free Folk",
    houseId: "nights-watch",
    houseName: "Night's Watch & Free Folk",
    kingdomSlug: "the-north",
    role: "Wildling War Chief",
    quote: "We're all going to die, but at least we die together.",
    bio: "Boisterous, fearless, and fiercely loyal to his people, Tormund transforms from a dreaded raider beyond the Wall into one of Jon Snow's staunchest battle brothers.",
    whatTheyDo:
      "Leads Free Folk warriors across the Wall, fights alongside Jon Snow at Hardhome and the Battle of the Bastards, and holds the northern frontier.",
    conflicts: [
      "Convincing Free Folk clans and northern lords to lay aside centuries of hatred.",
      "Surviving the Night King's relentless advance south.",
    ],
    allies: ["Jon Snow", "Brienne of Tarth", "Ygritte"],
    rivals: ["Ramsay Bolton", "The Night King", "Alliser Thorne"],
  },
  {
    slug: "ygritte",
    name: "Ygritte",
    title: "Spearwife of the Free Folk",
    houseId: "nights-watch",
    houseName: "Night's Watch & Free Folk",
    kingdomSlug: "the-north",
    role: "Scout & Archer",
    quote: "You know nothing, Jon Snow.",
    bio: "Sharp-tongued, deadeye with a bow, and proud of her freedom beyond the Wall, Ygritte captures Jon Snow's heart—even as duty tears them onto opposite sides of a siege.",
    whatTheyDo:
      "Scouts the Frostfangs, climbs the 700-foot Wall with Tormund's raiding band, and fights in the assault on Castle Black.",
    conflicts: [
      "Torn between her fierce love for Jon Snow and his allegiance to the Night's Watch.",
      "Fighting for her people's survival south of the Wall.",
    ],
    allies: ["Tormund Giantsbane", "Mance Rayder"],
    rivals: ["The Night's Watch", "Olly"],
  },
  {
    slug: "ramsay-bolton",
    name: "Ramsay Bolton",
    title: "Lord of Winterfell & The Dreadfort",
    houseId: "bolton",
    houseName: "House Bolton",
    kingdomSlug: "the-north",
    role: "Usurper & Torturer",
    quote: "If you think this has a happy ending, you haven't been paying attention.",
    bio: "Sadistic, cunning, and hungry for legitimacy, Ramsay breaks hostages, seizes Winterfell through terror, and forces the remaining Starks into a desperate war for their home.",
    whatTheyDo:
      "Flays and torments captives including Theon Greyjoy, murders his own father to claim House Bolton, and commands Bolton forces at the Battle of the Bastards.",
    conflicts: [
      "Holding the North through fear while northern loyalty quietly turns back toward House Stark.",
      "Facing Jon Snow and Sansa Stark outside the gates of Winterfell.",
    ],
    allies: ["Roose Bolton (formerly)"],
    rivals: ["Jon Snow", "Sansa Stark", "Theon Greyjoy"],
  },
  {
    slug: "roose-bolton",
    name: "Roose Bolton",
    title: "Warden of the North · Lord of the Dreadfort",
    houseId: "bolton",
    houseName: "House Bolton",
    kingdomSlug: "the-north",
    role: "Cold Tactician",
    quote: "A peaceful land, a quiet people.",
    bio: "Whisper-quiet and ice-cold, Roose Bolton bides his time under Robb Stark's banner before orchestrating the Red Wedding alongside Tywin Lannister to claim the North.",
    whatTheyDo:
      "Commands Stark infantry before secretly conspiring with the Lannisters and Freys, taking Winterfell as Warden of the North.",
    conflicts: [
      "Consolidating stolen northern power while managing his unpredictable son Ramsay.",
      "Defending the Dreadfort's grip against loyal Stark houses.",
    ],
    allies: ["Tywin Lannister", "Walder Frey"],
    rivals: ["Robb Stark", "Catelyn Stark", "Stannis Baratheon"],
  },

  // House Lannister & King's Landing
  {
    slug: "tyrion-lannister",
    name: "Tyrion Lannister",
    title: "Hand of the King · Hand of the Queen",
    houseId: "lannister",
    houseName: "House Lannister",
    kingdomSlug: "crownlands",
    role: "Master Strategist",
    quote: "Never forget what you are. The rest of the world will not.",
    bio: "Mocked by his own father and sister yet sharper than any blade in the Red Keep, Tyrion relies on wit, diplomacy, and hard-won resilience to outmaneuver his foes.",
    whatTheyDo:
      "Organizes King's Landing's wildfire defense at the Battle of the Blackwater, later flees to Essos, and advises Daenerys Targaryen in her campaign.",
    conflicts: [
      "Battling his family's hatred—especially Cersei's accusations and Tywin's contempt.",
      "Advising Daenerys on conquest without losing the people of Westeros.",
    ],
    allies: ["Jaime Lannister", "Varys", "Bronn", "Daenerys Targaryen"],
    rivals: ["Cersei Lannister", "Tywin Lannister", "Joffrey Baratheon"],
  },
  {
    slug: "cersei-lannister",
    name: "Cersei Lannister",
    title: "Queen Regent · Queen of the Seven Kingdoms",
    houseId: "lannister",
    houseName: "House Lannister",
    kingdomSlug: "crownlands",
    role: "Ruler of the Red Keep",
    quote: "When you play the game of thrones, you win or you die.",
    bio: "Fierce, calculating, and fiercely protective of her family's dominance, Cersei fights anyone—from rival Houses to religious zealots—who threatens her hold on King's Landing.",
    whatTheyDo:
      "Consolidates power in the Red Keep after King Robert's death, eliminates political rivals with wildfire, and claims the Iron Throne for herself.",
    conflicts: [
      "Power struggles with Tyrion, Margaery Tyrell, and the High Sparrow.",
      "Refusing to surrender the capital to Daenerys Targaryen's approaching coalition.",
    ],
    allies: ["Jaime Lannister", "Qyburn", "Gregor Clegane"],
    rivals: ["Tyrion Lannister", "Margaery Tyrell", "Daenerys Targaryen", "The High Sparrow"],
  },
  {
    slug: "jaime-lannister",
    name: "Jaime Lannister",
    title: "Lord Commander of the Kingsguard",
    houseId: "lannister",
    houseName: "House Lannister",
    kingdomSlug: "crownlands",
    role: "Knight & Commander",
    quote: "The things I do for love.",
    bio: "Infamous across the realm as the 'Kingslayer,' Jaime begins as an arrogant swordsman devoted to Cersei before captivity and the loss of his sword hand force a painful reckoning with honor.",
    whatTheyDo:
      "Leads Lannister armies in the Riverlands, escorts Brienne of Tarth's quiet quest for honor, and rides north alone to keep his vow against the dead.",
    conflicts: [
      "Torn between his lifelong devotion to Cersei and his growing conscience.",
      "Living down the stigma of slaying the Mad King to save King's Landing.",
    ],
    allies: ["Tyrion Lannister", "Brienne of Tarth", "Bronn"],
    rivals: ["Robb Stark", "Daenerys Targaryen"],
  },
  {
    slug: "tywin-lannister",
    name: "Tywin Lannister",
    title: "Lord of Casterly Rock · Hand of the King",
    houseId: "lannister",
    houseName: "House Lannister",
    kingdomSlug: "crownlands",
    role: "Patriarch & Grand Strategist",
    quote: "Any man who must say, 'I am the king,' is no true king.",
    bio: "Cold, commanding, and obsessed with legacy, Tywin restores House Lannister's wealth and fearsome reputation through ruthless diplomacy and decisive military campaigns.",
    whatTheyDo:
      "Directs the Lannister war effort, engineers devastating alliances behind the scenes, and rules King's Landing in all but name while Joffrey sits the throne.",
    conflicts: [
      "Crushing Robb Stark's rebellion while keeping his fractured family in line.",
      "Deep hostility toward his son Tyrion.",
    ],
    allies: ["Cersei Lannister", "Walder Frey", "Roose Bolton"],
    rivals: ["Robb Stark", "Tyrion Lannister", "Oberyn Martell"],
  },
  {
    slug: "joffrey-baratheon",
    name: "Joffrey Baratheon",
    title: "King of the Andals and the First Men",
    houseId: "lannister",
    houseName: "House Lannister",
    kingdomSlug: "crownlands",
    role: "Boy King of the Red Keep",
    quote: "I am the king! I will punish you!",
    bio: "Crowned young inside the Red Keep, Joffrey rules through cruelty and ego, sparking the War of the Five Kings when he orders Eddard Stark's execution.",
    whatTheyDo:
      "Presides over a volatile royal court in King's Landing, ignites open rebellion across the realm, and tests the limits of Lannister control.",
    conflicts: [
      "Constant friction with his uncle Tyrion and grandfather Tywin.",
      "Facing rebellions from the North, Dragonstone, and Highgarden intrigues.",
    ],
    allies: ["Cersei Lannister"],
    rivals: ["Tyrion Lannister", "Sansa Stark", "Olenna Tyrell"],
  },
  {
    slug: "tommen-baratheon",
    name: "Tommen Baratheon",
    title: "King of the Seven Kingdoms",
    houseId: "lannister",
    houseName: "House Lannister",
    kingdomSlug: "crownlands",
    role: "Gentle Young King",
    quote: "Wisdom is what makes a good king.",
    bio: "Kind-hearted where his brother Joffrey was cruel, young Tommen inherits a fractured throne and finds himself caught between his mother Cersei, his wife Margaery, and the High Sparrow.",
    whatTheyDo:
      "Attempts to rule peacefully alongside Margaery Tyrell while struggling to protect his crown from religious zealotry and court rivalries.",
    conflicts: [
      "Torn between Cersei's ruthless protection and the High Sparrow's spiritual grip.",
      "Powerless to stop the escalating collision inside the Great Sept of Baelor.",
    ],
    allies: ["Margaery Tyrell", "Kevan Lannister"],
    rivals: ["Cersei Lannister (politically)", "The High Sparrow"],
  },
  {
    slug: "sandor-clegane",
    name: 'Sandor "The Hound" Clegane',
    title: "Sworn Shield · Reluctant Protector",
    houseId: "independent",
    houseName: "Independent & Orders",
    kingdomSlug: "crownlands",
    role: "Cynical Warrior",
    quote: "There's no safety, you dumb girl. If you don't learn to fight, you die.",
    bio: "Scarred by fire as a boy by his brother Gregor, the Hound rejects knightly hypocrisy—yet repeatedly risks his life to protect Sansa and Arya Stark.",
    whatTheyDo:
      "Deserts Joffrey's Kingsguard during the Battle of the Blackwater, escorts Arya across the Riverlands, and joins the march north against the dead.",
    conflicts: [
      "Overcoming his lifelong terror of fire in the war against the White Walkers.",
      "Settling his blood feud with his monstrous brother, Ser Gregor Clegane.",
    ],
    allies: ["Arya Stark", "Beric Dondarrion", "Sansa Stark"],
    rivals: ["Gregor Clegane", "Joffrey Baratheon"],
  },
  {
    slug: "petyr-baelish",
    name: 'Petyr "Littlefinger" Baelish',
    title: "Master of Coin · Lord Protector of the Vale",
    houseId: "independent",
    houseName: "Independent & Orders",
    kingdomSlug: "crownlands",
    role: "Schemer & Kingmaker",
    quote: "Chaos isn't a pit. Chaos is a ladder.",
    bio: "Rising from minor nobility through cunning and ambition, Littlefinger turns kings, wars, and marriages into stepping stones toward the Iron Throne.",
    whatTheyDo:
      "Manipulates rivalries between Stark and Lannister, orchestrates secret assassinations, and maneuvers the Knights of the Vale.",
    conflicts: [
      "Playing every great House against each other while hiding his own endgame.",
      "Underestimating the bond among the surviving Stark siblings.",
    ],
    allies: ["Lysa Arryn (formerly)"],
    rivals: ["Varys", "Sansa Stark", "Arya Stark"],
  },
  {
    slug: "varys",
    name: "Varys",
    title: "Master of Whisperers · The Spider",
    houseId: "independent",
    houseName: "Independent & Orders",
    kingdomSlug: "crownlands",
    role: "Spymaster for the Realm",
    quote: "I serve the realm. Someone must.",
    bio: "A master of informants whose 'little birds' hear secrets in every castle, Varys works behind changing kings to steer Westeros toward a ruler who cares for ordinary people.",
    whatTheyDo:
      "Gathers intelligence across King's Landing, rescues Tyrion Lannister from execution, and helps build Daenerys Targaryen's diplomatic alliance.",
    conflicts: [
      "Outmaneuvering Littlefinger's chaos while hiding his true loyalties at court.",
      "Questioning Daenerys's turn toward destructive conquest in Westeros.",
    ],
    allies: ["Tyrion Lannister", "Illyrio Mopatis"],
    rivals: ["Petyr Baelish", "Cersei Lannister", "Daenerys Targaryen (late)"],
  },
  {
    slug: "bronn",
    name: "Bronn",
    title: "Sellsword · Lord of Highgarden",
    houseId: "lannister",
    houseName: "House Lannister",
    kingdomSlug: "crownlands",
    role: "Pragmatic Sellsword",
    quote: "I'm a sellsword. I sell my sword, I don't loan it out.",
    bio: "Quick with a blade and allergic to noble speeches, Bronn rises from tavern mercenary to knight and castle lord by winning impossible fights for the highest bidder.",
    whatTheyDo:
      "Champions Tyrion at the Eyrie, commands King's Landing's City Watch before the Blackwater, and trains Jaime Lannister to fight left-handed.",
    conflicts: [
      "Balancing genuine camaraderie with Tyrion and Jaime against cold self-interest.",
      "Securing the castle and fortune promised for his sword.",
    ],
    allies: ["Tyrion Lannister", "Jaime Lannister"],
    rivals: ["House Martell", "Lannister enemies"],
  },
  {
    slug: "shae",
    name: "Shae",
    title: "Camp Follower & Handmaiden",
    houseId: "lannister",
    houseName: "House Lannister",
    kingdomSlug: "crownlands",
    role: "Confidante in the Red Keep",
    quote: "I am yours, and you are mine.",
    bio: "Clever and guarded, Shae enters a dangerous secret romance with Tyrion Lannister inside a court where love is treated as fatal leverage.",
    whatTheyDo:
      "Serves as Sansa Stark's handmaiden in King's Landing while hiding her relationship with Tyrion from Tywin and Cersei.",
    conflicts: [
      "Trapped by Tywin Lannister's threat to hang any woman found in Tyrion's bed.",
      "Testifying against Tyrion at his trial in a devastating personal betrayal.",
    ],
    allies: ["Sansa Stark", "Tyrion Lannister (formerly)"],
    rivals: ["Cersei Lannister", "Tywin Lannister"],
  },
  {
    slug: "the-high-sparrow",
    name: "The High Sparrow",
    title: "High Septon of the Faith",
    houseId: "independent",
    houseName: "Independent & Orders",
    kingdomSlug: "crownlands",
    role: "Zealot Leader",
    quote: "Together we can overthrow an empire.",
    bio: "Humble in robe yet ruthless in conviction, the High Sparrow harnesses the anger of King's Landing's poor to humble noble Houses and seize moral authority over the crown.",
    whatTheyDo:
      "Revives the armed Faith Militant, imprisons Cersei Lannister and Margaery Tyrell, and bends King Tommen to his will.",
    conflicts: [
      "Waging ideological war against royal decadence inside the Great Sept.",
      "Underestimating Cersei's willingness to burn the Sept to stop his trial.",
    ],
    allies: ["Tommen Baratheon (briefly)", "Lancel Lannister"],
    rivals: ["Cersei Lannister", "Olenna Tyrell", "Jaime Lannister"],
  },

  // House Targaryen & Essos
  {
    slug: "daenerys-targaryen",
    name: "Daenerys Targaryen",
    title: "Mother of Dragons · Queen of Meereen",
    houseId: "targaryen",
    houseName: "House Targaryen",
    kingdomSlug: "essos-and-dorne",
    role: "Dragon Queen & Conqueror",
    quote: "I am not going to stop the wheel. I am going to break the wheel.",
    bio: "Exiled in childhood across the Narrow Sea, Daenerys hatches three dragons from petrified eggs, shatters the slave cities of Essos, and sails west to reclaim her family's throne.",
    whatTheyDo:
      "Frees Astapor, Yunkai, and Meereen, commands the Unsullied and Dothraki, aids the North against the Night King, and assaults King's Landing.",
    conflicts: [
      "Choosing between mercy as a liberator and the destructive fury of 'Fire and Blood.'",
      "Challenging Cersei Lannister and discovering Jon Snow's rival birthright.",
    ],
    allies: ["Tyrion Lannister", "Jorah Mormont", "Missandei", "Grey Worm"],
    rivals: ["Cersei Lannister", "The Night King", "Sons of the Harpy"],
  },
  {
    slug: "viserys-targaryen",
    name: "Viserys Targaryen",
    title: "The Beggar King",
    houseId: "targaryen",
    houseName: "House Targaryen",
    kingdomSlug: "essos-and-dorne",
    role: "Exiled Prince",
    quote: "You don't want to wake the dragon, do you?",
    bio: "Bitter from years of exile across the Free Cities, Viserys sells his sister Daenerys to Khal Drogo in exchange for a Dothraki army—only to destroy himself with arrogance.",
    whatTheyDo:
      "Schemas in Pentos with Illyrio Mopatis to raise an army and reclaim the Iron Throne, mistreating Daenerys until she outgrows his control.",
    conflicts: [
      "Refusing to respect Dothraki customs inside the sacred city of Vaes Dothrak.",
      "Losing all authority as Daenerys becomes Khaleesi.",
    ],
    allies: ["Illyrio Mopatis"],
    rivals: ["Khal Drogo", "Robert Baratheon"],
  },
  {
    slug: "jorah-mormont",
    name: "Jorah Mormont",
    title: "Exiled Knight of Bear Island",
    houseId: "targaryen",
    houseName: "House Targaryen",
    kingdomSlug: "essos-and-dorne",
    role: "Devoted Sworn Shield",
    quote: "Khaleesi, I will never betray you again.",
    bio: "Disgraced in Westeros and initially sent as a spy to Essos, Ser Jorah grows fiercely loyal to Daenerys—battling exile, greyscale, and the dead to protect her.",
    whatTheyDo:
      "Counsels Daenerys through Essos, survives the fighting pits of Meereen, seeks a cure for greyscale at the Citadel, and fights at Winterfell.",
    conflicts: [
      "Seeking forgiveness after Daenerys discovers his past reports to Varys.",
      "Enduring unrequited devotion while guarding the Mother of Dragons.",
    ],
    allies: ["Daenerys Targaryen", "Samwell Tarly", "Barristan Selmy"],
    rivals: ["Viserys Targaryen", "Sons of the Harpy"],
  },
  {
    slug: "missandei",
    name: "Missandei",
    title: "Advisor & Translator to the Dragon Queen",
    houseId: "targaryen",
    houseName: "House Targaryen",
    kingdomSlug: "essos-and-dorne",
    role: "Voice of Diplomacy",
    quote: "Dracarys.",
    bio: "Born in Naath and freed from bondage in Astapor, Missandei speaks nineteen languages and becomes Daenerys's closest confidante and calm diplomatic voice.",
    whatTheyDo:
      "Translates and advises Daenerys across Slaver's Bay and Dragonstone while sharing a deep bond with Grey Worm.",
    conflicts: [
      "Helping govern Meereen amid the Sons of the Harpy's insurgency.",
      "Captured by Cersei Lannister's forces outside King's Landing.",
    ],
    allies: ["Daenerys Targaryen", "Grey Worm", "Tyrion Lannister"],
    rivals: ["Cersei Lannister", "The Masters of Essos"],
  },
  {
    slug: "grey-worm",
    name: "Grey Worm",
    title: "Commander of the Unsullied",
    houseId: "targaryen",
    houseName: "House Targaryen",
    kingdomSlug: "essos-and-dorne",
    role: "Elite Phalanx Commander",
    quote: "All men must die, but we are not men.",
    bio: "Trained from childhood to feel no fear, Grey Worm chooses his own name upon winning freedom and leads the Unsullied with unmatched discipline across two continents.",
    whatTheyDo:
      "Leads the Unsullied liberation of Meereen, storms Casterly Rock, defends Winterfell's retreat, and spearheads the assault on King's Landing.",
    conflicts: [
      "Discovering humanity and love with Missandei after a lifetime of soldiering.",
      "Unleashing vengeful fury after Missandei's execution.",
    ],
    allies: ["Daenerys Targaryen", "Missandei", "Barristan Selmy"],
    rivals: ["Sons of the Harpy", "Cersei Lannister"],
  },
  {
    slug: "daario-naharis",
    name: "Daario Naharis",
    title: "Captain of the Second Sons",
    houseId: "targaryen",
    houseName: "House Targaryen",
    kingdomSlug: "essos-and-dorne",
    role: "Mercenary Commander",
    quote: "I fight for beauty and gold.",
    bio: "Flamboyant, fearless, and deadly with arakh and stiletto, Daario slays his fellow sellsword captains to pledge the Second Sons—and himself—to Daenerys Targaryen.",
    whatTheyDo:
      "Captures Yunkai, rescues Daenerys from Meereen's fighting pits, and remains behind in Essos to guard peace across Slaver's Bay.",
    conflicts: [
      "Clashing with Jorah Mormont and Tyrion over strategy and Daenerys's favor.",
      "Holding Meereen after Daenerys sails for Westeros.",
    ],
    allies: ["Daenerys Targaryen", "Grey Worm"],
    rivals: ["Jorah Mormont (rivalry)", "Sons of the Harpy"],
  },
  {
    slug: "jaqen-hghar",
    name: "Jaqen H'ghar",
    title: "Faceless Man of Braavos",
    houseId: "independent",
    houseName: "Independent & Orders",
    kingdomSlug: "essos-and-dorne",
    role: "Master of Many Faces",
    quote: "Valar morghulis.",
    bio: "Enigmatic and calm in the face of death, Jaqen gifts Arya Stark three deaths at Harrenhal and an iron coin that opens the doors of the House of Black and White.",
    whatTheyDo:
      "Aids Arya Stark in escaping Harrenhal and trains her in Braavos to shed identity, perceive lies, and serve the Many-Faced God.",
    conflicts: [
      "Testing Arya's obedience against her refusal to forget who she truly is.",
      "Enforcing the Faceless Men's strict law that only death can pay for life.",
    ],
    allies: ["Arya Stark"],
    rivals: ["The Waif (enforcing discipline)"],
  },
  {
    slug: "khal-drogo",
    name: "Khal Drogo",
    title: "Warlord of the Dothraki Khalasar",
    houseId: "targaryen",
    houseName: "House Targaryen",
    kingdomSlug: "essos-and-dorne",
    role: "Undefeated Khal",
    quote: "I will give her the Iron Chair that her father sat upon.",
    bio: "Undefeated in battle with a braid uncut by defeat, Khal Drogo commands forty thousand riders across the Dothraki sea and becomes fiercely devoted to Daenerys.",
    whatTheyDo:
      "Unites his khalasar, executes Viserys for threatening Daenerys, and vows to cross the poison water to win Westeros for his unborn son.",
    conflicts: [
      "Fatal infection and dark blood magic betrayal by Mirri Maz Duur.",
      "His death directly sparks the hatching of Daenerys's three dragons.",
    ],
    allies: ["Daenerys Targaryen", "Qotho"],
    rivals: ["Viserys Targaryen", "Mirri Maz Duur"],
  },

  // House Baratheon, The Night's Watch & Other Key Figures
  {
    slug: "robert-baratheon",
    name: "Robert Baratheon",
    title: "King of the Seven Kingdoms · Conqueror of the Trident",
    houseId: "baratheon",
    houseName: "House Baratheon",
    kingdomSlug: "crownlands",
    role: "Warrior King",
    quote: "Start the damn joust before I piss myself!",
    bio: "A legendary warrior in his youth who shattered the Targaryen dynasty with a warhammer, Robert grows restless and indulgent on the throne—leaving a power vacuum upon his death.",
    whatTheyDo:
      "Summons his oldest friend Ned Stark to King's Landing as Hand of the King while ignoring mounting Lannister debts and plots around him.",
    conflicts: [
      "Haunted by the memory of Lyanna Stark and trapped in a bitter marriage to Cersei.",
      "His fatal boar-hunt wound ignites the War of the Five Kings.",
    ],
    allies: ["Eddard Stark", "Jon Arryn"],
    rivals: ["House Targaryen", "Cersei Lannister"],
  },
  {
    slug: "stannis-baratheon",
    name: "Stannis Baratheon",
    title: "Lord of Dragonstone · Claimant to the Iron Throne",
    houseId: "baratheon",
    houseName: "House Baratheon",
    kingdomSlug: "ocean-realms",
    role: "Iron-Willed Commander",
    quote: "We march to victory, or we march to defeat. But we go forward.",
    bio: "Unbending and austere, Stannis believes the Iron Throne is his by strict law—launching naval assaults and northern campaigns guided by the red priestess Melisandre.",
    whatTheyDo:
      "Commands the Dragonstone fleet at the Battle of the Blackwater and sails north to rescue the Night's Watch from Mance Rayder's army.",
    conflicts: [
      "Waging war against both the Lannisters and his brother Renly's supporters.",
      "Listening to Davos Seaworth's conscience versus Melisandre's fiery prophecies.",
    ],
    allies: ["Davos Seaworth", "Melisandre"],
    rivals: ["Joffrey Baratheon", "Tywin Lannister", "Ramsay Bolton"],
  },
  {
    slug: "melisandre",
    name: "Melisandre",
    title: "The Red Woman · Priestess of R'hllor",
    houseId: "baratheon",
    houseName: "House Baratheon",
    kingdomSlug: "ocean-realms",
    role: "Mystic & Fire Priestess",
    quote: "The night is dark and full of terrors.",
    bio: "Centuries old and driven by visions in the flames, Melisandre counsels kings with shadow magic and prophecy before realizing the true war lies against the Night King.",
    whatTheyDo:
      "Guides Stannis Baratheon's campaign, resurrects Jon Snow at Castle Black, and ignites the trenches and Dothraki blades at the Battle of Winterfell.",
    conflicts: [
      "Misreading prophecies that led to tragedy for Stannis's house.",
      "Facing Davos Seaworth's grief and anger over Shireen Baratheon.",
    ],
    allies: ["Stannis Baratheon (formerly)", "Jon Snow"],
    rivals: ["Davos Seaworth (tense truce)", "The Night King"],
  },
  {
    slug: "davos-seaworth",
    name: "Davos Seaworth",
    title: "The Onion Knight · Hand of the King",
    houseId: "baratheon",
    houseName: "House Baratheon",
    kingdomSlug: "ocean-realms",
    role: "Honest Counselor",
    quote: "Nothing fooks you harder than time.",
    bio: "A former smuggler knighted for saving Storm's End from starvation, Ser Davos serves first Stannis Baratheon and later Jon Snow with rare decency and common sense.",
    whatTheyDo:
      "Commands ships at Blackwater Bay, champions Jon Snow's cause in the North, and brokers diplomacy between Jon and Daenerys at Dragonstone.",
    conflicts: [
      "Opposing Melisandre's blood sacrifices while staying loyal to Stannis.",
      "Surviving the loss of his son at Blackwater Bay to keep serving the realm.",
    ],
    allies: ["Stannis Baratheon", "Jon Snow", "Tyrion Lannister"],
    rivals: ["Melisandre", "Ramsay Bolton"],
  },
  {
    slug: "samwell-tarly",
    name: "Samwell Tarly",
    title: "Grand Maester · Brother of the Night's Watch",
    houseId: "nights-watch",
    houseName: "Night's Watch & Free Folk",
    kingdomSlug: "the-north",
    role: "Scholar & Healer",
    quote: "I'm not a warrior. I'm a coward. So I read.",
    bio: "Disowned by his ruthless father for loving books over war, Samwell proves braver than most knights—discovering dragonglass, curing greyscale, and uncovering Jon Snow's true name.",
    whatTheyDo:
      "Backs Jon Snow's election as Lord Commander, trains at the Citadel in Oldtown, cures Jorah Mormont, and reveals Jon's Targaryen lineage.",
    conflicts: [
      "Protecting Gilly and Little Sam against White Walkers and his own father.",
      "Uncovering ancient records ignored by proud Citadel archmaesters.",
    ],
    allies: ["Jon Snow", "Gilly", "Jeor Mormont", "Bran Stark"],
    rivals: ["Randyll Tarly", "The White Walkers"],
  },
  {
    slug: "gilly",
    name: "Gilly",
    title: "Free Folk Survivor · Companion of Samwell Tarly",
    houseId: "nights-watch",
    houseName: "Night's Watch & Free Folk",
    kingdomSlug: "the-north",
    role: "Resilient Mother & Archivist",
    quote: "It's better to live free than die in the cold.",
    bio: "Escaping the brutal tyranny of Craster's Keep north of the Wall with her newborn son, Gilly learns to read and helps Samwell uncover pivotal histories at the Citadel.",
    whatTheyDo:
      "Flees beyond the Wall with Samwell, survives the attack on Castle Black, and unwittingly reads the annulment record proving Jon Snow's legitimacy.",
    conflicts: [
      "Keeping Little Sam safe from White Walkers and hostile southern lords.",
      "Finding belonging in a world that looks down on the Free Folk.",
    ],
    allies: ["Samwell Tarly", "Jon Snow"],
    rivals: ["Craster", "Randyll Tarly"],
  },
  {
    slug: "jeor-mormont",
    name: "Jeor Mormont",
    title: "997th Lord Commander of the Night's Watch",
    houseId: "nights-watch",
    houseName: "Night's Watch & Free Folk",
    kingdomSlug: "the-north",
    role: "The Old Bear",
    quote: "When dead men and worse come hunting for us in the night, do you think it matters who sits the Iron Throne?",
    bio: "Father of Jorah Mormont and mentor to Jon Snow, Lord Commander Mormont gives Jon the Valyrian steel sword Longclaw and leads the Great Ranging beyond the Wall.",
    whatTheyDo:
      "Commands Castle Black, trains Jon Snow for leadership, and marches deep beyond the Wall to investigate the return of the White Walkers.",
    conflicts: [
      "Holding together an undermanned Night's Watch ignored by southern kings.",
      "Betrayed by mutineers at Craster's Keep during the retreat from the Fist of the First Men.",
    ],
    allies: ["Jon Snow", "Samwell Tarly", "Maester Aemon"],
    rivals: ["The White Walkers", "Night's Watch Mutineers"],
  },
  {
    slug: "margaery-tyrell",
    name: "Margaery Tyrell",
    title: "Queen Consort · Rose of Highgarden",
    houseId: "tyrell",
    houseName: "House Tyrell",
    kingdomSlug: "crownlands",
    role: "Diplomat & People's Queen",
    quote: "I don't want to be a queen. I want to be the queen.",
    bio: "Charming, perceptive, and trained by her grandmother Olenna, Margaery wins the hearts of King's Landing's common folk while quietly outplaying Cersei at court.",
    whatTheyDo:
      "Secures House Tyrell's alliance with the crown, wins public adoration through charity, and navigates political traps inside the Red Keep.",
    conflicts: [
      "Bitter covert rivalry with Cersei Lannister for influence over the king.",
      "Confronting the High Sparrow's militant grip on the capital.",
    ],
    allies: ["Olenna Tyrell", "Loras Tyrell", "Tommen Baratheon"],
    rivals: ["Cersei Lannister", "The High Sparrow"],
  },
  {
    slug: "olenna-tyrell",
    name: "Olenna Tyrell",
    title: "Matriarch of Highgarden · Queen of Thorns",
    houseId: "tyrell",
    houseName: "House Tyrell",
    kingdomSlug: "crownlands",
    role: "Sharp-Tongued Mastermind",
    quote: "Tell Cersei. I want her to know it was me.",
    bio: "Witty, fearless, and vastly more dangerous than the men around her, Lady Olenna safeguards House Tyrell's wealth and grandchildren in the viper pit of King's Landing.",
    whatTheyDo:
      "Secretly plots Joffrey's assassination to protect Margaery, allies Highgarden with Daenerys Targaryen, and faces defeat with legendary defiance.",
    conflicts: [
      "Outmaneuvering Tywin and Cersei Lannister in court politics.",
      "Avenging the destruction of her family inside the Great Sept.",
    ],
    allies: ["Margaery Tyrell", "Varys", "Ellaria Sand"],
    rivals: ["Cersei Lannister", "Tywin Lannister", "Joffrey Baratheon"],
  },
  {
    slug: "oberyn-martell",
    name: "Oberyn Martell",
    title: "Prince of Dorne · The Red Viper",
    houseId: "martell",
    houseName: "House Martell",
    kingdomSlug: "essos-and-dorne",
    role: "Duelist & Avenger",
    quote: "Today is not the day I die.",
    bio: "Deadly with a spear and unapologetically bold, Prince Oberyn travels from sun-drenched Dorne to King's Landing carrying sixteen years of grief and a demand for justice.",
    whatTheyDo:
      "Serves on the Small Council, champions Tyrion Lannister in trial by combat, and confronts Ser Gregor Clegane over the murder of his sister Elia.",
    conflicts: [
      "Seeking a public confession from House Lannister and Gregor Clegane.",
      "Representing Dorne's fierce independence inside a hostile capital.",
    ],
    allies: ["Ellaria Sand", "Tyrion Lannister"],
    rivals: ["Tywin Lannister", "Gregor Clegane"],
  },
  {
    slug: "ellaria-sand",
    name: "Ellaria Sand",
    title: "Paramour of Prince Oberyn · Leader of Dorne",
    houseId: "martell",
    houseName: "House Martell",
    kingdomSlug: "essos-and-dorne",
    role: "Dornish Avenger",
    quote: "We do not hurt little girls in Dorne—until war broke everything.",
    bio: "Passionate and fiercely loyal to Oberyn Martell, Ellaria turns grief over his death in King's Landing into a ruthless campaign of vengeance against House Lannister.",
    whatTheyDo:
      "Accompanies Oberyn to the capital, seizes control of Sunspear with the Sand Snakes, and pledges Dorne to Daenerys Targaryen's coalition.",
    conflicts: [
      "Escalating Dorne's blood feud with Cersei and Jaime Lannister.",
      "Captured at sea during Euron Greyjoy's ambush.",
    ],
    allies: ["Oberyn Martell", "Olenna Tyrell", "Daenerys Targaryen"],
    rivals: ["Cersei Lannister", "Euron Greyjoy"],
  },
  {
    slug: "talisa-maegyr",
    name: "Talisa Maegyr",
    title: "Field Healer · Queen in the North",
    houseId: "stark",
    houseName: "House Stark",
    kingdomSlug: "the-north",
    role: "Volantene Healer",
    quote: "I will not stand by while men bleed for pride.",
    bio: "A noblewoman from Volantis who chose tending wounded soldiers over courtly luxury, Talisa wins Robb Stark's heart—and shares his tragic fate at the Twins.",
    whatTheyDo:
      "Treats injured soldiers across the Westerlands and Riverlands, challenges Robb Stark's assumptions about war, and marries him in secret.",
    conflicts: [
      "Her marriage to Robb inadvertently shatters House Stark's crucial alliance with House Frey.",
      "Caught directly in the ambush of the Red Wedding.",
    ],
    allies: ["Robb Stark", "Catelyn Stark (eventually)"],
    rivals: ["Walder Frey", "Roose Bolton"],
  },
  {
    slug: "theon-greyjoy",
    name: "Theon Greyjoy",
    title: "Heir of Pyke · Ward of Winterfell",
    houseId: "greyjoy",
    houseName: "House Greyjoy",
    kingdomSlug: "ocean-realms",
    role: "Seafarer Seeking Redemption",
    quote: "What is dead may never die.",
    bio: "Raised as a hostage at Winterfell yet born to the Iron Islands, Theon's desperate need to prove himself leads to terrible betrayal—and a long, harrowing road back to honor.",
    whatTheyDo:
      "Leads an ill-fated seizure of Winterfell, survives captivity under Ramsay Bolton, helps Sansa escape, and fights to defend Bran Stark.",
    conflicts: [
      "Torn between his Stark upbringing and his Greyjoy bloodline.",
      "Redeeming himself in the eyes of Yara Greyjoy and the Starks.",
    ],
    allies: ["Yara Greyjoy", "Sansa Stark", "Bran Stark"],
    rivals: ["Ramsay Bolton", "Euron Greyjoy"],
  },
  {
    slug: "yara-greyjoy",
    name: "Yara Greyjoy",
    title: "Captain of the Black Wind · Claimant of the Salt Throne",
    houseId: "greyjoy",
    houseName: "House Greyjoy",
    kingdomSlug: "ocean-realms",
    role: "Ironborn Fleet Commander",
    quote: "We are Ironborn. We take what is ours.",
    bio: "Fearless on the deck of a longship, Yara commands the respect of the Ironborn through skill, grit, and bold naval alliances across the Narrow Sea.",
    whatTheyDo:
      "Leads Ironborn naval raids, challenges Euron Greyjoy for the Salt Throne, and pledges a fleet to Daenerys Targaryen in exchange for Iron Islands independence.",
    conflicts: [
      "Fighting her uncle Euron Greyjoy for control of the Iron Fleet.",
      "Winning independence for the Iron Islands without repeating past mistakes.",
    ],
    allies: ["Theon Greyjoy", "Daenerys Targaryen"],
    rivals: ["Euron Greyjoy", "Cersei Lannister"],
  },
];

const JPG_PORTRAIT_SLUGS = new Set([
  "jon-snow",
  "eddard-stark",
  "catelyn-stark",
  "robb-stark",
  "sansa-stark",
  "arya-stark",
  "brienne-of-tarth",
  "tormund-giantsbane",
  "ygritte",
  "ramsay-bolton",
  "roose-bolton",
  "tyrion-lannister",
  "cersei-lannister",
  "jaime-lannister",
  "tywin-lannister",
  "petyr-baelish",
  "varys",
  "bronn",
  "daenerys-targaryen",
  "stannis-baratheon",
  "oberyn-martell",
]);

export const CHARACTERS = RAW_CHARACTERS.map((character) => ({
  ...character,
  image: JPG_PORTRAIT_SLUGS.has(character.slug)
    ? `/images/characters/${character.slug}.jpg`
    : `/images/characters/${character.slug}.svg`,
  hasPaintedPortrait: JPG_PORTRAIT_SLUGS.has(character.slug),
}));

export const HISTORY_ERAS = [
  {
    era: "Age of Heroes & The Long Night",
    period: "Thousands of years before conquest",
    summary:
      "Legends tell of Bran the Builder raising Winterfell and the 700-foot Wall with ancient magic after the first war against the White Walkers.",
  },
  {
    era: "Aegon's Conquest",
    period: "1 AC",
    summary:
      "Aegon Targaryen and his sisters Visenya and Rhaenys unite six of the seven realms using dragons—forging the Iron Throne from surrendered swords in King's Landing.",
  },
  {
    era: "Robert's Rebellion",
    period: "282–283 AC",
    summary:
      "Houses Baratheon, Stark, Arryn, and Tully overthrow the Targaryen dynasty, crowning Robert Baratheon and sending Daenerys into exile across the Narrow Sea.",
  },
  {
    era: "The War of the Five Kings",
    period: "298–300 AC",
    summary:
      "King Robert's death and Ned Stark's execution ignite civil war across Westeros—pitting Joffrey, Robb Stark, Stannis, Renly, and Balon Greyjoy against one another.",
  },
  {
    era: "The Great War & The Broken Wheel",
    period: "Final Reckoning",
    summary:
      "Rival Houses converge at Winterfell to survive the Night King's invasion before the final battle for King's Landing reshapes the future of the Seven Kingdoms.",
  },
];

export function getKingdomBySlug(slug) {
  return KINGDOMS.find((kingdom) => kingdom.slug === slug);
}

export function getCharacterBySlug(slug) {
  return CHARACTERS.find((character) => character.slug === slug);
}

export function getCharactersByKingdom(kingdomSlug) {
  return CHARACTERS.filter((character) => character.kingdomSlug === kingdomSlug);
}
