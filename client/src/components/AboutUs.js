import { useLanguage } from '../context/LanguageContext';
import tamirImage from '../assets/leadership/tamir-lkhamsuren.jpg';
import munkhErdeneImage from '../assets/leadership/munkh-erdene-baldandorj.jpg';
import dejidsurenImage from '../assets/leadership/dejidsuren-gonchigbal.jpg';
import enkhbatBoardImage from '../assets/leadership/enkhbat-munkhbold.jpg';
import temuujinImage from '../assets/leadership/temuujin-ganbaatar.jpg';
import boldbayarImage from '../assets/leadership/boldbayar-purevdorj-suit.png';
import goyotsetsegImage from '../assets/leadership/goyotsetseg-davgadorj.jpg';
import bolorImage from '../assets/leadership/bolor-ganbold.jpg';
import munkhchuluunImage from '../assets/leadership/munkhchuluun-chuluunkhuu.jpg';
import zunbilegImage from '../assets/leadership/zunbileg-purevdorj.jpg';
import tsendAuyshImage from '../assets/leadership/tsend-auysh-buyanbat.jpg';
import bayarbayasgalanImage from '../assets/leadership/bayarbayasgalan-dorjgochoo.jpg';
import edwardLeeImage from '../assets/leadership/edward-lee-suit.png';
import odtsetsegImage from '../assets/leadership/odtsetseg.jpg';
import '../styling/about-us.css';

const boardMembers = [
  { name: 'Tamir Lkhamsuren', nameKey: 'leadershipNameTamirLkhamsuren', role: 'Chairman of Board', roleKey: 'leadershipChairmanOfBoard', image: tamirImage, splitName: true },
  { name: 'Munkh-Erdene Baldandorj', nameKey: 'leadershipNameMunkhErdeneBaldandorj', role: 'Board Member', roleKey: 'leadershipBoardMember', image: munkhErdeneImage, photoClass: 'leadership-photo--munkh-erdene', splitName: true },
  { name: 'Dejidsuren Gonchigbal', nameKey: 'leadershipNameDejidsurenGonchigbal', role: 'Board Member', roleKey: 'leadershipBoardMember', image: dejidsurenImage, photoClass: 'leadership-photo--dejidsuren', splitName: true },
  { name: 'Enkhbat Munkhbold', nameKey: 'leadershipNameEnkhbatMunkhbold', role: 'Board Member', roleKey: 'leadershipBoardMember', image: enkhbatBoardImage, photoClass: 'leadership-photo--enkhbat', splitName: true },
  { name: 'Temuujin Ganbaatar', nameKey: 'leadershipNameTemuujinGanbaatar', role: 'Board Member', roleKey: 'leadershipBoardMember', image: temuujinImage, splitName: true },
];

const administration = [
  { name: 'Munkh-Erdene Baldandorj', nameKey: 'leadershipNameMunkhErdeneBaldandorj', role: 'Pastor', roleKey: 'leadershipPastor', image: munkhErdeneImage, photoClass: 'leadership-photo--munkh-erdene' },
  { name: 'Zunbileg Purevdorj', nameKey: 'leadershipNameZunbilegPurevdorj', role: 'Secretary', roleKey: 'leadershipSecretary', image: zunbilegImage, photoClass: 'leadership-photo--zunbileg', splitName: true },
];

