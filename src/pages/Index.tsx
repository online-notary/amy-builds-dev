import { Container, Row, Col } from 'react-bootstrap';
import { useEffect } from 'react';
import Aos from 'aos';

const Index = () => {
  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: true,
    });
    return () => {
      Aos.refresh();
    };
  }, []);

  return (
    <div className="body1">
      <div className="main-hero-area parallaxie">
        <Container>
          <Row>
            <Col lg={4}>
              <div className="personal-contact-box">
                <div className="reveal-item rounded img1 image-anime" data-aos="reveal-item">
                  <div className="reveal-animation reveal-end reveal-primary aos" data-aos="reveal-end" />
                  <img className="w-100" src="/assets/img/all-images/hero/hero-img.png" alt="Portfolio" />
                </div>
                <div className="space18" />
                <h3>Your Name</h3>
                <div className="space16" />
                <p>
                  Hi, I'm a dedicated designer with years of experience
                  creating meaningful digital experiences.
                </p>
              </div>
            </Col>
            <Col lg={8}>
              <div data-bs-spy="scroll" data-bs-target="#list-example" data-bs-smooth-scroll="true" className="scrollspy-example" tabIndex={0}>
                <div id="list-item-1">
                  <div className="hero-heading-area heading1">
                    <h1 data-aos="fade-left" data-aos-duration={900}>
                      Welcome to Portfolio
                    </h1>
                    <div className="space24" />
                    <p data-aos="fade-left" data-aos-duration={1100}>
                      Your gateway to innovative design, seamless user experiences, and
                      impactful solutions. Turning complex ideas into user-friendly
                      designs.
                    </p>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default Index;
