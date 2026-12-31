const copy = {
  skip: ['Skip to content', 'Hoppa till innehållet'],
  navigation: ['Main navigation', 'Huvudmeny'],
  language: ['Choose language', 'Välj språk'],
  english: ['English', 'Engelska'],
  swedish: ['Swedish', 'Svenska'],
  overviewNav: ['Overview', 'Översikt'],
  featuresNav: ['Features', 'Funktioner'],
  architectureNav: ['Architecture', 'Arkitektur'],
  performanceNav: ['Performance', 'Prestanda'],
  caseStudy: ['Software development case study', 'Projekt inom systemutveckling'],
  hero: ['A full-stack banking application built with ASP.NET Core MVC, SQL Server and Azure. Explore the completed project through screenshots, recordings and technical evidence.', 'En fullstackapplikation för bankärenden, byggd med ASP.NET Core MVC, SQL Server och Azure. Se det färdiga projektet genom skärmbilder, inspelningar och tekniska underlag.'],
  source: ['View Source Code on GitHub', 'Visa källkoden på GitHub'],
  explore: ['Explore the application', 'Utforska applikationen'],
  stack: ['Application stack', 'Teknikstack'],
  overviewTitle: ['From public statistics to daily banking', 'Från publik statistik till dagliga bankärenden'],
  overview: ['Dannell Bayer built Nordhaven Bank as part of the Systemutvecklare .NET program at YH Akademin. The project combined public reporting with staff workflows backed by a relational database.', 'Dannell Bayer utvecklade Nordhaven Bank inom utbildningen Systemutvecklare .NET på YH Akademin. Projektet kombinerade publik statistik med personalens arbetsflöden i en applikation med en relationsdatabas.'],
  overviewScope: ['Visitors could explore country statistics. Signed-in staff could manage customers, work with accounts and transactions, and access tools assigned to their roles. The portfolio preserves the submitted application as a case study.', 'Besökare kunde utforska statistik per land. Inloggad personal kunde hantera kunder, arbeta med konton och transaktioner samt använda verktyg utifrån sin roll. Här presenteras den inlämnade applikationen som ett portföljprojekt.'],
  submitted: ['Completed and submitted', 'Färdigställt och inlämnat'],
  submissionDate: ['25 November 2026', '25 november 2026'],
  program: ['Program', 'Utbildning'],
  featuresTitle: ['Banking workflows', 'Arbetsflöden för bankärenden'],
  featuresIntro: ['Explore the application by workflow. Select a screenshot to enlarge it.', 'Utforska applikationens olika arbetsflöden. Välj en skärmbild för att förstora den.'],
  demoLabel: ['Screen recordings', 'Skärminspelningar'],
  demoTitle: ['See the workflows in action', 'Se arbetsflödena i praktiken'],
  demoIntro: ['Short recordings from the original application. Use the player controls to start each demonstration.', 'Korta inspelningar från den ursprungliga applikationen. Starta varje demonstration med spelarens kontroller.'],
  architectureTitle: ['Four projects, one shared data layer', 'Fyra projekt med ett gemensamt datalager'],
  architectureIntro: ['The MVC application and the console scanner use shared services. Those services access SQL Server through the data access layer. The arrows show the direction of the calls.', 'MVC-applikationen och konsolprogrammet använder gemensamma tjänster. Tjänsterna når SQL Server via datalagret. Pilarna visar anropens riktning.'],
  scannerLabel: ['Transaction review', 'Transaktionsgranskning'],
  scannerTitle: ['Suspicious activity detection', 'Identifiering av misstänkt aktivitet'],
  scannerIntro: ['The web application gives authorized staff a place to run a scan and retrieve country reports. SuspiciousActivity.Scanner runs as a standalone C# console application. Both use the shared service layer to support the transaction review workflow.', 'Webbapplikationen ger behörig personal möjlighet att starta en genomsökning och hämta rapporter per land. SuspiciousActivity.Scanner körs som ett fristående konsolprogram i C#. Båda använder det gemensamma tjänstelagret för transaktionsgranskningen.'],
  scannerReport: ['The project view, console output and report excerpt show how the workflow moves from execution to a reviewable report.', 'Projektvyn, konsolutskriften och rapportutdraget visar hur körningen leder till en rapport som kan granskas.'],
  deploymentLabel: ['Cloud deployment', 'Driftsättning i molnet'],
  deploymentTitle: ['Hosted on Microsoft Azure', 'Driftsatt i Microsoft Azure'],
  deploymentIntro: ['Nordhaven Bank used an Azure for Students subscription. Free App Service hosting and student credits for the database kept costs low.', 'Nordhaven Bank använde en Azure for Students-prenumeration. Kostnadsfri webbhosting i App Service och studentkrediter för databasen höll nere kostnaderna.'],
  retirement: ['The live deployment is being retired after the educational project. This site preserves evidence of the application and its deployment.', 'Den driftsatta miljön avvecklas efter utbildningsprojektet. Den här webbplatsen bevarar underlaget som visar hur applikationen fungerade och driftades.'],
  performanceTitle: ['Audit and monitoring', 'Granskning och övervakning'],
  auditDate: ['Lighthouse desktop audit of the original banking application · 31 December 2026', 'Lighthouse-granskning av den ursprungliga bankapplikationen på dator · 31 december 2026'],
  lcpNote: ['Largest Contentful Paint took 4.2 seconds, a clear opportunity to improve how quickly the main content appears.', 'Largest Contentful Paint tog 4,2 sekunder. Det finns utrymme att göra det huvudsakliga innehållet synligt snabbare.'],
  monitoringTitle: ['Azure App Service monitoring', 'Övervakning i Azure App Service'],
  monitoringNote: ['These observations come from the same demonstration session. The period included a startup issue that was resolved by restarting App Service.', 'Mätvärdena kommer från samma demonstrationstillfälle. Under perioden uppstod ett startproblem som löstes genom att starta om App Service.'],
  cache: ['The country-specific Top 10 customer pages used 60-second response caching to reuse responses for repeat requests.', 'Sidorna med de tio största kunderna per land använde svarscache i 60 sekunder för att återanvända svar vid upprepade förfrågningar.'],
  experienceLabel: ['Development experience', 'Utvecklingserfarenhet'],
  experienceTitle: ['Skills demonstrated', 'Tekniska färdigheter'],
  experience: ['The project brought together layered .NET development, relational database integration, atomic financial transactions, authentication and role-based authorization. It also covered Azure deployment and adapting the MVC interface to Nordhaven Bank’s visual identity.', 'Projektet kombinerade lagerindelad .NET-utveckling, integration med en relationsdatabas, atomära finansiella transaktioner, autentisering och rollbaserad behörighetsstyrning. Det omfattade också driftsättning i Azure och anpassning av MVC-gränssnittet till Nordhaven Banks visuella identitet.'],
  credit: ['Developed by Dannell Bayer.', 'Utvecklat av Dannell Bayer.'],
  education: ['Educational project · Systemutvecklare .NET, YH Akademin', 'Utbildningsprojekt · Systemutvecklare .NET, YH Akademin'],
  developerLinks: ['Developer links', 'Utvecklarens länkar'],
  portfolio: ['Portfolio', 'Portfölj'],
  languagePreferences: ['Language preferences', 'Språkinställningar'],
  copyright: ['© 2026 Dannell Bayer. All rights reserved.', '© 2026 Dannell Bayer. Alla rättigheter förbehållna.'],
  previous: ['Previous image', 'Föregående bild'],
  next: ['Next image', 'Nästa bild'],
  close: ['Close image viewer', 'Stäng bildvisaren'],
  enlarge: ['Enlarge image', 'Förstora bild'],
  fallback: ['Open the MP4 recording', 'Öppna MP4-inspelningen'],
  good: ['Good', 'Bra'],
  'needs-improvement': ['Needs improvement', 'Behöver förbättras'],
  poor: ['Poor', 'Svagt'],
  uses: ['↓ Uses', '↓ Använder'],
  reads: ['↓ Reads and writes', '↓ Läser och skriver']
};

