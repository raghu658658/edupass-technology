// import PortfolioDetailsArea from '../../components/Elements/PortfolioDetails/PortfolioDetailsArea';
import Layout2 from '../../components/Layout/Layout2';
import ContactArea from '../../components/Elements/Contact/ContactArea';

export default function PortFolioDetails() {
  return (
    <>
      <Layout2>
        {/* Main-Body Started */}
        <PortfolioDetailsTitle />
        <PortfolioDetailsArea />
        {/* Main-Body Ended */}
        <HowItWorks />

        <ServicesCTAArea />
        <ServicesFeaturesArea />
        <div className='container'>
          <h1 className='section_title text-center'>
            Technologies Used In Our Food Delivery Software
          </h1>
          <p className='text-center'>
            We are using latest technologies to developed this Rental Property
            software. its very fast & secure!
          </p>
          <div
            style={{
              justifyContent: 'center',
            }}
            className='d-flex'
          >
            <img
              width={'100%'}
              src='https://www.droletechnologies.com/images/software/php-laravel-software.png'
              alt=''
            />
          </div>
        </div>
        <ServicesArea />
        <ContactArea />
      </Layout2>
    </>
  );
}

function PortfolioDetailsTitle() {
  return (
    <section
      className='page__title-area page__title-height d-flex align-items-center fix p-relative z-index-1'
      style={{
        background:
          'url(https://www.droletechnologies.com/images/software/multi-vendor-ecommerce-software.jpg)',
      }}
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
              <h3>Multi-vendor Ecommerce Software</h3>
              <p className='text-white'>
                Create your own online store with our professionals by your
                side.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PortfolioDetailsArea() {
  return (
    <section className='portfolio__details pt-120 pb-60'>
      <div className='container'>
        <div className='row'>
          <div className='col-xl-6 col-lg-6 col-md-6'>
            <div className='portfolio__img-wrapper'>
              <div
                className='portfolio__img mb-30 w-img wow fadeInUp'
                data-wow-delay='.2s'
              >
                <img
                  src='https://www.droletechnologies.com/images/software/ecommerce-software-2.png'
                  alt=''
                />
              </div>
            </div>
          </div>
          <div className='col-xl-5 col-lg-6 col-md-6 offset-xl-1'>
            <div className='portfolio__details-content mt-10'>
              <h2 className='wow fadeInUp' data-wow-delay='.4s'>
                Ecommerce Software for the entrepreneur in you
              </h2>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <p>
                  Multi-Vendor Ecommerce Software is the kick start to your
                  passion. Are you a home baker, a weekend artist, dress seller
                  or any business person? Give your customers a professional
                  shopping experience with the shopping cart. Create your own
                  online store with our professionals by your side. Web and
                  Mobile Apps can be tailored to suit your custom needs.
                  Advertising your products becomes a cake walk with the
                  Multi-Vendor Ecommerce Software. Expand your business by
                  linking in other vendors and also get updates from time to
                  time. Multi-Vendor Marketplace Software allows you to
                  collaborate with your peer group and expand your business
                  arena. Payment is much easier with our one tap enhanced
                  Gateway.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import Link from 'next/link';

function HowItWorks() {
  return (
    <section className='portfolio__details pt-50 pb-60'>
      <div className='container'>
        <div className='row'>
          <div className='col-xl-5 col-lg-6 col-md-6 offset-xl-1'>
            <div className='portfolio__details-content mt-10'>
              <h2 className='wow fadeInUp pb-3' data-wow-delay='.4s'>
                Highpoints of our Multi-Vendor Ecommerce Platform
              </h2>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <h3>Start up</h3>
                <p>
                  Multi-Vendor Ecommerce Software contributes to the growth of
                  your start up efficiently. Develop your start up with our
                  cryptographers as you start low, we help you reach heights.
                  Team up with your business partners as you venture into
                  various fields.
                </p>
              </div>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <h3>Cutting-edge Technology</h3>
                <p>
                  Boosted and cutting-edge technology is well fit for the app
                  and web development for your commercial. Custom made online
                  store enables you to blowout to the entire world. Transaction
                  policies are much more secure and dependable with our
                  Multi-Vendor eCommerce Software.
                </p>
              </div>
            </div>
          </div>
          <div className='col-xl-6 col-lg-6 col-md-6'>
            <div className='portfolio__img-wrapper'>
              <div
                className='portfolio__img mb-30 w-img wow fadeInUp'
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                data-wow-delay='.2s'
              >
                <img
                  // style={{ width: '80%' }}
                  src='https://www.droletechnologies.com/images/software/food-ordering-software.png'
                  alt=''
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const features = [
  {
    icon: 'fas fa-tachometer-alt',
    title: 'Seller Dashboard',
    description:
      'Seller Dashboard keeps you on track. Ensuring customers get incredible help from sellers like you is one of our top needs. Our seller levels and execution norms assist you with following your presentation and let customers shop with certainty with multi vendors.',
  },
  {
    icon: 'fas fa-handshake',
    title: 'Flexible Commission',
    description:
      'As your peer groups share and invite more customers the software consents on promo codes and special discounts. Flexible Commission provisions helps you tie up with other vendors and increase growth.',
  },
  {
    icon: 'fas fa-search',
    title: 'SEO Friendly',
    description:
      'SEO expands the quality and amount of site traffic by expanding the perceivability of a site or a website page to clients of a web internet browser, improves the unpaid outcomes, excludes direct traffic/guests and the acquisition of paid situation.',
  },
  {
    icon: 'fas fa-cogs',
    title: 'Admin Panel',
    description:
      'Seller can direct item data, shipping plans and vendor capabilities. Improved Admin Panel warrants for a great experience with Multi-Vendor ecommerce Software.',
  },
  {
    icon: 'fas fa-bell',
    title: 'Notifications',
    description:
      'Receive app and web notifications via SMS and Email. Save time on organizing the orders and it can all be custom sorted and notified.',
  },
  {
    icon: 'fas fa-globe',
    title: 'Get Web & App Instantly',
    description:
      'We won’t keep you waiting for long as you can get the web and the app created at the least possible time with our hard-core coders.',
  },
  {
    icon: 'fas fa-globe',
    title: 'Multi-Currency and Multi-Lingual',
    description:
      'Multi-Lingual window permits you to publicise with customers from different parts of the world. Multi-Currency option allows for you to transact and ship worldwide.',
  },
  {
    icon: 'fas fa-money-bill-wave',
    title: 'Accept Payment',
    description:
      'Accept Payment via our progressive Payment Gateway and wallet options are a way to lure your customers over and over for your online store development.',
  },
  {
    icon: 'fas fa-cogs',
    title: 'Complete Solution',
    description:
      'We offer complete turnkey and whitelabel solutions for app and web. We extend 24/6 support for all queries regarding the app or web.',
  },
];
function ServicesCTAArea() {
  return (
    <section className='cta__area blue-bg-10 pt-50 mt-50 p-relative fix z-index-1'>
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
                  What do we serve as you deliver?
                </h2>
              </div>
              <div className='row'>
                {features.map((feature, index) => (
                  <Features
                    key={index}
                    icon={feature.icon}
                    title={feature.title}
                    description={feature.description}
                  />
                ))}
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
      className='col-xxl-4 pb-30 features__item col-xl-4 col-lg-4 col-md-6 col-sm-6'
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

// Define an array of features with their titles, descriptions, and icons
const features2 = [
  {
    title: 'Nearby Location',
    description: 'Efficiently allocate deliveries to ensure timely shipments.',
    icon: 'fas fa-map-marker-alt',
  },
  {
    title: 'Real Time Live Tracking',
    description:
      'Track deliveries in real-time to ensure accurate and timely delivery.',
    icon: 'fas fa-location-arrow',
  },
  {
    title: 'Delivery Allocation',
    description:
      'Streamline delivery allocation process for efficient order fulfillment.',
    icon: 'fas fa-truck',
  },
  {
    title: 'Enhanced Admin Panel',
    description:
      'Access a feature-rich admin panel for effective management of your platform.',
    icon: 'fas fa-cogs',
  },
  {
    title: 'iCalendar',
    description:
      'Integrate calendar functionality for scheduling and organizing tasks.',
    icon: 'fas fa-calendar-alt',
  },
  {
    title: 'Similar Listings',
    description:
      'Display similar listings to enhance user experience and increase sales.',
    icon: 'fas fa-list-alt',
  },
  {
    title: 'Bulk Email Option',
    description:
      'Send bulk emails to reach out to a large audience effectively.',
    icon: 'fas fa-envelope',
  },
  {
    title: 'Payment Gateway',
    description: 'Integrate secure payment gateways for seamless transactions.',
    icon: 'fas fa-credit-card',
  },
  {
    title: 'Wallet',
    description:
      'Enable wallet functionality for convenient and secure payments.',
    icon: 'fas fa-wallet',
  },
  {
    title: 'Advanced Filters',
    description:
      'Implement advanced filtering options for easy navigation and search.',
    icon: 'fas fa-filter',
  },
  {
    title: 'Advanced Reports',
    description:
      'Generate detailed reports for better insights and decision-making.',
    icon: 'fas fa-chart-bar',
  },
  {
    title: 'Cloud Storage',
    description:
      'Utilize cloud storage for secure and scalable data storage solutions.',
    icon: 'fas fa-cloud-upload-alt',
  },
  {
    title: 'Easy To Customize',
    description:
      'Customize your platform easily to fit your unique business needs.',
    icon: 'fas fa-cogs',
  },
  {
    title: 'Social Media Integration',
    description:
      'Integrate with social media platforms to expand your reach and engagement.',
    icon: 'fab fa-facebook-square', // Replace with appropriate social media icon
  },
  {
    title: 'Discounts',
    description: 'Offer discounts to attract customers and boost sales.',
    icon: 'fas fa-tags',
  },
  {
    title: 'Coupons and Offers',
    description: 'Provide coupons and special offers to incentivize purchases.',
    icon: 'fas fa-percent',
  },
  {
    title: 'Google Map Integration',
    description:
      'Integrate Google Maps for location-based services and navigation.',
    icon: 'fas fa-map-marked-alt',
  },
  {
    title: 'Arabic Language - RTL',
    description:
      'Support Arabic language with right-to-left (RTL) layout for better accessibility.',
    icon: 'fas fa-language',
  },
  {
    title: 'Dispute Management',
    description:
      'Manage disputes efficiently to maintain customer satisfaction.',
    icon: 'fas fa-balance-scale',
  },
  {
    title: 'Site Info Settings',
    description:
      'Customize site information and settings according to your preferences.',
    icon: 'fas fa-cogs',
  },
  {
    title: 'Responsive Website',
    description:
      'Ensure your website is responsive and accessible across all devices.',
    icon: 'fas fa-desktop',
  },
];
function ServicesFeaturesArea() {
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
          <div className=''>
            <div
              className='section__title-wrapper mb-65 wow fadeInUp'
              data-wow-delay='.3s'
            >
              <h2 className='section__title'>
                Standard Features Of Rental Property Software
              </h2>
            </div>
          </div>
        </div>
        <div className='row'>
          {features2.map((feature, index) => (
            <div
              key={index}
              className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'
            >
              <div
                className={`wow fadeInUp d-flex`}
                style={{
                  gap: '20px',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                data-wow-delay='.3s'
              >
                <i
                  style={{
                    fontSize: '40px',
                  }}
                  className={feature.icon}
                ></i>
                <p
                  style={{
                    fontSize: '20px',
                  }}
                >
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesArea() {
  return (
    <section className='services__area p-relative pt-30 pb-50'>
      <div className='container'>
        <h1 className='section_title text-center'>
          Solutions we provide for the food delivery software
        </h1>
      </div>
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
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
            <div
              className={`services__inner hover__active mb-30 wow fadeInUp`}
              data-wow-delay='.3s'
            >
              <div className='services__item white-bg text-center transition-3 '>
                <div className=' mb-25 d-flex align-items-end justify-content-center'>
                  <i
                    style={{
                      fontSize: '30px',
                    }}
                    className='mt-30  fas fa-chalkboard'
                  ></i>
                </div>
                <div className='services__content'>
                  <h3 className='services__title'>Whitelabel Solution</h3>
                  <p>
                    Grow your business revenue within a short time with our
                    white label solution. Set the flawless brand name and logo
                    as per your requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
            <div
              className={`services__inner hover__active mb-30 wow fadeInUp`}
              data-wow-delay='.3s'
            >
              <div className='services__item white-bg text-center transition-3 '>
                <div className=' mb-25 d-flex align-items-end justify-content-center'>
                  <i
                    style={{
                      fontSize: '30px',
                    }}
                    className='mt-30  fas fa-cogs'
                  ></i>
                </div>
                <div className='services__content'>
                  <h3 className='services__title'>Turnkey Solution</h3>
                  <p>
                    A turnkey solution is a kind of gadget constructed
                    end-to-end for a purchaser that can be without difficulty
                    applied into a contemporary commercial enterprise process.
                    It is immediately equipped to use upon implementation and is
                    designed to fulfil the client’s need. We construct and you
                    use for your food startup!
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
            <div
              className={`services__inner hover__active mb-30 wow fadeInUp`}
              data-wow-delay='.3s'
            >
              <div className='services__item white-bg text-center transition-3 '>
                <div className=' mb-25 d-flex align-items-end justify-content-center'>
                  <i
                    style={{
                      fontSize: '30px',
                    }}
                    className='mt-30  fas fa-coins'
                  ></i>
                </div>
              </div>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
            <div
              className={`services__inner hover__active mb-30 wow fadeInUp`}
              data-wow-delay='.3s'
            >
              <div className='services__item white-bg text-center transition-3 '>
                <div className=' mb-25 d-flex align-items-end justify-content-center'>
                  <i
                    style={{
                      fontSize: '30px',
                    }}
                    className='mt-30  fas fa-globe'
                  ></i>
                </div>
                <div className='services__content'>
                  <h3 className='services__title'>
                    Multi-currency and Multilingual
                  </h3>
                  <p>
                    Manage car booking with multilingual customer service
                    support. Limitless, instantaneous use of any number of
                    currencies. For easy communications and excellent customer
                    experience.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
            <div
              className={`services__inner hover__active mb-30 wow fadeInUp`}
              data-wow-delay='.3s'
            >
              <div className='services__item white-bg text-center transition-3 '>
                <div className=' mb-25 d-flex align-items-end justify-content-center'>
                  <i
                    style={{
                      fontSize: '30px',
                    }}
                    className='mt-30  fas fa-globe'
                  ></i>
                </div>
                <div className='services__content'>
                  <h3 className='services__title'>
                    Both web & mobile (Responsive)
                  </h3>
                  <p>
                    The technology used is up to date keeping the app and web
                    much enhanced and fully responsive to meet all errands.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
            <div
              className={`services__inner hover__active mb-30 wow fadeInUp`}
              data-wow-delay='.3s'
            >
              <div className='services__item white-bg text-center transition-3 '>
                <div className=' mb-25 d-flex align-items-end justify-content-center'>
                  <i
                    style={{
                      fontSize: '30px',
                    }}
                    className='mt-30  fas fa-wallet'
                  ></i>
                </div>
                <div className='services__content'>
                  <h3 className='services__title'>E-Wallets and Security</h3>
                  <p>
                    Easy and efficient software for E-Wallet payments. Safe,
                    secure, fast online commercial transactions with our fully
                    safeguarded digital wallet for Android, iPhone, Wearables
                    and other connected platforms.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
            <div
              className={`services__inner hover__active mb-30 wow fadeInUp`}
              data-wow-delay='.3s'
            >
              <div className='services__item white-bg text-center transition-3 '>
                <div className=' mb-25 d-flex align-items-end justify-content-center'>
                  <i
                    style={{
                      fontSize: '30px',
                    }}
                    className='mt-30  fas fa-chart-line'
                  ></i>
                </div>
                <div className='services__content'>
                  <h3 className='services__title'>Advanced Dashboard</h3>
                  <p>
                    Your business at a glimpse on your dashboard as a ‘Real
                    Time’ attitude. Dashboard has a quick look at the Food Order
                    status, notifications, and sales, etc.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
            <div
              className={`services__inner hover__active mb-30 wow fadeInUp`}
              data-wow-delay='.3s'
            >
              <div className='services__item white-bg text-center transition-3 '>
                <div className=' mb-25 d-flex align-items-end justify-content-center'>
                  <i
                    style={{
                      fontSize: '30px',
                    }}
                    className='mt-30  fas fa-cogs'
                  ></i>
                </div>
                <div className='services__content'>
                  <h3 className='services__title'>All-in-One Software</h3>
                  <p>
                    Enrich productivity and profitability for all forms of car
                    rental businesses. Packed with the user-friendly system and
                    rich features the software is low-cost and most effective.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
            <div
              className={`services__inner wow fadeInUp`}
              data-wow-delay='.3s'
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