const ministryLeaders = [
  { name: 'Temuujin Ganbaatar', nameKey: 'leadershipNameTemuujinGanbaatar', role: 'Worship Ministry', roleKey: 'leadershipWorshipMinistry', image: temuujinImage, splitName: true },
  { name: 'Enkhbat Munkhbold', nameKey: 'leadershipNameEnkhbatMunkhbold', role: "Men's Ministry", roleKey: 'leadershipMensMinistry', image: enkhbatBoardImage, photoClass: 'leadership-photo--enkhbat', splitName: true },
  { name: 'Tsend-Auysh Buyanbat', nameKey: 'leadershipNameTsendAuyshBuyanbat', role: 'Meal Ministry', roleKey: 'leadershipMealMinistry', image: tsendAuyshImage, photoClass: 'leadership-photo--tsend-auysh', splitName: true },
  { name: 'Goyotsetseg Davgadorj', nameKey: 'leadershipNameGoyotsetsegDavgadorj', role: "Women's Ministry", roleKey: 'leadershipWomensMinistry', image: goyotsetsegImage, photoClass: 'leadership-photo--goyotsetseg', splitName: true },
  { name: 'Bolor Ganbold', nameKey: 'leadershipNameBolorGanbold', role: "Children's Ministry", roleKey: 'leadershipChildrensMinistry', image: bolorImage, photoClass: 'leadership-photo--bolor', splitName: true },
  { name: 'Munkhchuluun Chuluunkhuu', nameKey: 'leadershipNameMunkhchuluunChuluunkhuu', role: 'Choir Ministry', roleKey: 'leadershipChoirMinistry', image: munkhchuluunImage, photoClass: 'leadership-photo--munkhchuluun', splitName: true },
  { name: 'Boldbayar Purevdorj', nameKey: 'leadershipNameBoldbayarPurevdorj', role: 'Youth Ministry', roleKey: 'leadershipYouthMinistry', image: boldbayarImage, photoClass: 'leadership-photo--boldbayar', splitName: true },
  { name: 'Bayarbayasgalan Dorjgochoo', nameKey: 'leadershipNameBayarbayasgalanDorjgochoo', role: 'Tea Fellowship', roleKey: 'leadershipTeaFellowship', image: bayarbayasgalanImage, photoClass: 'leadership-photo--bayarbayasgalan', splitName: true },
  { name: 'Odtsetseg', nameKey: 'leadershipNameOdtsetseg', role: 'Welcome Ministry', roleKey: 'leadershipWelcomeMinistry', image: odtsetsegImage },
  { name: 'Edward Lee', nameKey: 'leadershipNameEdwardLee', role: 'Young Adult Ministry', roleKey: 'leadershipYoungAdultMinistry', image: edwardLeeImage, photoClass: 'leadership-photo--edward', splitName: true },
];

function LeadershipCard({ person }) {
  const { t } = useLanguage();
  const displayName = person.nameKey ? t(person.nameKey) : person.name;
  const displayRole = person.roleKey ? t(person.roleKey) : person.role;
  const hasEditedPortrait = [tamirImage, munkhErdeneImage, dejidsurenImage, enkhbatBoardImage, temuujinImage, zunbilegImage, tsendAuyshImage, goyotsetsegImage, bolorImage, munkhchuluunImage, boldbayarImage, bayarbayasgalanImage, edwardLeeImage, odtsetsegImage].includes(person.image);

  return (
    <article className="leadership-card">
      <div className={`leadership-photo-frame ${hasEditedPortrait ? 'leadership-photo-frame--edited' : ''}`.trim()}>
        <img
          className={`leadership-photo ${hasEditedPortrait ? 'leadership-photo--edited' : ''} ${person.photoClass || ''}`.trim()}
          src={person.image}
          alt={displayName}
          loading="lazy"
          decoding="async"
        />
      </div>
      <h3>
        {person.splitName
          ? displayName.split(' ').map(namePart => <span className="leadership-name-line" key={namePart}>{namePart}</span>)
          : displayName}
      </h3>
      <p>{displayRole}</p>
    </article>
  );
}

function LeadershipSection({ title, people, slug }) {
  const sectionSlug = slug || title.toLowerCase().replace(/\s+/g, '-');

  return (
    <section className={`leadership-group leadership-group--${sectionSlug}`} aria-labelledby={`leadership-${sectionSlug}`}>
      <header className="leadership-group-heading">
        <span aria-hidden="true" />
        <h2 id={`leadership-${sectionSlug}`}>{title}</h2>
      </header>
      <div className="leadership-grid">
        {people.map(person => <LeadershipCard key={`${title}-${person.name}`} person={person} />)}
      </div>
    </section>
  );
}

function AboutUs() {
  const { t } = useLanguage();

  return (
    <main id="about-us" className="leadership-page">
      <section className="leadership-hero" aria-labelledby="about-us-title">
        <div className="leadership-shell leadership-hero-content">
          <p className="leadership-eyebrow">Graceland Bible Church</p>
          <h1 id="about-us-title">{t('aboutUs')}</h1>
          <p className="leadership-intro">{t('aboutUsContent')}</p>
        </div>
      </section>

      <div className="leadership-shell leadership-content">
        <LeadershipSection title={t('leadershipBoard')} people={boardMembers} slug="board" />
        <LeadershipSection title={t('leadershipAdministration')} people={administration} slug="administration" />
        <LeadershipSection title={t('leadershipMinistryLeaders')} people={ministryLeaders} slug="ministry-leaders" />
      </div>
    </main>
  );
}

export default AboutUs;
