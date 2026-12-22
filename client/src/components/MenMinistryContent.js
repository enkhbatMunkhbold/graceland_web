import { useLanguage } from '../context/LanguageContext';

const content = {
  mn: [
    'Манай чуулган 2006 онд First Mongolian Christian Church (FMCC) нэрээр байгуулагдахад Абрахам Нөхөрлөл нэртэй эрчүүдийн нөхөрлөл үйл ажиллагаагаа эхлүүлсэн. Тухайн үед гэр бүлтэй эрчүүд энэ нөхөрлөлд, харин залуу эрэгтэй, эмэгтэйчүүд Залуучуудын Нөхөрлөлд хамтдаа хамрагддаг байв. Абрахам Нөхөрлөлийг Отгонбаяр пастор (Оогий пастор) анх удирдсан. 2018–2019 онд Энхтөр хэсэг хугацаанд ахлагчаар үйлчилж, дараа нь Оогий пастор нөхөрлөлийг үргэлжлүүлэн удирдсан.',
    'Оогий пасторын үед манай чуулган Аризона мужид Навахо ард түмний дунд үйлчилдэг христийн пасторууд болон илгээлтийн эзэдтэй хамтран ажиллаж эхэлсэн.',
    '2020 онд Оогий пастор Монгол руу явж, Мөөжиг пастор ирсний дараа Абрахам Нөхөрлөл өргөжин, чуулганы насанд хүрсэн бүх эрчүүдийг хамарсан Эрчүүдийн Үйлчлэл болсон. 2020 оноос эхлэн үйлчлэлийн ахлагч нар цуглааны бүх гишүүдийн хурлаар сонгогддог болсон. Энэ үеэс Эрхэмбат, дараа нь Отгонбаяр (Отгоо) үйлчлэлийн ахлагчаар үйлчилсэн.',
    '2020 болон 2021 онд манай чуулганы эрчүүдийн төлөөлөл Аризона муж дахь Навахо үндэстний нутагт зочилсон. Эдгээр айлчлалын үеэр тэд чуулганыхаа нэрийн өмнөөс монгол гэр бэлэглэсэн.',
    'Зун боломж гарвал хэд хоногоор хамтдаа аялах нь манай үйлчлэлийн уламжлал байв. Бид Нью-Йорк хот, Вашингтон Ди Си, Аризона муж дахь Навахо үндэстний нутаг зэрэг газраар аялж байлаа. Хамгийн сүүлд 2022 оны зун Айдахо муж руу аялж, Йеллоустоун үндэсний цэцэрлэгт хүрээлэнд зочилсон.',
    '2025 оноос Graceland Bible Church (хуучнаар FMCC) чуулганы Эрчүүдийн Үйлчлэлийг Энхбат ахалж байна. Бид сар бүр нэг удаа цуглаж, хоол, цай, кофегоо хуваалцангаа Библиэс хамтдаа суралцдаг. Гэр бүлдээ, ажил дээрээ, чуулгандаа Христийг дагаж амьдрах талаар ярилцаж, амьдралын туршлагаасаа хуваалцан, итгэлээрээ өсөхөд бие биеэ урамшуулдаг.',
    'Бид 2027 оны зун хамтын аяллын уламжлалаа сэргээхээр төлөвлөж байна. Чуулганыхаа насанд хүрсэн бүх эрчүүдийг сар бүрийн уулзалтад урьж байна.',
  ],
  en: [
    'When our church was founded in 2006 as First Mongolian Christian Church (FMCC), its men’s fellowship began under the name Abraham Fellowship. In those early years, married men gathered in the Abraham Fellowship, while young men and women met together in the Youth Fellowship. Pastor Otgonbayar, known as Pastor Oogii, was the fellowship’s first leader. Enkhtur led the group for a time during 2018–2019, after which Pastor Oogii resumed leading it.',
    'During Pastor Oogii’s time at the church, we began working with Christian pastors and missionaries serving the Navajo people in Arizona.',
    'In 2020, after Pastor Oogii left for Mongolia and Pastor Mooji arrived, the Abraham Fellowship expanded to include all adult men in the church and became the Men’s Ministry. Since 2020, ministry leaders have been elected at meetings of the full church membership. Erkhembat served as ministry leader during this period, followed by Otgonbayar, known as Otgoo.',
    'In 2020 and 2021, men from our church visited the Navajo Nation in Arizona as representatives of the congregation. During those visits, they presented a traditional Mongolian ger as a gift on behalf of the church.',
    'Whenever possible, we set aside a few days in the summer to travel together. Over the years, our trips have taken us to New York City, Washington, D.C., and the Navajo Nation in Arizona. On our most recent trip, in the summer of 2022, we traveled to Idaho and visited Yellowstone National Park.',
    'Since 2025, Enkhbat has led the Men’s Ministry at Graceland Bible Church (formerly FMCC). We gather once a month to share food, coffee, and tea and study Scripture together. We talk about what it means to follow Christ at home, at work, and in the church. We share our experiences and encourage one another as we grow in our faith.',
    'We’re planning to resume our summer trips in 2027. All adult men in our church are welcome to join us at our monthly gatherings.',
  ],
};

const sections = [
  { image: '/images/ministries/men/fathers-fellowship.jpg', imageWidth: 218.9, paragraphs: [0] },
  { image: '/images/ministries/men/navajo-partnership.jpg', imageWidth: 218.9, paragraphs: [1, 2] },
  { image: '/images/ministries/men/navajo-visit.jpg', imageWidth: 236.5, paragraphs: [3, 4] },
  { image: '/images/ministries/men/mens-ministry-gathering.jpg', imageWidth: 228.8, paragraphs: [5, 6] },
];

function MenMinistryContent() {
  const { language } = useLanguage();
  const paragraphs = content[language] || content.en;
  const alt = language === 'mn' ? 'Эрчүүдийн үйлчлэлийн зураг' : "Men’s Ministry";

  return (
    <article className="ministry-imported-content men-ministry-article">
      {sections.map(section => (
        <section
          className="men-ministry-article-section"
          style={{ '--men-ministry-image-width': `${section.imageWidth}px` }}
          key={section.image}
        >
          <img
            className="men-ministry-article-image"
            src={section.image}
            alt={alt}
            loading="lazy"
            decoding="async"
          />
          {section.paragraphs.map(index => (
            <p key={paragraphs[index]}>{paragraphs[index]}</p>
          ))}
        </section>
      ))}
    </article>
  );
}

export default MenMinistryContent;
