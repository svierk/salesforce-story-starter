import type { Locale, Localized } from '../../i18n';
import type { AssessmentBand, AssessmentDimension } from '../../kit/Assessment';
import type { CalculatorInput, CalculatorLever, CalculatorResult } from '../../kit/Calculator';
import type { Stat } from '../../kit/Cards';
import type { MapGroup } from '../../kit/FilterMap';
import type { Step } from '../../kit/Steps';
import type { Chapter, Hero, Source } from '../../kit/types';

/**
 * Sample point of view for a fictitious client. Larkspur Mobility, its people
 * and its numbers are invented and marked as such on the page; claims about
 * the industry carry a source.
 */

export const hero: Hero = {
  eyebrow: { en: 'Point of view · Larkspur Mobility', de: 'Point of View · Larkspur Mobility' },
  titleA: { en: 'From release weekends', de: 'Vom Release-Wochenende' },
  titleB: { en: 'to releases on demand', de: 'zum Release auf Abruf' },
  lead: {
    en: 'Larkspur’s service teams wait weeks for changes that take hours to build. A point of view on how source-driven delivery on Salesforce shortens that wait - and what it is worth.',
    de: 'Die Service-Teams von Larkspur warten Wochen auf Änderungen, die in Stunden gebaut sind. Ein Point of View, wie Source-Driven Delivery auf Salesforce diese Wartezeit verkürzt - und was das wert ist.'
  },
  meta: [
    { en: '📄 Point of view', de: '📄 Point of View' },
    { en: '⏱ ≈ 8 min read', de: '⏱ ≈ 8 Min. Lesezeit' },
    { en: '✳ Fictitious client', de: '✳ Fiktiver Kunde' }
  ]
};

export const chapters: Chapter[] = [
  {
    id: 'situation',
    title: { en: 'Where Larkspur stands', de: 'Wo Larkspur steht' },
    short: { en: 'Situation', de: 'Ausgangslage' }
  },
  {
    id: 'insight',
    title: { en: 'Speed and stability are not a trade-off', de: 'Tempo und Stabilität sind kein Widerspruch' },
    short: { en: 'Insight', de: 'Erkenntnis' }
  },
  {
    id: 'selfcheck',
    title: { en: 'Where are you today?', de: 'Wo steht ihr heute?' },
    short: { en: 'Self-check', de: 'Selbstcheck' }
  },
  {
    id: 'case',
    title: { en: 'What it is worth', de: 'Was es wert ist' },
    short: { en: 'Business case', de: 'Business Case' }
  },
  {
    id: 'roadmap',
    title: { en: 'Six months, three steps', de: 'Sechs Monate, drei Schritte' },
    short: { en: 'Roadmap', de: 'Roadmap' }
  },
  {
    id: 'next',
    title: { en: 'What we propose next', de: 'Was wir als Nächstes vorschlagen' },
    short: { en: 'Next steps', de: 'Nächste Schritte' }
  }
];

export const chapter = (id: string) => chapters.find((item) => item.id === id)!;

