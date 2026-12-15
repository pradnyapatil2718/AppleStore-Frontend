import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const shelf = [
    { name: "iPhone", blurb: "Titanium. Faster. Brighter.", tone: "tone-ink" },
    { name: "Mac", blurb: "Power for work that never stops.", tone: "tone-sky" },
    { name: "iPad", blurb: "Draw, write and play anywhere.", tone: "tone-sand" },
    { name: "Watch", blurb: "Your health, on your wrist.", tone: "tone-mint" },
    { name: "AirPods", blurb: "Sound that follows you.", tone: "tone-rose" },
];

function Home() {
    const heroRef = useRef(null);

    // Hero: scroll position drives one CSS variable (--p, 0 to 1). No re-renders.
    useEffect(() => {
        const hero = heroRef.current;
        let frame = 0;

        const update = () => {
            frame = 0;
            const p = Math.min(Math.max(window.scrollY / hero.offsetHeight, 0), 1);
            hero.style.setProperty("--p", p.toFixed(3));
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    // Tiles and shelf cards ease in once, when they first enter the viewport.
    useEffect(() => {
        const items = document.querySelectorAll(".reveal");
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-in");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );
        items.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <nav className="navbar navbar-expand-lg store-nav">
                <div className="container">
                    <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
                        <img
                            src="https://cdn.simpleicons.org/apple/1d1d1f"
                            width="22"
                            height="22"
                            alt="Apple logo"
                        />
                        <span className="fw-semibold">Apple Store</span>
                    </Link>

                    <div className="navbar-nav ms-auto flex-row gap-3">
                        <Link to="/admin" className="nav-link">Admin Login</Link>
                        <Link to="/login" className="nav-link">Customer Login</Link>
                        <Link to="/searchAll" className="nav-link">Search all</Link>
                    </div>
                </div>
            </nav>

            <header className="hero" ref={heroRef}>
                <div className="hero-copy">
                    <h1 className="hero-title">iPhone 18 Pro</h1>
                    <p className="hero-sub">Pro beyond imagination.</p>
                    <div className="hero-actions">
                        <Link to="/searchAll" className="btn btn-primary rounded-pill px-4">Buy</Link>
                        <Link to="/searchAll" className="hero-link">Learn more</Link>
                    </div>
                </div>

                <div className="hero-stage">
                    <img src="/iphone18pro.png" className="hero-phone" alt="iPhone 18 Pro" />
                </div>
            </header>

            <section className="tiles container-fluid">
                <article className="tile tile-light reveal">
                    <h2>Discover Apple</h2>
                    <p>Innovation at its finest.</p>
                    <Link to="/searchAll" className="tile-link">Shop the lineup</Link>
                    <div className="tile-media">
                        <img src="/allp.png" alt="Apple products" />
                    </div>
                </article>

                <article className="tile tile-alt reveal">
                    <h2>Explore our collection</h2>
                    <p>Find your perfect Apple product.</p>
                    <Link to="/searchAll" className="tile-link">Browse everything</Link>
                    <div className="tile-media">
                        <img src="/all.jpg" alt="Apple collection" />
                    </div>
                </article>
            </section>

            <section className="shelf-section">
                <h2 className="shelf-title">Shop by product</h2>
                <div className="shelf" tabIndex={0} aria-label="Product categories">
                    {shelf.map((item) => (
                        <Link
                            key={item.name}
                            to="/searchAll"
                            className={`shelf-card reveal ${item.tone}`}
                        >
                            <h3>{item.name}</h3>
                            <p>{item.blurb}</p>
                            <span className="shelf-cta">Shop {item.name}</span>
                        </Link>
                    ))}
                </div>
            </section>
        </>
    );
}

export default Home;