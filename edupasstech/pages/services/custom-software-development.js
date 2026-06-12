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
        {/* <ServicesFeaturesArea /> */}
        {/* <ServicesCTAArea /> */}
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
              <h1 style={{ color: 'white' }}>
                Custome Software Development Company
              </h1>
              <p className='breadcrumb-item' style={{ color: 'white' }}>
                With the help of our highly qualified and skilled IT
                professionals.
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
                <h3>Custom Software Development</h3>
                <p style={{ textAlign: 'justify' }}>
                  Custom Software Development Company, EDUPASS Technologies aims
                  at providing customised software to suit the need. With the
                  support of our expert team we offer several services and
                  software solutions to kickstart your business.
                </p>
              </div>
              <div className='about__content-4'>
                <ul>
                  <li>
                    Custom Software is developed by a team that has tested in
                    real waters. The efficient team handles all twists and turns
                    with ease for the effective development of the software.
                  </li>
                  <li>
                    At EDUPASS Technologies we offer extensive support and
                    customer services. All are assignments are done well ahead
                    of time and delivered on the dot.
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
                src='https://media.istockphoto.com/id/1265041897/vector/business-team-working-together-on-web-page-design-people-building-website-interface-on.jpg?s=612x612&w=0&k=20&c=0nwzJe_VQNlN94Own93LE5pqnYG5g8E1ez7M4u0NWvk='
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
            title={'Mobile Application'}
            description={
              'We build tailormade mobile applications for both Android and iOS users. The Mobile Application is entirely open source coded. We offer lifetime updates with a single one-time payment. Our support team is readily available to assist you.'
            }
          />
          <ServiceDeetCard
            title={'Web Application'}
            description={
              'With the assistance gifted IT experts, we have had the option to serve our customers with significant Web Application Development Services. Our web application improvement and custom programming administrations incorporate everything from a basic Content Management System empowered site to the most mind-boggling electronic web applications.'
            }
          />
          <ServiceDeetCard
            title={'On-Demand Application'}
            description={
              'The administrations of the on-demand application are extremely simple to execute. you simply need to introduce the application and your app is ready to go. EDUPASS Technologies is without a doubt the best stage in giving the on-request benefits and in the wake of seeing the achievement of EDUPASS Technologies many new companies and enormous associations are keen on contributing to this.'
            }
          />
          <ServiceDeetCard
            title={'Custom Business Software'}
            description={
              'Whether you are a small-time business holder or you hold a number of stores, custom business software helps you spread wings into various arena. Your customers can shop online and with our effective solutions you can reach your customer’s doorstep!'
            }
          />
          <ServiceDeetCard
            title={'Real Time Applications'}
            description={
              'Real Time Applications are the off chance that your organization needs to improve its abilities and tasks, ongoing programming can assist you with expanding throughout, improve client care, balance inventories and lessen costs. It has included fragments which can be turned on and off to meet explicit client prerequisites.'
            }
          />
          <ServiceDeetCard
            title={'Software Product Development'}
            description={
              'In Software Product Development ,the initial step is to remove the prerequisites of the product item and investigate the extension or attainability of the advancement procedure. The prerequisites are isolated into framework necessities, client necessities and practical necessities. When the prerequisites are gathered, achievability of the venture is resolved. This necessity investigation process is finished by the most experienced and gifted programming coders in the organization.'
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
                What We Provide For your Mobile Application Development
              </h2>
              <p>
                We provide a wide range of services for mobile application
                development. Our services include Android, iOS, and cross
                platform mobile application development.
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
              <h3 className='features__title'>Best UI/UX Design</h3>
              <p>
                We not only focus on the functionality but also on the user
                interface design. We deliver the best design that makes the user
                access the app with ease.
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
              <h3 className='features__title'>Compatibility</h3>
              <p>
                Compatibility plays a vital role in mobile application
                development and we DroleTech make the app to work on all
                Operating system and different mobile devices.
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
              <h3 className='features__title'>Performance</h3>
              <p>
                While giving the top-notch service is our primary key benefit,
                our apps work with high performance, as we use qualified code
                which is strictly optimized.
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
              <h3 className='features__title'>Reliability</h3>
              <p>
                In EDUPASS Technologies, we accurately maintain the quality and
                high performance which will be efficient. Our mobile
                applications are reliable which requires less maintenance.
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
              <h3 className='features__title'>Security</h3>
              <p>
                Well deserved app needs industry-specific security requirements
                and maximum protection, we consider whole and provide 100%
                secure mobile application.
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
                  <i className='far fa-bolt'></i>
                </span>
              </div>
              <h3 className='features__title'>Customization</h3>
              <p>
                Every App must be complex and advanced in the level of coding
                but it must be customized easily and quickly as per the user
                requirements and usage.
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
