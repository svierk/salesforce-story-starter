import type { Localized } from '../../i18n';
import type { CompareExample } from '../../kit/Compare';
import type { MapGroup } from '../../kit/FilterMap';
import type { Step } from '../../kit/Steps';
import type { Chapter, Hero, QuizContent, Source } from '../../kit/types';

/** Sample training module: every text of the story, English first, German optional. */

export const hero: Hero = {
  eyebrow: { en: 'Training · Salesforce DevOps', de: 'Training · Salesforce DevOps' },
  titleA: { en: 'Salesforce DevOps', de: 'Salesforce DevOps' },
  titleB: { en: 'in 10 minutes', de: 'in 10 Minuten' },
  lead: {
    en: 'Why teams move from change sets to source control, how a change travels from a branch to production, and how you know it is working - with one thing to try this week.',
    de: 'Warum Teams von Change Sets auf Source Control umsteigen, wie eine Änderung vom Branch in die Produktion kommt und woran man merkt, dass es funktioniert - mit einer Sache zum Ausprobieren in dieser Woche.'
  },
  meta: [
    { en: '⏱ ≈ 10 min', de: '⏱ ≈ 10 Min.' },
    { en: '👥 Admins, developers, leads', de: '👥 Admins, Entwickler:innen, Leads' },
    { en: '✦ Quiz at the end', de: '✦ Quiz am Ende' }
  ]
};

export const chapters: Chapter[] = [
  {
    id: 'why',
    title: { en: 'Why source beats clicks', de: 'Warum Source besser ist als Klicks' },
    short: { en: 'Why', de: 'Warum' }
  },
  {
    id: 'flow',
    title: { en: 'From a change to production', de: 'Von der Änderung bis zur Produktion' },
    short: { en: 'The flow', de: 'Der Ablauf' }
  },
  {
    id: 'measure',
    title: { en: 'How you know it works', de: 'Woran man merkt, dass es wirkt' },
    short: { en: 'Measure', de: 'Messen' }
  },
  {
    id: 'try',
    title: { en: 'Try it this week', de: 'Probier es diese Woche' },
    short: { en: 'Try it', de: 'Ausprobieren' }
  }
];

export const chapter = (id: string) => chapters.find((item) => item.id === id)!;

