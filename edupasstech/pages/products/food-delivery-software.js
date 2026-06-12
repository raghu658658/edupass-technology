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
          'url(https://www.droletechnologies.com/images/software/food-delivery-software.jpg)',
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
              <h3>Food Delivery Software</h3>
              <p className='text-white'>
                Automate delivery carriage,track agents in present time & get
                optimised route using our food delivery software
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
                  src='https://www.droletechnologies.com/images/software/online-food-delivery-system.png'
                  alt=''
                />
              </div>
            </div>
          </div>
          <div className='col-xl-5 col-lg-6 col-md-6 offset-xl-1'>
            <div className='portfolio__details-content mt-10'>
              <h2 className='wow fadeInUp' data-wow-delay='.4s'>
                Why waste precious hours marketizing for your food startup?
              </h2>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <p>
                  Food delivery software is conceived to avoid food ordering
                  hassles from restaurants down the lane. One tap food delivery
                  system app with web can be crafted based on demand. Make use
                  of the in-house expertise to meet the giants on field. Develop
                  real time app with cutting edge solutions within short span.
                  Boost your startup with optimized online app with the finest
                  developer in the market. We support the marketing and
                  monetization of your customized software knit at our end
                  operative in both web and mobile (iOS & android).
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
                How can I use online food delivery system?
              </h2>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <h3>Food delivery software</h3>
                <p>
                  We make sure that food delivery software alongside with the
                  source code is handy for a one-time payment, enabling you
                  compete with different food giants like Swiggy, Zomato, etc.
                  The one-time charge is inclusive of the setup of the website,
                  app.We additionally diagram logos for your online food
                  delivery system.
                </p>
              </div>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <h3>Lifetime Updates</h3>
                <p>
                  You can get in your seats and loosen up as we offer lifetime
                  updates for the food delivery software. All you have to pay
                  attention on is the management and growth of your food
                  delivery start up with restaurants.
                </p>
                <p>
                  As of what seems herculean will be handled by our
                  professionals who take it like a cakewalk.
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
                <Features
                  icon='fas fa-map-marker-alt'
                  title='Real-time Live Tracking System'
                  description='Your customers can know details of their delivery second by second. Avoiding any chaos in case of delay due to traffic.'
                />

                <Features
                  icon='fas fa-cogs'
                  title='Advanced Technology'
                  description='We never dwell in the old but rather invent to compete tomorrow’s technology, make use of the advanced filters and reports.'
                />

                <Features
                  icon='fas fa-credit-card'
                  title='Fastest Payment Options'
                  description='Our techies never settle for less as we offer the best in the field. Payment options with Gateway and Wallet options is sure a treat. You won’t have to watch the circle go around and round with enhanced technology.'
                />

                <Features
                  icon='fas fa-user'
                  title='Know Who Brings Your Food'
                  description='Your customers won’t be bored as they wait as they get to read more about the delivery person. On a humanitarian basis, when the customers tip the delivery person, it benefits both ends. Your customers, when they do good, get more offers in return.'
                />

                <Features
                  icon='fas fa-hand-holding-heart'
                  title='Offers by One Tap'
                  description='Avail the offers as you figure out the closest location. Your customers can avail more offers as they order more. Trust us, there is no going back!'
                />

                <Features
                  icon='fas fa-lock'
                  title='Advanced Filters and Reports'
                  description='Advanced Filters provided at our end ensure secure encryption of the data from your customers. The usage of advanced reports ensures that the technology and your ideas will remain safe from others. Ensuring that there wouldn’t be any cracked versions of your app and also builds trust.'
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
                Standard Features Of Rental Property Software
              </h2>
            </div>
          </div>
        </div>
        <div className='row'>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-map-marker-alt' // Nearby Location
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Efficiently allocate deliveries to ensure timely shipments.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-truck' // Real Time Live Tracking
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Real-time live tracking for your shipments.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-hand-holding' // Delivery Allocation
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Efficient allocation of deliveries for timely shipments.
              </p>
            </div>
          </div>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-cogs' // Enhanced Admin Panel
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                User-friendly enhanced admin panel for efficient management.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-calendar-alt' // iCalendar
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Integration with iCalendar for efficient scheduling.
              </p>
            </div>
          </div>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-stream' // Similar Listings
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Display similar listings for better user experience.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-envelope' // Bulk Email Option
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Send bulk emails to streamline communication.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-credit-card' // Payment Gateway
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Integration with payment gateway for easy transactions.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-wallet' // Wallet
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Enable wallet feature for easy transactions and refunds.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-filter' // Advanced Filters
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Implement advanced filters for enhanced search functionality.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-chart-line' // Advanced Reports
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Generate advanced reports for better business insights.
              </p>
            </div>
          </div>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-cloud-upload-alt' // Cloud Storage
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Utilize cloud storage for secure and accessible data storage.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-cogs' // Easy To Customize
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Easily customizable to adapt to your business needs.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-share-alt' // Social Media Integration
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Integrate with social media platforms for wider reach.
              </p>
            </div>
          </div>
          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-tags' // Discounts
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Offer discounts to attract and retain customers.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-percent' // Coupons and Offers
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Provide coupons and special offers to incentivize purchases.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-map-marked-alt' // Google Map Integration
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Integrate Google Maps for location-based services.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-language' // Arabic Language - RTL
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Support Arabic language with right-to-left (RTL) layout.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-balance-scale' // Dispute Management
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Manage disputes efficiently to maintain customer satisfaction.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-cogs' // Site Info Settings
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Customize site info and settings according to your preferences.
              </p>
            </div>
          </div>

          <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 mt-30'>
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
                className='fas fa-desktop' // Responsive Website
              ></i>
              <p
                style={{
                  fontSize: '20px',
                }}
              >
                Ensure your website is responsive and accessible on all devices.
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
