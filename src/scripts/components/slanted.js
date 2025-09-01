import {
    gsap,
    ScrollTrigger
} from '../vendor/gsap-shockingly-green/src/all'

gsap.registerPlugin(ScrollTrigger)

const $slanteds = document.querySelectorAll('.c-slanted')

if($slanteds.length && window.innerWidth > 1279) {
    const indent = 40

    $slanteds.forEach(slanted => {
        slanted.lines = slanted.querySelectorAll('.c-slanted__line')
        slanted.list = slanted.querySelectorAll('.c-slanted__socials')

        /* It's a loop that iterates over the items in the list and sets the paddingLeft or
        paddingRight property to the length of the lines array plus the index of the item. */
        slanted.lines.forEach((line, i) => {
            gsap.set(line, {textIndent: i * indent})
        })

        /* It's a loop that iterates over the items in the list and sets the paddingLeft or
        paddingRight property to the length of the lines array plus the index of the item. */
        slanted.list.forEach((item, i)=> {
            if(slanted.dataset.direction =='left') {
                gsap.set(item, {paddingLeft: (slanted.lines.length + i) * indent})
            }else if(slanted.dataset.direction == 'right') {
                gsap.set(item, {paddingRight: (slanted.lines.length + i) * indent})
            }
        })


        const slantedTl = gsap.timeline({
            scrollTrigger: {
                    trigger: slanted,
                    start: "top bottom-=100",
                    end: `bottom top`,
                    scroller: ".smooth-scroll",

                    onEnter: () => {
                        slantedTl.timeScale(1.0).play();
                    },

                    onLeave: () => {
                        slantedTl.timeScale(1.0).reverse();
                    },

                    onEnterBack: () => {
                        slantedTl.timeScale(1.0).play();
                    },

                    onLeaveBack: () => {
                        slantedTl.timeScale(1.0).reverse();
                    },
            }
        })

        slantedTl.from(slanted.lines, {opacity: 0, stagger: 0.1, duration: 0.5}).from(slanted.list, {opacity: 0, stagger: 0.1, duration: 0.5}, 0.5)


    })
}