export const situation = {
  kicker: { en: '01 · Situation', de: '01 · Ausgangslage' } as Localized,
  intro: {
    en: 'Larkspur runs service, field service and a customer portal on Salesforce. Three teams build in their own sandboxes; changes move by change set and go live on four release weekends a year.',
    de: 'Larkspur betreibt Service, Field Service und ein Kundenportal auf Salesforce. Drei Teams bauen in eigenen Sandboxes; Änderungen wandern per Change Set und gehen an vier Release-Wochenenden im Jahr live.'
  } as Localized,
  figuresTitle: { en: 'The numbers behind the wait', de: 'Die Zahlen hinter der Wartezeit' } as Localized,
  figures: [
    {
      value: 4,
      unit: { en: 'releases a year', de: 'Releases pro Jahr' },
      label: {
        en: 'Fixed release weekends, planned months ahead',
        de: 'Feste Release-Wochenenden, Monate im Voraus geplant'
      },
      source: { en: 'Fictitious client data', de: 'Fiktive Kundendaten' }
    },
    {
      value: 38,
      unit: { en: 'days', de: 'Tage' },
      label: {
        en: 'Average wait from "done" to production',
        de: 'Durchschnittliche Wartezeit von „fertig“ bis Produktion'
      },
      source: { en: 'Fictitious client data', de: 'Fiktive Kundendaten' }
    },
    {
      value: 6,
      unit: { en: 'hotfixes a year', de: 'Hotfixes pro Jahr' },
      label: { en: 'Urgent fixes outside the release plan', de: 'Dringende Fixes außerhalb des Release-Plans' },
      source: { en: 'Fictitious client data', de: 'Fiktive Kundendaten' }
    }
  ] satisfies Stat[],
  painsTitle: { en: 'Where it hurts', de: 'Wo es weh tut' } as Localized,
  painsIntro: {
    en: 'What we heard in the interviews, by area. Filter to see one area at a time.',
    de: 'Was wir in den Interviews gehört haben, nach Bereich. Filtern zeigt einen Bereich auf einmal.'
  } as Localized,
  groups: [
    { id: 'people', label: { en: 'People', de: 'Menschen' }, tone: 'accent-1' },
    { id: 'process', label: { en: 'Process', de: 'Prozess' }, tone: 'accent-2' },
    { id: 'tools', label: { en: 'Tools', de: 'Werkzeuge' }, tone: 'warning' }
  ] satisfies MapGroup[],
  pains: [
    {
      group: 'people',
      icon: '😮‍💨',
      label: { en: 'Release weekends wear people out', de: 'Release-Wochenenden zermürben' }
    },
    {
      group: 'people',
      icon: '🧠',
      label: { en: 'Know-how sits with two people', de: 'Wissen liegt bei zwei Personen' }
    },
    {
      group: 'people',
      icon: '⏳',
      label: { en: 'Business waits for small fixes', de: 'Fachbereich wartet auf kleine Fixes' }
    },
    {
      group: 'process',
      icon: '📋',
      label: { en: 'Components tracked in a spreadsheet', de: 'Komponenten in einer Tabelle gepflegt' }
    },
    {
      group: 'process',
      icon: '🔀',
      label: { en: 'Teams overwrite each other in UAT', de: 'Teams überschreiben sich in UAT' }
    },
    { group: 'process', icon: '🧯', label: { en: 'Hotfixes skip testing', de: 'Hotfixes überspringen Tests' } },
    { group: 'tools', icon: '📦', label: { en: 'Change sets cannot delete', de: 'Change Sets können nicht löschen' } },
    {
      group: 'tools',
      icon: '🕳️',
      label: { en: 'No history of who changed what', de: 'Keine Historie, wer was geändert hat' }
    },
    {
      group: 'tools',
      icon: '🐢',
      label: { en: 'Full test runs before every release', de: 'Volle Testläufe vor jedem Release' }
    }
  ]
};

