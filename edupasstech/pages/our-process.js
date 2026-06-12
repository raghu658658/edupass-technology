// import Loading from "../components/layout/Loading";
import AboutServicesArea from '../components/Elements/About/AboutServicesArea';
import AboutAboutArea from '../components/Elements/About/AboutAboutArea';
import AboutFAQArea from '../components/Elements/About/AboutFAQArea';
import AboutPromotionArea from '../components/Elements/About/AboutPromotionArea';
import Layout2 from '../components/Layout/Layout2';
import FeaturesArea from '../components/Elements/Home1/FeaturesArea';
import ContactArea from '../components/Elements/Contact/ContactArea';

export default function About() {
  return (
    <>
      <Layout2>
        {/* Main-Body Started */}
        <AboutPageTitle />
        <FeaturesArea />
        {/* <AboutServicesArea /> */}
        <AboutAboutArea />
        <ContactArea />
        {/* <AboutFAQArea />
        <AboutPromotionArea /> */}
        {/* Main-Body Ended */}
      </Layout2>
    </>
  );
}

function AboutPageTitle() {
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
              <h3>Our Process</h3>
              <p className='breadcrumb-item' style={{ color: 'white' }}>
                Steps of our work
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
