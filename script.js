const $ = (id) => document.getElementById(id);
const menuButton = $("menuButton");
const navigation = $("navigation");
const themeToggle = $("themeToggle");

// MENU
function closeMenu() {
    navigation.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
}
menuButton.addEventListener("click", () => {
    const open = navigation.classList.toggle("active");
    menuButton.setAttribute("aria-expanded", open);
});
navigation.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
document.addEventListener("click", (e) => {
    if (!navigation.contains(e.target) && !menuButton.contains(e.target)) closeMenu();
});

// DARK MODE
function setTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeToggle.textContent = dark ? "☀" : "☾";
}
setTheme(localStorage.getItem("alAmanaTheme") === "dark");
themeToggle.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    setTheme(dark);
    localStorage.setItem("alAmanaTheme", dark ? "dark" : "light");
});

$("year").textContent = new Date().getFullYear();

// WELCOME POPUP
const popup = [$("welcomePopup"), $("popupBackdrop")];
if (!sessionStorage.getItem("alAmanaPopupSeen")) {
    setTimeout(() => popup.forEach(el => el.classList.add("show")), 700);
}
function closePopup() {
    popup.forEach(el => el.classList.remove("show"));
    sessionStorage.setItem("alAmanaPopupSeen", "true");
}
[$("closeWelcome"), $("welcomeContinue"), $("popupBackdrop")]
    .forEach(el => el.addEventListener("click", closePopup));

// ENQUIRY FORM TO WHATSAPP
$("enquiryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const text = `Assalamu alaikum, I would like to make an enquiry.
Name: ${data.get("name")}
Phone: ${data.get("phone")}
Package: ${data.get("package")}
Travellers: ${data.get("travellers")}
Message: ${data.get("message") || "-"}`;
    window.open(`https://wa.me/255795333313?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

// SLIDESHOW
const slides = document.querySelectorAll(".slide");
const pauseButton = $("pauseSlide");
let current = 0;
let timer = null;

function showSlide(n) {
    slides[current].classList.remove("active");
    current = (n + slides.length) % slides.length;
    slides[current].classList.add("active");
}
function play() {
    clearInterval(timer);
    timer = setInterval(() => showSlide(current + 1), 5000);
    pauseButton.textContent = "Pause";
}
function pause() {
    clearInterval(timer);
    timer = null;
    pauseButton.textContent = "Play";
}
$("prevSlide").addEventListener("click", () => { showSlide(current - 1); if (timer) play(); });
$("nextSlide").addEventListener("click", () => { showSlide(current + 1); if (timer) play(); });
pauseButton.addEventListener("click", () => timer ? pause() : play());
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) pause();
else play();