export const why = {
  kicker: { en: 'Chapter 1', de: 'Kapitel 1' } as Localized,
  intro: {
    en: 'Change sets move metadata between connected orgs by hand. Source-driven development keeps the metadata in a Git repository - the single source of truth that every org is built from.',
    de: 'Change Sets bewegen Metadaten von Hand zwischen verbundenen Orgs. Source-Driven Development hält die Metadaten in einem Git-Repository - der einen Quelle der Wahrheit, aus der jede Org gebaut wird.'
  } as Localized,
  compareTitle: { en: 'The same job, before and after', de: 'Dieselbe Aufgabe, vorher und nachher' } as Localized,
  compareIntro: {
    en: 'Drag the slider. Each tab is a situation every Salesforce team knows.',
    de: 'Zieh den Regler. Jeder Tab ist eine Situation, die jedes Salesforce-Team kennt.'
  } as Localized,
  noteLabel: { en: 'What it changes', de: 'Was sich ändert' } as Localized,
  examples: [
    {
      name: { en: 'Moving a change', de: 'Eine Änderung bewegen' },
      before: {
        en: 'Click through a change set, hope no component is missing, upload, wait, deploy in the target org.',
        de: 'Change Set zusammenklicken, hoffen, dass keine Komponente fehlt, hochladen, warten, in der Ziel-Org deployen.'
      },
      after: {
        en: 'Retrieve the change into a branch, open a pull request, let the pipeline validate and deploy it.',
        de: 'Änderung in einen Branch retrieven, Pull Request öffnen, die Pipeline validiert und deployt.'
      },
      note: {
        en: 'The list of components is in the commit - nobody has to remember it.',
        de: 'Die Liste der Komponenten steht im Commit - niemand muss sie sich merken.'
      }
    },
    {
      name: { en: 'Which version is where?', de: 'Welche Version ist wo?' },
      before: {
        en: 'Compare the orgs by hand or ask around who changed the flow in UAT last week.',
        de: 'Orgs von Hand vergleichen oder herumfragen, wer letzte Woche den Flow in UAT geändert hat.'
      },
      after: {
        en: 'Every org matches a branch. The history shows who changed what, when and why.',
        de: 'Jede Org entspricht einem Branch. Die Historie zeigt, wer was wann und warum geändert hat.'
      },
      note: {
        en: 'Audits and onboarding get easier: the repository tells the story.',
        de: 'Audits und Onboarding werden leichter: Das Repository erzählt die Geschichte.'
      }
    },
    {
      name: { en: 'Checking a change', de: 'Eine Änderung prüfen' },
      before: {
        en: 'Tests and a code review happen if someone has time - often right before the release weekend.',
        de: 'Tests und Code Review passieren, wenn jemand Zeit hat - oft kurz vor dem Release-Wochenende.'
      },
      after: {
        en: 'Every pull request runs a validation deploy, the tests and a static code analysis automatically.',
        de: 'Jeder Pull Request startet automatisch einen Validierungs-Deploy, die Tests und eine statische Code-Analyse.'
      },
      note: {
        en: 'Problems show up minutes after the change, not days later.',
        de: 'Probleme zeigen sich Minuten nach der Änderung, nicht Tage später.'
      }
    },
    {
      name: { en: 'Taking a change back', de: 'Eine Änderung zurücknehmen' },
      before: {
        en: 'Rebuild the old state by hand - change sets cannot delete components.',
        de: 'Den alten Stand von Hand nachbauen - Change Sets können keine Komponenten löschen.'
      },
      after: {
        en: 'Revert the commit and let the pipeline deploy the previous state, including deletions.',
        de: 'Commit zurücknehmen und die Pipeline den vorherigen Stand deployen lassen, inklusive Löschungen.'
      },
      note: {
        en: 'A rollback becomes a normal change instead of an emergency.',
        de: 'Ein Rollback wird zu einer normalen Änderung statt zu einem Notfall.'
      }
    }
  ] satisfies CompareExample[]
};

