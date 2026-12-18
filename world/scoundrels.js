WORLD.add({
 "impacts": [
  {
   "from": "scoundrels",
   "to": "avernus",
   "t": "The Baldur's Gate of the Avernus campaign is the same city of crews and factions: the Flaming Fist, the Watch, the patriar families and the Guild.",
   "v": "seen",
   "who": [
    "baldurs-gate"
   ]
  }
 ],
 "sessions": {
  "scoundrels": [
   {
    "code": "Session 0",
    "title": "The Stone of Tymora",
    "text": "The crew hit Lord Surlock's shipment and took the Stone of Tymora, stole rigging from the docks and the Grinders' underground maps. Dr Marvin was made to submit to the Red Sashes. Lord Surlock is after them.",
    "v": "seen"
   },
   {
    "code": "Session 1",
    "title": "Larger Stakes",
    "text": "For El Barahwili, the crew planted a damning parcel in an ambassador's residence.",
    "v": "seen"
   },
   {
    "code": "Session 2",
    "title": "Retribution",
    "text": "",
    "v": "seen"
   }
  ]
 },
 "entries": [
  {
   "id": "odelle",
   "name": "Odelle",
   "kind": "person",
   "role": "PC · scoundrel",
   "facts": [
    {
     "t": "A member of the crew.",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "the-crew",
     "member",
     "One of the crew"
    ],
    [
     "quinfer",
     "ally",
     "Crewmates"
    ]
   ],
   "notes": [
    {
     "t": "Trained in acrobatics, arcana, deception, insight, investigation, persuasion, sleight of hand and stealth. Speaks Common, Draconic, Dwarvish, Goblin, Orc and Thieves' Cant.",
     "v": "seen",
     "c": "scoundrels",
     "h": "Character"
    }
   ]
  },
  {
   "id": "quinfer",
   "name": "Quinfer",
   "kind": "person",
   "role": "PC · scoundrel",
   "facts": [
    {
     "t": "A member of the crew.",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "the-crew",
     "member",
     "One of the crew"
    ],
    [
     "odelle",
     "ally",
     "Crewmates"
    ]
   ],
   "notes": [
    {
     "t": "Trained in arcana, history, insight, religion and sleight of hand. Speaks Celestial, Common, Draconic and Infernal.",
     "v": "seen",
     "c": "scoundrels",
     "h": "Character"
    }
   ]
  },
  {
   "id": "surlock",
   "name": "Lord Surlock",
   "kind": "person",
   "role": "Sorcerer of the dark arts",
   "facts": [
    {
     "t": "The crew robbed his shipment of the Stone of Tymora; he hunts them, hired adventurers to find the stone, and got it back.",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "the-crew",
     "enemy",
     "Robbed his shipment, and he is after them (Session 0)"
    ],
    [
     "grinders",
     "odd",
     "Asking who hit his shipment (Session 1)"
    ],
    [
     "the-watch",
     "odd",
     "Its inspector lost his post after Surlock's Stone incident (Session 1)"
    ],
    [
     "baragorn",
     "ally",
     "Baragorn was hired by him to find the Stone (Session 1)"
    ],
    [
     "fredwill",
     "ally",
     "Fredwill was hired by him to find the Stone (Session 1)"
    ],
    [
     "fritz",
     "enemy",
     "Surlock found the missing Stone and wants to bring him down and make him talk (Session 2)"
    ],
    [
     "stone-of-tymora",
     "",
     "Lost it to the crew and got it back (Session 2)"
    ]
   ]
  },
  {
   "id": "stone-of-tymora",
   "name": "The Stone of Tymora",
   "kind": "item",
   "role": "Amulet of Tymora's high clergy",
   "facts": [
    {
     "t": "Worn by the high clergy of Tymora's temple. Unreliable: when one is given luck, someone else's is taken away.",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "the-crew",
     "",
     "Stole it (Session 0)"
    ],
    [
     "baragorn",
     "",
     "Asked around to buy it (Session 1)"
    ],
    [
     "fredwill",
     "",
     "Asked around to buy it (Session 1)"
    ],
    [
     "tymora",
     "",
     "Her high clergy wear it"
    ],
    [
     "surlock",
     "",
     "Lost it to the crew and got it back (Session 2)"
    ]
   ]
  },
  {
   "id": "el-barahwili",
   "name": "El Barahwili",
   "kind": "person",
   "role": "Merchant, secretly an agent of Calimshan",
   "facts": [
    {
     "t": "The crew's patron among the Shadows; he had them plant a damning parcel in an ambassador's residence.",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "the-crew",
     "ally",
     "Planted a damning parcel in an ambassador's residence for him (Session 1)"
    ]
   ]
  },
  {
   "id": "mylera",
   "name": "Mylera Klev",
   "kind": "person",
   "role": "First Sword of the Red Sashes",
   "facts": [
    {
     "t": "The Red Sashes' leader, an elf and art collector, held in Ironhook prison; noblemen are working to get her out.",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "red-sashes",
     "member",
     "Their leader; they are calling in favours to get her out of Ironhook (Session 2)"
    ]
   ]
  },
  {
   "id": "red-sashes",
   "name": "The Red Sashes",
   "kind": "faction",
   "role": "Baldur's Gate gang",
   "facts": [
    {
     "t": "Made Dr Marvin submit to them; nearly struck an unspoken peace with the Flaming Fist. Cross is their second sword.",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "the-crew",
     "enemy",
     "The Sashes want their cut (Session 1)"
    ],
    [
     "marvin",
     "odd",
     "Made to submit to them (Session 0)"
    ],
    [
     "mylera",
     "member",
     "Their leader; they are calling in favours to get her out of Ironhook (Session 2)"
    ],
    [
     "flaming-fist",
     "odd",
     "Nearly struck an Unspoken Peace (Session 1)"
    ]
   ]
  },
  {
   "id": "fritz",
   "name": "Fritz the Collector",
   "kind": "person",
   "role": "Gnome fence",
   "facts": [
    {
     "t": "Runs Fritz's auction house; Lord Surlock wants to make him talk.",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "the-crew",
     "ally",
     "Their fence (Session 2)"
    ],
    [
     "surlock",
     "enemy",
     "Surlock found the missing Stone and wants to bring him down and make him talk (Session 2)"
    ]
   ]
  },
  {
   "id": "strangford",
   "name": "Aldo Strangford",
   "kind": "person",
   "role": "Investigator",
   "facts": [
    {
     "t": "Commissioned by the Watch to solve the Tymora case, he is building a case against the crew.",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "the-crew",
     "enemy",
     "He is building a case against them (Session 2)"
    ],
    [
     "the-watch",
     "member",
     "Commissioned him to solve the Tymora case (Session 2)"
    ]
   ]
  },
  {
   "id": "liara",
   "name": "Liara Portyr",
   "kind": "person",
   "role": "Marshal of Baldur's Gate",
   "facts": [],
   "links": [
    [
     "flaming-fist",
     "member",
     "Her army"
    ],
    [
     "baldurs-gate",
     "",
     "Brought the Chultan artifacts to its Hall of Wonders"
    ]
   ],
   "av": "liara"
  },
  {
   "id": "baldurs-gate",
   "name": "Baldur's Gate",
   "kind": "place",
   "role": "City of the Sword Coast",
   "facts": [
    {
     "t": "A city of crews and patriar families: the Watch rules the upper city, the Flaming Fist the lower, the Guild of Nine-Fingers Keene the shadows, and the Harborhands the Gray Harbor.",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "liara",
     "",
     "Brought the Chultan artifacts to its Hall of Wonders"
    ]
   ],
   "notes": []
  },
  {
   "id": "flaming-fist",
   "name": "The Flaming Fist",
   "kind": "faction",
   "role": "Baldur's Gate's mercenary army",
   "facts": [
    {
     "t": "Word on the street: it nearly struck an Unspoken Peace with the Red Sashes.",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "baldurs-gate",
     "",
     "Its army"
    ],
    [
     "red-sashes",
     "odd",
     "Nearly struck an Unspoken Peace (Session 1)"
    ],
    [
     "liara",
     "member",
     "Her army"
    ]
   ]
  },
  {
   "id": "the-crew",
   "name": "The crew",
   "kind": "faction",
   "role": "Odelle and Quinfer's crew",
   "facts": [
    {
     "t": "Robbed Lord Surlock's shipment of the Stone of Tymora with rigging taken from the docks and maps taken from the Grinders (Session 0).",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "odelle",
     "member",
     "One of the crew"
    ],
    [
     "quinfer",
     "member",
     "One of the crew"
    ],
    [
     "surlock",
     "enemy",
     "Robbed his shipment, and he is after them (Session 0)"
    ],
    [
     "stone-of-tymora",
     "",
     "Stole it (Session 0)"
    ],
    [
     "el-barahwili",
     "ally",
     "Planted a damning parcel in an ambassador's residence for him (Session 1)"
    ],
    [
     "red-sashes",
     "enemy",
     "The Sashes want their cut (Session 1)"
    ],
    [
     "fritz",
     "ally",
     "Their fence (Session 2)"
    ],
    [
     "strangford",
     "enemy",
     "He is building a case against them (Session 2)"
    ],
    [
     "grinders",
     "enemy",
     "Hunting whoever took their maps (Session 0-1)"
    ],
    [
     "the-watch",
     "enemy",
     "Wants the Tymora case solved (Session 2)"
    ],
    [
     "baragorn",
     "enemy",
     "Looking for the Stone it stole (Session 1)"
    ]
   ]
  },
  {
   "id": "grinders",
   "name": "The Grinders",
   "kind": "faction",
   "role": "Baldur's Gate gang",
   "facts": [
    {
     "t": "The crew took their underground maps (Session 0). They attack vice dens looking for whoever hit Lord Surlock's shipment (Session 1).",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "the-crew",
     "enemy",
     "Hunting whoever took their maps (Session 0-1)"
    ],
    [
     "surlock",
     "odd",
     "Asking who hit his shipment (Session 1)"
    ]
   ]
  },
  {
   "id": "marvin",
   "name": "Dr Marvin",
   "kind": "person",
   "role": "Doctor",
   "facts": [
    {
     "t": "Subjugated to the Red Sashes (Session 0).",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "red-sashes",
     "odd",
     "Made to submit to them (Session 0)"
    ]
   ]
  },
  {
   "id": "the-watch",
   "name": "The Watch",
   "kind": "faction",
   "role": "Guard of the upper city",
   "facts": [
    {
     "t": "Its inspector was reassigned to the Seatower after the Stone incident (Session 1), so it commissioned another to solve the Tymora case (Session 2).",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "strangford",
     "member",
     "Commissioned him to solve the Tymora case (Session 2)"
    ],
    [
     "the-crew",
     "enemy",
     "Wants the Tymora case solved (Session 2)"
    ],
    [
     "surlock",
     "odd",
     "Its inspector lost his post after Surlock's Stone incident (Session 1)"
    ]
   ]
  },
  {
   "id": "baragorn",
   "name": "Baragorn",
   "kind": "person",
   "role": "Ranger for hire",
   "facts": [
    {
     "t": "A strange man asking to buy the missing Stone (Session 1).",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "surlock",
     "ally",
     "Baragorn was hired by him to find the Stone (Session 1)"
    ],
    [
     "fredwill",
     "ally",
     "Travel together (Session 1)"
    ],
    [
     "the-crew",
     "enemy",
     "Looking for the Stone it stole (Session 1)"
    ],
    [
     "stone-of-tymora",
     "",
     "Asked around to buy it (Session 1)"
    ]
   ]
  },
  {
   "id": "fredwill",
   "name": "Fredwill Bangfizzle",
   "kind": "person",
   "role": "Gnome warlock for hire",
   "facts": [
    {
     "t": "A strange man asking to buy the missing Stone (Session 1).",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "baragorn",
     "ally",
     "Travel together (Session 1)"
    ],
    [
     "surlock",
     "ally",
     "Fredwill was hired by him to find the Stone (Session 1)"
    ],
    [
     "stone-of-tymora",
     "",
     "Asked around to buy it (Session 1)"
    ]
   ]
  },
  {
   "id": "tymora",
   "name": "Tymora",
   "kind": "power",
   "role": "Goddess of luck",
   "facts": [
    {
     "t": "The Stone is worn by the high clergy of her temple.",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": [
    [
     "stone-of-tymora",
     "",
     "Her high clergy wear it"
    ]
   ]
  },
  {
   "id": "holtz",
   "name": "High Arbiter Holtz",
   "kind": "person",
   "role": "High Arbiter",
   "facts": [
    {
     "t": "A High Arbiter was named when the Order of the Seven Heavens was formed (Session 1).",
     "v": "seen",
     "c": "scoundrels"
    }
   ],
   "links": []
  }
 ]
});
