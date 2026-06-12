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
        {/* <div className='container'>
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
        </div> */}
        <ServicesCTAArea />
        <ServicesFeaturesArea />
        <div className='container'>
          <h1 className='section_title text-center'>
            Technologies Used In Our Rental Property Software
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
              src='https://www.droletechnologies.com/images/software/rental-property-management-php-laravel.png'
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
          'url(https://www.droletechnologies.com/images/software/rental-property-management-software.jpg)',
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
              <h3>Rental Property Management Software</h3>
              <p className='text-white'>
                Rental property management software is the perfect solution to
                your need as a landlord.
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
                  src='https://www.droletechnologies.com/images/software/property-management-software.png'
                  alt=''
                />
              </div>
            </div>
          </div>
          <div className='col-xl-5 col-lg-6 col-md-6 offset-xl-1'>
            <div className='portfolio__details-content mt-10'>
              <h2 className='wow fadeInUp' data-wow-delay='.4s'>
                Are you a busy landlord looking for Rental property management
                software?
              </h2>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <p>
                  Rental property management software is the perfect solution to
                  your need as a landlord. With the aid of our professionals
                  build an online Rental property management software on demand.
                  The app and web are well suited for landlords to maintain
                  properties and space rental. The Rental property management
                  software is to back landlords like you and free you from all
                  the issues related to management of your property. We help you
                  create a very secure and personalised app to maintain details
                  and accounts. Reminders about regular property management are
                  an added advantage. You can monitor your property from afar
                  with the app and web by you. We help you connect with your
                  tenants via email and text in phone.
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
                How is our Online Rental Software for Property Management
                different from others in the market?
              </h2>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <h3>Peer to Peer Property Sharing</h3>
                <p>
                  We propose this feature in our online rental management
                  software for proprietors to allow you to generate income from
                  your rental space by linking with your tenants.
                </p>
              </div>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <h3>Collaborative Business</h3>
                <p>
                  As we maintain your reports of all the assets and liabilities,
                  we help you generate financial reports. You can further use
                  them for other business collaborations.
                </p>
              </div>
              <div
                className='portfolio__info mb-25 wow fadeInUp'
                data-wow-delay='.6s'
              >
                <h3>Small/Large Enterprises</h3>
                <p>
                  Whether it is a single space or many we are there to support
                  you. As you grow, we are verily ready to further customise cum
                  update the app and web based on your need.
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
                  src='https://www.droletechnologies.com/images/software/space-rental-software.png'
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
                  Choose the Best Car Rental System for your Business
                </h2>
              </div>
              <div className='row'>
                <Features
                  icon='fas fa-map-marker-alt'
                  title='Compatibility'
                  description='Our online Rental Management software is compatible for both iOS and Android users. It is fabricated in such a way to allow easy handling of the app and web.'
                />

                <Features
                  icon='fas fa-map-marker-alt'
                  title='Property Details Security'
                  description='The vitality of keeping your property details secure is well understood by us and ensure full safety of all your possessed information. Access and visibility of your account can be well controlled and customised in our Rental Management Software.'
                />

                <Features
                  icon='fas fa-map-marker-alt'
                  title='Tenant Details Management'
                  description='Don’t go searching for your tenant details when in hurry log on to your app or web as we have already stored it for you. Update and edit when changes arise, while we remain!'
                />

                <Features
                  icon='fas fa-map-marker-alt'
                  title='Easy Contact Options'
                  description='Don’t bother about the tiring calls to your tenants. We allow for SMS and Email reminders to your tenants while you don’t have to carry the yoke.'
                />

                <Features
                  icon='fas fa-map-marker-alt'
                  title='Effortless Accounting'
                  description='Are you confused about how to manage your rents? We have customised spread sheets for you to easily know your income through your properties and assist you to plan the expense.'
                />

                <Features
                  icon='fas fa-map-marker-alt'
                  title='Rent Reminders'
                  description='Forgot about Rent earlier? Not anymore! Provisions have been made to send you reminders about the payments from non- owners. We also remind them thus maintaining the relationship.'
                />

                <Features
                  icon='fas fa-map-marker-alt'
                  title='Comprehensive Reports'
                  description='Do not be anxious as the app is well protected with advanced reports. Nobody will be able to mimic Drole and hence complete safety is assured.'
                />

                <Features
                  icon='fas fa-map-marker-alt'
                  title='Property Inspection'
                  description='You needn’t fret about the conditions of your property as we assign regular virtual inspections for your space. When possible, you can always have a real check.'
                />

                <Features
                  icon='fas fa-map-marker-alt'
                  title='Notification Alerts'
                  description='Amidst your busy schedule notification alerts from our online rental software are a relief. Relax about your property any information on the app or web shall be alerted to you.'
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
                        fontSize: '40px',
                      }}
                      className='fas fa-map-marked-alt'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Nearby Location</h3>
                    <p>
                      Find nearby locations easily with our intuitive mapping
                      feature.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-globe'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Real Time Live Tracking</h3>
                    <p>
                      Track your deliveries in real-time for efficient logistics
                      management.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-truck'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Delivery Allocation</h3>
                    <p>
                      Efficiently allocate deliveries to ensure timely
                      shipments.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-cogs'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Enhanced Admin Panel</h3>
                    <p>
                      Access a powerful admin panel with advanced features for
                      managing your platform.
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
                        fontSize: '40px',
                      }}
                      className='far fa-calendar-alt'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>iCalendar</h3>
                    <p>
                      Synchronize events and schedules seamlessly with iCalendar
                      integration.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-clone'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Similar Listings</h3>
                    <p>
                      Discover similar listings for more options and
                      comparisons.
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
                        fontSize: '40px',
                      }}
                      className='far fa-envelope'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Bulk Email Option</h3>
                    <p>
                      Send emails in bulk to streamline communication with your
                      audience.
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
                        fontSize: '40px',
                      }}
                      className='fab fa-cc-visa'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Payment Gateway</h3>
                    <p>
                      Securely accept payments online through various payment
                      gateways.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-wallet'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Wallet</h3>
                    <p>
                      Enable users to make payments and store funds securely in
                      their digital wallet.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-filter'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Advanced Filters</h3>
                    <p>
                      Refine search results with advanced filtering options for
                      better user experience.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-chart-bar'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Advanced Reports</h3>
                    <p>
                      Generate detailed reports to gain insights into your
                      platform's performance.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-cloud'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Cloud Storage</h3>
                    <p>
                      Store your data securely in the cloud for easy access
                      anywhere, anytime.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-cogs'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Easy To Customize</h3>
                    <p>
                      Customize your platform easily to fit your specific
                      requirements and branding.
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
                        fontSize: '40px',
                      }}
                      className='fab fa-facebook'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>
                      Social Media Integration
                    </h3>
                    <p>
                      Integrate social media platforms to enhance user
                      engagement and reach.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-tags'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Discounts</h3>
                    <p>
                      Offer discounts to attract customers and boost sales on
                      your platform.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-percentage'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Coupons and Offers</h3>
                    <p>
                      Provide coupons and special offers to incentivize
                      purchases and user engagement.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-map'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Google Map Integration</h3>
                    <p>
                      Integrate Google Maps for location-based services and
                      functionalities.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-language'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Arabic Language - RTL</h3>
                    <p>
                      Support Arabic language with right-to-left (RTL) text
                      direction for better accessibility.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-balance-scale'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Dispute Management</h3>
                    <p>
                      Manage disputes effectively to maintain trust and
                      integrity on your platform.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-cog'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Site Info Settings</h3>
                    <p>
                      Customize site information and settings to tailor your
                      platform according to your needs.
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
                        fontSize: '40px',
                      }}
                      className='fas fa-mobile-alt'
                    ></i>
                  </div>
                  <div className='services__content'>
                    <h3 className='services__title'>Responsive Website</h3>
                    <p>
                      Create a responsive website that adapts seamlessly to
                      various devices and screen sizes.
                    </p>
                  </div>
                </div>
              </div>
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