const pictures = {
  dashboard: ['Public dashboard with customer, account and balance statistics by country', 'Publik översikt med statistik över kunder, konton och saldon per land'],
  'top-customers': ['Top 10 customers in Sweden', 'De tio största kunderna i Sverige'],
  'cashier-dashboard': ['Cashier dashboard with role-specific navigation', 'Kassörens översikt med rollanpassad meny'],
  'admin-dashboard': ['Administrator dashboard with staff tools', 'Administratörens översikt med personalverktyg'],
  login: ['Sign-in form', 'Inloggningsformulär'],
  'register-user': ['User registration and role assignment', 'Registrering av användare och tilldelning av roll'],
  'update-user': ['User administration form', 'Formulär för användaradministration'],
  'customer-search': ['Customer search and results layout', 'Kundsökning och resultatvy'],
  'create-customer': ['Customer registration confirmation', 'Bekräftelse av kundregistrering'],
  'update-customer': ['Customer update confirmation', 'Bekräftelse av ändrade kunduppgifter'],
  'account-details': ['Account view with transaction history', 'Kontovy med transaktionshistorik'],
  deposit: ['Deposit confirmation dialog', 'Bekräftelsedialog för insättning'],
  withdrawal: ['Withdrawal confirmation dialog', 'Bekräftelsedialog för uttag'],
  transfer: ['Transfer confirmation dialog', 'Bekräftelsedialog för överföring'],
  'transfer-confirmation': ['Completed transfer and transaction rows', 'Genomförd överföring med transaktionsrader'],
  'transaction-receipt': ['Deposit receipt', 'Kvitto på insättning'],
  'suspicious-activity-results': ['Scan result with country report downloads', 'Resultat från genomsökningen med nedladdningsbara landsrapporter'],
  'scanner-console': ['Standalone scanner project in the solution explorer', 'Det fristående konsolprojektet i Solution Explorer'],
  'console-app': ['Scanner console output from a completed run', 'Konsolutskrift från en slutförd genomsökning'],
  'scanner-report': ['Excerpt from a generated country report, with identifiers masked', 'Utdrag ur en genererad landsrapport med maskerade identifierare'],
  'lighthouse-desktop': ['Lighthouse desktop score overview', 'Översikt över Lighthouse-poäng för dator'],
  'lighthouse-desktop-metrics': ['Detailed Lighthouse audit measurements', 'Detaljerade mätvärden från Lighthouse-granskningen'],
  'azure-monitoring-overview': ['App Service monitoring charts from the demonstration', 'Övervakningsdiagram från demonstrationen i App Service']
};

