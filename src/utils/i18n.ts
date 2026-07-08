export type Language = 'it' | 'en';

type TranslationValue = string | { [key: string]: string | TranslationValue };

const translations: Record<Language, Record<string, TranslationValue>> = {
  it: {
    app: {
      title: 'HVO Mix',
      settings: 'Impostazioni',
      close: 'Chiudi',
      save: 'Salva',
      confirm: 'Conferma Rifornimento',
      confirmed: 'Rifornimento confermato!',
    },
    labels: {
      hvoCurrent: 'HVO attuale',
      hvoDesired: 'HVO desiderato',
      tankCapacity: 'Capacità serbatoio',
      tankCapacityUnit: 'litri',
      fillLevel: 'Pieno al',
      fillMode: 'Livello carburante attuale',
      notches: 'Tacche',
      percentage: 'Percentuale',
      notchesFilled: 'Tacche piene',
      totalNotches: 'Tacche totali',
      fuelType: 'Tipo carburante',
      hvoPure: 'HVO puro (100%)',
      language: 'Lingua',
      notchCount: 'Numero tacche serbatoio',
    },
    result: {
      add: 'Aggiungi',
      liters: 'L',
      fuel: 'Carburante',
      finalSituation: 'Situazione finale',
      hvo: 'HVO',
      diesel: 'Diesel',
      total: 'Totale',
      hvoPercentage: 'HVO',
      dieselPercentage: 'Diesel',
      currentInTank: 'Attualmente nel serbatoio',
      toAdd: 'Da aggiungere',
      final: 'Finale',
      notAchievable: 'Obiettivo non raggiungibile',
      maxAchievable: 'Massimo raggiungibile:',
      fillToMax: 'Riempiendo completamente il serbatoio ottieni:',
      noRefuelNeeded: 'Nessun rifornimento necessario',
      fillFields: 'Compila i campi per vedere il risultato',
      bestApproximation: 'Migliore approssimazione',
      separatePumps: 'HVO puro + Diesel',
    },
    errors: {
      invalidInput: 'Inserisci un valore valido',
      capacityRequired: 'Inserisci la capacità del serbatoio',
      hvoDesiredGreater: "L'HVO desiderato deve essere maggiore dell'HVO attuale",
      eniNotEnough: "L'HVO desiderato deve essere maggiore dell'HVO attuale",
      fillLevelRequired: 'Il serbatoio deve essere almeno parzialmente pieno',
    },
    settings: {
      title: 'Impostazioni',
      languageSection: 'Lingua / Language',
      fillModeSection: 'Modalità riempimento',
      tankSection: 'Serbatoio',
      preferencesSection: 'Preferenze',
      themeSection: 'Tema',
      notchCountDescription: 'Imposta il numero di tacche del tuo veicolo (es. 8, 12)',
      firstLaunchTitle: 'Benvenuto!',
      firstLaunchDescription: 'Configura la tua auto per iniziare.',
      lightTheme: 'Chiaro',
      darkTheme: 'Scuro',
      infoSection: 'Info',
      legalNoticeLink: 'Note Legali & Info',
    },
    history: {
      title: 'Storico pieni',
      empty: 'Nessun rifornimento confermato ancora.',
      target: 'Target',
      current: 'Attuale',
      hvoAdded: 'HVO aggiunto',
      dieselAdded: 'Diesel aggiunto',
      exportBackup: 'Esporta Backup',
      importBackup: 'Importa Backup',
      backupExported: 'Backup esportato con successo!',
      backupImported: 'Backup importato con successo!',
      backupSection: 'Backup Storico',
    },
    fuelType: {
      hvo: 'HVO puro',
    },
    guide: {
      title: 'Guida',
      content: 'Questa applicazione calcola quanto HVO e diesel aggiungere al serbatoio per ottenere la percentuale desiderata di HVO. Imposta la capacità del serbatoio, il livello corrente, l\'HVO desiderato e scegli il metodo di misurazione (percentuale o tacche).',
    },
    disclaimer: {
      title: 'Note Legali & Info',
      checkbox: 'Ho letto, compreso e accetto i termini di limitazione assoluta della responsabilità',
      acceptButton: 'Accedi all\'Applicazione',
      footerLink: 'Note Legali & Info',
      content: 'INFORMATIVA LEGALE E LIMITAZIONE ASSOLUTA DI RESPONSABILITÀ\n\nL\'applicazione "HVO Mix" è uno strumento software sperimentale fornito "COSÌ COM\'È" (AS IS), sviluppato a scopo puramente illustrativo e didattico con il supporto di agenti di Intelligenza Artificiale Generativa.\n\nUtilizzando questa applicazione, l\'utente finale ACCETTA INTEGRALMENTE e SENZA RISERVE le seguenti clausole di esclusione di responsabilità:\n\n1. ESCLUSIONE DI GARANZIA SUI DATI: I calcoli, le proporzioni, i volumi di erogazione e le percentuali finali di HVO/Diesel forniti dall\'applicazione sono stime teoriche puramente matematiche. Non viene fornita alcuna garanzia, esplicita o implicita, riguardo all\'accuratezza, precisione, affidabilità o idoneità chimica e tecnica dei risultati generati.\n\n2. RESPONSABILITÀ ESCLUSIVA DELL\'UTENTE: L\'utente si assume il 100% dei rischi e delle responsabilità derivanti dall\'immissione di carburante nel proprio veicolo. È dovere esclusivo dell\'utente verificare sul manuale d\'uso del costruttore la compatibilità del proprio motore con l\'HVO (puro o miscelato) e con il Diesel commerciale.\n\n3. MANLEVA E LIBERATORIA ASSOLUTA: In nessun caso lo sviluppatore, l\'editore, i distributori o i creatori di questo software potranno essere ritenuti responsabili per danni di qualsiasi natura — inclusi, a titolo esemplificativo ma non esaustivo: danni diretti o indiretti al motore, al sistema di iniezione, ai filtri anti-particolato, perdita di garanzia del veicolo, guasti meccanici, appuntamenti persi o lesioni personali — derivanti dall\'uso, dal cattivo uso, da errori di calcolo del software o dall\'affidamento riposto nelle informazioni fornite dall\'applicazione.\n\n4. NATURA DELLO SVILUPPO (AI): L\'utente prende atto che il software è stato generato tramite modelli di linguaggio automatizzati e potrebbe contenere bug, errori logici o comportamenti imprevisti. L\'utilizzo avviene a totale rischio e pericolo dell\'utilizzatore.\n\nSe non concordi con uno solo di questi termini, sei tenuto a disinstallare e non utilizzare l\'applicazione.',
    },
  },
  en: {
    app: {
      title: 'HVO Mix',
      settings: 'Settings',
      close: 'Close',
      save: 'Save',
      confirm: 'Confirm Refuel',
      confirmed: 'Refuel confirmed!',
    },
    labels: {
      hvoCurrent: 'Current HVO',
      hvoDesired: 'Desired HVO',
      tankCapacity: 'Tank capacity',
      tankCapacityUnit: 'liters',
      fillLevel: 'Fill level',
      fillMode: 'Current fuel level',
      notches: 'Notches',
      percentage: 'Percentage',
      notchesFilled: 'Notches filled',
      totalNotches: 'Total notches',
      fuelType: 'Fuel type',
      hvoPure: 'Pure HVO (100%)',
      language: 'Language',
      notchCount: 'Number of tank notches',
    },
    result: {
      add: 'Add',
      liters: 'L',
      fuel: 'Fuel',
      finalSituation: 'Final situation',
      hvo: 'HVO',
      diesel: 'Diesel',
      total: 'Total',
      hvoPercentage: 'HVO',
      dieselPercentage: 'Diesel',
      currentInTank: 'Currently in tank',
      toAdd: 'To add',
      final: 'Final',
      notAchievable: 'Target not achievable',
      maxAchievable: 'Maximum achievable:',
      fillToMax: 'By filling the tank completely you get:',
      noRefuelNeeded: 'No refuel needed',
      fillFields: 'Fill in the fields to see the result',
      bestApproximation: 'Best approximation',
      separatePumps: 'Pure HVO + Diesel',
    },
    errors: {
      invalidInput: 'Please enter a valid value',
      capacityRequired: 'Please enter tank capacity',
      hvoDesiredGreater: 'Desired HVO must be greater than current HVO',
      eniNotEnough: 'Desired HVO must be greater than current HVO',
      fillLevelRequired: 'Tank must be at least partially filled',
    },
    settings: {
      title: 'Settings',
      languageSection: 'Language',
      fillModeSection: 'Fill mode',
      tankSection: 'Tank',
      preferencesSection: 'Preferences',
      themeSection: 'Theme',
      notchCountDescription: 'Set the number of notches for your vehicle (e.g. 8, 12)',
      firstLaunchTitle: 'Welcome!',
      firstLaunchDescription: 'Configure your car to get started.',
      lightTheme: 'Light',
      darkTheme: 'Dark',
      infoSection: 'Info',
      legalNoticeLink: 'Legal Notice & Info',
    },
    history: {
      title: 'Refuel history',
      empty: 'No refuels recorded yet.',
      target: 'Target',
      current: 'Current',
      hvoAdded: 'HVO added',
      dieselAdded: 'Diesel added',
      exportBackup: 'Export Backup',
      importBackup: 'Import Backup',
      backupExported: 'Backup exported successfully!',
      backupImported: 'Backup imported successfully!',
      backupSection: 'History Backup',
    },
    fuelType: {
      hvo: 'Pure HVO',
    },
    guide: {
      title: 'Guide',
      content: 'This application calculates how much HVO and diesel to add to the tank to achieve your desired HVO percentage. Set the tank capacity, current fuel level, desired HVO percentage, and choose your measurement method (percentage or notches).',
    },
    disclaimer: {
      title: 'Legal Notice & Info',
      checkbox: 'I have read, understood and accept the terms of absolute limitation of liability',
      acceptButton: 'Access the Application',
      footerLink: 'Legal Notice & Info',
      content: 'LEGAL INFORMATION AND ABSOLUTE LIMITATION OF LIABILITY\n\nThe "HVO Mix" application is an experimental software tool provided "AS IS", developed for purely illustrative and educational purposes with the support of Generative Artificial Intelligence agents.\n\nBy using this application, the end user FULLY AND UNCONDITIONALLY ACCEPTS the following disclaimers:\n\n1. DISCLAIMER OF WARRANTY ON DATA: The calculations, proportions, dispensing volumes and final HVO/Diesel percentages provided by the application are purely mathematical theoretical estimates. No warranty, express or implied, is given regarding the accuracy, precision, reliability or chemical and technical suitability of the generated results.\n\n2. SOLE USER RESPONSIBILITY: The user assumes 100% of the risks and responsibilities arising from putting fuel into their vehicle. It is the user\'s sole duty to verify in the manufacturer\'s manual the compatibility of their engine with HVO (pure or blended) and commercial Diesel.\n\n3. ABSOLUTE RELEASE AND INDEMNITY: In no event shall the developer, publisher, distributors or creators of this software be held liable for damages of any nature — including, but not limited to: direct or indirect damage to the engine, injection system, particulate filters, loss of vehicle warranty, mechanical failures, missed appointments or personal injury — arising from the use, misuse, software calculation errors or reliance on the information provided by the application.\n\n4. NATURE OF DEVELOPMENT (AI): The user acknowledges that the software was generated through automated language models and may contain bugs, logic errors or unexpected behaviors. Use is at the user\'s sole risk and peril.\n\nIf you do not agree with any of these terms, you must uninstall and not use the application.',
    },
  },
};

export function t(lang: Language, path: string): string {
  const keys = path.split('.');
  let value: TranslationValue = translations[lang];
  
  for (const key of keys) {
    if (typeof value === 'object' && value !== null && key in value) {
      value = value[key];
    } else {
      return path;
    }
  }
  
  return typeof value === 'string' ? value : path;
}

export function getLanguageLabel(lang: Language): string {
  return lang === 'it' ? 'Italiano' : 'English';
}