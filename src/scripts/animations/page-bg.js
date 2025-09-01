import {
    gsap,
    ScrollTrigger
} from '../vendor/gsap-shockingly-green/src/all'

gsap.registerPlugin(ScrollTrigger)

import LocomotiveScroll from 'locomotive-scroll';


const locoScroll = new LocomotiveScroll({
    el: document.querySelector(".o-page-bg"),
    smooth: false,

    mobile: {
        smooth: false
    },
    tablet: {
        smooth: false
    }
});

const $conner = document.querySelector('.o-page-bg__conner')

const connerTl = gsap.timeline({
    scrollTrigger: {
            trigger: document.querySelectorAll('.c-oval')[0],
            start: "top center",
            end: `bottom bottom-=100`,
            scroller: ".smooth-scroll",

            onEnter: () => {
                connerTl.timeScale(1.0).play();
            },

            onLeave: () => {
                connerTl.timeScale(1.0).reverse();
            },

            onEnterBack: () => {
                connerTl.timeScale(1.0).play();
            },

            onLeaveBack: () => {
                connerTl.timeScale(1.0).reverse();
            },
    }
})

connerTl.from($conner, {opacity: 0, duration: 1.5}, 0.1)
