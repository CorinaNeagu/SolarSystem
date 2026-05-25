const canvas = document.getElementById('solarSystem');
const ctx = canvas.getContext('2d');

const backgroundMusic = document.getElementById('backgroundMusic');
const volumeControl = document.getElementById('volumeControl');

function playAudio() {
    backgroundMusic.loop = true;
    backgroundMusic.play().catch(error => {
        console.error('Audio failed: ', error);
    });
}

window.addEventListener('click', () => {
    playAudio();
}, { once: true });

backgroundMusic.volume = volumeControl.value;

volumeControl.addEventListener('input', (event) => {
    backgroundMusic.volume = event.target.value;
});



let stars = [];
const starCount = 300;

function generateStars() {
    stars = [];
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2 + 1,
            color: `rgba(255, 255, 255, ${Math.random() * 0.8 + 0.2})`
        });
    }
}

function drawStars() {
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.fill();
        ctx.closePath();
    });
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    generateStars();
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const sun = new Image();
sun.src = 'assets/Sun.png';

const planets = [
    { name: "Mercury", img: new Image(), radius: 10, distance: 80, speed: 0.02, angle: 0, imgSrc: 'assets/Mercury.png' },
    { name: "Venus", img: new Image(), radius: 15, distance: 110, speed: 0.015, angle: 0, imgSrc: 'assets/Venus.png' },
    { name: "Earth", img: new Image(), radius: 20, distance: 150, speed: 0.01, angle: 0, imgSrc: 'assets/Earth.png', 
        moon: { img: new Image(), radius: 5, distance: 30, speed: 0.05, angle: 0, imgSrc: "assets/Moon.png"}
    },
    { name: "Mars", img: new Image(), radius: 10, distance: 190, speed: 0.007, angle: 0, imgSrc: 'assets/Mars.png' },
    { name: "Jupiter", img: new Image(), radius: 30, distance: 230, speed: 0.004, angle: 0, imgSrc: 'assets/Jupiter.png' },
    { name: "Saturn", img: new Image(), radius: 25, distance: 270, speed: 0.002, angle: 0, imgSrc: 'assets/Saturn2.png' },
    { name: "Uranus", img: new Image(), radius: 15, distance: 300, speed: 0.001, angle: 0, imgSrc: 'assets/Uranus.png' },
    { name: "Neptune", img: new Image(), radius: 10, distance: 340, speed: 0.0004, angle: 0, imgSrc: 'assets/Neptune.png' },
    { name: "Pluto", img: new Image(), radius: 5, distance: 360, speed: 0.0002, angle: 0, imgSrc: 'assets/Pluto.png' }
];


