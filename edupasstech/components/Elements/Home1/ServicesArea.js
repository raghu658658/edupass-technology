import React, { useState } from 'react';
import Link from 'next/link';

export default function ServicesArea() {
  const [open, setOpen] = useState('a2');
  return (
    <section className='services__area p-relative pt-150 pb-130'>
      <div className='services__shape'>
        <img
          className='services-circle-1'
          src='/img/icon/services/home-1/circle-1.png'
          alt=''
        />
        <img
          className='services-circle-2'
          src='/img/icon/services/home-1/circle-2.png'
          alt=''
        />
        <img
          className='services-dot'
          src='/img/icon/services/home-1/dot.png'
          alt=''
        />
        <img
          className='services-triangle'
          src='/img/icon/services/home-1/triangle.png'
          alt=''
        />
      </div>
      <div className='container'>
        <div className='row'>
          <div className='col-xxl-6 offset-xxl-3 col-xl-6 offset-xl-3 col-lg-6 col-md-10 offset-md-1 p-0'>
            <div
              className='section__title-wrapper text-center mb-75 wow fadeInUp'
              data-wow-delay='.3s'
            >
              <h2 className='section__title'>
                Software Product Development Company
              </h2>
              <p>
                We design, develop & promote applications for companies of all
                different sizes.
              </p>
            </div>
          </div>
        </div>
        <div className='row'>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
            <div
              className={`services__inner hover__active mb-30 wow fadeInUp ${
                open === 'a1' ? 'active' : ''
              }`}
              onMouseOver={() => setOpen('a1')}
              data-wow-delay='.3s'
            >
              <div className='services__item white-bg text-center transition-3 '>
                <div className='services__icon mb-25 d-flex align-items-end justify-content-center'>
                  <img src='/img/icon/services/home-1/services-1.png' alt='' />
                </div>
                <div className='services__content'>
                  <h3 className='services__title'>
                    <Link href='/services-details'>
                      <a>Design Services</a>
                    </Link>
                  </h3>
                  <p>
                    We'll create the perfect design for your company & make sure
                    it looks great no matter how it's viewed.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
            <div
              className={`services__inner hover__active mb-30 wow fadeInUp ${
                open === 'a2' ? 'active' : ''
              }`}
              onMouseOver={() => setOpen('a2')}
              data-wow-delay='.5s'
            >
              <div className='services__item white-bg mb-30 text-center transition-3'>
                <div className='services__icon mb-25 d-flex align-items-end justify-content-center'>
                  <img src='/img/icon/services/home-1/services-2.png' alt='' />
                </div>
                <div className='services__content'>
                  <h3 className='services__title'>
                    <Link href='/services-details'>
                      <a>Web Application Development</a>
                    </Link>
                  </h3>
                  <p>
                    No matter how simple or complicated your project, our
                    developers will build it to your exact specification.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
            <div
              className={`services__inner hover__active mb-30 wow fadeInUp ${
                open === 'a3' ? 'active' : ''
              }`}
              onMouseOver={() => setOpen('a3')}
              data-wow-delay='.7s'
            >
              <div className='services__item white-bg text-center transition-3'>
                <div className='services__icon mb-25 d-flex align-items-end justify-content-center'>
                  <img src='/img/icon/services/home-1/services-3.png' alt='' />
                </div>
                <div className='services__content'>
                  <h3 className='services__title'>
                    <Link href='/services-details'>
                      <a>Mobile App Development</a>
                    </Link>
                  </h3>
                  <p>
                    Mobile applications development services – Custom, Native or
                    hybrid iOS, Android, and Windows Mobile Apps.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
            <div
              className={`services__inner hover__active mb-30 wow fadeInUp ${
                open === 'a4' ? 'active' : ''
              }`}
              onMouseOver={() => setOpen('a4')}
              data-wow-delay='.9s'
            >
              <div className='services__item white-bg text-center transition-3'>
                <div className='services__icon mb-25 d-flex align-items-end justify-content-center'>
                  <img src='/img/icon/services/home-1/services-4.png' alt='' />
                </div>
                <div className='services__content'>
                  <h3 className='services__title'>
                    <Link href='/services-details'>
                      <a>Web Hosting Services</a>
                    </Link>
                  </h3>
                  <p>
                    With affordable packages designed to suit all types of
                    businesses, our website hosting makes running a business
                    online effortless.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/*  */}
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
            <div
              className={`services__inner hover__active mb-30 wow fadeInUp ${
                open === 'a5' ? 'active' : ''
              }`}
              onMouseOver={() => setOpen('a5')}
              data-wow-delay='.3s'
            >
              <div className='services__item white-bg text-center transition-3 '>
                <div className='services__icon mb-25 d-flex align-items-end justify-content-center'>
                  <img src='/img/icon/services/home-1/services-1.png' alt='' />
                </div>
                <div className='services__content'>
                  <h3 className='services__title'>
                    <Link href='/services-details'>
                      <a>Online Marketing Services</a>
                    </Link>
                  </h3>
                  <p>
                    Boost your website traffic & brand popularity with help from
                    our digital marketing team.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
            <div
              className={`services__inner hover__active mb-30 wow fadeInUp ${
                open === 'a6' ? 'active' : ''
              }`}
              onMouseOver={() => setOpen('a6')}
              data-wow-delay='.3s'
            >
              <div className='services__item white-bg text-center transition-3 '>
                <div className='services__icon mb-25 d-flex align-items-end justify-content-center'>
                  <img src='/img/icon/services/home-1/services-1.png' alt='' />
                </div>
                <div className='services__content'>
                  <h3 className='services__title'>
                    <Link href='/services-details'>
                      <a>Rich Internet Applications</a>
                    </Link>
                  </h3>
                  <p>
                    Our RIA meets your business goals with user-friendly UI,
                    advanced features and robust functionality.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/*  */}
        </div>
      </div>
    </section>
  );
}
