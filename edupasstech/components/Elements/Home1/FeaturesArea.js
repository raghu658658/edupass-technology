import React from 'react';
import Link from 'next/link';

export default function FeaturesArea() {
  return (
    <section className='features__area pt-60 pb-10 p-relative overflow-y-visible'>
      <div className='circle-animation features'>
        <span></span>
      </div>
      <div className='features__shape'>
        <img
          className='features-circle-1'
          src='/img/icon/features/home-1/circle-1.png'
          alt=''
        />
      </div>
      <div className='container'>
        <div className='row'>
          <div className='col-xxl-6 col-xl-6 col-lg-6'>
            <div
              className='section__title-wrapper mb-65 wow fadeInUp'
              data-wow-delay='.3s'
            >
              <h2 className='section__title'>
                EDUPASS Technologies Development & Process
              </h2>
              <p>
                Over the last few years, podcasts have become a role in the
                online landscape.
              </p>
            </div>
          </div>
        </div>
        <div className='row'>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
            <div
              className='features__item mb-30 wow fadeInUp'
              data-wow-delay='.3s'
            >
              <div className='features__icon mb-35'>
                <span className='gradient-pink'>
                  <i className='far fa-heart-rate'></i>
                </span>
              </div>
              <h3 className='features__title'>Planning</h3>
              <p>Project Analysis, Consultation & Research </p>
            </div>
          </div>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
            <div
              className='features__item mb-30 wow fadeInUp pl-15'
              data-wow-delay='.5s'
            >
              <div className='features__icon mb-35'>
                <span className='gradient-blue'>
                  <i className='fal fa-chart-pie-alt'></i>
                </span>
              </div>
              <h3 className='features__title'>Design</h3>
              <p>Wireframes, Design Concepts, Revisions & Finalisation</p>
            </div>
          </div>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
            <div
              className='features__item mb-30 wow fadeInUp pl-45'
              data-wow-delay='.7s'
            >
              <div className='features__icon mb-35'>
                <span className='gradient-yellow'>
                  <i className='fal fa-tag'></i>
                </span>
              </div>
              <h3 className='features__title'>Development</h3>
              <p>
                HTML/CSS, Content Integration, Programming Code for Custom
                Requirements
              </p>
            </div>
          </div>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 d-lg-flex justify-content-end'>
            <div
              className='features__item mb-30 wow fadeInUp'
              data-wow-delay='.9s'
            >
              <div className='features__icon mb-35'>
                <span className='gradient-purple'>
                  <i className='fal fa-layer-group'></i>
                </span>
              </div>
              <h3 className='features__title'>Testing</h3>
              <p>
                Performance Testing, Security Testing, Automation Testing,
                Embedded Testing, Software Testing
              </p>
            </div>
          </div>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 d-lg-flex justify-content-end'>
            <div
              className='features__item mb-30 wow fadeInUp'
              data-wow-delay='.9s'
            >
              <div className='features__icon mb-35'>
                <span className='gradient-purple'>
                  <i className='fal fa-layer-group'></i>
                </span>
              </div>
              <h3 className='features__title'>Delivery & Support</h3>
              <p>To give a quality output within the time Delivery & Support</p>
            </div>
          </div>
        </div>
        {/* <div className='row'>
          <div className='col-xxl-12'>
            <div className='features__more text-center mt-50'>
              <Link href='/services'>
                <a className='w-btn w-btn-6 w-btn-5'>View all Features</a>
              </Link>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
