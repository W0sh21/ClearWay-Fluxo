/* ========================================
   ClearWay Fluxo+TECH - ClearWay Fluxo Digital
   JavaScript Principal
   ======================================== */

(function () {
    'use strict';

    // ============================================
    // 1. FUNÇÕES DE ClearWay Fluxo (BARRA)
    // ============================================

    const accessibility = {
        fontSizeLevel: 1,
        highContrast: false,
        grayscale: false,
        readableFont: false,

        init() {
            this.loadPreferences();
            this.applyAll();
            this.bindEvents();
        },

        loadPreferences() {
            try {
                const saved = localStorage.getItem('ClearWay FluxoTech_preferences');
                if (saved) {
                    const prefs = JSON.parse(saved);
                    this.fontSizeLevel = prefs.fontSizeLevel || 1;
                    this.highContrast = prefs.highContrast || false;
                    this.grayscale = prefs.grayscale || false;
                    this.readableFont = prefs.readableFont || false;
                }
            } catch (e) {
                // localStorage indisponível
            }
        },

        savePreferences() {
            try {
                localStorage.setItem('ClearWay FluxoTech_preferences', JSON.stringify({
                    fontSizeLevel: this.fontSizeLevel,
                    highContrast: this.highContrast,
                    grayscale: this.grayscale,
                    readableFont: this.readableFont
                }));
            } catch (e) {
                // localStorage indisponível
            }
        },

        applyAll() {
            this.applyFontSize();
            this.applyContrast();
            this.applyGrayscale();
            this.applyReadableFont();
        },

        applyFontSize() {
            const html = document.documentElement;
            // Remove classes anteriores
            for (let i = 1; i <= 3; i++) {
                html.classList.remove(`font-scale-${i}`);
            }
            html.classList.add(`font-scale-${this.fontSizeLevel}`);
        },

        applyContrast() {
            const html = document.documentElement;
            if (this.highContrast) {
                html.classList.add('high-contrast');
            } else {
                html.classList.remove('high-contrast');
            }
        },

        applyGrayscale() {
            const html = document.documentElement;
            if (this.grayscale) {
                html.classList.add('grayscale-mode');
            } else {
                html.classList.remove('grayscale-mode');
            }
        },

        applyReadableFont() {
            const html = document.documentElement;
            if (this.readableFont) {
                html.classList.add('readable-font');
            } else {
                html.classList.remove('readable-font');
            }
        },

        increaseFont() {
            if (this.fontSizeLevel < 3) {
                this.fontSizeLevel++;
                this.applyFontSize();
                this.savePreferences();
                this.announce(`Fonte aumentada para nível ${this.fontSizeLevel}`);
            } else {
                this.announce('Você já está no nível máximo de fonte');
            }
        },

        decreaseFont() {
            if (this.fontSizeLevel > 1) {
                this.fontSizeLevel--;
                this.applyFontSize();
                this.savePreferences();
                this.announce(`Fonte diminuída para nível ${this.fontSizeLevel}`);
            } else {
                this.announce('Você já está no nível mínimo de fonte');
            }
        },

        toggleContrast() {
            this.highContrast = !this.highContrast;
            this.applyContrast();
            this.savePreferences();
            this.announce(this.highContrast ? 'Modo alto contraste ativado' : 'Modo alto contraste desativado');
        },

        toggleGrayscale() {
            this.grayscale = !this.grayscale;
            this.applyGrayscale();
            this.savePreferences();
            this.announce(this.grayscale ? 'Modo escala de cinza ativado' : 'Modo escala de cinza desativado');
        },

        toggleReadableFont() {
            this.readableFont = !this.readableFont;
            this.applyReadableFont();
            this.savePreferences();
            this.announce(this.readableFont ? 'Fonte legível ativada' : 'Fonte legível desativada');
        },

        reset() {
            this.fontSizeLevel = 1;
            this.highContrast = false;
            this.grayscale = false;
            this.readableFont = false;
            this.applyAll();
            this.savePreferences();
            this.announce('Configurações de ClearWay Fluxo redefinidas');
        },

        announce(message) {
            // Cria ou reutiliza um elemento live region para anunciar para leitores de tela
            let announcer = document.getElementById('access-announcer');
            if (!announcer) {
                announcer = document.createElement('div');
                announcer.id = 'access-announcer';
                announcer.setAttribute('aria-live', 'polite');
                announcer.setAttribute('aria-atomic', 'true');
                announcer.style.cssText = 'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;';
                document.body.appendChild(announcer);
            }
            announcer.textContent = '';
            // Pequeno timeout para garantir que o leitor de tela perceba a mudança
            requestAnimationFrame(() => {
                announcer.textContent = message;
            });
        },

        bindEvents() {
            const $ = (id) => document.getElementById(id);

            const btnIncrease = $('btn-increase-font');
            const btnDecrease = $('btn-decrease-font');
            const btnContrast = $('btn-contrast');
            const btnGrayscale = $('btn-grayscale');
            const btnReadable = $('btn-readable-font');
            const btnReset = $('btn-reset');

            if (btnIncrease) btnIncrease.addEventListener('click', () => this.increaseFont());
            if (btnDecrease) btnDecrease.addEventListener('click', () => this.decreaseFont());
            if (btnContrast) btnContrast.addEventListener('click', () => this.toggleContrast());
            if (btnGrayscale) btnGrayscale.addEventListener('click', () => this.toggleGrayscale());
            if (btnReadable) btnReadable.addEventListener('click', () => this.toggleReadableFont());
            if (btnReset) btnReset.addEventListener('click', () => this.reset());
        }
    };

    // ============================================
    // 2. NAVEGAÇÃO MOBILE (TOGGLE)
    // ============================================

    function initMobileNav() {
        const toggle = document.getElementById('nav-toggle');
        const menu = document.getElementById('nav-menu');
        const links = document.querySelectorAll('.nav-link');

        if (!toggle || !menu) return;

        toggle.addEventListener('click', () => {
            const isOpen = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', !isOpen);
            menu.classList.toggle('open');
            document.body.style.overflow = isOpen ? '' : 'hidden';
        });

        // Fecha menu ao clicar em link
        links.forEach(link => {
            link.addEventListener('click', () => {
                toggle.setAttribute('aria-expanded', 'false');
                menu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });

        // Fecha menu ao pressionar Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menu.classList.contains('open')) {
                toggle.setAttribute('aria-expanded', 'false');
                menu.classList.remove('open');
                document.body.style.overflow = '';
                toggle.focus();
            }
        });
    }

    // ============================================
    // 4. HEADER SCROLL EFFECT
    // ============================================

    function initHeaderScroll() {
        const header = document.getElementById('header');
        if (!header) return;

        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.scrollY;
            if (currentScroll > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            lastScroll = currentScroll;
        }, { passive: true });
    }

    // ============================================
    // 5. NAVEGAÇÃO ATIVA POR SCROLL
    // ============================================

    function initActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!sections.length || !navLinks.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, { rootMargin: '-50% 0px -50% 0px' });

        sections.forEach(section => observer.observe(section));
    }

    // ============================================
    // 6. FORMULÁRIO DE CONTATO
    // ============================================

    function initContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        const fields = {
            name: { element: document.getElementById('name'), error: document.getElementById('name-error') },
            email: { element: document.getElementById('email'), error: document.getElementById('email-error') },
            message: { element: document.getElementById('message'), error: document.getElementById('message-error') },
            consent: { element: document.getElementById('consent'), error: document.getElementById('consent-error') }
        };

        const submitText = document.getElementById('submit-text');
        const submitSpinner = document.getElementById('submit-spinner');
        const successMsg = document.getElementById('form-success');

        // Validação em tempo real
        const validateField = (name) => {
            const field = fields[name];
            if (!field || !field.element) return true;

            const el = field.element;
            const errorEl = field.error;
            let isValid = true;
            let errorMsg = '';

            if (name === 'name') {
                if (!el.value.trim()) {
                    isValid = false;
                    errorMsg = 'O nome é obrigatório.';
                } else if (el.value.trim().length < 2) {
                    isValid = false;
                    errorMsg = 'O nome deve ter pelo menos 2 caracteres.';
                }
            } else if (name === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!el.value.trim()) {
                    isValid = false;
                    errorMsg = 'O e-mail é obrigatório.';
                } else if (!emailRegex.test(el.value.trim())) {
                    isValid = false;
                    errorMsg = 'Informe um e-mail válido.';
                }
            } else if (name === 'message') {
                if (!el.value.trim()) {
                    isValid = false;
                    errorMsg = 'A mensagem é obrigatória.';
                } else if (el.value.trim().length < 10) {
                    isValid = false;
                    errorMsg = 'A mensagem deve ter pelo menos 10 caracteres.';
                }
            } else if (name === 'consent') {
                if (!el.checked) {
                    isValid = false;
                    errorMsg = 'Você precisa autorizar o contato.';
                }
            }

            el.classList.toggle('error', !isValid);
            if (errorEl) {
                errorEl.textContent = errorMsg;
            }

            return isValid;
        };

        // Eventos de blur para validação
        Object.keys(fields).forEach(key => {
            const field = fields[key];
            if (field.element) {
                field.element.addEventListener('blur', () => validateField(key));
                if (field.element.type === 'checkbox') {
                    field.element.addEventListener('change', () => validateField(key));
                }
            }
        });

        // Submit
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Valida todos os campos
            const validations = Object.keys(fields).map(key => validateField(key));
            const isValid = validations.every(v => v === true);

            if (!isValid) {
                // Foca no primeiro campo com erro
                for (const key of Object.keys(fields)) {
                    const field = fields[key];
                    if (field.element && field.element.classList.contains('error')) {
                        field.element.focus();
                        break;
                    }
                }
                accessibility.announce('Por favor, corrija os erros no formulário.');
                return;
            }

            // Simula envio
            submitText.textContent = 'Enviando...';
            submitSpinner.classList.remove('hidden');
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.disabled = true;

            try {
                // Simula requisição (1.5s)
                await new Promise(resolve => setTimeout(resolve, 1500));

                // Sucesso
                successMsg.classList.remove('hidden');
                form.reset();
                Object.values(fields).forEach(f => {
                    if (f.element) f.element.classList.remove('error');
                });
                accessibility.announce('Mensagem enviada com sucesso!');
            } catch (error) {
                accessibility.announce('Erro ao enviar mensagem. Tente novamente.');
            } finally {
                submitText.textContent = 'Enviar Mensagem';
                submitSpinner.classList.add('hidden');
                submitBtn.disabled = false;
            }
        });
    }

    // ============================================
    // 8. NEWSLETTER FORM
    // ============================================

    function initNewsletter() {
        const form = document.getElementById('newsletter-form');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input');
            const email = input.value.trim();

            if (!email) {
                accessibility.announce('Informe seu e-mail para se inscrever.');
                input.focus();
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                accessibility.announce('Informe um e-mail válido.');
                input.focus();
                return;
            }

            // Simula sucesso
            input.value = '';
            accessibility.announce('Inscrição realizada com sucesso!');
            alert('Obrigado por se inscrever! Em breve você receberá nossas novidades.');
        });
    }

    // ============================================
    // 9. BACK TO TOP
    // ============================================

    function initBackToTop() {
        const btn = document.getElementById('back-to-top');
        if (!btn) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        }, { passive: true });

        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            btn.focus();
        });
    }

    // ============================================
    // 10. SMOOTH SCROLL PARA LINKS ANCORA
    // ============================================

    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const headerHeight = document.querySelector('.header')?.offsetHeight || 72;
                    const accessBarHeight = document.querySelector('.accessibility-bar')?.offsetHeight || 0;
                    const offset = headerHeight + accessBarHeight + 16;

                    const top = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top, behavior: 'smooth' });

                    // Foca no target para ClearWay Fluxo
                    target.setAttribute('tabindex', '-1');
                    target.focus({ preventScroll: true });
                }
            });
        });
    }

    // ============================================
    // 11. INICIALIZAÇÃO
    // ============================================

    function init() {
        accessibility.init();
        initMobileNav();
        initHeaderScroll();
        initActiveNav();
        initContactForm();
        initNewsletter();
        initBackToTop();
        initSmoothScroll();

        // Pequeno atraso para garantir que o skip link funcione
        setTimeout(() => {
            const skipLink = document.createElement('a');
            skipLink.href = '#main-content';
            skipLink.className = 'skip-link';
            skipLink.textContent = 'Pular para o conteúdo principal';
            document.body.insertBefore(skipLink, document.body.firstChild);
        }, 100);
    }

    // Aguarda o DOM estar pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
