// import Loading from '../components/layout/Loading';
import HeroArea from '../components/Elements/Home1/HeroArea';
import ServicesArea from '../components/Elements/Home1/ServicesArea';
import AboutArea from '../components/Elements/Home1/AboutArea';
import PricingArea from '../components/Elements/Home1/PricingArea';
import TestimonialArea from '../components/Elements/Home1/TestimonialArea';
import FeaturesArea from '../components/Elements/Home1/FeaturesArea';
import CTAArea from '../components/Elements/Home1/CTAArea';
import Layout1 from '../components/Layout/Layout1';
import ContactArea from '../components/Elements/Contact/ContactArea';

export default function Home() {
  return (
    <>
      <Layout1>
        {/* Main-Body Started */}
        <HeroArea />
        <ServicesArea />
        {/* <AboutArea /> */}
        {/* <PricingArea /> */}
        {/* <TestimonialArea /> */}
        <FeaturesArea />
        <Patners />
        {/* <CTAArea /> */}
        <ContactArea />
        {/* Main-Body Ended */}
      </Layout1>
    </>
  );
}
import React, { useState } from 'react';
import Link from 'next/link';

export function Patners() {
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
                Market leaders use app to Enrich their brand & business.
              </h2>
            </div>
          </div>
        </div>
        <div
          className='row gap-5'
          style={{
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {Array(17)
            .fill(0)
            .map((_, i) => (
              <img
                className='col-lg-2 '
                style={{ width: '180px', height: '70px', objectFit: 'contain' }}
                src={`/images/partners/image${i + 1}.png`}
              ></img>
            ))}
        </div>
      </div>
    </section>
  );
}
