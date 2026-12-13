export const KINGDOMS = [
  {
    slug: "the-north",
    name: "The North",
    seat: "Winterfell",
    subtitle: "Survival, Honor & Ancient Traditions",
    effect: "snow",
    effectLabel: "Falling Snow",
    image: "/images/castle-cliff.jpg",
    accent: "sky",
    rulingHouses: ["House Stark", "House Mormont", "House Bolton"],
    summary:
      "A vast, unforgiving expanse of snow-swept forests, ancient Weirwood trees, and stone fortresses where winter is not just a season—it is a test of survival and honor.",
    atmosphereDescription:
      "Cold winds sweep down from the Wall across Winterfell's godswood, carrying steady snowfall over old promises and older secrets.",
    conflicts: [
      {
        title: "Honor vs. Southern Treachery",
        description:
          "After Ned Stark is summoned to King's Landing as Hand of the King, House Stark is plunged into war when political betrayal shatters the realm's fragile peace.",
      },
      {
        title: "The Night's Watch & Beyond the Wall",
        description:
          "While southern lords fight over a metal chair, Jon Snow and the Night's Watch confront the rising threat of the White Walkers and forge an uneasy alliance with the Free Folk.",
      },
      {
        title: "Reclaiming Winterfell",
        description:
          "Sansa Stark and Jon Snow rally loyal northern houses to take back their ancestral home from ruthless usurpers.",
      },
    ],
    landmarks: ["Winterfell & The Godswood", "Castle Black & The Wall", "Bear Island"],
  },
  {
    slug: "crownlands",
    name: "The Crownlands",
    seat: "King's Landing & The Red Keep",
    subtitle: "Royalty, Wealth & Political Ambition",
    effect: "autumn-gold",
    effectLabel: "Golden Autumn Light",
    image: "/images/castle-hero.jpg",
    accent: "amber",
    rulingHouses: ["House Lannister", "House Baratheon of King's Landing"],
    summary:
      "The sunlit, golden-walled capital of the Seven Kingdoms, where gilded courtiers walk marble halls and every whispered alliance can win a crown—or end a bloodline.",
    atmosphereDescription:
      "Warm autumn sunlight slants across the Red Keep's towers, casting golden embers over royal processions, Small Council chambers, and the Iron Throne.",
    conflicts: [
      {
        title: "The Court of King Joffrey",
        description:
          "Young King Joffrey's cruel and unpredictable rule turns the Red Keep into a powder keg, forcing Tyrion Lannister to manage defense and diplomacy from within.",
      },
      {
        title: "Whisperers in the Shadows",
        description:
          "Lord Varys and Petyr 'Littlefinger' Baelish wage an unseen war of informants, blackmail, and shifting loyalties behind the throne.",
      },
      {
        title: "Cersei's Grip on Power",
        description:
          "Queen Cersei defends House Lannister's dominance against rival claimants, the Faith Militant, and even members of her own family.",
      },
    ],
    landmarks: ["The Red Keep", "The Iron Throne Hall", "Blackwater Rush"],
  },
  {
    slug: "ocean-realms",
    name: "The Iron Islands & Stormlands",
    seat: "Pyke & Storm's End",
    subtitle: "Naval Power, Trade & Independence",
    effect: "ocean-waves",
    effectLabel: "Moving Ocean Waves",
    image: "/images/castle-cliff.jpg",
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
          "Stannis Baratheon marshals fleets and Davos Seaworth's smuggling routes to storm Blackwater Bay and claim the throne by right of blood.",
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
    seat: "Sunspear, Braavos & Dragonstone",
    subtitle: "Ancient Traditions, Mysticism & Secrets",
    effect: "drifting-leaves",
    effectLabel: "Drifting Autumn Leaves",
    image: "/images/castle-hero.jpg",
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
          "Daenerys Targaryen liberates Slaver's Bay, gathers the Unsullied and Dothraki, and prepares to cross the sea with three living dragons.",
      },
      {
        title: "Dorne's Unbowed Vengeance",
        description:
          "Oberyn Martell arrives in King's Landing seeking long-overdue justice for his sister Elia, igniting a deadly reckoning with House Lannister.",
      },
      {
        title: "No One in Braavos",
        description:
          "Inside the House of Black and White, Arya Stark sheds her identity to master the lethal secrets of the Faceless Men.",
      },
    ],
    landmarks: ["House of Black and White", "Sunspear", "Dragonstone"],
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
    id: "independent",
    name: "Independent & Orders",
    words: "Shadows, Steel & Vows",
    seat: "Across the Realm",
    kingdomSlug: "crownlands",
    color: "#a78bfa",
  },
];

export const CHARACTERS = [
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
    name: "Eddard 'Ned' Stark",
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
      "Surviving Joffrey's court and Littlefinger's manipulation.",
      "Protecting northern independence from southern crowns and dragon queens alike.",
    ],
    allies: ["Jon Snow", "Arya Stark", "Brienne of Tarth"],
    rivals: ["Joffrey Baratheon", "Cersei Lannister", "Petyr Baelish"],
  },
  {
    slug: "bran-stark",
    name: "Bran Stark",
    title: "The Three-Eyed Raven",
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
    allies: ["Jaime Lannister", "Varys", "Daenerys Targaryen", "Jon Snow"],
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
    rivals: ["Tyrion Lannister", "Margaery Tyrell", "Daenerys Targaryen", "Sansa Stark"],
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
    allies: ["Tyrion Lannister", "Brienne of Tarth", "Cersei Lannister"],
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
    allies: ["Cersei Lannister", "Sandor Clegane (formerly)"],
    rivals: ["Tyrion Lannister", "Sansa Stark", "Stannis Baratheon", "Olenna Tyrell"],
  },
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
    rivals: ["Cersei Lannister", "The Night King", "Euron Greyjoy"],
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
    quote: "Leave one wolf alive and the sheep are never safe—no, the Ironborn strike from the sea.",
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
    allies: ["Olenna Tyrell", "Loras Tyrell"],
    rivals: ["Cersei Lannister"],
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
    slug: "petyr-baelish",
    name: "Petyr 'Littlefinger' Baelish",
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
    allies: ["Sansa Stark", "Jaime Lannister", "Podrick Payne"],
    rivals: ["Sandor Clegane (briefly)", "House Bolton"],
  },
];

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
