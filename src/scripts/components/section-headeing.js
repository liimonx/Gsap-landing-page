import {
    gsap,
    DrawSVGPlugin,
    ScrollTrigger,
    SplitText
} from '../vendor/gsap-shockingly-green/src/all'
gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, SplitText)

const $headings = document.querySelectorAll('.c-section-headeing')

if ($headings.length) {
    $headings.forEach((heading, i) => {
        const $title = heading.querySelector(
                '.c-section-headeing__title'),
            $sub = heading.querySelector('.c-section-headeing__sub'),
            $iconPaths = heading.querySelectorAll(
                '.c-section-headeing__icon path'),
            $headingCount = heading.querySelector(
                '.c-section-headeing__count')

        $title.text = $title.querySelector(
            '.c-section-headeing__title-text')
        $title.bg = $title.querySelector(
            '.c-section-headeing__title-bg svg rect')

        $sub.text = $sub.querySelector('.c-section-headeing__sub-text')
        $sub.bg = $sub.querySelector(
            '.c-section-headeing__sub-bg svg rect')

        gsap.set($iconPaths, {
            opacity: 0,
            rotate: 10
        })
        gsap.set($iconPaths[0], {
            y: -30,
            x: -50
        })
        gsap.set($iconPaths[4], {
            y: -50,
            x: -0
        })
        gsap.set($iconPaths[1], {
            y: -30,
            x: 50
        })
        gsap.set($iconPaths[3], {
            y: 30,
            x: 50
        })
        gsap.set($iconPaths[5], {
            y: 50,
            x: 0
        })
        gsap.set($iconPaths[2], {
            y: 30,
            x: -50
        })

        const iconPathsPathTl = gsap.timeline().pause()

        const titleTextTl = gsap.timeline().pause()

        const titleTextSplit = new SplitText($title.text)
        const subTextSplit = new SplitText($sub.text)
        const countTextSplit = new SplitText($headingCount)

        gsap.set($title.text, {
            perspective: 400
        })
        gsap.set($headingCount, {
            perspective: 400
        })

        let a = 0,
        b = 200,
        c = 0

        if(window.innerWidth < 1023) {
            a = 120
            b = 0
            c = 200
        }


        const titleBgTl = gsap.timeline({
            scrollTrigger: {
                trigger:  $headings[i],
                start: `top center+=${c}`,
                end: `bottom-=${b} center-=${a}`,
                scroller: ".smooth-scroll",

                onEnter: () => {
                    titleBgTl.timeScale(1.0).play();
                    iconPathsPathTl.timeScale(1.0).play();
                    titleTextTl.timeScale(1.0).play();
                },

                onLeave: () => {
                    titleBgTl.timeScale(1.0).reverse();
                    iconPathsPathTl.timeScale(1.0)
                .reverse();
                    titleTextTl.timeScale(1.0).reverse();
                },

                onEnterBack: () => {
                    titleBgTl.timeScale(1.0).play();
                    iconPathsPathTl.timeScale(1.0).play();
                    titleTextTl.timeScale(1.0).play();
                },

                onLeaveBack: () => {
                    titleBgTl.timeScale(1.0).reverse();
                    iconPathsPathTl.timeScale(1.0)
                .reverse();
                    titleTextTl.timeScale(1.0).reverse();
                },
            }
        })

        titleBgTl.fromTo($title.bg, {
            drawSVG: '-50% -50%'
        }, {
            drawSVG: '0% -100%',
            duration: 0.5,
        }).fromTo($sub.bg, {
            drawSVG: '-50% -50%'
        }, {
            drawSVG: '0% -100%',
            duration: 0.5,
        })

        iconPathsPathTl.to($iconPaths, {
            opacity: 1,
            duration: 0.2,
            ease: "expo.out"
        },0.1).to($iconPaths, {
            y: 0,
            x: 0,
            rotate: 0,
            duration: 0.8,
            ease: "expo.out"
        }, 0.3).from(subTextSplit.words, {
            y: 100,
            duration: 1,
        },0.2)

        titleTextTl.from(titleTextSplit.chars, {
            duration: 1,
            scale: 2,
            autoAlpha: 0,
            rotationX: -180,
            transformOrigin: "100% 50%",
            ease: "back",
            stagger: 0.02
        }).from(countTextSplit.chars, {
            duration: 1,
            scale: 2,
            autoAlpha: 0,
            rotationX: 180,
            transformOrigin: "100% 50%",
            ease: "back",
            stagger: 0.02
        }, -0.2)


    });
}
