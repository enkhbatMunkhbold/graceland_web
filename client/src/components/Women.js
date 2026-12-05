import { useLanguage } from '../context/LanguageContext';
import WomenMinistryContent from './WomenMinistryContent';
import '../styling/ministry-detail.css';

function Women() {
  const { t } = useLanguage();

  return (
    <section id="women-ministry" className="ministry-detail-section">
      <div className="ministry-detail-container">
        <div className="section-header women-ministry-document-header">
          <h2 className="section-title women-ministry-document-title">{t('womenMinistryTitle')}</h2>
        </div>
        <WomenMinistryContent />
      </div>
    </section>
  );
}

export default Women;
