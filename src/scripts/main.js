import {
    gsap,
    DrawSVGPlugin
} from './vendor/gsap-shockingly-green/src/all'

import './components/preloader'


import './animations/smooth-scroll'
import './animations/page-bg'
import './animations/parallaxIt'


import './components/navbar/navbar'
import './components/navbar//mobile-navbar'
import './components/button'
import './components/slanted'
import './components/rotate-block'
import './components/image-stack'
import './components/scroller-line'
import './components/hero-bg'
import './components/lights'
import './components/section-headeing'
import './components/oval'
import './components/section-nav'
import './components/scrollspy'
import './components/w3-custom-Select'


import './sections/hero'
import './sections/footer'

// Import services
import appService from './services/appService';
window.appService = appService;

// Import and expose HtmlExplorer globally
import HtmlExplorer from './components/HtmlExplorer';
window.HtmlExplorer = HtmlExplorer;

// Initialize appService if on app-service page
if (window.location.pathname.includes('app-service.html')) {
    appService.init().then(() => {
        console.log('App Service initialized successfully');
    }).catch(error => {
        console.error('Failed to initialize App Service:', error);
    });
}

// gsap.registerPlugin(DrawSVGPlugin)

// let tl = gsap.timeline({repeat:-1, yoyo:true, repeatDelay: 1});

// gsap.set('.rect', {drawSVG:"50% 50%"}, )

// tl.to('.rect', {duration: 1, drawSVG:"100%"})
