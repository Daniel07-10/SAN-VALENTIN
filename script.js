// ===== CARTA =====
const text = `
Hoy es un día muy especial.
El día perfecto para recordarte la inmensidad de mi amor por ti.

Nunca me cansaré de agradecerle a Dios y a la vida por permitirme coincidir con la mujer de mis sueños.
Porque eso eres… mi sueño hecho realidad.

Lo quiero absolutamente todo contigo.
Y me hace feliz cada vez que me haces sentir que piensas lo mismo.

Llevamos poco tiempo, sí.
Pero para mí han sido los mejores momentos de mi vida.
Porque la cantidad nunca superará la calidad…
y contigo cada instante vale más que cualquier medida del tiempo.

Es increíble para mí poder decir que, en solo unos meses,
estoy seguro de lo que quiero contigo.
Eres la mujer a la que puedo entregarle mi confianza
y tener la fe de que sabrás cuidarla.

Con el tiempo todo toma mejor forma,
todo se va definiendo mejor…
pero mientras tanto,
me permito amarte sin condiciones,
cada día de mi vida.

Eres mi todo.
Mi sonrisa.
Mi ilusión.

Y de verdad, con todo mi corazón,
espero que este sea solo el comienzo
de una vida entera a tu lado.

Que celebremos muchas más fechas como esta,
siempre juntos,
siempre con amor.

Te amo demasiado,
amor de mi vida ❤️
`;

const letterContainer = document.getElementById("letterContent");
const letterSection = document.getElementById("letterSection");
const openBtn = document.getElementById("openLetter");

let index = 0;
let isTyping = false;

function typeLetter() {
  if (index < text.length) {
    letterContainer.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeLetter, 30);
  }
}

openBtn.addEventListener("click", () => {
  if (isTyping) return; // evita duplicación
  isTyping = true;

  letterSection.classList.remove("hidden");
  letterSection.scrollIntoView({ behavior: "smooth" });

  setTimeout(() => {
    typeLetter();
  }, 600);
});


// ===== CONTADOR =====
const startDate = new Date("2026-01-03T00:00:00");

function updateCounter() {
  const now = new Date();
  const difference = now - startDate;

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);

  document.getElementById("timeTogether").innerText =
    `Han pasado ${days} días, ${hours} horas y ${minutes} minutos juntos ❤️`;
}

setInterval(updateCounter, 1000);
updateCounter();


// ===== CANCIONES DESPLEGABLES =====
const toggleBtn = document.getElementById("toggleSongs");
const songList = document.getElementById("songList");

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    songList.classList.toggle("hidden");
  });
}


// ===== SLIDER AUTOMÁTICO DE IMÁGENES =====
const totalImages = 5; // Cambia si agregas más fotos
const mainImage = document.getElementById("mainImage");

let currentImage = 3; // empieza en la 3

// efecto transición suave
mainImage.style.transition = "opacity 0.6s ease";

setInterval(() => {
  mainImage.style.opacity = 0;

  setTimeout(() => {
    currentImage++;
    if (currentImage > totalImages) {
      currentImage = 1;
    }

    mainImage.src = `public/fotos/${currentImage}.jpg`;
    mainImage.style.opacity = 1;
  }, 600);

}, 2000);
