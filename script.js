// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// Click Envelope
envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout(() => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50);
});

// === Logic to move the NO btn (Updated for Desktop & Mobile) ===

function moveNoButton(e) {
    // منع المتصفح من إطلاق حدث الـ click الافتراضي عند لمس الشاشة في الهواتف
    if (e.type === "touchstart") {
        e.preventDefault();
    }

    // تقليل المسافة قليلاً (120 إلى 180) لكي لا يخرج الزر خارج الشاشات الصغيرة للهواتف
    const min = 120;
    const max = 180;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.2s ease"; // جعل الحركة أسرع قليلاً لتواكب اللمس
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
}

// تشغيل الهروب عند مرور الماوس (للكمبيوتر)
noBtn.addEventListener("mouseover", moveNoButton);

// تشغيل الهروب بمجرد اللمس (للهواتف والأجهزة اللوحية)
noBtn.addEventListener("touchstart", moveNoButton, { passive: false });


// YES is clicked
yesBtn.addEventListener("click", () => {
    title.textContent = "Yippeeee!";

    catImg.src = "cat_dance.gif";

    document.querySelector(".letter-window").classList.add("final");

    buttons.style.display = "none";

    finalText.style.display = "block";
});