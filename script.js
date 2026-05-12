document.addEventListener('DOMContentLoaded', () => {
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const instruction = document.getElementById('instruction');
    const letterModal = document.getElementById('letter-modal');
    const typedMessage = document.getElementById('typed-message');
    const title = document.querySelector('.title');
    const signature = document.querySelector('.signature');
    const audio = document.getElementById('bg-music');
    const particlesContainer = document.getElementById('particles');

    // Aquí puedes cambiar el mensaje que quieres dedicar
    const message = "Y bueno,  después de tanto me digne a hacerte algo lindo para vos, que me das cosas lindas todos los días, como tu amor, tu sonrisa, tu tan gran corazón que tenes, tu compresión hacia mi, tu paz cuando te peleo o me enojo solo, tu esperanza en mi, tu fe hacia mi sabiendo que aveces me cuesta tanto confiar en mi, y si ya vamos a hablar de las tantas cosas que me gustan de vos puedo nombrar también tu pelo, tu forma de ser, tu amabilidad hacia todos, como nunca queres excluir ni hacer sentir mal a nadie, como sos tan competitiva, como haces siempre para poder resolver y hacer todo lo que te propones, tu sentido del humor, tus chistes que aunque  muchas veces son malos, me hacen un muy mejor día.\n\nY aunque últimamente hablamos menos de lo que nos gustaría, seguimos teniendo esa relación que no la rompe nadie, porque lo nuestro ya no solo es  amor de adolescentes, es amor verdadero y lo se por la clase de casi pareja que somos, porque me demostras todo, y con todo me refiero a ese amor que me das todos los días aunque muchas veces te canse, pero bueno\n\nY se que la primera vez hice las cosas muy mal  y aunque no puedo arreglar nada, quiero hacer todo bien ahora, porque te amo con todo lo que soy y hasta lo que todavía no soy, y lo sabes porque siempre trato de recordártelo todos los días como vos a mi, y aunque ya no se que mas decir porque sabes que no soy muy bueno con las palabras te dejo unos recuerdos nuestros para que veas las cosas tan lindas que hicimos juntos en tanto tiempo que nos conocemos mi amor";

    let isOpened = false;

    // Generar partículas de fondo
    function createParticles() {
        // Reducimos un poco la cantidad en móviles para mejor rendimiento
        const particleCount = window.innerWidth < 600 ? 20 : 40;

        for (let i = 0; i < particleCount; i++) {
            let particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random properties
            let size = Math.random() * 6 + 2; // 2px to 8px
            let left = Math.random() * 100; // 0% to 100%
            let duration = Math.random() * 8 + 6; // 6s to 14s
            let delay = Math.random() * 5; // 0s to 5s

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${left}%`;
            particle.style.bottom = `-10px`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay = `${delay}s`;

            particlesContainer.appendChild(particle);
        }
    }

    createParticles();

    // Intentar reproducir audio al más mínimo movimiento
    let hasInteracted = false;
    const startAudio = () => {
        if(hasInteracted) return;
        hasInteracted = true;
        audio.volume = 0.4;
        audio.currentTime = 0; // Forzar inicio desde 0:00
        audio.play().then(() => {
            const playBtn = document.getElementById('play-pause-btn');
            const vinyl = document.getElementById('vinyl-record');
            if(playBtn) playBtn.innerText = '⏸️';
            if(vinyl) vinyl.classList.add('playing');
        }).catch(e => console.log("Reproducción automática bloqueada por el navegador."));
        
        ['click', 'touchstart', 'mousemove', 'keydown', 'scroll'].forEach(evt => {
            window.removeEventListener(evt, startAudio);
        });
    };

    ['click', 'touchstart', 'mousemove', 'keydown', 'scroll'].forEach(evt => {
        window.addEventListener(evt, startAudio, { once: true });
    });

    // Efecto de máquina de escribir
    function typeWriter(text, element, speed = 40) {
        let i = 0;
        element.innerHTML = ''; // Limpiar el contenido actual
        
        // Crear elementos para texto y cursor
        const textNode = document.createElement('span');
        const cursorNode = document.createElement('span');
        cursorNode.classList.add('cursor');
        
        element.appendChild(textNode);
        element.appendChild(cursorNode);

        function type() {
            if (i < text.length) {
                // Manejar saltos de línea
                if (text.charAt(i) === '\n') {
                    textNode.innerHTML += '<br>';
                } else {
                    textNode.innerHTML += text.charAt(i);
                }
                i++;
                
                // Variación aleatoria de velocidad para parecer más humano
                let currentSpeed = speed + (Math.random() * 10 - 5);
                
                // Pausas largas en las comas o puntos
                if(text.charAt(i-1) === '.' || text.charAt(i-1) === ',') {
                    currentSpeed += 150;
                }

                setTimeout(type, currentSpeed);
            } else {
                // Termina de escribir
                cursorNode.style.animation = 'blink 1s infinite';
                
                // Mostrar firma y botones suavemente
                setTimeout(() => {
                    signature.style.transition = "opacity 2.5s ease";
                    signature.style.opacity = 1;
                    
                    setTimeout(() => {
                        const triggers = document.getElementById('triggers-container');
                        if(triggers) triggers.classList.add('visible');
                        
                        // Habilitar scroll y mostrar flecha
                        setTimeout(() => {
                            const scrollIndicator = document.getElementById('scroll-indicator');
                            if(scrollIndicator) scrollIndicator.classList.add('visible');
                            document.body.style.overflowY = 'auto'; // Unlock scroll
                        }, 2000);
                    }, 1000);
                }, 500);
            }
        }
        
        type();
    }

    envelopeWrapper.addEventListener('click', () => {
        if (isOpened) return;
        isOpened = true;

        // Intentar reproducir la música de fondo
        audio.volume = 0.4;
        if (audio.paused) audio.currentTime = 0;
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.catch(e => console.log("La reproducción automática de audio fue bloqueada por el navegador."));
        }

        // Animación de ocultar texto inicial
        instruction.style.transform = "translateY(-20px)";
        instruction.style.opacity = 0;
        
        // Añadir clase para abrir el sobre (animación 3D)
        envelopeWrapper.classList.add('open');

        // Secuencia de tiempos para la transición al Glass Modal
        setTimeout(() => {
            // El sobre se desvanece
            envelopeWrapper.classList.add('fade-out');
            
            // Aparece el modal de la carta (Glassmorphism)
            setTimeout(() => {
                letterModal.classList.add('visible');

                // Aparece el título suavemente
                title.style.transition = "opacity 2s ease 0.5s";
                title.style.opacity = 1;
                
                // Comienza a escribir el mensaje después de que la tarjeta se asienta
                setTimeout(() => {
                    typeWriter(message, typedMessage, 30);
                }, 1500);

            }, 800); // Retraso después de ocultar el sobre

        }, 1500); // Tiempo que tarda el sobre en abrirse y mostrar la carta interior
    });

    // Lógica para las ventanitas arrastrables
    const btns = document.querySelectorAll('.glass-btn');
    const ventanitas = document.querySelectorAll('.ventanita');
    
    // Posiciones iniciales variadas
    const positions = [
        { top: '15%', left: '10%' },
        { top: '50%', left: '60%' },
        { top: '20%', left: '65%' }
    ];

    btns.forEach((btn, index) => {
        btn.addEventListener('click', (e) => {
            const windowId = btn.getAttribute('data-window');
            const ventanita = document.getElementById(windowId);
            
            // Si no está abierta, posicionarla y abrirla
            if (!ventanita.classList.contains('open')) {
                // Solo asignar posición si es desktop, en móvil se centra por CSS
                if (window.innerWidth > 600) {
                    ventanita.style.top = positions[index].top;
                    ventanita.style.left = positions[index].left;
                }
                
                // Traer al frente
                ventanitas.forEach(v => v.style.zIndex = 30);
                ventanita.style.zIndex = 31;
                
                ventanita.classList.add('open');
            }
        });
    });

    // Cerrar ventanitas
    document.querySelectorAll('.close-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.ventanita').classList.remove('open');
        });
    });

    // Hacer ventanitas arrastrables
    ventanitas.forEach(makeDraggable);

    function makeDraggable(element) {
        const header = element.querySelector('.window-header');
        let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
        
        // Touch events for mobile
        header.addEventListener('touchstart', dragStart, {passive: false});
        // Mouse events for desktop
        header.addEventListener('mousedown', dragStart);

        function dragStart(e) {
            e.preventDefault(); // Previene comportamientos default como scrolling
            
            // Traer al frente al hacer clic
            ventanitas.forEach(v => v.style.zIndex = 30);
            element.style.zIndex = 31;

            if (e.type === 'touchstart') {
                pos3 = e.touches[0].clientX;
                pos4 = e.touches[0].clientY;
                document.addEventListener('touchend', dragEnd);
                document.addEventListener('touchmove', dragAction, {passive: false});
            } else {
                pos3 = e.clientX;
                pos4 = e.clientY;
                document.addEventListener('mouseup', dragEnd);
                document.addEventListener('mousemove', dragAction);
            }
        }

        function dragAction(e) {
            e.preventDefault();
            
            let clientX, clientY;
            if (e.type === 'touchmove') {
                clientX = e.touches[0].clientX;
                clientY = e.touches[0].clientY;
            } else {
                clientX = e.clientX;
                clientY = e.clientY;
            }

            pos1 = pos3 - clientX;
            pos2 = pos4 - clientY;
            pos3 = clientX;
            pos4 = clientY;
            
            element.style.top = (element.offsetTop - pos2) + "px";
            element.style.left = (element.offsetLeft - pos1) + "px";
        }

        function dragEnd() {
            document.removeEventListener('mouseup', dragEnd);
            document.removeEventListener('mousemove', dragAction);
            document.removeEventListener('touchend', dragEnd);
            document.removeEventListener('touchmove', dragAction);
        }
    }

    // Scroll Reveal Animaciones
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Si es la sección del contador, animamos los números
                if (entry.target.id === 'counter-section' && !entry.target.classList.contains('counted')) {
                    entry.target.classList.add('counted');
                    startCounter();
                }
            }
        });
    }, {
        threshold: 0.2 // Se dispara cuando el 20% de la sección es visible
    });

    document.querySelectorAll('.hidden-section').forEach(section => {
        observer.observe(section);
    });

    // Función del contador animado
    function startCounter() {
        const counterElement = document.getElementById('days-counter');
        const targetDate = new Date("2023-01-01"); // Fecha de ejemplo
        const today = new Date();
        const diffTime = Math.abs(today - targetDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
        
        let count = 0;
        const duration = 2000; // 2 segundos
        const increment = diffDays / (duration / 16);

        const updateCounter = () => {
            count += increment;
            if (count < diffDays) {
                counterElement.innerText = Math.floor(count);
                requestAnimationFrame(updateCounter);
            } else {
                counterElement.innerText = diffDays;
            }
        };
        updateCounter();
    }

    // --- 1. Music Player Logic ---
    const playPauseBtn = document.getElementById('play-pause-btn');
    const vinylRecord = document.getElementById('vinyl-record');
    
    if(playPauseBtn) {
        playPauseBtn.addEventListener('click', () => {
            if (audio.paused) {
                audio.play();
                playPauseBtn.innerText = '⏸️';
                vinylRecord.classList.add('playing');
            } else {
                audio.pause();
                playPauseBtn.innerText = '▶️';
                vinylRecord.classList.remove('playing');
            }
        });

        // Sync vinyl with initial auto-play attempt from envelope click
        audio.addEventListener('play', () => {
            playPauseBtn.innerText = '⏸️';
            vinylRecord.classList.add('playing');
        });
    }

    // --- 2. Voice Memo Logic ---
    const voiceBtn = document.getElementById('voice-memo-btn');
    const voiceAudio = document.getElementById('voice-audio');
    const waveforms = document.getElementById('waveforms');

    if(voiceBtn) {
        voiceBtn.addEventListener('click', () => {
            if (voiceAudio.paused) {
                // Pause background music to hear voice memo
                audio.pause(); 
                voiceAudio.play();
                waveforms.classList.add('playing');
                voiceBtn.querySelector('span').innerText = '⏸️ Pausar';
            } else {
                voiceAudio.pause();
                waveforms.classList.remove('playing');
                voiceBtn.querySelector('span').innerText = '▶️ Nota de Voz';
            }
        });

        voiceAudio.addEventListener('ended', () => {
            waveforms.classList.remove('playing');
            voiceBtn.querySelector('span').innerText = '▶️ Nota de Voz';
            // Resume bg music
            audio.play();
        });
    }

    // --- 3. Open When Envelopes ---
    const miniEnvelopes = document.querySelectorAll('.mini-envelope');
    const openWhenModal = document.getElementById('open-when-modal');
    const openWhenText = document.getElementById('open-when-text');
    const closeOpenWhen = document.getElementById('close-open-when');

    miniEnvelopes.forEach(env => {
        env.addEventListener('click', () => {
            const msg = env.getAttribute('data-message');
            openWhenText.innerText = msg;
            openWhenModal.classList.add('visible');
        });
    });

    if(closeOpenWhen) {
        closeOpenWhen.addEventListener('click', () => {
            openWhenModal.classList.remove('visible');
        });
    }

    // --- 4. Star Map Logic ---
    const canvas = document.getElementById('starmap-canvas');
    if(canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.parentElement.clientWidth;
        let height = 400; // fixed height based on CSS
        canvas.width = width;
        canvas.height = height;

        const stars = [];
        const numStars = 100;
        let mouse = { x: null, y: null };

        for(let i=0; i<numStars; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 1.5 + 0.5,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5
            });
        }

        canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        });
        canvas.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        function drawStars() {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = '#fff';
            
            stars.forEach(star => {
                star.x += star.vx;
                star.y += star.vy;
                
                if(star.x < 0 || star.x > width) star.vx *= -1;
                if(star.y < 0 || star.y > height) star.vy *= -1;

                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fill();

                // Connect to mouse
                if(mouse.x != null) {
                    let dx = mouse.x - star.x;
                    let dy = mouse.y - star.y;
                    let distance = Math.sqrt(dx*dx + dy*dy);
                    if(distance < 100) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(255, 77, 109, ${1 - distance/100})`;
                        ctx.lineWidth = 1;
                        ctx.moveTo(star.x, star.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.stroke();
                    }
                }
            });
            requestAnimationFrame(drawStars);
        }
        drawStars();

        window.addEventListener('resize', () => {
            if(!canvas.parentElement) return;
            width = canvas.parentElement.clientWidth;
            canvas.width = width;
        });
    }

    // --- 5. Digital Lock ---
    const unlockBtn = document.getElementById('unlock-btn');
    const pwdInput = document.getElementById('password-input');
    const lockError = document.getElementById('lock-error');
    const lockContainer = document.getElementById('lock-container');
    const secretQuestion = document.getElementById('secret-question-container');

    if(unlockBtn) {
        unlockBtn.addEventListener('click', () => {
            if(pwdInput.value === '1234') {
                lockContainer.classList.add('hidden-element');
                secretQuestion.classList.remove('hidden-element');
            } else {
                lockError.style.opacity = 1;
                setTimeout(() => lockError.style.opacity = 0, 2000);
            }
        });
    }

    // --- 6. Escaping Button & Confetti ---
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');

    if(noBtn) {
        const moveNoButton = () => {
            const container = secretQuestion;
            const containerRect = container.getBoundingClientRect();
            const btnRect = noBtn.getBoundingClientRect();
            
            const maxX = containerRect.width - btnRect.width;
            const maxY = 150; 
            
            const randomX = Math.random() * maxX - (maxX/2);
            const randomY = (Math.random() * maxY) - 50;
            
            noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
        };

        noBtn.addEventListener('mouseover', moveNoButton);
        noBtn.addEventListener('touchstart', moveNoButton, {passive: true});
    }

    if(yesBtn) {
        yesBtn.addEventListener('click', () => {
            createConfetti();
            yesBtn.innerText = "¡Sabía que dirías que sí! ❤️";
            if(noBtn) noBtn.style.display = 'none';
        });
    }

    function createConfetti() {
        for(let i=0; i<100; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = -10 + 'px';
            confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            
            document.body.appendChild(confetti);

            const animation = confetti.animate([
                { transform: `translate3d(0,0,0) rotate(0deg)`, opacity: 1 },
                { transform: `translate3d(${Math.random()*200 - 100}px, 100vh, 0) rotate(${Math.random()*720}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 2000 + 1000,
                easing: 'cubic-bezier(.37,0,.63,1)'
            });

            animation.onfinish = () => confetti.remove();
        }
    }
});
