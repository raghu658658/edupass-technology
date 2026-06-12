import React from 'react';
import Link from 'next/link';

export default function AboutAboutArea() {
  return (
    <section className='about__area pb-155 pt-45 p-relative'>
      <div className='container'>
        <div className='row align-items-center'>
          <div className='col-xxl-5 col-xl-6 col-lg-6 col-md-9 order-last order-lg-first'>
            <div className='about__wrapper about__wrapper-2 mb-20'>
              <div
                className='section__title-wrapper mb-25 wow fadeInUp'
                data-wow-delay='.3s'
              >
                <h2 className='section__title'>What Technologies We use</h2>
                <p>
                  At EDUPASS Technologies , we've been crafting solutions to
                  address client challenges since 2014. Our team delivers
                  exceptional support, leveraging deep expertise in various
                  technologies. We meticulously test for cross-device and
                  cross-platform compatibility (Android, iOS, etc.) to ensure
                  seamless user experiences. Whether it's graphic design or web
                  development, our skilled specialists excel in diverse project
                  types.
                </p>
              </div>
            </div>
          </div>
          <div
            className='col-xxl-6  offset-xxl-1 col-xl-6 col-lg-6 wow fadeInRight'
            data-wow-delay='.7s'
          >
            <div
              className='d-grid about__grid'
             
            >
              {Array(14)
                .fill(0)
                .map((_, i) => (
                  <img className='mx-auto' src={`/images/technologies/image${i + 1}.png`} alt='' />
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
