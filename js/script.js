document.addEventListener('DOMContentLoaded', function () {

    // =============================================
    // WOW.js Init
    // =============================================
    new WOW({
        offset: 100,
        mobile: true
    }).init();

    // =============================================
    // MÓDULO HERO SLIDER
    // =============================================
    (function () {
        var section = document.querySelector('.mdlheroslider');
        if (!section) return;

        var swiperEl = section.querySelector('.mdlherosliderSwiper');
        var slides = section.querySelectorAll('.swiper-slide');
        var prevBtn = section.querySelector('.mdlherosliderPrev');
        var nextBtn = section.querySelector('.mdlherosliderNext');

        if (slides.length <= 1) return;

        var heroSwiper = new Swiper(swiperEl, {
            loop: true,
            speed: 800,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false
            },
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
            navigation: {
                prevEl: prevBtn,
                nextEl: nextBtn
            },
            on: {
                slideChangeTransitionStart: function () {
                    var activeSlide = swiperEl.querySelector('.swiper-slide-active');
                    if (!activeSlide) return;
                    var animatedEls = activeSlide.querySelectorAll('.wow');
                    animatedEls.forEach(function (el) {
                        var animName = el.dataset.wowAnimation || 'fadeInUp';
                        el.classList.remove('animated', animName);
                        void el.offsetWidth;
                        el.classList.add('animated', animName);
                    });
                }
            }
        });
    })();

    // =============================================
    // HERO SCROLL CARD EFFECT
    // =============================================
    (function () {
        var hero = document.querySelector('.mdlheroslider');
        if (!hero) return;

        window.addEventListener('scroll', function () {
            if (window.scrollY > 10) {
                hero.classList.add('isScrolled');
            } else {
                hero.classList.remove('isScrolled');
            }
        });
    })();

    // =============================================
    // SEO BARS SCROLL ANIMATION
    // =============================================
    (function () {
        if (window.innerWidth <= 1024) return;

        var section     = document.querySelector('.mdlseo');
        var fons        = document.querySelector('.mdlseoTopFons');
        var textInitial = document.querySelector('.mdlseoText');
        var textFinal   = document.querySelector('.mdlseoTextFinal');
        var items        = document.querySelectorAll('.mdlseoTextFinalItem');
        var desc         = document.querySelector('.mdlseoTextFinalDesc');
        var cta          = document.querySelector('.mdlseoTextFinalCta');
        var impulsemLeft = document.querySelector('.mdlseoTextFinalLeft');
        if (!section || !fons) return;

        // Thresholds de aparición de cada item (de 0.65 a 0.86)
        var itemThresholds = [0.65, 0.72, 0.79, 0.86];
        var impulsemStart  = 0.65; // empieza a moverse cuando aparece item 1
        var impulsemEnd    = 0.86; // se detiene cuando aparece el último item

        window.addEventListener('scroll', function () {
            var rect     = section.getBoundingClientRect();
            var scrolled = -rect.top;
            var total    = section.offsetHeight - window.innerHeight;
            var progress = Math.max(0, Math.min(1, scrolled / total));

            // Barras: crecen y desaparecen (0 → 0.7)
            var barsP = Math.min(1, progress / 0.7);
            fons.style.transform = 'scale(' + (1 + barsP * 4) + ')';
            fons.style.opacity   = Math.max(0, 1 - barsP * 1.4);

            // Texto inicial: desaparece (0 → 0.4)
            if (textInitial) {
                var opI = Math.max(0, 1 - progress / 0.4);
                textInitial.style.opacity       = opI;
                textInitial.style.pointerEvents = opI > 0 ? 'auto' : 'none';
            }

            // Contenedor texto final: aparece (0.6 → 0.7)
            if (textFinal) {
                var opF = Math.max(0, Math.min(1, (progress - 0.6) / 0.1));
                textFinal.style.opacity       = opF;
                textFinal.style.pointerEvents = opF > 0 ? 'auto' : 'none';
            }

            // Items ticker: aparecen en secuencia con efecto push desde abajo
            items.forEach(function (item, i) {
                if (progress >= itemThresholds[i]) {
                    item.classList.add('isVisible');
                } else {
                    item.classList.remove('isVisible');
                }
            });

            // Descripción y botón: aparecen al final (0.90 → 1)
            if (desc) {
                if (progress >= 0.90) { desc.classList.add('isVisible'); }
                else { desc.classList.remove('isVisible'); }
            }
            if (cta) {
                if (progress >= 0.94) { cta.classList.add('isVisible'); }
                else { cta.classList.remove('isVisible'); }
            }

            // "Impulsem" baja desde item 1 hasta item 4
            if (impulsemLeft && items.length >= 4) {
                var firstItem = items[0];
                var lastItem  = items[items.length - 1];
                var maxOffset = lastItem.offsetTop - firstItem.offsetTop;
                var impP      = Math.max(0, Math.min(1, (progress - impulsemStart) / (impulsemEnd - impulsemStart)));
                impulsemLeft.style.transform = 'translateY(' + (impP * maxOffset) + 'px)';
            }
        });
    })();

    // =============================================
    // SCROLL REVEAL — SEO como capa desde abajo
    // =============================================
    (function () {
        if (window.innerWidth <= 1024) return;

        var seoSticky = document.querySelector('.mdlseoSticky');
        if (!seoSticky) return;

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    seoSticky.classList.add('isRevealed');
                    observer.unobserve(seoSticky);
                }
            });
        }, { threshold: 0.05 });

        observer.observe(seoSticky);
    })();

    // =============================================
    // FANCYBOX Init
    // =============================================
    if (typeof Fancybox !== 'undefined') {
        Fancybox.bind('[data-fancybox]', {
            animated: true,
            showClass: 'fancybox-fadeIn',
            hideClass: 'fancybox-fadeOut'
        });
    }

});
