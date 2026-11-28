'use client'
import Bars from '@/assets/img/icons/bars-icons1.svg'
import Mail1 from '@/assets/img/icons/mail1.svg'
import Logo from '@/assets/img/logo/Amy.png'
import Logo2 from '@/assets/img/logo/logo2.png'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Col, Container, Offcanvas, Row } from 'react-bootstrap'
import { FaLinkedinIn } from 'react-icons/fa6'
import ThemeToggle from './ThemeToggle'
import { BOOKING_URL, LINKEDIN_URL } from './site-config'

const TopNav = () => {
  const [show, setShow] = useState(false)

  const handleClose = () => setShow(false)
  const handleShow = () => setShow(true)
  return (
    <>
      <header>
        <div className="header-area homepage1 header header-sticky " id="header">
          <Container>
            <Row>
              <Col lg={12}>
                <div className="header-elements">
                  <div className="site-logo">
                    <Link href="#list-item-1">
                      <Image src={Logo} alt="Amy Builds" />
                    </Link>
                  </div>
                  <div className="btn-area d-lg-flex">
                    <ThemeToggle />
                    <Link href={BOOKING_URL} target="_blank" rel="noreferrer" className="vl-btn1">
                      HIRE ME&nbsp;
                      <span>
                        <Image src={Mail1} alt="" />
                      </span>
                    </Link>
                    <button onClick={handleShow} className="hamburger_menu" data-bs-toggle="offcanvas" role="button" aria-controls="offcanvasMenu">
                      <Image src={Bars} alt="" />
                    </button>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </header>

      <Offcanvas show={show} onHide={handleClose} placement="end" scroll={true} className="header-site-icon">
        <div className="slide-bar slide-bar1" style={{ padding: '50px' }}>
          <div className="sidebar-info">
            <div className="sidebar-logo">
              <Link href="#list-item-1">
                <Image src={Logo2} alt="Amy Builds" />
              </Link>
            </div>
            <div className="sidebar-content" onClick={handleClose}>
              <ul>
                <li>
                  <a href="#list-item-1">Home</a>
                </li>
                <li>
                  <a href="#list-item-2">About</a>
                </li>
                <li>
                  <a href="#list-item-3">Services</a>
                </li>
                <li>
                  <a href="#list-item-4">Skills</a>
                </li>
                <li>
                  <a href="#list-item-5">Portfolio</a>
                </li>
                <li>
                  <a href="#list-item-6">Testimonials</a>
                </li>
                <li>
                  <a href="#list-item-8">Contact</a>
                </li>
              </ul>
            </div>
            <div className="space32" />
            <div className="space16" />
            <div className="btn-area">
              <Link href={BOOKING_URL} target="_blank" rel="noreferrer" className="vl-btn1">
                Book a free call <Image src={Mail1} alt="" />
              </Link>
            </div>
            <div className="space40" />
            <div className="social-link-area">
              <h3 className="sidebar-heading">Social Links</h3>
              <ul>
                <li>
                  <Link href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <FaLinkedinIn className="fa-brands" />
                  </Link>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </Offcanvas>
    </>
  )
}

export default TopNav
