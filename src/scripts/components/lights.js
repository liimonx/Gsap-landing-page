import {
    gsap
} from '../vendor/gsap-shockingly-green/src/all'


const $lights = document.querySelectorAll('.c-lights')

if ($lights.length) {
    setMargin()

    window.addEventListener('resize',()=> {
        setMargin()
    })


    function setMargin() {
        let margin = (window.innerWidth + 40) / 15

        $lights.forEach(light => {
            light.beams = light.querySelectorAll('.c-lights__beam')


            light.beams.forEach((beam, i) => {
                if (i > 0) {
                    gsap.set(beam, {
                        marginLeft: margin - 2
                    })
                }

            })

        })
    }
}
