import gsap from "../../vendor/gsap-shockingly-green/src/gsap-core"

const $navbar = document.querySelector('.o-header__navbar')
const $navbarItems = $navbar.querySelectorAll('.c-navbar__item')
const $navbarBtn = $navbar.querySelector('.c-navbar__btn')
const $toggler = document.querySelector('.o-header__toggler')
const $togglerBar = document.querySelectorAll('.o-header__toggler span')

if ($navbar && $toggler && window.innerWidth < 1023) {
    let isOpen = 0

    $toggler.addEventListener('click', () => {
        if (isOpen == 0) {
            open()
        } else {
            close()
        }
    })

    $navbarItems.forEach(element => {
        element.addEventListener('click', () => {
            close()
        })
    });


    const itemTl = gsap.timeline().pause()

    itemTl.from([$navbarItems, $navbarBtn], {
        autoAlpha: 0,
        y: 100,
        stagger: {
            each: 0.1,
        },
    },0).to($togglerBar[0], {
        rotate: 45,
        y: 9,
    },0).to($togglerBar[2], {
        rotate: -45,
        y: -8,
    },0).to($togglerBar[1], {
        x: 30,
        duration: 0.2
    },0)


    function open() {
        isOpen = !0

        itemTl.timeScale(1.0).play()

        gsap.to($navbar, {
            height: window.innerHeight
        })

    }

    function close() {
        isOpen = 0

        itemTl.timeScale(1.0).reverse()

        gsap.to($navbar, {
            height: 0
        })
    }

}
