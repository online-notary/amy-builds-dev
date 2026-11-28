'use client'
import Sublogo1 from '@/assets/img/icons/sublogo1.svg'
import Image from 'next/image'
import { Col, Container, Row } from 'react-bootstrap'
import { FaStar } from 'react-icons/fa6'

const testimonials = [
  { quote: 'She assumed responsibilities for two of my incomplete projects, quickly grasping complex concepts and delivering a SharePoint-based user interface under a tight deadline. Amy is a hard worker, customer focused, a creative self-starter, and was an asset to our team.', name: 'Richard Dominguez', role: 'Senior Enterprise Applications Administrator, Jackson Walker LLP', lg: 7 },
  { quote: 'She jumped in on a project for the Accounting group and not only did she create what we needed but she also updated what had been created the prior year by someone else.', name: 'Donna (Clark) MacDonald', role: 'Winstead PC', lg: 5 },
  { quote: 'Give her a problem to solve, describe what you are looking for, and turn her loose. Amy combines her technical skills and a positive creative vibe to help turn ideas into solutions.', name: 'John Barney', role: 'Director of IT Innovation', lg: 5 },
  { quote: 'Amy is an intelligent, creative and positive team player. She will research solution options to ensure the best selection is implemented. Amy participated on several highly visible, successful projects that have made a positive impact for the firm.', name: 'Lisa Reznicek', role: 'IT Portfolio Manager', lg: 7 },
  { quote: 'I found her to be an extremely hard-working professional with a positive, can-do attitude. Amy has excellent research skills and the ability to think outside the box when presented with new challenges.', name: 'Lori Lamkins', role: 'Senior IT Program / Project Manager', lg: 12 },
]

const initials = (name: string) =>
  name.replace(/\(.*?\)/g, '').split(' ').filter(Boolean).map((w) => w[0]).slice(0, 2).join('')

const Testimonial = () => {
  return (
    <>
      <div id="list-item-6">
        <div className="testimonial-section-area">
          <Container>
            <Row>
              <Col lg={12}>
                <div className="testimonial-header heading1">
                  <h5 data-aos="fade-left" data-aos-duration={900}>
                    <Image src={Sublogo1} alt="" />
                    Testimonial
                  </h5>
                  <div className="space24" />
                  <h2 data-aos="fade-left" data-aos-duration={1000}>
                    What People Say
                  </h2>
                  <div className="space24" />
                  <h2 className="head" data-aos="fade-left" data-aos-duration={1100}>
                    About <span> My Work</span>
                  </h2>
                </div>
                <div className="space60" />
              </Col>
              {testimonials.map((t, i) => (
                <Col lg={t.lg} md={t.lg === 12 ? 12 : 6} key={t.name} data-aos="zoom-in" data-aos-duration={900 + (i % 2) * 100}>
                  <div className="testimonial-boxarea">
                    <div className="list">
                      <ul aria-label="5 stars">
                        {[0, 1, 2, 3, 4].map((n) => (
                          <li key={n}>
                            <FaStar className="fa-solid" />
                          </li>
                        ))}
                      </ul>
                      <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={20}
                      viewBox="0 0 24 20"
                      fill="none"
                    >
                      <path
                        d="M13.077 4.99278C13.077 6.16612 13.3836 7.15145 13.997 7.94878C14.4316 8.49812 15.0214 8.859 15.7663 9.03145C16.4996 9.20212 17.193 9.21412 17.8196 9.06878C18.033 10.3354 17.6863 11.6768 16.8063 13.0981C15.9245 14.5186 14.7876 15.5866 13.3956 16.3021L15.5036 19.3354C16.5703 18.8074 17.5836 18.1381 18.517 17.3288C19.4636 16.5194 20.3036 15.5888 21.0503 14.5368C21.797 13.4848 22.357 12.2968 22.717 10.9501C23.077 9.60345 23.177 8.23012 23.005 6.81678C22.781 4.95012 22.1783 3.45678 21.197 2.35011C20.2165 1.22923 18.9952 0.668781 17.533 0.668781C16.2463 0.668781 15.1783 1.05545 14.333 1.83945C13.4965 2.60745 13.0787 3.65989 13.0796 4.99678L13.077 4.99278ZM0.911625 4.99278C0.911625 6.16612 1.21829 7.15145 1.83162 7.94878C2.26718 8.50878 2.85696 8.87189 3.60096 9.03812C4.34763 9.20256 5.03207 9.21234 5.65429 9.06745C5.86762 10.3208 5.53429 11.6674 4.65162 13.0941C3.77163 14.5074 2.63563 15.5741 1.24363 16.2941L3.34629 19.3354C4.41385 18.8074 5.41829 18.1386 6.35962 17.3288C7.31482 16.5074 8.16322 15.5694 8.88496 14.5368C9.62629 13.4834 10.1783 12.2968 10.5383 10.9501C10.904 9.6045 11.0023 8.20023 10.8276 6.81678C10.6063 4.95012 10.0063 3.45678 9.02762 2.35011C8.04985 1.23723 6.83074 0.680782 5.37029 0.680782C4.0814 0.679005 3.01385 1.06878 2.16762 1.85011C1.33118 2.61811 0.912514 3.67056 0.911625 5.00745V4.99278Z"
                        fill="white"
                      />
                    </svg>
                    </div>
                    <div className="space20" />
                    <p>“{t.quote}”</p>
                    <div className="space24" />
                    <div className="mans-area">
                      <div className="man">
                        <span className="initials-avatar" aria-hidden="true">{initials(t.name)}</span>
                      </div>
                      <div className="content">
                        <a href="#list-item-6">{t.name}</a>
                        <p>{t.role}</p>
                      </div>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </Container>
        </div>
      </div>
    </>
  )
}

export default Testimonial
