import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const GA_MEASUREMENT_ID = 'G-XG1XPJVHS9';

export default function Analytics() {
  const location = useLocation();

  useEffect(() => {
    function trackContact(event) {
      const link = event.target.closest?.('a[href]');
      if (!link) return;
      if (link.protocol === 'tel:') window.gtag?.('event', 'phone_click');
      else if (link.hostname === 'wa.me') window.gtag?.('event', 'whatsapp_click');
      else if (link.origin === locationOrigin && link.pathname === '/contact') {
        window.gtag?.('event', 'consultation_click', { source_page: window.location.pathname });
      }
    }
    const locationOrigin = window.location.origin;
    document.addEventListener('click', trackContact);
    return () => document.removeEventListener('click', trackContact);
  }, []);

  useEffect(() => {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', 'page_view', {
      send_to: GA_MEASUREMENT_ID,
      page_path: location.pathname + location.search
    });
  }, [location.pathname, location.search]);

  return null;
}