export const flow = {
  kicker: { en: 'Chapter 2', de: 'Kapitel 2' } as Localized,
  intro: {
    en: 'Five steps take a change from an idea to production. The tools differ between teams; the steps stay the same.',
    de: 'Fünf Schritte bringen eine Änderung von der Idee in die Produktion. Die Werkzeuge unterscheiden sich von Team zu Team, die Schritte bleiben gleich.'
  } as Localized,
  stepsTitle: { en: 'The five steps', de: 'Die fünf Schritte' } as Localized,
  stepsIntro: {
    en: 'Click a step to see what happens and who does it.',
    de: 'Klick auf einen Schritt, um zu sehen, was passiert und wer es tut.'
  } as Localized,
  steps: [
    {
      title: { en: 'Start a branch', de: 'Branch anlegen' },
      meta: { en: 'Everyone', de: 'Alle' },
      text: {
        en: 'Every story gets its own branch, named after the work item - e.g. feature/123-discount-approval.',
        de: 'Jede Story bekommt einen eigenen Branch, benannt nach dem Work Item - z. B. feature/123-discount-approval.'
      },
      points: [
        { en: 'Start from the branch the team agreed on', de: 'Vom vereinbarten Branch aus starten' },
        { en: 'One story per branch keeps reviews small', de: 'Eine Story pro Branch hält Reviews klein' }
      ]
    },
    {
      title: { en: 'Build and retrieve', de: 'Bauen und retrieven' },
      meta: { en: 'Admins, developers', de: 'Admins, Entwickler:innen' },
      text: {
        en: 'Build in a sandbox or scratch org - clicks or code - and retrieve the changed metadata into the branch.',
        de: 'In einer Sandbox oder Scratch Org bauen - per Klick oder Code - und die geänderten Metadaten in den Branch retrieven.'
      },
      points: [
        { en: 'sf project retrieve start pulls the changes', de: 'sf project retrieve start holt die Änderungen' },
        {
          en: 'Commit with a message that says why, not only what',
          de: 'Commit-Nachricht sagt warum, nicht nur was'
        }
      ]
    },
    {
      title: { en: 'Pull request and checks', de: 'Pull Request und Checks' },
      meta: { en: 'Pipeline, reviewer', de: 'Pipeline, Reviewer:in' },
      text: {
        en: 'The pull request starts the checks: a validation deploy without saving, the tests, a static code analysis. A colleague reviews.',
        de: 'Der Pull Request startet die Checks: einen Validierungs-Deploy ohne Speichern, die Tests, eine statische Code-Analyse. Eine Kollegin oder ein Kollege reviewt.'
      },
      points: [
        { en: 'Red checks block the merge', de: 'Rote Checks blockieren den Merge' },
        {
          en: 'The review looks at intent, the checks at mechanics',
          de: 'Das Review schaut auf die Absicht, die Checks auf die Mechanik'
        }
      ]
    },
    {
      title: { en: 'Merge and deploy', de: 'Mergen und deployen' },
      meta: { en: 'Pipeline', de: 'Pipeline' },
      text: {
        en: 'After the merge, the pipeline deploys to the first shared org, e.g. integration - only what changed.',
        de: 'Nach dem Merge deployt die Pipeline in die erste gemeinsame Org, z. B. Integration - nur was sich geändert hat.'
      },
      points: [
        { en: 'Delta deploys keep it fast', de: 'Delta-Deploys halten es schnell' },
        { en: 'Post-deploy steps run as code, not by hand', de: 'Post-Deploy-Schritte laufen als Code, nicht von Hand' }
      ]
    },
    {
      title: { en: 'Promote', de: 'Promoten' },
      meta: { en: 'Release manager, product owner', de: 'Release Manager:in, Product Owner' },
      text: {
        en: 'The change moves on to UAT and production - the same package of metadata, tested at every stage.',
        de: 'Die Änderung wandert weiter nach UAT und Produktion - dasselbe Paket an Metadaten, auf jeder Stufe getestet.'
      },
      points: [
        { en: 'How changes are promoted is a team decision', de: 'Wie promotet wird, entscheidet das Team' },
        { en: 'Production only gets what UAT has seen', de: 'Produktion bekommt nur, was UAT gesehen hat' }
      ]
    }
  ] satisfies Step[],
  mapTitle: { en: 'Practices that make the flow work', de: 'Praktiken, die den Ablauf tragen' } as Localized,
  mapIntro: {
    en: 'Filter by stage. You do not need all of them on day one - start with the source ones.',
    de: 'Nach Stufe filtern. Am ersten Tag braucht es nicht alle - fang mit den Source-Praktiken an.'
  } as Localized,
  groups: [
    { id: 'source', label: { en: 'Source', de: 'Source' }, tone: 'accent-1' },
    { id: 'checks', label: { en: 'Checks', de: 'Checks' }, tone: 'accent-2' },
    { id: 'release', label: { en: 'Release', de: 'Release' }, tone: 'accent-3' }
  ] satisfies MapGroup[],
  practices: [
    { group: 'source', icon: '🌱', label: { en: 'One branch per story', de: 'Ein Branch pro Story' } },
    { group: 'source', icon: '📝', label: { en: 'Conventional commits', de: 'Conventional Commits' } },
    { group: 'source', icon: '🧭', label: { en: 'Source tracking in sandboxes', de: 'Source Tracking in Sandboxes' } },
    { group: 'source', icon: '🙈', label: { en: 'A clean .forceignore', de: 'Eine saubere .forceignore' } },
    { group: 'checks', icon: '🧪', label: { en: 'Apex tests on every PR', de: 'Apex-Tests bei jedem PR' } },
    { group: 'checks', icon: '⚡', label: { en: 'Jest tests for LWC', de: 'Jest-Tests für LWC' } },
    { group: 'checks', icon: '🔎', label: { en: 'Static code analysis', de: 'Statische Code-Analyse' } },
    { group: 'checks', icon: '✅', label: { en: 'Validation deploy (dry run)', de: 'Validierungs-Deploy (Dry Run)' } },
    { group: 'release', icon: '🚀', label: { en: 'Delta deploys', de: 'Delta-Deploys' } },
    {
      group: 'release',
      icon: '⏩',
      label: { en: 'Quick deploy after validation', de: 'Quick Deploy nach Validierung' }
    },
    { group: 'release', icon: '🌿', label: { en: 'A branch per environment', de: 'Ein Branch pro Umgebung' } },
    { group: 'release', icon: '📣', label: { en: 'Release notes from commits', de: 'Release Notes aus Commits' } }
  ]
};

