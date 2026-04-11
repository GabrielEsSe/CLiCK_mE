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
        goal: "Click the button color: #F70D8C",
        buttons: [
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: true },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false },
            { text: "Click me", type: "colour", isRight: false }
        ]
    },
    {
        title: "Leve 3",
        goal: "Click all the Buttons",
        buttons: [
            {text: "Click me", type: "sizes", isRight: true},
            {text: "Click me", type: "sizes", isRight: true},
            {text: "Click me", type: "sizes", isRight: true},
            {text: "Click me", type: "sizes", isRight: true},
            {text: "Click me", type: "sizes", isRight: true},
            {text: "Click me", type: "sizes", isRight: true},
            {text: "Click me", type: "sizes", isRight: true}
        ]
    }
];

let index = 0;

function uploadLevel() {
    const nivelActual = niveles[index];

    document.getElementById("title-level").innerText = nivelActual.title;
    document.getElementById("instructions").innerText = nivelActual.goal;

    const centro = document.getElementById("header-juego");
    const buttonsArea = document.getElementById("action-area");
    buttonsArea.innerHTML = "";

    
    let counter = 0;

    nivelActual.buttons.forEach((infoBoton, i) => {
        const btn = document.createElement("button");
        btn.innerText = infoBoton.text;

        // BoTÓN NoRMAL 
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
        // BOToNES dE COLOr
        if (infoBoton.type === "colour") {
            btn.classList.add("boton");
            btn.classList.add("boton" + (i + 1));


            btn.onclick = () => {
                if (infoBoton.isRight) {
                    nextLevel();
                } else {
                    alert("¿Seguro?");
                }
            };
        }
        // BoTONES DE TAMAñO
        if(infoBoton.type === "sizes"){
            centro.classList.add("header-juego")
            buttonsArea.classList.add("bodyT");
            btn.classList.add("BaSE" + (i + 1));
            btn.onclick = () => {
                if(infoBoton.isRight){
                    infoBoton.isRight = false
                    counter ++
                    alert("BoTONES : " + counter + "/ 7")
                    btn.remove()
                    btn.innerHTML = ""
                }
                if(counter === 7){
                    nextLevel();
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
        document.body.classList.remove("bodyT");
        document.getElementById("game").innerHTML = "<h1>BiEN</h1>";
    }
}

// INICIAR
uploadLevel();