const planetData = {
    Mercury: {
        title: "Mercury",
        description: "Mercury is the smallest planet in our solar system and the closest to the Sun. Mercury's day is longer than its year, taking 88 Earth days to orbit the Sun, while it rotates on its axis in 59 Earth days. Despite its proximity to the Sun, Mercury doesn't get too hot across its entire surface, as its lack of atmosphere prevents it from retaining heat.",
        video: "videos/Mercury.mp4",
    },
    Venus: {
        title: "Venus",
        description: "Venus is the second planet from the Sun and is often called Earth's 'sister planet' due to its similar size and composition. However, its thick atmosphere, composed mainly of carbon dioxide, creates an extreme greenhouse effect, making Venus the hottest planet in the solar system with surface temperatures hot enough to melt lead. Venus rotates in the opposite direction of most planets, causing its days to be longer than its years. Its thick clouds of sulfuric acid obscure direct observation from space.",
        video: "videos/Venus.mp4",
    },
    Earth: {
        title: "Earth",
        description: "Earth is the third planet from the Sun and the only known planet to support life. Earth orbits the Sun in 365.25 days, and its rotation on its axis gives us day and night. The presence of life, diverse ecosystems, and a protective magnetic field make Earth unique in the solar system.",
        video: "videos/Earth.mp4",
    },
    Mars: {
        title: "Mars",
        description: "Mars is the fourth planet from the Sun and is often referred to as the 'Red Planet' due to its reddish appearance, caused by iron oxide (rust) on its surface. Mars is home to the largest volcano in the solar system, Olympus Mons, and a vast canyon, Valles Marineris. Mars has two small moons, Phobos and Deimos, and is a prime candidate in the search for past life beyond Earth.",
        video: "videos/Mars.mp4",
    },
    Jupiter: {
        title: "Jupiter",
        description: "Jupiter is the fifth and largest planet in our solar system, known for its massive size and striking appearance. It is a gas giant, primarily composed of hydrogen and helium, with a thick atmosphere featuring iconic bands of clouds in various colors. The planet has a powerful magnetic field and at least 79 moons, including the four largest, known as the Galilean moons: Io, Europa, Ganymede, and Callisto. Jupiter's strong gravity makes it a key player in the solar system, influencing the orbits of nearby bodies and helping to protect Earth from potential asteroid impacts.",
        video: "videos/Jupiter.mp4",
    },
    Saturn: {
        title: "Saturn",
        description: "Saturn is the sixth planet from the Sun and is famous for its stunning ring system, made up of ice and rock particles. It is a gas giant, primarily composed of hydrogen and helium, with a thick atmosphere of clouds and storms. Saturn has the second-largest mass in the solar system, after Jupiter, and its low density means it could float in water if there were a body large enough. The planet has at least 82 moons, including Titan, the second-largest moon in the solar system.",
        video: "videos/Saturn.mp4",
    },
    Uranus: {
        title: "Uranus",
        description: "Uranus is the seventh planet from the Sun and is known for its distinct blue-green color. Unlike most planets, Uranus has an extreme tilt, rotating on its side at an angle of about 98 degrees, which causes its seasons to be very unusual. Uranus has a cold climate, with temperatures averaging around -224 C, making it one of the coldest planets in the solar system.",
        video: "videos/Uranus.mp4",
    },
    Neptune: {
        title: "Neptune",
        description: "Neptune is the eighth and farthest planet from the Sun, known for its deep blue color.Neptune has the strongest winds in the solar system, with speeds reaching up to 2,000 km/h, creating massive storms. The planet has 14 known moons, with Triton being the largest and most geologically active. Neptune also has a faint ring system, and its extreme distance from the Sun makes its surface temperature one of the coldest in the solar system, around -225 C.",
        video: "videos/Neptune.mp4",
    },
    Pluto: {
        title: "Pluto",
        description: "Pluto is a dwarf planet located in the outer reaches of the solar system. Once considered the ninth planet, it was reclassified as a dwarf planet in 2006. Pluto's orbit is highly elliptical, causing it to sometimes come closer to the Sun than Neptune, but their orbits never intersect due to gravitational resonance. Its extreme distance from the Sun results in frigid temperatures, averaging around -225 C.",
        video: "videos/Pluto.mp4",
    },
    Sun: {
        title: "The Sun",
        description: "The Sun is the central star of our solar system and provides the energy necessary to sustain life on Earth. It is a massive ball of hot, glowing gases, primarily hydrogen (about 75%) and helium (about 24%), undergoing nuclear fusion in its core. This process releases enormous amounts of energy, producing light and heat that reach the planets. It has a diameter of about 1.4 million kilometers (870,000 miles), making it roughly 109 times wider than Earth. The Sun's gravity keeps the planets in orbit and drives weather, climate, and other phenomena on Earth.",
        video: "videos/Sun.mp4"
    }
};

let imagesLoaded = 0;
function checkImagesLoaded() {
    imagesLoaded++;
    const totalImages = planets.length + 1 + (planets[2].moon ? 1 : 0);
    if (imagesLoaded === totalImages) {
        animate();
    }
}

planets.forEach((planet, index) => {
    planet.img.src = planet.imgSrc;
    planet.img.onload = checkImagesLoaded;
    if (planet.moon) {
        planet.moon.img.src = planet.moon.imgSrc;
        planet.moon.img.onload = checkImagesLoaded;
    }
});

sun.onload = checkImagesLoaded;

function drawImage(image, x, y, width, height) {
    ctx.drawImage(image, x - width / 2, y - height / 2, width, height);
}

