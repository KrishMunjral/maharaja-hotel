import { Route, Routes } from 'react-router-dom';
import { InquiryDrawerProvider } from './components/QuickInquiryDrawer';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Rooms } from './pages/Rooms';
import { Dining } from './pages/Dining';
import { Gallery } from './pages/Gallery';
import { Facilities } from './pages/Facilities';
import { Location } from './pages/Location';
import { Contact } from './pages/Contact';
import { Faq } from './pages/Faq';
import { PrivacySecurity } from './pages/PrivacySecurity';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <InquiryDrawerProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/dining" element={<Dining />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/location" element={<Location />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/privacy" element={<PrivacySecurity />} />
          <Route path="/security" element={<PrivacySecurity />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </InquiryDrawerProvider>
  );
}
