import { useLanguage } from '../context/LanguageContext';
import '../styling/about.css';

const content = {
  en: {
    title: 'About Graceland Bible Church',
    intro: 'Graceland Bible Church is a welcoming Mongolian church community in Oakland, California, centered on Jesus, Scripture, and life together.',
    worshipTitle: 'Worship with us',
    worship: 'We gather every Sunday at 3:30 PM to worship, pray, study God’s Word, and encourage one another. Everyone is welcome.',
    communityTitle: 'Life together',
    community: 'Our church serves children, youth, young adults, women, men, and families through ministries that help people grow in faith and build meaningful relationships.',
    purposeTitle: 'Our purpose',
    purpose: 'We seek to know Jesus, grow through the Bible, care for one another, and share God’s grace with our neighbors and the wider world.',
  },
  mn: {
    title: 'Ивээлт Нутаг Цуглааны тухай',
    intro: 'Ивээлт Нутаг Цуглаан нь Калифорни мужийн Оакланд хотод үйл ажиллагаа явуулдаг, Есүс Христ, Бурханы Үг болон хамтын амьдралыг эрхэмлэдэг Монгол чуулган юм.',
    worshipTitle: 'Хамтдаа мөргөцгөөе',
    worship: 'Бид Ням гараг бүрийн 15:30 цагт Бурханыг магтан хүндэтгэж, залбирч, Үгийг нь судлан, бие биеэ урамшуулахаар цугладаг. Хүн бүрийг урьж байна.',
    communityTitle: 'Хамтын амьдрал',
    community: 'Манай цуглаан хүүхэд, өсвөр үе, залуучууд, эмэгтэйчүүд, эрэгтэйчүүд болон гэр бүлүүдэд зориулсан үйлчлэлээр дамжуулан итгэлээр өсөж, дотно харилцаа тогтооход нь тусалдаг.',
    purposeTitle: 'Бидний зорилго',
    purpose: 'Бид Есүсийг таньж мэдэх, Библиэр дамжуулан өсөх, бие биедээ санаа тавих, Бурханы нигүүлслийг ойр дотныхон болон дэлхий дахинд хуваалцахыг зорьдог.',
  },
};

function AboutChurch() {
  const { language } = useLanguage();
  const church = content[language] || content.en;

  return (
    <main id="about-church" className="about-section">
      <article className="history-document" lang={language === 'mn' ? 'mn' : 'en'}>
        <h1>{church.title}</h1>
        <p>{church.intro}</p>
        <section className="history-section">
          <h2>{church.worshipTitle}</h2>
          <p>{church.worship}</p>
        </section>
        <section className="history-section">
          <h2>{church.communityTitle}</h2>
          <p>{church.community}</p>
        </section>
        <section className="history-section">
          <h2>{church.purposeTitle}</h2>
          <p>{church.purpose}</p>
        </section>
      </article>
    </main>
  );
}

export default AboutChurch;
