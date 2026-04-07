// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    // --------------------------------------------------------
    // 1. Preloader
    // --------------------------------------------------------
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
            // Trigger home animations here
            document.querySelector('.hero-content').classList.add('active');
        }, 800); // Small delay to let user see the cool loader
    });

    // --------------------------------------------------------
    // 2. Custom Cursor
    // --------------------------------------------------------
    const cursorDot = document.getElementById('cursor-dot');
    const cursorGlow = document.getElementById('cursor-glow');

    // Only enable custom cursor on non-touch devices
    if (window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            // Use requestAnimationFrame for smoother performance
            requestAnimationFrame(() => {
                cursorDot.style.left = `${e.clientX}px`;
                cursorDot.style.top = `${e.clientY}px`;
                
                // Add slight delay to glow for cool effect
                cursorGlow.style.left = `${e.clientX}px`;
                cursorGlow.style.top = `${e.clientY}px`;
            });
        });

        // Add hover effect to interactive elements
        const interactives = document.querySelectorAll('a, button, input, textarea, .project-card, .skill-tag, .social-btn');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    } else {
        // Hide custom cursors on mobile/touch
        cursorDot.style.display = 'none';
        cursorGlow.style.display = 'none';
        
        // Make standard cursor visible again
        document.documentElement.style.cursor = 'auto';
        const allElements = document.querySelectorAll('*');
        allElements.forEach(el => el.style.cursor = 'auto');
    }

    // --------------------------------------------------------
    // 3. Scroll Progress Indicator
    // --------------------------------------------------------
    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPosition = window.scrollY;
        const progressPercent = (scrollPosition / totalHeight) * 100;
        scrollProgress.style.width = `${progressPercent}%`;
    });

    // --------------------------------------------------------
    // 4. Sticky Navbar & Mobile Menu
    // --------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // --------------------------------------------------------
    // 5. Typing Text Effect
    // --------------------------------------------------------
    const typingText = document.getElementById('typing-text');
    const words = [
        "Python Fullstack Angular Developer",
        "Frontend Angular Developer",
        "Python Backend Developer",
        "Full Stack Web Engineer",
        "UI/UX Enthusiast"
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;
    
    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = 50;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 100;
        }
        
        // If word is completely typed
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingDelay = 2000; // Pause at end of word
        } 
        // If word is completely deleted
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingDelay = 500; // Pause before starting new word
        }
        
        setTimeout(typeEffect, typingDelay);
    }
    
    // Start typing effect slightly after load
    setTimeout(typeEffect, 1500);

    // --------------------------------------------------------
    // 6. Scroll Reveal Animations
    // --------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Trigger stats counter slightly after reveal
                if (entry.target.querySelector('.counter')) {
                    setTimeout(() => startCounters(entry.target), 300);
                }
                observer.unobserve(entry.target); // Optional: only animate once
            }
        });
    };
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    revealElements.forEach(el => revealObserver.observe(el));

    // --------------------------------------------------------
    // 7. Animated Stats Counter
    // --------------------------------------------------------
    function startCounters(container) {
        const counters = container.querySelectorAll('.counter');
        const speed = 200; // Lower is slower
        
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const inc = target / speed;
            let current = 0;
            
            const updateCount = () => {
                current += inc;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    // Use requestAnimationFrame for smooth counting
                    requestAnimationFrame(updateCount);
                } else {
                    counter.innerText = target;
                }
            };
            
            updateCount();
        });
    }

    // --------------------------------------------------------
    // 8. Three.js Background Particle Universe Effect
    // --------------------------------------------------------
    function initThreeJS() {
        const canvas = document.getElementById('bg-canvas');
        if (!canvas) return;

        const scene = new THREE.Scene();
        // Set fog for depth illusion
        scene.fog = new THREE.FogExp2(0x050814, 0.002);

        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 2000);
        camera.position.z = 1000;

        const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setSize(window.innerWidth, window.innerHeight);

        // Group for particles
        const particles = new THREE.Group();
        scene.add(particles);
        
        // Geometry for stars/particles
        const geometry = new THREE.BufferGeometry();
        const particlesCount = 1500;
        
        const posArray = new Float32Array(particlesCount * 3);
        const colorsArray = new Float32Array(particlesCount * 3);
        
        const color1 = new THREE.Color(0x3b82f6); // Blue
        const color2 = new THREE.Color(0x8b5cf6); // Purple
        const color3 = new THREE.Color(0x06b6d4); // Cyan
        
        for(let i = 0; i < particlesCount * 3; i+=3) {
            // Spread particles over wide area
            posArray[i] = (Math.random() - 0.5) * 3000;     // x
            posArray[i+1] = (Math.random() - 0.5) * 3000;   // y
            posArray[i+2] = (Math.random() - 0.5) * 2000;   // z
            
            // Randomly assign one of the 3 theme colors
            const randomColor = Math.random();
            let c;
            if (randomColor < 0.33) c = color1;
            else if (randomColor < 0.66) c = color2;
            else c = color3;
            
            colorsArray[i] = c.r;
            colorsArray[i+1] = c.g;
            colorsArray[i+2] = c.b;
        }
        
        geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colorsArray, 3));
        
        // Material with glow effect
        const material = new THREE.PointsMaterial({
            size: 4,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });
        
        const pointsMesh = new THREE.Points(geometry, material);
        particles.add(pointsMesh);

        // Lines connecting particles (Networking effect)
        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0x3b82f6,
            transparent: true,
            opacity: 0.05
        });
        
        // Draw some connecting lines for a "tech" feel
        const lineGeometry = new THREE.BufferGeometry();
        const linePositions = [];
        // Just take the first 150 particles and connect them
        for (let i = 0; i < 150; i++) {
            const i3 = i * 3;
            linePositions.push(
                posArray[i3], posArray[i3+1], posArray[i3+2],
                posArray[i3+3] || posArray[0], posArray[i3+4] || posArray[1], posArray[i3+5] || posArray[2]
            );
        }
        lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
        const linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
        particles.add(linesMesh);

        // Mouse interaction
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;

        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;

        document.addEventListener('mousemove', (event) => {
            mouseX = (event.clientX - windowHalfX);
            mouseY = (event.clientY - windowHalfY);
        });

        // Animation Loop
        const clock = new THREE.Clock();

        const animate = () => {
            requestAnimationFrame(animate);
            
            const elapsedTime = clock.getElapsedTime();

            targetX = mouseX * 0.001;
            targetY = mouseY * 0.001;
            
            // Smooth follow mouse
            particles.rotation.x += 0.05 * (targetY - particles.rotation.x);
            particles.rotation.y += 0.05 * (targetX - particles.rotation.y);
            
            // Natural slow rotation (anti-gravity feel)
            particles.rotation.z += 0.0005;
            pointsMesh.rotation.y = elapsedTime * 0.05;

            // Optional: slight wave motion to particles
            const positions = pointsMesh.geometry.attributes.position.array;
            for(let i = 0; i < particlesCount; i++) {
                const i3 = i * 3;
                positions[i3+1] += Math.sin(elapsedTime + positions[i3]) * 0.1;
            }
            pointsMesh.geometry.attributes.position.needsUpdate = true;
            
            // Parallax scroll effect
            camera.position.y = -window.scrollY * 0.5;

            renderer.render(scene, camera);
        };

        animate();

        // Responsive Resizing
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    // Call ThreeJS Init if THREE is loaded
    if (typeof THREE !== 'undefined') {
        initThreeJS();
    } else {
        // Fallback or retry
        setTimeout(() => {
            if (typeof THREE !== 'undefined') initThreeJS();
        }, 1000);
    }
});
