import {
    gsap,
    ScrollToPlugin,
    MorphSVGPlugin
} from '../../vendor/gsap-shockingly-green/src/all'

import locoScroll from '../../animations/smooth-scroll'
import sectionNavItemOnClick from '../section-nav'

gsap.registerPlugin(ScrollToPlugin, MorphSVGPlugin);

/* This is importing a function from another file. */
import ItemHoverEffect from './itemHoverEffect'


const navItemHover = new ItemHoverEffect('.c-navbar__item')



const $items = document.querySelectorAll('.c-navbar__item')
const $items2 = document.querySelectorAll('.c-section-nav__item')


if($items.length) {
    $items.forEach((item, index) => {

        item.addEventListener('click', ()=> {
            scrollTo()

            $items.forEach((item, index)=> {
                item.classList.remove('is-active')
            })

            item.classList.add('is-active')


        })
        $items2[index].addEventListener('click', ()=> {
            scrollTo()

            $items2.forEach((item, index)=> {
                item.classList.remove('is-active')
            })

            $items2[index].classList.add('is-active')
        })

        function scrollTo() {

            // $items.forEach((item, index)=> {
            //     item.classList.remove('is-active')
            //     $items2[index].classList.remove('is-active')
            // })

            // $items2[index].classList.add('is-active')


            locoScroll.scrollTo(`#section-${ (index +1)}`, {
                offset: - document.querySelector('.o-header').clientHeight,
            });

            navItemHover.onClick()

            sectionNavItemOnClick()

        }

    })

}


export default navItemHover