const features = [
  [
    ['Public dashboard and statistics', 'Publik översikt och statistik'],
    ['Compare customer counts, account counts and balances across countries. Open a country’s Top 10 customer view for more detail.', 'Jämför antal kunder, antal konton och saldon mellan länder. Öppna ett lands lista över de tio största kunderna för att se mer.'],
    ['dashboard', 'top-customers']
  ],
  [
    ['Staff access and administration', 'Personalåtkomst och administration'],
    ['ASP.NET Core Identity handled sign-in. Admin and Cashier roles controlled access to staff workflows. Administrators could register and update users.', 'ASP.NET Core Identity hanterade inloggningen. Roller för administratörer och kassörer styrde åtkomsten till personalens arbetsflöden. Administratörer kunde registrera och uppdatera användare.'],
    ['admin-dashboard', 'cashier-dashboard', 'login', 'register-user', 'update-user']
  ],
  [
    ['Customers and accounts', 'Kunder och konton'],
    ['Staff could register, find and update customers, open their accounts and browse paginated transaction histories.', 'Personal kunde registrera, söka fram och uppdatera kunder, öppna deras konton och bläddra i sidindelad transaktionshistorik.'],
    ['customer-search', 'create-customer', 'update-customer', 'account-details']
  ],
  [
    ['Payments and transfers', 'Insättningar, uttag och överföringar'],
    ['Deposits, withdrawals and transfers had confirmation dialogs before submission. Staff could review the resulting receipt or transaction rows after completion.', 'Insättningar, uttag och överföringar behövde bekräftas innan de skickades in. Efteråt kunde personalen granska kvittot eller de registrerade transaktionerna.'],
    ['transfer', 'deposit', 'withdrawal', 'transfer-confirmation', 'transaction-receipt']
  ]
];

