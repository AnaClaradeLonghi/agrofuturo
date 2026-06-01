document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Animação dos Contadores (Contagem Progressiva)
    const counters = document.querySelectorAll('.counter-number');
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000; // Tempo da animação em milissegundos
        const increment = target / (duration / 16); // Aprox. 60 FPS

        const updateCount = () => {
            const current = +counter.innerText.replace('.', '');
            if (current < target) {
                counter.innerText = Math.ceil(current + increment).toLocaleString('pt-BR');
                setTimeout(updateCount, 16);
            } else {
                counter.innerText = target.toLocaleString('pt-BR');
            }
        };
        updateCount();
    });

    // 2. Animação dos Elementos Visuais com GSAP (Flutuação Aleatória)
    if (typeof gsap !== "undefined") {
        // Flutuação do Drone
        gsap.to("#drone-visual", {
            y: -15,
            rotation: 3,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // Flutuação do Painel Solar
        gsap.to("#painel-visual", {
            y: 10,