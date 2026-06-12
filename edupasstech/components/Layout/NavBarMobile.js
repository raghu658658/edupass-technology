import React from 'react';
import Link from 'next/link';
import MetisMenu from 'metismenujs';
import { useState, useEffect, useLayoutEffect } from 'react';

export default function NavBarMobile() {
  useEffect(() => {
    new MetisMenu('#metismenu');
  }, []);
  return (
    <nav className='mean-nav'>
      <ul className='metismenu text-muted' id='metismenu'>
        <li>
          <Link href='#'>
            <a>Home</a>
          </Link>
        </li>
        <li className='has-dropdown'>
          <Link href='#'>
            <a>Company</a>
          </Link>
          <ul className='submenu'>
            <li>
              <Link href='/about'>
                <a>About Us</a>
              </Link>
            </li>
            <li>
              <Link href='/our-team'>
                <a>Our Team</a>
              </Link>
            </li>
            
          </ul>
        </li>
        <li className='has-dropdown'>
          <Link href='#'>
            <a>Services</a>
          </Link>
          <ul className='submenu'>
            <li>
              <Link href='/services/web-design'>
                <a>Web Design Services</a>
              </Link>
            </li>
            <li>
              <Link href='/services/web-development'>
                <a>Web Application Development</a>
              </Link>
            </li>
            <li>
              <Link href='/services/mobile-application-development'>
                <a>Mobile Application Development</a>
              </Link>
            </li>
            <li>
              <Link href='/services/custom-software-development'>
                <a>Custom Software Development</a>
              </Link>
            </li>
            <li>
              <Link href='/services/digital-marketing'>
                <a>Digital Marketing</a>
              </Link>
            </li>
          </ul>
        </li>
        <li className='has-dropdown'>
          <Link href='#'>
            <a>Products</a>
          </Link>
          <ul className='submenu'>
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
        </li>

        <li>
          <Link href='/contact'>
            <a>Contact</a>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
