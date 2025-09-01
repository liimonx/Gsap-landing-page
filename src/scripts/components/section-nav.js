import {
    gsap,
    MorphSVGPlugin,
} from '../vendor/gsap-shockingly-green/src/all'
gsap.registerPlugin(MorphSVGPlugin)

const $sectionNav = document.querySelector('.c-section-nav')

const AnglePath = `M13.6035 12.4551C14.043 12.0156 14.043 11.2832 13.6035 10.8438L4.13086 1.32227C3.64258 0.882812 2.91016 0.882812 2.4707 1.32227L1.34766 2.44531C0.908203 2.88477 0.908203 3.61719 1.34766 4.10547L8.86719 11.625L1.34766 19.1934C0.908203 19.6816 0.908203 20.4141 1.34766 20.8535L2.4707 21.9766C2.91016 22.416 3.64258 22.416 4.13086 21.9766L13.6035 12.4551Z`
const linePath = `M2.08301 0.0678711L9.05322 18H7.14893L0.178711 0.0678711H2.08301Z`


function sectionNavItemOnClick() {
    if($sectionNav) {
        const $items = $sectionNav.querySelectorAll('.c-section-nav__item')

        $items.forEach((item, j) => {
            if(item.classList.contains('is-active')) {
                toAngle(item)
            }else {
                toLine($items[j])
            }
        })
    }
}

function sectionNavItemOnHover() {
    if($sectionNav) {
        const $items = $sectionNav.querySelectorAll('.c-section-nav__item')

        $items.forEach((item, i) => {

            item.addEventListener('mouseenter', ()=> {
                if(item.classList.contains('is-active')) return
                toAngle(item)
            })

            item.addEventListener('mouseleave', ()=> {
                if(item.classList.contains('is-active')) return
                toLine(item)
            })
        })


    }
}


function toLine(item) {
    const line = item.querySelector('.c-section-nav__icon-line')
    gsap.to(line, {duration: 0.2,fill: '#ffffff', morphSVG: linePath})
    gsap.to(item, {duration: 0.2, color: '#ffffff'})
}

function toAngle(item) {
    const line = item.querySelector('.c-section-nav__icon-line')
    gsap.to(line, {duration: 0.2,fill: '#00C9FF', morphSVG: AnglePath})
    gsap.to(item, {duration: 0.2, color: '#00C9FF'})

}

sectionNavItemOnHover()



export default sectionNavItemOnClick
