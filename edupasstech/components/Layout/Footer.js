import React from 'react';
import Link from 'next/link';

export default function Footer({ className }) {
  // console.log(className);
  return (
    <footer className={`footer__area grey-bg-3 pt-50 p-relative ${className}`}>
      <div className='footer__shape'>
        <img
          className='footer-circle-1'
          src='/img/icon/footer/home-1/circle-1.png'
          alt=''
        />
        <img
          className='footer-circle-2'
          src='/img/icon/footer/home-1/circle-2.png'
          alt=''
        />
      </div>
      <div className='footer__top pb-65'>
        <div className='container'>
          <div className='row'>
            <div
              className='col-xxl-3 col-xl-3 col-lg-3 col-md-4 col-sm-6 wow fadeInUp'
              data-wow-delay='.3s'
            >
              <div className='footer__widget mb-50'>
                <div className='footer__widget-title mb-25'>
                  <div className='footer__logo'>
                    <Link href='/'>
                      <a>
                        <img
                          src='/img/logo/LOGO.jpg'
                          style={{ height: '100px' }}
                          alt='logo'
                        />
                      </a>
                    </Link>
                  </div>
                </div>
                <div className='footer__widget-content'>
                  <p style={{ fontSize: '20px' }}>EDUPASS Technologies</p>
                  <p style={{ fontWeight: 'normal' }}>
                    Karpagam Innovation and incubation Council KARPAGAM ACADEMY
                    OF HIGHER EDUCATION Eachanari Post, Coimbatore – 641 021,
                    Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>
            <div
              className='col-xxl-3 col-xl-3 col-lg-3 col-md-4 col-sm-6 wow fadeInUp'
              data-wow-delay='.5s'
            >
              <div className='footer__widget mb-50 footer__pl-70'>
                <div className='footer__widget-title mb-25'>
                  <h3>Services</h3>
                </div>
                <div className='footer__widget-content'>
                  <div className='footer__link'>
                    <ul>
                      <li>
                        <Link href='#'>
                          <a>Design Services</a>
                        </Link>
                      </li>
                      <li>
                        <Link href='#'>
                          <a>Web Application Development</a>
                        </Link>
                      </li>
                      <li>
                        <Link href='#'>
                          <a>Mobile App Development</a>
                        </Link>
                      </li>
                      <li>
                        <Link href='#'>
                          <a>Web Hosting Services</a>
                        </Link>
                      </li>
                      <li>
                        <Link href='#'>
                          <a>Online Marketing Services</a>
                        </Link>
                      </li>
                      <li>
                        <Link href='#'>
                          <a>Rich Internet Applications</a>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div
              className='col-xxl-2 col-xl-2 col-lg-2 col-md-4 col-sm-6 wow fadeInUp'
              data-wow-delay='.9s'
            >
              <div className='footer__widget mb-50'>
                <div className='footer__widget-title mb-25'>
                  <h3>Products</h3>
                </div>
                <div className='footer__widget-content'>
                  <div className='footer__link'>
                    <ul>
                      <li>
                        <Link href='/products/car-rental-software'>
                          <a>Car Rental Software</a>
                        </Link>
                      </li>
                      <li>
                        <Link href='/products/rental-property-software'>
                          <a>Rental Property Software</a>
                        </Link>
                      </li>
                      <li>
                        <Link href='/products/food-delivery-software'>
                          <a>Food Delivery Software</a>
                        </Link>
                      </li>
                      <li>
                        <Link href='/products/ecommerce-software'>
                          <a>Ecommerce Software</a>
                        </Link>
                      </li>
                      <li>
                        <Link href='/products/grocery-delivery-software'>
                          <a>Grocery Delivery Software</a>
                        </Link>
                      </li>
                      <li>
                        <Link href='/products/office-management-software'>
                          <a>Office Management Software</a>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div
              className='col-xxl-2 col-xl-3 col-lg-3 col-md-4 col-sm-6 wow fadeInUp'
              data-wow-delay='1.2s'
            >
              <div className='footer__widget mb-50 float-md-end fix'>
                <div className='footer__widget-title mb-25'>
                  <h3>Follow Us</h3>
                </div>
                <div className='footer__widget-content'>
                  <div className='footer__social'>
                    <ul>
                      <li>
                        <Link href='#'>
                          <a>
                            <i className='fab fa-facebook-f'></i>
                          </a>
                        </Link>
                      </li>
                      <li>
                        <Link href='#'>
                          <a>
                            <i className='fab fa-twitter'></i>
                          </a>
                        </Link>
                      </li>
                      <li>
                        <Link href='#'>
                          <a>
                            <i className='fab fa-pinterest-p'></i>
                          </a>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div className='footer__bottom'>
        <div className='container'>
          <div className='footer__copyright'>
            <div className='row'>
              <div className='col-xxl-12 wow fadeInUp' data-wow-delay='.5s'>
                <div className='footer__copyright-wrapper text-center'>
                  <p>
                    Copyright © 2021 All Rights Reserved passion by{' '}
                    <Link href='#'>
                      <a>TrendyCoder</a>
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}
    </footer>
  );
}
