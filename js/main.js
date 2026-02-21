// Instituto ProjetosBSBJJ - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('button[class*="md:hidden"]');
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'hidden md:hidden bg-white shadow-lg absolute top-16 left-0 right-0 z-40';
    mobileMenu.innerHTML = `
        <div class="px-4 py-4 space-y-4">
            <a href="#home" class="block text-gray-700 hover:text-blue-600 font-medium">Início</a>
            <a href="#about" class="block text-gray-700 hover:text-blue-600 font-medium">Sobre</a>
            <a href="#impact" class="block text-gray-700 hover:text-blue-600 font-medium">Impacto</a>
            <a href="#testimonials" class="block text-gray-700 hover:text-blue-600 font-medium">Depoimentos</a>
            <a href="#agenda" class="block text-gray-700 hover:text-blue-600 font-medium">Agenda</a>
            <a href="transparencia.html" class="block text-gray-700 hover:text-blue-600 font-medium">Transparência</a>
            <a href="#contact" class="block text-gray-700 hover:text-blue-600 font-medium">Contato</a>
        </div>
    `;
    
    if (mobileMenuBtn) {
        mobileMenuBtn.parentNode.insertBefore(mobileMenu, mobileMenuBtn.nextSibling);
        
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });

        // Close mobile menu when clicking on links
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // Counter animation for impact numbers
    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    if (current > target) current = target;
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    }

    // Intersection Observer for counter animation
    const impactSection = document.querySelector('#impact');
    if (impactSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });
        
        observer.observe(impactSection);
    }

    // Add parallax effect to hero section
    const heroSection = document.querySelector('#home');
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroSection.style.transform = `translateY(${rate}px)`;
        });
    }

    // Animate elements on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.card-hover');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initialize cards as invisible for scroll animation
    const cards = document.querySelectorAll('.card-hover');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'all 0.6s ease';
    });

    // Listen for scroll events
    window.addEventListener('scroll', animateOnScroll);
    
    // Trigger animation on load
    animateOnScroll();

    // Button interactions
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const buttonText = this.textContent.trim();
            
            switch(buttonText) {
                case 'Conheça o Instituto':
                    document.querySelector('#about').scrollIntoView({
                        behavior: 'smooth'
                    });
                    break;
                
                case 'Apoie um Projeto':
                case 'Fazer Doação':
                    showDonationModal();
                    break;
                
                case 'Seja Voluntário':
                    showVolunteerModal();
                    break;
                
                case 'Enviar Mensagem':
                    e.preventDefault();
                    handleContactForm();
                    break;
            }
        });
    });

    // Modal functions
    function showDonationModal() {
        const modal = createModal('Apoie Nosso Projeto', `
            <div class="text-center">
                <i class="fas fa-heart text-red-500 text-6xl mb-4"></i>
                <h3 class="text-2xl font-bold mb-4">Sua doação faz a diferença!</h3>
                <p class="mb-6 text-gray-600">
                    Cada contribuição nos ajuda a transformar mais vidas através do Jiu-Jitsu.
                    Entre em contato conosco para saber como doar.
                </p>
                <div class="space-y-3">
                    <p><strong>PIX:</strong> contato@projetosbsbjj.org</p>
                    <p><strong>WhatsApp:</strong> (61) 99999-9999</p>
                    <p><strong>Instagram:</strong> @projetosbsbjj</p>
                </div>
            </div>
        `);
        showModal(modal);
    }

    function showVolunteerModal() {
        const modal = createModal('Seja Voluntário', `
            <div class="text-center">
                <i class="fas fa-hands-helping text-blue-500 text-6xl mb-4"></i>
                <h3 class="text-2xl font-bold mb-4">Faça parte do nosso time!</h3>
                <p class="mb-6 text-gray-600">
                    Procuramos pessoas dedicadas para ajudar como professores, monitores ou apoio logístico.
                </p>
                <div class="space-y-3 text-left">
                    <p><strong>Requisitos:</strong></p>
                    <ul class="list-disc list-inside space-y-1 text-gray-600">
                        <li>Paixão por transformar vidas</li>
                        <li>Disponibilidade de tempo</li>
                        <li>Experiência em Jiu-Jitsu (para professores)</li>
                    </ul>
                    <p class="mt-4"><strong>Entre em contato:</strong> (61) 99999-9999</p>
                </div>
            </div>
        `);
        showModal(modal);
    }

    function createModal(title, content) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl max-w-md w-full p-6 relative">
                <button class="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl">
                    <i class="fas fa-times"></i>
                </button>
                <h2 class="text-2xl font-bold mb-4">${title}</h2>
                ${content}
            </div>
        `;
        
        // Close modal functionality
        const closeBtn = modal.querySelector('button');
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        // Close on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
        
        return modal;
    }

    function showModal(modal) {
        document.body.appendChild(modal);
        
        // Animate modal appearance
        modal.style.opacity = '0';
        modal.offsetHeight; // Force reflow
        modal.style.transition = 'opacity 0.3s ease';
        modal.style.opacity = '1';
    }

    // Contact form handler
    function handleContactForm() {
        const form = document.querySelector('form');
        const inputs = form.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = 'red';
                setTimeout(() => {
                    input.style.borderColor = '';
                }, 3000);
            }
        });
        
        if (isValid) {
            const modal = createModal('Mensagem Enviada!', `
                <div class="text-center">
                    <i class="fas fa-check-circle text-green-500 text-6xl mb-4"></i>
                    <h3 class="text-2xl font-bold mb-4">Obrigado pelo contato!</h3>
                    <p class="text-gray-600">
                        Recebemos sua mensagem e entraremos em contato em breve.
                    </p>
                </div>
            `);
            showModal(modal);
            form.reset();
        } else {
            const modal = createModal('Atenção', `
                <div class="text-center">
                    <i class="fas fa-exclamation-triangle text-yellow-500 text-6xl mb-4"></i>
                    <h3 class="text-2xl font-bold mb-4">Campos obrigatórios</h3>
                    <p class="text-gray-600">
                        Por favor, preencha todos os campos do formulário.
                    </p>
                </div>
            `);
            showModal(modal);
        }
    }

    // Add scroll-based navbar background
    const navbar = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('bg-white', 'shadow-lg');
            navbar.classList.remove('bg-transparent');
        } else {
            navbar.classList.remove('bg-white', 'shadow-lg');
            navbar.classList.add('bg-transparent');
        }
    });

    // Loading animation
    const pageLoader = document.createElement('div');
    pageLoader.className = 'fixed inset-0 bg-blue-600 z-50 flex items-center justify-center';
    pageLoader.innerHTML = `
        <div class="text-center text-white">
            <i class="fas fa-fist-raised text-6xl mb-4 animate-pulse"></i>
            <h2 class="text-2xl font-bold">Instituto ProjetosBSBJJ</h2>
            <p class="text-blue-200">Carregando...</p>
        </div>
    `;
    
    document.body.appendChild(pageLoader);
    
    // Hide loader after page is fully loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            pageLoader.style.opacity = '0';
            pageLoader.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                if (document.body.contains(pageLoader)) {
                    document.body.removeChild(pageLoader);
                }
            }, 500);
        }, 1500);
    });

    // Agenda filter tabs
    const filterBtns = document.querySelectorAll('.agenda-filter');
    const eventCards = document.querySelectorAll('#eventos-grid > div[data-categoria]');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');

            // Update active state
            filterBtns.forEach(b => {
                b.classList.remove('active-filter', 'bg-blue-600', 'text-white');
                b.classList.add('bg-gray-100', 'text-gray-700');
            });
            this.classList.add('active-filter', 'bg-blue-600', 'text-white');
            this.classList.remove('bg-gray-100', 'text-gray-700');

            // Show/hide cards
            eventCards.forEach(card => {
                if (filter === 'todos' || card.getAttribute('data-categoria') === filter) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    console.log('Instituto ProjetosBSBJJ - Website carregado com sucesso!');
});