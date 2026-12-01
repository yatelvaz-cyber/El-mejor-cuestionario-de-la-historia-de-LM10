const musica = document.getElementById("musica");

function reproducir(archivo) {
    if (!musica) return;

    musica.src = archivo;
    musica.loop = true;

    setTimeout(() => {
        musica.play().catch(() => {
            const arrancar = () => musica.play();
            document.addEventListener("click", arrancar, { once: true });
            document.addEventListener("keydown", arrancar, { once: true });
        });
    }, 500);
}

const correctas = [
    "Lautaro",
    "inter",
    "derecha",
    "1997",
    "2",
    "10",
    "2015",
    "5",
    "mundial2",
    "iron"
];

const btnEnviar = document.getElementById("btnEnviar");
const resultado = document.getElementById("resultado");

if (btnEnviar) {
    btnEnviar.addEventListener("click", () => {
        let puntaje = 0;

        correctas.forEach((id) => {
            if (document.getElementById(id).checked) puntaje++;
        });

        localStorage.setItem("total", puntaje);
        window.location.href = "fin.html";
    });

    document.querySelector("form").addEventListener("submit", (e) => e.preventDefault());

    reproducir("audios/preguntas.mp3");

} else if (resultado) {
    const puntos = Number(localStorage.getItem("total") ?? 0);
    resultado.textContent = `${puntos}/10`;

    if (puntos > 7) {
        reproducir("audios/mayor7.mp3");
    } else if (puntos >= 4) {
        reproducir("audios/entre4y7.mp3");
    } else {
        reproducir("audios/menor4.mp3");
    }

} else {
    reproducir("audios/inicio.mp3");
}