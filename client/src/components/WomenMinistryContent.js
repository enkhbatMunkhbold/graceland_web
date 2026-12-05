import { useLanguage } from '../context/LanguageContext';

const mongolianParagraphs = [
  'Ивээлт Нутаг Цуглааны Эмэгтэйчүүдийн үйлчлэл 2006 онд First Mongolian Christian Church байгуулагдах үеэс эхэлсэн. Анх цуглааны насанд хүрсэн бүх эмэгтэйг хамруулж, Ням гарагийн номлолын дараа эмэгтэйчүүдийн өрөөнд цуглан нөхөрлөдөг байв. Тэд Сара, Ханна, Эстер, Рут зэрэг Библид гардаг эмэгтэйчүүдийн амьдрал, итгэлийн жишээг хамтдаа судалж, «Ханна» залбирлын багаараа залбирдаг байлаа. Мөн бүтэн сайны номлолын дараа цуглааны ахан дүүстээ ээлжлэн хоол хийж үйлчилдэг байв.',
  'Өнөөдөр цуглааны эмэгтэйчүүд сар бүр бие биеийнхээ гэрт ээлжлэн цугларч, Бурханы Үгийг хамтдаа судалдаг. Тэд сурсан зүйлээ өдөр тутмын амьдрал, гэр бүлийн харилцаа, үр хүүхдээ өсгөн хүмүүжүүлэхдээ хэрхэн хэрэгжүүлэх талаар ярилцдаг юм. Уулзалтын үеэр амьдралд тулгарсан бэрхшээл, залбирлын хэрэгцээгээ хуваалцаж, бие биеэ сонсон урамшуулдаг. Мөн гэр бүл, үр хүүхдээ Эзэний хамгаалалтад даатган залбирч, итгэлээрээ өсөхөд нь бие биеэ дэмжих зэргээр хамтдаа Бурханы дотор суралцдаг билээ..',
  'Эмэгтэйчүүд цуглаанаас зохион байгуулдаг аливаа үйл ажиллагаанд манлайлан оролцож, ялангуяа хандив босгох ажилд идэвх санаачилгатай үйлчилдэг. Тухайлбал, цуглааны 20 жилийн ойд зориулж Бэй Ареагийн наадмын үеэр хуушуур хийж зарсан. Мөн хуучин эд зүйлсийн худалдаа (Garage Sale) зохион байгуулж, хуушуур хийж борлуулан хандив босгосон. Түүнчлэн «Шар шувуу» хуримтлалын аянаар хүн бүр дор бүрнээ хандив цуглуулж, ойн бэлтгэлд хувь нэмрээ оруулжээ.',
  'Эмэгтэйчүүдийн Үйлчлэлийг 2008–2017 онуудад Ариунаа, 2017–2024 онуудад Дэжээ ахалж байсан бөгөөд 2024 оноос хойш Гоёцэцэг ахалж байна.',
];

const englishParagraphs = [
  'The Women’s Ministry of Graceland Bible Church began in 2006, when the church was founded as First Mongolian Christian Church. In its early years, the ministry brought together adult women of all ages. They gathered in the women’s room for fellowship after the Sunday sermon, studied the lives and faith of women in the Bible such as Sarah, Hannah, Esther, and Ruth, and prayed together in a prayer group called “Hannah.” They also took turns preparing and serving meals for the congregation after the Sunday service.',
  'Today, the women meet once a month, taking turns hosting in their homes. They study God’s Word together and talk about how to apply what they learn to everyday life, family relationships, and raising their children. During these gatherings, they share the challenges they face and their prayer requests, listening to and encouraging one another. They pray for the Lord’s protection over their families and children and support one another as they grow in faith.',
  'The women take an active role in church events and often take the lead in fundraising. For the church’s 20th anniversary, they made and sold khuushuur, Mongolian fried meat pastries, at the Bay Area Naadam festival. They also held a garage sale and raised additional funds by making and selling khuushuur. Through the “Owl” fundraising campaign, each woman collected donations and contributed to the anniversary preparations.',
  'Ariunaa led the Women’s Ministry from 2008 to 2017, followed by Dejee from 2017 to 2024. Goyotsetseg has led the ministry since 2024.',
];

const sections = [
  { images: ['/images/ministries/women/womens-fellowship.jpeg'], paragraph: 0 },
  { images: ['/images/ministries/women/monthly-gathering.jpeg'], paragraph: 1 },
  { images: ['/images/ministries/women/community-cooking.jpeg'], paragraph: 2 },
  { images: ['/images/ministries/women/fundraising-service.jpeg'], paragraph: 3 },
];

function WomenMinistryContent() {
  const { language } = useLanguage();
  const paragraphs = language === 'en' ? englishParagraphs : mongolianParagraphs;

  return (
    <article className="ministry-imported-content women-ministry-article" lang={language}>
      {sections.map(section => (
        <section className="women-ministry-article-section" key={section.images[0]}>
          {section.images.map(image => (
            <img
              className="women-ministry-article-image"
              src={image}
              alt={language === 'en' ? 'Women’s Ministry' : 'Эмэгтэйчүүдийн үйлчлэлийн зураг'}
              loading="lazy"
              decoding="async"
              key={image}
            />
          ))}
          <p>{paragraphs[section.paragraph]}</p>
        </section>
      ))}
    </article>
  );
}

export default WomenMinistryContent;
