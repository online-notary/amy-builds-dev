'use client'
import Mail1 from '@/assets/img/icons/mail1.svg'
import Sublogo from '@/assets/img/icons/sublogo1.svg'
import Logo1 from '@/assets/img/logo/Amy.png'
import { currentYear } from '@/helper/constants'
import Image from 'next/image'
import Link from 'next/link'
import { Col, Container, Row } from 'react-bootstrap'
import { BOOKING_URL, EMAIL, JOTFORM_URL } from './site-config'

const Contact = () => {
  return (
    <>
      <div id="list-item-8">
        <div className="contact-section-area">
          <Container>
            <Row>
              <Col lg={12}>
                <div className="contact-heading heading1">
                  <h5 data-aos="fade-left" data-aos-duration={900}>
                    <Image src={Sublogo} alt="" />
                    Contact Me
                  </h5>
                  <div className="space24" />
                  <h2 data-aos="fade-left" data-aos-duration={1000}>
                    Have Any Project in
                  </h2>
                  <div className="space24" />
                  <h2 className="head" data-aos="fade-left" data-aos-duration={1100}>
                    Mind, <span>Let’s Talk</span>
                  </h2>
                </div>
                <div className="space50" />
                <div className="contact-boxarea" data-aos="zoom-in" data-aos-duration={1000}>
                  <h3>Let’s Work Together!</h3>
                  <div className="space12" />
                  <p>
                    Book a free 20-minute call, email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, or send a message below.
                  </p>
                  <div className="space24" />
                  <div className="input-area">
                    <Link href={BOOKING_URL} target="_blank" rel="noreferrer" className="vl-btn1">
                      Book a Free 20-Minute Call <Image src={Mail1} alt="" />
                    </Link>
                  </div>
                  <div className="space32" />
                  <iframe
                    title="Contact form"
                    src={JOTFORM_URL}
                    loading="lazy"
                    style={{ width: '100%', height: 640, border: 0, borderRadius: 8, background: '#fff' }}
                  />
                </div>
              </Col>
              <Col lg={12}>
                <div className="space50" />
                <div className="footer-area">
                  <div className="btn-area1">
                    <Link href="#list-item-1">
                      <Image src={Logo1} alt="Amy Builds" />
                    </Link>
                  </div>
                  <p>© {currentYear} Amy Patterson. All Rights Reserved.</p>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </>
  )
}

export default Contact
