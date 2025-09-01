
import {
    gsap,
    DrawSVGPlugin
} from '../vendor/gsap-shockingly-green/src/all'


gsap.registerPlugin(DrawSVGPlugin)


const $btns = document.querySelectorAll('.c-btn')

if($btns) {
    $btns.forEach(btn => {
        btn.bgRect = btn.querySelector('.c-btn__bg-rect')

        /* This is a JavaScript event listener. It is listening for the mouse to enter the button. When
        it does, it runs the code inside the curly braces. */
        btn.addEventListener('mouseenter', ()=> {
            /* This is a `fromTo` animation. It is animating the `drawSVG` property of the `btn.bgRect`
            element. */
            gsap.fromTo(btn.bgRect, {drawSVG: '50% 50%'}, {drawSVG: '0% 120%',  ease: "power1.in"})
        })
    })
}
