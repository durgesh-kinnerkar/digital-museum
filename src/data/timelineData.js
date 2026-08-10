export const timelineData = [
  {
    id: "era-1",
    dateLabel: "2600 BCE",
    eraName: "The Indus Enigma",
    cards: [
      {
        title: "The Urban Blueprints of Harappa",
        text: "Spanning over a million square kilometers, the Indus Valley Civilization was an anomaly of the ancient world. While Egyptian and Mesopotamian societies built massive monuments to divine kings, Harappan wealth was channeled into municipal engineering. Their cities featured strict grid-iron street planning oriented to the cardinal directions, standardized fired-brick architecture, and the world's first sophisticated subterranean urban drainage systems.",
        image: "/era1-1.jpeg", 
        coordinates: [30.6318, 72.8679],
        zoom: 5,
        territories: [{ name: "Indus Valley", color: "#c2410c", coords: [[35.0, 71.0], [33.0, 74.5], [30.5, 76.5], [28.0, 75.0], [24.0, 72.5], [22.0, 73.0], [21.0, 70.0], [23.5, 68.0], [25.0, 66.0], [28.0, 67.5], [31.0, 69.5], [35.0, 71.0]] }],
        markers: [{ name: "Harappa", type: "capital", coords: [30.6318, 72.8679] }]
      },
      {
        title: "The Great Bath & Civic Administration",
        text: "Excavations at Mohenjo-Daro reveal a society deeply concerned with ritual purity and water management. The Great Bath, a watertight brick reservoir sealed with natural tar, served as a communal center. Administration was likely handled by a powerful merchant class rather than a singular monarch, utilizing a remarkably precise, standardized system of chert stone weights (in binary and decimal ratios) to regulate a vast trade network.",
        image: "/era1-2.jpeg",
        coordinates: [27.3296, 68.1365],
        zoom: 6,
        territories: [{ name: "Sindh Basin", color: "#9a3412", coords: [[29.0, 67.0], [28.5, 69.5], [26.0, 69.0], [24.5, 67.5], [26.0, 66.0], [29.0, 67.0]] }],
        markers: [{ name: "Mohenjo-Daro Citadel", type: "monument", coords: [27.3296, 68.1365] }]
      },
      {
        title: "Lothal & The Global Trade Web",
        text: "The Indus people were master navigators and global traders. At Lothal, they constructed the world's earliest known engineered tidal dockyard. Utilizing the monsoon winds, merchant vessels exported carnelian beads, lapis lazuli, and cotton textiles across the Arabian Sea to the Akkadian Empire in Mesopotamia, where Indus merchants were known by the moniker 'Meluhhans'.",
        image: "/era1-3.jpeg",
        coordinates: [22.5234, 72.2452],
        zoom: 6,
        territories: [{ name: "Saurashtra Trade Zone", color: "#7c2d12", coords: [[24.5, 68.0], [24.5, 72.0], [22.0, 73.0], [21.0, 70.0], [22.5, 68.0], [24.5, 68.0]] }],
        markers: [{ name: "Lothal Dockyard", type: "trade", coords: [22.5234, 72.2452] }]
      }
    ]
  },
  {
    id: "era-2",
    dateLabel: "600 BCE",
    eraName: "The Warring States",
    cards: [
      {
        title: "The Iron Revolution & Second Urbanization",
        text: "Following the collapse of the Indus cities, civilization shifted eastward to the dense, formidable jungles of the Gangetic plain. The discovery and mastery of iron smelting changed everything. Iron axes cleared the forests, and iron plows shattered the hard soil, creating massive agricultural surpluses. This birthed the 'Second Urbanization,' fracturing northern India into sixteen warring Mahajanapadas.",
        image: "/era2-1.jpeg",
        coordinates: [25.5941, 80.1376],
        zoom: 5,
        territories: [
          { name: "Magadha", color: "#dc2626", coords: [[27.5, 83.0], [27.0, 88.0], [24.0, 87.5], [24.0, 83.5], [27.5, 83.0]] },
          { name: "Avanti", color: "#ea580c", coords: [[25.2, 74.0], [24.8, 77.0], [22.5, 77.5], [22.0, 75.0], [23.5, 73.5], [25.2, 74.0]] }
        ],
        markers: [{ name: "Rajagriha", type: "capital", coords: [25.0272, 85.4216] }]
      },
      {
        title: "The Rise of Magadha's War Machine",
        text: "Among the sixteen states, Magadha emerged as the apex predator due to its strategic geography. Situated atop vast iron ore reserves and controlling the river trade of the Ganges, Magadhan kings like Ajatashatru ruthlessly expanded their borders. They introduced devastating new military technologies, including the 'Rathamusala' (a scythed chariot) and the 'Mahashilakantaka' (a heavy catapult), systematically annexing rival republics.",
        image: "/era2-2.jpeg",
        coordinates: [25.60, 85.12],
        zoom: 6,
        territories: [{ name: "Expanding Magadha", color: "#dc2626", coords: [[27.5, 83.0], [27.0, 88.0], [24.0, 87.5], [24.0, 83.5], [27.5, 83.0]] }],
        markers: [{ name: "Vaishali Siege", type: "battle", coords: [25.9877, 85.1282] }]
      }
    ]
  },
  {
    id: "era-3",
    dateLabel: "322 BCE",
    eraName: "The Mauryan Empire",
    cards: [
      {
        title: "Chanakya & The Subcontinental Leviathan",
        text: "Exploiting the geopolitical chaos left by Alexander the Great's mutinous retreat from the Punjab, a brilliant political theorist named Chanakya engineered a coup. He mentored a young warrior, Chandragupta Maurya, utilizing espionage, assassinations, and alliances to topple the Nanda dynasty. Together, they forged the first pan-Indian empire, uniting the subcontinent under a highly centralized, bureaucratic leviathan ruled from Pataliputra.",
        image: "/era3-1.jpeg",
        coordinates: [22.0, 78.0],
        zoom: 5,
        territories: [{ name: "Mauryan Empire", color: "#b45309", coords: [[36.5, 71.0], [35.0, 75.0], [31.0, 79.0], [29.0, 82.0], [27.0, 88.0], [26.0, 92.0], [22.0, 90.0], [21.5, 87.5], [19.0, 85.0], [16.0, 81.5], [13.0, 80.0], [11.5, 79.5], [11.5, 76.0], [14.0, 74.5], [18.0, 73.0], [21.0, 72.5], [22.0, 69.0], [24.5, 67.0], [25.0, 62.0], [30.0, 61.0], [34.0, 68.0], [36.5, 71.0]] }],
        markers: [{ name: "Pataliputra", type: "capital", coords: [25.5941, 85.1376] }]
      },
      {
        title: "The Carnage of Kalinga",
        text: "To secure the eastern seaboard and its lucrative maritime trade routes, Emperor Ashoka (Chandragupta's grandson) launched a catastrophic invasion of the fiercely independent state of Kalinga. The military campaign was a total victory, but the human cost was staggering. Historical edicts record that 100,000 people were slaughtered and 150,000 were deported. The sheer scale of the carnage plunged Ashoka into a profound existential crisis.",
        image: "/era3-2.jpeg",
        coordinates: [20.2961, 85.8245],
        zoom: 6,
        territories: [{ name: "Annexed Kalinga", color: "#991b1b", coords: [[21.5, 87.0], [20.0, 85.0], [19.0, 84.0], [18.0, 83.5], [19.5, 85.0], [20.5, 86.5], [21.5, 87.0]] }],
        markers: [{ name: "Dhauli Massacre", type: "battle", coords: [20.2590, 85.8420] }]
      },
      {
        title: "The Edicts of Dhamma",
        text: "Haunted by the horrors of Kalinga, Ashoka renounced armed conquest, embracing Buddhism and a revolutionary state policy of 'Dhamma' (Moral Law). He broadcast decrees of animal welfare, religious tolerance, and justice across his vast empire. These edicts were carved into massive natural rock faces and towering, polished sandstone pillars, crowned with intricate animal capitals like the famous four lions of Sarnath.",
        image: "/era3-3.jpeg",
        coordinates: [23.2599, 77.4126],
        zoom: 5,
        territories: [{ name: "Edict Network", color: "#b45309", coords: [[36.5, 71.0], [35.0, 75.0], [31.0, 79.0], [27.0, 88.0], [21.5, 87.5], [11.5, 79.5], [11.5, 76.0], [21.0, 72.5], [24.5, 67.0], [30.0, 61.0], [36.5, 71.0]] }],
        markers: [{ name: "Sarnath Pillar", type: "monument", coords: [25.3811, 83.0243] }]
      }
    ]
  }
];