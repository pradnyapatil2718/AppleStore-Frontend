import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function IphoneAnimation() {

    const sectionRef = useRef(null);
    const imageRef = useRef(null);

    useEffect(() => {

        const animation = gsap.context(() => {

            gsap.fromTo(
                imageRef.current,
                {
                    opacity: 0,
                    scale: 0.7,
                    y: 100
                },
                {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    duration: 1.5,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                        toggleActions: "play none none reverse"
                    }
                }
            );

        }, sectionRef);

        return () => animation.revert();

    }, []);

    return (
        <section className="iphone-animation" ref={sectionRef}>

            <div className="iphone-content">
                <h1>iPhone 18 Pro</h1>
                <h2>Pro beyond imagination.</h2>
                <p>Discover the next generation of innovation.</p>

                <a href="/searchAll" className="iphone-buy">
                    Explore Products
                </a>
            </div>

            <img
                ref={imageRef}
                src="/iphone18pro.png"
                alt="iPhone 18 Pro"
                className="iphone-product"
            />

        </section>
    );
}

export default IphoneAnimation;