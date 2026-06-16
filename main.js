const story = [
    {
        id: 0,
        text: "Herzlich Willkommen. Das Ziel ist es 100 Punkte zu erreichen ohne dabei zu sterben!",
        optionen: [
            { text: "Spiel starten", nextId: 1, punktePlus: 0, schaden: 0 }
        ]
    },
    {
        id: 1,
        text: "Du startest auf einer weiten grünen Wiese. In der Ferne siehst du eine Festung.",
        optionen: [
            { text: "Zur Festung gehen", nextId: 2, punktePlus: 0, schaden: 100 },
            { text: "Nichts machen", nextId: 3, punktePlus: 0, schaden: 100 }
        ]
    },
    {
        id: 2,
        text: "Auf dem Weg zur Festung stolperst du in ein tiefes Loch und stirbst.",
        optionen: [
            { text: "Nochmal versuchen", nextId: 1, punktePlus: 0, schaden: -100 }
        ]
    },
    {
        id: 3,
        text: "Du machst nichts.",
        optionen: [
            { text: "Weiter nichts machen", nextId: 4, punktePlus: 0, schaden: 100 }
        ]
    },
    {
        id: 4,
        text: "Du hast so lange nichts gemacht, dass das Spiel dich rausgeworfen hat.",
        optionen: [
            { text: "Nochmal versuchen", nextId: 1, punktePlus: 0, schaden: -100 }
        ]
    },
    {
        id: 5,
        text: "Ein tiefer Abgrund versperrt den Weg.",
        optionen: [
            { text: "Springen!", nextId: 5, punktePlus: 0, schaden: 100 }
        ]
    },
    {
        id: 6,
        text: "Ein tiefer Abgrund versperrt den Weg.",
        optionen: [
            { text: "Springen!", nextId: 5, punktePlus: 0, schaden: 100 }
        ]
    },
    {
        id: 7,
        text: "Ein tiefer Abgrund versperrt den Weg.",
        optionen: [
            { text: "Springen!", nextId: 5, punktePlus: 0, schaden: 100 }
        ]
    },
    { id: "sieg", text: "Herzlichen Glückwunsch! Du hast das Punkteziel erreicht und gewonnen!", optionen: [], spielEnde: true }
];

const PUNKTE_ZIEL = 50;
let leben = 100;
let punkte = 0;
let aktuelleStoryId = 0;

function zeigeSchritt(schrittId) {
    const schritt = story.find(s => s.id === schrittId);
    document.getElementById("story-text").innerText = schritt.text;

    document.getElementById("leben-wert").innerText = leben;
    document.getElementById("punkte-wert").innerText = punkte;
    document.getElementById("ziel-wert").innerText = PUNKTE_ZIEL;

    const buttonContainer = document.getElementById("antwort-buttons");
    buttonContainer.innerHTML = "";

    if (schritt.spielEnde) {
        createNeustartButton();
        return;
    }

    schritt.optionen.forEach(option => {
        const button = document.createElement("button");
        button.innerText = option.text;

        button.addEventListener("click", () => {
            leben -= option.schaden;
            punkte += option.punktePlus;

            if (leben < 0) leben = 0;
            // Der User soll sterben können
            // Es soll ein Escape Room schlüssel geben eine Zahlenkombination oder ein Wort mit dem man ein schloss öffnen kann.
            let nextId = option.nextId;

            if (punkte >= PUNKTE_ZIEL) {
                nextId = "sieg";
            }

            zeigeSchritt(nextId);
        });

        buttonContainer.appendChild(button);
    });
}

function createNeustartButton() {
    const button = document.createElement("button");
    button.innerText = "Spiel neustarten";
    button.addEventListener("click", () => {
        leben = 100;
        punkte = 0;
        zeigeSchritt(1);
    });
    document.getElementById("antwort-buttons").appendChild(button);
}

zeigeSchritt(aktuelleStoryId);