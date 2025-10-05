// ==== Pagina 1 - Home ====

if (window.location.pathname.includes('main.html')) {

    /** 1. Checkbox interactiv */
    const checkbox = document.getElementById('trigger'); //Selectare dupa id
    const fishImage = document.querySelector('.fish'); //Selectare dupa clasa
    const section = document.getElementById('introducere');

    // Variabile pentru control
    let isAnimating = false; 
    let animationInterval; 
    let currentPosition = -200; 

    const initialFishSize = {
        width: fishImage.offsetWidth,
        height: fishImage.offsetHeight,
    };

    // Funcție pentru a reseta dimensiunea peștelui (modificarea stilului unui element)
    function resetFishSize() {
        fishImage.style.width = `${initialFishSize.width}px`;
        fishImage.style.height = `${initialFishSize.height}px`;
    }

    // Funcție pentru a inițializa poziția peștelui
    function resetFishPosition() {
        const screenHeight = window.innerHeight;
        const fishHeight = fishImage.offsetHeight;

        fishImage.style.position = 'absolute';
        fishImage.style.left = `${currentPosition}px`;
        fishImage.style.top = `${(screenHeight - fishHeight) / 2}px`; 

        resetFishSize();
    }

    // Funcție pentru animarea peștelui spre dreapta (folosire setInterval)
    function animateFish() {
        if (isAnimating) return; 
        isAnimating = true;

        const screenWidth = window.innerWidth;
        const targetPosition = screenWidth;

        currentPosition = parseInt(fishImage.style.left, 10); 

        animationInterval = setInterval(() => {
            currentPosition += 5; 

            if (currentPosition >= targetPosition) {
                clearInterval(animationInterval); 

                setTimeout(() => {
                    section.style.backgroundColor = '';
                }, 4000);

                setTimeout(() => {
                    currentPosition = -200; 

                    resetFishPosition();

                    isAnimating = false;
                }, 1500); 
            } else {
                fishImage.style.left = `${currentPosition}px`; 
            }
        }, 20); 
    }

    /** 2. Animație pentru textul din header (modificare stil grup elemente)*/
    const headerLetters = document.querySelectorAll('.text span');
    if (headerLetters) {
        let delay = 0;
        headerLetters.forEach((letter) => {
            letter.style.transition = 'transform 0.5s ease';
            letter.style.transitionDelay = `${delay}s`;
            letter.addEventListener('mouseover', () => {
                letter.style.transform = 'scale(1.5)';
            });
            letter.addEventListener('mouseout', () => {
                letter.style.transform = 'scale(1)';
            });
            delay += 0.1;
        });
    }

    /** 3. Schimbare aleatoare a poziției imaginii pe hover */
    // Eveniment pentru hover-ul pe pește (se schimbă poziția în timpul animării)
    fishImage.addEventListener('mouseover', () => {
        const screenHeight = window.innerHeight;
        const fishHeight = fishImage.offsetHeight;

        // Generare dimensiuni aleatorii (între 80% și 150% din dimensiunea inițială)
        const randomWidth = initialFishSize.width * (Math.random() * 0.7 + 0.8);
        const randomHeight = initialFishSize.height * (Math.random() * 0.7 + 0.8);

        // Poziție sigură pe verticală (nu depășește ecranul)
        const randomY = Math.max(0, Math.min(screenHeight - fishHeight, Math.random() * screenHeight));
        fishImage.style.top = `${randomY}px`; //modificare proprietati

        fishImage.classList.add('hovered'); 
    });

    // Eveniment pentru checkbox
    if (checkbox) {
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                section.style.backgroundColor = 'lightblue'; 
                clearInterval(animationInterval); 
                resetFishPosition(); 
                animateFish(); 
            }
        });
    }

    // Inițializează poziția peștelui la încărcarea paginii
    resetFishPosition();

    /** 4. Data */
    const clockContainer = document.getElementById('clock-container');

    // Funcție pentru a formata data
    function formatDate(date) {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const months = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];

        const dayName = days[date.getDay()];
        const day = date.getDate();
        const month = months[date.getMonth()];
        const year = date.getFullYear();

        return `${dayName}, ${day} ${month} ${year}`;
    }

    // Funcție pentru a actualiza ora și data
    function updateClock() {
        const now = new Date(); 

        // Formatarea orei
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        const time = `${hours}:${minutes}:${seconds}`;

        // Formatarea datei
        const date = formatDate(now);

        // Afișează ora și data
        clockContainer.innerHTML = `<div>${time}</div><div>${date}</div>`;
    }

    // Actualizează ceasul la fiecare secundă
    setInterval(updateClock, 1000);

    // Inițializează ceasul la încărcarea paginii
    updateClock();

    /** 5. Schimbare culoare fundal aleatoriu la apasarea tastei "b" */
    const sectiune = document.getElementById('introducere');

    const defaultColor = getComputedStyle(sectiune).backgroundColor;

    function getRandomColor() {
        const randomColor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
        return randomColor;
    }

    function handleKeyPress(event) {
        // Verificăm dacă un element din formular are focus
        const activeElement = document.activeElement;
        const isFormFocused = activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA');

        if (isFormFocused) {
            return; // Ieșim dacă focusul este pe un câmp de formular
        }

        switch (event.key) {
            case 'b': 
            case 'B':
                const randomColor = getRandomColor();
                sectiune.style.backgroundColor = randomColor;
                console.log(`Background color changed to: ${randomColor}`);
                break;

            case 'r': 
            case 'R':
                sectiune.style.backgroundColor = defaultColor; 
                console.log('Background color reset to default.');
                break;

            default:
                console.log(`Key pressed: ${event.key}`);
        }
    }

    window.addEventListener('keydown', handleKeyPress);

    /** 6. Dropdown + stopPropagation + input functional select */
    const animalSelect = document.getElementById('animal-select');
    const description = document.getElementById('animal-description');
    const selectAnimalSection = document.getElementById('select-animal');

    async function loadAnimalData() {
        try {
            const response = await fetch('animals.json'); // Cerere AJAX către fișierul JSON
            const animals = await response.json();
            return animals;
        } catch (error) {
            console.error('Error loading animal data:', error);
            return [];
        }
    }

    function updateDescription(selectedAnimalId, animals) {
        const animal = animals.find((a) => a.id === selectedAnimalId); 
        if (animal) {
            description.innerHTML = `
                <h4>${animal.name}</h4>
                <p>${animal.description}</p>
                <p><strong>Habitat:</strong> ${animal.habitat}</p>
            `;
        } else {
            description.textContent = 'Please select an animal from the list.';
        }
    }

    animalSelect.addEventListener('change', async (event) => {
        event.stopPropagation(); // Prevenim propagarea evenimentului
        const selectedAnimal = animalSelect.value; // Obținem valoarea selectată
        const animals = await loadAnimalData(); // Încărcăm datele din JSON
        updateDescription(selectedAnimal, animals); // Actualizăm descrierea
    });

    selectAnimalSection.addEventListener('click', () => {
        console.log('Clicked on the select-animal section!');
    });


    /** 7. Schimbare culoare random text */
    const exploringText = document.getElementById('exploring-text');
    const sailorQuote = document.getElementById('par1');

    function getRandomColor() {
        return `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
    }

    // Schimbă culoarea textului "Let's get exploring" și sincronizează cu citatul
    exploringText.addEventListener('click', () => {
        const randomColor = getRandomColor(); 
        exploringText.style.color = randomColor;
        sailorQuote.style.color = randomColor; 
        console.log(`"Let's get exploring" and quote color changed to: ${randomColor}`);
    });

    /** 8. login/logout */
    document.addEventListener("DOMContentLoaded", () => {
        const authSection = document.getElementById('auth-section');
        const authForm = document.getElementById('auth-form');
        const toggleAuthMode = document.getElementById('toggle-auth-mode');
        const welcomeMessage = document.getElementById('welcome-message');
        const userNameDisplay = document.getElementById('user-name');
        const logoutButton = document.getElementById('logout-button');
        let isRegisterMode = false;
    
        // Verifică dacă există utilizator autentificat
        function checkAuthentication() {
            const authenticatedUser = localStorage.getItem('authenticatedUser');
            if (authenticatedUser) {
                userNameDisplay.textContent = authenticatedUser;
                authSection.style.display = 'none';
                welcomeMessage.style.display = 'block';
            }
        }
    
        // Toggle între Login și Register
        toggleAuthMode.addEventListener('click', () => {
            isRegisterMode = !isRegisterMode;
            if (isRegisterMode) {
                toggleAuthMode.textContent = 'Switch to Login';
                authForm.querySelector("button[type='submit']").textContent = 'Register';
            } else {
                toggleAuthMode.textContent = 'Switch to Register';
                authForm.querySelector("button[type='submit']").textContent = 'Login';
            }
        });
    
        // Gestionare Login/Register
        authForm.addEventListener('submit', (event) => {
            event.preventDefault();
    
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();
    
            if (isRegisterMode) {
                // Validare parolă
                const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&*!]).{8,}$/;
                if (!passwordRegex.test(password)) {
                    alert('Password must be at least 8 characters long, contain one uppercase letter, one number, and one special character.');
                    return;
                }
    
                // Verifică dacă utilizatorul există deja
                const users = JSON.parse(localStorage.getItem('users')) || [];
                const userExists = users.some(user => user.username === username);
    
                if (userExists) {
                    alert('User already exists!');
                } else {
                    // Adaugă utilizatorul în localStorage
                    users.push({ username, password });
                    localStorage.setItem('users', JSON.stringify(users));
                    alert('User registered successfully!');
                    toggleAuthMode.click(); // Revine la Login
                }
            } else {
                // Login utilizator
                const users = JSON.parse(localStorage.getItem('users')) || [];
                const user = users.find(user => user.username === username && user.password === password);
    
                if (user) {
                    alert('Login successful!');
                    localStorage.setItem('authenticatedUser', username);
                    userNameDisplay.textContent = username;
                    authSection.style.display = 'none';
                    welcomeMessage.style.display = 'block';
                } else {
                    alert('Invalid username or password!');
                }
            }
    
            // Curăță inputurile
            document.getElementById('username').value = '';
            document.getElementById('password').value = '';
        });
    
        // Logout
        logoutButton.addEventListener('click', () => {
            localStorage.removeItem('authenticatedUser');
            authSection.style.display = 'block';
            welcomeMessage.style.display = 'none';
        });
    
        // Inițializează verificarea autentificării
        checkAuthentication();
    });
       
    document.addEventListener("DOMContentLoaded", () => {
        const authenticatedUser = localStorage.getItem("authenticatedUser");
        const authSection = document.getElementById("auth-section");
        const welcomeMessage = document.getElementById("welcome-message");
    
        if (authenticatedUser) {
            // Utilizatorul este autentificat - ascunde secțiunea de login și afișează mesajul de bun venit
            authSection.style.display = "none";
            welcomeMessage.style.display = "block";
        } else {
            // Utilizatorul nu este autentificat - afișează secțiunea de login
            authSection.style.display = "block";
            welcomeMessage.style.display = "none";
        }
    });
    
}

// ==== Pagina 2 - Dumbo Octopus ====

if (window.location.pathname.includes('dumbo_octopus.html')) {
    /** 1. Adăugare imagini în galerie (selectare element dupa selector CSS)*/
    const gallery = document.querySelector('#galerie .aranjare_poze');
    if (gallery) {
        const newImage = document.createElement('figure'); 
        newImage.innerHTML = `
            <img src="DO7.jpeg" alt="imagine 7" width="300">
            <figcaption> ~figure 7~ </figcaption>`;
        gallery.appendChild(newImage);
    }

    /** 2. Ascundere tabel cu informații despre specii */
    const tableSection = document.querySelector('#tabel'); 
    const table = tableSection.querySelector('table'); //selectare element dupa tag
    if (tableSection && table) {
        const toggleButton = document.createElement('button');
        toggleButton.textContent = 'Hide/Show Species Table';
        table.parentNode.insertBefore(toggleButton, table);
        toggleButton.addEventListener('click', (event) => {
            const button = event.currentTarget; 
            const table = button.nextElementSibling;
            table.style.display = table.style.display === 'none' ? 'block' : 'none';
        });
    }

    /** 3. Ascundere pagina */
    document.addEventListener("DOMContentLoaded", () => {
        const authenticatedUser = localStorage.getItem("authenticatedUser");
    
        if (!authenticatedUser) {
            alert("You need to log in to access this page.");
            window.location.href = "main.html"; // Redirecționează la pagina principală daca utilizatorul nu este logat
        }
    });
    
}

// ==== Pagina 3 - Sea Angel ====

if (window.location.pathname.includes('sea_angel.html')) {
    /** 1. Fă imaginile să devină "reflective" la hover */
    const seaAngelImages = document.querySelectorAll('#galerie img');
    if (seaAngelImages) {
        seaAngelImages.forEach(img => {
            img.addEventListener('mouseover', (event) => {
                event.target.style.transform = 'scaleY(-1)'; 
            });
            img.addEventListener('mouseout', (event) => {
                event.target.style.transform = ''; 
            });
        });
    }

    /** 2. Adaugă un cronometru în pagină */
    document.addEventListener('DOMContentLoaded', () => {
        const headerSubtitle = document.querySelector('header p');
    
        if (headerSubtitle) {
            const timerContainer = document.createElement('div');
            timerContainer.textContent = '00:00'; 
            timerContainer.style.fontSize = '20px'; 
            timerContainer.style.textAlign = 'center';
            timerContainer.style.marginTop = '10px';

            timerContainer.style.margin = '10px auto';
            timerContainer.style.fontWeight = 'bold';
            timerContainer.style.color = 'white';
            timerContainer.style.backgroundColor = 'rgba(0, 0, 0, 0.7)'; 
            timerContainer.style.borderRadius = '50%'; 
            timerContainer.style.width = '80px'; 
            timerContainer.style.height = '80px'; 
            timerContainer.style.display = 'flex'; 
            timerContainer.style.justifyContent = 'center'; 
            timerContainer.style.alignItems = 'center'; 
            timerContainer.style.marginTop = '10px'; 
    
            headerSubtitle.insertAdjacentElement('afterend', timerContainer);
    
            let seconds = 0;
            setInterval(() => {
                seconds++;
                const minutes = Math.floor(seconds / 60); 
                const displaySeconds = seconds % 60; 
                timerContainer.textContent = `${String(minutes).padStart(2, '0')}:${String(displaySeconds).padStart(2, '0')}`;
            }, 1000);
        } else {
            console.error('Elementul cu textul ~Clade Gymnosomata~ nu a fost găsit.');
        }
    });

    document.addEventListener("DOMContentLoaded", () => {
        const headerSubtitle = document.querySelector('header p');
    
        if (headerSubtitle) {
            function getRandomColor() {
                return `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
            }
    
            // Schimbă culoarea textului la fiecare 10 secunde
            setInterval(() => {
                const randomColor = getRandomColor();
                headerSubtitle.style.color = randomColor;
                console.log(`Clade Gymnosomata color changed to: ${randomColor}`);
            }, 5000); 
        } else {
            console.error('Elementul cu textul ~Clade Gymnosomata~ nu a fost găsit.');
        }
    });
    
    /** 3. Ascundere pagina */
    document.addEventListener("DOMContentLoaded", () => {
        const authenticatedUser = localStorage.getItem("authenticatedUser");
    
        if (!authenticatedUser) {
            alert("You need to log in to access this page.");
            window.location.href = "main.html";
        }
    });
    
}

