import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import ReCAPTCHA from 'react-google-recaptcha';
import { Resend } from 'resend';
import { EmailTemplate } from '../../templates/email_template';
import axios from 'axios';
export default function ContactArea() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [verified, setVerified] = useState(false);
  const [response, setResponse] = useState(false);

  useEffect(() => {
    if (response) {
      setTimeout(() => {
        setResponse(false);
      }, 5000);
    }
    setName('');  
    setEmail('');
    setSubject('');
    setMessage('');
  },[response])

  console.log(name, email, subject, message, verified)

  return (
    <section className='contact__area pt-100 pb-50 p-relative z-index-1'>
      <div className='container'>
        <div className='row'>
          <div className='col-xxl-10 offset-xxl-1 col-xl-10 offset-xl-1 col-lg-10 offset-lg-1'>
            <div
              className='contact__wrapper white-bg mt--70 p-relative z-index-1 wow fadeInUp'
              data-wow-delay='.3s'
            >
              <div className='row'>
                <div className='col-xxl-6 col-xl-6 col-lg-6 col-md-6'>
                  <div className='contact__info pr-80'>
                    <h3 className='contact__title'>Let&#39;s talk</h3>

                    <div className='contact__details'>
                      <ul>
                        <li>
                          <h4>Our Location</h4>
                          <p>
                            EDUPASS Technologies Karpagam Innovation and
                            incubation Council KARPAGAM ACADEMY OF HIGHER
                            EDUCATION Eachanari Post, Coimbatore – 641 021,
                            Tamil Nadu, India.
                          </p>
                        </li>
                        <li>
                          <h4>Email Adress</h4>
                          <p>
                            <Link href='/mailto:info@edupasstech.com'>
                              <a>info@edupasstech.com</a>
                            </Link>
                          </p>
                        </li>
                        <li>
                          <h4>Hotline Number</h4>
                          <p>
                            <Link href='/tel:+919994027264'>
                              <a>+919994027264</a>
                            </Link>
                          </p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className='col-xxl-6 col-xl-6 col-lg-6 col-md-6'>
                  <div className='contact__form'>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        async function sendEmail() {
                          const data = await axios.post('/api/send', {
                            name: name,
                            email: email,
                            subject: subject,
                            message: message,
                          });

                          if (data.status === 200) {
                            setResponse(true);
                          } else {
                            alert('Something went wrong, please try again');
                          }
                        }

                        sendEmail();
                      }}
                    >
                      <input
                        onChange={(e) => setName(e.target.value)}
                        type='text'
                        placeholder='Name'
                        value={name}
                      />
                      <input
                        onChange={(e) => setEmail(e.target.value)}
                        type='email'
                        placeholder='Email'
                        value={email}
                      />
                      <input
                        onChange={(e) => setSubject(e.target.value)}
                        type='subject'
                        placeholder='Subject'
                        value={subject}
                      />
                      <textarea
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder='Message'
                        value={message}
                      ></textarea>
                      <ReCAPTCHA
                        className='pb-5'
                        sitekey='6LfdEq8pAAAAAIR975Uq_fjH11v46XDLCRy8SZZ1'
                        onChange={(e) => {
                          setVerified(true);
                        }}
                      ></ReCAPTCHA>
                      <button
                        disabled={!verified}
                        type='submit'
                        className='w-btn w-btn-blue-5 w-btn-6 w-btn-14'
                      >
                        Send Message
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {response ? (
        <div className='reponse'>Contact form submitted successfully</div>
      ) : null}
    </section>
  );
}
