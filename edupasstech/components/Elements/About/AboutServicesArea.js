import React from 'react';
import Link from 'next/link';

export default function AboutServicesArea() {
  return (
    <section className='services__area pt-110 pb-45'>
      <div className='container'>
        <div className='row'>
          <div className='col-xxl-10 offset-xl-1 '>
            <div
              className='section__title-wrapper section__title-wrapper-4 text-center mb-65 wow fadeInUp'
              data-wow-delay='.3s'
            >
              <h2 className=''>
                EDUPASS Technologies stands as the best web development company?
              </h2>
              <p style={{ textAlign: 'left' }}>
                EDUPASS Technologies Private Limited is an India-based web
                development company. We offer a comprehensive suite of services,
                including web design, application development (WordPress,
                eCommerce, PHP, and more), and UI design.
                {/* With over four years
                of experience, we have successfully served clients across the
                Middle East, Eastern nations, and the globe. */}
              </p>
              <p style={{ textAlign: 'left' }}>
                Our team possesses a proven track record of overcoming
                challenges to deliver successful projects. We have extensive
                expertise spanning diverse industries, which enables us to
                understand and effectively address the unique requirements of
                both local and international clients.
              </p>
            </div>
          </div>
        </div>
        <div className='row'>
          <div
            className='col-xxl-4 col-xl-4 col-lg-4 col-md-4 wow fadeInUp'
            data-wow-delay='.3s'
          >
            <div className='services__item-4 white-bg mb-30'>
              <div className='services__thumb-4 text-center d-flex align-items-end justify-content-center'>
                <img
                  height={'100%'}
                  width={'100%'}
                  src='https://img.freepik.com/premium-vector/creative-ideas-colors_18591-26412.jpg?w=740'
                  alt=''
                />
              </div>
              <div className='services__content-4'>
                <h3 className=''>
                  <Link href='/services-details'>
                    <a>Creativity. Unique Designers.</a>
                  </Link>
                </h3>
                <p>
                  Consolidating strategizing abilities with plan and innovation,
                  we at EDUPASS Technologies, make the top tier website
                  compositions that are powerful and amazing with the customer's
                  objective market.
                </p>
              </div>
            </div>
          </div>
          <div
            className='col-xxl-4 col-xl-4 col-lg-4 col-md-4 wow fadeInUp'
            data-wow-delay='.3s'
          >
            <div className='services__item-4 white-bg mb-30'>
              <div className='services__thumb-4 text-center d-flex align-items-end justify-content-center'>
                <img
                  height={'100%'}
                  width={'100%'}
                  src='https://img.freepik.com/free-vector/flat-design-illustration-web-developers_23-2148817995.jpg?t=st=1710272400~exp=1710276000~hmac=43bd441604f7090b2c515b593f2b0e92431b0fea358d81c66da5f3317b15a0bd&w=826'
                  alt=''
                />
              </div>
              <div className='services__content-4'>
                <h3 className=''>
                  <Link href='/services-details'>
                    <a>Technology. Coding Experts.</a>
                  </Link>
                </h3>
                <p>
                  Our group of engineers work intimately with the clients to
                  break down, code and execute a whole suite of use with
                  extraordinary specialized ability, significant information.
                </p>
              </div>
            </div>
          </div>
          <div
            className='col-xxl-4 col-xl-4 col-lg-4 col-md-4 wow fadeInUp'
            data-wow-delay='.3s'
          >
            <div className='services__item-4 white-bg mb-30'>
              <div className='services__thumb-4 text-center d-flex align-items-end justify-content-center'>
                <img
                  width={'100%'}
                  height={'100%'}
                  src='https://img.freepik.com/premium-vector/traveler-girl-looks-through-binoculars-vector-illustration-isolated-white-background_660899-111.jpg?w=826'
                  alt=''
                />
              </div>
              <div className='services__content-4'>
                <h3 className=''>
                  <Link href='/services-details'>
                    <a>Discover. Explore More.</a>
                  </Link>
                </h3>
                <p>
                  Using new, captivating methods for advanced promoting, we
                  convey excellent arrangements that help you in interfacing
                  with your customers in manners that you haven't envisioned
                  previously.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
