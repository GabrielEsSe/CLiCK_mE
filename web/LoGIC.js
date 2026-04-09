const niveles = [
    {
        title: "Level 1",
        goal: "Click the Button",
        buttons: [
            { text: "Click me", type: "normal", isRight: true }
        ]
    },
    {
        title: "Level 2",
        goal: "Click the button color:",
        buttons: [
            { text: "Click me", type: "colour", isRight: true },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false }
        ]
    }
];

let index = 0;

function uploadLevel() {
    const nivelActual = niveles[index];

    document.getElementById("title-level").innerText = nivelActual.title;
    document.getElementById("instructions").innerText = nivelActual.goal;

    const buttonsArea = document.getElementById("action-area");
    buttonsArea.innerHTML = "";

    nivelActual.buttons.forEach((infoBoton, i) => {
        const btn = document.createElement("button");
        btn.innerText = infoBoton.text;

        // BOTÓN NORMAL
        if (infoBoton.type === "normal") {
            btn.classList.add("css-button-sliding-to-left--sky");

            btn.onclick = () => {
                if (infoBoton.isRight) {
                    nextLevel();
                } else {
                    alert("¡Error!");
                }
            };
        }

        // BOTONES DE COLOR (ROSAS)
        if (infoBoton.type === "colour") {
            btn.classList.add("boton");
            btn.classList.add("boton" + ((i % 30) + 1)); // 🔥 usa los 30 estilos

            btn.onclick = () => {
                if (infoBoton.isRight) {
                    nextLevel();
                } else {
                    alert("ñoño");
                }
            };
        }

        buttonsArea.appendChild(btn);
    });
}

function nextLevel() {
    index++;

    if (index < niveles.length) {
        uploadLevel();
    } else {
        document.getElementById("game").innerHTML = "<h1>¡Ganaste!</h1>";
    }
}

// INICIAR
uploadLevel();