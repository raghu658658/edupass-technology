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
        <div className='container'>
          <div className='services__text'>
            <h2 className='wow fadeInUp' data-wow-delay='.2s'>
              Why your business needs car rental software?
            </h2>
            <p className='wow fadeInUp' data-wow-delay='.4s'>
              Remember that “Customer is king,” and your highest craving is to
              serve them better and provide accurate tool booking car rentals.
            </p>
          </div>

          <div className='services__list mb-40'>
            <ul>
              <li className='wow fadeInUp' data-wow-delay='.2s'>
                Allows the user to book cabs on-demand or in advance.
              </li>
              <li className='wow fadeInUp' data-wow-delay='.3s'>
                Strategize your software plans that suit your customers.
              </li>
              <li className='wow fadeInUp' data-wow-delay='.4s'>
                Fix separate fare for each exclusive plans.
              </li>
              <li className='wow fadeInUp' data-wow-delay='.5s'>
                Safe, secure and into your budget.
              </li>
            </ul>
          </div>
        </div>
        <div className='container'>
          <div className='services__text'>
            <h2 className='wow fadeInUp' data-wow-delay='.2s'>
              How Rentaloo Cars Works?
            </h2>
            <p className='wow fadeInUp' data-wow-delay='.4s'>
              Put together the convenience of booking a cab is on demand, and
              privacy of driving on your own by the customer and you have a
              service that redefines transportation. Order your own car rental
              management software app with us today and get a white-labelled and
              ready-to-use car rental software that you have complete control.
              Let your customers enjoy their freedom while you enjoy the
              profits.
            </p>
          </div>

          <div className='row'>
            <div
              className='col-lg-6'
              style={{
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <img
                src='https://www.droletechnologies.com/images/software/car-rental-booking-software.png'
                alt=''
                style={{ width: '40%' }}
              />
            </div>
            <div
              className='services__list mb-40 col-lg-6 d-flex'
              style={{
                alignItems: 'center',
              }}
            >
              <ul
                className=''
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <li
                  style={{
                    fontSize: '22px',
                  }}
                  className='wow fadeInUp'
                  data-wow-delay='.2s'
                >
                  Choose From A Range Of Vehicle Types
                </li>
                <li
                  style={{
                    fontSize: '22px',
                  }}
                  className='wow fadeInUp'
                  data-wow-delay='.3s'
                >
                  Pay By The Hour
                </li>
                <li
                  style={{
                    fontSize: '22px',
                  }}
                  className='wow fadeInUp'
                  data-wow-delay='.4s'
                >
                  24/7 Support
                </li>
                <li
                  style={{
                    fontSize: '22px',
                  }}
                  className='wow fadeInUp'
                  data-wow-delay='.5s'
                >
                  Reimbursement Of Extra Fuel Expenditure
                </li>
                <li
                  style={{
                    fontSize: '22px',
                  }}
                  className='wow fadeInUp'
                  data-wow-delay='.5s'
                >
                  Doorstep Delivery/Parking Station Pickup
                </li>
                <li
                  style={{
                    fontSize: '22px',
                  }}
                  className='wow fadeInUp'
                  data-wow-delay='.5s'
                >
                  Cut Down On Waiting Time
                </li>
              </ul>
            </div>
          </div>
        </div>
        <ServicesCTAArea />
        <ServicesFeaturesArea />
        <div className='container'>
          <h1 className='section_title text-center'>
            Technologies Used in Car Rental Software
          </h1>
          <p className='text-center'>
            We are using latest technologies to developed this car rental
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
              
              src='https://www.droletechnologies.com/images/software/car-rental-system.png'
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
          'url(https://www.droletechnologies.com/images/software/car-rental-software.jpg)',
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
              <h3>Car Rental Software </h3>
              <p className='text-white'>
                Boost your business skills and efficiency with our customized
                software solutions Just a few seconds to set up your business
                for a power-packed journey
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
                  src='https://www.droletechnologies.com/images/software/car-rental-business-software.png'
                  alt=''
                />
              </div>
            </div>
          </div>
          <div className='col-xl-5 col-lg-6 col-md-6 offset-xl-1'>
            <div className='portfolio__details-content mt-10'>
              <h1 className='wow fadeInUp' data-wow-delay='.4s'>
                Why Rentaloo Cars (Online Car Rental Software)?
              </h1>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <p>
                  Drole’s car rental software assists you to handle on-demand
                  car booking services. Develop your car rental business with
                  this vibrant software available for Web, Android and IOS.
                  Drole’s software supports you to manage all the operations
                  through an integrated system and helps you to manage Driver’s
                  App and Customer’s App.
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
                  style={{ width: '50%' }}
                  src='https://www.droletechnologies.com/images/software/fleet-management-software.png'
                  alt=''
                />
              </div>
            </div>
          </div>
          <div className='col-xl-5 col-lg-6 col-md-6 offset-xl-1'>
            <div className='portfolio__details-content mt-10'>
              <h1 className='wow fadeInUp' data-wow-delay='.4s'>
                How it works?
              </h1>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <h3>User-Friendly</h3>
                <p>
                  {' '}
                  We bring remarkable software features that are accessible and
                  are user-friendly with iOS and Android. We offer a smooth user
                  system to top the user booking experience.
                </p>
              </div>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <h3>Get in touch</h3>
                <p>
                  Get in touch. We want to assist you with quality. Let's
                  collaborate to envision your business goals. Fill in your
                  requirements and we will contact you within 24hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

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
                  Choose the Best Car Rental System for your Business
                </h2>
              </div>
              <div className='row'>
                <Features
                  icon='fas fa-car'
                  title='Ridesharing'
                  description='Streamline how your business gets around. Book a car or call a private car on-demand to take you where you need to go. Save money on your travel.'
                />

                <Features
                  icon='fas fa-car-side'
                  title='Carpooling'
                  description='Keep track of vehicle insurance, driver records, gas, mileage, and reporting requirements in a single database. Customized to the requirements of your program.'
                />

                <Features
                  icon='fas fa-map-marker-alt'
                  title='Live Geo Tracking'
                  description="Track your vehicles with EDUPASS's integrated GPS tracker. Our tracking software frees you from being tied to specific hardware and allows flexibility in choosing compatible systems."
                />

                <Features
                  icon='fas fa-chart-line'
                  title='Revenue Management'
                  description='Optimize your car rental revenue strategy by analyzing market competition, pricing, and tracking.'
                />

                <Features
                  icon='fas fa-clipboard-list'
                  title='Inventory Management'
                  description='Efficiently track the location, maintenance status, and availability of your car rentals. Set alerts to avoid stock-outs.'
                />

                <Features
                  icon='fas fa-dollar-sign'
                  title='Commission Tracking'
                  description='Manage finances including commission, driver’s earnings, tax, and discounts. Apply percentage-wise or fixed commission guidelines.'
                />

                <Features
                  icon='fas fa-file-chart-line'
                  title='Advanced Reports'
                  description='Streamline operations with comprehensive reports for fleet planning and ROI calculation for each car rental style.'
                />

                <Features
                  icon='fas fa-truck-moving'
                  title='Fleet Management'
                  description='Stay organized with real-time tracking of vehicles and drivers’ performance. Optimize tasks to reduce costs and enhance customer experience.'
                />

                <Features
                  icon='fas fa-credit-card'
                  title='Payment Gateway'
                  description='Offer multiple secure payment options for customers. Track payments and their status in their account.'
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
                Standard Features Of Rentaloo Cars (Online Car Rental System)
              </h2>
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
                <span className='gradient-purple'>
                  <i className='far fa-calendar-alt'></i>
                </span>
              </div>
              <h3 className='features__title'>iCalendar</h3>
              <p>
                Seamlessly integrate iCalendar functionality to manage and
                synchronize events across platforms.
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
                  <i className='fas fa-user-cog'></i>
                </span>
              </div>
              <h3 className='features__title'>Multiple Admin</h3>
              <p>
                Empower your platform with multiple administrative accounts for
                efficient management and collaboration.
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
                  <i className='far fa-list-alt'></i>
                </span>
              </div>
              <h3 className='features__title'>Similar Listings</h3>
              <p>
                Enhance user experience by displaying similar listings based on
                preferences and search history.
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
                  <i className='far fa-file-excel'></i>
                </span>
              </div>
              <h3 className='features__title'>Report Export Option</h3>
              <p>
                Generate detailed reports and export them in various formats for
                analysis and sharing purposes.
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
                  <i className='fas fa-dollar-sign'></i>
                </span>
              </div>
              <h3 className='features__title'>31+ Currencies</h3>
              <p>
                Support transactions in over 31 currencies to cater to a diverse
                global audience.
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
                  <i className='fas fa-globe'></i>
                </span>
              </div>
              <h3 className='features__title'>20+ Languages</h3>
              <p>
                Provide multilingual support with over 20 languages to engage
                users worldwide.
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
                  <i className='fas fa-cloud'></i>
                </span>
              </div>
              <h3 className='features__title'>Cloud Storage</h3>
              <p>
                Store and access data securely with cloud-based storage
                solutions for convenience and reliability.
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
                  <i className='far fa-edit'></i>
                </span>
              </div>
              <h3 className='features__title'>Easy To Customize</h3>
              <p>
                Customize and adapt your platform easily to meet the specific
                needs and preferences of your users.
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
                  <i className='fab fa-facebook'></i>
                </span>
              </div>
              <h3 className='features__title'>Social Media Integration</h3>
              <p>
                Integrate seamlessly with social media platforms to enhance user
                engagement and reach a wider audience.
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
                  <i className='far fa-envelope'></i>
                </span>
              </div>
              <h3 className='features__title'>Bulk Email Option</h3>
              <p>
                Send bulk emails efficiently to communicate with your users and
                stakeholders effectively.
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
                  <i className='fab fa-google'></i>
                </span>
              </div>
              <h3 className='features__title'>Google Map Integration</h3>
              <p>
                Integrate Google Maps seamlessly for location-based services and
                enhanced user experience.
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
                  <i className='fas fa-language'></i>
                </span>
              </div>
              <h3 className='features__title'>Arabic Language - RTL</h3>
              <p>
                Support right-to-left (RTL) languages such as Arabic for
                improved accessibility and user experience.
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
                  <i className='fas fa-balance-scale'></i>
                </span>
              </div>
              <h3 className='features__title'>Dispute Management</h3>
              <p>
                Efficiently manage and resolve disputes between users and
                stakeholders to ensure fair and transparent transactions.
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
                  <i className='fas fa-cogs'></i>
                </span>
              </div>
              <h3 className='features__title'>Site Info Settings</h3>
              <p>
                Customize and manage site information settings easily to
                maintain accuracy and relevance.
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
                  <i className='fas fa-mobile-alt'></i>
                </span>
              </div>
              <h3 className='features__title'>Responsive Website</h3>
              <p>
                Ensure a seamless user experience across devices with a fully
                responsive website design.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesArea() {
  return (
    <section className='services__area p-relative pt-30 pb-50'>
      <div className='container'>
        <h1 className='section_title text-center'> Solutions We Offer</h1>
        <p className='text-center pb-10'>
          Drive More Turnover with the Accurate Car Rental Software
        </p>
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
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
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

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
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
                    Want to just commence and run your business and not worry
                    about the system? Drole’s car rental solution does exactly
                    that. Capture the largest market share and be the leader.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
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
                <div className='services__content'>
                  <h3 className='services__title'>Cost Effective</h3>
                  <p>
                    Economical and high quality. Integrated cost-effective
                    management system for car rental software. Track of business
                    and look for means to lessen costs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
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

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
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
                    Responsive site booking car from desktop, mobile or tab.
                    Easy-to-use software for all kinds of devices with your
                    entire requirement for everyday car rental.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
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

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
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
                    Time’ attitude. Dashboard has a quick look at the car rental
                    status, notifications, and sales, etc.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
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

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6'>
            <div
              className={`services__inner wow fadeInUp`}
              data-wow-delay='.3s'
            >
              <div className='services__item white-bg text-center transition-3 '>
                <div className=' mb-25 d-flex align-items-end justify-content-center'>
                  <i
                    style={{
                      fontSize: '30px',
                    }}
                    className='mt-30  fas fa-file-alt'
                  ></i>
                </div>
                <div className='services__content'>
                  <h3 className='services__title'>Paperless Transactions</h3>
                  <p>
                    Our car rental software makes way for protected paperless
                    transactions. Ease the booking process, billing and
                    invoicing, evidence of vehicle documents and other rental
                    agreements and feedbacks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