export const measure = {
  kicker: { en: 'Chapter 3', de: 'Kapitel 3' } as Localized,
  intro: {
    en: 'DORA, the research programme behind the State of DevOps reports, measures software delivery with four key metrics: two for speed, two for stability. Good teams improve both at once.',
    de: 'DORA, das Forschungsprogramm hinter den State-of-DevOps-Reports, misst Software-Delivery mit vier Kennzahlen: zwei für Tempo, zwei für Stabilität. Gute Teams verbessern beide gleichzeitig.'
  } as Localized,
  keysTitle: { en: 'The four keys', de: 'Die vier Kennzahlen' } as Localized,
  keys: [
    {
      icon: '🚀',
      title: { en: 'Deployment frequency', de: 'Deployment-Frequenz' },
      text: {
        en: 'How often the team releases to production successfully. Speed.',
        de: 'Wie oft das Team erfolgreich in Produktion released. Tempo.'
      }
    },
    {
      icon: '⏱',
      title: { en: 'Lead time for changes', de: 'Durchlaufzeit von Änderungen' },
      text: {
        en: 'How long a committed change takes to reach production. Speed.',
        de: 'Wie lange eine committete Änderung bis in die Produktion braucht. Tempo.'
      }
    },
    {
      icon: '🧯',
      title: { en: 'Change failure rate', de: 'Fehlerquote von Änderungen' },
      text: {
        en: 'The share of deployments that cause a failure in production. Stability.',
        de: 'Der Anteil der Deployments, die in Produktion einen Fehler verursachen. Stabilität.'
      }
    },
    {
      icon: '🔁',
      title: { en: 'Time to restore service', de: 'Zeit bis zur Wiederherstellung' },
      text: {
        en: 'How long it takes to recover from a failure in production. Stability.',
        de: 'Wie lange es dauert, sich von einem Fehler in Produktion zu erholen. Stabilität.'
      }
    }
  ]
};

export const tryIt = {
  kicker: { en: 'Chapter 4', de: 'Kapitel 4' } as Localized,
  intro: {
    en: 'Pick one and do it this week. Ticks stay in your browser - nothing is sent anywhere.',
    de: 'Such dir eins aus und mach es diese Woche. Die Haken bleiben in deinem Browser - nichts wird irgendwohin geschickt.'
  } as Localized,
  checklistTitle: { en: 'Six small first steps', de: 'Sechs kleine erste Schritte' } as Localized,
  items: [
    {
      title: { en: 'Find the repository', de: 'Das Repository finden' },
      text: {
        en: 'Where does your project keep its metadata? If nowhere, that is the first finding.',
        de: 'Wo hält euer Projekt seine Metadaten? Wenn nirgends, ist das die erste Erkenntnis.'
      }
    },
    {
      title: { en: 'Retrieve one change', de: 'Eine Änderung retrieven' },
      text: {
        en: 'Change a field description in a sandbox and retrieve it with sf project retrieve start.',
        de: 'Eine Feldbeschreibung in einer Sandbox ändern und mit sf project retrieve start retrieven.'
      }
    },
    {
      title: { en: 'Read a pull request', de: 'Einen Pull Request lesen' },
      text: {
        en: 'Open a merged pull request of your team and read the checks that ran.',
        de: 'Einen gemergten Pull Request eures Teams öffnen und die gelaufenen Checks lesen.'
      }
    },
    {
      title: { en: 'Run the tests locally', de: 'Die Tests lokal laufen lassen' },
      text: {
        en: 'Run the Apex or Jest tests of one component yourself.',
        de: 'Die Apex- oder Jest-Tests einer Komponente selbst laufen lassen.'
      }
    },
    {
      title: { en: 'Count the releases', de: 'Die Releases zählen' },
      text: {
        en: 'How many production releases did your project have in the last three months?',
        de: 'Wie viele Produktions-Releases hatte euer Projekt in den letzten drei Monaten?'
      }
    },
    {
      title: { en: 'Ask one question', de: 'Eine Frage stellen' },
      text: {
        en: 'Ask your release manager which step of the flow hurts most - and why.',
        de: 'Frag eure:n Release Manager:in, welcher Schritt des Ablaufs am meisten weh tut - und warum.'
      }
    }
  ]
};