// ==== Pagina 4 - Leaf Sheep Sea Slug ====

if (window.location.pathname.includes('leaf_sheep_sea_slug.html')) {
    /** 1. Harta interactivă */
    const map = document.querySelector('#harta img');
    if (map) {
        let timeoutId; 

        map.addEventListener('mousemove', (e) => {
            clearTimeout(timeoutId);

            timeoutId = setTimeout(() => {
                const coords = document.createElement('div');
                coords.id = 'coords';
                coords.style.position = 'absolute';
                coords.style.top = `${e.clientY + 10}px`;
                coords.style.left = `${e.clientX + 10}px`;
                coords.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
                coords.style.color = 'white';
                coords.style.padding = '5px';
                coords.style.borderRadius = '5px';
                coords.style.pointerEvents = 'none';
                coords.textContent = `X: ${e.clientX}, Y: ${e.clientY}`;

                document.body.appendChild(coords);

                setTimeout(() => coords.remove(), 1000); //stergere elemente
            }, 500); 
        });

        // Șterge coordonatele dacă mouse-ul părăsește harta
        map.addEventListener('mouseleave', () => {
            clearTimeout(timeoutId);
            const existingCoords = document.getElementById('coords');
            if (existingCoords) {
                existingCoords.remove();
            }
        });
    }

    /** 2. Validarea unui formular ipotetic - regex*/ 
    const form = document.querySelector('#quiz-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const correctAnswers = ['japan', 'okinawa', 'kuroshima', 'taketomi', 'ryukyu islands'];

            const locationInput = document.querySelector('#location').value.trim().toLowerCase(); //metode din clasa String

            const validLocationRegex = /^[a-z\s]+$/;

            if (!validLocationRegex.test(locationInput)) {
                alert('Invalid input! Please use only letters and spaces.');
                return;
            }

            if (correctAnswers.some(answer => locationInput.includes(answer))) { //metode din clasa Array (.some(), .map(), .join())
                const answersList = correctAnswers
                    .map(answer => answer.charAt(0).toUpperCase() + answer.slice(1))
                    .join(', ');
                alert(`Correct! Leaf Sheep can be found in these locations: ${answersList}.`);
            } else {
                alert('Try again! Hint: Think of the East side of Asia.');
            }
        });

    /** 3. SVG - meduza */
    const svgSection = document.createElement('section');
    svgSection.id = 'svg-jellyfish';
    svgSection.style.textAlign = 'center';
    svgSection.style.margin = '20px';

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 200 200');
    svg.setAttribute('width', '200');
    svg.setAttribute('height', '200');
    svg.setAttribute('id', 'jellyfish-svg');

    // Corpul meduzei
    const jellyBody = document.createElementNS(svgNS, 'ellipse');
    jellyBody.setAttribute('cx', '100');
    jellyBody.setAttribute('cy', '80');
    jellyBody.setAttribute('rx', '60');
    jellyBody.setAttribute('ry', '40');
    jellyBody.setAttribute('fill', '#87CEEB');

    // Tentaculele meduzei
    const tentacles = [];
    for (let i = 0; i < 5; i++) {
        const startX = 65 + i * 20; 
        const tentacle = document.createElementNS(svgNS, 'path');
        tentacle.setAttribute('d', `M${startX},120 C${startX - 10},160 ${startX + 10},160 ${startX},200`);
        tentacle.setAttribute('stroke', '#4682B4');
        tentacle.setAttribute('stroke-width', '3');
        tentacle.setAttribute('fill', 'none');
        tentacles.push(tentacle);
        svg.appendChild(tentacle);
    }

    // Adaugă corpul în SVG
    svg.appendChild(jellyBody);

    // Adaugă SVG-ul în secțiune
    svgSection.appendChild(svg);

    const footer = document.querySelector('footer');
    if (footer) {
        footer.parentNode.insertBefore(svgSection, footer);
    }

    // Animație pentru tentacule
    let direction = 1;
    setInterval(() => {
        tentacles.forEach((tentacle, index) => {
            const offset = direction * (index % 2 === 0 ? 5 : -5);
            const startX = 65 + index * 20; 
            tentacle.setAttribute('d', `M${startX},120 C${startX - 10 + offset},160 ${startX + 10 + offset},160 ${startX},200`);
        });
        direction *= -1;
    }, 500); 
}

    /** 4. Zona text */
    const feedbackForm = document.getElementById('feedback-form');
    const feedbackTextarea = document.getElementById('feedback');
    const feedbackDisplay = document.getElementById('submitted-feedback');

    feedbackForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const feedback = feedbackTextarea.value.trim();
        if (feedback) {
            feedbackDisplay.textContent = `Thank you for your feedback: "${feedback}"`;
            feedbackTextarea.value = '';
        } else {
            feedbackDisplay.textContent = 'Please enter your feedback before submitting!';
        }
    });

    /** 5. Ascundere pagina */
    document.addEventListener("DOMContentLoaded", () => {
        const authenticatedUser = localStorage.getItem("authenticatedUser");
    
        if (!authenticatedUser) {
            alert("You need to log in to access this page.");
            window.location.href = "main.html";
        }
    });

}

