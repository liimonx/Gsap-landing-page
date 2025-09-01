import {
    gsap
} from '../vendor/gsap-shockingly-green/src/all'


    const $heroBg = document.querySelector('.c-hero-bg')
    const $heroBgLights = document.querySelectorAll('.c-hero-bg__lights .c-lights__beam')
    const $header = document.querySelector('.o-header')
    const $hero = document.querySelector('.o-hero')

    window.addEventListener('resize', ()=> {
        setheight()
    })

    setheight()

    function setheight() {
        const heroHeight = $hero.clientHeight

        if ($heroBg && $header) {
            gsap.set($heroBg, {
                top: $header.clientHeight,
                height: heroHeight - $header.clientHeight
            })
        }

        // gsap.set($footer, {height: $footer.height})
        gsap.set($heroBgLights, {height: (heroHeight / 2.4)})
        gsap.set($heroBgLights[2], {height: (heroHeight / 4.1)})
        gsap.set($heroBgLights[1], {height: (heroHeight / 3.7)})
        gsap.set($heroBgLights[0], {height: (heroHeight / 4.7)})
    }




