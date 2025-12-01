var crsr = document.querySelector("#cursor")
var crsr_blur = document.querySelector("#cursor-blur")
document.addEventListener("mousemove",function(dets){
    crsr.style.transform = `translate(${dets.x - 10}px, ${dets.y - 10}px)`;
    crsr_blur.style.transform = `translate(${dets.x - 250}px, ${dets.y - 250}px)`;
})

// GSAP animation for hero section text
const heroHeading = document.querySelector(".hero-content h2");

gsap.from(heroHeading, {
    y: 50,  /* Start from slightly above its final position to move downwards */
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});

// GSAP animation for hero image
const heroImage = document.querySelector(".hero img");

gsap.to(heroImage, {
    x: 0, /* Animate to its natural position */
    opacity: 1, /* Fade in */
    ease: "power3.out"
});

// GSAP animation for About Us section
gsap.from("#about-us-in h3", {
    y: -50, /* Start from above */
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
        trigger: "#about-us-in h3",
        scroller: "body",
        start: "top 80%", // When the top of the element hits 80% of the viewport
        toggleActions: "play none none reverse"
    }
});

gsap.from("#about-us-in p", {
    y: 50, /* Start from below */
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
    stagger: 0.2, // Stagger paragraphs
    scrollTrigger: {
        trigger: "#about-us-in",
        scroller: "body",
        start: "top 75%", // When the top of the element hits 75% of the viewport
        toggleActions: "play none none reverse"
    }
});

