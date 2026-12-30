import type { Source } from "@/components/source-list";

/** Every publication was opened and read when the articles were written, in December 2026. */
const sources = {
  jarach: { title: "Global Prevalence and Incidence of Tinnitus: A Systematic Review and Meta-analysis", publisher: "Jarach et al., JAMA Neurology, 2022", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9361184/" },
  who: { title: "Deafness and hearing loss: Tinnitus", publisher: "World Health Organization", url: "https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss--tinnitus" },
  nidcd: { title: "What Is Tinnitus? Causes and Treatment", publisher: "National Institute on Deafness and Other Communication Disorders (NIDCD), USA", url: "https://www.nidcd.nih.gov/health/tinnitus" },
  hse: { title: "Tinnitus", publisher: "Health Service Executive (HSE), Ireland", url: "https://www.hse.ie/conditions/tinnitus/" },
  nice: { title: "Tinnitus: assessment and management (NG155), recommendations", publisher: "National Institute for Health and Care Excellence (NICE), UK", url: "https://www.nice.org.uk/guidance/NG155/chapter/recommendations" },
  cbt: { title: "Cognitive behavioural therapy for tinnitus", publisher: "Fuller et al., Cochrane Database of Systematic Reviews, 2020", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6956618/" },
  sound: { title: "Sound therapy (using amplification devices and/or sound generators) for tinnitus", publisher: "Sereda et al., Cochrane Database of Systematic Reviews, 2018", url: "https://www.cochrane.org/CD013094/ENT_sound-therapy-using-amplification-devices-andor-sound-generators-treating-tinnitus" },
  ginkgo: { title: "Ginkgo biloba for tinnitus", publisher: "Sereda et al., Cochrane Database of Systematic Reviews, 2022", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9668350" },
  listen: { title: "Deafness and hearing loss: Safe listening", publisher: "World Health Organization", url: "https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening" },
  osha: { title: "Directive 2003/10/EC - noise", publisher: "European Agency for Safety and Health at Work (EU-OSHA)", url: "https://osha.europa.eu/en/legislation/directives/82" },
  nhsHyper: { title: "Noise sensitivity (hyperacusis)", publisher: "NHS, UK", url: "https://www.nhs.uk/conditions/hyperacusis/" },
  nhsTest: { title: "Hearing tests", publisher: "NHS, UK", url: "https://www.nhs.uk/tests-and-treatments/hearing-tests/" },
  pulsatile: { title: "Pulsatile tinnitus", publisher: "Tinnitus UK", url: "https://www.tinnitus.org.uk/pulsatile-tinnitus" },
  kidsPrev: { title: "Prevalence of tinnitus and hyperacusis in children and adolescents: a systematic review", publisher: "Rosing et al., BMJ Open, 2016", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4893873" },
  kids: { title: "Tinnitus in Children", publisher: "Hoare et al., Journal of the Association for Research in Otolaryngology, 2024", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11150219" },
  tfi: { title: "The tinnitus functional index: development of a new clinical measure for chronic, intrusive tinnitus", publisher: "Ear and Hearing, 2012", url: "https://pubmed.ncbi.nlm.nih.gov/22156949/" },
  fackrell: { title: "Psychometric properties of the Tinnitus Functional Index (TFI): Assessment in a UK research volunteer population", publisher: "Fackrell et al., Hearing Research, 2015", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5708524" },
  icbt: { title: "Internet-Based Audiologist-Guided Cognitive Behavioral Therapy for Tinnitus: Randomized Controlled Trial", publisher: "Beukes et al., Journal of Medical Internet Research, 2022", url: "https://dc.etsu.edu/etsu-works-2/7" },
  icbtLong: { title: "Long-Term Efficacy of Audiologist-Guided Internet-Based Cognitive Behavior Therapy for Tinnitus", publisher: "Beukes et al., American Journal of Audiology, 2018", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7018448" },
  apps1: { title: "Smartphone Apps in the Context of Tinnitus: Systematic Review", publisher: "Mehdi et al., Sensors, 2020", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7146490/" },
  apps2: { title: "Apps for tinnitus? A systematic review on quality, intervention components, and behavior change techniques", publisher: "Rinn et al., Bundesgesundheitsblatt, 2024", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10834554/" },
  drugs: { title: "Drugs and tinnitus", publisher: "Tinnitus UK", url: "https://www.tinnitus.org.uk/drugs" },
  cbti: { title: "Cognitive–behavioral factors in tinnitus-related insomnia", publisher: "Barry and Marks, Frontiers in Psychology, 2023", url: "https://www.frontiersin.org/articles/10.3389/fpsyg.2023.983130" },
  stressReview: { title: "Tinnitus and stress in adults: a scoping review", publisher: "International Journal of Audiology, 2021", url: "https://pubmed.ncbi.nlm.nih.gov/33000672/" },
  stressUk: { title: "Tinnitus and stress", publisher: "Tinnitus UK", url: "https://tinnitus.org.uk/understanding-tinnitus/living-with-tinnitus/tinnitus-and-stress/" },
  stressMini: { title: "The association between stress, emotional states, and tinnitus: a mini-review", publisher: "Patil et al., Frontiers in Aging Neuroscience, 2023", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10188965" },
  rnid: { title: "Getting used to the sounds you hear with hearing aids", publisher: "RNID, UK", url: "https://rnid.org.uk/information-and-support/hearing-aids/getting-used-to-hearing-aids/listening-to-sounds/" },
  hseWork: { title: "Noise: Advice for workers", publisher: "Health and Safety Executive (HSE), UK", url: "https://www.hse.gov.uk/NOISE/worried.htm" },
  occDisease: { title: "Recommendation (EU) 2022/2337 concerning the European schedule of occupational diseases", publisher: "European Commission, 2022", url: "https://eur-lex.europa.eu/eli/reco/2022/2337/oj" },
  glueEar: { title: "Glue ear", publisher: "NHS, UK", url: "https://www.nhs.uk/conditions/glue-ear/treatment" },
  betahistine: { title: "Betahistine: a medicine used to treat Ménière’s disease", publisher: "NHS, UK", url: "https://www.nhs.uk/medicines/betahistine/about-betahistine/" },
} satisfies Record<string, Source>;

type Meta = { sources: (keyof typeof sources)[]; related: string[] };

export const articleMeta = {
  "what-is-tinnitus": { sources: ["jarach", "who", "nidcd", "hse"], related: ["causes-of-tinnitus", "when-to-see-a-doctor", "tinnitus-and-hearing-loss"] },
  "causes-of-tinnitus": { sources: ["nidcd", "who", "nice"], related: ["tinnitus-and-hearing-loss", "medicines-and-tinnitus", "when-to-see-a-doctor"] },
  "when-to-see-a-doctor": { sources: ["hse", "nice", "who"], related: ["prepare-for-appointment", "hearing-test", "pulsatile-tinnitus"] },
  "tinnitus-and-sleep": { sources: ["who", "cbti", "nidcd", "listen"], related: ["sound-therapy", "tinnitus-and-stress", "cognitive-behavioural-therapy"] },
  "tinnitus-and-hearing-loss": { sources: ["who", "nidcd", "listen", "nice"], related: ["hearing-aids-and-tinnitus", "hearing-test", "causes-of-tinnitus"] },
  "hearing-test": { sources: ["nhsTest", "nice", "nidcd"], related: ["tinnitus-questionnaires", "tinnitus-and-hearing-loss", "prepare-for-appointment"] },
  "tinnitus-questionnaires": { sources: ["tfi", "fackrell", "nice", "kids"], related: ["prepare-for-appointment", "hearing-test", "cognitive-behavioural-therapy"] },
  "sound-therapy": { sources: ["sound", "nidcd", "listen", "cbt"], related: ["tinnitus-and-sleep", "hearing-aids-and-tinnitus", "tinnitus-apps"] },
  "cognitive-behavioural-therapy": { sources: ["cbt", "icbt", "nidcd"], related: ["tinnitus-and-stress", "tinnitus-apps", "tinnitus-and-sleep"] },
  "hearing-aids-and-tinnitus": { sources: ["sound", "nice", "rnid", "nidcd"], related: ["tinnitus-and-hearing-loss", "hearing-test", "sound-therapy"] },
  "tinnitus-and-stress": { sources: ["stressReview", "stressUk", "stressMini", "who"], related: ["cognitive-behavioural-therapy", "tinnitus-and-sleep", "causes-of-tinnitus"] },
  "safe-listening": { sources: ["listen", "who"], related: ["noise-at-work", "causes-of-tinnitus", "sound-therapy"] },
  "noise-at-work": { sources: ["osha", "hseWork", "occDisease", "listen"], related: ["safe-listening", "hearing-test", "causes-of-tinnitus"] },
  "medicines-and-tinnitus": { sources: ["drugs", "nidcd", "who"], related: ["supplements-and-cures", "causes-of-tinnitus", "when-to-see-a-doctor"] },
  "supplements-and-cures": { sources: ["ginkgo", "nidcd", "nice", "betahistine"], related: ["medicines-and-tinnitus", "cognitive-behavioural-therapy", "sound-therapy"] },
  "pulsatile-tinnitus": { sources: ["pulsatile", "nice", "nidcd", "hse"], related: ["when-to-see-a-doctor", "causes-of-tinnitus", "hearing-test"] },
  "hyperacusis": { sources: ["nhsHyper", "kidsPrev"], related: ["sound-therapy", "tinnitus-in-children", "cognitive-behavioural-therapy"] },
  "tinnitus-in-children": { sources: ["kids", "kidsPrev", "glueEar", "jarach"], related: ["hyperacusis", "safe-listening", "hearing-test"] },
  "prepare-for-appointment": { sources: ["nice", "hse", "nidcd"], related: ["when-to-see-a-doctor", "tinnitus-questionnaires", "hearing-test"] },
  "tinnitus-apps": { sources: ["apps1", "apps2", "icbt", "icbtLong"], related: ["sound-therapy", "cognitive-behavioural-therapy", "safe-listening"] },
} satisfies Record<string, Meta>;

export type ArticleKey = keyof typeof articleMeta;
export const articleKeys = Object.keys(articleMeta) as ArticleKey[];
export const isArticle = (slug: string): slug is ArticleKey => Object.hasOwn(articleMeta, slug);
export const articleSources = (slug: ArticleKey): Source[] => articleMeta[slug].sources.map((key) => sources[key as keyof typeof sources]);
/** Shown on every article and sent to search engines. Change it when the articles are reviewed. */
export const articlesUpdated = "2026-12-30";