function drawTrajectory(x, y, radius) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);  
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'; 
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]); 
    ctx.stroke();
    ctx.setLineDash([]); 
}


canvas.addEventListener("click", (event) => {
    const mouseX = event.clientX;
    const mouseY = event.clientY;
    const sunX = canvas.width / 2;
    const sunY = canvas.height / 2;

  

    const distanceToSun = Math.sqrt((mouseX - sunX) ** 2 + (mouseY - sunY) ** 2);
    if(distanceToSun <= 50) {
        openModal(planetData["Sun"]);
    
    }

    planets.forEach(planet => {
        const planetX = sunX + Math.cos(planet.angle) * planet.distance;
        const planetY = sunY + Math.sin(planet.angle) * planet.distance;
        const distance = Math.sqrt((mouseX - planetX) ** 2 + (mouseY - planetY) ** 2);

        if (distance <= planet.radius) {
            openModal(planetData[planet.name]);

        }
    });
});

function openModal(data) {
    const modal = document.getElementById("planetModal");
    document.getElementById("planetName").innerText = data.title;
    document.getElementById("planetInfo").innerText = data.description;
    document.getElementById("planetVideo").src = data.video;
    modal.style.display = "block";
}

document.getElementById("close").addEventListener("click", () => {
    const modal = document.getElementById("planetModal");
    modal.style.display = "none";
    document.getElementById("planetVideo").pause();
});

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawStars();
    const sunX = canvas.width / 2;
    const sunY = canvas.height / 2;
    drawImage(sun, sunX, sunY, 100, 100);

    planets.forEach(planet => {
        drawTrajectory(sunX, sunY, planet.distance);

        planet.angle += planet.speed;
        const x = sunX + Math.cos(planet.angle) * planet.distance;
        const y = sunY + Math.sin(planet.angle) * planet.distance;
        drawImage(planet.img, x, y, planet.radius * 2, planet.radius * 2);

        if (planet.moon) {
            planet.moon.angle += planet.moon.speed;
            const moonX = x + Math.cos(planet.moon.angle) * planet.moon.distance;
            const moonY = y + Math.sin(planet.moon.angle) * planet.moon.distance;
            drawImage(planet.moon.img, moonX, moonY, planet.moon.radius * 2, planet.moon.radius * 2);
        }
    });
    requestAnimationFrame(animate);
}
animate();


function display1() {
    var videoContainer = document.getElementById('videoContainer1');
    var overlay = document.getElementById('overlay1');
    var video = document.getElementById('myVideo1');
    
    videoContainer.style.display = 'block'; 
    overlay.style.display = 'block'; 
    video.play(); 
}
function closeVideo1() {
    var videoContainer = document.getElementById('videoContainer1');
    var overlay = document.getElementById('overlay1');
    var video = document.getElementById('myVideo1');
    
    video.pause(); 
    video.currentTime = 0; 
    videoContainer.style.display = 'none'; 
    overlay.style.display = 'none'; 
}
function display2() {
    var videoContainer = document.getElementById('videoContainer2');
    var overlay = document.getElementById('overlay2');
    var video = document.getElementById('myVideo2');
    
    videoContainer.style.display = 'block'; 
    overlay.style.display = 'block'; 
    video.play(); 
}
function closeVideo2() {
    var videoContainer = document.getElementById('videoContainer2');
    var overlay = document.getElementById('overlay2');
    var video = document.getElementById('myVideo2');
    
    video.pause(); 
    video.currentTime = 0; 
    videoContainer.style.display = 'none'; 
    overlay.style.display = 'none'; 
}
function display3() {
    var videoContainer = document.getElementById('videoContainer3');
    var overlay = document.getElementById('overlay3');
    var video = document.getElementById('myVideo3');
    
    videoContainer.style.display = 'block'; 
    overlay.style.display = 'block'; 
    video.play(); 
}

function closeVideo3() {
    var videoContainer = document.getElementById('videoContainer3');
    var overlay = document.getElementById('overlay3');
    var video = document.getElementById('myVideo3');
    
    video.pause(); 
    video.currentTime = 0; 
    videoContainer.style.display = 'none'; 
    overlay.style.display = 'none'; 
}

