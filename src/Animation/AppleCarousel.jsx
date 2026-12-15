import Carousel from 'react-bootstrap/Carousel';
import { Link } from 'react-router-dom';

function AppleCarousel() {

    return (
        <Carousel fade interval={4000} indicators={true} controls={true}>

            <Carousel.Item>
                <div className="apple-slide">
                    <div className="slide-content">
                        <h1>iPhone 18 Pro</h1>
                        <p>Pro beyond imagination.</p>
                        <Link to="/searchAll" className="apple-button">
                            Explore
                        </Link>
                    </div>

                    <img src="/iphone18pro.png" alt="iPhone 18 Pro" />
                </div>
            </Carousel.Item>

            <Carousel.Item>
                <div className="apple-slide">
                    <div className="slide-content">
                        <h1>Discover Apple</h1>
                        <p>Innovation at its finest.</p>
                        <Link to="/searchAll" className="apple-button">
                            Explore
                        </Link>
                    </div>

                    <img src="/allp.png" alt="Apple Products" />
                </div>
            </Carousel.Item>

            <Carousel.Item>
                <div className="apple-slide">
                    <div className="slide-content">
                        <h1>Apple Collection</h1>
                        <p>Find something extraordinary.</p>
                        <Link to="/searchAll" className="apple-button">
                            Shop Now
                        </Link>
                    </div>

                    <img src="/all.jpg" alt="Apple Collection" />
                </div>
            </Carousel.Item>

        </Carousel>
    );
}

export default AppleCarousel;