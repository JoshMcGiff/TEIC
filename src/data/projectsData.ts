import { ResearchProject } from '../types';

export const ONGOING_PROJECTS: ResearchProject[] = [
  {
    id: 'l1-vs-l2-irish',
    index: '01',
    title: 'Investigating L1 vs. L2 Differences in Irish',
    meta: ['Linguistic Analysis', 'Syntax & Usage'],
    description:
      'Examining grammatical, lexical, and structural differences between native first-language (L1) and second-language (L2) Irish usage across corpora and language models to support fair, accurate evaluation.',
    focusAreas: [
      'L1 & L2 corpus comparison',
      'Syntactic & idiomatic variation',
      'Diagnostic benchmark design',
    ],
  },
  {
    id: 'dialect-aware-irish',
    index: '02',
    title: 'Building Dialect-Aware Technology for Irish',
    meta: ['Munster', 'Connemara', 'Ulster'],
    description:
      'Developing natural language processing and speech technologies that actively recognise, preserve, and support regional dialectal richness across Munster, Connemara, and Ulster Irish.',
    focusAreas: [
      'Munster, Connemara & Ulster support',
      'Dialectal text & speech preservation',
      'Anti-homogenisation modelling',
    ],
  },
  {
    id: 'data-validation-qc',
    index: '03',
    title: 'Data Validation, Filtering & Quality Control',
    meta: ['Corpus Engineering', 'Open Data Standards'],
    description:
      'Building reproducible filtering and validation pipelines to audit Irish-language datasets—removing machine-translated noise, non-Irish text, and low-quality crawls.',
    focusAreas: [
      'Automated corpus filtering',
      'Language contamination detection',
      'High-quality open dataset curation',
    ],
  },
  {
    id: 'udgames-v2',
    index: '04',
    title: 'Building Educational Games for Irish (UDGames v2)',
    meta: ['Educational Games', 'Universal Dependencies'],
    description:
      'Advancing interactive Irish language-learning games with UDGames v2, extending our open-source Universal Dependencies grammar-verification framework introduced in UDGames v1.',
    focusAreas: [
      'Interactive language-learning play',
      'UD-based grammar verification',
      'Open classroom & learner tools',
    ],
    referenceLink: {
      label: 'See UDGames v1 (arXiv)',
      url: 'https://arxiv.org/abs/2612.08544',
    },
  },
  {
    id: 'open-source-irish-tools',
    index: '05',
    title: 'Building & Releasing Open-Source Tools for Irish',
    meta: ['Irish OCR', 'Machine Translation', 'Open Source'],
    description:
      'Engineering and releasing freely accessible software utilities for the Irish community, including OCR for automatic Irish text transcription and advancing Irish language translation tools.',
    focusAreas: [
      'OCR (automatic text transcription)',
      'Irish language translation tools',
      'Permissive open-source releases',
    ],
  },
];
