import React, { Children } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
export default function Layout2({ children, className }) {
  // console.log(className);
  return (
    <>
      {/* <BackToTop /> */}
      <Header />
      <Sidebar />
      {children}
      {/* <Footer className={className}/> */}
      <Footer className={className} />
    </>
  );
}