const recordings = [
  ['dashboard-demo', 'dashboard', ['Country statistics', 'Statistik per land'], ['Explore the dashboard and open a country’s Top 10 list.', 'Utforska översikten och öppna ett lands lista över de tio största kunderna.']],
  ['customer-management', 'customer-search', ['Customer search and accounts', 'Kundsökning och konton'], ['Follow the flow from a search to account history.', 'Följ flödet från kundsökning till kontohistorik.']],
  ['transfer-demo', 'transfer', ['Transfer workflow', 'Överföringsflöde'], ['See the transfer form, confirmation dialog and result.', 'Se överföringsformuläret, bekräftelsedialogen och resultatet.']],
  ['suspicious-activity-demo', 'suspicious-activity-results', ['Suspicious activity review', 'Granskning av misstänkt aktivitet'], ['See where staff initiate a scan and access country reports.', 'Se var personalen startar en genomsökning och hämtar landsrapporter.']]
];

const layers = [
  ['Web', ['MVC controllers, views and ViewModels for public and staff screens.', 'MVC-controllers, vyer och vymodeller för publika sidor och personalvyer.']],
  ['SuspiciousActivity.Scanner', ['Standalone C# console entry point for transaction scanning and reporting.', 'Fristående konsolprogram i C# för transaktionsgranskning och rapportering.']],
  ['Services', ['Shared business logic, transaction workflows and DTOs.', 'Gemensam affärslogik, transaktionsflöden och DTO:er.']],
  ['DataAccessLayer', ['Repositories and EF Core Database First integration.', 'Repositories och databasintegration med EF Core Database First.']],
  ['SQL Server', ['Relational database for banking and identity data.', 'Relationsdatabas för bank- och identitetsdata.']]
];

const concepts = [
  [['Application design', 'Applikationsdesign'], ['Dependency injection wires the layers together and supports separation of concerns. AutoMapper supports mapping between models, DTOs and ViewModels.', 'Beroendeinjektion kopplar samman lagren och underlättar ansvarsfördelningen. AutoMapper används för mappning mellan modeller, DTO:er och vymodeller.']],
  [['Data and transactions', 'Data och transaktioner'], ['The repository pattern and LINQ support data access. Atomic database transactions keep related balance changes and entries consistent.', 'Repositorymönstret och LINQ används för dataåtkomst. Atomära databastransaktioner håller samman relaterade saldoändringar och transaktionsposter.']],
  [['Web interaction', 'Interaktion i webbgränssnittet'], ['ASP.NET Core Identity and role-based authorization protect staff workflows. AJAX, pagination and response caching support efficient browsing.', 'ASP.NET Core Identity och rollbaserad behörighet skyddar personalens arbetsflöden. AJAX, sidindelning och svarscache ger stöd för effektiv navigering.']]
];

const auditScores = [
  [['Performance', 'Prestanda'], 77],
  [['Accessibility', 'Tillgänglighet'], 96],
  [['Best Practices', 'Bästa praxis'], 96],
  [['SEO', 'SEO'], 91]
];

const auditMetrics = [
  ['First Contentful Paint', ['1.0 s', '1,0 s'], 'needs-improvement'],
  ['Largest Contentful Paint', ['4.2 s', '4,2 s'], 'poor'],
  ['Total Blocking Time', '0 ms', 'good'],
  ['Cumulative Layout Shift', ['0.001', '0,001'], 'good'],
  ['Speed Index', ['1.0 s', '1,0 s'], 'good']
];

const azureMetrics = [
  [['Average response time', 'Genomsnittlig svarstid'], ['251.29 ms', '251,29 ms']],
  [['HTTP requests', 'HTTP-förfrågningar'], '416'],
  [['HTTP 5xx errors', 'HTTP 5xx-fel'], '8'],
  [['File system usage', 'Använt filsystemutrymme'], '197 MB']
];

const cloudFacts = [
  [['Subscription', 'Prenumeration'], 'Azure for Students'],
  [['Web hosting', 'Webbhosting'], ['Azure App Service · Free F1 · Windows', 'Azure App Service · Free F1 · Windows']],
  [['Database', 'Databas'], ['Azure SQL Database · Basic tier', 'Azure SQL Database · Basic']],
  [['Region', 'Region'], 'Sweden Central']
];
