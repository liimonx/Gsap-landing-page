import {
    gsap,
    DrawSVGPlugin,
    ScrollTrigger
} from '../vendor/gsap-shockingly-green/src/all'
gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin)


const $line = document.querySelector('.c-scroller-line')
const $hero = document.querySelector('.o-hero')

window.addEventListener('load', () => {
    if ($line && window.innerWidth > 1279) {

        window.addEventListener('resize',()=> {
            setheight()
        })

        setheight()

        function setheight() {
            const height = $hero.clientHeight - 120
            gsap.set($line, {
                top: height
            })
        }


        const paths = $line.querySelectorAll('.c-scroller-line__path')

        const endPaths = $line.querySelectorAll(
            '.c-scroller-line__end-path')

        gsap.set(endPaths, {
            opacity: 0,
            rotate: 10
        })
        gsap.set(endPaths[0], {
            y: -30,
            x: -50
        })
        gsap.set(endPaths[4], {
            y: -50,
            x: -0
        })
        gsap.set(endPaths[1], {
            y: -30,
            x: 50
        })
        gsap.set(endPaths[3], {
            y: 30,
            x: 50
        })
        gsap.set(endPaths[5], {
            y: 50,
            x: 0
        })
        gsap.set(endPaths[2], {
            y: 30,
            x: -50
        })


        const tld = gsap.timeline({
            repeat: -1,
            repeatDelay: 0,
            yoyo: true,
        })

        tld.from(paths[0], {
            autoAlpha: 0,
            ease: "bounce.out",
        }).from(paths[1], {
            autoAlpha: 0,
        }, 0.5).fromTo(paths, {drawSVG: '0%, 1%'}, {drawSVG: '0%, 3%', ease: "elastic.out(1, 0.3)"}, 0)

        ScrollTrigger.create({
            trigger: '.o-hero',
            start: "top+=110 top+=100",
            end: `bototm+=110 top+=100`,
            scroller: ".smooth-scroll",

            onEnter: () => {
                tld.timeScale(1.0).pause();
                gsap.to([paths[0], paths[1]], {autoAlpha: 1, duration: 0.2})
            },

            onEnterBack: () => {
                tld.timeScale(1.0).play();
            },
          });



        const endPathTl = gsap.timeline()

        endPathTl.to(endPaths, {
            opacity: 1,
            duration: 0.2,
            ease: "expo.out"
        }).to(endPaths, {
            y: 0,
            x: 0,
            rotate: 0,
            duration: 0.7,
            ease: "expo.out"
        }, 0.1)
        endPathTl.pause()

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".o-root",
                start: "top-=100 top",
                end: `${paths[0].getTotalLength() - 200} bottom`,
                scroller: ".smooth-scroll",
                scrub: true,
                //   markers: true
                onLeave: () => {
                    endPathTl.timeScale(1.0).play();
                },
                onEnterBack: () => {
                    endPathTl.timeScale(1.0).reverse();
                },

            }
        });



        tl.fromTo(paths, {
            drawSVG: '0% 0%'
        }, {
            drawSVG: '0% 100%',
            ease: 'none'
        })

    }
})
