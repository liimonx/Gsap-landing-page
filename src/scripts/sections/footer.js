import {
    gsap,
    ScrollTrigger
} from '../vendor/gsap-shockingly-green/src/all'

gsap.registerPlugin(ScrollTrigger)


const $footer = document.querySelector('.o-footer')

if($footer) {
    $footer.Bg = $footer.querySelector('.o-footer__bg-image--back')
    $footer.ligths = $footer.querySelectorAll('.o-footer__lights .c-lights__beam')

    window.addEventListener('load',()=> {
        updateHeight()

        window.addEventListener('resize', ()=> {
            updateHeight()
        })

        function updateHeight() {
            $footer.height = $footer.Bg.clientHeight

            if(window.innerWidth > 1023) {
                gsap.set($footer, {height: $footer.height})
            }

            gsap.set($footer.ligths, {height: ($footer.height / 2.2) + 60})
            gsap.set($footer.ligths[2], {height: ($footer.height / 3.9) + 60})
            gsap.set($footer.ligths[1], {height: ($footer.height / 3.5) + 60})
            gsap.set($footer.ligths[0], {height: ($footer.height / 4.3) + 60})
        }


        const ligthsdTl = gsap.timeline({
            scrollTrigger: {
                    trigger: $footer,
                    start: "top center+=200",
                    end: `bottom top`,
                    scroller: ".smooth-scroll",

                    onEnter: () => {
                        ligthsdTl.timeScale(1.0).play();
                    },

                    onLeave: () => {
                        ligthsdTl.timeScale(1.0).reverse();
                    },

                    onEnterBack: () => {
                        ligthsdTl.timeScale(1.0).play();
                    },

                    onLeaveBack: () => {
                        ligthsdTl.timeScale(1.0).reverse();
                    },
            }
        })

        ligthsdTl.from($footer.ligths, {autoAlpha: 0, duration: 0.1}).from($footer.ligths, {
            height: 0,
            stagger: {
                each: 0.05,
                from: "random",
                grid: "auto",
            },
            duration: 1,
            ease: "bounce.inOut"
        }, -0.1)

    })

}

