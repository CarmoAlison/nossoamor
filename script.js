document.addEventListener('DOMContentLoaded', function () {
    // Datas importantes
    const dataConhecimento = new Date('2022-06-28T00:00:00');
    const dataNamoro = new Date('2025-08-08T00:00:00');

    // Elementos dos timers
    const conhecimentoDias = document.getElementById('conhecimento-dias');
    const conhecimentoHoras = document.getElementById('conhecimento-horas');
    const conhecimentoMinutos = document.getElementById('conhecimento-minutos');
    const conhecimentoSegundos = document.getElementById('conhecimento-segundos');

    const namoroDias = document.getElementById('namoro-dias');
    const namoroHoras = document.getElementById('namoro-horas');
    const namoroMinutos = document.getElementById('namoro-minutos');
    const namoroSegundos = document.getElementById('namoro-segundos');

    // Elementos de música
    const musicToggle = document.getElementById('music-toggle');
    const backgroundMusic = document.getElementById('background-music');
    let musicPlaying = false;

    // Função para atualizar os timers
    function updateTimers() {
        const agora = new Date();

        // Timer desde que se conheceram
        let diffConhecimento = agora - dataConhecimento;
        updateDisplay(diffConhecimento, conhecimentoDias, conhecimentoHoras, conhecimentoMinutos, conhecimentoSegundos);

        // Timer do namoro
        let diffNamoro;
        if (agora >= dataNamoro) {
            // Se já começaram a namorar
            diffNamoro = agora - dataNamoro;
        } else {
            // Se ainda não começaram a namorar (mostrar contagem regressiva)
            diffNamoro = dataNamoro - agora;
        }
        updateDisplay(diffNamoro, namoroDias, namoroHoras, namoroMinutos, namoroSegundos, agora < dataNamoro);
    }

    function updateDisplay(diff, diasEl, horasEl, minutosEl, segundosEl, isCountdown = false) {
        // Calcular dias, horas, minutos e segundos
        const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((diff % (1000 * 60)) / 1000);

        // Atualizar os elementos
        diasEl.textContent = isCountdown ? `-${dias}` : dias;
        horasEl.textContent = horas.toString().padStart(2, '0');
        minutosEl.textContent = minutos.toString().padStart(2, '0');
        segundosEl.textContent = segundos.toString().padStart(2, '0');
    }

    // Atualizar os timers a cada segundo
    setInterval(updateTimers, 1000);
    updateTimers(); // Chamar imediatamente para evitar atraso inicial

    // Criar corações flutuantes
    function createHearts() {
        const heartsContainer = document.getElementById('hearts');
        const heartCount = 40;

        for (let i = 0; i < heartCount; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart');

            // Posição aleatória
            const left = Math.random() * 100;
            heart.style.left = `${left}vw`;

            // Tamanho aleatório
            const size = Math.random() * 20 + 10;
            heart.style.width = `${size}px`;
            heart.style.height = `${size}px`;

            // Duração e atraso aleatórios
            const duration = Math.random() * 6 + 4;
            const delay = Math.random() * 5;

            heart.style.animation = `fall ${duration}s linear infinite`;
            heart.style.animationDelay = `${delay}s`;

            // Cor aleatória
            const hue = Math.random() * 360;
            heart.style.background = `linear-gradient(45deg, hsl(${hue}, 100%, 60%), hsl(${(hue + 40) % 360}, 100%, 60%))`;
            heart.style.setProperty('--hue', hue);

            heartsContainer.appendChild(heart);
        }
    }

    // Criar ícones flutuantes
    function createFloatingIcons() {
        const iconsContainer = document.getElementById('floating-icons');
        const icons = ['❤️',   '💝'];
        const iconCount = 15;

        for (let i = 0; i < iconCount; i++) {
            const icon = document.createElement('div');
            icon.classList.add('floating-icon');
            icon.textContent = icons[Math.floor(Math.random() * icons.length)];

            // Posição aleatória
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            icon.style.left = `${left}%`;
            icon.style.top = `${top}%`;

            // Duração e atraso aleatórios
            const duration = Math.random() * 25 + 25;
            const delay = Math.random() * 5;

            icon.style.animation = `floatAround ${duration}s linear infinite`;
            icon.style.animationDelay = `${delay}s`;

            // Tamanho aleatório
            const size = Math.random() * 10 + 20;
            icon.style.fontSize = `${size}px`;

            iconsContainer.appendChild(icon);
        }
    }

    // Criar partículas de fundo
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        const particleCount = 100;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');

            // Posição aleatória
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            particle.style.left = `${left}%`;
            particle.style.top = `${top}%`;

            // Tamanho aleatório
            const size = Math.random() * 3 + 1;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            // Duração e atraso aleatórios
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 5;

            particle.style.animation = `particleFloat ${duration}s linear infinite`;
            particle.style.animationDelay = `${delay}s`;

            // Opacidade aleatória
            const opacity = Math.random() * 0.5 + 0.1;
            particle.style.opacity = opacity;

            particlesContainer.appendChild(particle);
        }
    }

    // Controle de música
    musicToggle.addEventListener('click', function () {
        if (musicPlaying) {
            backgroundMusic.pause();
            musicToggle.innerHTML = '<i class="fas fa-music"></i>';
            musicToggle.style.background = 'rgba(60, 0, 100, 0.7)';
        } else {
            backgroundMusic.play();
            musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
            musicToggle.style.background = 'rgba(100, 0, 160, 0.8)';
        }
        musicPlaying = !musicPlaying;
    });

    // Criar fogos de artifício ocasionais
    function createFireworks() {
        const fireworksContainer = document.getElementById('fireworks');
        setInterval(() => {
            if (Math.random() > 0.7) { // Apenas 30% das vezes
                const firework = document.createElement('div');
                firework.classList.add('firework');

                const left = Math.random() * 80 + 10; // Entre 10% e 90%
                firework.style.left = `${left}%`;

                const colors = ['#ff2df7', '#6a11cb', '#2575fc', '#00cec9'];
                firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

                const animationDuration = Math.random() * 2 + 2;
                firework.style.animation = `firework ${animationDuration}s ease-out forwards`;

                fireworksContainer.appendChild(firework);

                // Remover após a animação
                setTimeout(() => {
                    firework.remove();
                }, animationDuration * 1000);
            }
        }, 3000);
    }

    createHearts();
    createFloatingIcons();
    createParticles();
    createFireworks();
});