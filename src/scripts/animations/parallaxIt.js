import gsap from "../vendor/gsap-shockingly-green/src/gsap-core";

const $root = document.querySelector('.o-root'),
    rect = $root.getBoundingClientRect(),
    mouse = {
        x: 0,
        y: 0,
        moved: false
    }

if($root && window.innerWidth > 1024) {
    $root.addEventListener('mousemove', (e)=> {
        mouse.moved = true;
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    })

    gsap.ticker.add(tickerFunction);

    function tickerFunction() {
        if (mouse.moved){
            parallaxIt(".c-section-headeing", -50);
            parallaxIt(".o-section-content", -30);
            parallaxIt(".o-page-bg__image", -30);
            parallaxIt(".o-hero__content", -30);

            parallaxIt(".c-bg-shape", -50);
            parallaxIt(".o-page-bg__conner", -50);
            parallaxIt(".o-page-bg__ovals", -50);
            parallaxIt(".c-hero-bg__image", -50);
            parallaxIt(".c-hero-bg__lights", -50);
            parallaxIt(".c-scroller-line", -40);
            parallaxIt(".c-hero-bg__grid", -40);


            parallaxIt(".o-footer__container", -40);
            parallaxIt(".o-footer__bg-image--front", -30);
            parallaxIt(".o-footer__bg-image--back", -40);
            parallaxIt(".o-footer__lights", -40);
          }
          mouse.moved = false;
    }


    function parallaxIt(target, movement) {
        gsap.to(target, 0.5, {
          x: (mouse.x - rect.width / 2) / rect.width * movement,
        });
    }

}

