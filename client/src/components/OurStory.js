import history1 from '../assets/church-history/history-1.jpg';
import history2 from '../assets/church-history/history-2.jpg';
import history3 from '../assets/church-history/history-3.jpg';
import history4 from '../assets/church-history/history-4.jpg';
import history5 from '../assets/church-history/history-5.jpg';
import history6 from '../assets/church-history/history-6.jpg';
import history7 from '../assets/church-history/history-7.jpg';
import history8 from '../assets/church-history/history-8.jpg';
import history9 from '../assets/church-history/history-9.jpg';
import { useLanguage } from '../context/LanguageContext';
import '../styling/about.css';

const stories = {
  mn: {
    title: 'Ивээлт Нутаг Цуглааны түүх',
    introduction: {
      image: history1,
      alt: '2003 онд First Korean Christian Church-д цуглаж байсан анхны монголчууд',
      text: 'Ивээлт Нутаг Цуглаан (Graceland Bible Church) Калифорни мужийн Оакланд хотод монголчууд эх хэлээрээ Бурханы Үгийг судалж, хамтдаа залбирч, магтаал өргөх хүсэлтэй байснаас эхтэй. Анх орчуулгаар номлол сонсдог байсан цөөн хүний нөхөрлөл Библи судлах бүлэг болон өргөжиж, 2006 оны 3 дугаар сарын 19-нд First Mongolian Christian Church (FMCC) нэрээр албан ёсоор цуглаж эхэлсэн юм.',
    },
    sections: [
      {
        title: 'Монгол хэлээр цуглаж эхэлсэн нь',
        paragraphs: [
          {
            image: history2,
            alt: 'Чихэвчээр монгол орчуулгатай номлол сонсож буй хүмүүс',
            text: '2003 оны 2 дугаар сард Л. Отгонбаяр Оакланд дахь First Korean Christian Church-д явж эхэлжээ. Тэнд цугладаг монголчуудын тоо удалгүй хорь орчим болж, Л. Отгонбаяр солонгос хэлээр заасан солонгос пасторын номлолыг бусдадаа орчуулж өгдөг байв. Тэд эх хэлээрээ Библи судалж, Бурханд магтаал өргөхийг хүсэж, 2005 оны 5 дугаар сарын 22-ноос бямба гараг бүр эсийн бүлгээр цуглаж эхэлсэн юм. Анхны пастор Л. Отгонбаярын дурссанаар, тэр үед тэдэнд ганц магтаалын ном, цөөн Библи байсан ч Бурханыг таньж мэдэх, Түүнд үйлчлэх хүсэл тэмүүллээр бүгд дүүрэн байжээ.',
          },
          {
            image: history3,
            alt: '2006 оны 3 дугаар сарын 19-ний анхны албан ёсны монгол цуглаан',
            text: 'Эсийн бүлгийнхэн удирдах зөвлөлөө байгуулж, Л. Отгонбаярыг ахлагчаар, О. Отгонбаатарыг зөвлөлийн даргаар сонгов. Тэд First Christian Church-ээс байр түрээслэн засварлаж, 2006 оны 3 дугаар сарын 19-нд албан ёсны цуглаанаа эхлүүлсэн. Анх цуглаж байсан First Korean Christian Church болон байр түрээслүүлсэн First Christian Church-ийн нэрээс санаа авч, шинэ цуглаанаа First Mongolian Christian Church хэмээн нэрлэжээ. Тэр үед долоо, найман гэр бүл болон бусад итгэгчид нийлсэн гуч гаруй монголчууд цугладаг байв.',
          },
        ],
      },
      {
        title: 'Залбирал, нөхөрлөл, үйлчлэл',
        paragraphs: [
          {
            image: history4,
            alt: 'Монгол цуглааны анхны магтаалын баг',
            text: 'Эсийн бүлгийн үеэс магтаал бэлтгэж байсан залуучууд ням гаргийн үйл ажиллагаанд магтаалын багаараа үргэлжлүүлэн үйлчилжээ. Цуглаан баасан гараг бүр шөнийн залбирал хийж, лхагва гараг бүр Оакланд болон Сан Франциско хотод эсийн бүлгээр цугладаг байв. Оролцогчдын тоо эхний жилүүдэд 40–50 хүрч, гуч орчим итгэгч тогтмол хамрагддаг байжээ.',
          },
          {
            image: history5,
            alt: 'Эрдэм монгол хэлний сургууль',
            text: 'Цуглаан нутагшин суурьшиж байсан монголчууддаа өдөр тутмын хэрэгцээнд нь ч тусалдаг байв. Шинээр ирсэн хүмүүсийг нисэх буудлаас тосох, англи хэл заах, ажил олоход нь зуучлах, эрүүл мэндийн үйлчилгээ авахад нь чиглүүлэх зэргээр бие биедээ дэм болжбайлаа. 2007 онд Б. Мөнхдэлгэрийн гэр бүлийн санаачилга, оролцоотойгоор монгол хэлний «Эрдэм» сургууль үйл ажиллагаагаа эхлүүлсэн.',
          },
          {
            image: history6,
            alt: 'Цуглааны ширээний теннисний тэмцээн',
            text: 'Эхний жилүүдэд хүүхдийн анги, өсвөр насныхны үйлчлэл, залуучуудын болон эмэгтэйчүүдийн нөхөрлөл, эрчүүдийн «Абрахам» нөхөрлөл үйл ажиллагаагаа явуулж байв. Ням гаргийн цуглааны дараа волейбол тоглох, хамтдаа аялалд гарах, тэмцээн зохион байгуулах нь цуглааны ахан дүүсийн нөхөрлөлийн нэг хэсэг болжээ.',
          },
        ],
      },
      {
        title: 'Америк дахь монгол цуглаануудын хамтын үйлчлэл',
        paragraphs: [
          {
            image: history7,
            alt: 'Америк дахь монгол цуглаануудын пасторууд',
            text: '2009 онд цуглаан гурван жилийн ойгоо тохиолдуулан Америк дахь монгол цуглаануудыг урьж, нэгдсэн цуглаан зохион байгуулжээ. Хүрэлцэн ирсэн пасторууд цаашид жил бүр хамтдаа цуглахаар ярилцсан нь Америк дахь Монгол цуглаануудын нэгдсэн цуглааны эхлэл болсон юм.',
          },
          { text: '2011 онд цуглааны залуучууд бусад хотын залуустай танилцаж, бие биеэсээ суралцан, залуучуудын нөхөрлөлөө хөгжүүлэх зорилгоор анхны Залуучуудын нэгдсэн чуулганыг зохион байгуулсан. Манай цуглаан 2012, 2016 онд чуулганыг дахин зохион байгуулж, улмаар цуглаанууд ээлжлэн хариуцдаг уламжлал тогтжээ.' },
          { text: 'Библийн сургалт ч энэ үед өргөжив. 2012 онд англи хэлээр CLD хөтөлбөр эхэлж, 2014 онд зургаан суралцагч бакалаврын зэрэгтэй төгсжээ. Хожим пастор А. Золбоогийн удирдсан Advance Библийн сургуульд пастор Б. Мөнх-Эрдэнэ багшилж, тус сургууль олон улсаас суралцагчид хамрагддаг болтлоо өргөжсөн байна.' },
        ],
      },
      {
        title: 'Ивээлт Нутаг Цуглаан болсон нь',
        paragraphs: [
          {
            image: history8,
            alt: 'Пастор Л. Отгонбаярыг үдэж буй цуглаан',
            text: 'Оогий асторын дурссанаар, цуглаан Библийг үйл ажиллагааныхаа үндэс болгож, сургалт, сайн үйлс, илгээлтийн ажлаа хөгжүүлэх зорилгоор 2017 оноос Southern Baptist урсгалд нэгдсэн. Энэ өөрчлөлтийн явцад цуглаан Graceland Bible Church буюу Ивээлт Нутаг Цуглаан нэртэй болжээ.',
          },
          {
            image: history9,
            alt: 'Пастор Б. Мөнх-Эрдэнэ болон пастор Л. Отгонбаяр',
            text: 'Анхны пастор 2009 онд пасторын томилгоо авч, 2020 оны 9 дүгээр сар хүртэл үйлчилсэн. 2020 онд удирдах зөвлөлөөр хэлэлцэж, бүх итгэгчдийн хурлаар пастор Б. Мөнх-Эрдэнийг урьж үйлчлүүлэхээр шийдвэрлэснээр пасторын үйлчлэл шилжсэн. Анхны пастор Л. Отгонбаяр мөн оны 9 дүгээр сард Монголд очиж, тэнд үйлчлэлээ үргэлжлүүлжээ.',
          },
          { text: 'Цуглааны эхэн үед залуучууд магтаалын багт дуулж, хүүхэд, өсвөр насныханд зааж, нөхөрлөл удирдан үйлчилж сурчээ. Анхны пастор тэдний олонх нь өнөөдөр Монгол, Америкт Эзэнд итгэмжтэй үйлчилж байгаад талархдаг. Тэрээр эхнээс нь хамт үйлчилсэн гэр бүл, ахан дүүсээ дурсан, өнөөгийн цуглааныхныг пасторынхаа алсын хараанд нэгдэж, бие биеэ дэмжин үйлчлэхийг уриалсан юм.' },
        ],
      },
    ],
  },
  en: {
    title: 'The History of Graceland Bible Church',
    introduction: {
      image: history1,
      alt: 'The first Mongolians gathering at First Korean Christian Church in 2003',
      text: "Graceland Bible Church began in Oakland, California, with Mongolians who wanted to study God’s Word, pray together, and worship in their own language. What began as a small fellowship listening to sermons through an interpreter grew into a Bible study group. On March 19, 2006, it officially began meeting as First Mongolian Christian Church (FMCC).",
    },
    sections: [
      {
        title: 'The First Mongolian-Language Gatherings',
        paragraphs: [
          { image: history2, alt: 'Listening to a sermon translated into Mongolian through headsets', text: "In February 2003, L. Otgonbayar began attending First Korean Christian Church in Oakland. Before long, about twenty Mongolians were attending, and he interpreted the Korean pastor’s sermons for them. Wanting to study the Bible and worship God in their own language, they began meeting as a small group every Saturday on May 22, 2005. As founding pastor L. Otgonbayar recalls, they had only one hymnal and a few Bibles, yet everyone was filled with a desire to know God and serve Him." },
          { image: history3, alt: 'The first official Mongolian church service on March 19, 2006', text: 'The small group formed a governing council, electing L. Otgonbayar as leader and O. Otgonbaatar as council chair. They rented and renovated space from First Christian Church and held their first official service on March 19, 2006. Inspired by the names of First Korean Christian Church, where they first gathered, and First Christian Church, which rented them space, they named the new congregation First Mongolian Christian Church. At that time, more than thirty Mongolians attended, including seven or eight families and other believers.' },
        ],
      },
      {
        title: 'Prayer, Fellowship, and Service',
        paragraphs: [
          { image: history4, alt: 'The first Mongolian church worship team', text: 'The young people who had prepared worship during the small-group period continued serving as the worship team in Sunday services. The church held Friday night prayer meetings and Wednesday small groups in Oakland and San Francisco. Attendance reached 40–50 in the early years, with about thirty believers participating regularly.' },
          { image: history5, alt: 'Students and teachers at Erdem Mongolian-language school', text: 'The church also helped Mongolians settling in the area with everyday needs. Members picked up newcomers from the airport, taught English, helped people find jobs, and guided them in accessing healthcare. In 2007, through the initiative and participation of B. Munkhdelger and family, the Mongolian-language Erdem school began operating.' },
          { image: history6, alt: 'Church members participating in a table tennis tournament', text: 'In the early years, the church operated children’s classes, teen ministry, fellowships for young people and women, and the men’s Abraham Fellowship. Playing volleyball after Sunday services, traveling together, and organizing competitions became part of the fellowship among church members.' },
        ],
      },
      {
        title: 'Shared Ministry Among Mongolian Churches in the United States',
        paragraphs: [
          { image: history7, alt: 'Pastors from Mongolian churches in the United States', text: 'In 2009, the church marked its third anniversary by inviting Mongolian churches across the United States to a joint service. The visiting pastors discussed gathering together every year, which became the beginning of the united gathering of Mongolian churches in the United States.' },
          { text: 'In 2011, the church’s young people organized the first Joint Youth Conference to meet young people from other cities, learn from one another, and strengthen their youth fellowships. Our church hosted the conference again in 2012 and 2016, and a tradition developed in which churches took turns organizing it.' },
          { text: 'Biblical education also expanded during this period. An English-language CLD program began in 2012, and six students graduated with bachelor’s degrees in 2014. Later, Pastor B. Munkh-Erdene taught at Advance Bible School, led by Pastor A. Zolboo, which grew to include students from many countries.' },
        ],
      },
      {
        title: 'Becoming Graceland Bible Church',
        paragraphs: [
          { image: history8, alt: 'The congregation bidding farewell to Pastor L. Otgonbayar', text: 'As Pastor Otgonbayar recalls, the church joined the Southern Baptist denomination in 2017 to make the Bible the foundation of its work and develop its teaching, good works, and missions. During this transition, the congregation became Graceland Bible Church, or Ивээлт Нутаг Цуглаан.' },
          { image: history9, alt: 'Pastor B. Munkh-Erdene and Pastor L. Otgonbayar', text: 'The founding pastor was formally appointed in 2009 and served until September 2020. That year, after discussion by the governing council and a meeting of all believers, the church decided to invite Pastor B. Munkh-Erdene to serve, transferring the pastoral ministry. Founding pastor L. Otgonbayar went to Mongolia that September and continued his ministry there.' },
          { text: 'In the church’s early years, young people learned to serve by singing on the worship team, teaching children and teens, and leading fellowship groups. The founding pastor is grateful that many of them continue to serve the Lord faithfully in Mongolia and the United States. Remembering the families and fellow believers who served alongside him from the beginning, he encouraged today’s congregation to unite around their pastor’s vision and support one another in service.' },
        ],
      },
    ],
  },
};

function HistoryParagraph({ paragraph }) {
  return (
    <p>
      {paragraph.image && (
        <img
          className="history-image"
          src={paragraph.image}
          alt={paragraph.alt}
          loading="lazy"
          decoding="async"
        />
      )}
      {paragraph.text}
    </p>
  );
}

function OurStory() {
  const { language } = useLanguage();
  const story = stories[language] || stories.en;

  return (
    <main id="our-story" className="about-section">
      <article className="history-document" lang={language === 'mn' ? 'mn' : 'en'}>
        <h1>{story.title}</h1>
        <HistoryParagraph paragraph={story.introduction} />
        {story.sections.map(section => (
          <section className="history-section" key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph, index) => (
              <HistoryParagraph key={`${section.title}-${index}`} paragraph={paragraph} />
            ))}
          </section>
        ))}
      </article>
    </main>
  );
}

export default OurStory;
