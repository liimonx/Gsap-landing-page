import {
    gsap
} from '../vendor/gsap-shockingly-green/src/all'

const $blocks = document.querySelectorAll('.c-rotate-block')

if($blocks) {
    $blocks.forEach(block => {
        block.inner = block.querySelector('.c-rotate-block__inner')
        block.image = block.querySelector('.c-rotate-block__image')

        const url = block.image.src;
        const img = new Image;

        img.onload = function() {
            gsap.set(block.inner, {width: img.width, height: img.height})
        };

        img.src = url;
    })
}
