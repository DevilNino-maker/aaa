document.addEventListener("mousemove", (e) => {

const x = (window.innerWidth / 2 - e.clientX) / 40;
const y = (window.innerHeight / 2 - e.clientY) / 40;

document.body.style.backgroundPosition = `${50 + x}% ${50 + y}%`;

});