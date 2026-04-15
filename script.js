// Banner almashinuvi mantiqi
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function nextSlide() {
    if (slides.length === 0) return;
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}
setInterval(nextSlide, 5000);

// Generatsiya mantiqi
const generateBtn = document.getElementById('generateBtn');
const homeScreen = document.getElementById('homeScreen');
const resultScreen = document.getElementById('resultScreen');
const visualizer = document.getElementById('visualizerCanvas');
const backBtn = document.getElementById('backBtn');

generateBtn.onclick = async () => {
    const prompt = document.getElementById('promptInput').value;
    if(!prompt) return alert("Prompt kiriting!");

    homeScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    visualizer.innerHTML = '<div class="loading-spinner"></div>';

    try {
        const res = await fetch('http://127.0.0.1:8888/generate', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({prompt: prompt})
        });
        const data = await res.json();
        
        if(data.status === "success") {
            visualizer.innerHTML = `<img src="${data.image_url}" style="width:100%; max-width:700px; border-radius:10px;">`;
            backBtn.classList.remove('hidden');
        }
    } catch (e) {
        alert("Server bilan bog'lanishda xato!");
        location.reload();
    }
};

backBtn.onclick = () => location.reload();
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('fade-out');
    }, 1500); // 1.5 soniyadan keyin sayt ochiladi



});