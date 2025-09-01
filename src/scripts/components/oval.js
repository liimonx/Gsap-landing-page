import {
    gsap,
    ScrollTrigger
} from '../vendor/gsap-shockingly-green/src/all'

gsap.registerPlugin(ScrollTrigger)

const $ovals = document.querySelectorAll('.c-oval')
const $sections  = document.querySelectorAll('.js-section')

if($ovals.length) {
    $ovals.forEach((oval, i) => {
        oval.groups = oval.querySelectorAll('.c-oval__group')

        oval.group1 = oval.querySelector('.c-oval__group--1')
        oval.group2 = oval.querySelector('.c-oval__group--2')
        oval.group3 = oval.querySelector('.c-oval__group--3')

        set()


        ScrollTrigger.create({
            trigger: oval,
            start: "top center",
            end: `bottom bottom-=100`,
            scroller: ".smooth-scroll",
            //   markers: true,

            onEnter: self => {
                fromTo()
            },
            onEnterBack: self => {
                fromTo()
            },

            onLeave: self => {
                set()
            },

            onLeaveBack: self => {
                set()
            },

        });


        function set() {
            gsap.to(oval.groups, {autoAlpha: 0, duration: 0.8})
            gsap.to(oval.group1, {y: -100, x: -100, duration: 0.8})
            gsap.to(oval.group2, {y: -100, x: 100,  duration: 0.8})
            gsap.to(oval.group3, {y: -100, x: -100, duration: 0.8})
        }

        function fromTo() {
            gsap.fromTo(oval.group1, {autoAlpha: 0}, {autoAlpha: 1, duration: 0.2})
            gsap.fromTo(oval.group1, {y: -1000, x: -1000}, {y: -0, x: 0,  duration: 1})

            gsap.fromTo(oval.group2, {autoAlpha: 0}, {autoAlpha: 1,duration: 0.2})
            gsap.fromTo(oval.group2, {y: -1000, x: 1000}, {y: -0, x: 0,  duration: 1, delay:0.3})

            gsap.fromTo(oval.group3, {autoAlpha: 0}, {autoAlpha: 1,duration: 0.2, delay:0.5})
            gsap.fromTo(oval.group3, {y: -1000, x: -1000}, {y: -0, x: 0,  duration: 1, delay:0.5})
        }
    })
}
