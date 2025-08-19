'use client';
import Mail1 from '@/assets/img/icons/mail1.svg';
import Sublogo from '@/assets/img/icons/sublogo1.svg';
import Logo1 from '@/assets/img/logo/logo1.png';
import { currentYear } from '@/helper/constants';
import Aos from 'aos';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    budget: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<null | { ok: boolean; msg: string }>(
    null
  );

  useEffect(() => {
    Aos.init({ duration: 1000, once: true });
    return () => {
      Aos.refresh();
    };
  }, []);

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Failed to send');
      setStatus({
        ok: true,
        msg: 'Message sent! I will get back to you shortly.',
      });
      setForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        budget: '',
        message: '',
      });
    } catch (err: any) {
      setStatus({ ok: false, msg: err?.message || 'Something went wrong.' });
    } finally {
      setSubmitting(false);
    }
  };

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
                  <h2
                    className="head"
                    data-aos="fade-left"
                    data-aos-duration={1100}
                  >
                    Mind, <span>Lets Talk</span>
                  </h2>
                </div>
                <div className="space50" />
                <form onSubmit={onSubmit}>
                  <div
                    className="contact-boxarea"
                    data-aos="zoom-in"
                    data-aos-duration={1000}
                  >
                    <h3>Let’s Work Together!</h3>
                    <div className="space12" />
                    <Row>
                      <Col lg={6} md={6}>
                        <div className="input-area">
                          <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={form.name}
                            onChange={onChange}
                            required
                          />
                        </div>
                      </Col>
                      <Col lg={6} md={6}>
                        <div className="input-area">
                          <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={onChange}
                            required
                          />
                        </div>
                      </Col>
                      <Col lg={6} md={6}>
                        <div className="input-area">
                          <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={form.phone}
                            onChange={onChange}
                          />
                        </div>
                      </Col>
                      <Col lg={6} md={6}>
                        <div className="input-area">
                          <input
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            value={form.subject}
                            onChange={onChange}
                          />
                        </div>
                      </Col>
                      <Col lg={12}>
                        <div className="input-area">
                          <input
                            type="text"
                            name="budget"
                            placeholder="Your Budget (optional)"
                            value={form.budget}
                            onChange={onChange}
                          />
                        </div>
                      </Col>
                      <Col lg={12}>
                        <div className="input-area">
                          <textarea
                            name="message"
                            placeholder="Message"
                            value={form.message}
                            onChange={onChange}
                            required
                          />
                        </div>
                      </Col>
                      <Col lg={12}>
                        <div className="input-area">
                          <button
                            type="submit"
                            className="vl-btn1"
                            disabled={submitting}
                          >
                            {submitting ? 'Sending…' : 'Send'}{' '}
                            <Image src={Mail1} alt="" />
                          </button>
                        </div>
                      </Col>
                      {status && (
                        <Col lg={12}>
                          <div
                            className={`input-area ${
                              status.ok ? 'text-success' : 'text-danger'
                            }`}
                            style={{ marginTop: 12 }}
                          >
                            {status.msg}
                          </div>
                        </Col>
                      )}
                    </Row>
                  </div>
                </form>
              </Col>
              <Col lg={12}>
                <div className="space50" />
                <div className="footer-area">
                  <div className="btn-area1">
                    <Link href="/">
                      <Image src={Logo1} alt="" />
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
  );
};

export default Contact;
