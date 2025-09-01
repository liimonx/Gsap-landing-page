import {
    gsap,
    ScrollTrigger
} from '../vendor/gsap-shockingly-green/src/all'

import sectionNavItemOnClick from './section-nav'
import navItemHover from './navbar/navbar'

gsap.registerPlugin(ScrollTrigger)

window.addEventListener('load', ()=> {
    setTimeout(() => {
        scrollspy ()
    }, 100);
})

function scrollspy () {
    const $sections = document.querySelectorAll('.js-section')
    const $NavItems = document.querySelectorAll('.c-navbar__item')
    const $sectionNavItems = document.querySelectorAll('.c-section-nav__item')


    if($sections.length == $NavItems.length && $sections.length == $sectionNavItems.length) {
        $sections.forEach((section, i) => {

            ScrollTrigger.create({
                trigger: section,
                start: "top center",
                end: `bottom center`,
                scroller: ".smooth-scroll",
                //   markers: true,

                onEnter: self => {
                    $NavItems[i].classList.add('is-active')
                    $sectionNavItems[i].classList.add('is-active')
                    sectionNavItemOnClick()
                    navItemHover.onClick()
                },
                onEnterBack: self => {
                    $NavItems[i].classList.add('is-active')
                    $sectionNavItems[i].classList.add('is-active')
                    sectionNavItemOnClick()
                    navItemHover.onClick()
                },

                onLeave: self => {
                    $NavItems[i].classList.remove('is-active')
                    $sectionNavItems[i].classList.remove('is-active')
                    sectionNavItemOnClick()
                    navItemHover.onClick()
                },

                onLeaveBack: self => {
                    $NavItems[i].classList.remove('is-active')
                    $sectionNavItems[i].classList.remove('is-active')
                    sectionNavItemOnClick()
                    navItemHover.onClick()
                },

            });
        })
    }

}