export const insight = {
  kicker: { en: '02 · Insight', de: '02 · Erkenntnis' } as Localized,
  intro: {
    en: 'Waiting longer and releasing in big batches feels safer. The research on software delivery points the other way: teams that release small changes often are also the ones with fewer failures and faster recovery.',
    de: 'Länger warten und in großen Paketen releasen fühlt sich sicherer an. Die Forschung zu Software-Delivery zeigt in die andere Richtung: Teams, die kleine Änderungen oft releasen, haben auch weniger Fehler und erholen sich schneller.'
  } as Localized,
  cardsTitle: {
    en: 'Three findings that matter for Larkspur',
    de: 'Drei Erkenntnisse, die für Larkspur zählen'
  } as Localized,
  cards: [
    {
      icon: '⚖️',
      title: { en: 'Speed and stability go together', de: 'Tempo und Stabilität gehören zusammen' },
      text: {
        en: 'DORA measures delivery with two speed and two stability metrics. Its research finds that strong teams do well on both - they do not trade one for the other.',
        de: 'DORA misst Delivery mit zwei Tempo- und zwei Stabilitäts-Kennzahlen. Die Forschung zeigt: Starke Teams sind in beidem gut - sie tauschen nicht das eine gegen das andere.'
      }
    },
    {
      icon: '🌱',
      title: { en: 'Source control comes first', de: 'Source Control kommt zuerst' },
      text: {
        en: 'Salesforce describes change sets as incompatible with source-driven development. Automated checks and deployments need the metadata in a repository first.',
        de: 'Salesforce beschreibt Change Sets als unvereinbar mit Source-Driven Development. Automatisierte Checks und Deployments brauchen die Metadaten zuerst in einem Repository.'
      }
    },
    {
      icon: '📦',
      title: { en: 'Small batches lower the risk', de: 'Kleine Pakete senken das Risiko' },
      text: {
        en: 'A release of three changes is easier to test, to review and to roll back than a release of three months.',
        de: 'Ein Release mit drei Änderungen ist leichter zu testen, zu reviewen und zurückzunehmen als ein Release mit drei Monaten Arbeit.'
      }
    }
  ]
};

export const selfcheck = {
  kicker: { en: '03 · Self-check', de: '03 · Selbstcheck' } as Localized,
  intro: {
    en: 'Place your team on each line. The result is a conversation starter, not a rating - nothing is stored or sent.',
    de: 'Ordne dein Team auf jeder Zeile ein. Das Ergebnis ist ein Gesprächsanlass, keine Bewertung - nichts wird gespeichert oder gesendet.'
  } as Localized,
  title: { en: 'Five dimensions of Salesforce delivery', de: 'Fünf Dimensionen der Salesforce-Delivery' } as Localized,
  levelNames: [
    { en: 'Starting', de: 'Am Anfang' },
    { en: 'Emerging', de: 'Im Aufbau' },
    { en: 'Established', de: 'Etabliert' },
    { en: 'Leading', de: 'Führend' }
  ],
  dimensions: [
    {
      name: { en: 'Source of truth', de: 'Quelle der Wahrheit' },
      levels: [
        { en: 'The orgs are the truth; no repository.', de: 'Die Orgs sind die Wahrheit; kein Repository.' },
        {
          en: 'A repository exists but lags behind the orgs.',
          de: 'Ein Repository existiert, hinkt den Orgs aber hinterher.'
        },
        { en: 'Every change goes through the repository.', de: 'Jede Änderung geht durch das Repository.' },
        { en: 'Orgs are rebuilt from source at any time.', de: 'Orgs lassen sich jederzeit aus der Source neu bauen.' }
      ]
    },
    {
      name: { en: 'Reviews', de: 'Reviews' },
      levels: [
        { en: 'Changes go live unreviewed.', de: 'Änderungen gehen ungeprüft live.' },
        { en: 'Reviews happen before big releases.', de: 'Reviews gibt es vor großen Releases.' },
        { en: 'Every change is reviewed in a pull request.', de: 'Jede Änderung wird im Pull Request geprüft.' },
        {
          en: 'Reviews are small, fast and shared by the team.',
          de: 'Reviews sind klein, schnell und im Team verteilt.'
        }
      ]
    },
    {
      name: { en: 'Automated checks', de: 'Automatisierte Checks' },
      levels: [
        { en: 'Tests run by hand, if at all.', de: 'Tests laufen von Hand, wenn überhaupt.' },
        { en: 'Tests run before releases.', de: 'Tests laufen vor Releases.' },
        {
          en: 'Validation and tests run on every pull request.',
          de: 'Validierung und Tests laufen bei jedem Pull Request.'
        },
        { en: 'Checks include code analysis and UI tests.', de: 'Checks umfassen Code-Analyse und UI-Tests.' }
      ]
    },
    {
      name: { en: 'Deployment', de: 'Deployment' },
      levels: [
        { en: 'Change sets, by hand.', de: 'Change Sets, von Hand.' },
        { en: 'Scripts, started by one person.', de: 'Skripte, von einer Person gestartet.' },
        { en: 'A pipeline deploys after every merge.', de: 'Eine Pipeline deployt nach jedem Merge.' },
        { en: 'Releases go out on demand, in small batches.', de: 'Releases gehen auf Abruf raus, in kleinen Paketen.' }
      ]
    },
    {
      name: { en: 'Measuring', de: 'Messen' },
      levels: [
        { en: 'Nobody knows how long a change takes.', de: 'Niemand weiß, wie lange eine Änderung braucht.' },
        { en: 'Releases are counted.', de: 'Releases werden gezählt.' },
        { en: 'Lead time and failures are tracked.', de: 'Durchlaufzeit und Fehler werden verfolgt.' },
        { en: 'The four keys steer improvement.', de: 'Die vier Kennzahlen steuern die Verbesserung.' }
      ]
    }
  ] satisfies AssessmentDimension[],
  bands: [
    {
      from: 1,
      title: { en: 'Foundation first', de: 'Erst das Fundament' },
      text: {
        en: 'Start with the repository and one pipeline for one team - every later step builds on it.',
        de: 'Mit dem Repository und einer Pipeline für ein Team anfangen - jeder spätere Schritt baut darauf auf.'
      }
    },
    {
      from: 2,
      title: { en: 'Ready to automate', de: 'Bereit zu automatisieren' },
      text: {
        en: 'The basics are there. Checks on every pull request and an automated deployment pay off now.',
        de: 'Die Grundlagen stehen. Checks bei jedem Pull Request und ein automatisiertes Deployment zahlen sich jetzt aus.'
      }
    },
    {
      from: 3,
      title: { en: 'Ready for on-demand releases', de: 'Bereit für Releases auf Abruf' },
      text: {
        en: 'Shrink the batches and measure the four keys - the next gains come from flow, not tools.',
        de: 'Pakete verkleinern und die vier Kennzahlen messen - die nächsten Gewinne kommen aus dem Fluss, nicht aus Werkzeugen.'
      }
    }
  ] satisfies AssessmentBand[]
};

