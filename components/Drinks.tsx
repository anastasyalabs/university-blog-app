'use client';

import {motion} from 'framer-motion';
import {useState} from 'react';
import Image from 'next/image';
import {Leaf, Clock, Thermometer, Sparkles} from 'lucide-react';

interface Drink {
  name: string;
  subtitle: string;
  emoji: string;
  image: string;
  origin: string;
  prepTime: string;
  temp: string;
  caffeineLevel: 'Bez kofeīna' | 'Mazs' | 'Vidējs' | 'Augsts';
  personalNote: string;
  ingredients: string[];
  steps: string[];
  benefits: string[];
  studentTip: string;
  color: {
    bg: string;
    border: string;
    badge: string;
    badgeText: string;
    dot: string;
    tempBg: string;
  };
}

const caffeineColor: Record<Drink['caffeineLevel'], string> = {
  'Bez kofeīna': 'text-brand-600 dark:text-brand-400',
  Mazs: 'text-sky-600 dark:text-sky-400',
  Vidējs: 'text-amber-600 dark:text-amber-400',
  Augsts: 'text-red-600 dark:text-red-400',
};

const drinks: Drink[] = [
  {
    name: 'Zaļā tēja',
    subtitle: 'Green Tea',
    emoji: '🍵',
    image: '/images/drinks/green-tea.jpg',
    origin: 'Ķīna / Japāna',
    prepTime: '3–4 min',
    temp: '70–80°C',
    caffeineLevel: 'Mazs',
    personalNote:
      'Zaļā tēja ir mans ikdienas uzticamais fokusa palīgs. Tā ir bagāta ar L-teanīnu, kas sniedz maigu, ilgstošu enerģiju bez nervu sajūtas, kādu dažreiz rada kafija. Tajā pašā laikā kofeīns tomēr ir klāt — tikai maigākā formā. Zaļā tēja ir arī spēcīgs antioksidants, kas palīdz organismam tikt galā ar brīvajiem radikāļiem un atbalsta imunitāti.',
    ingredients: [
      '1 tējkarote zaļās tējas (vai 1 maisiņš)',
      '200 ml ūdens (70–80°C — nevis verdošs!)',
      'Pēc izvēles: šķēlīte citrona',
      'Pēc izvēles: mazliet medus',
    ],
    steps: [
      'Uzkarsē ūdeni līdz 70–80°C (verdošu atdzesē 2 min).',
      'Ieber tējas lapiņas vai ieliec maisiņu.',
      'Ļauj brūvēties tieši 2–3 min — ne ilgāk.',
      'Izņem lapiņas vai maisiņu.',
      'Pievieno citronu vai medu pēc garšas.',
    ],
    benefits: [
      'L-teanīns + kofeīns = mierīgs, ilgstošs fokuss bez nervozitātes',
      'EGCG antioksidanti aizsargā neironu šūnas',
      'Uzlabo darba atmiņu un reakcijas ātrumu',
      'Pazemina kortizola (stresa hormona) līmeni',
    ],
    studentTip:
      'Ideāla alternatīva kafijai pirms lekcijām — fokuss bez trīces. Var izbrūvēt 2–3 reizes no vienas porcijas lapiņu.',
    color: {
      bg: 'bg-brand-50 dark:bg-brand-900/15',
      border: 'border-brand-200 dark:border-brand-800',
      badge: 'bg-brand-100 dark:bg-brand-900/40',
      badgeText: 'text-brand-700 dark:text-brand-300',
      dot: 'bg-brand-400',
      tempBg: 'bg-brand-100 dark:bg-brand-900/40',
    },
  },
  {
    name: 'Matcha',
    subtitle: 'Ceremonial Grade',
    emoji: '🍃',
    image: '/images/drinks/matcha.jpg',
    origin: 'Japāna',
    prepTime: '5 min',
    temp: '70–75°C',
    caffeineLevel: 'Vidējs',
    personalNote:
      'Matcha man ir vairāk nekā dzēriens — tā ir rituāls. Japāņu kultūra mani vienmēr ir piesaistījusi ar savu precizitāti un uzmanību detaļām, un tieši to jūtu, kad gatavoju matchu: lēnām sijāju pulveri, saputo ar chasen... Šis process nomierina prātu pirms darba. Turklāt matcha satur koncentrētu L-teanīnu un kofeīnu kopā ar hlorofilu — tas ir pilnvērtīgs enerģijas avots, nevis tukšs stimulants.',
    ingredients: [
      '1–2 g matcha pulvera (¾ tējkarote)',
      '30 ml silta ūdens (70°C) pastas sajaukšanai',
      '150 ml silta ūdens vai tvaicēta piena',
      'Pēc izvēles: augu piens (auzas, mandeļu)',
      'Pēc izvēles: mazliet agaves sīrupa',
    ],
    steps: [
      'Izsijā matcha pulveri caur sietu bļodā.',
      'Pielielo 30 ml 70°C ūdens.',
      'Putini ar bambusa putojamkociņu (vai elektroputotāju) līdz paste.',
      'Pievieno pārējo ūdeni vai silto pienu.',
      'Pasniedz nekavējoties.',
    ],
    benefits: [
      '5× vairāk L-teanīna nekā parastā zaļajā tējā',
      'Ilgs, vienmērīgs enerģijas pieaugums (4–6 h)',
      'Hlorofils atbalsta detoksikāciju',
      'Uzlabo garastāvokli un samazina trauksmi',
    ],
    studentTip:
      'Matcha latte pirms rīta programmēšanas sesijas = dabīgs preworkout prātam. Ceremonial grade dārgs, bet labs ieguldījums.',
    color: {
      bg: 'bg-lime-50 dark:bg-lime-900/15',
      border: 'border-lime-200 dark:border-lime-800',
      badge: 'bg-lime-100 dark:bg-lime-900/40',
      badgeText: 'text-lime-700 dark:text-lime-300',
      dot: 'bg-lime-400',
      tempBg: 'bg-lime-100 dark:bg-lime-900/40',
    },
  },
  {
    name: 'OSHEE Vitamīnu dzēriens',
    subtitle: 'Vitamin Water',
    emoji: '💧',
    image: '/images/drinks/oshee.jpg',
    origin: 'Polija',
    prepTime: '0 min',
    temp: 'Dzesēts',
    caffeineLevel: 'Bez kofeīna',
    personalNote:
      'Intensīvas treniņu dienas prasa vairāk nekā parasts ūdens. Kad veicu smagu kardio, ķermenim nepieciešams papildināt elektrolītus un B-grupas vitamīnus, kas zūd svīšanas laikā. OSHEE ir mans praktiskais risinājums — tas ļauj vienlaikus uzturēt ūdens bilanci un nedaudz papildināt kalorijas, kad enerģijas patēriņš ir augsts. Vienkārši, ātri un efektīvi bez liekas cukura slodzes.',
    ingredients: [
      '1 pudele OSHEE Vitamin Water (500 ml)',
      'Satur: B3, B5, B6, B12 vitamīnus',
      'Elektrolīti: magnijs, cinks',
      'Dabīgās aromas, zems cukura saturs',
    ],
    steps: [
      'Atdzesē 30 min ledusskapī pirms lietošanas.',
      'Dzer lēnām — nevis vienā malciņā.',
      'Ideāli der starp kafiju un tēju kā ūdens alternatīva.',
      'Pievieno ledus kubiņus karstā laikā.',
    ],
    benefits: [
      'B vitamīni atbalsta enerģijas metabolismu',
      'Labāka hidratācija nekā parasts ūdens (elektrolīti)',
      'Bez stimulantiem — drošs vakara dzēriens',
      'Labs alternatīvs enerģijas dzērieniem bez kofeīna crash',
    ],
    studentTip:
      'Ideāls starp lekcijām somas kabatā. Daudz veselīgāks par Red Bull vai Monster — bez kofeīna sabrukuma pēcpusdienā.',
    color: {
      bg: 'bg-sky-50 dark:bg-sky-900/15',
      border: 'border-sky-200 dark:border-sky-800',
      badge: 'bg-sky-100 dark:bg-sky-900/40',
      badgeText: 'text-sky-700 dark:text-sky-300',
      dot: 'bg-sky-400',
      tempBg: 'bg-sky-100 dark:bg-sky-900/40',
    },
  },
  {
    name: 'Kumelīšu tēja',
    subtitle: 'Chamomile Tea',
    emoji: '🌼',
    image: '/images/drinks/chamomile.jpg',
    origin: 'Eiropa',
    prepTime: '5–7 min',
    temp: '95–100°C',
    caffeineLevel: 'Bez kofeīna',
    personalNote:
      'Vakars ar kumelīšu tēju ir mazs rituāls, ko sev atļauju it īpaši stresa pilnās dienās pirms sesijas. Tā ir maiga, ziedaini saldena, un es vienmēr pielieku mazliet medu — tad tā kļūst gandrīz kā deserts. Kumelīšu tēja ne tikai nomierina nervu sistēmu un atvieglo aizmigšanu, bet arī palīdz kuņģim: ja ir sasprindzinājums vai nelielas kuņģa sāpes, tā mīkstina un nomierina gremošanas traktu.',
    ingredients: [
      '1–2 tējkarotes žāvētu kumelīšu ziedu (vai 1 maisiņš)',
      '200 ml verdoša ūdens',
      'Pēc izvēles: 1 tējkarote medus',
      'Pēc izvēles: šķipsna kurkumas vai ingvera',
    ],
    steps: [
      'Ielej verdošu ūdeni pār kumelīšu ziediem.',
      'Aizklāj krūzi ar apakštasīti (satur ēteriskās eļļas).',
      'Brūvē 5–7 minūtes.',
      'Izkāš ziedus.',
      'Pievieno medu un dzer lēnām, mierīgi.',
    ],
    benefits: [
      'Apigenīns saistās ar GABA receptoriem — dabīga relaksācija',
      'Samazina trauksmi pirms eksāmeniem',
      'Uzlabo miega kvalitāti un aizmigšanas ātrumu',
      'Pretiekaisuma īpašības — palīdz pie stresa izraisītiem simptomiem',
    ],
    studentTip:
      'Vakarā pēc sarežģītas programmēšanas sesijas — 1 krūze kumelīšu tējas signalizē smadzenēm: laiks atpūsties. Izveido rituālu.',
    color: {
      bg: 'bg-yellow-50 dark:bg-yellow-900/15',
      border: 'border-yellow-200 dark:border-yellow-800',
      badge: 'bg-yellow-100 dark:bg-yellow-900/40',
      badgeText: 'text-yellow-700 dark:text-yellow-300',
      dot: 'bg-yellow-400',
      tempBg: 'bg-yellow-100 dark:bg-yellow-900/40',
    },
  },
  {
    name: 'Yogi Woman Balance',
    subtitle: 'Ārstniecības augu tēja',
    emoji: '🧘',
    image: '/images/drinks/yoga.jpg',
    origin: 'Yogi Tea, Vācija',
    prepTime: '7–9 min',
    temp: '95–100°C',
    caffeineLevel: 'Bez kofeīna',
    personalNote:
      'Šo tēju dzeru galvenokārt jogas dienās — tā it kā papildina praksi no iekšpuses. Tajā ir lakrica, lavanda un citi adaptogēni augi, kas atbalsta sievietes hormonālo līdzsvaru un palīdz ķermenim tikt galā ar stresu. Garša ir maigi salda ar zālaugu noti, un efekts jūtams — kļūstu mierīgāka un vairāk savā ķermenī. Tā ir tēja, kas rūpējas par tevi no iekšpuses.',
    ingredients: [
      '1 Yogi Woman Balance maisiņš',
      '200–250 ml verdoša ūdens',
      'Pēc izvēles: splaš augu piena',
      'Satur: mūķa pipari, hibiskuss, aronija, lavanda',
    ],
    steps: [
      'Ielej verdošu ūdeni pār tējas maisiņu.',
      'Aizklāj krūzi.',
      'Brūvē 7–9 min — pilnīgi — lai iegūtu visu no garšaugiem.',
      'Izņem maisiņu, nespiežot (rūgtums).',
      'Baudi mierīgā vidē, bez ekrāniem.',
    ],
    benefits: [
      'Mūķa pipari (Vitex) atbalsta hormonālo līdzsvaru',
      'Hibiskuss atbalsta asins aizplūdi un samazina sasprindzinājumu',
      'Lavanda nomierina nervu sistēmu',
      'Adaptogēni samazina ķermeņa stresa reakciju',
    ],
    studentTip:
      'Vakara rituāla tēja — īpaši noderīga pirms menstruālā cikla fāzes. Uzraksti vienu mācītu lietu katrā malka.',
    color: {
      bg: 'bg-pink-50 dark:bg-pink-900/15',
      border: 'border-pink-200 dark:border-pink-800',
      badge: 'bg-pink-100 dark:bg-pink-900/40',
      badgeText: 'text-pink-700 dark:text-pink-300',
      dot: 'bg-pink-400',
      tempBg: 'bg-pink-100 dark:bg-pink-900/40',
    },
  },
  {
    name: 'Piena Ūlong',
    subtitle: 'Milk Oolong Tea',
    emoji: '🥛',
    image: '/images/drinks/oolong.jpg',
    origin: 'Taivāna',
    prepTime: '4–5 min',
    temp: '80–90°C',
    caffeineLevel: 'Vidējs',
    personalNote:
      'Piena Ūlong ir tēja, kas mani pārsteidza jau ar pirmo malku — tā smaržo pēc krēmīgas saldenes un garšo kā kaut kas starp zaļo un melno tēju, bet vieglāk par abiem. Kad to dzeru, jūtu kā apziņa kļūst skaidrāka un fokuss — asāks. Tā ir mana kafijas alternatīva dienās, kad gribu nomodu bez intensitātes. Taivānas ūlong ir pierādījums, ka tēja var būt tikpat baudāma kā kafija.',
    ingredients: [
      '5–7 g piena ūlong lapiņu (Jin Xuan šķirne)',
      '200 ml ūdens (85–90°C)',
      'Pēc izvēles: splaš silta piena krēmīgumam',
      'Pēc izvēles: neapstrādāts cukurs vai piens',
    ],
    steps: [
      'Karsē ūdeni līdz 85–90°C.',
      'Iepriekš sasildī krūzi ar karstu ūdeni.',
      'Ieber lapiņas, ielej ūdeni.',
      'Brūvē 3–4 min (pirmo porciju).',
      'Ūlong var brūvēt 3–5 reizes — garša mainās.',
    ],
    benefits: [
      'Polifenoli no gan zaļās, gan melnās tējas fāzes',
      'Mierīgs kofeīns ar L-teanīnu — fokuss bez sabrukuma',
      'Uzlabo vielmaiņu un palīdz tauku oksidācijai',
      'Maiga, krēmīga garša nomierina jutekļus',
    ],
    studentTip:
      'Vienas porcijas lapiņas kalpo 3–5 brūvēšanām — ekonomisks rituāls. Otrā un trešā brūvēšana bieži garšo vislabāk.',
    color: {
      bg: 'bg-violet-50 dark:bg-violet-900/15',
      border: 'border-violet-200 dark:border-violet-800',
      badge: 'bg-violet-100 dark:bg-violet-900/40',
      badgeText: 'text-violet-700 dark:text-violet-300',
      dot: 'bg-violet-400',
      tempBg: 'bg-violet-100 dark:bg-violet-900/40',
    },
  },
];

