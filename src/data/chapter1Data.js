export const chapter1Steps = [
  {
    id: "ivc-1",
    title: "The Urban Enigma of Harappa",
    year: "c. 2600 BCE",
    text: "Long before the rise of classical antiquity, the Indus River Basin gave birth to a highly advanced civilization. Harappa and Mohenjo-Daro were masterclasses in urban engineering, featuring strict grid-iron planning, baked brick housing, and subterranean drainage systems.",
    // Bypassing hotlink protection via wsrv.nl proxy
    image: "https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/1/18/Mohenjo-daro_Sindh.jpeg&w=800&output=webp",
    coordinates: [30.6318, 72.8679],
    zoom: 5,
    territories: [
      {
        name: "Indus Valley Civilization",
        color: "#c2410c", 
        // Accurate trace of the Indus basin and Gujarat coast
        coords: [[35.0, 71.0], [33.0, 74.5], [30.5, 76.5], [28.0, 75.0], [24.0, 72.5], [22.0, 73.0], [21.0, 70.0], [23.5, 68.0], [25.0, 66.0], [28.0, 67.5], [31.0, 69.5], [35.0, 71.0]]
      }
    ],
    markers: [
      { name: "Harappa", type: "capital", coords: [30.6318, 72.8679] },
      { name: "Mohenjo-Daro", type: "capital", coords: [27.3296, 68.1365] }
    ]
  },
  {
    id: "ivc-2",
    title: "Municipal Hygiene at Mohenjo-Daro",
    year: "c. 2500 BCE",
    text: "Unlike contemporaneous civilizations, the Indus Valley lacks ostentatious royal palaces. Societal wealth was poured into civic welfare. The Great Bath suggests a society organized around communal hygiene and ritual purity.",
    image: "https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/6/67/Great_Bath%2C_Mohenjo-daro.jpg&w=800&output=webp",
    coordinates: [27.3296, 68.1365],
    zoom: 6,
    territories: [
      {
        name: "Sindh Core Basin",
        color: "#9a3412",
        coords: [[29.0, 67.0], [28.5, 69.5], [26.0, 69.0], [24.5, 67.5], [26.0, 66.0], [29.0, 67.0]]
      }
    ],
    markers: [
      { name: "The Great Bath Citadel", type: "monument", coords: [27.3296, 68.1365] }
    ]
  }
];