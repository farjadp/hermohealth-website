import type { PageKey } from "./types";

type Source = { title: string; publisher: string; url: string };

const who: Source = {
  title: "Deafness and hearing loss: Tinnitus",
  publisher: "World Health Organization, 2026",
  url: "https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss--tinnitus",
};
const nidcd: Source = {
  title: "What Is Tinnitus? Causes and Treatment",
  publisher: "National Institute on Deafness and Other Communication Disorders, 2023",
  url: "https://www.nidcd.nih.gov/health/tinnitus",
};

export const sources: Partial<Record<PageKey, Source[]>> = {
  evidence: [
    {
      title: "Global Prevalence and Incidence of Tinnitus: A Systematic Review and Meta-analysis",
      publisher: "Jarach et al., JAMA Neurology, 2022",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9361184/",
    },
    {
      title: "Conceptual cognitive framework for tinnitus",
      publisher: "Ghodratitoostani et al., Scientific Reports, 2024",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10965907",
    },
    who,
    nidcd,
  ],
  tinnitus: [
    who,
    nidcd,
    {
      title: "Tinnitus",
      publisher: "Health Service Executive, Ireland, 2025",
      url: "https://www.hse.ie/conditions/tinnitus/",
    },
  ],
};

const linkedin = (id: string) => `https://www.linkedin.com/in/${id}/`;

// Same order as `team.people` in each dictionary.
export const founders = [
  { name: "Saeidreza Babaei Ashkezari", photo: "saeidreza-babaei-ashkezari", linkedin: linkedin("saeidreza-babaei-ashkezari-54a1701a6") },
  { name: "Zahra Sadeghi Aghbash", photo: "zahra-sadeghi-aghbash" },
  { name: "Neda Sahebi Bazaz", photo: "neda-sahebi-bazaz" },
];

export const advisor = {
  name: "Dr. Hamid Jalilvand",
  photo: "hamid-jalilvand",
  linkedin: linkedin("hamid-jalilvand-ba523667"),
  publications: [
    {
      title: "Hearing Aid or Tinnitus Masker: Which One Is the Best Treatment for Blast-Induced Tinnitus? The Results of a Long-Term Study on 974 Patients",
      publisher: "Jalilvand, Pourbakht and Haghani, Audiology & Neurotology, 2015",
      url: "https://pubmed.ncbi.nlm.nih.gov/25924663/",
    },
    {
      title: "Audiological approach to treatment of blast-induced tinnitus",
      publisher: "Jalilvand, ENT and Audiology News, 2016",
      url: "https://www.entandaudiologynews.com/features/audiology-features/post/audiological-approach-to-treatment-of-blast-induced-tinnitus",
    },
    {
      title: "Conceptual cognitive framework for tinnitus",
      publisher: "Ghodratitoostani et al., with Jalilvand as co-author, Scientific Reports, 2024",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10965907",
    },
  ],
};
