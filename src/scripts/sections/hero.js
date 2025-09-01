import {
    gsap
} from '../vendor/gsap-shockingly-green/src/all'

/* It's creating a reference to the `.o-hero__overlay` element. */
const $hero = document.querySelector('.o-hero')
const $header = document.querySelector('.o-header')

if ($hero && $header) {
    /* It's creating a reference to the `.o-hero__overlay` element. */
    $hero.overlay = $hero.querySelector('.o-hero__overlay')

    seTop()

    window.addEventListener('resize', () =>{
        seTop()
    })

    function seTop() {
    /* Setting the `paddingTop` property of the `` element to the `clientHeight` of the ``
        element plus 181. */
        gsap.set($hero, {
            paddingTop: $header.clientHeight
        })


        /* This is a way to set the `top` property of the `.overlay` element to the `clientHeight` of
        the `` element plus 181. */
        gsap.set($hero.overlay, {
            top: $header.clientHeight
        })
    }


}
