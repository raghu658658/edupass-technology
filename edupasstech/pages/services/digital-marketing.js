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
              <h1 style={{ color: 'white' }}> Digital Marketing</h1>
              <p className='breadcrumb-item' style={{ color: 'white' }}>
                We are here to provide powerful digital marketing solutions to
                small and medium buisnesses that are looking to build success
                online.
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
                <h3>We Offer a Full Range of Digital Marketing Services!</h3>
                <p style={{ textAlign: 'justify' }}>
                  As an illustrious Digital Marketing Company, EDUPASS
                  Technologies has led the way for many years. We offer an
                  all-inclusive set of SEO, SEM,SMM,B2B and B2C. This increases
                  the technical, analytical and the creative aspect of your
                  website. Lead generation falling under the canopy of
                  advertising includes even non paid sources like the organic
                  sources.
                </p>
                <p style={{ textAlign: 'justify' }}>
                  The comprehensive set of services offered by our digital
                  marketing professionals will back the growth of your company.
                  Online Traffic to your website can be monitored to control, in
                  so doing we achieve a fast-performing website that doesn’t
                  crash due to traffic. The organic results demonstrated first
                  are the outcomes that fit the pursuit inquiry of the client
                  best, as indicated by the browsers calculation.
                </p>
              </div>
              {/* <div className='about__content-4'>
                <ul>
                  <li>
                    Quality is never compromised at EDUPASS Technologies. Get
                    your web pepped up with the new-fangled technology with our
                    stand-alone designers.
                  </li>
                </ul>

                <a className='w-btn w-btn-purple w-btn-6 w-btn-9 w-btn-1-3'>
                  Get Started
                </a>
              </div> */}
            </div>
          </div>
          <div className='col-xxl-6 offset-xxl-1 col-xl-6 col-lg-6 col-md-8 col-sm-10'>
            <div className='about__thumb-4 p-relative text-end'>
              <img
                className='mr-95 about-phone wow fadeInRight'
                data-wow-delay='.7s'
                src='https://www.droletechnologies.com/images/digital-marketing.png'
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
                Our Digital Marketing Services Offerings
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
            title={'Search Engine Optimization (SEO)'}
            description={
              'Search Engine Optimisation (SEO) is the way toward expanding the quality and amount of site traffic by expanding the perceivability of a site or a site page to clients of a web crawler including the white hat techniques.'
            }
          />
          <ServiceDeetCard
            title={'Search Engine Marketing (SEM)'}
            description={
              'Search Engine Marketing (SEM) may fuse site design improvement, which alters or revamps site substance and site engineering to accomplish a higher positioning in internet search results pages to upgrade pay per click postings.'
            }
          />
          <ServiceDeetCard
            title={'Social Media Marketing (SMM)'}
            description={
              'Social Media Marketing (SMM) is the utilization of web-based sites to advance an item or administration. Though e-advertising and advanced showcasing are as yet prevailing in the scholarly community SMM is getting increasingly well known for the two specialists and analysts.'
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
                What DroleTech makes available for Digital Marketing?
              </h2>
              <p>
                We offer a wide range of digital marketing services to help you
                achieve your business goals. Our services include SEO, SEM, SMM,
                B2B and B2C. We provide a comprehensive set of services to help
                you grow your business. Our digital marketing professionals will
                help you achieve your business goals.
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
              <h3 className='features__title'>Content Marketing</h3>
              <p>
                Content Marketing is a sort of preferment focused on making,
                dispensing, and appropriating content for a focused-on crowd on
                the web.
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
              <h3 className='features__title'>PPC</h3>
              <p>
                Pay-per-Click is a web publicizing model used to direct people
                to sites, in which a sponsor pays a distributer when the
                promotion is clicked.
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
              <h3 className='features__title'>Local SEO</h3>
              <p>
                Local SEO assists organizations with advancing their
                administrations to nearby clients at the specific time they're
                searching for them on the web.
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
              <h3 className='features__title'>B2B and B2C</h3>
              <p>
                B2B (business-to-business), otherwise called e-business , is a
                web-based business between organizations, as opposed to among
                organizations and shoppers. In B2C (business-to-customers) is
                the way toward selling items legitimately to buyers.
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
              <h3 className='features__title'>Video Marketing</h3>
              <p>
                Video Marketing effort, the substance, dispersion system and
                buyer self-articulation devices consolidate to permit a person
                to "include their voice" or co-make an incentive to a bit of
                substance - at that point further engendering it out to their
                groups of friends.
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
              <h3 className='features__title'>Email Marketing</h3>
              <p>
                Email Marketing is the demonstration of sending a business
                message, regularly to a gathering of individuals, utilizing
                email.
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
              <h3 className='features__title'>Lead Generation</h3>
              <p>
                Lead Generation assembles associations with potential customers
                regardless of whether they are not as of now hoping to purchase
                your item or administration.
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
              <h3 className='features__title'>Display Advertising</h3>
              <p>
                The best advanced digital advertisers from Drole Tech have way
                from of how each computerized showcasing effort bolsters their
                larger objectives.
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
              <h3 className='features__title'>Organic Results</h3>
              <p>
                Be first on Google with our Organic Results items. It is the Web
                page postings that most intently coordinate the client's inquiry
                question dependent on importance.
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
              <h3 className='features__title'>Highest ROI</h3>
              <p>
                We deliver the highest Return-on-Investment (ROI) permitting you
                to pick a venture that will upgrade execution just as empower
                viable usage of existing speculations.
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
              <h3 className='features__title'>Certified Professionals</h3>
              <p>
                Our company Drole Tech privileges with certified professionals
                on board to assist and serve your query.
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
              <h3 className='features__title'>Cost Effective</h3>
              <p>
                All services are reasonably priced. We provide added services
                apart from the aforesaid all for one single payment.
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
