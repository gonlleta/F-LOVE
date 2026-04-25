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
    const message = "Desde el primer instante en que nuestros caminos se cruzaron, supe que mi vida no volvería a ser la misma. \n\nEres la luz que ilumina mis días más oscuros y la melodía que da ritmo a mi corazón. Cada momento a tu lado es un regalo, y quería crear este pequeño espacio en el universo digital solo para recordarte lo infinitamente especial que eres para mí.\n\nTe amo más de lo que cualquier palabra puede expresar. 💖";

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
                let currentSpeed = speed + (Math.random() * 30 - 15);
                
                // Pausas largas en las comas o puntos
                if(text.charAt(i-1) === '.' || text.charAt(i-1) === ',') {
                    currentSpeed += 300;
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
                    typeWriter(message, typedMessage, 50);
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
});
