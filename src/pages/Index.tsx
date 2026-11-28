import { useEffect } from "react";
import { Col, Container, Row } from "react-bootstrap";
import Aos from "aos";
import TopNav from "@/components/TopNav";
import IconVertical from "@/components/IconVertical";
import SidebarPage from "@/components/Sidebar";
import Main from "@/components/Main";
import About from "@/components/About";
import Service from "@/components/Service";
import Skills from "@/components/Skills";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";

const Index = () => {
  useEffect(() => {
    Aos.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="body1">
      <TopNav />
      <IconVertical />
      <div className="main-hero-area">
        <Container>
          <Row>
            <Col lg={4}>
              <div className="personal-contact-box">
                <SidebarPage />
              </div>
            </Col>
            <Col lg={8}>
              <div data-bs-spy="scroll" data-bs-target="#list-example" data-bs-smooth-scroll="true" className="scrollspy-example" tabIndex={0}>
                <Main />
                <About />
                <Service />
                <Skills />
                <Portfolio />
                <Testimonials />
                <Blog />
                <Contact />
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default Index;
