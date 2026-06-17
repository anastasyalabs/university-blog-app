'use client';

import {motion} from 'framer-motion';
import {useState} from 'react';
import Image from 'next/image';
import {Clock, Users, ChefHat} from 'lucide-react';

interface Recipe {
  day: string;
  dayShort: string;
  meal: string;
  emoji: string;
  image: string;
  time: string;
  servings: number;
  difficulty: 'Viegli' | 'Vidēji' | 'Sarežģīti';
  ingredients: string[];
  steps: string[];
  tip: string;
  color: {
    bg: string;
    border: string;
    badge: string;
    badgeText: string;
    dot: string;
  };
}

const recipes: Recipe[] = [
  {
    day: 'Pirmdiena',
    dayShort: 'P',
    meal: 'Auzu biezputra ar banānu un riekstiem',
    emoji: '🥣',
    image: '/images/recipes/oatmeal.jpg',
    time: '10 min',
    servings: 1,
    difficulty: 'Viegli',
    ingredients: [
      '80 g auzu pārslu',
      '250 ml piena vai augu piena',
      '1 banāns',
      '2 ēd.k. mandeļu vai valriekstu',
      '1 ēd.k. medus',
      'Šķipsna kanēļa',
    ],
    steps: [
      'Uzvāri pienu vidējā karstumā.',
      'Pievieno auzas un vāri 5 min, maisot.',
      'Ieberces kanēli un noņem no uguns.',
      'Sagriez banānu šķēlītēs un liec virsū.',
      'Apkaisi ar riekstiem un apliez ar medu.',
    ],
    tip: 'Sagatavo auzas vakara priekšā — rīts būs ātrāks.',
    color: {
      bg: 'bg-amber-50 dark:bg-amber-900/15',
      border: 'border-amber-200 dark:border-amber-800',
      badge: 'bg-amber-100 dark:bg-amber-900/40',
      badgeText: 'text-amber-700 dark:text-amber-300',
      dot: 'bg-amber-400',
    },
  },
  {
    day: 'Otrdiena',
    dayShort: 'O',
    meal: 'Vistas salāti ar avokado un spinātu bāzi',
    emoji: '🥗',
    image: '/images/recipes/green-salad.jpg',
    time: '20 min',
    servings: 1,
    difficulty: 'Viegli',
    ingredients: [
      '150 g vistas fileja',
      '1 avokado',
      '50 g spinātu',
      '½ gurķis',
      '10 ķiršu tomāti',
      '2 ēd.k. olīveļļas + citrons',
      'Sāls, pipari, ķiploks',
    ],
    steps: [
      'Apgazini vistu ar sāli, pipariem, ķiploku.',
      'Cep pannā 12–15 min, līdz gatavs.',
      'Sagriez avokado, gurķi, tomātus.',
      'Sajauc spinātus ar dārzeņiem.',
      'Uzliec vistas gabaliņus virsū.',
      'Aplej ar olīveļļu un svaigi spiesta citrona sulu.',
    ],
    tip: 'Vistu var cept vakarā — salāti gatavi 5 minūtēs.',
    color: {
      bg: 'bg-brand-50 dark:bg-brand-900/15',
      border: 'border-brand-200 dark:border-brand-800',
      badge: 'bg-brand-100 dark:bg-brand-900/40',
      badgeText: 'text-brand-700 dark:text-brand-300',
      dot: 'bg-brand-400',
    },
  },
  {
    day: 'Trešdiena',
    dayShort: 'T',
    meal: 'Pankūkas ar ogām un grieķu jogurtu',
    emoji: '🥞',
    image: '/images/recipes/pancakes.jpg',
    time: '20 min',
    servings: 2,
    difficulty: 'Viegli',
    ingredients: [
      '150 g kviešu miltu',
      '1 ola',
      '200 ml piena',
      '1 tēj.k. cukura',
      'Šķipsna sāls',
      '1 ēd.k. kausēta sviesta',
      '100 g jauktu ogu pasniegšanai',
      '150 g grieķu jogurta pasniegšanai',
    ],
    steps: [
      'Sajauc miltus, cukuru un sāli bļodā.',
      'Pievieno olu, pienu un sviestu — maisi līdz gludai mīklai.',
      'Ļauj mīklai nostāvēties 5 minūtes.',
      'Karsē pannu vidējā karstumā, ieeļļo nedaudz.',
      'Ielej nelielu kausiņu mīklas, cep 2–3 min, līdz burbuļo virsū.',
      'Apgriez un cep vēl 1 min. Pasniedz ar ogām un jogurtu.',
    ],
    tip: 'Mīklu var sagatavot vakara priekšā — no rīta tikai apcep!',
    color: {
      bg: 'bg-sky-50 dark:bg-sky-900/15',
      border: 'border-sky-200 dark:border-sky-800',
      badge: 'bg-sky-100 dark:bg-sky-900/40',
      badgeText: 'text-sky-700 dark:text-sky-300',
      dot: 'bg-sky-400',
    },
  },
  {
    day: 'Ceturtdiena',
    dayShort: 'C',
    meal: 'Samosas ar rīsiem un karija mērci',
    emoji: '🥟',
    image: '/images/recipes/samosi-with-rice.jpg',
    time: '30 min',
    servings: 2,
    difficulty: 'Vidēji',
    ingredients: [
      '6 samosas (gatavas vai pašceptas)',
      '200 g basmati rīsu',
      '1 sīpols',
      '2 ķiploka daiviņas',
      '1 tēj.k. karija pulvera',
      '1 tēj.k. kurkumas',
      '2 ēd.k. olīveļļas',
      'Jogurta mērce un pētersīļi pasniegšanai',
    ],
    steps: [
      'Izvāri basmati rīsus sālsūdenī 15–18 min.',
      'Pannā uz olīveļļas apcep smalki grieztu sīpolu 3–4 min.',
      'Pievieno ķiploku, kariju un kurkumu, apcep vēl 1 min.',
      'Sajauc rīsus ar sīpolu un garšvielām.',
      'Uzsild samosas cepeškrāsnī 180°C, 10–12 min.',
      'Pasniedz samosas uz rīsiem ar jogurta mērci.',
    ],
    tip: 'Gatavas samosas no veikala ietaupa laiku — tikai krāsnī un gatavs!',
    color: {
      bg: 'bg-violet-50 dark:bg-violet-900/15',
      border: 'border-violet-200 dark:border-violet-800',
      badge: 'bg-violet-100 dark:bg-violet-900/40',
      badgeText: 'text-violet-700 dark:text-violet-300',
      dot: 'bg-violet-400',
    },
  },
  {
    day: 'Piektdiena',
    dayShort: 'P',
    meal: 'Vistas karbonāde ar cepamā dārzeņu maisījumu',
    emoji: '🍗',
    image: '/images/recipes/chicken.jpg',
    time: '35 min',
    servings: 2,
    difficulty: 'Vidēji',
    ingredients: [
      '2 vistas karbonādes',
      '1 cukini',
      '1 sarkanie pipari',
      '150 g ķiršu tomātu',
      'Olīveļļa, rozmarīns, ķiploks',
      'Sāls, paprika, kurkuma',
    ],
    steps: [
      'Uzkarsē cepeškrāsni līdz 200°C.',
      'Sagriez dārzeņus lielākos gabaliņos.',
      'Sajauc dārzeņus ar eļļu un garšvielām.',
      'Ierīvē karbonādes ar garšvielām.',
      'Izkārto cepešpannā visu kopā.',
      'Cep 25–30 min, pārlejot ar sulām vidū.',
    ],
    tip: 'Nedēļas nogales vakardienā — cepeškrāsns aizstāj kodus.',
    color: {
      bg: 'bg-orange-50 dark:bg-orange-900/15',
      border: 'border-orange-200 dark:border-orange-800',
      badge: 'bg-orange-100 dark:bg-orange-900/40',
      badgeText: 'text-orange-700 dark:text-orange-300',
      dot: 'bg-orange-400',
    },
  },
  {
    day: 'Sestdiena',
    dayShort: 'S',
    meal: 'Grieķu jogurts ar ogām un granolu',
    emoji: '🍓',
    image: '/images/recipes/yougurt.jpg',
    time: '5 min',
    servings: 1,
    difficulty: 'Viegli',
    ingredients: [
      '200 g grieķu jogurts (2% tauki)',
      '80 g jauktas ogas (mellenes, avenes, zemenes)',
      '3 ēd.k. granola bez cukura',
      '1 ēd.k. čia sēklu',
      '1 ēd.k. medus vai kļavu sīrupa',
      'Piparmētru lapas dekorēšanai',
    ],
    steps: [
      'Uzlej jogurtu dziļā bļodā.',
      'Kārto ogas virsū.',
      'Apkaisi ar granolu un čia sēklām.',
      'Apliez ar medu.',
      'Izdekorē ar piparmētru lapām.',
      'Pasniedz nekavējoties, lai granola paliktu kraukšķīga.',
    ],
    tip: 'Čia sēklas papildina ar Omega-3 un ilgu sāta sajūtu.',
    color: {
      bg: 'bg-pink-50 dark:bg-pink-900/15',
      border: 'border-pink-200 dark:border-pink-800',
      badge: 'bg-pink-100 dark:bg-pink-900/40',
      badgeText: 'text-pink-700 dark:text-pink-300',
      dot: 'bg-pink-400',
    },
  },
  {
    day: 'Papildu',
    dayShort: '+',
    meal: 'Lēcu salāti ar tomātiem, zaļajām pupiņām un hummusu',
    emoji: '🥗',
    image: '/images/recipes/lentils.jpg',
    time: '20 min',
    servings: 2,
    difficulty: 'Viegli',
    ingredients: [
      '200 g zaļās vai brūnās lēcas (vai 1 kārba gatavās)',
      '200 g ķiršu tomātu',
      '150 g zaļās pupiņas (svaigas vai saldētas)',
      '3 ēd.k. humuss',
      '2 ēd.k. olīveļļa',
      'Svaigi spiesta citrona sula',
      'Sāls, melnie pipari, ķiploks',
      'Svaigi pētersīļi pēc izvēles',
    ],
    steps: [
      'Ja izmanto sausās lēcas — izvāri 15–20 min līdz mīkstam, nosusini.',
      'Zaļās pupiņas vāri vai tvaicē 4–5 min, lai paliktu kraukšķīgas.',
      'Sagriez ķiršu tomātus uz pusēm.',
      'Sajauc lēcas, pupiņas un tomātus lielā bļodā.',
      'Pievieno hummusu un olīveļļu, kārtīgi izmaisi.',
      'Aplej ar citrona sulu, garšo ar sāli, pipariem, ķiploku.',
    ],
    tip: 'Kārbu lēcas ietaupa laiku — tikai noskalot un 5 minūtēs gatavs.',
    color: {
      bg: 'bg-lime-50 dark:bg-lime-900/15',
      border: 'border-lime-200 dark:border-lime-800',
      badge: 'bg-lime-100 dark:bg-lime-900/40',
      badgeText: 'text-lime-700 dark:text-lime-300',
      dot: 'bg-lime-400',
    },
  },
  {
    day: 'Svētdiena',
    dayShort: 'Sv',
    meal: 'Nedēļas Meal Prep — vairāki ēdieni uzreiz',
    emoji: '🍱',
    image: '/images/recipes/prepare.jpg',
    time: '90 min',
    servings: 5,
    difficulty: 'Vidēji',
    ingredients: [
      '500 g vistas filejas',
      '300 g brūnie rīsi',
      '400 g brokoļi + burkāni + paprika',
      '4 olas (olu salātiem)',
      '200 g humusa',
      'Olīveļļa, garšvielas pēc garšas',
    ],
    steps: [
      'Uzvāri rīsus (20 min) — tie der visai nedēļai.',
      'Cep vistas filejas cepeškrāsnī ar garšvielām.',
      'Tvaicē vai apcep dārzeņus.',
      'Vāri olas cietā veidā 10 min.',
      'Sadalī visu hermētiskos traukos (5 porcijas).',
      'Glabā ledusskapī — maks. 4 dienas.',
    ],
    tip: 'Svētdienas 90 min taupa 5 × 20 min nedēļas laikā.',
    color: {
      bg: 'bg-teal-50 dark:bg-teal-900/15',
      border: 'border-teal-200 dark:border-teal-800',
      badge: 'bg-teal-100 dark:bg-teal-900/40',
      badgeText: 'text-teal-700 dark:text-teal-300',
      dot: 'bg-teal-400',
    },
  },
];

