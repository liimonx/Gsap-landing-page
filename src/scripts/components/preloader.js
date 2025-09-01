import {
    gsap,
    DrawSVGPlugin,
} from '../vendor/gsap-shockingly-green/src/all'
gsap.registerPlugin(DrawSVGPlugin)

const $preloader = document.querySelector('.c-preloader')

// Only proceed if preloader element exists
if ($preloader) {
    const $preloaderRect = document.querySelector('.c-preloader rect')
    
    // Only proceed if preloader rect exists
    if ($preloaderRect) {
        $preloader.rect = $preloaderRect
        
        let tl = gsap.timeline({repeat:-1, repeatDelay: 0});
        
        gsap.set($preloader.rect, {drawSVG:"10% 150%"})
        
        tl.to($preloader.rect, {duration: 0.4, drawSVG:"200% 200%"})
        
        window.addEventListener('load', () => {
            gsap.to($preloader, {autoAlpha: 0})
        })
    }
}