/** The business case. The formula lives here, next to its assumptions, so text, calculator and tests agree. */
export const businessCase = {
  kicker: { en: '04 · Business case', de: '04 · Business Case' } as Localized,
  intro: {
    en: 'What release effort costs Larkspur today, and what changes with each lever. Move the sliders to Larkspur’s numbers - or to yours.',
    de: 'Was der Release-Aufwand Larkspur heute kostet und was sich mit jedem Hebel ändert. Schieb die Regler auf Larkspurs Zahlen - oder auf eure.'
  } as Localized,
  title: { en: 'Release effort per year', de: 'Release-Aufwand pro Jahr' } as Localized,
  inputs: [
    { id: 'releases', label: { en: 'Releases a year', de: 'Releases pro Jahr' }, min: 2, max: 52, step: 1, value: 4 },
    {
      id: 'releaseHours',
      label: { en: 'Hours of manual work per release', de: 'Stunden Handarbeit pro Release' },
      min: 8,
      max: 160,
      step: 4,
      value: 60
    },
    { id: 'hotfixes', label: { en: 'Hotfixes a year', de: 'Hotfixes pro Jahr' }, min: 0, max: 30, step: 1, value: 6 },
    {
      id: 'hotfixHours',
      label: { en: 'Hours per hotfix', de: 'Stunden pro Hotfix' },
      min: 2,
      max: 40,
      step: 1,
      value: 12
    },
    {
      id: 'rate',
      label: { en: 'Blended hourly rate (€)', de: 'Mischstundensatz (€)' },
      min: 50,
      max: 200,
      step: 5,
      value: 95
    }
  ] satisfies CalculatorInput[],
  levers: [
    { id: 'checks', label: { en: 'Checks on every pull request', de: 'Checks bei jedem Pull Request' } },
    { id: 'pipeline', label: { en: 'Automated deployment pipeline', de: 'Automatisierte Deployment-Pipeline' } },
    { id: 'delta', label: { en: 'Delta and quick deploys', de: 'Delta- und Quick-Deploys' } }
  ] satisfies CalculatorLever[],
  resultLabel: { en: 'Per year', de: 'Pro Jahr' } as Localized,
  baselineLabel: { en: 'today', de: 'heute' } as Localized,
  savedLabel: { en: 'less effort', de: 'weniger Aufwand' } as Localized,
  partRelease: { en: 'Releases', de: 'Releases' } as Localized,
  partHotfix: { en: 'Hotfixes', de: 'Hotfixes' } as Localized,
  assumptions: {
    en: 'Assumed effects: checks on every pull request avoid 40 % of hotfixes, a pipeline removes 70 % of the manual release work, delta and quick deploys save another 20 % of what remains. Calibrate them in the discovery workshop.',
    de: 'Angenommene Effekte: Checks bei jedem Pull Request vermeiden 40 % der Hotfixes, eine Pipeline erspart 70 % der Handarbeit pro Release, Delta- und Quick-Deploys sparen weitere 20 % des Rests. Im Discovery-Workshop kalibrieren.'
  } as Localized
};