const difficultyColor: Record<Recipe['difficulty'], string> = {
  Viegli: 'text-brand-600 dark:text-brand-400',
  Vidēji: 'text-amber-600 dark:text-amber-400',
  Sarežģīti: 'text-red-600 dark:text-red-400',
};

function RecipePhoto({recipe}: {recipe: Recipe}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative h-44 flex-shrink-0 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 overflow-hidden">
      {!imgError && recipe.image ? (
        <Image
          src={recipe.image}
          alt={recipe.meal}
          fill
          className="object-cover"
          onError={() => setImgError(true)}
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl select-none">{recipe.emoji}</span>
        </div>
      )}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className={`absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${recipe.color.badge} ${recipe.color.badgeText}`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${recipe.color.dot} inline-block`}
          />
          {recipe.day}
        </div>
      </div>
    </div>
  );
}

function RecipeCard({recipe}: {recipe: Recipe}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="perspective-1000 h-[420px] cursor-pointer"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped((f) => !f)}
      role="button"
      tabIndex={0}
      aria-label={`${recipe.day}: ${recipe.meal} — klikšķini receptei`}
      onKeyDown={(e) => e.key === 'Enter' && setFlipped((f) => !f)}
    >
      <div
        className={`relative w-full h-full transform-style-3d transition-transform duration-500 ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* ── FRONT ── */}
        <div
          className={`absolute inset-0 backface-hidden rounded-3xl border ${recipe.color.border} ${recipe.color.bg} flex flex-col shadow-card dark:shadow-card-dark overflow-hidden`}
        >
          {/* Photo */}
          <RecipePhoto recipe={recipe} />

          {/* Content */}
          <div className="flex flex-col justify-between flex-1 p-5">
            <div>
              <h3 className="font-heading font-bold text-slate-900 dark:text-white text-base leading-snug mb-3">
                {recipe.meal}
              </h3>
              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <Clock size={12} /> {recipe.time}
                </span>
                <span className="flex items-center gap-1">
                  <Users size={12} /> {recipe.servings}{' '}
                  {recipe.servings === 1 ? 'porcija' : 'porcijas'}
                </span>
                <span
                  className={`flex items-center gap-1 font-medium ${
                    difficultyColor[recipe.difficulty]
                  }`}
                >
                  <ChefHat size={12} /> {recipe.difficulty}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-auto pt-3">
              Uzvelc, lai skatītu recepti →
            </p>
          </div>
        </div>

        {/* ── BACK ── */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-slate-800 dark:bg-slate-900 border border-slate-700 flex flex-col overflow-hidden shadow-card-dark">
          {/* Back header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700 flex-shrink-0">
            <div>
              <p
                className={`text-xs font-semibold ${recipe.color.badgeText} mb-0.5`}
              >
                {recipe.day}
              </p>
              <p className="text-white font-heading font-bold text-sm leading-tight line-clamp-1">
                {recipe.meal}
              </p>
            </div>
            <span className="text-2xl">{recipe.emoji}</span>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {/* Ingredients */}
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-2">
                Sastāvdaļas
              </p>
              <ul className="space-y-1">
                {recipe.ingredients.map((ing) => (
                  <li
                    key={ing}
                    className="flex items-start gap-2 text-slate-300 text-xs"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${recipe.color.dot} flex-shrink-0 mt-1.5`}
                    />
                    {ing}
                  </li>
                ))}
              </ul>
            </div>

            {/* Steps */}
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-2">
                Pagatavošana
              </p>
              <ol className="space-y-1.5">
                {recipe.steps.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-slate-300 text-xs"
                  >
                    <span
                      className={`flex-shrink-0 w-4 h-4 rounded-full ${recipe.color.badge} ${recipe.color.badgeText} text-[10px] font-bold flex items-center justify-center mt-0.5`}
                    >
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Tip footer */}
          <div className="px-5 py-3 bg-slate-900/60 border-t border-slate-700 flex-shrink-0">
            <p className="text-xs text-slate-400">
              <span className="text-brand-400 font-semibold">💡 </span>
              {recipe.tip}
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

export default function Recipes() {
  return (
    <section
      id="recipes"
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
          <span className="inline-block px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 text-sm font-medium mb-4">
            Iknedēļas receptes
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            Veselīgas receptes studentiem
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-base leading-relaxed">
            Katra diena — jauna recepte. Ātras, vienkāršas un barojošas
            maltītes, kas palīdz saglabāt enerģiju no pirmdienas līdz
            svētdienai. Uzvelc uz kartiņas, lai atvērtu recepti.
          </p>
        </motion.div>

        {/* Recipe cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {recipes.map((recipe, i) => (
            <motion.div
              key={recipe.day}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.5, delay: i * 0.08}}
            >
              <RecipeCard recipe={recipe} />
            </motion.div>
          ))}
        </div>

        {/* Weekly summary strip */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true}}
          transition={{duration: 0.5, delay: 0.2}}
          className="mt-14 rounded-3xl border border-brand-200 dark:border-brand-800 bg-brand-50 dark:bg-brand-900/20 p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-heading font-bold text-slate-900 dark:text-white text-lg mb-1">
                Iknedēļas plāns īsumā
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Vidējais sagatavošanas laiks visai nedēļai — aptuveni 3 stundas,
                ja svētdien veic meal prep.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 flex-shrink-0">
              {recipes.map((r) => (
                <a
                  key={r.day}
                  href="#recipes"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-heading font-bold border ${r.color.border} ${r.color.badge} ${r.color.badgeText} hover:scale-105 transition-transform duration-150`}
                  title={r.day}
                >
                  {r.dayShort}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
