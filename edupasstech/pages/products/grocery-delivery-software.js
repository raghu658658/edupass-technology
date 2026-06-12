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
          'url(https://www.droletechnologies.com/images/software/grocery-software.jpg)',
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
              <h3>Grocery Delivery Software</h3>
              <p className='text-white'>
                Boost your grocery business revenue with an on-demand grocery
                store app solution for Supermarkets and Hypermarkets. Start your
                own online grocery software (Web/App) with us now !.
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
                  src='https://www.droletechnologies.com/images/software/online-grocery-delivery-software.png'
                  alt=''
                />
              </div>
            </div>
          </div>
          <div className='col-xl-5 col-lg-6 col-md-6 offset-xl-1'>
            <div className='portfolio__details-content mt-10'>
              <h2 className='wow fadeInUp' data-wow-delay='.4s'>
                Why do you need an Online Grocery Delivery Software?
              </h2>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <p>
                  Grocery Delivery Software is a one-step solution to avoid all
                  the hubbub while shopping. We propound this on-demand online
                  software fabricated with the latest technology by the best
                  among the rest. Make what seems haywire easy with the finest
                  delivery management system. Tie up with supermarkets to the
                  kiosks and order online via web and apps. The Grocery
                  E-commerce Software is easy to access designed to assist
                  commoners. Also compare the cost of the grocery with the
                  others and choose what best fits you. Grocery Delivery
                  Software helps you save a lot of time organising the stocks
                  and handling accounts is plain sailing than never before. We
                  are here to design your dream!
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
                How accessible is this On-Demand Grocery Software?
              </h2>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <h3>Latest Advanced Features</h3>
                <p>
                  In our Online Grocery Delivery Software, we furnish the latest
                  advanced features on par with the trend. When updates come
                  your way, we do it for free! You can use the software in both
                  web and as an app, we help you create your own personalised
                  cloud with the assistance from our pros.
                </p>
              </div>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <h3>One-time Payment</h3>
                <p>
                  You don’t have to bother about the stock management and
                  accounts as we customise it for you. Your pilot is the best in
                  the market so you can be assured of the best travel with us.
                  Big things come in small packages like our one-time payment
                  for all of this and more.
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
                  src='https://www.droletechnologies.com/images/software/grocery-delivery-software.png'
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
    title: 'Support',
    description:
      'We have you covered for all software glitches. Bugs are inevitable and when you find one don’t panic! Our expert team will secure the app for you.',
    icon: 'fas fa-tools',
  },
  {
    title: 'Codeless Platform',
    description:
      'Codeless Platform offers a very flexible approach for start-ups. Since it is codeless it allows for customisation while meeting the latest technology demands in the field.',
    icon: 'fas fa-puzzle-piece',
  },
  {
    title: 'Customize the way you like',
    description:
      'Grocery Delivery Software is constructed to meet all prerequisites. It can be tailored according to your fashion with our cryptographers.',
    icon: 'fas fa-cogs',
  },
  {
    title: 'Name your brand',
    description:
      'Fit in your brand name as we use white label solutions. Rebrand and acquire full credit for the software. We will take the back seat.',
    icon: 'fas fa-user-tag',
  },
  {
    title: 'Mobile Apps',
    description:
      'The online Grocery software built as mobile apps allows your customers to have a personalised experience while shopping. Once you shop it helps store your shopping list for later use.',
    icon: 'fas fa-mobile-alt',
  },
  {
    title: 'Payment',
    description:
      'Enhanced payment options offer a secure transaction policy for your customers via Payment Gateway. Wallet options are an added treat which helps insure long term customers.',
    icon: 'fas fa-money-check-alt',
  },
  {
    title: 'Security',
    description:
      'Ciphers have crypted the Online Grocery Delivery Software to ensure the highest security. Advanced options offer the safest transaction while keeping the customer details secured.',
    icon: 'fas fa-lock',
  },
  {
    title: 'Multistore checkout',
    description:
      'Multistore checkout enables your customers to shop various products from different shops at the same time. Your customers can buy a product at Shop A another at Shop B and checkout with both in cart. Isn’t that cool?',
    icon: 'fas fa-shopping-cart',
  },
  {
    title: 'Mobile Friendly',
    description:
      'The Online Grocery Software is supported in mobiles for both iOS and Android users. Native mobile apps ensure time to time update about the order. Also the app ensures a Desi feel to the users and is more Indian.',
    icon: 'fas fa-mobile-alt',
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
    icon: 'far fa-calendar-alt',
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
    icon: 'fab fa-facebook-square',
  },
  {
    title: 'Discounts',
    description: 'Offer discounts to attract customers and boost sales.',
    icon: 'fas fa-tags',
  },
  {
    title: 'Coupons and offers',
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