export function computeCase(values: Record<string, number>, on: Record<string, boolean>): CalculatorResult {
  const { releases, releaseHours, hotfixes, hotfixHours, rate } = values;
  const baseline = (releases * releaseHours + hotfixes * hotfixHours) * rate;
  const perRelease = releaseHours * (on.pipeline ? 0.3 : 1) * (on.delta ? 0.8 : 1);
  const fixes = hotfixes * (on.checks ? 0.6 : 1);
  const release = releases * perRelease * rate;
  const hotfix = fixes * hotfixHours * rate;
  return {
    total: release + hotfix,
    baseline,
    parts: [
      { label: businessCase.partRelease, value: release },
      { label: businessCase.partHotfix, value: hotfix }
    ]
  };
}

export const euros = (value: number, locale: Locale) =>
  value.toLocaleString(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

export const roadmap = {
  kicker: { en: '05 · Roadmap', de: '05 · Roadmap' } as Localized,
  intro: {
    en: 'Three steps of two months each. Every step ends with something the teams use - not with a document.',
    de: 'Drei Schritte zu je zwei Monaten. Jeder Schritt endet mit etwas, das die Teams nutzen - nicht mit einem Dokument.'
  } as Localized,
  title: { en: 'The way there', de: 'Der Weg dorthin' } as Localized,
  steps: [
    {
      title: { en: 'Foundation', de: 'Fundament' },
      meta: { en: 'Months 1-2', de: 'Monat 1-2' },
      text: {
        en: 'One repository for all three teams, the branching model agreed, the first pipeline for the service team.',
        de: 'Ein Repository für alle drei Teams, das Branching-Modell vereinbart, die erste Pipeline für das Service-Team.'
      },
      points: [
        { en: 'Production metadata retrieved into source', de: 'Produktions-Metadaten in die Source retrievt' },
        { en: 'Checks on every pull request', de: 'Checks bei jedem Pull Request' },
        { en: 'Baseline of the four keys', de: 'Ausgangswert der vier Kennzahlen' }
      ]
    },
    {
      title: { en: 'Automate', de: 'Automatisieren' },
      meta: { en: 'Months 3-4', de: 'Monat 3-4' },
      text: {
        en: 'All teams on the pipeline, automated deployments to integration and UAT, the last change set retired.',
        de: 'Alle Teams auf der Pipeline, automatisierte Deployments nach Integration und UAT, das letzte Change Set verabschiedet.'
      },
      points: [
        { en: 'Delta deploys and quick deploy', de: 'Delta-Deploys und Quick Deploy' },
        { en: 'Post-deploy steps as code', de: 'Post-Deploy-Schritte als Code' },
        { en: 'Release notes from commits', de: 'Release Notes aus Commits' }
      ]
    },
    {
      title: { en: 'Release on demand', de: 'Release auf Abruf' },
      meta: { en: 'Months 5-6', de: 'Monat 5-6' },
      text: {
        en: 'Release weekends replaced by small releases whenever a change is ready - with the four keys showing the effect.',
        de: 'Release-Wochenenden ersetzt durch kleine Releases, sobald eine Änderung fertig ist - die vier Kennzahlen zeigen die Wirkung.'
      },
      points: [
        { en: 'Production deploys from the pipeline only', de: 'Produktions-Deploys nur noch aus der Pipeline' },
        { en: 'UI tests for the critical paths', de: 'UI-Tests für die kritischen Pfade' },
        { en: 'Monthly review of the four keys', de: 'Monatlicher Blick auf die vier Kennzahlen' }
      ]
    }
  ] satisfies Step[]
};

export const next = {
  kicker: { en: '06 · Next steps', de: '06 · Nächste Schritte' } as Localized,
  intro: {
    en: 'Three ways to start - each one small enough to begin this month.',
    de: 'Drei Wege zu starten - jeder klein genug, um noch diesen Monat zu beginnen.'
  } as Localized,
  title: { en: 'Our proposal', de: 'Unser Vorschlag' } as Localized,
  cards: [
    {
      icon: '🗺️',
      title: { en: 'Discovery workshop', de: 'Discovery-Workshop' },
      text: {
        en: 'Half a day with the three teams: the self-check together, the real numbers for the business case, the target branching model.',
        de: 'Ein halber Tag mit den drei Teams: der Selbstcheck gemeinsam, die echten Zahlen für den Business Case, das Ziel-Branching-Modell.'
      }
    },
    {
      icon: '🧪',
      title: { en: 'Pipeline pilot', de: 'Pipeline-Pilot' },
      text: {
        en: 'Four weeks with the service team: repository, checks on every pull request, automated deployment to integration.',
        de: 'Vier Wochen mit dem Service-Team: Repository, Checks bei jedem Pull Request, automatisiertes Deployment nach Integration.'
      }
    },
    {
      icon: '📈',
      title: { en: 'Four-keys baseline', de: 'Ausgangswert der vier Kennzahlen' },
      text: {
        en: 'Measure today’s lead time, release frequency, failures and recovery - so every later step shows its effect.',
        de: 'Heutige Durchlaufzeit, Release-Frequenz, Fehler und Wiederherstellung messen - damit jeder spätere Schritt seine Wirkung zeigt.'
      }
    }
  ]
};

export const sources: Source[] = [
  {
    label: 'Google Cloud - Using the Four Keys to measure your DevOps performance',
    url: 'https://cloud.google.com/blog/products/devops-sre/using-the-four-keys-to-measure-your-devops-performance',
    accessed: '2026-12-05'
  },
  {
    label: 'Salesforce Developers Blog - DevOps Center for hybrid teams (2024)',
    url: 'https://developer.salesforce.com/blogs/2024/09/devops-center-for-hybrid-teams',
    accessed: '2026-12-05'
  },
  {
    label: 'Trailhead - Source-Driven Development (Salesforce DX development model)',
    url: 'https://trailhead.salesforce.com/content/learn/modules/sfdx_dev_model/sfdx_dev_model_sdd',
    accessed: '2026-12-05'
  },
  {
    label: 'Salesforce DevOps Starter Kit - strategy guide and blueprints',
    url: 'https://svierk.github.io/salesforce-devops-starter-kit/strategy/',
    accessed: '2026-12-05'
  }
];
