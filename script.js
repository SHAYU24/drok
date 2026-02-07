"use strict";

const dragonGrupo = document.getElementById("dragonGrupo"); // para mover todo
const screen = document.getElementById("screen"); // sigue siendo donde agregas viñeta
const xmlns = "http://www.w3.org/2000/svg";
const xlinkns = "http://www.w3.org/1999/xlink";

window.addEventListener(
	"pointermove",
	(e) => {
		pointer.x = e.clientX;
		pointer.y = e.clientY;
		rad = 0;
	},
	false
);

const resize = () => {
	width = window.innerWidth;
	height = window.innerHeight;
};

let width, height;
window.addEventListener("resize", () => resize(), false);
resize();

const prepend = (use, i) => {
	const elem = document.createElementNS(xmlns, "use");
	elems[i].use = elem;
	elem.setAttributeNS(xlinkns, "xlink:href", "#" + use);
	screen.prepend(elem);
};

const N = 40;

const elems = [];
for (let i = 0; i < N; i++) elems[i] = { use: null, x: width / 2, y: 0 };
const pointer = { x: width / 2, y: height / 2 };
const radm = Math.min(pointer.x, pointer.y) - 20;
let frm = Math.random();
let rad = 0;
let dragonY = 0; // posición inicial del dragón para "bajar"
let durmiendo = false; // controla si ya se durmió


for (let i = 1; i < N; i++) {
	if (i === 1) prepend("Cabeza", i);
	else if (i === 8 || i === 14) prepend("Aletas", i);
	else prepend("Espina", i);
}

const run = () => {
	requestAnimationFrame(run);
	let e = elems[0];
	const ax = (Math.cos(3 * frm) * rad * width) / height;
	const ay = (Math.sin(4 * frm) * rad * height) / width;
	e.x += (ax + pointer.x - e.x) / 10;
	e.y += (ay + pointer.y - e.y) / 10;
	for (let i = 1; i < N; i++) {
		let e = elems[i];
		let ep = elems[i - 1];
		const a = Math.atan2(e.y - ep.y, e.x - ep.x);
		e.x += (ep.x - e.x + (Math.cos(a) * (100 - i)) / 5) / 4;
		e.y += (ep.y - e.y + (Math.sin(a) * (100 - i)) / 5) / 4;
		const s = (162 + 4 * (1 - i)) / 50;
		e.use.setAttributeNS(
			null,
			"transform",
			`translate(${(ep.x + e.x) / 2},${(ep.y + e.y) / 2}) rotate(${
				(180 / Math.PI) * a
			}) translate(${0},${0}) scale(${s},${s})`
		);
	}
	if (rad < radm) rad++;
	frm += 0.003;
	if (rad > 60) {
		pointer.x += (width / 2 - pointer.x) * 0.05;
		pointer.y += (height / 2 - pointer.y) * 0.05;
	}
};
function crearViñeta() {
    const grupo = document.createElementNS(xmlns, "g");
    grupo.setAttribute("id", "vineta");

    // Fondo negro 3D
    const rect = document.createElementNS(xmlns, "rect");
    rect.setAttribute("x", "20%");
    rect.setAttribute("y", "70%");
    rect.setAttribute("width", "60%");
    rect.setAttribute("height", "20%");
    rect.setAttribute("rx", "20"); // bordes redondeados
    rect.setAttribute("fill", "black");
    rect.setAttribute("stroke", "#555");
    rect.setAttribute("stroke-width", "4");
    grupo.appendChild(rect);

    // Texto con corazones
    const texto = document.createElementNS(xmlns, "text");
    texto.setAttribute("x", "50%");
    texto.setAttribute("y", "82%");
    texto.setAttribute("text-anchor", "middle");
    texto.setAttribute("fill", "white");
    texto.setAttribute("font-size", "40");
    texto.setAttribute("font-family", "Arial");
    texto.textContent = "❤️ ERICK ❤️";
    grupo.appendChild(texto);

    screen.appendChild(grupo);
}
function dormirDragon() {
    if(durmiendo) return; // evita múltiples clicks
    durmiendo = true;

    const anim = setInterval(() => {
        if(dragonY < window.innerHeight - 100) {
            dragonY += 5; // velocidad de bajada
            dragonGrupo.setAttribute("transform", `translate(0, ${dragonY})`);
        } else {
            clearInterval(anim);
            crearViñeta(); // aparece la viñeta
        }
    }, 16); // aprox 60fps
}

run();
document.getElementById("dragonSVG").addEventListener("click", () => {
    dormirDragon();
});

