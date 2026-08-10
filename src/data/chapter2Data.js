export const chapter2Steps = [
  {
    id: "ch2-1",
    title: "The 16 Mahajanapadas",
    year: "c. 600–400 BCE",
    text: "With the mastery of iron, populations cleared the dense jungles of the Gangetic plains. The subcontinent fractured into 16 'Mahajanapadas'—a volatile mix of monarchies and oligarchic republics locked in a perpetual struggle for regional hegemony.",
    image: "https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/8/88/Punch-marked_coins_ancient_India_5th-6th_century_BCE.jpg&w=800&output=webp",
    coordinates: [25.5941, 80.1376],
    zoom: 5,
    territories: [
      // Exact color and coordinate mapping based on the provided reference image
      { name: "Gandhara", color: "#9333ea", coords: [[35.5, 70.0], [35.5, 73.0], [33.5, 74.0], [33.0, 71.5], [34.5, 70.0]] },
      { name: "Kuru / Matsya", color: "#ea580c", coords: [[30.5, 75.0], [30.5, 78.0], [27.0, 77.0], [27.0, 75.0], [30.5, 75.0]] },
      { name: "Pancala / Vatsa", color: "#2563eb", coords: [[29.0, 78.5], [28.5, 81.0], [25.0, 82.0], [25.5, 78.5], [29.0, 78.5]] },
      { name: "Avanti", color: "#ea580c", coords: [[25.2, 74.0], [24.8, 77.0], [22.5, 77.5], [22.0, 75.0], [23.5, 73.5], [25.2, 74.0]] },
      { name: "Magadha / Malla / Anga", color: "#dc2626", coords: [[27.5, 83.0], [27.0, 88.0], [24.0, 87.5], [24.0, 83.5], [27.5, 83.0]] },
      { name: "Assmka", color: "#16a34a", coords: [[21.0, 75.5], [20.5, 79.5], [18.0, 80.0], [17.5, 76.5], [21.0, 75.5]] }
    ],
    markers: [
      { name: "Taxila (Gandhara)", type: "capital", coords: [33.7470, 72.8397] },
      { name: "Ujjayini (Avanti)", type: "capital", coords: [23.1765, 75.7885] },
      { name: "Rajagriha (Magadha)", type: "capital", coords: [25.0272, 85.4216] }
    ]
  },
  {
    id: "ch2-2",
    title: "Chanakya & The Fall of the Nandas",
    year: "321 BCE",
    text: "Exploiting a power vacuum, brilliant strategist Chanakya mentored a young warrior, Chandragupta Maurya. Through espionage and guerrilla warfare, they dismantled the oppressive Nanda Dynasty and seized the imperial throne.",
    image: "https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/3/3b/Chanakya_statue.jpg&w=800&output=webp",
    coordinates: [25.60, 85.12],
    zoom: 6,
    territories: [
      { name: "Magadha (Nanda Empire Core)", color: "#dc2626", coords: [[27.5, 83.0], [27.0, 88.0], [24.0, 87.5], [24.0, 83.5], [27.5, 83.0]] }
    ],
    markers: [
      { name: "Pataliputra Captured", type: "battle", coords: [25.5941, 85.1376] }
    ]
  }
];