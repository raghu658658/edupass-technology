// import Loading from "../components/layout/Loading";
// import ServicesTitleArea from '../../components/Elements/Services/ServicesTitleArea';
// import ServicesServicesArea from '../../components/Elements/Services/ServicesServicesArea';
// import ServicesFeaturesArea from '../../components/Elements/Services/ServicesFeaturesArea';
// import ServicesCTAArea from '../../components/Elements/Services/ServicesCTAArea';
import Layout2 from '../../components/Layout/Layout2';
import Link from 'next/link';
import { useState } from 'react';

export default function Services() {
  return (
    <>
      <Layout2>
        {/* Main-Body Started */}
        <ServicesTitleArea />
        <AboutArea3 />
        <ServicesServicesArea />
        <ServicesFeaturesArea />
        <ServicesCTAArea />
        {/* Main-Body Ended */}
      </Layout2>
    </>
  );
}

function ServicesTitleArea() {
  return (
    <section
      className='page__title-area page__title-height d-flex align-items-center fix p-relative z-index-1'
      style={{ backgroundImage: 'url(/img/page-title/page-title.jpg)' }}
    >
      <div className='page__title-shape'>
        <img
          className='page-title-dot-4'
          src='/img/page-title/dot-4.png'
          alt=''
        />
        <img className='page-title-dot' src='/img/page-title/dot.png' alt='' />
        <img
          className='page-title-dot-2'
          src='/img/page-title/dot-2.png'
          alt=''
        />
        <img
          className='page-title-dot-3'
          src='/img/page-title/dot-3.png'
          alt=''
        />
        <img
          className='page-title-plus'
          src='/img/page-title/plus.png'
          alt=''
        />
        <img
          className='page-title-triangle'
          src='/img/page-title/triangle.png'
          alt=''
        />
      </div>
      <div className='container'>
        <div className='row'>
          <div className='col-xxl-12'>
            <div className='page__title-wrapper text-center'>
              <h1 style={{ color: 'white' }}> Web Application Development </h1>
              <p className='breadcrumb-item' style={{ color: 'white' }}>
                We design, develop & promote applications for companies of all
                different sizes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutArea3() {
  return (
    <section className='about__area pt-80 pb-30 grey-bg-5'>
      <div className='container'>
        <div className='row align-items-center'>
          <div className='col-xxl-5 col-xl-6 col-lg-6 col-md-8 col-sm-10 order-last order-lg-first'>
            <div className='about__wrapper-3'>
              <div
                className='section__title-wrapper section__title-wrapper-3 mb-25 wow fadeInUp'
                data-wow-delay='.3s'
              >
                <span className='section__pre-title-img'>
                  <img src='/img/icon/title/about.png' alt='' />
                </span>
                <h3>
                  Well-Constructed Websites Delivered On the dot and within the
                  allowance
                </h3>
                <p style={{ textAlign: 'justify' }}>
                  We know that your website is a crucial investment for your
                  business. When you put your project in our hands, you're not
                  just getting a website, you're gaining a partnership. We
                  combine meticulous planning, a streamlined development
                  process, and transparent communication to create websites that
                  exceed expectations. From captivating design to rock-solid
                  functionality, we craft digital experiences that engage your
                  audience and bolster your brand.
                </p>
              </div>
              <div className='about__content-4'>
                <ul>
                  <li>
                    Leverage the power of popular web development frameworks
                    (like React, Angular, or Vue.js) to streamline your project,
                    saving time and resources.
                  </li>
                  <li>
                    We Build web applications that function flawlessly across
                    desktop browsers, tablets, and smartphones, ensuring a
                    smooth user experience on any device.
                  </li>
                </ul>

                {/* <Link href='/contact'> */}
                <a className='w-btn w-btn-purple w-btn-6 w-btn-9 w-btn-1-3'>
                  Get Started
                </a>
                {/* </Link> */}
              </div>
            </div>
          </div>
          <div className='col-xxl-6 offset-xxl-1 col-xl-6 col-lg-6 col-md-8 col-sm-10'>
            <div className='about__thumb-4 p-relative text-end'>
              <img
                className='mr-95 about-phone wow fadeInRight'
                data-wow-delay='.7s'
                src='https://img.freepik.com/free-vector/hand-drawn-flat-design-api-illustration_23-2149365021.jpg?w=740&t=st=1707497044~exp=1707497644~hmac=db88fa39e48b73271775ba43652781ce7adc381b6f40968a829c3faf8279e78c'
                alt=''
              />
              <img
                className='about-4-circle'
                src='/img/about/home-3/about-circle.png'
                alt=''
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesServicesArea() {
  const [open, setOpen] = useState('a1');
  return (
    <section className='services__area grey-bg-3 pt-120 pb-90 p-relative'>
      <div className='services__shape-2'>
        <img
          className='services-2-circle'
          src='/img/icon/services/home-2/services-circle.png'
          alt=''
        />
        <img
          className='services-2-circle-2'
          src='/img/icon/services/home-2/services-circle-2.png'
          alt=''
        />
      </div>
      <div className='container'>
        <div className='row align-items-end'>
          <div className='col-xxl-4 col-lg-5 col-md-7'>
            <div
              className='section__title-wrapper mb-70 wow fadeInUp'
              data-wow-delay='.3s'
            >
              <span className='section__pre-title purple'>Service</span>
              <h2 className='section__title section__title-2'>
                Our new features we build great.
              </h2>
            </div>
          </div>
          {/* <div className='col-xxl-8 col-lg-7 col-md-5'>
            <div className='services__more mb-70 text-sm-end'>
              <Link href='/services'>
                <a className='w-btn w-btn-blue w-btn-6 w-btn-3'>
                  view all features
                </a>
              </Link>
            </div>
          </div> */}
        </div>
        <div className='row'>
          <ServiceDeetCard
            title={'Web Design'}
            description={
              'Our web designs blend artistry and technical expertise to create captivating online experiences. We craft websites that not only look stunning but also deliver seamless functionality.'
            }
          />
          <ServiceDeetCard
            title={'Web Re-Engineering'}
            description={
              'Give your website a modern makeover! Our re-engineering services will transform your outdated site into a dynamic, feature-rich platform that aligns with your current brand and goals.'
            }
          />
          <ServiceDeetCard
            title={'Bootstrap Framework'}
            description={
              'We harness the power of Bootstrap Framework to build robust, responsive websites. This ensures your site looks perfect and functions flawlessly across all devices.'
            }
          />
          <ServiceDeetCard
            title={'Parallax Design'}
            description={
              'Captivate your audience with the illusion of depth and movement created by parallax design.  This eye-catching technique adds a touch of magic to your website, driving increased engagement.'
            }
          />
          <ServiceDeetCard
            title={'User Interface Design'}
            description={
              'Our intuitive user interfaces make your web applications effortless to navigate. We prioritize usability to ensure visitors can easily find what they need and interact with your platform smoothly.'
            }
          />
          <ServiceDeetCard
            title={'Responsive Designs'}
            description={
              'Your website needs to shine on every screen. Our responsive design approach guarantees an optimal viewing experience whether your visitors are using a desktop, tablet, or smartphone.'
            }
          />
        </div>
      </div>
    </section>
  );
}

function ServiceDeetCard({
  image = '/img/icon/services/home-2/services-2.png',
  title,
  description,
}) {
  return (
    <div
      className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 wow fadeInUp'
      data-wow-delay='.5s'
    >
      <div
        style={{
          paddingBottom: '22px',
        }}
      >
        <div>
          <div className='services__icon-2'>
            <img src={image} alt='' />
          </div>
          <div className='services__content-2'>
            <h3 className='services__title-2'>
              <Link href='/services-details'>
                <a>{title}</a>
              </Link>
            </h3>
            <p>{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServicesFeaturesArea() {
  return (
    <section className='features__area pt-110 pb-70 p-relative overflow-y-visible'>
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
                What We Provide For your Dream Business
              </h2>
              <p>
                We provide the static and dynamic web development service and
                keep your website more engaging and easily visible to the
                customers through the internet. Get your website developed as
                per your choice of design and requirements. All you have to
                explain to us and we deliver the best results in an excellent
                way.
              </p>
            </div>
          </div>
        </div>
        <div className='row'>
          <div className='col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-sm-6'>
            <div
              className='features__item mb-30 wow fadeInUp'
              data-wow-delay='.3s'
            >
              <div className='features__icon mb-35'>
                <span className='gradient-blue'>
                  <i className='far fa-mobile'></i>
                </span>
              </div>
              <h3 className='features__title'>Mobile Compatibility</h3>
              <p>
                Your website will look and function seamlessly on any device. We
                prioritize responsive design to ensure an exceptional user
                experience across desktops, tablets, and smartphones.
              </p>
            </div>
          </div>
          <div className='col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-sm-6'>
            <div
              className='features__item mb-30 wow fadeInUp'
              data-wow-delay='.3s'
            >
              <div className='features__icon mb-35'>
                <span className='gradient-pink'>
                  <i className='far fa-browser'></i>
                </span>
              </div>
              <h3 className='features__title'>Browser Consistency</h3>
              <p>
                Your website will render perfectly regardless of the browser
                your visitors use. We implement comprehensive cross-browser
                testing for flawless compatibility.
              </p>
            </div>
          </div>
          <div className='col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-sm-6'>
            <div
              className='features__item mb-30 wow fadeInUp'
              data-wow-delay='.3s'
            >
              <div className='features__icon mb-35'>
                <span className='gradient-yellow'>
                  <i className='far fa-plus-square'></i>
                </span>
              </div>
              <h3 className='features__title'>Usable Forms</h3>
              <p>
                Our forms are intuitive and easy to navigate. We streamline data
                collection with efficient coding practices and design, focusing
                on a smooth and frustration-free user experience.
              </p>
            </div>
          </div>
          <div className='col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-sm-6'>
            <div
              className='features__item mb-30 wow fadeInUp'
              data-wow-delay='.3s'
            >
              <div className='features__icon mb-35'>
                <span className='gradient-purple'>
                  <i className='far fa-bolt'></i>
                </span>
              </div>
              <h3 className='features__title'>Fast Load Time</h3>
              <p>
                We understand that speed matters. Our optimization techniques
                ensure lightning-fast load times, boosting user satisfaction and
                reducing bounce rates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesCTAArea() {
  return (
    <section className='cta__area blue-bg-10 pt-50 pb-130 p-relative fix z-index-1'>
      <div className='cta__shape'>
        <img
          className='cta-4-shape'
          src='/img/cta/home-4/cta-shape.png'
          alt=''
        />
      </div>
      <div className='container'>
        <div className='row'>
          <div className=''>
            <div className='cta__content-4 text-center'>
              <div
                className='section__title-wrapper section__title-wrapper-4 section__title-white text-center mb-45 wow fadeInUp'
                data-wow-delay='.3s'
              >
                <h2 className='section__title section__title-4'>
                  Features that we include in websites
                </h2>
              </div>
              <div className='row'>
                <Features
                  icon='far fa-mobile'
                  title='Responsive Designs'
                  description='Designs that are compatible with all devices, from pc to mobile phone'
                />
                <Features
                  icon='far  fa-palette'
                  title='Elegant / Unique design'
                  description='Our designs are unique & elegant when compared to other web layouts'
                />
                <Features
                  icon='far fa-chart-area'
                  title='Graphic Design'
                  description='We will deliver infographics which deliver content at a glance'
                />
                <Features
                  icon='far fa-envelope-open'
                  title='Job / Contact Enquiry'
                  description='Want to generate more leads from your website? Our contact forms are tightly validated'
                />
                <Features
                  icon='far fa-bolt'
                  title='AMP Pages'
                  description='Get your amp page ready, for faster loading in mobile & get more traffic to your webpages'
                />
                <Features
                  icon='far fa-shield'
                  title='Security Level Check'
                  description='Want to add extra protection for your websites? We secure your data & devices'
                />
                <Features
                  icon='far fa-certificate'
                  title='SSL Certificate'
                  description='Make information encrypted by SSL so that only the intended recipient can access it'
                />
                <Features
                  icon='far fa-credit-card'
                  title='Payment Gateway'
                  description='Collect payment online to maintain versatile relationship with your clients'
                />
                <Features
                  icon='far fa-newspaper'
                  title='Blogs'
                  description='Drive traffic back to your website by creating blogs that the user feels to browse'
                />
                <Features
                  icon='far fa-comments'
                  title='Live Chat Integration'
                  description='Make your customers hassle-free with an end to end conversation in your website'
                />
                <Features
                  icon='fa  fa-phone'
                  title='Whatsapp Integration'
                  description='Let the leads come directly to your phone, with just one click'
                />
                <Features
                  icon='far fa-map'
                  title='Google Maps Integration'
                  description='Reviews and Location helps your clients to understand your business better and reach your location faster'
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features({ title, icon, description }) {
  return (
    <div
      className='col-xxl-3 pb-30 features__item col-xl-3 col-lg-3 col-md-6 col-sm-6'
      style={{ display: 'flex', gap: '20px' }}
    >
      <div className='features__icon mb-35'>
        <span className=''>
          <i className={icon}></i>
        </span>
      </div>
      <div>
        <h3 style={{ color: 'white', textAlign: 'left' }} className='pb-10'>
          {title}
        </h3>
        <p className='text-white' style={{ textAlign: 'left' }}>
          {description}
        </p>
      </div>
    </div>
  );
}