// ==== Animația cu bule pe Canvas (Toate paginile) ====

// Creează și adaugă elementul Canvas pe pagină
const canvas = document.createElement('canvas');
canvas.style.position = 'fixed';
canvas.style.top = '0';
canvas.style.left = '0';
canvas.style.width = '100vw';
canvas.style.height = '100vh';
canvas.style.zIndex = '-1';
document.body.appendChild(canvas);

const ctx = canvas.getContext('2d');

// Funcție pentru a ajusta dimensiunea canvas-ului
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas(); 
window.addEventListener('resize', resizeCanvas);

const bubbles = [];

// Funcție pentru generarea bulelor
function createBubble() {
    const bubble = {
        x: Math.random() * canvas.width, 
        y: canvas.height + 50,          
        radius: Math.random() * 20 + 10, 
        speed: Math.random() * 2 + 1,    
        color: `rgba(173, 216, 230, ${Math.random() * 0.5 + 0.5})`
    };
    bubbles.push(bubble);
}

// Funcție pentru desenarea unei bule
function drawBubble(bubble) {
    ctx.beginPath();
    ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
    ctx.fillStyle = bubble.color;
    ctx.fill();
}

// Funcție pentru actualizarea poziției bulelor
function updateBubbles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); 

    // Iterează prin bule și le actualizează poziția
    for (let i = bubbles.length - 1; i >= 0; i--) {
        const bubble = bubbles[i];
        bubble.y -= bubble.speed; // Mută bula în sus
        drawBubble(bubble); // Redesenare

        // Șterge bulele care au ieșit din canvas
        if (bubble.y + bubble.radius < 0) {
            bubbles.splice(i, 1);
        }
    }

    // Adaugă bule noi în mod constant
    if (Math.random() < 0.05) {
        createBubble();
    }

    requestAnimationFrame(updateBubbles);
}

updateBubbles();