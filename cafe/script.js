'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navBackdrop = document.querySelector('.nav-backdrop');
    const navLinks = Array.from(document.querySelectorAll('.logo-nav a'));

    function setMenuAberto(aberto) {
        if (!header || !menuToggle) {
            return;
        }

        header.classList.toggle('menu-aberto', aberto);
        document.body.classList.toggle('menu-travado', aberto);
        menuToggle.setAttribute('aria-expanded', String(aberto));
        menuToggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');

        if (navBackdrop) {
            navBackdrop.setAttribute('aria-hidden', String(!aberto));
        }
    }

    if (header && menuToggle) {
        const linkInicial = navLinks.find((link) => link.hash === window.location.hash) || navLinks[0];

        if (linkInicial) {
            linkInicial.classList.add('selecionado');
            linkInicial.setAttribute('aria-current', 'page');
        }

        menuToggle.addEventListener('click', () => {
            const aberto = menuToggle.getAttribute('aria-expanded') !== 'true';
            setMenuAberto(aberto);

            if (aberto && navLinks.length > 0) {
                navLinks[0].focus();
            }
        });

        if (navBackdrop) {
            navBackdrop.addEventListener('click', () => {
                setMenuAberto(false);
                menuToggle.focus();
            });
        }

        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.forEach((item) => {
                    item.classList.remove('selecionado');
                    item.removeAttribute('aria-current');
                });
                link.classList.add('selecionado');
                link.setAttribute('aria-current', 'page');
                setMenuAberto(false);
            });
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
                setMenuAberto(false);
                menuToggle.focus();
            }
        });
    }

    const carrossel = document.querySelector('.carrossel');
    const slides = Array.from(document.querySelectorAll('.slide'));
    const indicadores = Array.from(document.querySelectorAll('.indicador'));
    const anterior = document.querySelector('.carrossel-anterior');
    const proximo = document.querySelector('.carrossel-proximo');

    if (!carrossel || slides.length === 0) return;

    let indiceAtual = slides.findIndex((slide) => slide.classList.contains('ativo'));
    let temporizador = null;
    const intervaloAutomatico = 5000;

    if (indiceAtual < 0) {
        indiceAtual = 0;
    }

    function mostrarSlide(indice) {
        indiceAtual = ((indice % slides.length) + slides.length) % slides.length;

        slides.forEach((slide, index) => {
            const ativo = index === indiceAtual;
            slide.classList.toggle('ativo', ativo);
            slide.setAttribute('aria-hidden', ativo ? 'false' : 'true');
        });

        indicadores.forEach((indicador, index) => {
            const ativo = index === indiceAtual;
            indicador.classList.toggle('ativo', ativo);

            if (ativo) {
                indicador.setAttribute('aria-current', 'true');
            } else {
                indicador.removeAttribute('aria-current');
            }
        });
    }

    function iniciarAutomatico() {
        pararAutomatico();
        temporizador = window.setInterval(() => {
            mostrarSlide(indiceAtual + 1);
        }, intervaloAutomatico);
    }

    function pararAutomatico() {
        if (temporizador !== null) {
            window.clearInterval(temporizador);
            temporizador = null;
        }
    }

    if (anterior) {
        anterior.addEventListener('click', () => {
            mostrarSlide(indiceAtual - 1);
            iniciarAutomatico();
        });
    }

    if (proximo) {
        proximo.addEventListener('click', () => {
            mostrarSlide(indiceAtual + 1);
            iniciarAutomatico();
        });
    }

    indicadores.forEach((indicador, index) => {
        indicador.addEventListener('click', () => {
            mostrarSlide(index);
            iniciarAutomatico();
        });
    });

    carrossel.addEventListener('mouseenter', pararAutomatico);
    carrossel.addEventListener('mouseleave', iniciarAutomatico);

    mostrarSlide(indiceAtual);
    iniciarAutomatico();
});