export const quiz: QuizContent = {
  title: { en: 'Check yourself', de: 'Teste dich' },
  intro: { en: 'Four questions, one minute.', de: 'Vier Fragen, eine Minute.' },
  questions: [
    {
      question: {
        en: 'What is the source of truth in source-driven development?',
        de: 'Was ist in Source-Driven Development die Quelle der Wahrheit?'
      },
      options: [
        { en: 'The production org', de: 'Die Produktions-Org' },
        { en: 'The Git repository', de: 'Das Git-Repository' },
        { en: 'The latest change set', de: 'Das neueste Change Set' }
      ],
      answer: 1,
      why: {
        en: 'Every org is built from the repository - orgs follow the source, not the other way round.',
        de: 'Jede Org wird aus dem Repository gebaut - Orgs folgen der Source, nicht umgekehrt.'
      }
    },
    {
      question: {
        en: 'What runs when a pull request is opened?',
        de: 'Was läuft, wenn ein Pull Request geöffnet wird?'
      },
      options: [
        { en: 'The deployment to production', de: 'Das Deployment in Produktion' },
        { en: 'Nothing until the release weekend', de: 'Nichts bis zum Release-Wochenende' },
        { en: 'A validation deploy, tests and code analysis', de: 'Ein Validierungs-Deploy, Tests und Code-Analyse' }
      ],
      answer: 2,
      why: {
        en: 'The checks run on every pull request, so problems show up minutes after the change.',
        de: 'Die Checks laufen bei jedem Pull Request, damit Probleme Minuten nach der Änderung auffallen.'
      }
    },
    {
      question: {
        en: 'Which of these is a stability metric?',
        de: 'Welche davon ist eine Stabilitäts-Kennzahl?'
      },
      options: [
        { en: 'Change failure rate', de: 'Fehlerquote von Änderungen' },
        { en: 'Deployment frequency', de: 'Deployment-Frequenz' },
        { en: 'Lead time for changes', de: 'Durchlaufzeit von Änderungen' }
      ],
      answer: 0,
      why: {
        en: 'Change failure rate and time to restore measure stability; the other two measure speed.',
        de: 'Fehlerquote und Wiederherstellungszeit messen Stabilität, die anderen beiden Tempo.'
      }
    },
    {
      question: {
        en: 'What can a change set not do?',
        de: 'Was kann ein Change Set nicht?'
      },
      options: [
        { en: 'Move a custom field', de: 'Ein Custom Field bewegen' },
        { en: 'Delete a component in the target org', de: 'Eine Komponente in der Ziel-Org löschen' },
        { en: 'Deploy to a sandbox', de: 'In eine Sandbox deployen' }
      ],
      answer: 1,
      why: {
        en: 'Deletions need destructive changes - a deployment from source handles them.',
        de: 'Löschungen brauchen Destructive Changes - ein Deployment aus der Source erledigt das.'
      }
    }
  ]
};

export const sources: Source[] = [
  {
    label: 'Trailhead - Source-Driven Development (Salesforce DX development model)',
    url: 'https://trailhead.salesforce.com/content/learn/modules/sfdx_dev_model/sfdx_dev_model_sdd',
    accessed: '2026-12-05'
  },
  {
    label: 'Salesforce Developers - Salesforce Development Models',
    url: 'https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/development-models.html',
    accessed: '2026-12-05'
  },
  {
    label: 'Salesforce Developers Blog - DevOps Center for hybrid teams (2024)',
    url: 'https://developer.salesforce.com/blogs/2024/09/devops-center-for-hybrid-teams',
    accessed: '2026-12-05'
  },
  {
    label: 'Google Cloud - Using the Four Keys to measure your DevOps performance',
    url: 'https://cloud.google.com/blog/products/devops-sre/using-the-four-keys-to-measure-your-devops-performance',
    accessed: '2026-12-05'
  },
  {
    label: 'Salesforce DevOps Starter Kit - building blocks and strategy guide',
    url: 'https://github.com/svierk/salesforce-devops-starter-kit',
    accessed: '2026-12-05'
  }
];
