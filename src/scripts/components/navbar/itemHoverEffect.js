import {
    gsap
} from '../../vendor/gsap-shockingly-green/src/all'


class ItemHoverEffect {
    constructor(items, duration) {
        this.$items = document.querySelectorAll(items)
        this.duration = duration || 0.3

        this.init()
    }

    hover(item) {
        const text1 = item.querySelector('.c-navbar__item-text-1')
        const text2 = item.querySelector('.c-navbar__item-text-2')

        gsap.to(text1, {
            y: -text1.clientHeight,
            duration: this.duration,
            ease: "expo.out"
        })

        gsap.to(text2, {
            y: -text2.clientHeight,
            duration: this.duration,
            ease: "expo.out"
        })

        gsap.to(item, {duration: this.duration, color: '#00C9FF'})

    }

    leave(item) {
        const text1 = item.querySelector('.c-navbar__item-text-1')
        const text2 = item.querySelector('.c-navbar__item-text-2')

        gsap.to(text1, {
            y: 0,
            duration: this.duration,
            ease: "expo.out"
        })

        gsap.to(text2, {
            y: 0,
            duration: this.duration,
            ease: "expo.out"
        })

        gsap.to(item, {duration: this.duration, color: 'hsla(0,0%,100%,.3)'})

    }

    onClick() {
        this.$items.forEach((item, i) => {

            if(item.classList.contains('is-active')) {
                this.hover(item)
            }else {
                this.leave(this.$items[i])
            }


        })
    }

    onHover() {
        this.$items.forEach((item, i) => {

            item.addEventListener('mouseenter', () => {
                if(item.classList.contains('is-active')) return
                this.hover(item)
            })

            item.addEventListener('mouseleave', () => {
                if(item.classList.contains('is-active')) return
                this.leave(item)
            })
        })
    }

    init() {
        const textPraent = this.$items[0].querySelector(
            '.c-navbar__item-text')
        const text1 = this.$items[0].querySelector('.c-navbar__item-text-1')

        gsap.set(textPraent, {
            height: text1.clientHeight
        })

        this.onHover()
    }
}


export default ItemHoverEffect
