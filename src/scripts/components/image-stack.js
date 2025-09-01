import {
    gsap,
    ScrollTrigger
} from '../vendor/gsap-shockingly-green/src/all'

gsap.registerPlugin(ScrollTrigger)


window.addEventListener('load',()=> {
    imageStack()
})


function imageStack() {
    const $stacks = document.querySelectorAll('.o-image-stack')

    if($stacks.length) {
        $stacks.forEach(stack => {
            stack.inner = stack.querySelector('.c-rotate-block__inner')



            const stackTl = gsap.timeline({
                scrollTrigger: {
                        trigger: stack,
                        start: "top center",
                        end: `center top+=98`,
                        scroller: ".smooth-scroll",

                        onEnter: () => {
                            stackTl.timeScale(1.0).play();
                        },

                        onLeave: () => {
                            stackTl.timeScale(1.0).reverse();
                        },

                        onEnterBack: () => {
                            stackTl.timeScale(1.0).play();
                        },

                        onLeaveBack: () => {
                            stackTl.timeScale(1.0).reverse();
                        },
                }
            })

            const mainImageDuration = 1
            const imageDuration = 0.5

            stackTl.fromTo(stack.querySelector('.o-image-stack__image--main'),
                {
                    rotate: -100, autoAlpha: 0
                },
                {
                    rotate: -135, autoAlpha: 1,
                    ease: "elastic.out(1, 0.5)",
                    duration: mainImageDuration
                }
            ).fromTo(stack.inner,
                {
                    rotate: 100,
                },
                {
                    rotate: 135,
                    ease: "elastic.out(1, 0.5)",
                    duration: mainImageDuration
                }, -0
            ).fromTo(stack.querySelector('.o-image-stack__image--1'),
                {
                    autoAlpha: 0,
                    y: 250,
                    x: -250,
                    scale: 0.5
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    x: 0,
                    scale: 1,
                    ease: "back.out(1.2)",
                    duration: imageDuration
                }, mainImageDuration - 0.8
            ).fromTo(stack.querySelector('.o-image-stack__image--2'),
                {
                    autoAlpha: 0,
                    y: -250,
                    x: -250,
                    scale: 0.5
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    x: 0,
                    scale: 1,
                    ease: "back.out(1.2)",

                    duration: imageDuration
                }, mainImageDuration - 0.8
            ).fromTo(stack.querySelector('.o-image-stack__image--3'),
                {
                    autoAlpha: 0,
                    y: -250,
                    x: 250,
                    scale: 0.5
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    x: 0,
                    scale: 1,
                    ease: "back.out(1.2)",

                    duration: imageDuration
                },mainImageDuration - 0.8
            ).fromTo(stack.querySelector('.o-image-stack__image--4'),
                {
                    autoAlpha: 0,
                    y: 250,
                    x: 250,
                    scale: 0.5
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    x: 0,
                    scale: 1,
                    ease: "back.out(1.2)",

                    duration: imageDuration
                }, mainImageDuration - 0.8
            )



        })
    }
}


