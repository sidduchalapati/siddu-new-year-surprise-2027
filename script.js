
const surpriseBtn = document.getElementById("surpriseBtn");
const continueBtn = document.getElementById("continueBtn");

const home = document.getElementById("home");
const namePage = document.getElementById("namePage");
const wishPage = document.getElementById("wishPage");

const visitorName = document.getElementById("visitorName");
const personalGreeting = document.getElementById("personalGreeting");

surpriseBtn.addEventListener("click", function() {
    home.classList.add("hidden");
    namePage.classList.remove("hidden");
});

continueBtn.addEventListener("click", function() {

    const name = visitorName.value.trim();

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    personalGreeting.textContent = "Happy New Year, " + name + "! ❤️";

    namePage.classList.add("hidden");
    wishPage.classList.remove("hidden");

});

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createFirework() {

    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.5;

    const colors = ["#ffcc66", "#bd83ff", "#55dfff", "#ff75b5"];

    for (let i = 0; i < 45; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 60,
            color: colors[Math.floor(Math.random() * colors.length)]
        });

    }
}

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.life--;

        ctx.globalAlpha = p.life / 60;
        ctx.fillStyle = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();

        if (p.life <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
}

animate();

setInterval(createFirework, 900);

const replyBtn = document.getElementById("replyBtn");
const replyPage = document.getElementById("replyPage");

replyBtn.addEventListener("click", function() {
    wishPage.classList.add("hidden");
    replyPage.classList.remove("hidden");
});

emailjs.init({
    publicKey: "SxrCyqvIdKqt4khpr"
});

const sendMessageBtn = document.getElementById("sendMessageBtn");
const replyStatus = document.getElementById("replyStatus");

sendMessageBtn.addEventListener("click", function() {

    const name = visitorName.value.trim();
    const message = document.getElementById("replyMessage").value.trim();

    if (!message) {
        replyStatus.textContent = "Please write a message first!";
        return;
    }

    sendMessageBtn.disabled = true;
    sendMessageBtn.textContent = "Sending...";

    emailjs.send(
        "service_cd3g7ft",
        "template_hmy2mbp",
        {
            name: name,
            message: message
        }
    )
    .then(function() {
        replyStatus.textContent = "Message sent successfully! ❤️";
        sendMessageBtn.textContent = "Sent ✓";
    })
    .catch(function(error) {
        console.log(error);
        replyStatus.textContent = "Message failed. Please try again.";
        sendMessageBtn.disabled = false;
        sendMessageBtn.textContent = "Send Message ❤️";
    });

});

