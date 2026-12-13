import history1 from '../assets/church-history/history-1.jpg';
import history2 from '../assets/church-history/history-2.jpg';
import history3 from '../assets/church-history/history-3.jpg';
import history4 from '../assets/church-history/history-4.jpg';
import history5 from '../assets/church-history/history-5.jpg';
import history6 from '../assets/church-history/history-6.jpg';
import { useLanguage } from '../context/LanguageContext';
import '../styling/about.css';

function HistoryImage({ src, alt }) {
  return <img className="history-image" src={src} alt={alt} />;
}

function OurStory() {
  const { language } = useLanguage();

  if (language === 'mn') {
    return (
      <section id="our-story" className="about-section">
        <article className="history-document" lang="mn">
          <h1>Ивээлт Нутаг Цуглааны түүх</h1>

          <p>
            <HistoryImage src={history1} alt="Ивээлт Нутаг Цуглааны түүхэн зураг" />
            Ивээлт Нутаг Цуглаан (Graceland Bible Church) Калифорни мужийн Оакланд хотод монголчууд эх хэлээрээ Бурханы Үгийг судалж, хамтдаа залбирч, магтаал өргөх хүсэлтэй байснаас эхтэй. Анх орчуулгаар номлол сонсдог байсан цөөн хүний нөхөрлөл Библи судлах бүлэг болон өргөжиж, 2006 оны 3 дугаар сарын 19-нд <strong>First Mongolian Christian Church (FMCC)</strong> нэрээр албан ёсоор цуглаж эхэлсэн юм.
          </p>

          <h2>Монгол хэлээр цуглаж эхэлсэн нь</h2>
          <p>
            <HistoryImage src={history2} alt="Монгол хэлээр цуглаж эхэлсэн үеийн түүхэн зураг" />
            2003 оны 2 дугаар сард Л. Отгонбаяр Оакланд дахь First Korean Christian Church-д явж эхэлжээ. Тэнд цугладаг монголчуудын тоо удалгүй хорь орчим болж, Л. Отгонбаяр солонгос хэлээр заасан солонгос пасторын номлолыг бусдадаа орчуулж өгдөг байв. Тэд эх хэлээрээ Библи судалж, Бурханд магтаал өргөхийг хүсэж, 2005 оны 5 дугаар сарын 22-ноос бямба гараг бүр эсийн бүлгээр цуглаж эхэлсэн юм. Анхны пастор Л. Отгонбаярын дурссанаар, тэр үед тэдэнд ганц магтаалын ном, цөөн Библи байсан ч Бурханыг таньж мэдэх, Түүнд үйлчлэх хүсэл тэмүүллээр бүгд дүүрэн байжээ.
          </p>
          <p>
            <HistoryImage src={history3} alt="Анхны цуглааны түүхэн зураг" />
            Эсийн бүлгийнхэн удирдах зөвлөлөө байгуулж, Л. Отгонбаярыг ахлагчаар, О. Отгонбаатарыг зөвлөлийн даргаар сонгов. Тэд First Christian Church-ээс байр түрээслэн засварлаж, 2006 оны 3 дугаар сарын 19-нд албан ёсны цуглаанаа эхлүүлсэн. Анх цуглаж байсан First Korean Christian Church болон байр түрээслүүлсэн First Christian Church-ийн нэрээс санаа авч, шинэ цуглаанаа <strong>First Mongolian Christian Church</strong> хэмээн нэрлэжээ. Тэр үед долоо, найман гэр бүл болон бусад итгэгчид нийлсэн гуч гаруй монголчууд цугладаг байв.
          </p>

          <h2>Залбирал, нөхөрлөл, үйлчлэл</h2>
          <p>
            <HistoryImage src={history4} alt="Цуглааны залбирал, нөхөрлөлийн түүхэн зураг" />
            Эсийн бүлгийн үеэс магтаал бэлтгэж байсан залуучууд ням гаргийн үйл ажиллагаанд магтаалын багаараа үргэлжлүүлэн үйлчилжээ. Цуглаан баасан гараг бүр шөнийн залбирал хийж, лхагва гараг бүр Оакланд болон Сан Франциско хотод эсийн бүлгээр цугладаг байв. Оролцогчдын тоо эхний жилүүдэд 40–50 хүрч, гуч орчим итгэгч тогтмол хамрагддаг байжээ.
          </p>
          <p>
            <HistoryImage src={history5} alt="Цуглааны олон нийтэд үйлчилж байсан түүхэн зураг" />
            Цуглаан нутагшин суурьшиж байсан монголчууддаа өдөр тутмын хэрэгцээнд нь ч тусалдаг байв. Шинээр ирсэн хүмүүсийг нисэх буудлаас тосох, англи хэл заах, ажил олоход нь зуучлах, эрүүл мэндийн үйлчилгээ авахад нь чиглүүлэх зэргээр бие биедээ дэм болж байлаа. 2007 онд Б. Мөнхдэлгэрийн гэр бүлийн санаачилга, оролцоотойгоор монгол хэлний <strong>«Эрдэм» сургууль</strong> үйл ажиллагаагаа эхлүүлсэн.
          </p>
          <p>
            <HistoryImage src={history6} alt="Цуглааны хүүхэд, залуучуудын түүхэн зураг" />
            Эхний жилүүдэд хүүхдийн анги, өсвөр насныхны үйлчлэл, залуучуудын болон эмэгтэйчүүдийн нөхөрлөл, эрчүүдийн <strong>«Абрахам» нөхөрлөл</strong> үйл ажиллагаагаа явуулж байв. Ням гаргийн цуглааны дараа волейбол тоглох, хамтдаа аялалд гарах, тэмцээн зохион байгуулах нь цуглааны ахан дүүсийн нөхөрлөлийн нэг хэсэг болжээ.
          </p>

          <h2>Америк дахь монгол цуглаануудын хамтын үйлчлэл</h2>
          <p>2009 онд цуглаан гурван жилийн ойгоо тохиолдуулан Америк дахь монгол цуглаануудыг урьж, нэгдсэн цуглаан зохион байгуулжээ. Хүрэлцэн ирсэн пасторууд цаашид жил бүр хамтдаа цуглахаар ярилцсан нь Америк дахь Монгол цуглаануудын нэгдсэн цуглааны эхлэл болсон юм.</p>
          <p>2011 онд цуглааны залуучууд бусад хотын залуустай танилцаж, бие биеэсээ суралцан, залуучуудын нөхөрлөлөө хөгжүүлэх зорилгоор анхны Залуучуудын нэгдсэн чуулганыг зохион байгуулсан. Манай цуглаан 2012, 2016 онд чуулганыг дахин зохион байгуулж, улмаар цуглаанууд ээлжлэн хариуцдаг уламжлал тогтжээ.</p>
          <p>Библийн сургалт ч энэ үед өргөжив. 2012 онд англи хэлээр CLD хөтөлбөр эхэлж, 2014 онд зургаан суралцагч бакалаврын зэрэгтэй төгсжээ. Хожим пастор А. Золбоогийн удирдсан Advance Библийн сургуульд пастор Б. Мөнх-Эрдэнэ багшилж, тус сургууль олон улсаас суралцагчид хамрагддаг болтлоо өргөжсөн байна.</p>

          <h2>Ивээлт Нутаг Цуглаан болсон нь</h2>
          <p>Оогий асторын дурссанаар, цуглаан Библийг үйл ажиллагааныхаа үндэс болгож, сургалт, сайн үйлс, илгээлтийн ажлаа хөгжүүлэх зорилгоор 2017 оноос Southern Baptist урсгалд нэгдсэн. Энэ өөрчлөлтийн явцад цуглаан Graceland Bible Church буюу Ивээлт Нутаг Цуглаан нэртэй болжээ.</p>
          <p>Анхны пастор 2009 онд пасторын томилгоо авч, 2020 оны 9 дүгээр сар хүртэл үйлчилсэн. 2020 онд удирдах зөвлөлөөр хэлэлцэж, бүх итгэгчдийн хурлаар пастор Б. Мөнх-Эрдэнийг урьж үйлчлүүлэхээр шийдвэрлэснээр пасторын үйлчлэл шилжсэн. Анхны пастор Л. Отгонбаяр мөн оны 9 дүгээр сард Монголд очиж, тэнд үйлчлэлээ үргэлжлүүлжээ.</p>
          <p>Цуглааны эхэн үед залуучууд магтаалын багт дуулж, хүүхэд, өсвөр насныханд зааж, нөхөрлөл удирдан үйлчилж сурчээ. Анхны пастор тэдний олонх нь өнөөдөр Монгол, Америкт Эзэнд итгэмжтэй үйлчилж байгаад талархдаг. Тэрээр эхнээс нь хамт үйлчилсэн гэр бүл, ахан дүүсээ дурсан, өнөөгийн цуглааныхныг пасторынхаа алсын хараанд нэгдэж, бие биеэ дэмжин үйлчлэхийг уриалсан юм.</p>
        </article>
      </section>
    );
  }

  return (
    <section id="our-story" className="about-section">
      <article className="history-document" lang="en">
        <h1>The History of Graceland Bible Church</h1>

        <p>
          <HistoryImage src={history1} alt="The first Mongolians gathering at First Korean Christian Church in 2003" />
          Graceland Bible Church began in Oakland, California, with a group of Mongolians who wanted to study God’s Word, pray together, and worship in their own language. What began as a small fellowship whose members listened to sermons through an interpreter grew into a Bible study group. On March 19, 2006, the group held its first official service as <strong>First Mongolian Christian Church (FMCC)</strong>.
        </p>

        <h2>The First Mongolian-Language Gatherings</h2>
        <p>
          <HistoryImage src={history2} alt="Listening to a sermon translated into Mongolian through headsets" />
          In February 2003, L. Otgonbayar began attending First Korean Christian Church in Oakland. Before long, about twenty Mongolians were attending, and Otgonbayar interpreted the Korean pastor’s sermons into Mongolian for them. Eager to study the Bible and worship God in their own language, they began meeting as a small group on Saturdays, starting May 22, 2005. As founding pastor L. Otgonbayar recalls, they had only one hymnal and a few Bibles, yet everyone was eager to know God and serve Him.
        </p>
        <p>
          <HistoryImage src={history3} alt="The first official Mongolian church service on March 19, 2006" />
          The group formed a church council, electing L. Otgonbayar as its leader and O. Otgonbaatar as council chair. They rented space from First Christian Church, renovated it, and held their first official service on March 19, 2006. Drawing inspiration from the names of First Korean Christian Church, where they had first gathered, and First Christian Church, which rented them space, they named the new congregation <strong>First Mongolian Christian Church</strong>. At the time, more than thirty Mongolian believers attended, including seven or eight families.
        </p>

        <h2>Prayer, Fellowship, and Service</h2>
        <p>
          <HistoryImage src={history4} alt="The first Mongolian church worship team" />
          The young people who had led worship during the small group meetings continued to serve as the worship team at Sunday services. The church held Friday night prayer meetings and Wednesday small group meetings in Oakland and San Francisco. In the early years, attendance reached forty to fifty people, with about thirty attending regularly.
        </p>
        <p>
          <HistoryImage src={history5} alt="Students and teachers at Erdem Mongolian-language school" />
          The church also helped Mongolians who were settling in the area. Members picked up newcomers from the airport, taught English, helped people find jobs, and showed them how to access healthcare. In 2007, B. Munkhdelger and family helped establish <strong>Erdem</strong>, a Mongolian-language school.
        </p>
        <p>
          <HistoryImage src={history6} alt="Church members taking part in a table tennis tournament" />
          In its early years, the church offered children’s classes, a ministry for teens, fellowships for young people and women, and a men’s group called the <strong>Abraham Fellowship</strong>. Playing volleyball after Sunday services, taking trips together, and organizing tournaments became part of the congregation’s life together.
        </p>

        <h2>Ministry Among Mongolian Churches in the United States</h2>
        <p>In 2009, the church celebrated its third anniversary by inviting other Mongolian churches in the United States to a joint service. The visiting pastors discussed getting together every year, laying the foundation for what became an annual gathering of Mongolian churches in the United States.</p>
        <p>In 2011, the church’s young people organized the first <strong>Joint Youth Conference</strong> so they could meet young people from other cities, learn from one another, and strengthen their youth fellowships. The church hosted the conference again in 2012 and 2016. Over time, the participating churches established a tradition of taking turns hosting it.</p>
        <p>Biblical education also expanded during this period. An English-language CLD program began in 2012, and six students graduated with bachelor’s degrees in 2014. Later, Pastor B. Munkh-Erdene taught at <strong>Advance Bible School</strong>, which was led by Pastor A. Zolboo and grew to serve students from several countries.</p>

        <h2>Becoming Graceland Bible Church</h2>
        <p>As Pastor Otgonbayar recalls, the church joined the Southern Baptist denomination in 2017 with the aim of grounding its ministry in the Bible and expanding its teaching, community service, and missions work. During this period of change, the congregation took the name <strong>Graceland Bible Church</strong>, known in Mongolian as <strong>Ивээлт Нутаг Цуглаан</strong>.</p>
        <p>Pastor Otgonbayar was formally appointed as pastor in 2009 and served until September 2020. That year, after discussion by the church council, the congregation met and decided to invite Pastor B. Munkh-Erdene to serve as its next pastor. Pastor Otgonbayar left for Mongolia that September and continued his ministry there.</p>
        <p>In the church’s early years, young people learned to serve by singing on the worship team, teaching children and teens, and leading fellowship groups. Pastor Otgonbayar is grateful that many of them continue to serve the Lord faithfully in Mongolia and the United States. Remembering the families and fellow believers who served alongside him from the beginning, he encouraged the congregation today to unite around their pastor’s vision and support one another as they serve.</p>
      </article>
    </section>
  );
}

export default OurStory;
