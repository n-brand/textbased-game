const story = [
    {
        id: 1,
        text: "Du stehst vor einer verschlossenen Schatztruhe. Ein Wächter schläft daneben.",
        optionen: [
            { text: "Versuchen, die Truhe leise zu knacken", nextId: 2, punktePlus: 20, schaden: 0 },
            { text: "Den Wächter angreifen", nextId: 3, punktePlus: 0, schaden: 30 }
        ]
    },
    {
        id: 2,
        text: "Erfolgreich! Du findest Gold. Der Weg führt weiter tiefer in die Höhle.",
        optionen: [
            { text: "Weitergehen", nextId: 4, punktePlus: 35, schaden: 0 } // Bringt +35 Punkte -> Ziel (50) erreicht!
        ]
    },
    {
        id: 3,
        text: "Der Wächter war zu stark und hat dich erwischt. Du konntest gerade noch fliehen.",
        optionen: [
            { text: "Wunden lecken und Truhe nochmal versuchen", nextId: 1, punktePlus: 0, schaden: 0 }
        ]
    },
    {
        id: 4,
        text: "Ein tiefer Abgrund versperrt den Weg.",
        optionen: [
            { text: "Springen!", nextId: 5, punktePlus: 0, schaden: 100 } // Tödlicher Schaden
        ]
    },
    // Spezial-Zustände (Endbildschirme)
    { id: "sieg", text: "Herzlichen Glückwunsch! Du hast das Punkteziel erreicht und gewonnen!", optionen: [], spielEnde: true },
    { id: "tot", text: "Deine Lebenspunkte sind auf 0 gesunken. Das Spiel ist vorbei.", optionen: [], spielEnde: true }
];