function DrinkPhoto({drink}: {drink: Drink}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative h-44 flex-shrink-0 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 overflow-hidden">
      {!imgError && drink.image ? (
        <Image
          src={drink.image}
          alt={drink.name}
          fill
          className="object-cover"
          onError={() => setImgError(true)}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl select-none">{drink.emoji}</span>
        </div>
      )}
      {/* Overlay badges always on top */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className={`absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${drink.color.badge} ${drink.color.badgeText}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${drink.color.dot}`} />
          {drink.origin}
        </div>
      </div>
    </div>
  );
}

function DrinkCard({drink}: {drink: Drink}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="perspective-1000 h-[500px] cursor-pointer"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped((f) => !f)}
      role="button"
      tabIndex={0}
      aria-label={`${drink.name} — klikšķini receptei`}
      onKeyDown={(e) => e.key === 'Enter' && setFlipped((f) => !f)}
    >
      <div
        className={`relative w-full h-full transform-style-3d transition-transform duration-500 ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* ── FRONT ── */}
        <div
          className={`absolute inset-0 backface-hidden rounded-3xl border ${drink.color.border} ${drink.color.bg} flex flex-col shadow-card dark:shadow-card-dark overflow-hidden [background-clip:border-box]`}
        >
          {/* Photo */}
          <DrinkPhoto drink={drink} />

          {/* Content */}
          <div className="flex flex-col flex-1 p-5 gap-3 min-h-0">
            <div className="flex-shrink-0">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                {drink.subtitle}
              </p>
              <h3 className="font-heading font-bold text-slate-900 dark:text-white text-lg leading-snug">
                {drink.name}
              </h3>
            </div>

            {/* Personal note — scrollable if overflows */}
            <div className="relative flex-1 min-h-0">
              <div className="h-full overflow-y-auto pr-0.5 scrollbar-thin">
                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                  {drink.personalNote}
                </p>
              </div>
              {/* Fade out at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-5 bg-gradient-to-t from-white dark:from-slate-800 pointer-events-none rounded-b" />
            </div>

            {/* Metadata strip */}
            <div className="flex-shrink-0 space-y-1.5 border-t border-slate-100 dark:border-slate-700 pt-3">
              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <Clock size={12} /> {drink.prepTime}
                </span>
                <span className="flex items-center gap-1">
                  <Thermometer size={12} /> {drink.temp}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Leaf
                    size={12}
                    className={caffeineColor[drink.caffeineLevel]}
                  />
                  <span
                    className={`text-xs font-medium ${caffeineColor[drink.caffeineLevel]}`}
                  >
                    {drink.caffeineLevel}
                  </span>
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  Uzvelc receptei →
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── BACK ── */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-slate-800 dark:bg-slate-900 border border-slate-700 flex flex-col overflow-hidden shadow-card-dark">
          {/* Back header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700 flex-shrink-0">
            <div>
              <p
                className={`text-xs font-semibold ${drink.color.badgeText} mb-0.5`}
              >
                {drink.subtitle}
              </p>
              <p className="text-white font-heading font-bold text-base leading-tight">
                {drink.name}
              </p>
            </div>
            <span className="text-2xl">{drink.emoji}</span>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {/* Ingredients */}
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-2">
                Nepieciešams
              </p>
              <ul className="space-y-1">
                {drink.ingredients.map((ing) => (
                  <li
                    key={ing}
                    className="flex items-start gap-2 text-slate-300 text-xs"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${drink.color.dot} flex-shrink-0 mt-1.5`}
                    />
                    {ing}
                  </li>
                ))}
              </ul>
            </div>

            {/* Preparation */}
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-2">
                Pagatavošana
              </p>
              <ol className="space-y-1.5">
                {drink.steps.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-slate-300 text-xs"
                  >
                    <span
                      className={`flex-shrink-0 w-4 h-4 rounded-full ${drink.color.badge} ${drink.color.badgeText} text-[10px] font-bold flex items-center justify-center mt-0.5`}
                    >
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {/* Benefits */}
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-2">
                Ieguvumi
              </p>
              <ul className="space-y-1">
                {drink.benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2 text-slate-300 text-xs"
                  >
                    <Sparkles
                      size={11}
                      className={`${drink.color.badgeText} flex-shrink-0 mt-0.5`}
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tip footer */}
          <div className="px-5 py-3 bg-slate-900/60 border-t border-slate-700 flex-shrink-0">
            <p className="text-xs text-slate-400">
              <span className="text-brand-400 font-semibold">🎓 </span>
              {drink.studentTip}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const fadeUp = {
  hidden: {opacity: 0, y: 40},
  visible: {opacity: 1, y: 0},
};

export default function Drinks() {
  return (
    <section
      id="drinks"
      className="py-24 bg-surface-light dark:bg-surface-dark transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.6}}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300 text-sm font-medium mb-4">
            Veselīgi dzērieni
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            Tējas un dzērieni studentam
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-base leading-relaxed">
            No rīta matcha līdz vakara kumelīšu rituālam — katrs dzēriens ir
            maza pauze, kas uzlabo koncentrāciju vai sagatavo atpūtai.
          </p>
        </motion.div>

        {/* Quote hero card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true, margin: '-60px'}}
          transition={{duration: 0.7}}
          className="mb-14 rounded-3xl overflow-hidden relative"
        >
          <div className="relative h-64 sm:h-80">
            <Image
              src="/images/drinks/cup.jpg"
              alt="Tējas krūze"
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1152px"
              priority
            />
            {/* Dark overlay so quote stays readable */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/30" />

            {/* Quote overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
                <p className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-white leading-snug mb-4 drop-shadow">
                  &ldquo;Baudiet savus vakarus gudri —
                  <br className="hidden sm:block" />
                  jo labākie kodi dzimst no{' '}
                  <span className="text-brand-300">atpūtušiem prātiem.</span>
                  &rdquo;
                </p>
                <p className="text-white/60 text-sm font-medium tracking-wide">
                  — Code &amp; Calories
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Drink cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {drinks.map((drink, i) => (
            <motion.div
              key={drink.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.5, delay: i * 0.09}}
            >
              <DrinkCard drink={drink} />
            </motion.div>
          ))}
        </div>

        {/* Caffeine guide */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true}}
          transition={{duration: 0.5, delay: 0.2}}
          className="mt-12 rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 p-6 sm:p-8"
        >
          <h3 className="font-heading font-bold text-slate-900 dark:text-white text-base mb-5">
            Dienas kofeīna ceļvedis
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {[
              {
                time: '7:00 – 9:30',
                label: 'Rīts',
                drink: 'Matcha vai zaļā tēja',
                note: 'Kortizols dabīgi augsts — kofeīns pastiprina to; uzgaidi vēlāk',
                color:
                  'border-lime-200 dark:border-lime-800 bg-lime-50 dark:bg-lime-900/15',
              },
              {
                time: '10:00 – 13:00',
                label: 'Priekšpusdiena',
                drink: 'Zaļā tēja, Ūlong',
                note: 'Produktīvākais fokusa logs — optimāls laiks kofeīnam',
                color:
                  'border-brand-200 dark:border-brand-800 bg-brand-50 dark:bg-brand-900/15',
              },
              {
                time: '14:00 – 17:00',
                label: 'Pēcpusdiena',
                drink: 'OSHEE, Ūlong',
                note: 'Kofeīna pusperiods 5–6 h — vēlāk uzņemtais traucēs miegu',
                color:
                  'border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-900/15',
              },
              {
                time: '18:00 – vakars',
                label: 'Vakars',
                drink: 'Kumelīšu tēja, Yogi Woman',
                note: 'Bez kofeīna — signalizē ķermenim atpūtas režīmu',
                color:
                  'border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-900/15',
              },
            ].map((slot) => (
              <div
                key={slot.time}
                className={`rounded-2xl border p-4 ${slot.color}`}
              >
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                  {slot.time}
                </p>
                <p className="font-heading font-bold text-slate-900 dark:text-white text-sm mb-1">
                  {slot.label}
                </p>
                <p className="text-slate-700 dark:text-slate-300 text-xs font-medium mb-1.5">
                  {slot.drink}
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                  {slot.note}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
