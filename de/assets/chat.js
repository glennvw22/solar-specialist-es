/* Chatvenster van Uiterst Groen Energietechniek .
   Eén IIFE, geen bibliotheken, niets in localStorage of cookies.
   De bot geeft zelf antwoorden in zinnen. De kennis komt uit assets/chatkennis.js (vraag-antwoordparen die
   bij het bouwen uit de pagina's van de site zijn gehaald); foutcodes komen uit assets/zoekindex.js.
   Vaste zinnen van de bot staan per taal in de tabel T; de taal komt uit window.TAAL. */
(() => {
'use strict';

/* ---------- teksten ---------- */
const T = {
  nl: {
    open: 'Chat openen', sluit: 'Chat sluiten', titel: 'Uiterst Groen',
    sub: 'Stel uw vraag. Liever een mens? Dat kan altijd.',
    voet: 'Deze assistent geeft vaste antwoorden uit de site.',
    hallo: 'Goedendag. Waar kan ik u mee helpen?',
    chips: {
      afspraak: 'Afspraak maken', storing: 'Storing melden', showroom: 'Showroom bezoeken', mens: 'Iemand spreken',
      prijs: 'Wat kost het?', subsidie: 'Is er subsidie?', duur: 'Hoe lang duurt het?', passen: 'Kan dat bij mij?',
      ja: 'Ja', nee: 'Nee', weet: 'Weet ik niet'
    },
    label: 'Uw vraag', plaats: 'Typ uw vraag', stuur: 'Verstuur',
    gevaar: 'Bij brand of direct gevaar: bel 112.',
    afspraak: 'De showroom aan de Markt 10B in Kerkrade is alleen open op afspraak. Zomaar binnenlopen kan niet.',
    afspraakKnop: 'Maak een afspraak',
    schouw: 'Bij een schouw komt Serge bij u thuis kijken naar uw dak, meterkast en de plek van de installatie.',
    schouwKnop: 'Kies een moment',
    verkoop: 'In een verkoopgesprek bespreekt Vincent met u wat bij uw huis past, in de showroom of bij u thuis.',
    verkoopKnop: 'Plan een gesprek',
    storing: 'Een storing melden kan ook zonder in te loggen. Op de storingspagina vult u in wat u merkt. Weet u de foutcode? Dan kunt u die eerst opzoeken.',
    storingKnop: 'Storing melden', codesKnop: 'Foutcodes bekijken',
    storingVraag: 'Vervelend. Om welk apparaat gaat het?',
    storingBij: {
      zonnepanelen: 'Storing bij mijn zonnepanelen', thuisbatterij: 'Storing bij mijn thuisbatterij',
      warmtepomp: 'Storing bij mijn warmtepomp', airco: 'Storing bij mijn airco', laadpaal: 'Storing bij mijn laadpaal'
    },
    codeZin: 'Dat lijkt op foutcode {t}.', codeLees: 'Lees de uitleg',
    codeOnbekend: 'Die foutcode kan ik niet vinden. Op de storingspagina kunt u de code en wat u ziet doorgeven.',
    codeMerk: 'Die code komt bij meer merken voor. Van welk merk is uw apparaat?',
    prijs: 'Prijzen zetten we niet online, want elke woning is anders. Na een adviesgesprek krijgt u een voorstel op papier.',
    prijsGeen: 'Op onze site staan geen prijzen, omdat het per huis verschilt.',
    prijsKnop: 'Plan een vrijblijvend gesprek',
    leesMeer: 'Lees meer',
    paginaGeen: 'Daar heb ik geen kort antwoord op. Meer leest u op de pagina ‘{t}’.', paginaKnop: 'Lees de pagina',
    probleemZin: 'Dat lijkt op het probleem ‘{t}’.',
    aanbodMeer: 'Ja, wij plaatsen {l}.', aanbodEn: ' en ',
    aanbodNoun: { zonnepanelen: 'zonnepanelen', thuisbatterij: 'thuisbatterijen', warmtepomp: 'warmtepompen', airco: 'airco’s', laadpaal: 'laadpalen' },
    aanbodNee: 'Dat doen wij niet. Wij plaatsen zonnepanelen, thuisbatterijen, warmtepompen, airco’s en laadpalen.',
    groetAntw: 'Hallo! Stel gerust uw vraag over zonnepanelen, een thuisbatterij, een warmtepomp, airco of een laadpaal.',
    groetNogmaals: 'Ik ben er nog. Wat wilt u weten?',
    bedoel: 'Bedoelt u een van deze vragen?',
    onbekend: 'Daar kan ik u in deze chat niet verder mee helpen. Zal ik vragen of Vincent of Miriam u terugbelt?',
    jaBel: 'Ja, bel me terug', belZelf: 'Bel zelf',
    neeBel: 'Prima. Heeft u een andere vraag? U kunt ons ook altijd zelf bellen.',
    vervolg: 'Waar kan ik u mee helpen?',
    graag: 'Graag gedaan. Kan ik u nog ergens mee helpen?',
    doei: 'Tot ziens, en een fijne dag nog.',
    wie: 'Ik ben de digitale assistent van Uiterst Groen. Ik geef vaste antwoorden uit de site, en een mens spreken kan altijd.',
    koopQ: {
      woning: 'Is het een koopwoning?', zonnepanelen: 'Heeft u al zonnepanelen?', schaduw: 'Is uw dak vrij van schaduw?',
      cv: 'Heeft u nu een cv-ketel op gas?', oprit: 'Heeft u een eigen oprit of garage?', koelen: 'Wilt u de ruimte ook koelen in de zomer?'
    },
    dank: 'Dank u.',
    koopAfspraak: 'Wilt u dat Serge bij u thuis komt kijken, of eerst praten met Vincent? Beide is vrijblijvend.',
    knopSchouw: 'Schouw met Serge', knopVerkoop: 'Gesprek met Vincent',
    mensIntro: 'Laat uw gegevens achter. Dan kunnen Vincent of Miriam contact met u opnemen.',
    naam: 'Naam', contact: 'Telefoon of e-mail', vraag: 'Uw vraag', verstuurForm: 'Verstuur',
    zelfBellen: 'Liever zelf bellen?', belNu: 'Bel',
    bedankt: 'Bedankt. Vincent of Miriam neemt contact op met u.',
    formKnop: 'Naar de contactpagina'
  },
  en: {
    open: 'Open chat', sluit: 'Close chat', titel: 'Uiterst Groen',
    sub: 'Ask your question. Prefer a person? You can always do that.',
    voet: 'This assistant gives fixed answers from the site.',
    hallo: 'Good day. How can I help you?',
    chips: {
      afspraak: 'Make an appointment', storing: 'Report a fault', showroom: 'Visit the showroom', mens: 'Speak to someone',
      prijs: 'What does it cost?', subsidie: 'Is there a subsidy?', duur: 'How long does it take?', passen: 'Does that suit my home?',
      ja: 'Yes', nee: 'No', weet: 'I do not know'
    },
    label: 'Your question', plaats: 'Type your question', stuur: 'Send',
    gevaar: 'In case of fire or immediate danger, call 112.',
    afspraak: 'The showroom at Markt 10B in Kerkrade is open by appointment only. You cannot just walk in.',
    afspraakKnop: 'Make an appointment',
    schouw: 'For a site survey, Serge comes to your home to look at your roof, meter cupboard and the place for the installation.',
    schouwKnop: 'Choose a time',
    verkoop: 'In a sales conversation, Vincent discusses with you what suits your home, in the showroom or at your home.',
    verkoopKnop: 'Plan a conversation',
    storing: 'You can report a fault without logging in. On the fault page you describe what you notice. Do you know the error code? Then you can look it up first.',
    storingKnop: 'Report a fault', codesKnop: 'View error codes',
    storingVraag: 'I am sorry to hear that. Which device is it about?',
    storingBij: {
      zonnepanelen: 'Fault with my solar panels', thuisbatterij: 'Fault with my home battery',
      warmtepomp: 'Fault with my heat pump', airco: 'Fault with my air conditioning', laadpaal: 'Fault with my EV charger'
    },
    codeZin: 'That looks like error code {t}.', codeLees: 'Read the explanation',
    codeOnbekend: 'I cannot find that error code. On the fault page you can pass on the code and what you see.',
    codeMerk: 'That code exists for more than one brand. Which brand is your device?',
    prijs: 'We do not put prices online, because every home is different. After an advice conversation you receive a proposal on paper.',
    prijsGeen: 'There are no prices on our site, because it differs from home to home.',
    prijsKnop: 'Plan a no-obligation conversation',
    leesMeer: 'Read more',
    paginaGeen: 'I do not have a short answer to that. You can read more on the page ‘{t}’.', paginaKnop: 'Read the page',
    probleemZin: 'That looks like the problem ‘{t}’.',
    aanbodMeer: 'Yes, we install {l}.', aanbodEn: ' and ',
    aanbodNoun: { zonnepanelen: 'solar panels', thuisbatterij: 'home batteries', warmtepomp: 'heat pumps', airco: 'air conditioning', laadpaal: 'EV chargers' },
    aanbodNee: 'We do not do that. We install solar panels, home batteries, heat pumps, air conditioning and EV chargers.',
    groetAntw: 'Hello! Feel free to ask your question about solar panels, a home battery, a heat pump, air conditioning or an EV charger.',
    groetNogmaals: 'I am still here. What would you like to know?',
    bedoel: 'Do you mean one of these questions?',
    onbekend: 'I cannot help you any further with that in this chat. Shall I ask whether Vincent or Miriam can call you back?',
    jaBel: 'Yes, call me back', belZelf: 'Call us yourself',
    neeBel: 'Fine. Do you have another question? You can also always call us yourself.',
    vervolg: 'How can I help you?',
    graag: 'You are welcome. Can I help you with anything else?',
    doei: 'Goodbye, and have a nice day.',
    wie: 'I am the digital assistant of Uiterst Groen. I give fixed answers from the site, and you can always speak to a person.',
    koopQ: {
      woning: 'Is it a home you own?', zonnepanelen: 'Do you already have solar panels?', schaduw: 'Is your roof free of shade?',
      cv: 'Do you now have a gas central heating boiler?', oprit: 'Do you have your own driveway or garage?', koelen: 'Do you also want to cool the room in summer?'
    },
    dank: 'Thank you.',
    koopAfspraak: 'Would you like Serge to come and look at your home, or to talk to Vincent first? Both are without obligation.',
    knopSchouw: 'Site survey with Serge', knopVerkoop: 'Conversation with Vincent',
    mensIntro: 'Leave your details. Then Vincent or Miriam can get in touch with you.',
    naam: 'Name', contact: 'Phone or email', vraag: 'Your question', verstuurForm: 'Send',
    zelfBellen: 'Prefer to call yourself?', belNu: 'Call',
    bedankt: 'Thank you. Vincent or Miriam will contact you.',
    formKnop: 'Go to the contact page'
  },
  es: {
    open: 'Abrir el chat', sluit: 'Cerrar el chat', titel: 'Uiterst Groen',
    sub: 'Haga su pregunta. ¿Prefiere hablar con una persona? Siempre es posible.',
    voet: 'Este asistente da respuestas fijas basadas en la información de esta web. Si lo prefiere, puede hablar siempre con una persona.',
    hallo: 'Hola. ¿En qué puedo ayudarle?',
    chips: {
      afspraak: 'Pedir una cita', storing: 'Avisar de una avería', mens: 'Hablar con alguien',
      prijs: '¿Cuánto cuesta?', subsidie: '¿Hay subvención?', duur: '¿Cuánto tarda?', passen: '¿Es adecuado para mi casa?',
      ja: 'Sí', nee: 'No', weet: 'No lo sé'
    },
    label: 'Su pregunta', plaats: 'Escriba su pregunta', stuur: 'Enviar',
    gevaar: 'En caso de incendio o peligro inmediato, llame al 112.',
    afspraak: 'En España no tenemos sala de exposición. La reunión de asesoramiento y la visita técnica son en su casa, con cita previa.',
    afspraakKnop: 'Pedir una cita',
    schouw: 'En una visita técnica, Serge va a su casa para ver su tejado, la caja del contador y el lugar de la instalación.',
    schouwKnop: 'Elegir un momento',
    verkoop: 'En una conversación de venta, Vincent habla con usted, en su casa, de lo que mejor se adapta a su vivienda.',
    verkoopKnop: 'Planificar una conversación',
    storing: 'Puede avisar de una avería sin iniciar sesión. En la página de averías describe lo que observa. ¿Conoce el código de error? Entonces puede buscarlo antes.',
    storingKnop: 'Avisar de una avería', codesKnop: 'Ver códigos de error',
    storingVraag: 'Lamento oírlo. ¿De qué aparato se trata?',
    storingBij: {
      zonnepanelen: 'Avería en mis paneles solares', thuisbatterij: 'Avería en mi batería doméstica',
      warmtepomp: 'Avería en mi bomba de calor', airco: 'Avería en mi aire acondicionado', laadpaal: 'Avería en mi punto de recarga'
    },
    codeZin: 'Eso parece el código de error {t}.', codeLees: 'Leer la explicación',
    codeOnbekend: 'No encuentro ese código de error. En la página de averías puede indicar el código y lo que observa.',
    codeMerk: 'Ese código existe en más de una marca. ¿De qué marca es su aparato?',
    prijs: 'No ponemos precios en internet, porque cada vivienda es distinta. Después de una conversación de asesoramiento recibe una propuesta por escrito.',
    prijsGeen: 'En nuestra web no hay precios, porque varían de una vivienda a otra.',
    prijsKnop: 'Planificar una conversación sin compromiso',
    leesMeer: 'Leer más',
    paginaGeen: 'No tengo una respuesta corta a eso. Puede leer más en la página ‘{t}’.', paginaKnop: 'Leer la página',
    probleemZin: 'Eso parece el problema ‘{t}’.',
    aanbodMeer: 'Sí, instalamos {l}.', aanbodEn: ' y ',
    aanbodNoun: { zonnepanelen: 'paneles solares', thuisbatterij: 'baterías domésticas', warmtepomp: 'bombas de calor', airco: 'aire acondicionado', laadpaal: 'puntos de recarga' },
    aanbodNee: 'Eso no lo hacemos. Instalamos paneles solares, baterías domésticas, bombas de calor, aire acondicionado y puntos de recarga.',
    groetAntw: '¡Hola! Pregunte con confianza sobre paneles solares, una batería doméstica, una bomba de calor, aire acondicionado o un punto de recarga.',
    groetNogmaals: 'Sigo aquí. ¿Qué le gustaría saber?',
    bedoel: '¿Se refiere a una de estas preguntas?',
    onbekend: 'Con eso no puedo ayudarle más en este chat. ¿Quiere que pregunte si Vincent o Miriam puede llamarle?',
    jaBel: 'Sí, llámenme', belZelf: 'Llamo yo',
    neeBel: 'Muy bien. ¿Tiene otra pregunta? También puede llamarnos usted cuando quiera.',
    vervolg: '¿En qué puedo ayudarle?',
    graag: 'De nada. ¿Puedo ayudarle en algo más?',
    doei: 'Hasta pronto, y que tenga un buen día.',
    wie: 'Soy el asistente digital de Uiterst Groen. Doy respuestas fijas basadas en la información de la web, y siempre puede hablar con una persona.',
    koopQ: {
      woning: '¿Es una vivienda de su propiedad?', zonnepanelen: '¿Ya tiene paneles solares?', schaduw: '¿Está su tejado libre de sombras?',
      cv: '¿Tiene ahora una caldera de gas?', oprit: '¿Tiene entrada propia o garaje?', koelen: '¿Quiere también refrigerar la estancia en verano?'
    },
    dank: 'Gracias.',
    koopAfspraak: '¿Quiere que Serge vaya a su casa a verlo, o prefiere hablar antes con Vincent? Ambas opciones son sin compromiso.',
    knopSchouw: 'Visita técnica con Serge', knopVerkoop: 'Conversación con Vincent',
    mensIntro: 'Puede escribirnos o dejar sus datos en la página de contacto. Entonces Vincent o Miriam podrá ponerse en contacto con usted.',
    naam: 'Nombre', contact: 'Teléfono o correo electrónico', vraag: 'Su pregunta', verstuurForm: 'Enviar',
    zelfBellen: '¿Prefiere llamar usted mismo?', belNu: 'Llamar',
    bedankt: 'Gracias. Vincent o Miriam se pondrá en contacto con usted.',
    formKnop: 'Ir a la página de contacto'
  },
  de: {
    open: 'Chat öffnen', sluit: 'Chat schließen', titel: 'Uiterst Groen',
    sub: 'Stellen Sie Ihre Frage. Lieber mit einer Person sprechen? Das ist jederzeit möglich.',
    voet: 'Dieser Assistent gibt feste Antworten auf Grundlage der Informationen dieser Website. Wenn Sie möchten, können Sie jederzeit mit einer Person sprechen.',
    hallo: 'Guten Tag. Wie kann ich Ihnen helfen?',
    chips: {
      afspraak: 'Termin vereinbaren', storing: 'Störung melden', mens: 'Mit jemandem sprechen',
      prijs: 'Was kostet es?', subsidie: 'Gibt es eine Förderung?', duur: 'Wie lange dauert es?', passen: 'Passt das zu meinem Haus?',
      ja: 'Ja', nee: 'Nein', weet: 'Weiß ich nicht'
    },
    label: 'Ihre Frage', plaats: 'Geben Sie Ihre Frage ein', stuur: 'Senden',
    gevaar: 'Bei Brand oder unmittelbarer Gefahr rufen Sie die 112 an.',
    afspraak: 'In Spanien haben wir keinen Ausstellungsraum. Das Beratungsgespräch und der Vor-Ort-Termin finden bei Ihnen zu Hause statt, nach vorheriger Terminvereinbarung.',
    afspraakKnop: 'Termin vereinbaren',
    schouw: 'Bei einem Vor-Ort-Termin kommt Serge zu Ihnen nach Hause und sieht sich Ihr Dach, den Zählerkasten und den Platz für die Anlage an.',
    schouwKnop: 'Zeitpunkt wählen',
    verkoop: 'In einem Verkaufsgespräch bespricht Vincent bei Ihnen zu Hause mit Ihnen, was am besten zu Ihrem Zuhause passt.',
    verkoopKnop: 'Gespräch planen',
    storing: 'Sie können eine Störung melden, ohne sich anzumelden. Auf der Störungsseite beschreiben Sie, was Sie beobachten. Kennen Sie den Fehlercode? Dann können Sie ihn vorher nachschlagen.',
    storingKnop: 'Störung melden', codesKnop: 'Fehlercodes ansehen',
    storingVraag: 'Das tut mir leid. Um welches Gerät geht es?',
    storingBij: {
      zonnepanelen: 'Störung an meinen Solarmodulen', thuisbatterij: 'Störung an meinem Batteriespeicher',
      warmtepomp: 'Störung an meiner Wärmepumpe', airco: 'Störung an meiner Klimaanlage', laadpaal: 'Störung an meiner Ladestation'
    },
    codeZin: 'Das sieht nach dem Fehlercode {t} aus.', codeLees: 'Erklärung lesen',
    codeOnbekend: 'Diesen Fehlercode finde ich nicht. Auf der Störungsseite können Sie den Code und Ihre Beobachtung angeben.',
    codeMerk: 'Dieser Code kommt bei mehr als einer Marke vor. Von welcher Marke ist Ihr Gerät?',
    prijs: 'Wir nennen im Internet keine Preise, weil jedes Zuhause anders ist. Nach einem Beratungsgespräch erhalten Sie einen schriftlichen Vorschlag.',
    prijsGeen: 'Auf unserer Website gibt es keine Preise, weil sie von Haus zu Haus unterschiedlich sind.',
    prijsKnop: 'Unverbindliches Gespräch planen',
    leesMeer: 'Mehr lesen',
    paginaGeen: 'Darauf habe ich keine kurze Antwort. Mehr dazu lesen Sie auf der Seite „{t}“.', paginaKnop: 'Seite lesen',
    probleemZin: 'Das sieht nach dem Problem „{t}“ aus.',
    aanbodMeer: 'Ja, wir installieren {l}.', aanbodEn: ' und ',
    aanbodNoun: { zonnepanelen: 'Solarmodule', thuisbatterij: 'Batteriespeicher', warmtepomp: 'Wärmepumpen', airco: 'Klimaanlagen', laadpaal: 'Ladestationen' },
    aanbodNee: 'Das machen wir nicht. Wir installieren Solarmodule, Batteriespeicher, Wärmepumpen, Klimaanlagen und Ladestationen.',
    groetAntw: 'Hallo! Stellen Sie gern Ihre Frage zu Solarmodulen, einem Batteriespeicher, einer Wärmepumpe, einer Klimaanlage oder einer Ladestation.',
    groetNogmaals: 'Ich bin noch da. Was möchten Sie wissen?',
    bedoel: 'Meinen Sie eine dieser Fragen?',
    onbekend: 'Dabei kann ich Ihnen in diesem Chat nicht weiterhelfen. Soll ich fragen, ob Vincent oder Miriam Sie zurückrufen kann?',
    jaBel: 'Ja, bitte zurückrufen', belZelf: 'Ich rufe selbst an',
    neeBel: 'Gut. Haben Sie eine andere Frage? Sie können uns auch jederzeit selbst anrufen.',
    vervolg: 'Wie kann ich Ihnen helfen?',
    graag: 'Gern geschehen. Kann ich Ihnen noch bei etwas helfen?',
    doei: 'Auf Wiedersehen, und noch einen schönen Tag.',
    wie: 'Ich bin der digitale Assistent von Uiterst Groen. Ich gebe feste Antworten auf Grundlage der Informationen der Website, und Sie können jederzeit mit einer Person sprechen.',
    koopQ: {
      woning: 'Ist es eine Immobilie in Ihrem Eigentum?', zonnepanelen: 'Haben Sie bereits Solarmodule?', schaduw: 'Ist Ihr Dach frei von Schatten?',
      cv: 'Haben Sie derzeit einen Gaskessel?', oprit: 'Haben Sie eine eigene Einfahrt oder Garage?', koelen: 'Möchten Sie den Raum im Sommer auch kühlen?'
    },
    dank: 'Danke.',
    koopAfspraak: 'Möchten Sie, dass Serge zu Ihnen nach Hause kommt, um es sich anzusehen, oder möchten Sie zuerst mit Vincent sprechen? Beides ist unverbindlich.',
    knopSchouw: 'Vor-Ort-Termin mit Serge', knopVerkoop: 'Gespräch mit Vincent',
    mensIntro: 'Sie können uns schreiben oder Ihre Daten auf der Kontaktseite hinterlassen. Dann können sich Vincent oder Miriam mit Ihnen in Verbindung setzen.',
    naam: 'Name', contact: 'Telefon oder E-Mail', vraag: 'Ihre Frage', verstuurForm: 'Senden',
    zelfBellen: 'Lieber selbst anrufen?', belNu: 'Anrufen',
    bedankt: 'Danke. Vincent oder Miriam setzt sich mit Ihnen in Verbindung.',
    formKnop: 'Zur Kontaktseite'
  }
};

/* ---------- herkenning van onderwerpen en bedoelingen ---------- */
/* Trefwoorden (zonder accenten, kleine letters). Een woord matcht op het begin van een woord in de vraag;
   met een $ erachter moet het het hele woord zijn. Alle talen door elkaar. */
const KW = {
  gevaar: ['rook$', 'rookt', 'rookontwikkeling', 'brandlucht', 'brandgeur', 'brand$', 'vonk', 'gaslucht', 'ruikt naar gas', 'ruik gas', 'gas ruik', 'ruikt verbrand', 'ruik verbrand', 'verbrande lucht', 'schroeilucht', 'gaslek',
    'smoke', 'smoking', 'sparks', 'spark$', 'fire$', 'burning smell', 'smell of gas', 'smell gas', 'smells of gas', 'smell burning', 'smells burning', 'smell of burning', 'smells of burning', 'burnt smell', 'gas leak',
    'humo', 'chispa', 'fuego', 'incendio', 'olor a gas', 'olor a quemado', 'huelo a gas', 'huelo gas', 'huele a gas', 'huele a quemado', 'huelo a quemado', 'fuga de gas',
    'rauch$', 'raucht', 'qualm$', 'qualmt', 'rauchentwicklung', 'rauchgeruch', 'brandgeruch', 'brenzlig', 'brandgefahr', 'es brennt', 'kabelbrand', 'schmor', 'verbrannt', 'angebrannt', 'kokelt', 'glimmt', 'gasgeruch', 'gas geruch', 'rieche gas', 'riecht nach gas', 'nach gas$', 'gasleck', 'gas leck', 'funke$', 'funken$', 'funkenflug', 'feuer', 'flamme$', 'flammen$'],
  mens: ['mens$', 'medewerker', 'iemand spreken', 'iemand te spreken', 'bellen', 'terugbel', 'bel mij', 'bel me', 'neem contact', 'contact opnemen', 'contact met jullie', 'contact met u',
    'human', 'person$', 'someone', 'speak to', 'talk to', 'call me', 'call back', 'callback', 'phone', 'get in touch', 'contact us',
    'persona$', 'alguien', 'hablar', 'llamar', 'llamada', 'llamen', 'ponerse en contacto', 'contactar',
    'mensch$', 'menschen$', 'mitarbeiter', 'jemandem', 'ansprechpartner', 'mit einer person', 'sprechen$', 'sprechen sie mit', 'ruckruf', 'rueckruf', 'zuruckruf', 'ruf mich', 'ruft mich', 'rufen sie mich', 'rufen sie uns', 'ruf uns', 'rufen sie an', 'anruf', 'telefon$', 'telefonieren', 'kontakt aufnehmen', 'nehmen sie kontakt', 'kontakt mit mir', 'kontaktieren', 'melden sie sich', 'melde mich'],
  storing: ['storing', 'foutcode', 'foutmelding', 'error', 'werkt niet', 'werken niet', 'kapot', 'stuk$', 'defect', 'doet het niet',
    'koelt niet', 'koelen niet', 'verwarmt niet', 'warmt niet', 'geeft geen warmte', 'geen warmte', 'laadt niet', 'laden niet', 'lekt', 'lekken', 'lekkage',
    'valt uit', 'vallen uit', 'uitgevallen', 'start niet', 'gaat niet aan', 'blijft stuk', 'doet niks', 'piept', 'piep$', 'pieptoon', 'knippert', 'knipperen', 'alarm$',
    'beeping', 'beeps', 'beep$', 'flashing', 'blinking', 'alarm$', 'pita', 'pitido', 'parpadea', 'alarma',
    'fault', 'breakdown', 'broken', 'not working', 'does not work', 'doesn t work', 'error code', 'error message',
    'not cooling', 'not cool', 'does not cool', 'doesn t cool', 'not heating', 'not heat', 'does not heat', 'doesn t heat', 'not warm', 'not charging', 'not charge',
    'does not charge', 'doesn t charge', 'leaking', 'leaks', 'stopped working', 'won t start', 'won t work', 'tripping', 'no heat', 'not starting', 'keeps stopping',
    'averia', 'fallo', 'no funciona', 'roto', 'rota', 'estropeado', 'estropeada', 'mensaje de error', 'codigo de error',
    'no enfria', 'no calienta', 'no carga', 'no se carga', 'pierde agua', 'gotea', 'se apaga', 'no arranca', 'no se enciende', 'se ha parado',
    'storung', 'fehler', 'fehlercode', 'fehlermeldung', 'fehlernummer', 'fehlfunktion', 'defekt', 'kaputt', 'funktioniert nicht', 'funktionieren nicht', 'funktioniert nicht mehr', 'lauft nicht', 'laeuft nicht', 'geht nicht mehr', 'geht nicht an', 'springt nicht an', 'startet nicht', 'reagiert nicht', 'arbeitet nicht', 'tut nichts',
    'schaltet sich ab', 'schaltet sich aus', 'schaltet ab', 'schaltet aus', 'fallt aus', 'faellt aus', 'ausgefallen', 'ausfall', 'kuhlt nicht', 'kuehlt nicht', 'kuhlen nicht', 'heizt nicht', 'heizen nicht', 'wird nicht warm', 'wird nicht kalt', 'keine warme', 'keine kuhlung', 'keine kuehlung', 'ladt nicht', 'laedt nicht', 'laden nicht', 'wird nicht geladen', 'tropft', 'leckt', 'undicht', 'verliert wasser',
    'piept', 'piepst', 'piepen', 'piepton', 'blinkt', 'blinken', 'leuchtet rot', 'rote led', 'problem mit', 'probleme mit', 'problemen mit'],
  prijs: ['prijs', 'prijzen', 'kosten', 'kost$', 'kost ', 'wat kost', 'tarief', 'duur$',
    'price', 'prices', 'pricing', 'cost', 'how much does', 'how much is', 'how much will', 'how much do',
    'precio', 'cuesta', 'cuestan', 'cuanto cuesta', 'cuanto cuestan', 'cuanto vale', 'cuanto sale', 'coste',
    'preis', 'kostet', 'kostenpunkt', 'wie teuer', 'teuer', 'tarif$', 'tarife$'],
  schouw: ['schouw', 'serge', 'opname', 'bij mij thuis', 'thuis kijken', 'thuis komen kijken',
    'serge', 'site survey', 'survey', 'home visit', 'look at my roof', 'inspection',
    'serge', 'visita tecnica', 'inspeccion', 'visita a domicilio', 'ver mi tejado',
    'vor ort termin', 'vorort termin', 'ortstermin', 'vor ort besichtigung', 'vor ort besuch', 'hausbesuch', 'besichtig', 'begutachtung', 'begutachten', 'aufmass', 'vermessung', 'ausmessen', 'dach ansehen', 'dach anschauen', 'dach prufen', 'dach begutachten', 'bei mir zu hause', 'bei mir zuhause', 'bei mir daheim', 'zu mir nach hause', 'zu mir kommen', 'nach hause kommen', 'dachbesichtigung'],
  verkoop: ['verkoop', 'advies', 'offerte', 'gesprek', 'vincent',
    'sales', 'advice', 'quote', 'quotation', 'proposal', 'meeting', 'conversation', 'vincent',
    'venta', 'asesoramiento', 'asesoria', 'presupuesto', 'oferta', 'reunion', 'conversacion', 'vincent',
    'verkauf', 'beratung', 'beraten', 'berater', 'angebot', 'offerte', 'vorschlag', 'gesprach', 'besprechung', 'besprechen'],
  afspraak: ['afspraak', 'afspraken', 'langskomen', 'showroom', 'bezoek', 'openingstijd', 'open$', 'geopend', 'binnenlopen', 'binnenstappen', 'zomaar langs', 'adres', 'locatie', 'waar zitten jullie', 'waar zijn jullie', 'waar vind ik jullie', 'route',
    'appointment', 'visit', 'opening hours', 'opening times', 'drop in', 'come by', 'walk in', 'walk into', 'drop by', 'address', 'location', 'where are you', 'where is the showroom', 'directions',
    'cita', 'visita', 'horario', 'abierto', 'sala de exposicion', 'exposicion', 'sin cita', 'pasar por', 'direccion', 'ubicacion', 'donde estan', 'donde esta la sala',
    'termin$', 'termine$', 'terminen$', 'terminvereinbarung', 'terminanfrage', 'verabredung', 'verabreden', 'vorbeikommen', 'vorbeischauen', 'vorbei kommen', 'besuchen', 'besuch$', 'besuche$', 'ausstellungsraum', 'ausstellung', 'schauraum', 'offnungszeiten', 'geoffnet', 'offen$', 'ohne termin', 'spontan', 'hereinschauen', 'reinschauen', 'reinkommen', 'hereinkommen', 'adresse', 'anschrift', 'standort', 'wo finde ich sie', 'wo sind sie', 'wo seid ihr', 'wo befinden sie', 'wo sitzen sie', 'anfahrt', 'wegbeschreibung', 'wie komme ich zu ihnen']
};
/* Volgorde: een mens, dan storing, prijs, schouw, verkoop, afspraak. Veiligheid (gevaar) gaat altijd voor. */
const VOLGORDE = ['mens', 'storing', 'prijs', 'schouw', 'verkoop', 'afspraak'];
const DIENSTEN = ['zonnepanelen', 'thuisbatterij', 'warmtepomp', 'airco', 'laadpaal'];

/* Per taal: stopwoorden, woorden per dienst, synoniemen en vaste gespreksfragmenten (alles zonder accenten). */
const DATA = {
  nl: {
    stop: ('de het een en van ik te dat die in is op voor met niet aan zijn mijn ook maar om dan zou wat hoe kan kunt kun heeft hebben heb hebt wij we jullie uw u er naar bij als wel nog over uit door dit deze ' +
      'wil willen graag je jij jou mij me ze hij zij hem haar hun toch even eens al of wordt worden word moet moeten mag mogen zal zullen gaan gaat ga ben bent was waren wie waar waarom wanneer welke welk hoeveel ' +
      'nodig gebeurt gebeuren bijvoorbeeld eigenlijk misschien iets dus nu hier daar zo heel weer altijd soms steeds vaak uitleg informatie info vertel vertellen meer weten vraag vragen s t ons onze').split(' '),
    onderwerp: {
      zonnepanelen: { w: ['zonnepaneel', 'zonnepanelen', 'paneel', 'panelen', 'pv', 'zonnestroom', 'zonnecel', 'zonnecellen'], z: ['omvormer', 'omvormers'], f: ['zonnepane', 'zonne energie'] },
      thuisbatterij: { w: ['thuisbatterij', 'thuisbatterijen', 'batterij', 'batterijen', 'accu', 'accus', 'thuisaccu', 'opslag', 'energieopslag', 'stroomopslag', 'stekkerbatterij'], f: ['thuisbatter'] },
      warmtepomp: { w: ['warmtepomp', 'warmtepompen', 'wp'], s: ['hybride', 'hybrid'], f: ['warmtepomp', 'volledig elektrisch', 'all electric'] },
      airco: { w: ['airco', 'aircos', 'airconditioning', 'aircondition', 'split', 'multisplit'], f: ['airco'] },
      laadpaal: { w: ['laadpaal', 'laadpalen', 'laadpunt', 'laadpunten', 'laadstation', 'wallbox', 'laadkabel', 'oplaadpunt', 'thuisladen', 'tesla', 'ev', 'evs'], f: ['laadpa', 'auto laden', 'auto opladen', 'elektrische auto', 'elektrisch rijden', 'elektrische wagen'] }
    },
    /* [triggers, toevoegingen, vervangen?]: bij "vervangen" tellen de toevoegingen in plaats van het trefwoord */
    syn: [
      [['luid', 'luide', 'luidruchtig', 'luidruchtige', 'bromt', 'zoemt', 'stil', 'stille', 'fluisterstil'], ['geluid'], true],
      [['premie', 'tegemoetkoming', 'isde', 'toeslag'], ['subsidie'], true],
      [['saldering', 'salderen', 'terugleveren', 'teruglevering'], ['salderen', 'terugleveren'], false],
      [['lawaai', 'herrie', 'kabaal', 'hoorbaar'], ['geluid'], true],
      [['toestemming', 'omgevingsvergunning'], ['vergunning'], false],
      [['stroomuitval', 'stroomonderbreking', 'blackout', 'black out', 'stroomstoring'], ['noodstroom', 'stroomstoring'], false],
      [['weinig', 'laag', 'minder', 'slecht'], ['laag', 'weinig'], false],
      [['aanmelden', 'aanmelding', 'registreren', 'registratie', 'melden'], ['aanmelden', 'meld'], false],
      [['bij mij', 'voor mij', 'mijn situatie'], ['geschikt', 'past', 'huis'], true],
      [['hoe lang gaat', 'levensduur', 'meegaan', 'lang mee'], ['lang', 'mee'], true],
      [['onderhouden', 'servicebeurt', 'keuring'], ['onderhoud'], false],
      [['buurman', 'buurvrouw', 'buurtje', 'omwonenden'], ['buren'], true]
    ],
    koop: ['ik wil', 'wij willen', 'ik wou', 'ik heb interesse', 'interesse in', 'geinteresseerd', 'ik zoek', 'ik ben op zoek naar', 'op zoek naar', 'ik overweeg', 'overweeg', 'ik denk erover',
      'aanschaffen', 'aanschaf', 'kopen', 'laten plaatsen', 'laten installeren', 'ik ben van plan'],
    koopNiet: ['weten', 'uitleggen', 'uitleg', 'vraag', 'vragen'],
    groet: ['hallo', 'hoi', 'hoi hoi', 'hey', 'hi', 'goedemorgen', 'goedemiddag', 'goedenavond', 'goedendag', 'goeiedag', 'goedemorgen allemaal', 'hallo allemaal'],
    groetVul: ['daar', 'allemaal', 'zeg', 'team', 'uiterst', 'groen'],
    dank: ['bedankt', 'dank', 'dankje', 'dankjewel', 'dankuwel', 'thanks', 'bedankt voor'],
    dankVul: ['super', 'heel', 'erg', 'hartelijk', 'zeer', 'wel', 'u', 'je', 'voor', 'uw', 'de', 'hulp', 'prima', 'top', 'fijn', 'goed', 'ok', 'oke', 'en', 'tot', 'nu', 'zo', 'mooi', 'helder', 'duidelijk', 'alvast', 'antwoord', 'jullie', 'bedankt', 'dank', 'dankjewel', 'dankuwel', 'thanks', 'een', 'het'],
    doei: ['doei', 'doeg', 'houdoe', 'tot ziens', 'tot later', 'tot straks', 'tot de volgende keer', 'fijne dag', 'fijne avond', 'fijn weekend', 'dat was het', 'dat was alles'],
    wie: ['wie ben jij', 'wie ben je', 'wie ben u', 'wat ben jij', 'wat ben je', 'ben jij een robot', 'ben je een robot', 'bent u een robot', 'ben jij een bot', 'ben je een bot', 'ben jij een mens', 'ben je een mens', 'bent u een mens',
      'praat ik met een mens', 'praat ik met een robot', 'wat kun je', 'wat kan je', 'wat kunt u', 'wat kun jij', 'waar kun je mij mee helpen', 'waar kunt u mij mee helpen'],
    ja: ['ja', 'jawel', 'jazeker', 'jep', 'jup', 'zeker', 'graag', 'ok', 'oke', 'prima', 'goed', 'doe maar', 'yes', 'klopt', 'inderdaad', 'uiteraard', 'natuurlijk', 'absoluut', 'dat klopt'],
    jaZwak: ['ok', 'oke', 'prima', 'goed'],
    nee: ['nee', 'neen', 'nope', 'niet', 'liever niet', 'no', 'nog niet', 'nog geen', 'helaas niet', 'helaas nee', 'niet echt', 'niet nu', 'geen'],
    weet: ['weet ik niet', 'weet niet', 'geen idee', 'niet zeker', 'misschien', 'twijfel'],
    codeWoord: ['foutcode', 'foutmelding', 'fout', 'code', 'error', 'display', 'storingscode', 'melding'],
    intro: ['werkt', 'werking', 'betekent', 'bedoelt'],
    verwijs: ['het', 'dat', 'die', 'dit', 'ook', 'daar', 'hij', 'ze', 'zij', 'deze'],
    deict: ['dat', 'het', 'die', 'dit', 'daar', 'hij', 'deze'],
    watIs: ['wat is', 'wat zijn', 'wat betekent', 'wat doet', 'wat doen', 'hoe werkt', 'hoe werken'],
    probleemAlg: ['werkt', 'werken', 'goed', 'meer', 'doet', 'kapot', 'stuk', 'defect', 'storing', 'storingen', 'probleem', 'problemen', 'foutmelding', 'niks', 'niets', 'plotseling', 'ineens'],
    aanbod: {
      V: ['plaatsen', 'plaatst', 'verkopen', 'verkoopt', 'installeren', 'installeert', 'leveren', 'levert', 'bieden', 'biedt', 'monteren', 'monteert', 'aanleggen', 'leggen'],
      Z: ['doen', 'doet', 'hebben', 'heeft'],
      M: ['kunnen', 'kunt', 'kan'],
      P: ['jullie', 'julie', 'u', 'uw'],
      ook: ['ook'],
      vul: ['en', 'ook', 'maar', 'dus']
    },
    thema: [
      ['installatie', ['installatie', 'installeren', 'installeer', 'plaatsing', 'plaatsen', 'geplaatst', 'monteren', 'montage', 'aanleg', 'duurt']],
      ['past-het-bij-mijn-huis', ['past', 'passen', 'geschikt', 'hoeveel', 'aantal', 'dak', 'daken', 'plat', 'schuin', 'schaduw', 'woning', 'ruimte', 'groot', 'grootte', 'genoeg']],
      ['soorten', ['soort', 'soorten', 'type', 'typen', 'welke', 'merk', 'merken', 'model', 'modellen', 'verschil', 'keuze', 'kiezen']],
      ['subsidie-en-regels', ['subsidie', 'regels', 'vergunning', 'salderen', 'btw', 'voorwaarden', 'verplicht']],
      ['onderhoud-en-storingen', ['onderhoud', 'schoonmaken', 'reinigen', 'poetsen', 'nakijken', 'controleren', 'vuil']],
      ['hoe-het-werkt', ['werkt', 'werking', 'werken']]
    ],
    conj: ['omdat'],
    prijsMerkers: ['prijs', 'prijzen', 'richtprijs', 'kosten', 'kost']
  },
  en: {
    stop: ('the a an and or of to in on for with is are was were be been it its i my me we you your do does did can could would should may might will have has had not no this that these those what how why when where which who ' +
      'there here at by from as if so about into than then also just am im m s t much many get got need needs ll ve re d please tell more info information want like us our any').split(' '),
    onderwerp: {
      zonnepanelen: { w: ['panel', 'panels', 'pv', 'photovoltaic', 'solarpanel', 'solarpanels'], z: ['inverter', 'inverters'], f: ['solar panel', 'solar power', 'solar energy'] },
      thuisbatterij: { w: ['battery', 'batteries', 'accumulator'], f: ['energy storage', 'home battery'] },
      warmtepomp: { w: ['heatpump', 'hp'], s: ['hybrid'], f: ['heat pump', 'all electric'] },
      airco: { w: ['aircon', 'airco', 'conditioning', 'conditioner', 'split', 'multisplit'], f: ['air con'] },
      laadpaal: { w: ['charger', 'chargers', 'wallbox', 'chargepoint', 'ev', 'evs', 'tesla'], f: ['charging point', 'charge point', 'electric car', 'electric vehicle', 'ev charg'] }
    },
    syn: [
      [['grant', 'incentive', 'rebate', 'subsidies', 'subsidise', 'subsidize'], ['subsidy'], true],
      [['loud', 'noisy', 'sound'], ['noise'], true],
      [['permission', 'planning permission'], ['permit'], false],
      [['blackout', 'outage', 'power cut'], ['power', 'cut'], false],
      [['register', 'registration', 'report'], ['register'], false],
      [['for me', 'at my place', 'my situation'], ['suitable', 'house'], true],
      [['lifespan', 'last', 'lifetime'], ['last'], false],
      [['servicing', 'service', 'inspection'], ['maintenance'], false]
    ],
    koop: ['i want', 'i would like', 'i d like', 'i am interested', 'i m interested', 'interested in', 'i am looking for', 'i m looking for', 'looking for', 'i am thinking about', 'i m thinking about', 'i am considering',
      'buy', 'buying', 'purchase', 'i need', 'get a', 'get some'],
    koopNiet: ['know', 'explain', 'question', 'ask', 'understand'],
    groet: ['hello', 'hi', 'hey', 'hi there', 'hello there', 'good morning', 'good afternoon', 'good evening', 'good day', 'hiya'],
    groetVul: ['there', 'all', 'everyone', 'team', 'uiterst', 'groen'],
    dank: ['thanks', 'thank you', 'thank', 'thx', 'cheers', 'much appreciated'],
    dankVul: ['so', 'very', 'much', 'a', 'lot', 'for', 'your', 'help', 'great', 'good', 'perfect', 'ok', 'okay', 'and', 'that', 'is', 'all', 'it', 'was', 'nice', 'thanks', 'thank', 'you', 'thx', 'the', 'answer', 'info'],
    doei: ['bye', 'goodbye', 'see you', 'have a nice day', 'have a good day', 'that is all', 'that s all', 'talk later'],
    wie: ['who are you', 'what are you', 'are you a robot', 'are you a bot', 'are you human', 'are you a human', 'am i talking to a human', 'am i talking to a robot', 'am i talking to a person', 'what can you do', 'what do you do'],
    ja: ['yes', 'yeah', 'yep', 'yup', 'sure', 'ok', 'okay', 'please', 'of course', 'go ahead', 'correct', 'definitely', 'absolutely'],
    jaZwak: ['ok', 'okay'],
    nee: ['no', 'nope', 'not', 'no thanks', 'no thank you', 'not yet', 'not really', 'none', 'not now'],
    weet: ['i do not know', 'i don t know', 'no idea', 'not sure', 'maybe', 'dont know'],
    codeWoord: ['error', 'code', 'fault', 'display', 'message'],
    intro: ['works', 'work', 'meaning', 'means'],
    verwijs: ['it', 'that', 'this', 'those', 'also', 'too', 'there', 'them', 'they'],
    deict: ['it', 'that', 'this', 'those', 'there', 'them'],
    watIs: ['what is', 'what are', 'what does', 'how does', 'how do', 'explain'],
    probleemAlg: ['working', 'work', 'works', 'broken', 'fault', 'problem', 'problems', 'error', 'nothing', 'suddenly', 'anymore', 'properly', 'correctly', 'issue', 'keeps'],
    aanbod: {
      V: ['install', 'installs', 'sell', 'sells', 'offer', 'offers', 'provide', 'provides', 'supply', 'supplies', 'fit', 'fits', 'mount', 'mounts', 'place', 'places', 'carry'],
      Z: ['do', 'does', 'have', 'has', 'handle'],
      M: ['can', 'could', 'will', 'would'],
      P: ['you', 'your'],
      ook: ['also', 'too'],
      vul: ['and', 'also', 'but', 'so']
    },
    thema: [
      ['installatie', ['install', 'installation', 'installed', 'fitting', 'fitted', 'mounting', 'takes', 'take', 'duration']],
      ['past-het-bij-mijn-huis', ['fit', 'suit', 'suitable', 'roof', 'house', 'space', 'size', 'many', 'number', 'enough', 'flat', 'sloping', 'shade']],
      ['soorten', ['type', 'types', 'kind', 'kinds', 'which', 'brand', 'brands', 'model', 'models', 'difference', 'choose', 'choice']],
      ['subsidie-en-regels', ['subsidy', 'rules', 'permit', 'permission', 'vat', 'conditions', 'mandatory', 'allowed']],
      ['onderhoud-en-storingen', ['maintenance', 'clean', 'cleaning', 'service', 'servicing', 'dirty']],
      ['hoe-het-werkt', ['works', 'work', 'working']]
    ],
    conj: ['because'],
    prijsMerkers: ['price', 'prices', 'pricing', 'cost', 'costs']
  },
  es: {
    stop: ('el la los las un una unos unas de del al y o en con por para que es son esta este estos estas como cual cuales cuando donde quien mi mis tu su sus yo me se lo le les no si ya muy mas ' +
      'puedo puede pueden quiero tengo tiene tienen hay ser estar hacer ha han sobre entre usted ustedes nos nuestro nuestra mucho mucha pueda debo debe deben necesito cuanto cuanta cuantos tambien algo ahora cada necesita necesitan necesitar').split(' '),
    onderwerp: {
      zonnepanelen: { w: ['panel', 'paneles', 'placas', 'fotovoltaica', 'fotovoltaico', 'fotovoltaicos'], z: ['inversor', 'inversores'], f: ['paneles solares', 'placas solares', 'panel solar'] },
      thuisbatterij: { w: ['bateria', 'baterias', 'acumulador'], f: ['bateria domestica', 'almacenamiento de energia'] },
      warmtepomp: { w: ['aerotermia'], s: ['hibrida', 'hibrido'], f: ['bomba de calor', 'bomba calor', 'totalmente electrica'] },
      airco: { w: ['aircon', 'split', 'multisplit', 'climatizador'], f: ['aire acondicionado', 'aire acondicionados'] },
      laadpaal: { w: ['wallbox', 'cargador', 'cargadores', 'tesla'], f: ['punto de recarga', 'puntos de recarga', 'punto recarga', 'coche electrico', 'carro electrico', 'auto electrico', 'vehiculo electrico', 'cargar el coche', 'cargar un coche'] }
    },
    syn: [
      [['subvencion', 'subvenciones', 'ayuda', 'ayudas', 'incentivo', 'bonificacion'], ['subvencion'], true],
      [['ruidoso', 'sonido', 'ruidos'], ['ruido'], true],
      [['autorizacion', 'licencia'], ['permiso'], false],
      [['apagon', 'corte de luz', 'corte de electricidad'], ['corte', 'luz'], false],
      [['registrar', 'registro', 'notificar', 'notificarlo'], ['registrar', 'notificar'], false],
      [['para mi', 'en mi caso', 'mi situacion'], ['adecuada', 'casa'], true],
      [['vida util', 'durar', 'dura'], ['dura'], false],
      [['revision', 'servicio'], ['mantenimiento'], false]
    ],
    koop: ['quiero', 'quisiera', 'me gustaria', 'estoy interesado', 'estoy interesada', 'interesado en', 'interesada en', 'busco', 'estoy buscando', 'estoy pensando en', 'comprar', 'instalar', 'necesito', 'tengo interes'],
    koopNiet: ['saber', 'explicar', 'pregunta', 'preguntar'],
    groet: ['hola', 'buenos dias', 'buenas tardes', 'buenas noches', 'buenas', 'buen dia', 'saludos'],
    groetVul: ['a', 'todos', 'equipo', 'uiterst', 'groen'],
    dank: ['gracias', 'muchas gracias', 'mil gracias', 'te agradezco', 'se lo agradezco'],
    dankVul: ['muchas', 'mil', 'por', 'su', 'la', 'ayuda', 'muy', 'amable', 'vale', 'perfecto', 'genial', 'y', 'todo', 'gracias', 'el', 'una', 'respuesta'],
    doei: ['adios', 'hasta luego', 'hasta pronto', 'chao', 'chau', 'hasta la vista', 'que tenga un buen dia', 'nada mas'],
    wie: ['quien eres', 'quien es usted', 'que eres', 'eres un robot', 'es usted un robot', 'eres un bot', 'es usted un bot', 'eres humano', 'es usted humano', 'hablo con una persona', 'hablo con un robot', 'que puedes hacer', 'que puede hacer'],
    ja: ['si', 'claro', 'vale', 'por favor', 'por supuesto', 'de acuerdo', 'ok', 'okay', 'correcto', 'exacto', 'efectivamente'],
    jaZwak: ['vale', 'ok', 'okay'],
    nee: ['no', 'nope', 'mejor no', 'todavia no', 'aun no', 'ya no', 'no todavia', 'no aun', 'nada'],
    weet: ['no lo se', 'no se', 'ni idea', 'no estoy seguro', 'no estoy segura', 'quizas', 'tal vez'],
    codeWoord: ['codigo', 'error', 'fallo', 'mensaje', 'pantalla'],
    intro: ['funciona', 'funcionamiento', 'significa'],
    verwijs: ['lo', 'eso', 'esto', 'tambien', 'alli', 'ello', 'ellos'],
    deict: ['lo', 'eso', 'esto', 'ello'],
    watIs: ['que es', 'que son', 'como funciona', 'como funcionan', 'que significa'],
    probleemAlg: ['funciona', 'roto', 'averia', 'averiado', 'fallo', 'problema', 'problemas', 'nada', 'bien', 'repente', 'mas', 'error'],
    aanbod: {
      V: ['instalan', 'instalais', 'venden', 'vendeis', 'ofrecen', 'ofreceis', 'colocan', 'montan', 'suministran', 'proporcionan'],
      Z: ['hacen', 'haceis', 'tienen', 'teneis'],
      M: ['pueden', 'podeis', 'podrian'],
      INF: ['instalar', 'vender', 'ofrecer', 'colocar', 'montar', 'suministrar', 'hacer'],
      P: ['ustedes', 'usted', 'vosotros'],
      ook: ['tambien'],
      vul: ['y', 'tambien', 'pero', 'ustedes', 'usted']
    },
    thema: [
      ['installatie', ['instalacion', 'instalar', 'colocacion', 'colocar', 'montaje', 'tarda', 'tardan', 'duracion']],
      ['past-het-bij-mijn-huis', ['adecuado', 'adecuada', 'encaja', 'tejado', 'vivienda', 'espacio', 'tamano', 'cuantos', 'cuantas', 'suficiente', 'plano', 'inclinado', 'sombra']],
      ['soorten', ['tipos', 'tipo', 'clases', 'marca', 'marcas', 'modelo', 'modelos', 'diferencia', 'elegir']],
      ['subsidie-en-regels', ['subvencion', 'subvenciones', 'reglas', 'permiso', 'licencia', 'iva', 'condiciones', 'obligatorio']],
      ['onderhoud-en-storingen', ['mantenimiento', 'limpiar', 'limpieza', 'revision', 'sucio']],
      ['hoe-het-werkt', ['funciona', 'funcionamiento']]
    ],
    conj: ['porque'],
    prijsMerkers: ['precio', 'precios', 'coste', 'costes', 'cuesta']
  },
  de: {
    stop: ('der die das den dem des ein eine einen einem einer eines und oder aber ist sind war waren sein bin bist seid ich du er sie es wir ihr mein meine meinen meinem meiner meines dein ihre ihren ihrem ihrer ihres ihr ihn ihm ihnen unser unsere unseren uns euch mich mir dich dir sich ' +
      'nicht kein keine keinen keinem keiner auch noch schon nur sehr mehr wie was wer wo wann warum wieso weshalb welche welcher welches welchen welchem wieviel viel viele kann kannst konnen konnte konnten konnt mochte mochten mochtest moechte will wollen willst soll sollen sollte sollten muss mussen musste darf durfen ' +
      'hat haben habe hatte hatten wird werden wurde wurden gibt geben gebe zu zum zur von vom vor mit bei nach aus auf an am im in um fur fuer uber ueber unter durch gegen ohne bis als wenn dann denn weil dass da hier dort so ja nein bitte danke etwas alles allen dies diese dieser dieses diesem diesen ' +
      'jetzt immer oft manchmal eigentlich vielleicht gerne gern doch mal eben also ob zum erklaren erklarung wissen information informationen infos info frage fragen s t ne').split(' '),
    onderwerp: {
      zonnepanelen: { w: ['solarmodul', 'solarmodule', 'solarmodulen', 'solarpanel', 'solarpanels', 'solarpaneele', 'solaranlage', 'solaranlagen', 'photovoltaikanlage', 'photovoltaikanlagen', 'fotovoltaikanlage', 'pvanlage', 'pv', 'solarzelle', 'solarzellen', 'solarstrom', 'sonnenstrom', 'sonnenenergie', 'solarenergie', 'modul', 'module', 'modulen', 'panel', 'panels', 'paneele', 'photovoltaik', 'fotovoltaik'], z: ['wechselrichter', 'inverter'], f: ['solar modul', 'solar panel', 'solar anlage', 'solar energie', 'solar strom', 'photovoltaik', 'fotovoltaik', 'photovoltaic', 'solaranlage', 'solarmodul', 'solarpanel', 'solarzelle', 'solarstrom', 'solarenergie', 'sonnenenergie', 'sonnenstrom'] },
      thuisbatterij: { w: ['batterie', 'batterien', 'akku', 'akkus', 'speicher', 'stromspeicher', 'batteriespeicher', 'heimspeicher', 'energiespeicher', 'heimbatterie', 'hausbatterie', 'solarspeicher', 'speichersystem', 'akkuspeicher', 'hausspeicher', 'heimakku'], f: ['batteriespeicher', 'stromspeicher', 'heimspeicher', 'energiespeicher', 'hausbatterie', 'heimbatterie', 'solarspeicher', 'speichersystem', 'hausspeicher', 'batterie'] },
      warmtepomp: { w: ['warmepumpe', 'warmepumpen', 'waermepumpe', 'waermepumpen', 'wp', 'luftwarmepumpe', 'luftwarmepumpen', 'luftwasserwarmepumpe', 'erdwarmepumpe', 'heizungswarmepumpe', 'aerotermia', 'aerothermie'], s: ['hybrid', 'hybride', 'hybridwarmepumpe', 'hybridwaermepumpe', 'hybridheizung'], f: ['warmepumpe', 'waermepumpe', 'warmepump', 'luftwarmepump', 'luftwasser', 'luft wasser', 'aerotermia', 'aerothermie', 'vollelektrisch', 'voll elektrisch', 'all electric'] },
      airco: { w: ['klimaanlage', 'klimaanlagen', 'klima', 'klimagerat', 'klimageraet', 'klimagerate', 'splitgerat', 'splitgeraet', 'split', 'multisplit', 'klimatisierung', 'aircon', 'airco', 'klimasplitgerat'], f: ['klimaanlage', 'klimagerat', 'klimageraet', 'klima anlage', 'split gerat', 'split geraet', 'splitgerat', 'splitgeraet', 'klimatisierung', 'air condition', 'aircondition'] },
      laadpaal: { w: ['wallbox', 'wallboxen', 'ladestation', 'ladestationen', 'ladesaule', 'ladesaulen', 'ladepunkt', 'ladepunkte', 'ladegerat', 'ladekabel', 'elektroauto', 'elektroautos', 'eauto', 'eautos', 'tesla', 'ladestelle', 'autoladestation', 'ev', 'evs', 'emobilitat', 'heimladestation', 'elektrofahrzeug', 'elektrofahrzeuge'], f: ['ladestation', 'ladesaule', 'ladepunkt', 'wallbox', 'elektroauto', 'elektro auto', 'elektrisches auto', 'elektrischen auto', 'auto laden', 'auto aufladen', 'fahrzeug laden', 'elektrofahrzeug', 'elektrisches fahrzeug', 'elektrisch fahren', 'ev charg'] }
    },
    syn: [
      [['zuschuss', 'zuschusse', 'forderung', 'forderungen', 'forderprogramm', 'forderprogramme', 'subvention', 'subventionen', 'beihilfe', 'anreiz', 'anreize', 'unterstutzung'], ['forderung'], true],
      [['wie laut', 'zu laut', 'sehr laut', 'ist laut', 'sind laut', 'lautstarke', 'larm', 'larmbelastigung', 'brummt', 'summt', 'gerausche', 'flusterleise'], ['gerausch'], true],
      [['erlaubnis', 'erlaubt', 'bewilligung', 'baugenehmigung', 'zulassung', 'lizenz'], ['genehmigung'], false],
      [['stromausfall', 'blackout', 'black out', 'netzausfall', 'stromunterbrechung', 'stromabschaltung'], ['stromausfall', 'notstrom'], false],
      [['anmelden', 'anmeldung', 'anmeldepflicht', 'registrieren', 'registrierung'], ['anmelden', 'registrieren'], false],
      [['fur mich', 'bei mir', 'in meinem fall', 'meine situation', 'meiner situation'], ['geeignet', 'haus'], true],
      [['lebensdauer', 'nutzungsdauer', 'haltbarkeit', 'wie lange halt', 'wie lange halten'], ['lebensdauer', 'nutzungsdauer'], false],
      [['wartung', 'service', 'inspektion', 'servicevertrag', 'instandhaltung'], ['wartung'], false]
    ],
    koop: ['ich mochte', 'ich moechte', 'ich will', 'ich wurde gern', 'ich wurde gerne', 'ich hatte gern', 'ich hatte gerne', 'ich brauche', 'ich benotige', 'ich suche', 'ich interessiere mich', 'interesse an', 'interessiert an', 'ich bin interessiert', 'ich uberlege', 'ich denke uber', 'ich plane', 'wir mochten', 'wir wollen', 'wir brauchen', 'wir suchen', 'wir interessieren uns', 'wir uberlegen', 'wir hatten gern', 'wir hatten gerne', 'kaufen', 'installieren lassen', 'einbauen lassen'],
    koopNiet: ['wissen', 'erklaren', 'erklarung', 'frage', 'fragen', 'verstehen'],
    groet: ['hallo', 'hallo zusammen', 'hallo ihr', 'guten morgen', 'guten tag', 'guten abend', 'guten mittag', 'moin', 'moin moin', 'servus', 'gruss gott', 'grus gott', 'hi', 'hey', 'hej', 'gruss', 'grusse', 'liebes team', 'sehr geehrte damen und herren'],
    groetVul: ['zusammen', 'allerseits', 'team', 'uiterst', 'groen', 'liebes', 'liebe', 'sehr', 'geehrte', 'damen', 'und', 'herren', 'da', 'ihr', 'alle', 'ihnen', 'euch', 'solar', 'specialist', 'dort'],
    dank: ['danke', 'danke schon', 'vielen dank', 'besten dank', 'herzlichen dank', 'dankeschon', 'danke sehr', 'dank', 'thx', 'vielen lieben dank', 'danke dir', 'danke ihnen'],
    dankVul: ['sehr', 'vielen', 'viel', 'herzlichen', 'besten', 'schon', 'fur', 'ihre', 'ihr', 'hilfe', 'antwort', 'auskunft', 'information', 'info', 'perfekt', 'super', 'toll', 'prima', 'gut', 'okay', 'ok', 'alles', 'klar', 'verstanden', 'freundlich', 'nett', 'und', 'das', 'war', 'es', 'mir', 'uns', 'helfen', 'geholfen', 'hat', 'dann', 'bis', 'bald', 'dir', 'ihnen', 'euch', 'dank', 'danke', 'dankeschon', 'thx', 'lieben', 'hilfreich', 'wunderbar', 'ausgezeichnet', 'die', 'der', 'eine', 'einen'],
    doei: ['auf wiedersehen', 'wiedersehen', 'tschuss', 'tschus', 'ciao', 'bis bald', 'bis spater', 'bis dann', 'bis zum nachsten mal', 'einen schonen tag', 'schonen tag noch', 'schonen abend', 'schones wochenende', 'das war alles', 'das war es', 'das ware alles', 'mehr brauche ich nicht'],
    wie: ['wer bist du', 'wer sind sie', 'wer bist', 'was bist du', 'was sind sie', 'bist du ein roboter', 'sind sie ein roboter', 'bist du ein bot', 'sind sie ein bot', 'sind sie ein mensch', 'bist du ein mensch', 'spreche ich mit einem menschen', 'spreche ich mit einem roboter', 'spreche ich mit einer maschine', 'rede ich mit einem menschen', 'rede ich mit einem roboter', 'was kannst du', 'was konnen sie', 'wobei konnen sie mir helfen', 'wobei kannst du mir helfen', 'mit wem spreche ich', 'sind sie echt'],
    ja: ['ja', 'jawohl', 'gerne', 'gern', 'klar', 'selbstverstandlich', 'naturlich', 'genau', 'richtig', 'stimmt', 'in ordnung', 'einverstanden', 'okay', 'ok', 'bitte', 'sicher', 'auf jeden fall', 'gut', 'sehr gerne', 'ja bitte', 'ja gerne'],
    jaZwak: ['ok', 'okay', 'gut', 'klar'],
    nee: ['nein', 'nee', 'nope', 'nicht', 'lieber nicht', 'noch nicht', 'noch keine', 'noch keinen', 'nein danke', 'eher nicht', 'nicht jetzt', 'nicht wirklich', 'keine', 'kein', 'keinen', 'leider nicht', 'leider nein', 'nichts', 'bisher nicht', 'bisher keine'],
    weet: ['weiss nicht', 'ich weiss nicht', 'weiss ich nicht', 'weis nicht', 'ich weiss es nicht', 'weiss es nicht', 'keine ahnung', 'nicht sicher', 'ich bin nicht sicher', 'bin mir nicht sicher', 'ich bin mir nicht sicher', 'vielleicht', 'unsicher'],
    codeWoord: ['fehler', 'fehlercode', 'fehlermeldung', 'fehlernummer', 'code', 'error', 'display', 'anzeige', 'meldung', 'storungscode', 'statuscode', 'alarmcode'],
    intro: ['funktioniert', 'funktionieren', 'funktion', 'funktionsweise', 'bedeutet', 'heisst', 'arbeitet'],
    verwijs: ['es', 'das', 'dies', 'dieses', 'diese', 'dieser', 'auch', 'dort', 'damit', 'dafur', 'dabei', 'davon', 'dazu', 'daruber', 'ihn'],
    deict: ['das', 'es', 'dies', 'dieses', 'diese', 'dort', 'damit', 'dafur', 'dabei', 'davon', 'dazu', 'daruber'],
    watIs: ['was ist', 'was sind', 'was bedeutet', 'was macht', 'was heisst', 'wie funktioniert', 'wie funktionieren', 'wie arbeitet'],
    probleemAlg: ['funktioniert', 'funktionieren', 'kaputt', 'defekt', 'storung', 'storungen', 'fehler', 'fehlermeldung', 'problem', 'probleme', 'nichts', 'gut', 'plotzlich', 'mehr', 'richtig'],
    aanbod: {
      V: ['installieren', 'installiert', 'einbauen', 'baut', 'bauen', 'verkaufen', 'verkauft', 'anbieten', 'bieten', 'bietet', 'liefern', 'liefert', 'montieren', 'montiert', 'anschliessen', 'verlegen', 'anbringen', 'setzen'],
      Z: ['machen', 'macht', 'haben', 'hat', 'fuhren', 'fuhrt', 'handhaben'],
      M: ['konnen', 'konnt', 'konnten', 'wurden', 'werden'],
      INF: ['installieren', 'einbauen', 'verkaufen', 'anbieten', 'liefern', 'montieren', 'anschliessen', 'verlegen', 'anbringen', 'bauen', 'machen'],
      P: ['sie', 'ihr', 'du'],
      ook: ['auch', 'ebenfalls'],
      vul: ['und', 'auch', 'aber', 'also', 'ebenfalls', 'sie', 'dann', 'denn']
    },
    thema: [
      ['installatie', ['installation', 'installieren', 'installiert', 'einbau', 'montage', 'montieren', 'dauert', 'dauer', 'aufbau', 'anbringen', 'anbringung']],
      ['past-het-bij-mijn-huis', ['geeignet', 'passt', 'passen', 'eignet', 'dach', 'dacher', 'haus', 'wohnung', 'platz', 'raum', 'grosse', 'anzahl', 'genug', 'ausreichend', 'flach', 'flachdach', 'schrag', 'schatten', 'verschattung']],
      ['soorten', ['arten', 'art', 'typ', 'typen', 'welche', 'marke', 'marken', 'modell', 'modelle', 'unterschied', 'unterschiede', 'auswahl', 'hersteller']],
      ['subsidie-en-regels', ['forderung', 'forderungen', 'zuschuss', 'regeln', 'regel', 'genehmigung', 'erlaubnis', 'mwst', 'umsatzsteuer', 'bedingungen', 'pflicht', 'verpflichtend', 'vorschriften', 'vorschrift', 'gesetz']],
      ['onderhoud-en-storingen', ['wartung', 'reinigen', 'reinigung', 'putzen', 'sauber', 'schmutzig', 'verschmutzt', 'kontrolle', 'inspektion', 'service']],
      ['hoe-het-werkt', ['funktioniert', 'funktionsweise', 'funktion', 'arbeitet']]
    ],
    conj: ['weil', 'denn'],
    prijsMerkers: ['preis', 'preise', 'kosten', 'kostet']
  }
};
Object.values(DATA).forEach(d => { d.stop = new Set(d.stop); });

/* Volgorde per dienst voor de korte vragen bij kooptaal. Alleen algemene vragen, geen beloftes over prijs of levertijd. */
const KOOPVRAGEN = {
  zonnepanelen: ['woning', 'schaduw'], thuisbatterij: ['zonnepanelen', 'woning'], warmtepomp: ['woning', 'cv'],
  airco: ['woning', 'koelen'], laadpaal: ['oprit', 'woning']
};

/* ---------- logica (zonder DOM, zodat je haar los kunt testen) ---------- */
const norm = s => String(s == null ? '' : s).toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
/* norm, met uitdrukkingen voor aantallen fasen gelijkgetrokken ("drie fasen", "3-fase", "three phase" worden "3 fase"). */
const uniform = s => norm(s)
  .replace(/\b(?:drie|three|tres) ?(?:fases?|fasen|phases?)\b/g, '3 fase')
  .replace(/\bdriefase\b/g, '3 fase')
  .replace(/\b(?:een ?fase|enkelfase|eenfase|1 ?fases?|1 ?fasen|1 ?phases?|single phase|one phase|una fase)\b/g, '1 fase')
  .replace(/\b3 ?(?:fases?|fasen|phases?)\b/g, '3 fase')
  .replace(/\bkilowatt\b/g, 'kw');

const heeft = (tekst, lijst) => {
  const t = ' ' + tekst + ' ';
  return lijst.some(k => {
    const exact = k.endsWith('$'), w = exact ? k.slice(0, -1) : k.trimEnd();
    return t.includes(' ' + w + (exact ? ' ' : ''));
  });
};
const isIntentWoord = (tok, lijst) => lijst.some(k => {
  const exact = k.endsWith('$');
  return k.replace('$', '').trim().split(' ').some(p => (exact ? tok === p : tok.startsWith(p)));
});

/* Geeft { onderwerp, gevaar } of null. (Eenvoudige herkenning van de vaste onderwerpen.) */
const herken = vraag => {
  const t = norm(vraag);
  if (!t) return null;
  if (heeft(t, KW.gevaar)) return { onderwerp: 'storing', gevaar: true };
  const k = VOLGORDE.find(o => heeft(t, KW[o]));
  return k ? { onderwerp: k, gevaar: false } : null;
};

/* Afstand met verwisseling van twee letters (voor tikfouten). Stopt vroeg als het te ver is. */
const afstand = (a, b, max) => {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let vorige2 = null, vorige = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const nu = [i];
    let min = i;
    for (let j = 1; j <= b.length; j++) {
      let v = Math.min(vorige[j] + 1, nu[j - 1] + 1, vorige[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, vorige2[j - 2] + 1);
      nu[j] = v; if (v < min) min = v;
    }
    if (min > max) return max + 1;
    vorige2 = vorige; vorige = nu;
  }
  return vorige[b.length];
};
/* Twee woorden raken elkaar als ze gelijk zijn, hetzelfde begin delen (zonnepaneel ~ zonnepanelen: minstens 75% van het
   kortste woord, en niet meer dan 3 letters verschil erna) of één tikfout schelen (twee vanaf 9 letters). Getallen: alleen gelijk. */
const stam = w => (w.length >= 6 ? w.replace(/(?:ingen|ing|ed|es|en|er|s|e|t)$/, '') : w);
const gelijk = (a, b) => {
  if (a === b) return true;
  if (/^\d+$/.test(a) || /^\d+$/.test(b)) return false;
  if (a.length >= 6 && b.length >= 6) { const x = stam(a); if (x.length >= 4 && x === stam(b)) return true; }
  const m = Math.min(a.length, b.length), mx = Math.max(a.length, b.length);
  if (m >= 4) {
    let i = 0;
    while (i < m && a[i] === b[i]) i++;
    /* een begin telt alleen bij 5 of meer tekens en als het kortste woord minstens 70% van het langste is ("test" is geen "tesla");
       bij 4 tekens moet het hele korte woord het begin zijn ("kost" ~ "kosten") */
    const kort = m >= 5 ? (i >= Math.ceil(m * 0.75) && m >= 0.7 * mx) : (i === m && mx - m <= 2);
    if (kort && mx - i <= 3) return true;
  }
  if (a[0] === b[0] && ((m >= 6 && afstand(a, b, m >= 10 ? 2 : 1) <= (m >= 10 ? 2 : 1)) || (m === 5 && a.length === b.length && afstand(a, b, 1) <= 1))) return true;
  return false;
};

/* Vaste stukken tekst */
const zinnen = t => String(t).replace(/([.!?…])\s+(?=[A-ZÀ-ÖØ-Þ¿¡0-9"'‘“])/g, '$1\u0001').split('\u0001');
/* De eerste zinnen tot ongeveer max tekens (en hooguit maxZ zinnen). */
const korter = (t, max, maxZ) => {
  const z = zinnen(t);
  let uit = '', n = 0;
  for (const s of z) {
    if (n >= maxZ) break;
    const kandidaat = uit ? uit + ' ' + s : s;
    if (uit && kandidaat.length > max) break;
    uit = kandidaat; n++;
  }
  if (uit.length > max) uit = uit.slice(0, max).replace(/\s+\S*$/, '') + '…';
  return { tekst: uit, ingekort: uit.length < String(t).length };
};
const hoofdletter = s => s.charAt(0).toUpperCase() + s.slice(1);

/* Een motor houdt het gesprek bij (onderwerp, openstaande vraag) en geeft per bezoekersbericht een "plan":
   { soort, tekst: [zinnen], acties: [{ t, href | vraag, rand }], chips: [teksten], gevaar, entry, ... }.
   De pagina tekent het plan; de tests lezen het plan. kennis = lijst { v, a, u, p, o, w }. */
/* ---------- slim zoeken: woordgroepen, vaste uitdrukkingen en zinnen per taal ---------- */
/* groepen: woorden die voor de zoekmachine hetzelfde betekenen (gewicht 0,7). sleutel: bij welke uitdrukkingen hoort welk bedrijfsfeit
   (zie data/bedrijfskennis.<taal>.json). past/aantal: de vaste vraagsoorten. werk: werkwoorden van "werken jullie in ...?". */
const SLIM = {
  nl: {
    stop: ['doen', 'doet', 'jullie', 'ook', 'kunnen', 'ik', 'wij', 'zit', 'zitten', 'nemen', 'neem', 'krijg', 'krijgen', 'gaat', 'gaan', 'komt', 'mensen', 'weet', 'weten', 'zelf', 'erbij', 'daarbij', 'ernaast', 'eraan', 'bieden', 'bied', 'aanbieden'],
    groepen: [
      ['noodstroom', 'stroomuitval', 'stroomstoring', 'stroomonderbreking', 'blackout', 'netuitval'],
      ['lonend', 'rendabel', 'terugverdienen', 'terugverdientijd', 'waard', 'zinvol', 'verstandig', 'loont'],
      ['geluid', 'lawaai', 'herrie', 'decibel', 'luid', 'hoorbaar', 'stil', 'stilte', 'geluidsniveau', 'kabaal', 'brommen', 'bromt', 'zoemt'],
      ['garantie', 'waarborg', 'garanderen'],
      ['onderhoud', 'servicebeurt', 'service', 'schoonmaken', 'reinigen', 'onderhouden', 'controle', 'keuring'],
      ['duur', 'duren', 'duurt', 'doorlooptijd', 'levertijd', 'dagen', 'weken', 'planning', 'termijn'],
      ['subsidie', 'premie', 'tegemoetkoming', 'regeling', 'isde', 'bijdrage'],
      ['plaatsen', 'installeren', 'installatie', 'monteren', 'montage', 'aanleggen', 'aansluiten', 'plaatsing', 'aanbrengen'],
      ['huis', 'woning', 'woonhuis', 'pand', 'huizen'],
      ['toestemming', 'toestemmen', 'goedkeuring', 'akkoord', 'vergadering'],
      ['appartement', 'flat', 'vve', 'portiek', 'galerij', 'huurwoning', 'maisonnette', 'verenigingvaneigenaren'],
      ['merk', 'merken', 'fabrikant', 'leverancier', 'producent', 'type'],
      ['slaapkamer', 'woonkamer', 'kamer', 'ruimte', 'kantoor', 'zolder'],
      ['verbruik', 'stroomverbruik', 'kwh', 'energieverbruik', 'gebruik'],
      ['opbrengst', 'rendement', 'productie', 'opwekken', 'opwek', 'opwekking'],
      ['vermogen', 'kwp', 'wattpiek', 'kilowatt', 'capaciteit'],
      ['combineren', 'combinatie', 'samen', 'tegelijk', 'gecombineerd'],
      ['schaduw', 'schaduwrijk', 'bomen', 'boom'],
      ['plat', 'schuin', 'hellend', 'dak', 'daken'],
      ['koop', 'kopen', 'huur', 'huren', 'verhuurder', 'huurder'],
      ['betaling', 'betalen', 'financiering', 'lening', 'afbetalen', 'termijnen'],
      ['storing', 'defect', 'kapot', 'probleem']
    ],
    sleutel: {
      duur: ['hoe lang duurt', 'hoe lang duren', 'hoeveel dagen', 'hoeveel weken', 'hoeveel tijd', 'doorlooptijd', 'levertijd', 'wachttijd', 'wanneer klaar', 'wanneer is het klaar', 'hoe snel kunnen', 'hoe snel kan', 'hoe snel is', 'hoe lang is de', 'wanneer kan de installatie', 'wanneer kunnen jullie'],
      garantie: ['garantie', 'garanderen', 'waarborg'],
      onderhoud: ['onderhoud', 'servicecontract', 'service contract', 'servicebeurt'],
      merken: ['merk$', 'merken', 'fabrikant', 'leverancier', 'welke omvormer', 'welk merk', 'welke merk', 'deye', 'goodwe', 'solaredge', 'ecoflow', 'bliq'],
      contact: ['telefoonnummer', 'telefoon nummer', 'mailadres', 'mail adres', 'e mail', 'email', 'emailadres', 'bereikbaar', 'jullie nummer', 'nummer van jullie', 'hoe bereik'],
      werkgebied: ['werkgebied', 'waar werken jullie', 'waar werkt u', 'in welke plaatsen', 'in welke regio', 'welke regio', 'welke plaatsen', 'welke gemeenten'],
      team: ['wie is serge', 'wie is vincent', 'wie is miriam', 'wie zijn serge', 'eigenaar', 'wie runt', 'wie spreek ik', 'wie zit er achter'],
      'wat-doen-wij': ['wat doen jullie', 'wat doet u', 'wat bieden jullie aan', 'wat bieden jullie', 'wat is uiterst groen', 'wat voor bedrijf', 'waar zijn jullie mee bezig', 'wat doet uiterst groen'],
      klantportaal: ['klantportaal', 'inloggen', 'inlog', 'mijn dossier', 'mijn account', 'portaal', 'online tekenen', 'mijn offerte online'],
      keurmerken: ['keurmerk', 'gecertificeerd', 'certificaat', 'certificeringen', 'erkend', 'installq', 'erkenning'],
      reviews: ['review', 'reviews', 'ervaringen', 'beoordelingen', 'referenties', 'recensies', 'tevreden klanten'],
      spanje: ['spanje', 'spaans', 'spaanse'],
      nazorg: ['nazorg', 'na de installatie', 'na installatie', 'na oplevering', 'na de oplevering', 'aftersales', 'after sales'],
      'hulp-bij-aanvragen': ['subsidie', 'subsidies', 'isde', 'premie', 'tegemoetkoming', 'regeling'],
      toestemming: ['toestemming', 'vve', 'verhuurder', 'vereniging van eigenaren', 'huur', 'ik huur', 'huurhuis', 'huurwoning', 'huurder'],
      vacatures: ['vacature', 'solliciteren', 'sollicitatie', 'werken bij jullie', 'werken bij u', 'werken bij uiterst', 'werk bij jullie', 'personeel', 'stageplek', 'een baan', 'banen', 'in dienst komen', 'monteur gezocht', 'monteurs gezocht', 'aannemen'],
      talen: ['spreken jullie engels', 'spreken jullie spaans', 'spreken jullie duits', 'spreken jullie nederlands', 'spreekt u engels', 'spreekt u spaans', 'spreekt u duits', 'engels spreken', 'spaans spreken', 'in het engels', 'in het spaans', 'engelstalig', 'spaanstalig'],
      werkwijze: ['werkwijze', 'hoe werken jullie', 'hoe werkt het traject', 'welke stappen', 'wat zijn de stappen', 'hoe verloopt', 'hoe gaat het in zijn werk', 'de procedure', 'proces', 'jullie traject', 'hoe gaat het proces']
    },
    past: ['geschikt', 'past dat', 'past het', 'past een', 'past er', 'passen bij', 'past bij', 'kan dat bij mij', 'kan het bij mij', 'kan dat bij ons', 'kan het bij ons', 'mogelijk bij mijn', 'mogelijk in mijn', 'haalbaar', 'iets voor mij', 'iets voor ons', 'werkt dat bij mij', 'werkt het bij mij', 'bij mijn huis', 'bij mijn woning', 'voor mijn huis', 'voor mijn woning', 'voor mijn situatie', 'bij mijn situatie'],
    aantalNodig: ['nodig', 'moeten', 'plaatsen', 'leggen', 'passen', 'kwp', 'vermogen', 'heb ik', 'hebben wij', 'zijn er nodig', 'zou ik'],
    wanneer: [
      /\bwanneer (kunnen|kunt|kan|komen|kom|gaan|gaat|zijn|bent) (jullie|julie|u|iemand|er|ze)\b(?!.*\b(klaar|installeren|installatie|plaatsen|geplaatst|geinstalleerd|monteren|opgeleverd|leveren|beginnen|starten)\b)/,
      /\bwanneer is er (plek|ruimte|tijd|een moment|een vrij|iets vrij|een plekje)/,
      /\bhoe snel (kunnen|kunt|kan|komen) (jullie|julie|u|iemand|er)\b(?!.*\b(installeren|plaatsen|monteren|leveren|klaar|opleveren|geplaatst|geinstalleerd|aanleggen|beginnen|starten)\b)/,
      /\bkunnen jullie (nog )?(deze week|volgende week|komende week|morgen|overmorgen|vandaag|dit weekend|maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag|binnenkort|op korte termijn|volgende maand|deze maand)/,
      /\b(kunnen|kunt) (jullie|julie|u) (bij (mij|ons) )?(langs ?komen|komen kijken|komen)\b/,
      /\b(eerste|eerst) (vrije|beschikbare|mogelijke) (moment|plek|datum|afspraak|dag)/, /\bvrij(e)? (momenten|moment|plekken|plek|dagen|dag|data|tijdstip)\b/,
      /\bhoe snel kan ik (een afspraak|langskomen|iemand)/, /\b(plek|ruimte|tijd|iets|nog iets|beschikbaar|vrij) (in|op) (de |jullie )?agenda\b/, /\bin (de|jullie) agenda\b/, /\bwanneer kan ik (een afspraak|langskomen|iemand|jullie|u)\b/, /\bwanneer kunnen we (afspreken|een afspraak)/
    ],
    besparing: ['bespaar', 'besparen', 'besparing', 'bespaart', 'terugverdien', 'verdien', 'hoeveel levert', 'wat levert', 'levert het op', 'levert me', 'rendement', 'rendabel', 'lonend', 'de moeite waard', 'loont het', 'is het het waard', 'hoeveel scheelt', 'wat scheelt', 'hoeveel win ik', 'hoeveel voordeel', 'hoeveel geld'],
    subsidie: ['subsidie', 'subsidies', 'tegemoetkoming'],
    klacht: ['klacht', 'klagen', 'reclamatie', 'reclameren', 'ontevreden', 'niet tevreden', 'teleurgesteld', 'niet blij', 'niet te spreken', 'ik baal', 'slechte service', 'slechte ervaring', 'schandalig', 'boos'],
    levens: /\b(levensduur|ga(?:a?t|an)( \w+){0,4} mee|jaren? mee|hoe lang houdt|hoe lang blijft|houdbaarheid|hoe oud worden|wanneer toe aan vervanging)\b/,
    levensTxt: /levensduur|\bga(?:a?t|an)\b[^.]{0,40}\bmee\b|jaar mee|jaren mee/,
    ook: [
      /\b(kan|mag|wil|zou|wou) (ik|wij|we) (dat |het |zo ?n |die |ze |dit )?ook\s*$/, /\b(wil|zou) (ik|wij|we) (dat|het|zo ?n|die|dit|ze) (ook )?(graag )?(hebben|ook)\b/,
      /\b(buurman|buurvrouw|buren|vriend|vriendin|kennis|familie|zwager|schoonzus|broer|zus|collega|buurvrouwen)\b.*\b(heeft|hebben|kreeg|kregen|liet|lieten)\b.*\b(van jullie|bij jullie|door jullie|jullie)\b/
    ],
    vergelijk: ['of$', 'verschil', 'versus', 'vs$', 'beter', 'goedkoper', 'duurder', 'zuiniger', 'vergelijk', 'tegenover', 'liever', 'efficienter dan', 'zuiniger dan', 'welke is beter', 'welke van'],
    kan: ['kunnen jullie', 'kunt u', 'kan uiterst groen', 'doen jullie', 'bieden jullie', 'zijn jullie in staat'],
    aantal: [['hoeveel', 'aantal', 'welk vermogen', 'welke vermogen', 'welke grootte', 'hoe groot', 'hoe veel', 'welke capaciteit', 'hoe veel'], ['paneel', 'panelen', 'zonnepanelen', 'zonnepaneel', 'vermogen', 'kwp', 'wattpiek', 'watt piek', 'wp$']],
    werk: ['werk', 'kom', 'actief', 'installeer', 'plaats', 'regio', 'werkgebied', 'gebied', 'buurt', 'omgeving', 'lever', 'bedien', 'bezoek', 'ver ', 'rijden', 'komen'],
    plaatsen: ['heerlen', 'brunssum', 'landgraaf', 'sittard', 'maastricht', 'kerkrade', 'geleen', 'roermond', 'venlo', 'weert', 'valkenburg', 'voerendaal', 'simpelveld', 'eijsden', 'meerssen', 'stein', 'schinnen', 'nuth', 'echt', 'susteren', 'beek', 'gulpen', 'vaals', 'aachen', 'aken', 'herzogenrath', 'eindhoven', 'tilburg', 'breda', 'den bosch', 'helmond', 'amsterdam', 'rotterdam', 'utrecht', 'den haag', 'groningen', 'zwolle', 'arnhem', 'nijmegen', 'limburg', 'brabant', 'belgie', 'duitsland', 'hasselt', 'genk', 'luik', 'liege', 'leiden', 'haarlem', 'almere', 'enschede', 'apeldoorn', 'leeuwarden', 'zeeland', 'friesland', 'drenthe', 'overijssel', 'gelderland', 'flevoland', 'noord holland', 'zuid holland'],
    offtopic: ['pizza', 'hoofdstad', 'weerbericht', 'voetbal', 'recept', 'bitcoin', 'aandelen', 'grap', 'mop', 'film', 'restaurant', 'politiek', 'president', 'liedje', 'horoscoop', 'frankrijk', 'nederland', 'weer morgen', 'wat voor weer', 'weer wordt', 'weersverwachting', 'regen morgen', 'hoe laat is het', 'sinterklaas', 'kerstboom', 'hond', 'kat', 'vakantie', 'lotto', 'netflix', 'spelletje', 'kapper', 'huiswerk', 'wiskunde']
  },
  en: {
    stop: ['do', 'does', 'you', 'your', 'also', 'can', 'could', 'would', 'often', 'much', 'get', 'got', 'happens', 'happen', 'go', 'goes', 'know', 'myself', 'yourself', 'as', 'well', 'too', 'additionally', 'aswell'],
    groepen: [
      ['outage', 'blackout', 'backup', 'emergency', 'cut', 'cuts'],
      ['worth', 'worthwhile', 'profitable', 'payback', 'return', 'pay', 'earn'],
      ['noise', 'noisy', 'sound', 'loud', 'quiet', 'decibel', 'silent', 'hum', 'humming', 'volume'],
      ['warranty', 'guarantee', 'guaranteed', 'warrantied'],
      ['maintenance', 'servicing', 'service', 'cleaning', 'clean', 'upkeep', 'inspection', 'maintain'],
      ['duration', 'long', 'days', 'weeks', 'time', 'lead', 'schedule', 'timeline', 'takes', 'take'],
      ['subsidy', 'grant', 'incentive', 'rebate', 'scheme', 'allowance'],
      ['install', 'installation', 'installing', 'fit', 'fitting', 'mount', 'mounting', 'installed', 'fitted'],
      ['house', 'home', 'property', 'dwelling', 'houses'],
      ['apartment', 'flat', 'condo', 'condominium', 'block', 'tenant', 'rent', 'renting', 'landlord'],
      ['brand', 'brands', 'make', 'manufacturer', 'supplier', 'model'],
      ['bedroom', 'room', 'space', 'office', 'attic', 'loft', 'garage'],
      ['consumption', 'usage', 'use', 'kwh', 'demand'],
      ['yield', 'output', 'production', 'generate', 'generation', 'produce', 'efficiency'],
      ['power', 'capacity', 'kwp', 'kilowatt', 'size', 'sizing'],
      ['combine', 'combination', 'together', 'both', 'combined'],
      ['shade', 'shading', 'shadow', 'trees', 'tree'],
      ['flat', 'pitched', 'sloping', 'roof', 'roofs'],
      ['pay', 'payment', 'finance', 'financing', 'loan', 'instalments', 'installments'],
      ['fault', 'defect', 'broken', 'problem', 'issue']
    ],
    sleutel: {
      duur: ['how long', 'how many days', 'how many weeks', 'how much time', 'how quickly can', 'how fast can', 'how soon can', 'when can you', 'lead time', 'waiting time', 'time frame', 'timeframe', 'when will it be finished', 'when is it finished', 'turnaround'],
      garantie: ['warranty', 'guarantee', 'guaranteed'],
      onderhoud: ['maintenance', 'servicing', 'service contract', 'annual service'],
      merken: ['brand', 'brands', 'manufacturer', 'supplier', 'which inverter', 'which make', 'what make', 'deye', 'goodwe', 'solaredge', 'ecoflow', 'bliq'],
      contact: ['phone number', 'telephone number', 'email address', 'mail address', 'e mail', 'email', 'your number', 'reach you', 'contact details', 'how can i contact'],
      werkgebied: ['service area', 'work area', 'working area', 'where do you work', 'which towns', 'which areas', 'which regions', 'do you cover', 'do you serve', 'coverage area', 'where do you operate'],
      team: ['who is serge', 'who is vincent', 'who is miriam', 'the owner', 'who owns', 'who runs', 'who will i speak', 'who is behind'],
      'wat-doen-wij': ['what do you do', 'what do you offer', 'what does uiterst', 'what kind of company', 'what company', 'what is uiterst groen', 'what services do you'],
      klantportaal: ['customer portal', 'client portal', 'log in', 'login', 'my account', 'my file', 'sign in', 'sign my quote', 'portal'],
      keurmerken: ['certified', 'certification', 'certificate', 'accredit', 'quality mark', 'approved installer', 'accreditation'],
      reviews: ['review', 'reviews', 'ratings', 'testimonial', 'experiences', 'references'],
      spanje: ['spain', 'spanish'],
      nazorg: ['aftercare', 'after sales', 'after the installation', 'after installation', 'after completion', 'after sales'],
      'hulp-bij-aanvragen': ['subsidy', 'subsidies', 'grant', 'grants', 'incentive', 'incentives', 'rebate', 'tax credit', 'government support'],
      toestemming: ['permission', 'permit', 'permits', 'licence', 'license', 'owners association', 'owners’ association', 'homeowners', 'landlord', 'rent', 'renting', 'rented', 'tenant'],
      vacatures: ['vacanc', 'are you hiring', 'do you hire', 'hiring', 'job opening', 'careers', 'recruit', 'work for you', 'work for uiterst', 'work at uiterst', 'join your team', 'join the team', 'apply for a job', 'job application', 'looking for staff'],
      talen: ['do you speak', 'can i speak', 'speak english', 'speak spanish', 'speak dutch', 'speak german', 'in english', 'in spanish', 'english speaking', 'spanish speaking'],
      werkwijze: ['how do you work', 'your process', 'the process', 'the procedure', 'what are the steps', 'how does it work with you', 'step by step']
    },
    past: ['suitable', 'suit my', 'fit my', 'fit for my', 'fits my', 'is it possible for my', 'possible at my', 'possible in my', 'work for my', 'works for my', 'work in my', 'works in my', 'right for my', 'right for me', 'good for my', 'for my house', 'for my home', 'for my situation'],
    aantalNodig: ['need', 'require', 'should i', 'fit', 'size', 'kwp', 'power', 'capacity', 'do i have', 'would i'],
    wanneer: [
      /\bwhen (can|could|will|are|is|would) (you|someone|anyone|somebody|there|a|an|the)\b.*\b(come|visit|round|over|slot|space|room|free|available|availability|appointment|time|drop)\b/,
      /\bhow (soon|quickly|fast) (can|could|will) (you|someone|anyone)\b(?!.*\b(install|fit|finish|complete|build|deliver|done|ready|set up|start|begin|work)\b)/,
      /\b(can|could) (you|someone) (come|visit|stop by|drop by|pop (round|over)|come (round|over|by|out))\b/,
      /\b(can|could) you .*\b(next week|this week|tomorrow|today|this weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday|soon|next month)\b/,
      /\b(earliest|first|next) (available )?(appointment|slot|date|opening|availability)/, /\bany (availability|slots?|openings?)\b/,
      /\bwhen is there (room|space|a slot|time|availability)/, /\b(free|available|open) (slot|slots|times?|appointments?|dates?)\b/, /\b(have|got) (any )?(free|available|open)\b/, /\b(visit|come to|come round to|come over to) my (house|home|place|roof)/
    ],
    besparing: ['save', 'save me', 'saving', 'savings', 'worth it', 'worth the', 'pay off', 'pays off', 'paid off', 'payback', 'pay back', 'pay for itself', 'return on investment', 'roi$', 'break even', 'worth the money', 'profit', 'earn back', 'for themselves', 'for itself', 'earns itself back', 'pay itself off', 'recoup', 'how much does it yield', 'how much will it yield'],
    subsidie: ['subsid', 'grant', 'grants', 'incentive', 'rebate'],
    klacht: ['complaint', 'complain', 'not satisfied', 'unhappy', 'not happy', 'not pleased', 'not impressed', 'let down', 'dissatisfied', 'disappointed', 'bad service', 'terrible service', 'poor service', 'angry', 'unacceptable'],
    levens: /\b(lifespan|life span|lifetime|service life|useful life|how (long|many years) (does|do|will|would|can|should|is|are)\b.*\b(last|survive|work for|good for)|how long (does|do|will) it last)\b/,
    levensTxt: /\blasts?\b[^.]{0,30}\d|lifespan|life span|lifetime|service life/,
    ook: [
      /\b(can|could|may|will|would) (i|we) (get|have|do) (that|it|one|them|the same)( too| as well| also)?\s*$/, /\b(i|we) (want|would like|d like) (that|it|the same|one) (too|as well|also)\b/, /\bcan i (get|have) (that|it|one) (too|as well|also)\b/,
      /\b(neighbou?r|friend|colleague|relative|family|brother|sister|cousin)\b.*\b(has|have|got|had|installed)\b.*\b(from you|by you|with you|you installed|your)\b/
    ],
    vergelijk: ['or$', 'difference', 'versus', 'vs$', 'better', 'cheaper', 'more expensive', 'more efficient', 'compare', 'comparison', 'rather than', 'which is better', 'which one'],
    kan: ['can you', 'could you', 'are you able', 'do you also', 'do you offer'],
    aantal: [['how many', 'how much power', 'which capacity', 'what capacity', 'what size', 'which size', 'how big', 'how large', 'how much capacity'], ['panel', 'panels', 'solar panels', 'solar panel', 'kwp', 'power', 'capacity', 'size', 'wattage', 'watt']],
    werk: ['work', 'come', 'active', 'install', 'area', 'region', 'cover', 'serve', 'near', 'travel', 'deliver', 'operate', 'located'],
    plaatsen: ['heerlen', 'brunssum', 'landgraaf', 'sittard', 'maastricht', 'kerkrade', 'geleen', 'roermond', 'venlo', 'weert', 'valkenburg', 'aachen', 'eindhoven', 'tilburg', 'breda', 'amsterdam', 'rotterdam', 'utrecht', 'the hague', 'groningen', 'limburg', 'brabant', 'belgium', 'germany', 'london', 'manchester', 'uk', 'england', 'ireland', 'paris', 'berlin', 'new york', 'usa', 'france', 'netherlands', 'holland'],
    offtopic: ['pizza', 'capital', 'weather forecast', 'weather tomorrow', 'football', 'soccer', 'recipe', 'bitcoin', 'stocks', 'joke', 'movie', 'restaurant', 'politics', 'president', 'song', 'horoscope', 'france', 'lottery', 'netflix', 'homework', 'maths', 'haircut', 'dog', 'cat', 'time is it', 'hotel']
  },
  es: {
    stop: ['hacen', 'hace', 'hago', 'tambien', 'podemos', 'pueden', 'pasa', 'pasan', 'pasaria', 'ocurre', 'ocurren', 'suele', 'tienen', 'dan', 'saber', 'mismo', 'misma', 'tambien', 'ademas'],
    groepen: [
      ['apagon', 'apagones', 'corte', 'cortes', 'respaldo', 'emergencia', 'backup', 'sinluz'],
      ['merecen', 'pena', 'rentable', 'rentabilidad', 'amortizar', 'amortizacion', 'vale', 'compensa'],
      ['ruido', 'ruidoso', 'sonido', 'silencioso', 'decibelios', 'zumbido', 'volumen', 'ruidosa', 'silenciosa'],
      ['garantia', 'garantias', 'garantizar', 'garantizado'],
      ['mantenimiento', 'revision', 'limpieza', 'servicio', 'limpiar', 'mantener', 'inspeccion'],
      ['tarda', 'tardan', 'dura', 'duran', 'duracion', 'dias', 'semanas', 'plazo', 'tiempo', 'calendario', 'cuanto'],
      ['ayuda', 'ayudas', 'subvencion', 'subvenciones', 'incentivo', 'incentivos', 'bonificacion', 'deduccion', 'desgravacion'],
      ['instalar', 'instalacion', 'montar', 'colocar', 'montaje', 'instalacion', 'instalan', 'instalamos'],
      ['casa', 'vivienda', 'hogar', 'piso', 'domicilio', 'chalet'],
      ['comunidad', 'vecinos', 'propietarios', 'comunitario', 'comunitaria', 'edificio', 'bloque', 'alquiler', 'inquilino', 'arrendador'],
      ['marca', 'marcas', 'fabricante', 'proveedor', 'modelo'],
      ['dormitorio', 'habitacion', 'cuarto', 'salon', 'espacio', 'oficina', 'desvan', 'garaje'],
      ['consumo', 'kwh', 'gasto', 'demanda'],
      ['produccion', 'produce', 'producir', 'rendimiento', 'generar', 'genera', 'generacion', 'produccion'],
      ['potencia', 'capacidad', 'kwp', 'kilovatio', 'tamano', 'dimensionar'],
      ['combinar', 'combinacion', 'junto', 'juntos', 'ambos', 'combinado'],
      ['sombra', 'sombras', 'arboles', 'arbol'],
      ['plana', 'inclinada', 'tejado', 'cubierta', 'techo', 'tejados'],
      ['pago', 'pagar', 'financiacion', 'prestamo', 'financiar', 'cuotas'],
      ['averia', 'defecto', 'roto', 'problema']
    ],
    sleutel: {
      duur: ['cuando empiezan', 'cuando comienzan', 'cuando pueden empezar', 'cuanto tarda', 'cuanto tardan', 'cuanto dura', 'cuanto duran', 'cuantos dias', 'cuantas semanas', 'cuanto tiempo', 'plazo de entrega', 'plazo de instalacion', 'duracion', 'cuando estara', 'cuando termin', 'cuanto hay que esperar', 'cuando pueden', 'cuando podrian', 'cuando vienen', 'cuando pueden venir'],
      garantie: ['garantia', 'garantias', 'garantizan', 'garantizar'],
      onderhoud: ['mantenimiento', 'contrato de servicio', 'revision anual', 'revisiones'],
      merken: ['marca', 'marcas', 'fabricante', 'proveedor', 'que inversor', 'que modelo', 'deye', 'goodwe', 'solaredge', 'ecoflow', 'bliq'],
      contact: ['telefono', 'numero de telefono', 'correo electronico', 'correo', 'email', 'e mail', 'su numero', 'como contactar', 'como les contacto', 'datos de contacto'],
      werkgebied: ['zona de trabajo', 'area de trabajo', 'donde trabajan', 'en que ciudades', 'en que zonas', 'en que regiones', 'que zonas', 'que ciudades', 'a que zonas', 'donde operan'],
      team: ['quien es serge', 'quien es vincent', 'quien es miriam', 'quien es el propietario', 'el propietario de', 'quien dirige', 'con quien hablo', 'quien esta detras', 'dueno', 'quienes son'],
      'wat-doen-wij': ['que hacen', 'que ofrecen', 'que hace uiterst', 'que tipo de empresa', 'a que se dedican', 'que servicios'],
      klantportaal: ['portal de clientes', 'portal del cliente', 'iniciar sesion', 'inicio de sesion', 'mi cuenta', 'mi expediente', 'firmar el presupuesto', 'portal'],
      keurmerken: ['certificado', 'certificados', 'certificacion', 'homologado', 'homologacion', 'sello de calidad', 'instalador autorizado', 'acreditado', 'acreditacion', 'autorizado'],
      reviews: ['opiniones', 'resenas', 'valoraciones', 'experiencias', 'referencias', 'testimonios'],
      spanje: ['espana', 'espanol', 'extranjero'],
      nazorg: ['servicio posterior', 'despues de la instalacion', 'despues de la entrega', 'posventa', 'post venta', 'servicio despues'],
      'hulp-bij-aanvragen': ['subvencion', 'subvenciones', 'ayuda', 'ayudas', 'incentivo', 'incentivos', 'bonificacion', 'deduccion', 'desgravacion', 'next generation'],
      toestemming: ['permiso', 'licencia', 'autorizacion', 'comunidad de propietarios', 'comunidad de vecinos', 'propiedad horizontal', 'arrendador', 'alquiler', 'alquilo', 'de alquiler', 'inquilino', 'arrendatario'],
      vacatures: ['buscan personal', 'vacante', 'oferta de empleo', 'ofertas de empleo', 'trabajar con ustedes', 'trabajar para ustedes', 'contratan', 'contratando', 'bolsa de trabajo', 'busco trabajo', 'busco empleo', 'curriculum', 'puesto de trabajo', 'puestos de trabajo', 'empleo'],
      talen: ['hablan espanol', 'hablan ingles', 'hablan neerlandes', 'hablan aleman', 'habla espanol', 'habla ingles', 'pueden hablar', 'en espanol', 'en ingles', 'hablar en espanol', 'hablar en ingles'],
      werkwijze: ['como trabajan', 'su proceso', 'el proceso', 'el procedimiento', 'cuales son los pasos', 'que pasos', 'paso a paso', 'como funciona el proceso']
    },
    past: ['adecuado', 'adecuada', 'apropiado', 'conveniente', 'encaja', 'encajan', 'es posible en mi', 'es posible para mi', 'sirve para mi', 'sirve para mi casa', 'es para mi', 'para mi casa', 'para mi vivienda', 'para mi situacion', 'me conviene', 'me viene bien', 'es viable', 'viable'],
    aantalNodig: ['necesito', 'necesita', 'hacen falta', 'hace falta', 'instalar', 'caben', 'tamano', 'potencia', 'kwp', 'debo', 'deberia'],
    wanneer: [
      /\bcuando (pueden|puede|podrian|podria|podeis|podemos|hay|tienen|tendrian|vienen|vendran|vendrian|van a poder)\b.*\b(venir|pasar|visitar|ir|hueco|huecos|disponibilidad|disponible|cita|libre|plaza|ver)\b/,
      /\b(rapido|pronto) (pueden|podrian|podeis|vienen)\b(?!.*\b(instalar|instalacion|montar|terminar|acabar|entregar|empezar|comenzar)\b)/,
      /\b(pueden|podrian|podeis|puede) (venir|pasar|visitar|acercarse)\b/,
      /\b(pueden|podrian|podeis|vienen) .*\b(la semana que viene|esta semana|manana|hoy|pasado manana|este fin de semana|el (lunes|martes|miercoles|jueves|viernes|sabado|domingo)|proxima semana|proximo mes)\b/,
      /\bhay (hueco|huecos|disponibilidad|citas? libres?|plaza|plazas)\b/, /\btienen (hueco|huecos|disponibilidad|citas?)\b/, /\b(primer|proxima) (hueco|cita|fecha|disponibilidad)/
    ],
    besparing: ['ahorr', 'amortiz', 'rentab', 'vale la pena', 'valen la pena', 'compensa', 'merece la pena', 'merecen la pena', 'retorno', 'recuper', 'merece la pena ahorrar', 'cuanto se gana', 'cuanto gano', 'cuanto dinero', 'beneficio'],
    subsidie: ['subvenc', 'ayudas', 'hay ayuda', 'deduccion', 'incentivo'],
    klacht: ['reclamacion', 'reclamar', 'queja', 'quejar', 'insatisfech', 'descontent', 'no estoy contento', 'no estoy contenta', 'no estoy satisfech', 'poco satisfech', 'mal servicio', 'decepcion', 'enfadad', 'disgustad'],
    levens: /\b(vida util|vida media|durabilidad|esperanza de vida|cuantos anos (dura|duran|durara|durarian|aguanta|aguantan|funciona|funcionan)|cuanto (dura|duran|durara|aguanta|aguantan)|cuanto tiempo (dura|duran|durara|aguanta|funciona|funcionan)|cada cuantos anos (hay que )?(cambiar|sustituir|reemplazar))\b/,
    levensTxt: /vida util|vida media|\bduran?\b[^.]{0,30}\d/,
    ook: [
      /\b(puedo|podria|podemos|quiero|queremos) (tener|hacer|poner|instalar|conseguir)? ?(eso|lo mismo|uno|unos|yo)? ?(tambien|igual)\s*$/, /\b(quiero|queremos|me gustaria) (eso|lo mismo|uno|una|igual) (tambien|igual)\b/,
      /\b(vecino|vecina|amigo|amiga|conocido|conocida|familiar|hermano|hermana|cunado|companero)\b.*\b(tiene|tienen|puso|instalo|ha instalado|han instalado|se hizo|compro)\b.*\b(de ustedes|con ustedes|ustedes|vuestros)\b/
    ],
    vergelijk: ['o$', 'diferencia', 'versus', 'vs$', 'mejor', 'mas barato', 'mas caro', 'mas eficiente', 'comparar', 'comparacion', 'en vez de', 'cual es mejor', 'cual de'],
    kan: ['pueden ustedes', 'puede usted', 'podrian', 'hacen ustedes', 'ofrecen', 'pueden instalar', 'pueden cambiar'],
    aantal: [['cuantos', 'cuantas', 'que potencia', 'cual potencia', 'que capacidad', 'que tamano', 'cuanta potencia', 'cuanta capacidad', 'cuantos mas', 'numero de'], ['panel', 'paneles', 'placas', 'placa', 'kwp', 'potencia', 'capacidad', 'tamano', 'vatios']],
    werk: ['trabaj', 'vien', 'instal', 'zona', 'region', 'cubr', 'atien', 'cerca', 'llegan', 'operan', 'area', 'servicio en', 'estan en'],
    plaatsen: ['heerlen', 'brunssum', 'landgraaf', 'sittard', 'maastricht', 'kerkrade', 'geleen', 'roermond', 'venlo', 'weert', 'limburgo', 'brabante', 'belgica', 'alemania', 'eindhoven', 'amsterdam', 'rotterdam', 'utrecht', 'paises bajos', 'holanda', 'madrid', 'barcelona', 'valencia', 'sevilla', 'malaga', 'alicante', 'murcia', 'marbella', 'benidorm', 'torrevieja', 'mallorca', 'palma', 'ibiza', 'canarias', 'tenerife', 'zaragoza', 'bilbao', 'granada', 'cadiz', 'girona', 'tarragona', 'almeria', 'costa del sol', 'costa blanca', 'costa brava', 'andalucia', 'cataluna', 'galicia', 'valladolid', 'cordoba', 'vigo', 'gran canaria', 'menorca', 'elche', 'estepona', 'fuengirola', 'javea', 'denia', 'calpe', 'paris', 'francia', 'portugal', 'londres', 'mexico', 'argentina', 'colombia'],
    offtopic: ['pizza', 'capital', 'tiempo manana', 'el clima hoy', 'futbol', 'receta', 'bitcoin', 'acciones', 'chiste', 'pelicula', 'restaurante', 'politica', 'presidente', 'cancion', 'horoscopo', 'francia', 'loteria', 'netflix', 'deberes', 'matematicas', 'peluqueria', 'perro', 'gato', 'que hora es', 'hotel']
  },
  de: {
    stop: ['machen', 'macht', 'mache', 'auch', 'konnen', 'kann', 'passiert', 'geschieht', 'gibt', 'geben', 'wissen', 'selbst', 'ebenfalls', 'zusatzlich', 'ausserdem', 'man', 'bekomme', 'bekommen', 'kriege', 'bieten', 'bietet', 'anbieten', 'kommt', 'gehen', 'geht', 'leute'],
    groepen: [
      ['stromausfall', 'stromausfalle', 'blackout', 'netzausfall', 'notstrom', 'ersatzstrom', 'notstromfunktion', 'inselbetrieb', 'stromunterbrechung', 'stromsperre'],
      ['lohnt', 'lohnen', 'rentiert', 'rentabel', 'rentabilitat', 'amortisation', 'amortisiert', 'amortisieren', 'wirtschaftlich', 'sinnvoll', 'lohnenswert', 'lohnend'],
      ['gerausch', 'gerausche', 'larm', 'lautstarke', 'laut', 'leise', 'flusterleise', 'brummen', 'brummt', 'summt', 'dezibel', 'horbar', 'lautlos', 'schallpegel'],
      ['garantie', 'garantien', 'gewahrleistung', 'garantiert', 'garantieren', 'herstellergarantie'],
      ['wartung', 'wartungsvertrag', 'service', 'inspektion', 'reinigung', 'reinigen', 'instandhaltung', 'kontrolle', 'pflege', 'wartungsarbeiten', 'servicevertrag', 'wartungsintervall'],
      ['dauer', 'dauert', 'dauern', 'lieferzeit', 'zeitraum', 'tage', 'wochen', 'zeitplan', 'frist', 'wartezeit', 'zeit', 'lange'],
      ['forderung', 'forderungen', 'zuschuss', 'zuschusse', 'subvention', 'subventionen', 'forderprogramm', 'beihilfe', 'anreiz', 'anreize', 'bonus', 'steuerabzug', 'unterstutzung'],
      ['installieren', 'installation', 'installiert', 'einbauen', 'einbau', 'montage', 'montieren', 'montiert', 'anbringen', 'anschliessen', 'anschluss', 'aufbau', 'aufstellen', 'verlegen'],
      ['haus', 'hauser', 'wohnung', 'wohnhaus', 'immobilie', 'eigenheim', 'zuhause', 'objekt'],
      ['eigentumergemeinschaft', 'gemeinschaft', 'nachbarn', 'eigentumer', 'vermieter', 'mieter', 'miete', 'mieten', 'mehrfamilienhaus', 'wohnblock', 'mehrparteienhaus', 'hausverwaltung'],
      ['marke', 'marken', 'hersteller', 'lieferant', 'modell', 'modelle'],
      ['schlafzimmer', 'zimmer', 'raum', 'raume', 'wohnzimmer', 'buro', 'dachboden', 'garage', 'keller', 'platz'],
      ['verbrauch', 'stromverbrauch', 'kwh', 'energieverbrauch', 'bedarf', 'strombedarf'],
      ['ertrag', 'ertrage', 'produktion', 'erzeugung', 'erzeugen', 'stromerzeugung', 'wirkungsgrad', 'effizienz', 'produzieren', 'produziert'],
      ['leistung', 'kapazitat', 'kwp', 'kilowatt', 'grosse', 'dimensionierung', 'dimensionieren', 'watt', 'nennleistung'],
      ['kombinieren', 'kombination', 'zusammen', 'gemeinsam', 'beides', 'kombiniert', 'verbinden'],
      ['schatten', 'verschattung', 'beschattung', 'baume', 'baum', 'verschattet'],
      ['flach', 'flachdach', 'schrag', 'schragdach', 'geneigt', 'dach', 'dacher', 'satteldach'],
      ['zahlung', 'bezahlen', 'zahlen', 'finanzierung', 'finanzieren', 'kredit', 'darlehen', 'raten', 'ratenzahlung', 'abzahlen'],
      ['storung', 'defekt', 'kaputt', 'problem', 'fehler', 'ausfall', 'schaden']
    ],
    sleutel: {
      duur: ['wie lange dauert', 'wie lange dauern', 'wie viele tage', 'wie viele wochen', 'wie viel zeit', 'dauer der installation', 'lieferzeit', 'wartezeit', 'bearbeitungszeit', 'wann fertig', 'wann ist es fertig', 'wann sind sie fertig', 'wie schnell konnen', 'wie schnell kann', 'wie schnell ist', 'wann konnen sie anfangen', 'wann konnen sie beginnen', 'wann konnen sie starten', 'wie lange muss man warten', 'zeitrahmen', 'zeitplan', 'wann wird es fertig', 'wie lange braucht', 'wie lange brauchen'],
      garantie: ['garantie', 'garantien', 'gewahrleistung', 'garantieren', 'garantiert'],
      onderhoud: ['wartung', 'wartungsvertrag', 'servicevertrag', 'jahrliche wartung', 'inspektion', 'instandhaltung'],
      merken: ['marke', 'marken', 'hersteller', 'lieferant', 'welcher wechselrichter', 'welches modell', 'welche modelle', 'deye', 'goodwe', 'solaredge', 'ecoflow', 'bliq'],
      contact: ['telefonnummer', 'telefon nummer', 'rufnummer', 'mailadresse', 'mail adresse', 'e mail adresse', 'emailadresse', 'email', 'e mail', 'mail$', 'per mail', 'kontaktdaten', 'kontaktangaben', 'kontaktinformationen', 'erreichbar', 'erreichbarkeit', 'wie erreiche ich', 'wie kann ich sie erreichen', 'wie kann ich sie kontaktieren', 'wie kontaktiere ich', 'ihre nummer', 'ihre telefonnummer', 'ihre mailadresse'],
      werkgebied: ['einsatzgebiet', 'arbeitsgebiet', 'servicegebiet', 'wo arbeiten sie', 'wo sind sie tatig', 'in welchen stadten', 'in welchen orten', 'in welchen regionen', 'in welchen gebieten', 'welche regionen', 'welche stadte', 'welche gebiete', 'welche orte', 'wo operieren sie', 'wo sind sie aktiv', 'in welcher region', 'wo installieren sie', 'in welchen gemeinden'],
      team: ['wer ist serge', 'wer ist vincent', 'wer ist miriam', 'wer sind serge', 'wer ist der inhaber', 'der inhaber', 'inhaber', 'wer leitet', 'wer fuhrt', 'mit wem rede', 'wer steckt dahinter', 'geschaftsfuhrer'],
      'wat-doen-wij': ['was machen sie', 'was bieten sie an', 'was bieten sie', 'was ist uiterst groen', 'was fur ein unternehmen', 'was fur eine firma', 'welche leistungen', 'welche dienstleistungen', 'womit beschaftigen sie sich', 'was machen sie genau', 'was ist solar specialist', 'was macht solar specialist'],
      klantportaal: ['kundenportal', 'kundenkonto', 'kunden portal', 'login', 'log in', 'einloggen', 'mein konto', 'mein account', 'mein kundenkonto', 'meine akte', 'mein vorgang', 'portal', 'angebot online unterschreiben', 'online unterschreiben', 'online unterzeichnen'],
      keurmerken: ['gutesiegel', 'zertifiziert', 'zertifikat', 'zertifikate', 'zertifizierung', 'zugelassen', 'zulassung', 'qualitatssiegel', 'anerkannt', 'anerkennung', 'autorisierter installateur', 'autorisiert', 'akkreditiert', 'akkreditierung', 'installq'],
      reviews: ['bewertung', 'bewertungen', 'rezension', 'rezensionen', 'erfahrungen', 'erfahrungsberichte', 'referenzen', 'kundenstimmen', 'testimonial', 'zufriedene kunden', 'meinungen'],
      spanje: ['spanien', 'spanisch', 'spanische', 'im ausland', 'ausland'],
      nazorg: ['nachbetreuung', 'nach der installation', 'nach der montage', 'nach der ubergabe', 'kundendienst', 'aftersales', 'after sales', 'nach dem einbau', 'nach dem kauf', 'nachsorge'],
      'hulp-bij-aanvragen': ['forderung', 'forderungen', 'zuschuss', 'zuschusse', 'subvention', 'subventionen', 'forderprogramm', 'anreiz', 'anreize', 'steuerabzug', 'steuervorteil', 'gefordert', 'forderfahig', 'beihilfe', 'next generation'],
      toestemming: ['genehmigung', 'genehmigungen', 'baugenehmigung', 'erlaubnis', 'erlaubt', 'zustimmung', 'eigentumergemeinschaft', 'eigentumerversammlung', 'hausverwaltung', 'vermieter', 'miete', 'mieter', 'mieten', 'mietwohnung', 'gemeinschaftseigentum', 'wohnungseigentum'],
      vacatures: ['stellenangebot', 'stellenangebote', 'stellenanzeige', 'offene stelle', 'offene stellen', 'bewerbung', 'bewerben', 'jobs', 'job$', 'arbeiten bei ihnen', 'bei ihnen arbeiten', 'bei euch arbeiten', 'arbeit bei', 'einstellen', 'stellen sie ein', 'suchen sie mitarbeiter', 'suchen sie personal', 'personal gesucht', 'monteur gesucht', 'monteure gesucht', 'karriere', 'ausbildung', 'praktikum', 'lebenslauf', 'arbeitsplatz', 'arbeitsplatze', 'ich suche arbeit', 'ich suche eine stelle', 'ich suche einen job', 'mitarbeiter gesucht', 'team verstarken', 'verstarkung'],
      talen: ['sprechen sie deutsch', 'sprechen sie englisch', 'sprechen sie spanisch', 'sprechen sie niederlandisch', 'sprechen sie hollandisch', 'sprecht ihr deutsch', 'sprechen sie auch deutsch', 'spricht jemand deutsch', 'spricht man deutsch', 'kann ich deutsch sprechen', 'auf deutsch', 'auf englisch', 'auf spanisch', 'in deutsch', 'in englisch', 'in spanisch', 'deutsch sprechen', 'englisch sprechen', 'spanisch sprechen', 'deutschsprachig', 'englischsprachig', 'spanischsprachig', 'welche sprachen'],
      werkwijze: ['arbeitsweise', 'wie arbeiten sie', 'wie lauft der ablauf', 'wie lauft das ab', 'ablauf', 'welche schritte', 'was sind die schritte', 'schritt fur schritt', 'vorgehensweise', 'wie gehen sie vor', 'wie funktioniert die zusammenarbeit', 'prozess', 'das verfahren', 'vorgehen', 'wie verlauft', 'projektablauf']
    },
    past: ['geeignet', 'eignet sich', 'eignen sich', 'passt das', 'passt es', 'passt eine', 'passt ein', 'passen zu', 'passt zu', 'kann das bei mir', 'kann es bei mir', 'ist das bei mir moglich', 'ist es bei mir moglich', 'moglich bei mir', 'moglich in meinem', 'machbar', 'realisierbar', 'fur mein haus', 'fur meine wohnung', 'fur meine situation', 'bei meinem haus', 'bei meiner wohnung', 'bei meiner situation', 'fur mich geeignet', 'funktioniert das bei mir', 'funktioniert es bei mir', 'klappt das bei mir', 'geht das bei mir'],
    aantalNodig: ['brauche', 'benotige', 'brauchen', 'benotigen', 'notig', 'passen', 'platz', 'grosse', 'leistung', 'kwp', 'kapazitat', 'muss ich', 'sollte ich', 'soll ich', 'installieren', 'installiert werden'],
    wanneer: [
      /\bwann (konnen|kann|konnten|wurden|werden|kommen|kommt|haben|hat|ist|sind|waren) (sie|ihr|jemand|man|ein|eine|noch|es|bei ihnen)\b.*\b(kommen|vorbeikommen|vorbei|besuchen|besichtigen|termin|frei|verfugbar|zeit|platz|luft|hausbesuch)\b/,
      /\bwie schnell (konnen|kann|konnten|kommen|kommt|sind|haben) (sie|ihr|jemand|man)\b(?!.*\b(installieren|montieren|einbauen|liefern|fertig|aufbauen|anschliessen|beginnen|anfangen|starten|installation)\b)/,
      /\b(konnen|konnten|wurden|kommen) (sie|ihr|jemand) (bei mir |bei uns )?(vorbeikommen|vorbei kommen|kommen|besuchen|vorbeischauen|vorbei schauen|vorbei)\b/,
      /\b(konnen|konnten) (sie|ihr) .*\b(nachste woche|diese woche|morgen|ubermorgen|heute|dieses wochenende|am wochenende|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|bald|nachsten monat|kommende woche)\b/,
      /\b(fruhester|erster|nachster|nachstmoglicher) (freier |verfugbarer |moglicher )?(termin|zeitpunkt|platz|moment)/, /\bgibt es (noch )?(freie |verfugbare )?(termine|termin|platz|platze|luft|zeit)\b/, /\b(freie|verfugbare|offene) (termine|termin|zeiten|platze|zeitfenster)\b/,
      /\bwann kann ich (einen termin|vorbeikommen|jemanden|sie)\b/, /\bwann konnen wir (uns treffen|einen termin)/
    ],
    besparing: ['sparen', 'spare', 'spart', 'ersparnis', 'einsparung', 'amortisation', 'amortisiert', 'amortisieren', 'rentiert', 'rentabel', 'rentabilitat', 'lohnt sich', 'lohnt es sich', 'lohnen sich', 'lohnt', 'rechnet sich', 'rechnet es sich', 'rechnen sich', 'wie viel bringt', 'was bringt', 'bringt es', 'wie viel spare', 'wie viel kann ich sparen', 'wie viel gewinn', 'verdienen', 'verdiene', 'gewinn', 'rendite', 'zahlt sich aus', 'es wert', 'lohnenswert', 'geld sparen'],
    subsidie: ['forderung', 'forderungen', 'zuschuss', 'zuschusse', 'subvention', 'subventionen', 'forderprogramm', 'anreiz', 'steuerabzug', 'bezuschusst', 'gefordert', 'forderfahig'],
    klacht: ['beschwerde', 'beschweren', 'reklamation', 'reklamieren', 'unzufrieden', 'nicht zufrieden', 'enttauscht', 'schlechter service', 'schlechte erfahrung', 'schlechter kundenservice', 'inakzeptabel', 'arger', 'frechheit', 'unverschamt', 'sauer', 'wutend', 'emport', 'nicht einverstanden', 'mangelhaft', 'schlechte arbeit'],
    levens: /\b(lebensdauer|nutzungsdauer|lebenserwartung|haltbarkeit|langlebigkeit|wie lange (?:halt|halten|funktioniert|funktionieren|lebt|leben)\b|wie viele jahre (?:halt|halten|funktioniert|funktionieren|lebt|leben)\b|wie alt wird|wie alt werden|alle wie viele jahre)/,
    levensTxt: /lebensdauer|nutzungsdauer|lebenserwartung|haltbarkeit|\bhalt(?:en)?\b.{0,40}\d|\d.{0,20}\bjahre?\b.{0,20}\bhalt(?:en)?\b/,
    ook: [
      /\b(kann|darf|mochte|will|wurde) (ich|wir) (das|es|so eins|so einen|so eine|dasselbe|dies)? ?auch (haben|bekommen)?\s*$/, /\b(ich|wir) (mochte|mochten|will|wollen|hatte|hatten) (das|es|dasselbe|so eins|so ein|so eine|dies)( gern| gerne)? auch\b/,
      /\b(nachbar|nachbarin|freund|freundin|bekannter|bekannte|verwandte|verwandter|familie|bruder|schwester|schwager|kollege|kollegin|onkel|tante)\b.*\b(hat|haben|bekam|bekamen|hatte|hatten|liess|liessen)\b.*\b(von ihnen|bei ihnen|durch sie|von euch|bei euch|mit ihnen|installiert)\b/
    ],
    vergelijk: ['oder$', 'unterschied', 'unterschiede', 'versus', 'vs$', 'besser', 'gunstiger', 'billiger', 'teurer', 'effizienter', 'sparsamer', 'vergleich', 'vergleichen', 'anstatt', 'lieber', 'welche von', 'welches von', 'im vergleich'],
    kan: ['konnen sie', 'konnten sie', 'konnt ihr', 'kannst du', 'wurden sie', 'sind sie in der lage', 'machen sie', 'bieten sie', 'installieren sie'],
    aantal: [['wie viele', 'wieviele', 'welche leistung', 'welche grosse', 'welche kapazitat', 'wie gross', 'wie viel leistung', 'wie viel kapazitat', 'anzahl'], ['modul', 'solarmodul', 'solarpanel', 'panel', 'kwp', 'leistung', 'kapazitat', 'grosse', 'watt', 'wp$', 'anlage', 'photovoltaikanlage']],
    werk: ['arbeit', 'tatig', 'aktiv', 'installier', 'montier', 'region', 'gebiet', 'umgebung', 'nahe', 'liefer', 'bedien', 'besuch', 'komm', 'anfahrt', 'einsatz', 'fahr', 'abdeck', 'gemeinde', 'gegend'],
    plaatsen: ['heerlen', 'brunssum', 'landgraaf', 'sittard', 'maastricht', 'kerkrade', 'geleen', 'roermond', 'venlo', 'weert', 'limburg', 'brabant', 'belgien', 'deutschland', 'niederlande', 'holland', 'eindhoven', 'amsterdam', 'rotterdam', 'utrecht', 'aachen', 'koln', 'berlin', 'munchen', 'hamburg', 'frankfurt', 'wien', 'zurich', 'osterreich', 'schweiz', 'frankreich', 'portugal', 'italien', 'england', 'london', 'paris', 'usa'],
    offtopic: ['pizza', 'hauptstadt', 'wetter', 'wettervorhersage', 'wetterbericht', 'fussball', 'rezept', 'bitcoin', 'aktien', 'witz', 'film', 'restaurant', 'politik', 'prasident', 'lied', 'horoskop', 'frankreich', 'lotto', 'netflix', 'hausaufgaben', 'mathe', 'mathematik', 'friseur', 'hund', 'katze', 'wie spat ist es', 'uhrzeit', 'hotel', 'urlaub', 'kino', 'musik']
  }
};
/* plaatsen waar wij (volgens de bedrijfskennis) naartoe gaan, naast de lijst uit het bestand: Spanje wordt apart behandeld */
const SPAANS = ['madrid', 'barcelona', 'valencia', 'sevilla', 'malaga', 'alicante', 'murcia', 'marbella', 'benidorm', 'torrevieja', 'mallorca', 'palma', 'ibiza', 'canarias', 'tenerife', 'zaragoza', 'bilbao', 'granada', 'cadiz', 'girona', 'tarragona', 'almeria', 'costa del sol', 'costa blanca', 'costa brava', 'andalucia', 'cataluna', 'galicia', 'valladolid', 'cordoba', 'vigo', 'gran canaria', 'menorca', 'elche', 'estepona', 'fuengirola', 'javea', 'denia', 'calpe', 'spanje', 'spain', 'espana', 'spanien', 'teneriffa', 'kanarische inseln', 'kanarischen inseln', 'kanaren', 'andalusien', 'katalonien', 'balearen', 'balearische inseln', 'kastilien', 'galicien', 'galizien', 'baskenland', 'aragonien', 'asturien', 'kantabrien', 'kordoba', 'saragossa'];
/* Spaanse plaatsnamen die alleen de Duitse tak erbij telt (de Spaanse tak laat zijn gedrag zoals het was) */
const SPAANS_DE = ['lanzarote', 'fuerteventura', 'la gomera', 'formentera', 'costa de la luz', 'costa calida', 'costa dorada', 'costa del azahar', 'costa tropical', 'san sebastian', 'pamplona', 'cartagena', 'santander', 'oviedo', 'toledo', 'salamanca'];

Object.assign(T.nl, {
  offtopic: 'Daar kan ik u in deze chat niet bij helpen. Ik beantwoord vragen over zonnepanelen, een thuisbatterij, een warmtepomp, airco en laadpalen. Voor iets anders belt of mailt u ons gerust: {tel} of {mail}. Of zal ik vragen of Vincent of Miriam u terugbelt?',
  paginasIntro: 'Daar heb ik geen kort antwoord op. Deze pagina’s komen het dichtst in de buurt:',
  paginasKan: 'Of wij dat doen, hangt af van uw situatie; de adviseur vertelt het u graag. Deze pagina’s komen het dichtst in de buurt:',
  paginaRegel: '‘{t}’: {k}',
  belAanbod: 'Zal ik vragen of Vincent of Miriam u terugbelt?',
  vraagProductSubsidie: 'Voor welk product wilt u het weten?',
  vraagProduct: 'Graag. Voor welk product wilt u weten of het bij uw huis past?',
  productChips: { zonnepanelen: 'Zonnepanelen', thuisbatterij: 'Thuisbatterij', warmtepomp: 'Warmtepomp', airco: 'Airco', laadpaal: 'Laadpaal' },
  // per product de punten van de pagina "Past het bij mijn huis?" (19-12)
  pastVan: {
    zonnepanelen: 'Bij zonnepanelen hangt het af van uw dak: de richting en de helling, schaduw, de ruimte en de staat van het dak. Helemaal zeker weten we het bij de opname bij u thuis.',
    thuisbatterij: 'Bij een thuisbatterij hangt het af van hoeveel stroom u overhoudt, wat u ’s avonds gebruikt en of er een geschikte plek is. Helemaal zeker weten we het bij de opname bij u thuis.',
    warmtepomp: 'Bij een warmtepomp hangt het af van de isolatie, of uw huis warm wordt met water van 50 graden, de ruimte binnen en buiten en uw stroomaansluiting. Helemaal zeker weten we het bij de opname bij u thuis.',
    airco: 'Bij een airco hangt het af van de kamers en van een goede plek voor de buitenunit. Helemaal zeker weten we het bij de opname bij u thuis.',
    laadpaal: 'Bij een laadpaal hangt het af van waar uw auto staat en wat uw aansluiting aankan. Helemaal zeker weten we het bij de opname bij u thuis.'
  },
  past: 'Bij {p} hangt het af van uw woning, zoals het dak, de meterkast en de ruimte. Helemaal zeker weten we het bij de opname bij u thuis.',
  pastZelf: 'Alvast zelf kijken kan op de pagina ‘Past het bij mijn huis?’, met de adrescheck en met de keuzehulp.',
  pastPagina: 'Past het bij mijn huis?', adrescheck: 'Adrescheck', keuzehulp: 'Keuzehulp', productPagina: 'Lees over dit product', installLees: 'Over de installatie',
  aantal: 'Hoeveel panelen u nodig heeft, hangt af van wat u zelf aan stroom gebruikt, van de ruimte op uw dak en van de ligging. De rekenhulp geeft een eerste schatting van uw eigen verbruik. Wat er op uw dak past, bekijkt de adviseur bij de opname.',
  rekenhulp: 'Rekenhulp', hoeWerkt: 'Hoe het werkt',
  plaatsJa: 'Ja, wij werken onder meer in {p}. Wij werken vanuit Kerkrade in Zuid-Limburg.',
  leesDeel: 'Lees dit onderdeel', gesprekKnop: 'Plan een gesprek',
  klacht: 'Vervelend om te horen. Vertel het ons, dan lossen we het samen op.',
  klachtBel: 'U kunt ons ook zelf bellen of mailen.',
  klachtStoring: 'Gaat het om een storing, dan meldt u die het snelst via de storingspagina.',
  mailKnop: 'Mail ons', contactKnop: 'Contact',
  levensduurGeen: 'De levensduur verschilt per apparaat en hangt af van het gebruik. Hoeveel jaar u kunt verwachten, vertelt de adviseur u per apparaat; goed onderhoud helpt het apparaat langer mee te gaan.',
  onderhoudPagina: 'Onderhoud en storingen', toestemmingPagina: 'Toestemming van VvE of verhuurder',
  wanneer: 'U kiest zelf een vrij moment. Dat kan voor een schouw bij u thuis met Serge, of voor een gesprek met Vincent, in de showroom of bij u thuis.',
  wanneerSchouw: 'Schouw bij mij thuis',
  besparingZon: 'Wat zonnepanelen u opleveren, hangt af van uw verbruik, uw dak en hoeveel van de stroom u zelf gebruikt. Een bedrag noem ik hier niet. De rekenhulp laat zien hoeveel stroom u zelf gebruikt; de adviseur rekent het daarna voor uw situatie door.',
  besparingAlg: 'Wat u bespaart, hangt af van uw woning, uw verbruik en hoeveel stroom u zelf gebruikt. Een bedrag noem ik hier niet; de adviseur rekent het met u door voor uw situatie.',
  opbrengstMaand: 'Opbrengst per maand', kostenPagina: 'Wat bepaalt de kosten',
  vergelijkSlot: 'Welke van de twee beter bij u past, en wat dat kost, hangt af van uw woning. Een prijsvergelijking maak ik hier niet; de adviseur zet ze graag voor u naast elkaar.',
  vergelijkPagina: 'Lees over {d}',
  // woningtype, merk, indicatie en bedrag in de vraag (20-12)
  woning: {
    tussenwoning: 'Een tussenwoning heeft aan twee kanten buren en verliest daardoor minder warmte dan een huis met meer buitenmuren. De ruimte in de tuin, op het dak en voor de deur is vaak beperkt.',
    hoekwoning: 'Een hoekwoning heeft een buitenmuur meer dan de huizen in het midden van de rij. Die zijgevel kost warmte, maar de vrije kant kan ook extra mogelijkheden geven om iets te plaatsen.',
    'twee-onder-een-kap': 'Een twee-onder-een-kapwoning heeft drie vrije kanten en één muur samen met de buren. Het verbruik ligt gemiddeld hoger dan in een rijwoning.',
    vrijstaand: 'Een vrijstaand huis heeft aan alle kanten buitenmuren en gemiddeld het hoogste verbruik van alle woningtypes. U hebt vaak de meeste ruimte, maar er is ook meer om goed over na te denken.',
    appartement: 'In een appartement beslist u zelden alleen, omdat onder meer de gevel van alle eigenaars samen is. Het verbruik is gemiddeld het laagst van alle woningtypes, en dat verandert welke stappen logisch zijn.'
  },
  woningSlot: 'Per dienst ziet u op de pagina wat meestal goed past en wat afhangt van uw situatie. Wat bij uw eigen woning past, bespreekt de adviseur met u; helemaal zeker weten we het bij de opname bij u thuis.',
  woningPagina: {
    tussenwoning: 'Verduurzamen in een tussenwoning', hoekwoning: 'Verduurzamen in een hoekwoning', 'twee-onder-een-kap': 'Verduurzamen in een twee-onder-een-kap',
    vrijstaand: 'Verduurzamen in een vrijstaand huis', appartement: 'Verduurzamen in een appartement'
  },
  merkAnder: 'Of een ander merk bij u kan, en welke merken we bij warmtepompen, airco’s en laadpalen gebruiken, bespreekt de adviseur met u in het gesprek.',
  prijsIndicatieGeen: 'Ook een indicatie of een vanafprijs noem ik niet, want het verschilt echt per huis. Na een adviesgesprek krijgt u een voorstel op papier voor uw situatie.',
  prijsIndicatie: 'Ook een indicatie of een vanafprijs noem ik niet, want het verschilt echt per huis. Wat de kosten bepaalt, leest u op de pagina hieronder; na een adviesgesprek krijgt u een voorstel op papier voor uw situatie.',
  prijsBedrag: 'Een bedrag noem of bevestig ik hier niet, want de prijs verschilt per huis. De adviseur bespreekt in een vrijblijvend gesprek wat het bij u wordt.'
});
Object.assign(T.en, {
  offtopic: 'I cannot help you with that in this chat. I answer questions about solar panels, a home battery, a heat pump, air conditioning and EV chargers. For anything else, feel free to call or email us: {tel} or {mail}. Or shall I ask Vincent or Miriam to call you back?',
  paginasIntro: 'I do not have a short answer to that. These pages come closest:',
  paginasKan: 'Whether we can do that depends on your situation, and the adviser will gladly tell you. These pages come closest:',
  paginaRegel: '‘{t}’: {k}',
  belAanbod: 'Shall I ask Vincent or Miriam to call you back?',
  vraagProductSubsidie: 'Which product do you want to know about?',
  vraagProduct: 'Happy to help. Which product do you want to know about?',
  productChips: { zonnepanelen: 'Solar panels', thuisbatterij: 'Home battery', warmtepomp: 'Heat pump', airco: 'Air conditioning', laadpaal: 'EV charger' },
  pastVan: {
    zonnepanelen: 'For solar panels, it depends on your roof: its direction and pitch, shade, the space and the condition of the roof. We know for certain after the site survey at your home.',
    thuisbatterij: 'For a home battery, it depends on how much electricity you have left over, what you use in the evening and whether there is a suitable place. We know for certain after the site survey at your home.',
    warmtepomp: 'For a heat pump, it depends on the insulation, whether your home stays warm with water at 50 degrees, the space inside and outside and your electricity connection. We know for certain after the site survey at your home.',
    airco: 'For air conditioning, it depends on the rooms and on a good place for the outdoor unit. We know for certain after the site survey at your home.',
    laadpaal: 'For an EV charger, it depends on where your car is parked and what your connection can handle. We know for certain after the site survey at your home.'
  },
  past: 'For {p}, it depends on your home, such as the roof, the meter cupboard and the space. We know for certain after the site survey at your home.',
  pastZelf: 'You can read how it works first, and the adviser goes through it with you without obligation.',
  pastPagina: 'Read how it works', adrescheck: '', keuzehulp: '', productPagina: 'Read about this product', installLees: 'About the installation',
  aantal: 'How many panels you need depends on how much electricity you use, the space on your roof and its orientation. The adviser works it out with you at the site survey.',
  rekenhulp: '', hoeWerkt: 'How it works',
  plaatsJa: 'Yes, we work in {p}, among other places. We work from Kerkrade in the south of the Netherlands.',
  leesDeel: 'Read this section', gesprekKnop: 'Book a meeting',
  klacht: 'That is unpleasant to hear. Tell us, so that we can put it right together.',
  klachtBel: 'You can also call or email us yourself.',
  klachtStoring: 'If it is about a fault, the fastest way is to report it on the fault page.',
  mailKnop: 'Email us', contactKnop: 'Contact',
  levensduurGeen: 'The lifespan differs per device and depends on use. How many years you can expect, the adviser tells you per device; good maintenance helps the device last longer.',
  onderhoudPagina: 'Maintenance and faults', toestemmingPagina: 'Permission',
  wanneer: 'You choose a free moment yourself. That can be for a site survey at your home with Serge, or for a conversation with Vincent, in the showroom or at your home.',
  wanneerSchouw: 'Site survey at my home',
  besparingZon: 'What solar panels save you depends on your consumption, your roof and how much of the power you use yourself. I do not give an amount here. The page on how it works shows how the yield differs per month; the adviser then works it out for your situation.',
  besparingAlg: 'What you save depends on your home, your consumption and how much of the power you use yourself. I do not give an amount here; the adviser works it out with you for your situation.',
  opbrengstMaand: 'Yield per month', kostenPagina: 'What determines the costs',
  vergelijkSlot: 'Which of the two suits you better, and what it costs, depends on your home. I do not compare prices here; the adviser will gladly put them side by side for you.',
  vergelijkPagina: 'Read about {d}',
  woning: {
    tussenwoning: 'A terraced house has neighbours on two sides and therefore loses less heat than a house with more outer walls. Space in the garden, on the roof and at the front is often limited.',
    hoekwoning: 'An end-of-terrace house has one outer wall more than the houses in the middle of the row. That side wall loses heat, but the free side can also give extra options for placing something.',
    'twee-onder-een-kap': 'A semi-detached house has three free sides and one wall shared with the neighbours. Consumption is on average higher than in a terraced house.',
    vrijstaand: 'A detached house has outer walls on all sides and on average the highest consumption of all home types. You often have the most space, but there is also more to think through.',
    appartement: 'In an apartment you rarely decide alone, because the facade, among other things, belongs to all owners together. Consumption is on average the lowest of all home types, and that changes which steps make sense.'
  },
  woningSlot: 'The adviser will discuss what suits your home in a no-obligation conversation; we only know for certain after the site survey at your home.',
  woningPagina: {},
  merkAnder: 'The adviser will discuss with you whether another brand is possible, and which brands we use for heat pumps, air conditioning and EV chargers.',
  prijsIndicatieGeen: 'I do not give an indication or a starting price either, because it really differs from home to home. After an advice conversation you receive a written proposal for your situation.',
  prijsIndicatie: 'I do not give an indication or a starting price either, because it really differs from home to home. The page below explains what determines the costs; after an advice conversation you receive a written proposal for your situation.',
  prijsBedrag: 'I do not give or confirm any amount here, because the price differs from home to home. The adviser will discuss what it would be for you in a no-obligation conversation.'
});
Object.assign(T.es, {
  offtopic: 'Con eso no puedo ayudarle en este chat. Respondo a preguntas sobre paneles solares, baterías domésticas, bombas de calor, aire acondicionado y puntos de recarga. Para cualquier otra cosa, llámenos o escríbanos: {tel} o {mail}. ¿O quiere que pida a Vincent o a Miriam que le llamen?',
  paginasIntro: 'No tengo una respuesta corta a eso. Estas páginas son las que más se acercan:',
  paginasKan: 'Si podemos hacerlo depende de su situación, y el asesor se lo cuenta con gusto. Estas páginas son las que más se acercan:',
  paginaRegel: '«{t}»: {k}',
  belAanbod: '¿Quiere que pida a Vincent o a Miriam que le llamen?',
  vraagProductSubsidie: '¿De qué producto quiere saberlo?',
  vraagProduct: 'Con gusto. ¿De qué producto quiere saberlo?',
  productChips: { zonnepanelen: 'Paneles solares', thuisbatterij: 'Batería doméstica', warmtepomp: 'Bomba de calor', airco: 'Aire acondicionado', laadpaal: 'Punto de recarga' },
  pastVan: {
    zonnepanelen: 'En el caso de los paneles solares, depende de su tejado: la orientación y la inclinación, las sombras, el espacio y el estado del tejado. Lo sabemos con certeza tras la visita técnica a su casa.',
    thuisbatterij: 'En el caso de una batería doméstica, depende de cuánta electricidad le sobra, de lo que consume por la noche y de si hay un lugar adecuado. Lo sabemos con certeza tras la visita técnica a su casa.',
    warmtepomp: 'En el caso de una bomba de calor, depende del aislamiento, de si su casa se calienta con agua a 50 grados, del espacio dentro y fuera y de su conexión eléctrica. Lo sabemos con certeza tras la visita técnica a su casa.',
    airco: 'En el caso del aire acondicionado, depende de las habitaciones y de un buen lugar para la unidad exterior. Lo sabemos con certeza tras la visita técnica a su casa.',
    laadpaal: 'En el caso de un punto de recarga, depende de dónde aparca su coche y de lo que admite su conexión. Lo sabemos con certeza tras la visita técnica a su casa.'
  },
  past: 'En el caso de {p}, depende de su vivienda, por ejemplo el tejado, el cuadro eléctrico y el espacio. Lo sabemos con certeza tras la visita técnica a su casa.',
  pastZelf: 'Puede leer primero cómo funciona, y el asesor lo repasa con usted sin compromiso.',
  pastPagina: 'Leer cómo funciona', adrescheck: '', keuzehulp: '', productPagina: 'Leer sobre este producto', installLees: 'Sobre la instalación',
  aantal: 'Cuántos paneles necesita depende de cuánta electricidad consume, del espacio de su tejado y de su orientación. El asesor lo calcula con usted en la visita técnica.',
  rekenhulp: '', hoeWerkt: 'Cómo funciona',
  plaatsJa: 'Sí, trabajamos, entre otros lugares, en {p}. Trabajamos desde Kerkrade, en el sur de los Países Bajos.',
  leesDeel: 'Leer este apartado', gesprekKnop: 'Concertar una reunión',
  klacht: 'Lamentamos oírlo. Cuéntenoslo, para que lo solucionemos juntos.',
  klachtBel: 'También puede llamarnos o escribirnos usted mismo.',
  klachtStoring: 'Si se trata de una avería, lo más rápido es avisar en la página de averías.',
  mailKnop: 'Escríbanos', contactKnop: 'Contacto',
  levensduurGeen: 'La vida útil varía según el aparato y depende del uso. Cuántos años puede esperar, se lo dice el asesor para cada aparato; un buen mantenimiento ayuda a que dure más.',
  onderhoudPagina: 'Mantenimiento y averías', toestemmingPagina: 'Permiso',
  wanneer: 'Usted elige un momento libre. Puede ser para una visita técnica en su casa con Serge, o para una conversación con Vincent, también en su casa.',
  wanneerSchouw: 'Visita técnica en mi casa',
  besparingZon: 'Lo que ahorran los paneles solares depende de su consumo, de su tejado y de cuánta electricidad usa usted mismo. Aquí no doy ninguna cantidad. La página «Cómo funciona» cita PVGIS, una herramienta para estimar la producción en su zona; después el asesor lo calcula para su caso.',
  besparingAlg: 'Lo que ahorra depende de su vivienda, de su consumo y de cuánta electricidad usa usted mismo. Aquí no doy ninguna cantidad; el asesor lo calcula con usted para su caso.',
  opbrengstMaand: 'Producción por mes', kostenPagina: 'Qué determina los costes',
  vergelijkSlot: 'Cuál de las dos le conviene más, y cuánto cuesta, depende de su vivienda. Aquí no comparo precios; el asesor se las pondrá gustosamente una al lado de la otra.',
  vergelijkPagina: 'Leer sobre {d}',
  woning: {
    tussenwoning: 'Una casa adosada tiene vecinos a ambos lados y por eso pierde menos calor que una casa con más paredes exteriores. El espacio en el jardín, en el tejado y delante de la puerta suele ser limitado.',
    hoekwoning: 'Una casa de esquina tiene una pared exterior más que las casas del medio de la hilera. Esa pared lateral pierde calor, pero el lado libre también puede dar más posibilidades para colocar algo.',
    'twee-onder-een-kap': 'Una casa pareada tiene tres lados libres y una pared compartida con los vecinos. El consumo es, de media, más alto que en una casa adosada.',
    vrijstaand: 'Una casa independiente tiene paredes exteriores por todos los lados y, de media, el consumo más alto de todos los tipos de vivienda. Suele tener más espacio, pero también hay más cosas que pensar.',
    appartement: 'En un piso rara vez decide usted solo, porque la fachada, entre otras cosas, es de todos los propietarios juntos. El consumo es, de media, el más bajo de todos los tipos de vivienda, y eso cambia qué pasos tienen sentido.'
  },
  woningSlot: 'El asesor hablará con usted sobre qué encaja con su vivienda en una conversación sin compromiso; solo lo sabremos con certeza tras la visita técnica a su casa.',
  woningPagina: {},
  merkAnder: 'El asesor le dirá en la conversación si es posible otra marca en su caso, y qué marcas usamos para bombas de calor, aire acondicionado y puntos de recarga.',
  prijsIndicatieGeen: 'Tampoco doy una indicación ni un precio «desde», porque varía mucho de una vivienda a otra. Después de una conversación de asesoramiento recibe una propuesta por escrito para su caso.',
  prijsIndicatie: 'Tampoco doy una indicación ni un precio «desde», porque varía mucho de una vivienda a otra. En la página de abajo puede leer qué determina los costes; después de una conversación de asesoramiento recibe una propuesta por escrito para su caso.',
  prijsBedrag: 'Aquí no doy ni confirmo ninguna cantidad, porque el precio varía de una vivienda a otra. El asesor hablará con usted de lo que sería en su caso, en una conversación sin compromiso.'
});

Object.assign(T.de, {
  offtopic: 'Dabei kann ich Ihnen in diesem Chat nicht helfen. Ich beantworte Fragen zu Solarmodulen, Batteriespeichern, Wärmepumpen, Klimaanlagen und Ladestationen. Bei allem anderen rufen Sie uns gern an oder schreiben Sie uns: {tel} oder {mail}. Oder soll ich fragen, ob Vincent oder Miriam Sie zurückrufen kann?',
  paginasIntro: 'Darauf habe ich keine kurze Antwort. Diese Seiten kommen der Frage am nächsten:',
  paginasKan: 'Ob wir das machen, hängt von Ihrer Situation ab, und der Berater sagt es Ihnen gern. Diese Seiten kommen der Frage am nächsten:',
  paginaRegel: '„{t}“: {k}',
  belAanbod: 'Soll ich fragen, ob Vincent oder Miriam Sie zurückrufen kann?',
  vraagProductSubsidie: 'Zu welchem Produkt möchten Sie das wissen?',
  vraagProduct: 'Gern. Zu welchem Produkt möchten Sie das wissen?',
  productChips: { zonnepanelen: 'Solarmodule', thuisbatterij: 'Batteriespeicher', warmtepomp: 'Wärmepumpe', airco: 'Klimaanlage', laadpaal: 'Ladestation' },
  pastVan: {
    zonnepanelen: 'Bei Solarmodulen hängt es von Ihrem Dach ab: der Ausrichtung und der Neigung, dem Schatten, dem Platz und dem Zustand des Dachs. Sicher wissen wir es erst nach dem Vor-Ort-Termin bei Ihnen zu Hause.',
    thuisbatterij: 'Bei einem Batteriespeicher hängt es davon ab, wie viel Strom Ihnen übrig bleibt, was Sie abends verbrauchen und ob es einen geeigneten Platz gibt. Sicher wissen wir es erst nach dem Vor-Ort-Termin bei Ihnen zu Hause.',
    warmtepomp: 'Bei einer Wärmepumpe hängt es von der Dämmung ab, davon, ob Ihr Haus mit Wasser von 50 Grad warm wird, vom Platz drinnen und draußen und von Ihrem Stromanschluss. Sicher wissen wir es erst nach dem Vor-Ort-Termin bei Ihnen zu Hause.',
    airco: 'Bei einer Klimaanlage hängt es von den Räumen und von einem guten Platz für das Außengerät ab. Sicher wissen wir es erst nach dem Vor-Ort-Termin bei Ihnen zu Hause.',
    laadpaal: 'Bei einer Ladestation hängt es davon ab, wo Ihr Auto parkt und was Ihr Anschluss verträgt. Sicher wissen wir es erst nach dem Vor-Ort-Termin bei Ihnen zu Hause.'
  },
  past: 'Bei {p} hängt es von Ihrem Zuhause ab, etwa vom Dach, vom Sicherungskasten und vom Platz. Sicher wissen wir es erst nach dem Vor-Ort-Termin bei Ihnen zu Hause.',
  pastZelf: 'Sie können zuerst nachlesen, wie es funktioniert, und der Berater geht es unverbindlich mit Ihnen durch.',
  pastPagina: 'Nachlesen, wie es funktioniert', adrescheck: '', keuzehulp: '', productPagina: 'Über dieses Produkt lesen', installLees: 'Über die Installation',
  aantal: 'Wie viele Solarmodule Sie brauchen, hängt davon ab, wie viel Strom Sie verbrauchen, vom Platz auf Ihrem Dach und von seiner Ausrichtung. Der Berater berechnet es mit Ihnen beim Vor-Ort-Termin.',
  rekenhulp: '', hoeWerkt: 'So funktioniert es',
  plaatsJa: 'Ja, wir arbeiten unter anderem in {p}. Wir arbeiten von Kerkrade aus, im Süden der Niederlande.',
  leesDeel: 'Diesen Abschnitt lesen', gesprekKnop: 'Gespräch vereinbaren',
  klacht: 'Das tut uns leid. Erzählen Sie es uns, damit wir es gemeinsam lösen können.',
  klachtBel: 'Sie können uns auch selbst anrufen oder schreiben.',
  klachtStoring: 'Handelt es sich um eine Störung, melden Sie diese am schnellsten auf der Störungsseite.',
  mailKnop: 'Schreiben Sie uns', contactKnop: 'Kontakt',
  levensduurGeen: 'Die Lebensdauer ist je nach Gerät unterschiedlich und hängt von der Nutzung ab. Wie viele Jahre Sie erwarten können, sagt Ihnen der Berater für jedes Gerät; gute Wartung trägt dazu bei, dass es länger hält.',
  onderhoudPagina: 'Wartung und Störungen', toestemmingPagina: 'Genehmigung',
  wanneer: 'Sie wählen selbst einen freien Zeitpunkt. Das kann für einen Vor-Ort-Termin bei Ihnen zu Hause mit Serge sein oder für ein Gespräch mit Vincent, ebenfalls bei Ihnen zu Hause.',
  wanneerSchouw: 'Vor-Ort-Termin bei mir zu Hause',
  besparingZon: 'Was Solarmodule Ihnen sparen, hängt von Ihrem Verbrauch, von Ihrem Dach und davon ab, wie viel Strom Sie selbst nutzen. Einen Betrag nenne ich hier nicht. Die Seite „So funktioniert es“ nennt PVGIS, ein Werkzeug zur Schätzung der Erzeugung in Ihrer Gegend; danach berechnet der Berater es für Ihren Fall.',
  besparingAlg: 'Was Sie sparen, hängt von Ihrem Zuhause, von Ihrem Verbrauch und davon ab, wie viel Strom Sie selbst nutzen. Einen Betrag nenne ich hier nicht; der Berater berechnet es mit Ihnen für Ihren Fall.',
  opbrengstMaand: 'Erzeugung pro Monat', kostenPagina: 'Was die Kosten bestimmt',
  vergelijkSlot: 'Welche der beiden besser zu Ihnen passt und was sie kostet, hängt von Ihrem Zuhause ab. Einen Preisvergleich mache ich hier nicht; der Berater legt sie Ihnen gern nebeneinander.',
  vergelijkPagina: 'Zum Thema {d} lesen',
  woning: {
    tussenwoning: 'Ein Reihenhaus hat auf beiden Seiten Nachbarn und verliert deshalb weniger Wärme als ein Haus mit mehr Außenwänden. Der Platz im Garten, auf dem Dach und vor der Tür ist oft begrenzt.',
    hoekwoning: 'Ein Eckhaus hat eine Außenwand mehr als die Häuser in der Mitte der Reihe. Diese Seitenwand verliert Wärme, aber die freie Seite kann auch zusätzliche Möglichkeiten bieten, etwas aufzustellen.',
    'twee-onder-een-kap': 'Ein Doppelhaus hat drei freie Seiten und eine gemeinsame Wand mit den Nachbarn. Der Verbrauch ist im Durchschnitt höher als bei einem Reihenhaus.',
    vrijstaand: 'Ein freistehendes Haus hat auf allen Seiten Außenwände und im Durchschnitt den höchsten Verbrauch aller Wohnungstypen. Oft haben Sie den meisten Platz, aber es gibt auch mehr zu bedenken.',
    appartement: 'In einer Wohnung entscheiden Sie selten allein, denn unter anderem die Fassade gehört allen Eigentümern gemeinsam. Der Verbrauch ist im Durchschnitt der niedrigste aller Wohnungstypen, und das ändert, welche Schritte sinnvoll sind.'
  },
  woningSlot: 'Der Berater bespricht in einem unverbindlichen Gespräch mit Ihnen, was zu Ihrem Zuhause passt; sicher wissen wir es erst nach dem Vor-Ort-Termin bei Ihnen zu Hause.',
  woningPagina: {},
  merkAnder: 'Der Berater sagt Ihnen im Gespräch, ob in Ihrem Fall eine andere Marke möglich ist und welche Marken wir für Wärmepumpen, Klimaanlagen und Ladestationen verwenden.',
  prijsIndicatieGeen: 'Auch eine Richtangabe oder einen „ab“-Preis nenne ich nicht, denn es ist von Haus zu Haus sehr unterschiedlich. Nach einem Beratungsgespräch erhalten Sie einen schriftlichen Vorschlag für Ihren Fall.',
  prijsIndicatie: 'Auch eine Richtangabe oder einen „ab“-Preis nenne ich nicht, denn es ist von Haus zu Haus sehr unterschiedlich. Auf der Seite unten lesen Sie, was die Kosten bestimmt; nach einem Beratungsgespräch erhalten Sie einen schriftlichen Vorschlag für Ihren Fall.',
  prijsBedrag: 'Einen Betrag nenne oder bestätige ich hier nicht, denn der Preis ist von Haus zu Haus unterschiedlich. Der Berater bespricht in einem unverbindlichen Gespräch, was es in Ihrem Fall wäre.'
});

/* ---------- woningtype, merk, indicatie, bedrag en terugbellen (20-12) ---------- */
/* Alles op de genormaliseerde tekst (kleine letters, zonder accenten, leestekens als spatie). */
const EXTRA = {
  nl: {
    woning: [
      ['twee-onder-een-kap', /\b(?:twee|2) onder (?:een|1) ?kap|\btweekapper|\bhalf ?vrijstaand/],
      ['hoekwoning', /\bhoekwoning|\bhoekhuis|\bhoekhuizen|\bhoek woning/],
      ['vrijstaand', /\bvrijstaande?\b|\bvrijstaand/],
      ['tussenwoning', /\brijtjes ?(?:huis|huizen|woning|woningen)|\brijwoning|\brijhuis|\btussenwoning|\btussenhuis|\bgeschakelde woning/],
      ['appartement', /\bappartement|\bflats?\b|\bbovenwoning|\bbenedenwoning|\bmaisonnette|\bportiekwoning|\bgalerijflat|\bpenthouse/]
    ],
    vraagwoord: ['wanneer', 'waar', 'waarom', 'welke', 'welk', 'wie', 'hoe', 'wat'],
    jn: /^(?:werkt|werken|kan|kunnen|kunt|mag|mogen|past|passen|is|zijn|heb|hebben|doen|doet)\b/,
    advies: ['raden', 'raadt', 'advies', 'adviseren', 'aanbevelen', 'aanbeveling', 'tips', 'wat past', 'wat zou', 'wat is slim', 'wat is verstandig', 'wat moet ik', 'wat moeten we', 'mogelijkheden', 'wat kan ik', 'wat kunnen we'],
    merk: /\b(?:tesla|powerwall|huawei|sma|growatt|enphase|victron|sonnen|byd|lg|daikin|mitsubishi|panasonic|fronius|solax|sungrow|samsung|vaillant|nibe|toshiba|bosch|viessmann|kostal|hoymiles|jinko|trina|longi|qcells|alpha ?ess|fox ?ess|sigenergy|easee|zaptec)\b/g,
    merkVraag: n => /\b(?:jullie|julie|u|uw)\b/.test(n) && /\b(?:werk|heb|lever|plaats|installeer|verkoop|gebruik|bied|voer|monteer|doe|doet|hanteer|ondersteun|beschik|kunnen|kan|kunt)\w*/.test(n) && !/\b(?:repar|vervang|onderhoud|service|storing|kapot|stuk)\w*/.test(n),
    indicatie: ['indicatie', 'ongeveer', 'globaal', 'globale', 'ruwe', 'schatting', 'richtprijs', 'richtbedrag', 'vanaf', 'ballpark', 'gemiddeld', 'gemiddelde', 'grofweg', 'circa', 'bandbreedte', 'range', 'een idee', 'enig idee', 'orde van grootte'],
    vul: ['geef', 'geeft', 'nou', 'nu', 'gewoon', 'even', 'toch', 'maar', 'dan', 'mij', 'me', 'eens', 'graag', 'noem', 'noemt', 'noemen', 'zeg', 'zeggen', 'alsjeblieft', 'alstublieft', 'aub', 'dus', 'idee', 'bedrag', 'bedragen', 'prijs', 'prijzen', 'chat', 'bot'],
    terugbel: ['teruggebeld', 'terug gebeld', 'terugbel', 'terug bellen', 'bel me', 'bel mij', 'bel ons', 'me bellen', 'mij bellen', 'ons bellen', 'me opbellen', 'mij opbellen', 'graag contact', 'contact graag', 'neem contact met me op', 'neem contact met mij op', 'neem contact op met mij', 'neem contact op met me', 'laat iemand bellen', 'laat me bellen', 'laat mij bellen']
  },
  en: {
    woning: [
      ['twee-onder-een-kap', /\bsemi ?detached/],
      ['hoekwoning', /\bend of ?terrace|\bend terrace|\bend of row|\bcorner (?:house|home|property|terrace)/],
      ['vrijstaand', /\bdetached (?:house|home|property|villa|bungalow)|\b(?:a|my|our) detached\b(?! (?:garage|shed|barn|roof))|\bstand ?alone (?:house|home)|\bfreestanding (?:house|home)/],
      ['tussenwoning', /\bterraced\b|\bterrace(?:d)? (?:house|home|property)|\brow (?:house|home)|\btown ?house/],
      ['appartement', /\bapartments?\b|\bcondo(?:minium)?s?\b|\bflats?\b(?! roof)/]
    ],
    vraagwoord: ['when', 'where', 'why', 'which', 'who', 'how'],
    jn: /^(?:does|do|can|could|is|are|will|would|may|should)\b/,
    advies: ['recommend', 'advise', 'advice', 'suggest', 'what suits', 'what fits', 'what should', 'what can i', 'what would', 'options', 'what is best', 'what s best', 'what is a good'],
    merk: /\b(?:tesla|powerwall|huawei|sma|growatt|enphase|victron|sonnen|byd|lg|daikin|mitsubishi|panasonic|fronius|solax|sungrow|samsung|vaillant|nibe|toshiba|bosch|viessmann|kostal|hoymiles|jinko|trina|longi|qcells|alpha ?ess|fox ?ess|sigenergy|easee|zaptec)\b/g,
    merkVraag: n => /\b(?:you|your)\b/.test(n) && /\b(?:work|use|install|sell|supply|offer|carry|stock|fit|provide|have|handle|support|deal|can|do|does)\b/.test(n) && !/\b(?:repair|fix|service|maintenance|replace|broken|fault)\w*/.test(n),
    indicatie: ['rough idea', 'ballpark', 'estimate', 'estimated', 'roughly', 'approximately', 'approx', 'average', 'starting from', 'starting price', 'starts from', 'from how much', 'rough price', 'rough figure', 'range', 'indication', 'guide price', 'ish'],
    vul: ['just', 'give', 'me', 'a', 'an', 'some', 'the', 'please', 'tell', 'can', 'you', 'could', 'something', 'any', 'at', 'least', 'idea', 'figure', 'number', 'like', 'about', 'what', 'is', 'it', 'simply', 'only', 'even', 'still', 'price', 'prices', 'cost', 'costs', 'rough', 'then', 'so'],
    terugbel: ['call me', 'call me back', 'give me a call', 'ring me', 'phone me', 'call back', 'callback', 'call us back', 'contact me', 'get in touch with me', 'be called back', 'return my call', 'someone call', 'have someone call', 'a call back', 'like a call', 'like to be called', 'please call']
  },
  es: {
    woning: [
      ['hoekwoning', /\b(?:casa|vivienda|chalet|adosad[oa]) (?:de |en )?esquina\b/],
      ['twee-onder-een-kap', /\bparead[oa]s?\b|\bcasa pareada\b/],
      ['tussenwoning', /\badosad[oa]s?\b|\bcasa en hilera\b/],
      ['vrijstaand', /\b(?:casa|vivienda) (?:independiente|aislada)\b|\bchalet\b|\bchalets\b|\bchale\b/],
      ['appartement', /\bpisos?\b|\bapartamentos?\b|\bdepartamentos?\b/]
    ],
    vraagwoord: ['cuando', 'donde', 'porque', 'cual', 'cuales', 'quien', 'como', 'que'],
    jn: /^(?:funciona|funcionan|puedo|podemos|se puede|puede|es|son|hay|sirve)\b/,
    advies: ['recomiend', 'recomend', 'aconsej', 'sugier', 'que me conviene', 'que encaja', 'opciones', 'que puedo', 'que podemos', 'que seria mejor', 'que es mejor'],
    merk: /\b(?:tesla|powerwall|huawei|sma|growatt|enphase|victron|sonnen|byd|lg|daikin|mitsubishi|panasonic|fronius|solax|sungrow|samsung|vaillant|nibe|toshiba|bosch|viessmann|kostal|hoymiles|jinko|trina|longi|qcells|alpha ?ess|fox ?ess|sigenergy|easee|zaptec)\b/g,
    merkVraag: n => /\b(?:trabaj|instal|vend|tien|us[ae]n|utiliz|ofrec|suministr|coloc|mont|manej|hac|pued|podr)\w*/.test(n) && !/\b(?:repar|arregl|averi|mantenimiento|sustitu)\w*/.test(n),
    indicatie: ['idea aproximada', 'aproximad', 'aproximadamente', 'mas o menos', 'orientativ', 'desde', 'estimacion', 'estimar', 'rango', 'promedio', 'media', 'indicacion', 'cifra aproximada', 'a ojo', 'grosso modo', 'una idea'],
    vul: ['dame', 'dime', 'deme', 'digame', 'dar', 'daria', 'puede', 'pueden', 'podria', 'podrian', 'una', 'un', 'idea', 'cifra', 'solo', 'simplemente', 'por', 'favor', 'al', 'menos', 'algo', 'aunque', 'sea', 'me', 'dices', 'decir', 'di', 'precio', 'precios', 'coste', 'costes', 'entonces', 'pues'],
    terugbel: ['llamenme', 'llamame', 'llamarme', 'me llamen', 'que me llamen', 'me llamas', 'me pueden llamar', 'me puede llamar', 'pueden llamarme', 'puede llamarme', 'me llaman', 'devolver la llamada', 'devuelvan la llamada', 'devuelvanme la llamada', 'quiero una llamada', 'contacten conmigo', 'contactenme', 'me contacten', 'pongase en contacto conmigo', 'pongan se en contacto conmigo', 'pónganse en contacto conmigo', 'ponganse en contacto conmigo']
  },
  de: {
    woning: [
      ['hoekwoning', /\beckhaus|\beckhauser|\becke haus|\bendhaus|\bendreihenhaus|\breiheneckhaus|\beckreihenhaus|\becke reihenhaus/],
      ['twee-onder-een-kap', /\bdoppelhaus|\bdoppelhaushalfte|\bdoppel haus|\bdoppelhauser/],
      ['vrijstaand', /\beinfamilienhaus|\bfreistehend|\bvilla\b|\bvillen\b|\bchalet\b|\bfinca\b|\beinzelhaus|\bfreistehendes/],
      ['tussenwoning', /\breihenhaus|\breihenhauser|\breihenmittelhaus|\bmittelhaus|\breihenmittel/],
      ['appartement', /\bwohnung|\bapartment|\bpiso\b|\bpisos\b|\beigentumswohnung|\bmehrfamilienhaus|\bdachgeschoss|\bpenthouse|\bmaisonette|\bwohnblock/]
    ],
    vraagwoord: ['wann', 'wo', 'warum', 'wieso', 'weshalb', 'welche', 'welcher', 'welches', 'welchen', 'wer', 'wie', 'was'],
    jn: /^(?:funktioniert|funktionieren|kann|konnen|konnte|darf|durfen|passt|passen|ist|sind|haben|hat|gibt|geht|gehen|machen|macht|lohnt|wird|werden|wurde|wurden|soll|sollte|sollen|bieten|installieren)\b/,
    advies: ['empfehlen', 'empfehlung', 'empfiehlt', 'empfohlen', 'raten', 'rat$', 'beraten', 'tipps', 'tipp', 'vorschlag', 'vorschlagen', 'was passt', 'was eignet', 'was wurden sie', 'was soll ich', 'was sollten wir', 'was konnen wir', 'was kann ich', 'moglichkeiten', 'optionen', 'was ist am besten', 'was ist sinnvoll', 'was ist klug', 'was bietet sich an', 'was bietet sich'],
    merk: /\b(?:tesla|powerwall|huawei|sma|growatt|enphase|victron|sonnen|byd|lg|daikin|mitsubishi|panasonic|fronius|solax|sungrow|samsung|vaillant|nibe|toshiba|bosch|viessmann|kostal|hoymiles|jinko|trina|longi|qcells|alpha ?ess|fox ?ess|sigenergy|easee|zaptec)\b/g,
    merkVraag: n => /\b(?:sie|ihr)\b/.test(n) && /\b(?:arbeiten|arbeitet|verwenden|verwendet|nutzen|nutzt|installieren|installiert|verkaufen|verkauft|liefern|liefert|bieten|bietet|haben|hat|fuhren|fuhrt|montieren|montiert|unterstutzen|konnen|kann|machen|macht|setzen)\w*/.test(n) && !/\b(?:reparier|repar|wart|service|ersetz|austausch|storung|defekt|kaputt|fehler)\w*/.test(n),
    indicatie: ['grobe idee', 'grobe richtung', 'richtung', 'ungefahr', 'circa', 'ca$', 'etwa$', 'richtwert', 'richtpreis', 'schatzung', 'geschatzt', 'grob', 'durchschnitt', 'durchschnittlich', 'ab wie viel', 'ab welchem preis', 'ab preis', 'startpreis', 'ab$', 'spanne', 'preisspanne', 'bandbreite', 'grossenordnung', 'anhaltspunkt', 'orientierung', 'pi mal daumen', 'pauschal', 'ballpark', 'eine vorstellung', 'eine ahnung', 'irgendeine idee'],
    vul: ['geben', 'gib', 'nennen', 'nenn', 'nennt', 'sagen', 'sag', 'mal', 'doch', 'bitte', 'einfach', 'wenigstens', 'zumindest', 'irgendeine', 'irgendwas', 'idee', 'zahl', 'betrag', 'preis', 'preise', 'kosten', 'chat', 'bot', 'trotzdem', 'dann', 'also', 'nun', 'jetzt'],
    terugbel: ['ruckruf', 'rueckruf', 'ruckrufen', 'zuruckrufen', 'zuruck rufen', 'rufen sie mich an', 'rufen sie mich zuruck', 'rufen sie uns an', 'rufen sie uns zuruck', 'ruf mich an', 'ruf mich zuruck', 'ruft mich an', 'ruft mich zuruck', 'rufen sie an', 'ruft an', 'mich anrufen', 'uns anrufen', 'mich bitte anrufen', 'konnen sie mich anrufen', 'konnten sie mich anrufen', 'konnen sie mich zuruckrufen', 'rufen sie mich bitte', 'rufen sie mich doch', 'melden sie sich bei mir', 'melden sie sich telefonisch', 'kontaktieren sie mich', 'nehmen sie kontakt mit mir auf', 'nehmen sie kontakt auf', 'kontakt mit mir auf', 'ich mochte einen anruf', 'ich hatte gern einen anruf', 'ich hatte gerne einen anruf', 'angerufen werden', 'zuruckgerufen werden', 'lassen sie mich anrufen', 'lassen sie mich zuruckrufen', 'bitte um ruckruf', 'bitte um rueckruf']
  }
};
/* ---------- Spanje: de tabellen voor /nl/ en /en/ van de Spaanse site (land 'es') ---------- */
/* De Nederlandse en Engelse versie van de Spaanse site is een letterlijke vertaling van de Spaanse site. Daarom hebben deze tabellen dezelfde
   vorm en sleutels als de Spaanse (T.es, DATA.es, SLIM.es, EXTRA.es). Is de Spaanse tekst gewoon een vertaling van de tekst voor de Nederlandse site (uiterstgroen.nl),
   dan is die tekst overgenomen; is hij voor Spanje aangepast, dan is het Spaans vertaald. De oorspronkelijke tabellen (T.nl, T.en en de rest) blijven
   zoals ze zijn. Hier staat niets over een toonzaal, Nederlandse subsidie- of salderingsregels of de pagina's met de adrescheck en de keuzehulp.
   De teksten staan in hun definitieve vorm, zonder de demotekst, net als bij de Duitse tabel: live.mjs hoeft er niets aan te veranderen.
   Alleen de motor kiest ze, als window.UG.land 'es' is (maakMotor, optie land). */
const SPANJE = (() => {
  const nl = {
    T: {
      open: 'Chat openen', sluit: 'Chat sluiten', titel: 'Uiterst Groen',
      sub: 'Stel uw vraag. Liever een mens? Dat kan altijd.',
      voet: 'Deze assistent geeft vaste antwoorden op basis van de informatie op deze site. Wilt u liever een mens spreken, dan kan dat altijd.',
      hallo: 'Goedendag. Waar kan ik u mee helpen?',
      chips: {
        afspraak: 'Afspraak maken', storing: 'Storing melden', mens: 'Iemand spreken',
        prijs: 'Wat kost het?', subsidie: 'Is er subsidie?', duur: 'Hoe lang duurt het?', passen: 'Kan dat bij mij?',
        ja: 'Ja', nee: 'Nee', weet: 'Weet ik niet'
      },
      label: 'Uw vraag', plaats: 'Typ uw vraag', stuur: 'Verstuur',
      gevaar: 'Bij brand of direct gevaar: bel 112.',
      afspraak: 'In Spanje hebben wij geen toonzaal. Het adviesgesprek en de schouw vinden bij u thuis plaats, op afspraak.',
      afspraakKnop: 'Maak een afspraak',
      schouw: 'Bij een schouw komt Serge bij u thuis kijken naar uw dak, meterkast en de plek van de installatie.',
      schouwKnop: 'Kies een moment',
      verkoop: 'In een verkoopgesprek bespreekt Vincent bij u thuis met u wat het best bij uw woning past.',
      verkoopKnop: 'Plan een gesprek',
      storing: 'Een storing melden kan ook zonder in te loggen. Op de storingspagina vult u in wat u merkt. Weet u de foutcode? Dan kunt u die eerst opzoeken.',
      storingKnop: 'Storing melden', codesKnop: 'Foutcodes bekijken',
      storingVraag: 'Vervelend. Om welk apparaat gaat het?',
      storingBij: {
        zonnepanelen: 'Storing bij mijn zonnepanelen', thuisbatterij: 'Storing bij mijn thuisbatterij',
        warmtepomp: 'Storing bij mijn warmtepomp', airco: 'Storing bij mijn airco', laadpaal: 'Storing bij mijn laadpaal'
      },
      codeZin: 'Dat lijkt op foutcode {t}.', codeLees: 'Lees de uitleg',
      codeOnbekend: 'Die foutcode kan ik niet vinden. Op de storingspagina kunt u de code en wat u ziet doorgeven.',
      codeMerk: 'Die code komt bij meer merken voor. Van welk merk is uw apparaat?',
      prijs: 'Prijzen zetten we niet online, want elke woning is anders. Na een adviesgesprek krijgt u een voorstel op papier.',
      prijsGeen: 'Op onze site staan geen prijzen, omdat het per huis verschilt.',
      prijsKnop: 'Plan een vrijblijvend gesprek',
      leesMeer: 'Lees meer',
      paginaGeen: 'Daar heb ik geen kort antwoord op. Meer leest u op de pagina ‘{t}’.', paginaKnop: 'Lees de pagina',
      probleemZin: 'Dat lijkt op het probleem ‘{t}’.',
      aanbodMeer: 'Ja, wij plaatsen {l}.', aanbodEn: ' en ',
      aanbodNoun: { zonnepanelen: 'zonnepanelen', thuisbatterij: 'thuisbatterijen', warmtepomp: 'warmtepompen', airco: 'airco’s', laadpaal: 'laadpalen' },
      aanbodNee: 'Dat doen wij niet. Wij plaatsen zonnepanelen, thuisbatterijen, warmtepompen, airco’s en laadpalen.',
      groetAntw: 'Hallo! Stel gerust uw vraag over zonnepanelen, een thuisbatterij, een warmtepomp, airco of een laadpaal.',
      groetNogmaals: 'Ik ben er nog. Wat wilt u weten?',
      bedoel: 'Bedoelt u een van deze vragen?',
      onbekend: 'Daar kan ik u in deze chat niet verder mee helpen. Zal ik vragen of Vincent of Miriam u terugbelt?',
      jaBel: 'Ja, bel me terug', belZelf: 'Bel zelf',
      neeBel: 'Prima. Heeft u een andere vraag? U kunt ons ook altijd zelf bellen.',
      vervolg: 'Waar kan ik u mee helpen?',
      graag: 'Graag gedaan. Kan ik u nog ergens mee helpen?',
      doei: 'Tot ziens, en een fijne dag nog.',
      wie: 'Ik ben de digitale assistent van Uiterst Groen. Ik geef vaste antwoorden op basis van de informatie op de site, en u kunt altijd een mens spreken.',
      koopQ: {
        woning: 'Is de woning uw eigendom?', zonnepanelen: 'Heeft u al zonnepanelen?', schaduw: 'Is uw dak vrij van schaduw?',
        cv: 'Heeft u nu een gasketel?', oprit: 'Heeft u een eigen oprit of garage?', koelen: 'Wilt u de ruimte ook koelen in de zomer?'
      },
      dank: 'Dank u.',
      koopAfspraak: 'Wilt u dat Serge bij u thuis komt kijken, of eerst praten met Vincent? Beide is vrijblijvend.',
      knopSchouw: 'Schouw met Serge', knopVerkoop: 'Gesprek met Vincent',
      mensIntro: 'U kunt ons schrijven of uw gegevens achterlaten op de contactpagina. Dan kunnen Vincent of Miriam contact met u opnemen.',
      naam: 'Naam', contact: 'Telefoon of e-mail', vraag: 'Uw vraag', verstuurForm: 'Verstuur',
      zelfBellen: 'Liever zelf bellen?', belNu: 'Bel',
      bedankt: 'Bedankt. Vincent of Miriam neemt contact op met u.',
      formKnop: 'Naar de contactpagina',
      offtopic: 'Daar kan ik u in deze chat niet bij helpen. Ik beantwoord vragen over zonnepanelen, een thuisbatterij, een warmtepomp, airco en laadpalen. Voor iets anders belt of mailt u ons gerust: {tel} of {mail}. Of zal ik vragen of Vincent of Miriam u terugbelt?',
      paginasIntro: 'Daar heb ik geen kort antwoord op. Deze pagina’s komen het dichtst in de buurt:',
      paginasKan: 'Of wij dat doen, hangt af van uw situatie; de adviseur vertelt het u graag. Deze pagina’s komen het dichtst in de buurt:',
      paginaRegel: '‘{t}’: {k}',
      belAanbod: 'Zal ik vragen of Vincent of Miriam u terugbelt?',
      vraagProductSubsidie: 'Voor welk product wilt u het weten?',
      vraagProduct: 'Graag. Voor welk product wilt u weten of het bij uw huis past?',
      productChips: { zonnepanelen: 'Zonnepanelen', thuisbatterij: 'Thuisbatterij', warmtepomp: 'Warmtepomp', airco: 'Airco', laadpaal: 'Laadpaal' },
      pastVan: {
        zonnepanelen: 'Bij zonnepanelen hangt het af van uw dak: de richting en de helling, schaduw, de ruimte en de staat van het dak. Helemaal zeker weten we het bij de opname bij u thuis.',
        thuisbatterij: 'Bij een thuisbatterij hangt het af van hoeveel stroom u overhoudt, wat u ’s avonds gebruikt en of er een geschikte plek is. Helemaal zeker weten we het bij de opname bij u thuis.',
        warmtepomp: 'Bij een warmtepomp hangt het af van de isolatie, of uw huis warm wordt met water van 50 graden, de ruimte binnen en buiten en uw stroomaansluiting. Helemaal zeker weten we het bij de opname bij u thuis.',
        airco: 'Bij een airco hangt het af van de kamers en van een goede plek voor de buitenunit. Helemaal zeker weten we het bij de opname bij u thuis.',
        laadpaal: 'Bij een laadpaal hangt het af van waar uw auto staat en wat uw aansluiting aankan. Helemaal zeker weten we het bij de opname bij u thuis.'
      },
      past: 'Bij {p} hangt het af van uw woning, zoals het dak, de groepenkast en de ruimte. Helemaal zeker weten we het bij de opname bij u thuis.',
      pastZelf: 'U kunt eerst nalezen hoe het werkt, en de adviseur loopt het vrijblijvend met u door.',
      pastPagina: 'Lees hoe het werkt', adrescheck: '', keuzehulp: '', productPagina: 'Lees over dit product', installLees: 'Over de installatie',
      aantal: 'Hoeveel panelen u nodig heeft, hangt af van hoeveel stroom u verbruikt, van de ruimte op uw dak en van de ligging. De adviseur rekent het met u door bij de opname.',
      rekenhulp: '', hoeWerkt: 'Hoe het werkt',
      plaatsJa: 'Ja, wij werken onder meer in {p}. Wij werken vanuit Kerkrade, in het zuiden van Nederland.',
      leesDeel: 'Lees dit onderdeel', gesprekKnop: 'Plan een gesprek',
      klacht: 'Vervelend om te horen. Vertel het ons, dan lossen we het samen op.',
      klachtBel: 'U kunt ons ook zelf bellen of mailen.',
      klachtStoring: 'Gaat het om een storing, dan meldt u die het snelst via de storingspagina.',
      mailKnop: 'Mail ons', contactKnop: 'Contact',
      levensduurGeen: 'De levensduur verschilt per apparaat en hangt af van het gebruik. Hoeveel jaar u kunt verwachten, vertelt de adviseur u per apparaat; goed onderhoud helpt het apparaat langer mee te gaan.',
      onderhoudPagina: 'Onderhoud en storingen', toestemmingPagina: 'Toestemming',
      wanneer: 'U kiest zelf een vrij moment. Dat kan voor een schouw bij u thuis met Serge, of voor een gesprek met Vincent, eveneens bij u thuis.',
      wanneerSchouw: 'Schouw bij mij thuis',
      besparingZon: 'Wat zonnepanelen u opleveren, hangt af van uw verbruik, uw dak en hoeveel van de stroom u zelf gebruikt. Een bedrag noem ik hier niet. De pagina ‘Hoe het werkt’ noemt PVGIS, een hulpmiddel om de opbrengst in uw regio te schatten; daarna rekent de adviseur het voor uw situatie door.',
      besparingAlg: 'Wat u bespaart, hangt af van uw woning, uw verbruik en hoeveel stroom u zelf gebruikt. Een bedrag noem ik hier niet; de adviseur rekent het met u door voor uw situatie.',
      opbrengstMaand: 'Opbrengst per maand', kostenPagina: 'Wat bepaalt de kosten',
      vergelijkSlot: 'Welke van de twee beter bij u past, en wat dat kost, hangt af van uw woning. Een prijsvergelijking maak ik hier niet; de adviseur zet ze graag voor u naast elkaar.',
      vergelijkPagina: 'Lees over {d}',
      woning: {
        tussenwoning: 'Een tussenwoning heeft aan twee kanten buren en verliest daardoor minder warmte dan een huis met meer buitenmuren. De ruimte in de tuin, op het dak en voor de deur is vaak beperkt.',
        hoekwoning: 'Een hoekwoning heeft een buitenmuur meer dan de huizen in het midden van de rij. Die zijgevel kost warmte, maar de vrije kant kan ook extra mogelijkheden geven om iets te plaatsen.',
        'twee-onder-een-kap': 'Een twee-onder-een-kapwoning heeft drie vrije kanten en één muur samen met de buren. Het verbruik ligt gemiddeld hoger dan in een rijwoning.',
        vrijstaand: 'Een vrijstaand huis heeft aan alle kanten buitenmuren en gemiddeld het hoogste verbruik van alle woningtypes. U hebt vaak de meeste ruimte, maar er is ook meer om goed over na te denken.',
        appartement: 'In een appartement beslist u zelden alleen, omdat onder meer de gevel van alle eigenaars samen is. Het verbruik is gemiddeld het laagst van alle woningtypes, en dat verandert welke stappen logisch zijn.'
      },
      woningSlot: 'De adviseur bespreekt in een vrijblijvend gesprek met u wat bij uw woning past; helemaal zeker weten we het pas bij de opname bij u thuis.',
      woningPagina: {},
      merkAnder: 'Of een ander merk bij u kan, en welke merken we bij warmtepompen, airco’s en laadpalen gebruiken, bespreekt de adviseur met u in het gesprek.',
      prijsIndicatieGeen: 'Ook een indicatie of een vanafprijs noem ik niet, want het verschilt echt per huis. Na een adviesgesprek krijgt u een voorstel op papier voor uw situatie.',
      prijsIndicatie: 'Ook een indicatie of een vanafprijs noem ik niet, want het verschilt echt per huis. Wat de kosten bepaalt, leest u op de pagina hieronder; na een adviesgesprek krijgt u een voorstel op papier voor uw situatie.',
      prijsBedrag: 'Een bedrag noem of bevestig ik hier niet, want de prijs verschilt per huis. De adviseur bespreekt in een vrijblijvend gesprek wat het bij u wordt.'
    }
  };
  const en = {
    T: {
      open: 'Open chat', sluit: 'Close chat', titel: 'Uiterst Groen',
      sub: 'Ask your question. Prefer a person? You can always do that.',
      voet: 'This assistant gives fixed answers based on the information on this site. If you prefer, you can always speak to a person.',
      hallo: 'Good day. How can I help you?',
      chips: {
        afspraak: 'Make an appointment', storing: 'Report a fault', mens: 'Speak to someone',
        prijs: 'What does it cost?', subsidie: 'Is there a subsidy?', duur: 'How long does it take?', passen: 'Does that suit my home?',
        ja: 'Yes', nee: 'No', weet: 'I do not know'
      },
      label: 'Your question', plaats: 'Type your question', stuur: 'Send',
      gevaar: 'In case of fire or immediate danger, call 112.',
      afspraak: 'We do not have an exhibition space in Spain. The advice meeting and the site survey take place at your home, by appointment.',
      afspraakKnop: 'Make an appointment',
      schouw: 'For a site survey, Serge comes to your home to look at your roof, consumer unit and the place for the installation.',
      schouwKnop: 'Choose a time',
      verkoop: 'In a sales conversation, Vincent discusses with you, at your home, what suits your home best.',
      verkoopKnop: 'Plan a conversation',
      storing: 'You can report a fault without logging in. On the fault page you describe what you notice. Do you know the error code? Then you can look it up first.',
      storingKnop: 'Report a fault', codesKnop: 'View error codes',
      storingVraag: 'I am sorry to hear that. Which device is it about?',
      storingBij: {
        zonnepanelen: 'Fault with my solar panels', thuisbatterij: 'Fault with my home battery',
        warmtepomp: 'Fault with my heat pump', airco: 'Fault with my air conditioning', laadpaal: 'Fault with my EV charger'
      },
      codeZin: 'That looks like error code {t}.', codeLees: 'Read the explanation',
      codeOnbekend: 'I cannot find that error code. On the fault page you can pass on the code and what you see.',
      codeMerk: 'That code exists for more than one brand. Which brand is your device?',
      prijs: 'We do not put prices online, because every home is different. After an advice conversation you receive a proposal on paper.',
      prijsGeen: 'There are no prices on our site, because it differs from home to home.',
      prijsKnop: 'Plan a no-obligation conversation',
      leesMeer: 'Read more',
      paginaGeen: 'I do not have a short answer to that. You can read more on the page ‘{t}’.', paginaKnop: 'Read the page',
      probleemZin: 'That looks like the problem ‘{t}’.',
      aanbodMeer: 'Yes, we install {l}.', aanbodEn: ' and ',
      aanbodNoun: { zonnepanelen: 'solar panels', thuisbatterij: 'home batteries', warmtepomp: 'heat pumps', airco: 'air conditioning', laadpaal: 'EV chargers' },
      aanbodNee: 'We do not do that. We install solar panels, home batteries, heat pumps, air conditioning and EV chargers.',
      groetAntw: 'Hello! Feel free to ask your question about solar panels, a home battery, a heat pump, air conditioning or an EV charger.',
      groetNogmaals: 'I am still here. What would you like to know?',
      bedoel: 'Do you mean one of these questions?',
      onbekend: 'I cannot help you any further with that in this chat. Shall I ask whether Vincent or Miriam can call you back?',
      jaBel: 'Yes, call me back', belZelf: 'Call us yourself',
      neeBel: 'Fine. Do you have another question? You can also always call us yourself.',
      vervolg: 'How can I help you?',
      graag: 'You are welcome. Can I help you with anything else?',
      doei: 'Goodbye, and have a nice day.',
      wie: 'I am the digital assistant of Uiterst Groen. I give fixed answers based on the information on the site, and you can always speak to a person.',
      koopQ: {
        woning: 'Is it a home you own?', zonnepanelen: 'Do you already have solar panels?', schaduw: 'Is your roof free of shade?',
        cv: 'Do you currently have a gas boiler?', oprit: 'Do you have your own driveway or garage?', koelen: 'Do you also want to cool the room in summer?'
      },
      dank: 'Thank you.',
      koopAfspraak: 'Would you like Serge to come and look at your home, or to talk to Vincent first? Both are without obligation.',
      knopSchouw: 'Site survey with Serge', knopVerkoop: 'Conversation with Vincent',
      mensIntro: 'You can write to us or leave your details on the contact page. Then Vincent or Miriam can get in touch with you.',
      naam: 'Name', contact: 'Phone or email', vraag: 'Your question', verstuurForm: 'Send',
      zelfBellen: 'Prefer to call yourself?', belNu: 'Call',
      bedankt: 'Thank you. Vincent or Miriam will contact you.',
      formKnop: 'To the contact page',
      offtopic: 'I cannot help you with that in this chat. I answer questions about solar panels, a home battery, a heat pump, air conditioning and EV chargers. For anything else, feel free to call or email us: {tel} or {mail}. Or shall I ask Vincent or Miriam to call you back?',
      paginasIntro: 'I do not have a short answer to that. These pages come closest:',
      paginasKan: 'Whether we can do that depends on your situation, and the adviser will gladly tell you. These pages come closest:',
      paginaRegel: '‘{t}’: {k}',
      belAanbod: 'Shall I ask Vincent or Miriam to call you back?',
      vraagProductSubsidie: 'Which product do you want to know about?',
      vraagProduct: 'Happy to help. Which product do you want to know about?',
      productChips: { zonnepanelen: 'Solar panels', thuisbatterij: 'Home battery', warmtepomp: 'Heat pump', airco: 'Air conditioning', laadpaal: 'EV charger' },
      pastVan: {
        zonnepanelen: 'For solar panels, it depends on your roof: its direction and pitch, shade, the space and the condition of the roof. We know for certain after the site survey at your home.',
        thuisbatterij: 'For a home battery, it depends on how much electricity you have left over, what you use in the evening and whether there is a suitable place. We know for certain after the site survey at your home.',
        warmtepomp: 'For a heat pump, it depends on the insulation, whether your home stays warm with water at 50 degrees, the space inside and outside and your electricity connection. We know for certain after the site survey at your home.',
        airco: 'For air conditioning, it depends on the rooms and on a good place for the outdoor unit. We know for certain after the site survey at your home.',
        laadpaal: 'For an EV charger, it depends on where your car is parked and what your connection can handle. We know for certain after the site survey at your home.'
      },
      past: 'For {p}, it depends on your home, such as the roof, the fuse box and the space. We know for certain after the site survey at your home.',
      pastZelf: 'You can read how it works first, and the adviser goes through it with you without obligation.',
      pastPagina: 'Read how it works', adrescheck: '', keuzehulp: '', productPagina: 'Read about this product', installLees: 'About the installation',
      aantal: 'How many panels you need depends on how much electricity you use, the space on your roof and its orientation. The adviser works it out with you at the site survey.',
      rekenhulp: '', hoeWerkt: 'How it works',
      plaatsJa: 'Yes, we work in {p}, among other places. We work from Kerkrade in the south of the Netherlands.',
      leesDeel: 'Read this section', gesprekKnop: 'Book a meeting',
      klacht: 'That is unpleasant to hear. Tell us, so that we can put it right together.',
      klachtBel: 'You can also call or email us yourself.',
      klachtStoring: 'If it is about a fault, the fastest way is to report it on the fault page.',
      mailKnop: 'Email us', contactKnop: 'Contact',
      levensduurGeen: 'The lifespan differs per device and depends on use. How many years you can expect, the adviser tells you per device; good maintenance helps the device last longer.',
      onderhoudPagina: 'Maintenance and faults', toestemmingPagina: 'Permission',
      wanneer: 'You choose a free moment yourself. That can be for a site survey at your home with Serge, or for a conversation with Vincent, also at your home.',
      wanneerSchouw: 'Site survey at my home',
      besparingZon: 'What solar panels save you depends on your consumption, your roof and how much of the power you use yourself. I do not give an amount here. The page ‘How it works’ mentions PVGIS, a tool for estimating the yield in your area; the adviser then works it out for your situation.',
      besparingAlg: 'What you save depends on your home, your consumption and how much of the power you use yourself. I do not give an amount here; the adviser works it out with you for your situation.',
      opbrengstMaand: 'Yield per month', kostenPagina: 'What determines the costs',
      vergelijkSlot: 'Which of the two suits you better, and what it costs, depends on your home. I do not compare prices here; the adviser will gladly put them side by side for you.',
      vergelijkPagina: 'Read about {d}',
      woning: {
        tussenwoning: 'A terraced house has neighbours on two sides and therefore loses less heat than a house with more outer walls. Space in the garden, on the roof and at the front is often limited.',
        hoekwoning: 'An end-of-terrace house has one outer wall more than the houses in the middle of the row. That side wall loses heat, but the free side can also give extra options for placing something.',
        'twee-onder-een-kap': 'A semi-detached house has three free sides and one wall shared with the neighbours. Consumption is on average higher than in a terraced house.',
        vrijstaand: 'A detached house has outer walls on all sides and on average the highest consumption of all home types. You often have the most space, but there is also more to think through.',
        appartement: 'In an apartment you rarely decide alone, because the facade, among other things, belongs to all owners together. Consumption is on average the lowest of all home types, and that changes which steps make sense.'
      },
      woningSlot: 'The adviser will discuss what suits your home in a no-obligation conversation; we only know for certain after the site survey at your home.',
      woningPagina: {},
      merkAnder: 'The adviser will discuss with you whether another brand is possible, and which brands we use for heat pumps, air conditioning and EV chargers.',
      prijsIndicatieGeen: 'I do not give an indication or a starting price either, because it really differs from home to home. After an advice conversation you receive a written proposal for your situation.',
      prijsIndicatie: 'I do not give an indication or a starting price either, because it really differs from home to home. The page below explains what determines the costs; after an advice conversation you receive a written proposal for your situation.',
      prijsBedrag: 'I do not give or confirm any amount here, because the price differs from home to home. The adviser will discuss what it would be for you in a no-obligation conversation.'
    }
  };

  /* DATA: de woordenlijsten van de Nederlandse site (uiterstgroen.nl), zonder wat alleen voor Nederland geldt (ISDE, salderen), met de uitbreiding die het Spaans heeft
     (aerotermia, de infinitieven bij "kunnen jullie ... installeren?") en de vergunningen zoals in het Spaans (permiso, licencia, autorizacion). */
  const metWarmtepompWoord = (o, w) => ({ ...o, warmtepomp: { ...o.warmtepomp, w: o.warmtepomp.w.concat(w) } });
  nl.DATA = {
    ...DATA.nl,
    stop: new Set(DATA.nl.stop),
    onderwerp: metWarmtepompWoord(DATA.nl.onderwerp, ['aerotermia', 'aerothermie']),
    syn: DATA.nl.syn.filter(s => !s[0].includes('saldering')).map(s => {
      if (s[0].includes('isde')) return [['premie', 'tegemoetkoming', 'toeslag', 'subsidies', 'steun', 'incentive'], s[1], s[2]];
      if (s[0].includes('toestemming')) return [['toestemming', 'autorisatie', 'licentie'], s[1], s[2]];
      return s;
    }),
    aanbod: { ...DATA.nl.aanbod, INF: ['installeren', 'verkopen', 'aanbieden', 'leveren', 'plaatsen', 'monteren', 'doen'] },
    thema: DATA.nl.thema.map(([slug, w]) => [slug, slug === 'subsidie-en-regels' ? ['subsidie', 'subsidies', 'regels', 'vergunning', 'toestemming', 'licentie', 'btw', 'voorwaarden', 'verplicht'] : w])
  };
  en.DATA = {
    ...DATA.en,
    stop: new Set(DATA.en.stop),
    onderwerp: metWarmtepompWoord(DATA.en.onderwerp, ['aerotermia']),
    syn: DATA.en.syn.map(s => (s[1][0] === 'permit' ? [['authorisation', 'authorization', 'licence', 'license', 'permission'], ['permit'], false] : s)),
    aanbod: { ...DATA.en.aanbod, INF: ['install', 'sell', 'offer', 'provide', 'supply', 'fit', 'mount', 'place', 'do'] },
    thema: DATA.en.thema.map(([slug, w]) => [slug, slug === 'subsidie-en-regels' ? w.concat(['subsidies', 'licence', 'license']) : w])
  };

  /* SLIM: de zoekregels van de Nederlandse site (uiterstgroen.nl), met de Spaanse vergunnings-, hulp- en gemeenschapswoorden en de plaatsen van de Spaanse tak */
  const groepenNl = SLIM.nl.groepen.map(g => {
    if (g[0] === 'subsidie') return ['subsidie', 'subsidies', 'premie', 'tegemoetkoming', 'regeling', 'bijdrage', 'steun', 'incentive', 'aftrek', 'belastingaftrek'];
    if (g[0] === 'appartement') return ['appartement', 'flat', 'gebouw', 'blok', 'gemeenschap', 'eigenaren', 'eigenarengemeenschap', 'vve', 'huurwoning'];
    return g;
  });
  nl.SLIM = {
    ...SLIM.nl,
    groepen: groepenNl,
    sleutel: {
      ...SLIM.nl.sleutel,
      team: SLIM.nl.sleutel.team.concat(['wie zijn jullie']),
      keurmerken: ['keurmerk', 'gecertificeerd', 'certificaat', 'certificeringen', 'certificering', 'erkend', 'erkenning', 'gehomologeerd', 'homologatie', 'geaccrediteerd', 'accreditatie', 'kwaliteitslabel', 'erkende installateur', 'geautoriseerd'],
      spanje: SLIM.nl.sleutel.spanje.concat(['buitenland']),
      'hulp-bij-aanvragen': ['subsidie', 'subsidies', 'premie', 'tegemoetkoming', 'regeling', 'aftrek', 'belastingaftrek', 'next generation'],
      toestemming: ['toestemming', 'vergunning', 'licentie', 'autorisatie', 'vve', 'vereniging van eigenaren', 'gemeenschap van eigenaren', 'eigenarengemeenschap', 'verhuurder', 'huur', 'ik huur', 'huurhuis', 'huurwoning', 'huurder']
    },
    plaatsen: ['heerlen', 'brunssum', 'landgraaf', 'sittard', 'maastricht', 'kerkrade', 'geleen', 'roermond', 'venlo', 'weert', 'limburg', 'brabant', 'belgie', 'duitsland', 'eindhoven', 'amsterdam', 'rotterdam', 'utrecht', 'nederland', 'holland',
      'madrid', 'barcelona', 'valencia', 'sevilla', 'malaga', 'alicante', 'murcia', 'marbella', 'benidorm', 'torrevieja', 'mallorca', 'palma', 'ibiza', 'canarias', 'tenerife', 'zaragoza', 'bilbao', 'granada', 'cadiz', 'girona', 'tarragona', 'almeria',
      'costa del sol', 'costa blanca', 'costa brava', 'andalusie', 'catalonie', 'galicie', 'valladolid', 'cordoba', 'vigo', 'gran canaria', 'menorca', 'elche', 'estepona', 'fuengirola', 'javea', 'denia', 'calpe', 'parijs', 'frankrijk', 'portugal', 'londen', 'mexico', 'argentinie', 'colombia'],
    offtopic: SLIM.nl.offtopic.filter(w => w !== 'nederland' && w !== 'vakantie').concat(['hotel'])
  };
  en.SLIM = {
    ...SLIM.en,
    sleutel: {
      ...SLIM.en.sleutel,
      spanje: SLIM.en.sleutel.spanje.concat(['abroad', 'overseas']),
      'hulp-bij-aanvragen': SLIM.en.sleutel['hulp-bij-aanvragen'].concat(['tax deduction', 'next generation']),
      toestemming: SLIM.en.sleutel.toestemming.concat(['authorisation', 'authorization', 'community of owners', 'owners community'])
    },
    plaatsen: SLIM.en.plaatsen.concat(['madrid', 'barcelona', 'valencia', 'seville', 'malaga', 'alicante', 'murcia', 'marbella', 'benidorm', 'torrevieja', 'mallorca', 'majorca', 'palma', 'ibiza', 'canary islands', 'tenerife', 'zaragoza', 'bilbao', 'granada', 'cadiz', 'girona', 'tarragona', 'almeria',
      'costa del sol', 'costa blanca', 'costa brava', 'andalusia', 'catalonia', 'galicia', 'valladolid', 'cordoba', 'vigo', 'gran canaria', 'menorca', 'elche', 'estepona', 'fuengirola', 'javea', 'denia', 'calpe', 'portugal', 'mexico', 'argentina', 'colombia'])
  };

  /* EXTRA: de woningtypes met de Spaanse chalet en piso erbij; de rest is taal en blijft zoals voor de Nederlandse site */
  const woningMet = (lijst, extra) => lijst.map(([k, re]) => (extra[k] ? [k, new RegExp(re.source + '|' + extra[k])] : [k, re]));
  nl.EXTRA = { ...EXTRA.nl, woning: woningMet(EXTRA.nl.woning, { vrijstaand: '\\bchalets?\\b', appartement: '\\bpisos?\\b' }) };
  en.EXTRA = { ...EXTRA.en, woning: woningMet(EXTRA.en.woning, { vrijstaand: '\\bchalets?\\b', appartement: '\\bpisos?\\b' }) };
  return { nl, en };
})();
/* Spaanse plaatsnamen in het Nederlands en het Engels, naast SPAANS (alleen bij land 'es') */
const SPAANS_EXTRA = {
  nl: ['canarische eilanden', 'balearen', 'baleaarse eilanden', 'andalusie', 'catalonie', 'galicie', 'castilie', 'baskenland', 'spaanse kust'],
  en: ['canary islands', 'balearic islands', 'balearics', 'majorca', 'seville', 'andalusia', 'catalonia', 'galicia', 'basque country', 'castile', 'spanish coast']
};
/* woorden voor "toonzaal": Spanje heeft er geen, en zo'n vraag hoort bij de afspraak (alleen bij land 'es') */
const TOONZAAL = ['toonzaal', 'expositieruimte', 'tentoonstellingsruimte', 'exhibition space', 'exhibition room', 'display room', 'display space'];
/* een bedrag in de vraag: cijfers of een getalwoord met euro, dollar of een valutateken */
const BEDRAG_VRAAG = /€\s?\d|\$\s?\d|£\s?\d|\d[\d.,]*\s?(?:k\s?)?(?:[€$£]|(?:euro|euros|eur|dollars?|usd|dolares)\b)|\b(?:euro|euros|eur|usd)\s?\d|\b(?:honderd|duizend|tweeduizend|drieduizend|vierduizend|vijfduizend|zesduizend|zevenduizend|achtduizend|negenduizend|tienduizend|hundred|thousand|mil|cien|cientos|dos mil|tres mil|cinco mil|diez mil|cinco|vijf|tien|twintig|dertig|veertig|vijftig|five|ten|twenty|thirty|forty|fifty|hundert|tausend|eintausend|zweihundert|dreihundert|vierhundert|funfhundert|fuenfhundert|sechshundert|siebenhundert|achthundert|neunhundert|zweitausend|dreitausend|viertausend|funftausend|fuenftausend|sechstausend|siebentausend|achttausend|neuntausend|zehntausend|funf|fuenf|zehn|zwanzig|drei(?:ss|ß)ig|vierzig|funfzig|fuenfzig)\s+(?:euro|euros|eur|dollars?|dolares)\b/i;

/* land: 'es' voor de Nederlandse en Engelse pagina's van de Spaanse site (window.UG.land). Dan gebruikt de motor de Spaanse tabellen in SPANJE
   (zie hierboven) in plaats van die van de Nederlandse site (uiterstgroen.nl). Zonder land, of voor een taal zonder tabel in SPANJE (es, de), verandert er niets. */
const maakMotor = ({ taal, land, kennis, laadZoek, laadSecties, P, UG }) => {
  const sp = land === 'es' && SPANJE[taal] ? SPANJE[taal] : null;
  /* de Nederlandse site (uiterstgroen.nl, met showroom, subsidiepagina's, rekenhulp, keuzehulp en adrescheck): de Nederlandse taal op de Spaanse site hoort daar niet bij */
  const nlSite = taal === 'nl' && !sp;
  const X = sp ? sp.T : T[taal], D = sp ? sp.DATA : DATA[taal];
  const KWM = sp ? { ...KW, afspraak: KW.afspraak.concat(TOONZAAL) } : KW;
  const SHOWROOM = ['showroom', 'sala de exposicion', 'exposicion', 'ausstellungsraum', 'ausstellung', 'schauraum'].concat(sp ? TOONZAAL : []);
  const pad = P || '';
  const tel = UG || { tel: '', telLink: 'tel:' };
  const st = { onderwerp: null, wacht: null, gebruikt: [], groeten: 0 };
  const inhoud = s => uniform(s).split(' ').filter(t => t && !D.stop.has(t) && (t.length >= 2 || /\d/.test(t)));
  const E = (Array.isArray(kennis) ? kennis : []).filter(e => e && e.v && e.a).map(e => ({
    e, o: e.o || 'algemeen', vn: uniform(e.v), vt: inhoud(e.v), at: inhoud(e.a), pt: inhoud(e.p || ''),
    hoofd: /^diensten\/[a-z]+\.html$/.test(e.u || '')
  }));
  const dfCache = new Map();
  const idf = t => {
    if (!dfCache.has(t)) dfCache.set(t, E.reduce((n, x) => n + (x.vt.some(w => gelijk(t, w)) ? 1 : 0), 0));
    return Math.min(4.2, Math.max(0.4, Math.log((E.length + 1) / (dfCache.get(t) + 0.7))));
  };
  const link = u => pad + u;
  const chip = k => X.chips[k];

  /* welke diensten worden genoemd, in volgorde van voorkomen, en welke woorden daarvoor zorgden */
  const onderwerpen = (n, tk) => {
    const gevonden = [], gebruikt = new Set(), sterk = new Set(), specifiek = [];
    DIENSTEN.forEach(d => {
      const def = D.onderwerp[d];
      let plek = -1;
      /* specifieke woorden ("hybride") wijzen een dienst aan, maar blijven ook als zoekwoord staan */
      tk.forEach((t, i) => { if ((def.s || []).some(w => gelijk(t, w))) { sterk.add(d); specifiek.push(t); if (plek < 0) plek = i; } });
      tk.forEach((t, i) => {
        if (def.w.some(w => gelijk(t, w))) { gebruikt.add(t); sterk.add(d); if (plek < 0) plek = i; }
        else if ((def.z || []).some(w => gelijk(t, w))) { gebruikt.add(t); if (plek < 0) plek = i; }
      });
      (def.f || []).forEach(f => {
        const fw = f.split(' ');
        if (heeft(n, [f])) {
          sterk.add(d);
          tk.forEach((t, i) => { if (fw.some(p => t.startsWith(p))) { gebruikt.add(t); if (plek < 0) plek = i; } });
        } else if (fw.length > 1) {
          /* tikfout in een uitdrukking: elk woord moet er (bijna) staan, achter elkaar */
          for (let i = 0; i + fw.length <= tk.length; i++) {
            if (fw.every((p, j) => tk[i + j] === p || (p.length >= 5 && gelijk(tk[i + j], p)))) {
              fw.forEach((p, j) => gebruikt.add(tk[i + j]));
              sterk.add(d);
              if (plek < 0) plek = i;
            }
          }
        }
      });
      if (plek >= 0) gevonden.push([plek, d]);
    });
    gevonden.sort((a, b) => a[0] - b[0]);
    return { lijst: gevonden.map(g => g[1]), woorden: gebruikt, sterk, specifiek };
  };

  /* zoekwoorden met gewicht; synoniemen erbij; dienstwoorden eruit (blijven er geen over, dan is het een "wat is het"-vraag) */
  const maakWoorden = (n, tk, ond, extraWeg) => {
    const weg = new Set([...(ond ? ond.woorden : []), ...(extraWeg || [])]);
    let basis = tk.filter(t => !D.stop.has(t) && (t.length >= 2 || /\d/.test(t)) && !weg.has(t)).map(w => ({ w }));
    const tn = ' ' + n + ' ';
    D.syn.forEach(([trig, toe, vervang]) => {
      const raak = trig.find(t => (t.includes(' ') ? tn.includes(' ' + t + ' ') : tn.includes(' ' + t)));
      if (!raak) return;
      const delen = raak.split(' ');
      const geraakt = basis.filter(b => delen.some(d => b.w.startsWith(d)));
      if (vervang || delen.length > 1) {
        basis = basis.filter(b => !geraakt.includes(b));
        /* de andere woorden uit het rijtje tellen ook in de kennis mee ("subvención" vindt ook "¿Recibiré una ayuda?") */
        const ook = vervang ? trig.filter(t => !t.includes(' ') && !toe.includes(t)) : [];
        toe.forEach(w => { if (!basis.some(b => b.w === w)) basis.push(ook.length ? { w, syn: true, alt: ook } : { w, syn: true }); });
      } else if (geraakt.length) {
        /* het trefwoord blijft staan; de toevoegingen zijn andere woorden voor hetzelfde */
        geraakt[0].alt = (geraakt[0].alt || []).concat(toe.filter(w => w !== geraakt[0].w));
      }
    });
    return basis;
  };

  /* bij welke vaste pagina van een dienst hoort deze vraag (installatie, past het bij mijn huis, ...)? */
  const themaVan = (tk, metWerkt) => {
    let beste = null, score = 0;
    D.thema.forEach(([slug, woorden]) => {
      if (slug === 'hoe-het-werkt' && !metWerkt) return;
      const sc = tk.filter(t => woorden.some(w => t === w || (w.length >= 4 && t.startsWith(w)))).length;
      if (sc > score) { beste = slug; score = sc; }
    });
    return beste;
  };
  const beginMet = (n, lijst) => lijst.some(f => n === f || n.startsWith(f + ' '));

  /* "doen jullie ook laadpalen?": geeft { zwak } als het zo'n vraag is, anders null */
  const aanbodVraag = tk => {
    const A = D.aanbod, ook = tk.some(t => A.ook.includes(t));
    for (let i = 0; i < Math.min(tk.length, 4); i++) {
      if (!tk.slice(0, i).every(x => A.vul.includes(x))) continue;
      const t = tk[i], volgt = A.P.includes(tk[i + 1]), kaal = taal === 'es' && i <= 1;
      if (A.V.includes(t) && (volgt || kaal)) return { zwak: false };
      if (A.Z.includes(t) && volgt) return { zwak: !ook };
      if (taal === 'es' && A.Z.includes(t) && kaal) return { zwak: !ook };
      if (A.M.includes(t) && volgt && tk.slice(i + 2).some(x => A.V.includes(x) || (A.INF || []).includes(x))) return { zwak: false };
    }
    return null;
  };
  const aanbodWoorden = tk => { const A = D.aanbod; return tk.filter(t => [A.V, A.Z, A.M, A.P, A.INF || [], A.ook, A.vul].some(l => l.includes(t))); };

  const overlap = (a, b) => {
    const m = a.filter(x => b.some(y => gelijk(x, y))).length;
    return m / Math.max(1, a.length + b.length - m);
  };

  /* de kern: zoek in de kennis. Geeft { soort: 'kennis' | 'bedoel' | 'intro' | 'geen', ... } */
  const zoekKennis = (tekst, s) => {
    const n = uniform(tekst), tk = n.split(' ').filter(Boolean);
    const ond = onderwerpen(n, tk);
    let toegestaan = ond.lijst.slice(), alleenContext = false;
    if (!toegestaan.length && s.onderwerp) { toegestaan = [s.onderwerp]; alleenContext = true; }
    /* "werkt dat ook zonder zonnepanelen?": dat/het/die verwijst naar het huidige onderwerp, ook als er een andere dienst genoemd wordt */
    else if (s.onderwerp && !toegestaan.includes(s.onderwerp) && tk.some(t => D.deict.includes(t))) toegestaan.push(s.onderwerp);
    const laatste = ond.lijst[ond.lijst.length - 1] || null;
    /* Noemt de vraag twee diensten ("zonnepanelen voor een thuisbatterij"), dan horen die woorden bij de vraag zelf. */
    let basis = maakWoorden(n, tk, ond);
    if (!basis.length && ond.lijst.length >= 2) basis = maakWoorden(n, tk, null);
    /* "werkt" in "werkt een batterij zonder panelen?" zegt weinig; blijft er niets anders over, dan is het een "hoe werkt het"-vraag */
    const zonderWerkt = basis.filter(b => !D.intro.some(i => gelijk(b.w, i)));
    if (zonderWerkt.length) basis = zonderWerkt;
    const kern = basis;
    const res = { n, tk, ond, kern, basis };
    /* precies een vraag van de site: dan is dat het antwoord */
    const gelijkeVraag = E.find(x => x.vn === n);
    if (gelijkeVraag) return { ...res, soort: 'kennis', entry: gelijkeVraag.e, gedekt: kern.map(b => b.w), punten: 9, onderwerp: laatste };
    /* "kan dat bij mij?" zonder dat er een dienst is genoemd: waarover? */
    if (kern.length && !toegestaan.length && kern.every(b => b.syn)) return { ...res, soort: 'geen' };
    const sterkLaatste = [...ond.lijst].reverse().find(d => ond.sterk.has(d)) || null;
    /* geen of alleen "hoe werkt"-woorden over: dan vraagt de bezoeker wat het is */
    if (!kern.length || (sterkLaatste && kern.every(b => D.intro.some(i => gelijk(b.w, i))))) {
      if (sterkLaatste) {
        /* een specifieke vraag ("hoeveel panelen heb ik nodig?") krijgt geen intro, maar een verwijzing naar de passende pagina */
        const wat = beginMet(n, D.watIs) || kern.length > 0;
        const thema = themaVan(tk, false);
        if (!wat && thema && ond.lijst.length < 2) return { ...res, soort: 'geen', thema, onderwerp: sterkLaatste };
        const intro = E.find(x => x.e.w && x.o === sterkLaatste);
        if (intro) return { ...res, soort: 'intro', entry: intro.e, onderwerp: sterkLaatste };
      }
      return { ...res, soort: 'geen' };
    }
    let som = kern.reduce((a, b) => a + idf(b.w), 0);
    const watIsVraag = beginMet(n, D.watIs);
    const rangschik = (lijst, streng, expliciet) => {
      const uit = [];
      E.forEach(x => {
        const exact = x.vn === n;
        if (x.e.w) return; /* dienstintro's zijn alleen het antwoord op "wat is het" */
        if (lijst && !exact && x.o !== 'algemeen' && !lijst.includes(x.o)) return;
        let v = 0, a = 0, nv = 0, na = 0;
        const gedekt = [];
        basis.forEach(b => {
          const g = idf(b.w), ws = [b.w].concat(b.alt || []);
          if (x.vt.some(w => gelijk(b.w, w))) { v += g; nv++; gedekt.push(b.w); }
          else if (x.vt.some(w => ws.some(q => gelijk(q, w)))) { v += 0.8 * g; nv++; gedekt.push(b.w); }
          else if (x.at.some(w => ws.some(q => gelijk(q, w))) || x.pt.some(w => ws.some(q => gelijk(q, w)))) { a += g; na++; }
        });
        const eff = Math.min(1, (v + 0.4 * a) / som);
        if (!exact && !(eff >= (streng ? 0.85 : 0.6) && (streng ? (nv >= 2 || v >= 3.8) : (nv > 0 || na >= 2)))) return;
        /* Een algemene vraag past bij een genoemde dienst alleen als hij die dienst noemt, of de vraag er echt precies over gaat. */
        if (expliciet && !exact && x.o === 'algemeen' && ond.woorden.size) {
          const noemt = [...ond.woorden].some(w => [x.vt, x.at, x.pt].some(l => l.some(t => gelijk(w, t))));
          if (!noemt && !(eff >= 0.85 && nv >= 2)) return;
        }
        const prec = Math.min(1, nv / Math.max(1, x.vt.length));
        const treffers = ond.woorden.size ? [...ond.woorden].filter(w => x.vt.some(t => gelijk(w, t))).length : 0;
        let punten = eff * (0.7 + 0.3 * prec) + 0.1 * Math.min(2, treffers);
        if (x.hoofd) punten *= 1.12;
        if (watIsVraag && beginMet(x.vn, D.watIs)) punten += 0.3;
        if (exact) punten = 9;
        uit.push({ x, punten, gedekt });
      });
      return uit.sort((p, q) => q.punten - p.punten);
    };
    let lijst = rangschik(toegestaan.length ? toegestaan : null, false, !alleenContext && toegestaan.length > 0);
    if (!lijst.length && alleenContext && !tk.some(t => D.verwijs.includes(t))) lijst = rangschik(null, true);
    /* twee diensten in één vraag ("batterij zonder panelen"): past er geen vraag op de overige woorden, tel de dienstwoorden dan ook mee */
    if (!lijst.length && !alleenContext && toegestaan.length >= 2) {
      const alle = maakWoorden(n, tk, null).filter(b => !D.intro.some(i => gelijk(b.w, i)));
      if (alle.length > basis.length) {
        basis = alle; som = alle.reduce((a, b) => a + idf(b.w), 0);
        lijst = rangschik(toegestaan, false, false);
      }
    }
    if (!lijst.length) return { ...res, soort: 'geen', thema: ond.lijst.length < 2 ? themaVan(tk, true) : null, onderwerp: sterkLaatste || s.onderwerp };
    /* zeer gelijke vragen (zelfde bedoeling) tellen als één */
    const uniek = [];
    lijst.forEach(c => { if (!uniek.some(u => overlap(u.x.vt, c.x.vt) >= 0.6 || u.x.e.a === c.x.e.a)) uniek.push(c); });
    const top = uniek[0];
    const dicht = uniek.filter(c => c.punten >= 0.93 * top.punten).slice(0, 3);
    if (top.punten < 9 && dicht.length > 1) return { ...res, soort: 'bedoel', kandidaten: dicht.map(c => c.x.e), onderwerp: laatste, alt: uniek.slice(0, 4).map(c => [c.x.e.v, Math.round(c.punten * 100) / 100]) };
    return { ...res, soort: 'kennis', entry: top.x.e, gedekt: top.gedekt, punten: top.punten, onderwerp: laatste, alt: uniek.slice(0, 4).map(c => [c.x.e.v, Math.round(c.punten * 100) / 100]) };
  };

  /* snelknoppen na een antwoord: wat een bezoeker logisch vraagt, zonder herhaling, en alleen als er een antwoord op is */
  const chipsNa = (s, soort) => {
    const gebruikt = s.gebruikt;
    const kandidaten = s.onderwerp ? ['prijs', 'subsidie', 'passen', 'duur'] : [];
    const goed = [];
    for (const k of kandidaten) {
      if (goed.length >= 2) break;
      if (gebruikt.includes(k) || soort === k) continue;
      if (k === 'prijs' || zoekKennis(chip(k), s).soort === 'kennis') goed.push(k);
    }
    const rest = [];
    if (soort !== 'afspraak' && soort !== 'schouw' && soort !== 'verkoop') rest.push('afspraak');
    if (soort !== 'mens') rest.push('mens');
    if (!s.onderwerp) rest.unshift('storing');
    const uit = [...goed, ...rest.filter(k => !gebruikt.includes(k) || goed.length < 1)];
    return [...new Set(uit)].slice(0, 3).map(chip);
  };
  const markeerGebruikt = n => { Object.keys(X.chips).forEach(k => { if (uniform(X.chips[k]) === n && !st.gebruikt.includes(k)) st.gebruikt.push(k); }); };

  const plan = (soort, tekst, rest) => ({ soort, tekst: [].concat(tekst), acties: [], chips: [], onderwerp: st.onderwerp, ...rest });
  const metChips = (p, soort) => { p.chips = chipsNa(st, soort || p.soort); return p; };
  const afspraakPlan = (soort, tekstKey, knopKey, href) => plan(soort, X[tekstKey], { acties: [{ t: X[knopKey], href: link(href) }], chips: [chip('prijs'), chip('mens')] });

  /* een antwoord uit de kennis: de eerste zinnen (tot ~320 tekens, hooguit 3) en zo nodig "Lees meer" */
  /* een zin die met "dit/dat/ze" begint, of een los "ja/nee", staat zonder zijn vraag of kop nergens: dan komt de vraag of kop erboven */
  const AANLOOP = /^(dit|dat|deze|die|het|ze|zij|hij|ook|maar|en|dan|zo|daarom|daardoor|daarmee|hierdoor|hiermee|they|it|this|these|that|those|also|but|and|then|so|thus|therefore|bovendien|verder|daarnaast|alleen|wel|toch|moreover|furthermore|in addition|only|however|ademas|solo|sin embargo|asimismo|esto|esta|este|estos|estas|ello|ellos|ellas|eso|pero|y|tambien|entonces|asi|por eso|por tanto)\b/;
  const AANLOOP_DE = /^(dies|diese|dieser|dieses|diesem|diesen|dadurch|daher|deshalb|darum|damit|dafur|dabei|dazu|ausserdem|zudem|ebenfalls|auch|aber|jedoch|trotzdem|dann|und|so|nur|sonst|ebenso)\b/;
  const aanloopZin = x => (taal === 'de' ? AANLOOP_DE : AANLOOP).test(uniform(x));
  const kennisPlan = (e, soort) => {
    const k = korter(e.a, 320, e.w ? 2 : 3);
    const metVraag = !e.w && e.v && aanloopZin(String([].concat(k.tekst)[0]));
    const p = plan(soort || 'kennis', metVraag ? [e.v].concat(k.tekst) : k.tekst, { entry: e });
    if (k.ingekort || e.w) p.acties.push({ t: X.leesMeer, href: link(e.u) });
    if (e.o && e.o !== 'algemeen') st.onderwerp = e.o;
    p.onderwerp = st.onderwerp;
    return metChips(p, soort);
  };

  const prijsPlan = (onderwerp) => {
    /* wat de kosten bepaalt: de uitleg op de site waarom er geen prijs staat, zonder bedragen.
       Een toegevoegde zin hoort bij het gevraagde product; weten we het product niet, dan komt er alleen een zin bij die over geen enkel product gaat. */
    const geldt = x => D.prijsMerkers.some(m => x.vt.some(w => w === m || w.startsWith(m)) || uniform(x.e.v).split(' ').some(w => w.startsWith(m)));
    const bedrag = /€|\beuro|\beur\b|\bkosten van \d|\d\s?(?:euro|eur)\b/i;
    const productvrij = t => !DIENSTEN.some(d => D.onderwerp[d].w.some(w => uniform(t).split(' ').includes(w))) && !/kabel|cable|meterkast|meter cupboard|cuadro|dak\b|roof|tejado|stekker|plug/i.test(t);
    const kies = o => E.find(x => x.o === o && !x.e.w && geldt(x) && !bedrag.test(x.e.a) && (o !== 'algemeen' || productvrij(x.e.a)));
    let extra = '';
    /* eerst de eerste zin van "wat bepaalt de kosten" van het product zelf */
    const kp = onderwerp && sec && sec.p.findIndex(pg => pg[0] === 'diensten/' + onderwerp + '/wat-bepaalt-de-kosten.html');
    const ks = kp >= 0 ? sec.s.find(sx => sx[0] === kp) : null;
    if (ks) { const z = zinnen(ks[3]).map(t => t.trim()).filter(t => t && !BEDRAG.test(t)); if (z[0] && z[0].length <= 200) extra = z[0]; }
    if (!extra) {
      const x = onderwerp && kies(onderwerp);
      if (x && !noemtAnder(x.e.a, onderwerp)) {
        const z = zinnen(x.e.a).filter(t => !D.conj.some(c => uniform(t).startsWith(c + ' ')));
        extra = korter(z.slice(0, 2).join(' '), 200, 2).tekst;
      }
    }
    const p = plan('prijs', extra ? X.prijsGeen + ' ' + extra : X.prijs, { acties: [{ t: X.prijsKnop, href: link('afspraak.html#verkoop') }] });
    return metChips(p, 'prijs');
  };

  const storingPlan = (onderwerp, gevaar) => {
    const p = plan('storing', [], { gevaar: !!gevaar });
    if (gevaar) p.tekst.push(X.gevaar);
    if (!onderwerp && !gevaar) {
      p.soort = 'storingvraag';
      p.tekst.push(X.storingVraag);
      p.chips = DIENSTEN.map(d => X.storingBij[d]);
      return p;
    }
    p.tekst.push(X.storing);
    p.acties = [{ t: X.storingKnop, href: link('storing.html') }, { t: X.codesKnop, href: link('foutcodes/index.html'), rand: true }];
    if (!gevaar) p.chips = [chip('mens'), chip('afspraak')];
    return p;
  };

  /* een storing met een bekend probleem: antwoord uit de probleempagina (zoekindex), anders gewoon de storingsroute */
  const probleemPlan = async (n, tk, ond, onderwerp) => {
    const zoek = await laadZoek();
    const paginas = (zoek || []).filter(i => i && /^problemen\/(?!index)[a-z0-9-]+\.html$/.test(i.u));
    const woorden = tk.filter(t => !D.stop.has(t) && t.length >= 3 && !D.probleemAlg.includes(t) && !ond.woorden.has(t) && !ond.specifiek.includes(t));
    if (!paginas.length || !woorden.length) return null;
    const beoordeel = paginas.map(i => {
      const slag = String(i.w || '').split(' ')[1];
      const tt = inhoud(i.t), wt = taal === 'nl' ? inhoud(i.w || '') : [];
      const geraakt = woorden.filter(t => tt.some(w => gelijk(t, w)) || wt.some(w => gelijk(t, w)));
      return { i, slag, geraakt: geraakt.length, deel: geraakt.length / woorden.length };
    }).filter(b => b.geraakt > 0 && b.deel >= 0.5 && (!onderwerp || b.slag === onderwerp));
    beoordeel.sort((a, b) => b.geraakt - a.geraakt || b.deel - a.deel);
    if (!beoordeel.length) return null;
    if (beoordeel.length > 1 && beoordeel[0].geraakt === beoordeel[1].geraakt && beoordeel[0].deel === beoordeel[1].deel && !onderwerp) return null;
    const i = beoordeel[0].i;
    const zin = zinnen(String(i.x || '')).map(z => z.trim()).filter(z => /[.!?]$/.test(z));
    let tekst = '';
    for (const z of zin) { if ((tekst + ' ' + z).trim().length > 280) break; tekst = (tekst + ' ' + z).trim(); if (tekst.length > 0 && zin.indexOf(z) >= 1) break; }
    const p = plan('storing', [tekst || X.probleemZin.replace('{t}', String(i.t))], {
      entry: i,
      acties: [{ t: X.codeLees, href: link(i.u) }, { t: X.storingKnop, href: link('storing.html'), rand: true }],
      chips: [chip('mens'), chip('afspraak')]
    });
    return p;
  };

  /* geen kort antwoord, wel een passende pagina van de dienst: eerlijk zeggen, naar de pagina verwijzen en een gesprek aanbieden */
  const paginaPlan = async (dienst, thema) => {
    if (!dienst || !thema) return null;
    const zoek = await laadZoek();
    const lijst = zoek || [];
    const pagina = lijst.find(i => i && i.u === 'diensten/' + dienst + '/' + thema + '.html') || lijst.find(i => i && i.u === 'diensten/' + dienst + '.html');
    if (!pagina) return null;
    st.onderwerp = dienst;
    return plan('pagina', X.paginaGeen.replace('{t}', String(pagina.t)), {
      entry: pagina,
      acties: [{ t: X.paginaKnop, href: link(pagina.u) }, { t: X.prijsKnop, href: link('afspraak.html#verkoop'), rand: true }],
      chips: [chip('mens'), chip('afspraak')]
    });
  };

  const geenPlan = () => {
    st.wacht = { t: 'bel' };
    const p = plan('onbekend', X.onbekend, { acties: [{ t: X.jaBel, vraag: true }, { t: X.belZelf, href: tel.telLink, rand: true }] });
    p.chips = [chip('afspraak'), chip('storing')];
    return p;
  };

  const koopStart = (onderwerp, intro, aanloop) => {
    const reeks = KOOPVRAGEN[onderwerp];
    const eerste = intro ? korter(intro.a, 320, 1).tekst : '';
    st.wacht = { t: 'koop', o: onderwerp, stap: 0 };
    const p = plan(aanloop ? 'aanbod' : 'koop', [], { entry: intro });
    p.tekst = [[aanloop, eerste, X.koopQ[reeks[0]]].filter(Boolean).join(' ')];
    p.chips = [X.chips.ja, X.chips.nee, X.chips.weet];
    return p;
  };
  const koopVerder = () => {
    const w = st.wacht, reeks = KOOPVRAGEN[w.o];
    w.stap++;
    if (w.stap < reeks.length) {
      const p = plan('koopvraag', X.dank + ' ' + X.koopQ[reeks[w.stap]]);
      p.chips = [X.chips.ja, X.chips.nee, X.chips.weet];
      return p;
    }
    st.wacht = null;
    return plan('koopafsluit', X.koopAfspraak, {
      acties: [{ t: X.knopSchouw, href: link('afspraak.html#schouw') }, { t: X.knopVerkoop, href: link('afspraak.html#verkoop'), rand: true }],
      chips: [chip('prijs'), chip('mens')]
    });
  };

  /* ja, nee of "weet ik niet" als antwoord op een vraag van de bot */
  const jaNee = (n, tk) => {
    if (tk.length > 4) return null;
    if (D.weet.some(w => n === w || n.startsWith(w + ' '))) return 'weet';
    if (D.nee.includes(tk[0]) || D.nee.some(w => n === w)) return 'nee';
    /* "ok" of "prima" alleen is een ja; "ok bedankt" sluit het gesprek af */
    if (D.ja.includes(tk[0]) && (tk.length === 1 || !D.jaZwak.includes(tk[0]))) return 'ja';
    if (D.ja.some(w => n === w)) return 'ja';
    return null;
  };

  const foutcodes = async (n, tk) => {
    const letters = tk.filter(t => /^[a-z]{1,2}\d{1,3}[a-z0-9]{0,4}$/.test(t) || /^\d{1,3}[a-z][a-z0-9]{0,4}$/.test(t));
    const cijfers = tk.filter(t => /^\d{1,3}$/.test(t));
    const codewoord = tk.some(t => D.codeWoord.some(c => t.startsWith(c)));
    if (!/\d/.test(n)) return null;
    if (!letters.length && !cijfers.length) return null;
    const lijst = (await laadZoek()).filter(i => i && /^foutcodes\/[a-z0-9]+-[^/]+\.html$/.test(i.u) && !/^foutcodes\/merk-/.test(i.u));
    const sleutel = c => c.replace(/-/g, '').replace(/([a-z])0+(?=\d)/g, '$1').replace(/^0+(?=\d)/, '');
    const codes = lijst.map(i => {
      const slug = i.u.replace(/^foutcodes\//, '').replace(/\.html$/, '');
      const merk = slug.split('-')[0];
      return { i, merk, sl: sleutel(slug.slice(merk.length + 1)), kort: String(i.t).split(':')[0] };
    });
    const merken = [...new Set(codes.map(c => c.merk))];
    const genoemd = merken.filter(m => tk.some(t => gelijk(t, m)));
    const zoekt = [...letters, ...(codewoord || genoemd.length ? cijfers : [])].map(sleutel);
    if (!zoekt.length) return null;
    let treffers = codes.filter(c => zoekt.includes(c.sl));
    if (genoemd.length && treffers.some(c => genoemd.includes(c.merk))) treffers = treffers.filter(c => genoemd.includes(c.merk));
    if (treffers.length === 1) {
      const c = treffers[0];
      const p = plan('foutcode', X.codeZin.replace('{t}', String(c.i.t)), {
        entry: c.i,
        acties: [{ t: X.codeLees, href: link(c.i.u) }, { t: X.storingKnop, href: link('storing.html'), rand: true }]
      });
      return p;
    }
    if (treffers.length > 1) {
      return plan('foutcodemerk', X.codeMerk, { chips: treffers.slice(0, 4).map(c => c.kort), kandidaten: treffers.map(c => c.i) });
    }
    /* niets gevonden: alleen zeggen als het echt naar een foutcode ziet */
    if (codewoord || genoemd.length || letters.some(t => /^[a-z]{1,2}\d{2,3}$/.test(t))) {
      return plan('foutcodeonbekend', X.codeOnbekend, {
        acties: [{ t: X.storingKnop, href: link('storing.html') }, { t: X.codesKnop, href: link('foutcodes/index.html'), rand: true }]
      });
    }
    return null;
  };

  const eerstePhrase = (n, lijst) => lijst.filter(f => (' ' + n + ' ').includes(' ' + f + ' ')).sort((a, b) => b.length - a.length)[0];

  /* hoofdingang: een bezoekersbericht in, een plan uit (null bij een leeg bericht). Elk antwoord krijgt 2 of 3 snelknoppen. */
  /* ---------- slim zoeken: BM25 over alle paginatekst en de bedrijfskennis (assets/chatsecties.js) ---------- */
  const SL = sp ? sp.SLIM : SLIM[taal];
  const BEDRAG = /€|\beuro|\beur\b|\bcents?\b|céntimos?|\$|£|\d\s?(?:ct|euro)\b/i;
  /* een bedrag in een bijzin achteraan: alleen dat stuk weg, zodat de volgende zin niet zonder begin staat (19-12) */
  const zonderBedragZin = z => {
    if (!BEDRAG.test(z)) return z;
    const delen = z.split(/(?<=[,;:])\s+/);
    const i = delen.findIndex(d => BEDRAG.test(d));
    if (i < 1) return '';
    const rest = delen.slice(0, i).join(' ').replace(/[,;:]\s*$/, '') + '.';
    return rest.split(/\s+/).length >= 6 && !BEDRAG.test(rest) ? rest : '';
  };
  const zonderBedragen = t => zinnen(t).map(zonderBedragZin).filter(Boolean).join(' ');
  const groepen = SL.groepen.map(g => g.map(w => stam(uniform(w))));
  const K1 = 1.2, B = 0.75;
  let sec = null, idx = null;
  const sleutelLijsten = {};
  Object.keys(SL.sleutel).forEach(k => { sleutelLijsten[k] = SL.sleutel[k]; });
  const laadSec = async () => {
    if (sec) return sec;
    let d = null;
    try { d = laadSecties ? await laadSecties() : null; } catch (e) { d = null; }
    sec = d && d.s ? d : { p: [], s: [], f: [], pl: {}, m: [] };
    return sec;
  };
  const bouwIndex = () => {
    if (idx) return idx;
    const docs = [];
    const voeg = (soort, ref, o, velden) => {
      const tf = new Map(); let len = 0;
      velden.forEach(([t, w]) => inhoud(t).forEach(x => { const s = stam(x); tf.set(s, (tf.get(s) || 0) + w); len += w; }));
      docs.push({ soort, ref, o, tf, len });
    };
    (sec.s || []).forEach((s, i) => {
      const pg = sec.p[s[0]] || [];
      let o = pg[2] || 'algemeen';
      /* op woning-pagina's ("Zonnepanelen", "Airco" als kop) hoort de sectie bij dat product */
      if (/^woning\//.test(pg[0] || '')) { const kt = uniform(s[2]).split(' '); const kd = DIENSTEN.find(d => D.onderwerp[d].w.some(w => kt.includes(w))); if (kd) o = kd; }
      voeg('s', i, o, [[s[2], 3], [pg[1], 1.5], [s[3], 1]]);
      /* pagina's per woningtype ("woning/tussenwoning.html"): alleen een antwoord als de vraag dat woningtype noemt */
      if (/^woning\//.test(pg[0] || '')) docs[docs.length - 1].slug = inhoud(String(pg[0]).replace(/^woning\/|\.html$/g, '').replace(/-/g, ' ')).map(stam);
    });
    (sec.f || []).forEach((f, i) => voeg('f', i, 'algemeen', [[f.k, 3], [(f.vr || []).join(' '), 3], [f.a, 1]]));
    const df = new Map();
    docs.forEach(d => d.tf.forEach((_, k) => df.set(k, (df.get(k) || 0) + 1)));
    const avg = docs.reduce((a, d) => a + d.len, 0) / Math.max(1, docs.length);
    idx = { docs, df, avg, N: docs.length, idfC: new Map() };
    return idx;
  };
  const idfS = k => {
    if (!idx.idfC.has(k)) { const n = idx.df.get(k) || 0; idx.idfC.set(k, Math.log(1 + (idx.N - n + 0.5) / (n + 0.5))); }
    return idx.idfC.get(k);
  };
  /* per zoekwoord: de varianten in de index (zelf, tikfout, synoniem) met hun gewicht */
  const uitbreid = (tk, woorden) => {
    const weg = woorden || new Set();
    const vr = [];
    tk.forEach(t => {
      if (D.stop.has(t) || SL.stop.includes(t) || weg.has(t) || (t.length < 2 && !/\d/.test(t))) return;
      const qs = stam(t), v = new Map();
      if (idx.df.has(qs)) v.set(qs, 1);
      else if (t.length >= 5) {
        const gevonden = [];
        /* alleen echte tikfouten: zelfde beginletter, (bijna) even lang, een of twee tekens verschil */
        const max = qs.length >= 9 ? 2 : 1;
        idx.df.forEach((_, k) => { if (k[0] === qs[0] && Math.abs(k.length - qs.length) <= max && k.length >= 4 && afstand(qs, k, max) <= max) gevonden.push(k); });
        gevonden.sort((a, b) => idx.df.get(b) - idx.df.get(a)).slice(0, 3).forEach(k => v.set(k, 0.8));
      }
      /* samenstelling die niet in de tekst staat ("batterijcapaciteit"): twee losse woorden */
      if (!v.size && t.length >= 9) {
        for (let i = 4; i <= t.length - 4; i++) {
          const a = stam(t.slice(0, t[i - 1] === 's' && i > 5 && !idx.df.has(stam(t.slice(0, i))) ? i - 1 : i)), b = stam(t.slice(i));
          if (idx.df.has(a) && idx.df.has(b)) { vr.push({ t: t.slice(0, i), v: new Map([[a, 1]]), base: idfS(a) }, { t: t.slice(i), v: new Map([[b, 1]]), base: idfS(b) }); return; }
        }
      }
      groepen.forEach(g => { if (g.includes(qs)) g.forEach(m => { if (idx.df.has(m) && !v.has(m)) v.set(m, 0.55); }); });
      /* het gewicht van het woord zelf: de zeldzaamheid van de variant die er het meest op lijkt */
      let basis = 0, bw = 0;
      v.forEach((w, k) => { if (w > bw) { bw = w; basis = idfS(k); } });
      vr.push({ t, v, base: basis });
    });
    return vr;
  };
  const zoekSlim = (vragen, product) => {
    const bekend = vragen.filter(q => q.v.size);
    const tot = vragen.reduce((a, q) => a + (q.v.size ? q.base : 1.0), 0) || 1;
    /* het zwaarste woord van de vraag moet in het antwoord staan */
    const zwaarste = bekend.length ? bekend.reduce((a, q) => (q.base > a.base ? q : a)) : null;
    const uit = [];
    idx.docs.forEach(d => {
      let sc = 0, dek = 0;
      bekend.forEach(q => {
        let beste = 0, gw = 0;
        q.v.forEach((w, k) => {
          const tf = d.tf.get(k); if (!tf) return;
          const i = idfS(k);
          const c = w * i * tf * (K1 + 1) / (tf + K1 * (1 - B + B * d.len / idx.avg));
          if (c > beste) beste = c;
          if (w > gw) gw = w;
        });
        sc += beste; dek += gw * q.base;
      });
      if (!sc) return;
      if (product && d.o !== 'algemeen') sc *= d.o === product ? 1.8 : (d.soort === 's' ? 0.35 : 0.5);
      else if (product && d.soort === 'f') sc *= 0.5;
      if (d.slug && !vragen.some(q => [...q.v.keys()].some(k => d.slug.includes(k)))) sc *= 0.45;
      const kern = zwaarste ? [...zwaarste.v.entries()].some(([k, w]) => d.tf.has(k) && (w >= 0.8 || ![...zwaarste.v.values()].some(x => x >= 0.8))) : true;
      uit.push({ d, sc, dek: dek / tot, kern: kern || (dek / tot >= 0.75 && (!product || d.o === product)) });
    });
    return uit.sort((a, b) => b.sc - a.sc);
  };
  /* de zinnen die het best bij de vraag passen (1 tot 3, ongeveer 330 tekens), zonder bedragen */
  const kiesZinnen = (tekst, vragen) => {
    const z = zinnen(tekst).map(x => zonderBedragZin(x.trim())).filter(x => x && !BEDRAG.test(x));
    if (!z.length) return null;
    const sc = z.map(x => {
      const tk = inhoud(x).map(stam);
      return vragen.reduce((a, q) => { let b = 0; q.v.forEach((w, k) => { if (tk.includes(k)) b = Math.max(b, w * idfS(k)); }); return a + b; }, 0);
    });
    /* een zin die naar iets verwijst wat er niet staat ("het ene", "dit", "daarom") krijgt de zin(nen) ervoor mee, of we nemen een zin die op zichzelf staat */
    const aanloop = aanloopZin;
    const paar = x => /\b(het ene|het andere|one into the other|one in(?:to)? another|una en otra|uno en otro|de ene|de ander)\b/i.test(uniform(x));
    const max = Math.max(...sc);
    let i = sc.indexOf(max);
    if (paar(z[i])) i = Math.max(0, i - 2);
    else if (aanloop(z[i])) {
      const alt = z.findIndex((x, j) => !aanloop(x) && !paar(x) && sc[j] >= 0.7 * max);
      if (alt >= 0) i = alt; else if (i > 0) i--;
    }
    const uit = []; let len = 0;
    for (let j = i; j < z.length && uit.length < 3; j++) {
      if (uit.length && (len + z[j].length > 330 || (sc[j] === 0 && len >= 70))) break;
      uit.push(z[j]); len += z[j].length;
    }
    /* een heel korte zin is geen antwoord: neem de zin ervoor of erna mee */
    let eind = i + uit.length;
    while (len < 60 && uit.length < 3 && (eind < z.length || i > 0)) {
      if (i > 0 && (eind >= z.length || sc[i - 1] >= (sc[eind] || 0))) { i--; uit.unshift(z[i]); len += z[i].length; }
      else { uit.push(z[eind]); len += z[eind].length; eind++; }
    }
    return uit;
  };
  /* een zin die over een ander product gaat dan waar de bezoeker naar vraagt, is geen antwoord */
  const noemtAnder = (tekst, product) => {
    if (!product) return false;
    const tk = uniform(tekst).split(' ');
    const heeftD = d => tk.some(t => D.onderwerp[d].w.some(w => t === w));
    return !heeftD(product) && DIENSTEN.some(d => d !== product && heeftD(d));
  };
  const zonderDubbel = lijst => { const g = new Set(); return lijst.filter(x => { const k = x.toLowerCase(); if (g.has(k)) return false; g.add(k); return true; }); };
  const productVan = (n, tk) => {
    const o = onderwerpen(n, tk);
    const sterk = [...o.lijst].reverse().find(d => o.sterk.has(d)) || null;
    return { o, product: sterk };
  };
  const productLinks = (d, themas) => {
    const uit = [];
    if (!d) return uit;
    themas.forEach(([slug, t]) => uit.push({ t, href: link('diensten/' + d + (slug ? '/' + slug : '') + '.html') }));
    return uit;
  };
  const bellen = p => {
    st.wacht = { t: 'bel' };
    p.tekst.push(X.belAanbod);
    p.acties.push({ t: X.jaBel, vraag: true }, { t: X.belZelf, href: tel.telLink, rand: true });
    return p;
  };
  const MET_BELLEN = ['duur', 'garantie', 'onderhoud', 'keurmerken', 'merken', 'werkgebied', 'spanje', 'hulp-bij-aanvragen', 'voorstel', 'toestemming', 'talen'];
  const feitPlan = (f, product) => {
    const p = plan('feit', zonderBedragen(f.a) || f.a, { entry: f });
    if (f.id === 'vacatures') { p.acties.push({ t: X.belNu + ' ' + tel.tel, href: tel.telLink }, { t: X.mailKnop, href: 'mailto:' + (tel.mail || 'info@solar-specialist.es'), rand: true }, { t: X.contactKnop, href: link('contact.html'), rand: true }); return metChips(p, 'feit'); }
    if (f.id === 'toestemming' && nlSite) {
      /* de pagina over toestemming van VvE of verhuurder, als die er voor dit product is */
      const hit = sec && product ? sec.s.find(sx => /toestemming/.test(sx[1]) && sec.p[sx[0]][2] === product) : null;
      const pad = hit ? sec.p[hit[0]][0] + '#' + hit[1] : 'woning/appartement.html';
      p.acties.push({ t: X.toestemmingPagina, href: link(pad) });
      return metChips(bellen(p), 'feit');
    }
    if (f.id === 'contact') { p.acties.push({ t: X.belNu + ' ' + tel.tel, href: tel.telLink }); }
    else if (f.u) p.acties.push({ t: X.leesMeer, href: link(f.u) });
    if (f.id === 'duur' && product) p.acties.push(...productLinks(product, [['installatie', X.installLees]]));
    if (f.id === 'hulp-bij-aanvragen' && product && nlSite) p.acties.splice(0, p.acties.length, ...productLinks(product, [['subsidie-en-regels', X.leesMeer]]));
    if (MET_BELLEN.includes(f.id)) { p.acties.push({ t: X.gesprekKnop, href: link('afspraak.html#verkoop') }); return metChips(bellen(p), 'feit'); }
    return metChips(p, 'feit');
  };
  const feitById = id => (sec && sec.f || []).find(f => f.id === id);
  /* bij deze onderwerpen gaat een vraag uit de kennis die er precies over gaat voor het algemene bedrijfsfeit */
  const FAQ_EERST = ['duur', 'garantie', 'onderhoud', 'merken', 'hulp-bij-aanvragen'];
  const sleutelFeiten = n => {
    const lengte = id => Math.max(...sleutelLijsten[id].filter(k => heeft(n, [k])).map(k => k.length), 0);
    return Object.keys(sleutelLijsten).filter(id => heeft(n, sleutelLijsten[id]) && (id !== 'wat-doen-wij' || n.split(' ').length <= 4)).sort((a, b) => lengte(b) - lengte(a));
  };
  /* de zoekmachine als antwoord: geeft een plan, of null als niets goed past */
  const slimAntwoord = (n, tk, ond, product, kan, nietFeit) => {
    bouwIndex();
    if (!idx.N) return { plan: null, top: [], vragen: [] };
    /* alleen product genoemd ("welke laadpaal heb ik nodig?") of twee producten: dan tellen de productwoorden zelf mee */
    let vragen = uitbreid(tk, ond.lijst.length >= 2 ? null : ond.woorden);
    let terugval = false;
    if (!vragen.some(q => q.v.size)) { vragen = uitbreid(tk, null); terugval = true; }
    const top = zoekSlim(vragen, product || st.onderwerp);
    for (const r of top.slice(0, 4)) {
      if (!(r.dek >= (terugval ? 0.85 : (kan && r.d.soort === 's' ? 0.85 : 0.5)) && r.sc >= 3.2 && r.kern)) continue;
      if (r.d.soort === 'f') { if (nietFeit) continue; return { plan: feitPlan(sec.f[r.d.ref], product), top, vragen }; }
      const sx = sec.s[r.d.ref], pg = sec.p[sx[0]];
      const zin = kiesZinnen(sx[3], vragen);
      if (!zin || zin.join(' ').length < 60 || noemtAnder(zin.join(' '), product) || zin.filter(x => /^[^.!?]{2,40}:\s/.test(x)).length >= 2) continue;
      /* "kunnen jullie ...?" vraagt of wij iets doen: alleen een onderdeel waarvan de kop erover gaat telt als antwoord */
      if (kan) { const kk = inhoud(sx[2] + ' ' + pg[1]).map(stam); if (!vragen.some(q => [...q.v.keys()].some(k => kk.includes(k)))) continue; }
      const p = plan('sectie', aanloopZin(zin[0]) && sx[2] ? [sx[2], zin.join(' ')] : zin.join(' '), { entry: { v: sx[2], a: sx[3], u: pg[0], o: pg[2] } });
      p.acties.push({ t: sx[1] ? X.leesDeel : X.leesMeer, href: link(pg[0] + (sx[1] ? '#' + sx[1] : '')) });
      if (pg[2] && pg[2] !== 'algemeen') st.onderwerp = pg[2];
      p.onderwerp = st.onderwerp;
      return { plan: metChips(p, 'sectie'), top, vragen };
    }
    return { plan: null, top, vragen };
  };
  /* geen kort antwoord: de twee tot drie best passende pagina's, met wat erop staat, en terugbellen */
  const paginasPlan = (top, kan, product) => {
    const gezien = new Set(), regels = [], acties = [];
    for (const r of top) {
      if (r.sc < 1.2) break;
      if (r.dek < 0.3) continue;
      if (product && r.d.o !== 'algemeen' && r.d.o !== product) continue;
      let pad = null, kop = '', titel = '';
      if (r.d.soort === 's') { const s = sec.s[r.d.ref], pg = sec.p[s[0]]; if (/^problemen\//.test(pg[0])) continue; pad = pg[0]; titel = pg[1]; kop = s[2]; if (s[1]) pad += '#' + s[1]; }
      else { const f = sec.f[r.d.ref]; if (!f.u) continue; pad = f.u; titel = f.k; kop = f.k; }
      const sleutel = pad.split('#')[0];
      if (gezien.has(sleutel)) continue;
      gezien.add(sleutel);
      const k = kop && kop !== titel ? kop : '';
      regels.push(k ? X.paginaRegel.replace('{t}', titel).replace('{k}', (taal !== 'de' && /^[A-ZÀ-Ý][a-zà-ÿ]/.test(k) ? k.charAt(0).toLowerCase() + k.slice(1) : k)) : '‘' + titel + '’');
      acties.push({ t: titel.length > 38 ? titel.slice(0, 36).replace(/\s+\S*$/, '') + '…' : titel, href: link(pad) });
      if (regels.length >= 3) break;
    }
    if (!regels.length) return null;
    const p = plan('paginas', [kan ? X.paginasKan : X.paginasIntro].concat(regels), { acties });
    return metChips(bellen(p), 'paginas');
  };
  const offtopicPlan = () => {
    st.wacht = { t: 'bel' };
    const p = plan('offtopic', X.offtopic.replace('{tel}', tel.tel).replace('{mail}', tel.mail || 'info@solar-specialist.es'), { acties: [{ t: X.jaBel, vraag: true }, { t: X.belZelf, href: tel.telLink, rand: true }] });
    p.chips = [chip('afspraak'), chip('storing')];
    return p;
  };
  const isOfftopic = (n, tk) => SL.offtopic.some(w => (w.includes(' ') ? (' ' + n + ' ').includes(' ' + w + ' ') : tk.some(t => t === w || (w.length >= 6 && gelijk(t, w)))));

  /* "past het bij mijn huis?": eerst het product, dan de pagina's die helpen */
  const pastPlan = d => {
    st.onderwerp = d; st.wacht = null;
    const noun = X.aanbodNoun[d];
    const acties = [];
    if (nlSite) {
      acties.push({ t: X.pastPagina, href: link('diensten/' + d + '/past-het-bij-mijn-huis.html') }, { t: X.adrescheck, href: link('zelf/adrescheck.html'), rand: true }, { t: X.keuzehulp, href: link('zelf/keuzehulp.html'), rand: true });
    } else {
      acties.push({ t: X.pastPagina, href: link('diensten/' + d + '/hoe-het-werkt.html') });
    }
    acties.push({ t: X.schouwKnop, href: link('afspraak.html#schouw'), rand: true });
    return metChips(plan('past', [(X.pastVan && X.pastVan[d]) || X.past.replace('{p}', noun), X.pastZelf], { acties }), 'past');
  };
  const vraagProductPlan = () => {
    st.wacht = { t: 'past' };
    const p = plan('vraagProduct', X.vraagProduct, {});
    p.chips = DIENSTEN.map(d => X.productChips[d]);
    return p;
  };
  /* "wanneer kunnen jullie komen": geen doorlooptijd maar de afspraak: de bezoeker kiest zelf een vrij moment */
  const wanneerPlan = () => metChips(plan('afspraak', X.wanneer, {
    acties: [{ t: X.wanneerSchouw, href: link('afspraak.html#schouw') }, { t: X.verkoopKnop, href: link('afspraak.html#verkoop'), rand: true }]
  }), 'afspraak');
  /* "hoeveel bespaar ik": het hangt af van verbruik, dak en eigen gebruik; geen bedrag, wel de rekenhulp of de uitleg van de site */
  const besparingPlan = d => {
    const product = d || null;
    if (product) st.onderwerp = product;
    let acties = [];
    if (product === 'zonnepanelen' || !product && !st.onderwerp) {
      acties = nlSite
        ? [{ t: X.rekenhulp, href: link('zelf/rekenhulp.html') }, { t: X.opbrengstMaand, href: link('diensten/zonnepanelen/hoe-het-werkt.html#de-opbrengst-verschilt-per-maand'), rand: true }]
        : [{ t: X.opbrengstMaand, href: link('diensten/zonnepanelen/hoe-het-werkt.html#de-opbrengst-verschilt-per-maand') }, { t: X.productPagina, href: link('diensten/zonnepanelen.html'), rand: true }];
      acties.push({ t: X.gesprekKnop, href: link('afspraak.html#verkoop'), rand: true });
      return metChips(plan('besparing', X.besparingZon, { acties }), 'besparing');
    }
    if (product) acties = productLinks(product, [['wat-bepaalt-de-kosten', X.kostenPagina]]);
    else acties = [{ t: X.leesMeer, href: link('diensten/index.html') }];
    acties.push({ t: X.gesprekKnop, href: link('afspraak.html#verkoop'), rand: true });
    return metChips(plan('besparing', X.besparingAlg, { acties }), 'besparing');
  };
  /* twee producten naast elkaar: wat elk doet (uit de eigen uitleg van de site), geen prijs, en het gesprek */
  const vergelijkPlan = prods => {
    const eerste = o => { const x = E.find(e => e.e.w && e.o === o); return x ? (zinnen(x.e.a).map(t => t.trim()).filter(t => t && !BEDRAG.test(t))[0] || '') : ''; };
    const regels = prods.slice(0, 2).map(eerste).filter(Boolean);
    if (regels.length < 2) return null;
    const acties = prods.slice(0, 2).map(d => ({ t: X.vergelijkPagina.replace('{d}', taal === 'de' ? X.productChips[d] : X.productChips[d].toLowerCase()), href: link('diensten/' + d + '.html') }));
    acties.push({ t: X.gesprekKnop, href: link('afspraak.html#verkoop'), rand: true });
    st.onderwerp = prods[prods.length - 1];
    return metChips(plan('vergelijk', regels.concat(X.vergelijkSlot), { acties }), 'vergelijk');
  };
  /* een klacht: geen uitleg maar een mens; bij een storing de storingspagina. Geen instanties. */
  const klachtPlan = storing => {
    const p = plan('klacht', [X.klacht, storing ? X.klachtStoring : X.klachtBel], { acties: storing ? [{ t: X.storingKnop, href: link('storing.html') }] : [] });
    bellen(p);
    p.acties.push({ t: X.mailKnop, href: 'mailto:' + (tel.mail || 'info@solar-specialist.es'), rand: true }, { t: X.contactKnop, href: link('contact.html'), rand: true });
    /* na een klacht geen knoppen over subsidie of prijzen (19-12) */
    p.chips = storing ? [chip('afspraak')] : [chip('storing'), chip('afspraak')];
    return p;
  };
  /* levensduur: de tekst van de site als die er is (met bron), anders eerlijk dat het per apparaat verschilt; nooit een verzonnen aantal jaren */
  const levensduurPlan = (n, product) => {
    const o = product || st.onderwerp || null;
    const heeftTxt = t => SL.levensTxt.test(uniform(t));
    const omvormer = /omvormer|inverter|inversor/.test(n);
    if (omvormer) {
      const x = E.find(e => !e.e.w && heeftTxt(e.e.v + ' ' + e.e.a) && /omvormer|inverter|inversor/.test(uniform(e.e.v)));
      if (x) { st.onderwerp = 'zonnepanelen'; return metChips(plan('kennis', x.e.a, { entry: x.e, acties: [{ t: X.onderhoudPagina, href: link('diensten/zonnepanelen/onderhoud-en-storingen.html') }] }), 'kennis'); }
    }
    if (o && sec) {
      const pw = D.onderwerp[o].w;
      for (const sx of sec.s) {
        const pg = sec.p[sx[0]];
        if (pg[2] !== o || pg[0] === 'diensten/index.html') continue;
        const z = zinnen(sx[3]).map(t => t.trim()).find(t => heeftTxt(t) && !BEDRAG.test(t) && uniform(t).split(' ').some(w => pw.some(q => w === q)));
        if (z) {
          st.onderwerp = o;
          const p = plan('levensduur', z, { entry: { v: sx[2], a: sx[3], u: pg[0], o } });
          p.acties.push({ t: X.leesDeel, href: link(pg[0] + (sx[1] ? '#' + sx[1] : '')) }, { t: X.gesprekKnop, href: link('afspraak.html#verkoop'), rand: true });
          return metChips(p, 'levensduur');
        }
      }
    }
    if (o) st.onderwerp = o;
    const acties = o ? productLinks(o, [['onderhoud-en-storingen', X.onderhoudPagina]]) : [{ t: X.leesMeer, href: link('diensten/index.html') }];
    acties.push({ t: X.gesprekKnop, href: link('afspraak.html#verkoop'), rand: true });
    return metChips(plan('levensduur', X.levensduurGeen, { acties }), 'levensduur');
  };
  const aantalPlan = () => {
    st.onderwerp = 'zonnepanelen';
    const acties = nlSite
      ? [{ t: X.rekenhulp, href: link('zelf/rekenhulp.html') }, { t: X.hoeWerkt, href: link('diensten/zonnepanelen/hoe-het-werkt.html'), rand: true }]
      : [{ t: X.hoeWerkt, href: link('diensten/zonnepanelen/hoe-het-werkt.html') }, { t: X.schouwKnop, href: link('afspraak.html#schouw'), rand: true }];
    return metChips(plan('aantal', X.aantal, { acties }), 'aantal');
  };
  const plaatsPlan = (n, tk) => {
    /* "een showroom in Spanje?" is een vraag over langskomen: die beantwoordt de afspraak */
    if (heeft(n, SHOWROOM)) return null;
    const spaans = taal === 'de' ? SPAANS.concat(SPAANS_DE) : sp ? SPAANS.concat(SPAANS_EXTRA[taal]) : SPAANS;
    const lijst = SL.plaatsen.concat(spaans).filter(w => (' ' + n + ' ').includes(' ' + w + ' '));
    if (!lijst.length) return null;
    if (!SL.werk.some(w => tk.some(t => t.startsWith(w.trim()))) && !(taal === 'de' ? /\bin\b|\bim\b|\bnach\b|\bbei\b|\bauf\b|\bzu\b|\ban\b/ : /\bin\b|\bnaar\b|\bbij\b|\ben\b|\ben\b|\bto\b|\ba\b/).test(' ' + n + ' ')) return null;
    const plek = lijst[0];
    if (spaans.includes(plek) || plek === 'canarias') return feitPlan(feitById('spanje') || feitById('werkgebied'), null);
    const bev = ((sec.pl || {}).bevestigd || []).find(b => uniform(b) === plek);
    if (bev) return metChips(plan('plaats', X.plaatsJa.replace('{p}', bev), { acties: [{ t: X.leesMeer, href: link(nlSite ? 'werkgebied.html' : 'contact.html') }] }), 'plaats');
    return feitPlan(feitById('werkgebied'), null);
  };

  /* ---------- woningtype, merk, indicatie, bedrag en terugbellen (20-12) ---------- */
  const EX = sp ? sp.EXTRA : EXTRA[taal];
  const zonderAccent = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const woningType = n => { const h = EX.woning.find(([, re]) => re.test(n)); return h ? h[0] : null; };
  /* kort antwoord bij een woningtype: wat de site over dit type zegt, plus de pagina's die er zijn */
  const woningPlan = type => {
    st.wacht = null;
    const acties = [];
    if (X.woningPagina[type]) acties.push({ t: X.woningPagina[type], href: link('woning/' + type + '.html') });
    if (nlSite) acties.push({ t: X.keuzehulp, href: link('zelf/keuzehulp.html'), rand: true }, { t: X.adrescheck, href: link('zelf/adrescheck.html'), rand: true });
    acties.push({ t: X.schouwKnop, href: link('afspraak.html#schouw'), rand: true });
    return metChips(plan('woning', [X.woning[type], X.woningSlot], { acties }), 'past');
  };
  /* "werken jullie met <merk>?": het merkenfeit, plus dat de adviseur bespreekt of een ander merk kan. Nooit ja of nee over dat merk. */
  const merkPlan = async n => {
    const gevonden = n.match(EX.merk);
    if (!gevonden || !EX.merkVraag(n) || heeft(n, KWM.storing)) return null;
    /* "tesla" is ook een auto: met een laadpaal of ander product erbij blijft het een gewone productvraag */
    const rest = n.replace(EX.merk, ' ').replace(/\s+/g, ' ');
    if (gevonden.every(m => m === 'tesla') && onderwerpen(rest, rest.split(' ').filter(Boolean)).sterk.size) return null;
    await laadSec();
    const f = feitById('merken');
    if (!f) return null;
    const p = feitPlan(f, null);
    p.tekst = p.tekst.filter(t => t !== X.belAanbod);
    /* alleen de eerste zin van het feit (de merken), dan één zin over het gevraagde merk: anders noemt het antwoord de adviseur drie keer */
    if (typeof p.tekst[0] === 'string') p.tekst[0] = (p.tekst[0].match(/^.*?[.!?](?=\s|$)/) || [p.tekst[0]])[0];
    p.tekst.splice(1, 0, X.merkAnder);
    /* de zin over een ander merk is al de uitnodiging voor het gesprek: geen aparte terugbelvraag erachter (dan wordt het te lang) */
    p.acties = p.acties.filter(a => !a.vraag);
    st.wacht = null;
    return p;
  };
  /* de pagina "Wat bepaalt de kosten" van het product, als die er in deze taal is */
  const kostenActie = o => {
    const pg = o && sec && sec.p.find(x => x[0] === 'diensten/' + o + '/wat-bepaalt-de-kosten.html');
    return pg ? [{ t: X.kostenPagina, href: link(pg[0]) }] : [];
  };
  /* een vervolgvraag naar een indicatie, ruwe schatting of vanafprijs: ook die noemen we niet */
  const indicatieVraag = (n, tk, ond) => {
    if (!st.prijsLaatste || !heeft(n, EX.indicatie)) return false;
    if (heeft(n, KWM.prijs)) return true;
    const eigen = new Set(DIENSTEN.flatMap(d => D.onderwerp[d].w));
    /* vraagwoorden als "wanneer" of "waar" horen bij een andere vraag ("vanaf wanneer kan het?"): die laten we niet weg */
    const rest = tk.filter(t => (!D.stop.has(t) || EX.vraagwoord.includes(t)) && !EX.vul.includes(t) && !isIntentWoord(t, EX.indicatie) && !eigen.has(t));
    return !rest.length;
  };
  const indicatiePlan = o => {
    st.wacht = null;
    const ka = kostenActie(o);
    const p = plan('prijs', ka.length ? X.prijsIndicatie : X.prijsIndicatieGeen, { acties: ka.concat([{ t: X.prijsKnop, href: link('afspraak.html#verkoop') }]) });
    metChips(p, 'prijs');
    return bellen(p);
  };
  /* de klant noemt zelf een bedrag: het prijsplan, zonder dat bedrag te herhalen of te bevestigen */
  const bedragPlan = o => {
    st.wacht = null;
    const p = plan('prijs', X.prijsBedrag, { acties: kostenActie(o).concat([{ t: X.prijsKnop, href: link('afspraak.html#verkoop') }]) });
    return metChips(p, 'prijs');
  };
  /* "bel me liever niet", "don't call me", "no me llamen" is geen vraag om terug te bellen */
  const NIET_BELLEN = /\bbel (?:me|mij|ons)(?: liever| maar)? (?:niet|nooit)\b|\bniet (?:terug ?)?(?:bellen|gebeld)\b|\bgeen (?:telefoon|telefoontje|belletje)\b|\b(?:don t|dont|do not|never|please don t|please do not) (?:call|ring|phone)\b|\bno (?:calls?|phone calls?)\b|\bno me (?:llamen|llames|llame|llaméis)\b|\bsin llamadas?\b|\b(?:bitte )?nicht anrufen\b|\bkeine anrufe\b|\bkeinen anruf\b|\brufen sie mich nicht an\b|\bruf mich nicht an\b|\bnicht zuruckrufen\b|\bohne anruf\b|\bnur per (?:mail|e mail|email)\b/;
  const wilTerugbel = n => EX.terugbel.some(f => heeft(n, [zonderAccent(f)])) && !NIET_BELLEN.test(n);

  const vraag = async tekst => {
    st.prijsLaatste = !!st.prijsNu; st.prijsNu = false;
    const p = await vraagZonderKnoppen(tekst);
    st.prijsNu = !!(p && p.soort === 'prijs');
    /* nooit een bedrag in een antwoord, ook niet uit een paginatekst */
    if (p && Array.isArray(p.tekst)) {
      p.tekst = p.tekst.map(t => (typeof t === 'string' ? zonderBedragen(t) : t)).filter(t => t && (typeof t !== 'string' || t.trim()));
      if (!p.tekst.length) p.tekst = [X.prijs];
    }
    if (p && !p.chips.length && !['doei', 'mens', 'koop', 'koopvraag'].includes(p.soort)) p.chips = [chip('mens'), chip('afspraak')];
    return p;
  };
  const vraagZonderKnoppen = async tekst => {
    let n = uniform(tekst), tk = n.split(' ').filter(Boolean);
    if (!tk.length) return null;
    markeerGebruikt(n);

    /* 1. veiligheid gaat voor alles */
    if (heeft(taal === 'nl' || taal === 'de' ? n : n.replace(/\bbrands?\b/g, ' '), KWM.gevaar)) {
      st.wacht = null;
      const ond = onderwerpen(n, tk);
      if (ond.lijst.length) st.onderwerp = ond.lijst[ond.lijst.length - 1];
      return storingPlan(true, true);
    }

    /* 2. antwoord op een vraag van de bot */
    if (st.wacht) {
      const a = jaNee(n, tk);
      if (a) {
        const w = st.wacht;
        if (w.t === 'bel') {
          st.wacht = null;
          if (a === 'ja') return plan('mens', X.mensIntro, { terugvraag: true });
          return metChips(plan('neebel', X.neeBel, { acties: [{ t: X.belNu + ' ' + tel.tel, href: tel.telLink, rand: true }] }), 'neebel');
        }
        if (w.t === 'koop') return koopVerder();
      }
      if (st.wacht.t === 'subsidie') {
        const o = onderwerpen(n, tk);
        if (o.lijst.length) { const q = st.wacht.q; st.onderwerp = o.lijst[o.lijst.length - 1]; st.wacht = null; return await vraagZonderKnoppen(q); }
      }
      if (st.wacht.t === 'past') {
        const o = onderwerpen(n, tk);
        if (o.lijst.length) return pastPlan(o.lijst[o.lijst.length - 1]);
      }
      st.wacht = null;
    }

    /* 3. gesprek: groet, bedankt, doei, wie ben je */
    const groet = eerstePhrase(n, D.groet.filter(g => n === g || n.startsWith(g + ' ')));
    if (groet) {
      const rest = tk.slice(groet.split(' ').length).filter(t => !D.groetVul.includes(t));
      if (!rest.length) {
        st.groeten++;
        return plan('groet', st.groeten > 1 ? X.groetNogmaals : X.groetAntw, { chips: [chip('afspraak'), chip('storing')] });
      }
      n = n.slice(groet.length).trim(); tk = n.split(' ').filter(Boolean);
    }
    if (eerstePhrase(n, D.wie)) return metChips(plan('wie', X.wie), 'wie');
    if (D.dank.some(d => (' ' + n + ' ').includes(' ' + d + ' ')) && tk.every(t => D.dankVul.includes(t) || D.stop.has(t) || D.dank.some(d => d.split(' ').includes(t)))) {
      return plan('bedankt', X.graag, { chips: [chip('afspraak'), chip('mens')] });
    }
    /* 3a. om een telefoontje vragen: direct het terugbelplan (20-12) */
    if (wilTerugbel(n) && !heeft(n, KWM.storing)) { st.wacht = null; return plan('mens', X.mensIntro); }
    /* 3b. de klant noemt zelf een bedrag: het prijsplan, zonder het bedrag te herhalen (20-12) */
    if (BEDRAG_VRAAG.test(zonderAccent(tekst)) && !heeft(n, KWM.storing)) {
      await laadSec();
      const o0 = onderwerpen(n, tk);
      if (o0.lijst.length) st.onderwerp = o0.lijst[o0.lijst.length - 1];
      return bedragPlan(st.onderwerp);
    }
    /* 3c. na een prijsantwoord om een indicatie, schatting of vanafprijs vragen blijft bij de prijs (20-12) */
    {
      const o0 = onderwerpen(n, tk);
      if (indicatieVraag(n, tk, o0)) {
        await laadSec();
        if (o0.lijst.length) st.onderwerp = o0.lijst[o0.lijst.length - 1];
        return indicatiePlan(st.onderwerp);
      }
    }
    /* 3d. "werken jullie met <merk>?": het merkenfeit, zonder ja of nee over dat merk (20-12) */
    const merk = await merkPlan(n);
    if (merk) return merk;
    if (tk.length <= 5 && D.doei.some(d => (' ' + n + ' ').includes(' ' + d + ' ')) && !heeft(n, KWM.prijs)) return plan('doei', X.doei);
    if (tk.length <= 3 && jaNee(n, tk) === 'ja' || (tk.length <= 2 && jaNee(n, tk) === 'nee')) return plan('vervolg', X.vervolg, { chips: [chip('afspraak'), chip('storing'), chip('mens')] });

    /* 4. foutcode */
    const code = await foutcodes(n, tk);
    if (code) return code;

    /* 4a. een woningtype zonder product ("ik woon in een rijtjeshuis, wat raden jullie aan?"): kort antwoord met de pagina's (20-12) */
    {
      const wt = woningType(n);
      if (wt && !onderwerpen(n, tk).lijst.length && !heeft(n, KWM.storing) && !heeft(n, KWM.prijs) && !heeft(n, KWM.mens) && !heeft(n, KWM.afspraak)
          && (heeft(n, EX.advies) || (!EX.jn.test(n) && !sleutelFeiten(n).includes('toestemming')))) return woningPlan(wt);
    }

    /* 4b. "doen jullie ook laadpalen?" met een van de vijf diensten: ja, plus korte uitleg en de kooproute */
    const aanbod = aanbodVraag(tk);
    if (aanbod) {
      const o0 = onderwerpen(n, tk);
      const sterken = o0.lijst.filter(d => o0.sterk.has(d));
      if (sterken.length && !maakWoorden(n, tk, o0, aanbodWoorden(tk).concat(o0.specifiek)).length) {
        st.onderwerp = sterken[sterken.length - 1];
        const zin = X.aanbodMeer.replace('{l}', sterken.map(d => X.aanbodNoun[d]).join(X.aanbodEn));
        if (sterken.length === 1) { const intro = E.find(x => x.e.w && x.o === sterken[0]); return koopStart(sterken[0], intro && intro.e, zin); }
        return plan('aanbod', zin, { acties: [{ t: X.prijsKnop, href: link('afspraak.html#verkoop') }], chips: [chip('prijs'), chip('mens')] });
      }
    }

    /* 4b. een klacht, en levensduur ("hoe lang gaat het mee") is iets anders dan de duur van de installatie */
    if (heeft(n, SL.klacht)) return klachtPlan(heeft(n, KWM.storing));

    /* 4c. waar werken jullie ("werken jullie in Heerlen?") */
    await laadSec();
    if (SL.levens.test(n)) return levensduurPlan(n, productVan(n, tk).product);
    const plek = plaatsPlan(n, tk);
    if (plek) return plek;

    /* 4d. wanneer kunnen jullie komen / hoe snel kunnen jullie / is er plek: de afspraak, niet de duur van de installatie */
    if (!heeft(n, KWM.storing) && SL.wanneer.some(r => r.test(n))) return wanneerPlan();

    /* 5. vaste onderwerpen: een mens, storing, prijs, schouw, verkoop, afspraak. Staat er in de kennis een vraag die er echt
          over gaat en past die goed, dan wint die. */
    const k = zoekKennis(n, st);
    const intent = VOLGORDE.find(o => heeft(n, KWM[o]));
    const ond = k.ond;
    const pv = productVan(n, tk);
    const dev = pv.product || (ond.lijst.length ? null : st.onderwerp);
    const faqVraag = k.soort === 'kennis' && !k.entry.w ? uniform(k.entry.v) : '';
    /* 5-. twee producten vergelijken ("airco of warmtepomp"): de eigen uitleg van de site per product, geen prijs */
    const prods = [...ond.sterk];
    if (prods.length >= 2 && heeft(n, SL.vergelijk) && k.punten !== 9 && !heeft(n, KWM.storing)) {
      const faqProds = faqVraag ? DIENSTEN.filter(d => D.onderwerp[d].w.some(w => uniform(faqVraag).split(' ').includes(w))) : [];
      if (!(faqProds.length >= 2 && k.punten >= 0.7)) { const vp = vergelijkPlan(ond.lijst.filter((d, i, l) => ond.sterk.has(d) && l.indexOf(d) === i)); if (vp) return vp; }
    }
    /* 5-. besparing / terugverdientijd / opbrengst in geld: hangt af van verbruik, dak en eigen gebruik; geen bedrag */
    if (heeft(n, SL.besparing) && !heeft(n, KWM.storing) && k.punten !== 9 && !(faqVraag && heeft(faqVraag, SL.besparing) && k.punten >= 0.85)) {
      return besparingPlan(pv.product || (ond.lijst.length ? null : st.onderwerp));
    }
    /* 5a. hoeveel panelen / welk vermogen: uitleg plus de rekenhulp */
    const metFeit = sleutelFeiten(n).length > 0;
    const aantalVraag = heeft(n, SL.aantal[0]) && (heeft(n, SL.aantal[1]) || (st.onderwerp === 'zonnepanelen' && !ond.lijst.length)) && heeft(n, SL.aantalNodig);
    if (aantalVraag && !metFeit && (!pv.product || pv.product === 'zonnepanelen') && k.punten !== 9) return aantalPlan();
    /* 5b. "past het bij mijn huis?": eerst vragen om welk product het gaat; met een product is een passende vraag uit de kennis beter */
    /* 5b-. "is er subsidie?" zonder product en zonder onderwerp: eerst vragen om welk product het gaat */
    if (heeft(n, SL.subsidie) && tk.length <= 6 && !pv.product && !ond.lijst.length && !st.onderwerp && !heeft(n, KWM.storing) && !heeft(n, KWM.prijs) && k.punten !== 9) {
      st.wacht = { t: 'subsidie', q: tekst };
      const p = plan('vraagProduct', X.vraagProductSubsidie, {});
      p.chips = DIENSTEN.map(d => X.productChips[d]);
      return p;
    }
    const ookZo = SL.ook.some(r => r.test(n));
    if ((heeft(n, SL.past) || ookZo) && !heeft(n, KWM.storing) && !heeft(n, KWM.prijs) && k.punten !== 9 && !(faqVraag && pv.product && !ookZo)) {
      return dev ? pastPlan(dev) : vraagProductPlan();
    }
    /* 5c. bedrijfskennis: duur, garantie, onderhoud, merken, contact, team, ...; een vraag uit de kennis die er precies over gaat wint */
    const dienstVraag = !!aanbodVraag(tk);
    for (const id of (heeft(n, KWM.prijs) ? [] : sleutelFeiten(n))) {
      const f = feitById(id);
      if (!f) continue;
      /* "een showroom in Spanje?" gaat over langskomen, niet over werken in Spanje: dat beantwoordt de afspraak (Spaans: geen showroom in Spanje) */
      if (id === 'spanje' && heeft(n, SHOWROOM)) continue;
      if (k.punten === 9) break;
      if (!dienstVraag && FAQ_EERST.includes(id) && faqVraag && heeft(faqVraag, sleutelLijsten[id])) break;
      /* een algemeen antwoord over regels en hulp mag een specifiek onderdeel (VvE, comunidad, vergunning) niet opslokken */
      if (id === 'hulp-bij-aanvragen' || id === 'toestemming') {
        /* een vraag uit de kennis die er zelf over gaat, voor het juiste product, gaat voor het algemene antwoord */
        const eo = faqVraag ? (E.find(x => x.e === k.entry) || {}).o : null;
        const passend = !pv.product || !eo || eo === 'algemeen' || eo === pv.product;
        if (faqVraag && passend && (k.punten >= 0.8 || (k.punten >= 0.5 && heeft(faqVraag, sleutelLijsten[id])))) break;
        const sl = slimAntwoord(n, tk, ond, pv.product, false, true);
        if (sl.plan && sl.plan.soort === 'sectie' && heeft(uniform(sl.plan.entry.v + ' ' + sl.plan.entry.a), sleutelLijsten[id])) return sl.plan;
      }
      return feitPlan(f, dev);
    }
    if (ond.lijst.length) st.onderwerp = ond.lijst[ond.lijst.length - 1];
    if (intent) {
      const wint = k.soort === 'kennis' && !k.entry.w
        && heeft(uniform(k.entry.v), KWM[intent])
        && (k.punten >= 9 || k.gedekt.filter(t => !isIntentWoord(t, KWM[intent])).length >= (intent === 'mens' ? 2 : 1));
      if (!wint) {
        const o = ond.lijst.length ? ond.lijst[ond.lijst.length - 1] : st.onderwerp;
        if (intent === 'mens') return plan('mens', X.mensIntro);
        if (intent === 'storing') {
          const dev = ond.lijst.length ? ond.lijst[ond.lijst.length - 1] : null;
          return (await probleemPlan(n, tk, ond, dev)) || storingPlan(dev, false);
        }
        if (intent === 'prijs') return prijsPlan(o);
        if (intent === 'schouw') return afspraakPlan('schouw', 'schouw', 'schouwKnop', 'afspraak.html#schouw');
        if (intent === 'verkoop') return afspraakPlan('verkoop', 'verkoop', 'verkoopKnop', 'afspraak.html#verkoop');
        return afspraakPlan('afspraak', 'afspraak', 'afspraakKnop', 'afspraak.html');
      }
    }

    /* 6. kooptaal: "ik wil zonnepanelen" */
    const koop = /\?/.test(tekst) ? null : eerstePhrase(n, D.koop.filter(f => n === f || n.startsWith(f + ' ')));
    if (koop && ond.sterk.size && !tk.some(t => D.koopNiet.includes(t))) {
      const o = [...ond.lijst].reverse().find(d => ond.sterk.has(d));
      const koopWoorden = D.koop.filter(f => (' ' + n + ' ').includes(' ' + f + ' ')).join(' ').split(' ');
      const rest = maakWoorden(n, tk, ond, koopWoorden.concat(ond.specifiek));
      if (!rest.length && KOOPVRAGEN[o]) return koopStart(o, E.find(x => x.e.w && x.o === o) && E.find(x => x.e.w && x.o === o).e);
    }

    /* 6a. na een prijsantwoord alleen een ander product noemen ("en een thuisbatterij?"): ook dat blijft bij de prijs (20-12) */
    if (st.prijsLaatste && ond.sterk.size === 1 && tk.length <= 6 && (/^(en|ook|and|also|y|plus|dan|what about|hoe zit het met|y que|und|auch|was ist mit|wie sieht es mit)\b/.test(n) || /\b(erbij|ook|too|well|tambien|daarbij|ademas|dazu|ebenfalls)$/.test(n)) && !maakWoorden(n, tk, ond, [...SL.stop, ...ond.specifiek]).length) {
      st.onderwerp = [...ond.sterk][0];
      return prijsPlan(st.onderwerp);
    }

    /* 6b. alleen een product, met een voegwoordje ("en zonnepanelen erbij?", "and a charger too?"): de uitleg van dat product */
    if (ond.sterk.size === 1 && k.soort !== 'kennis' && k.soort !== 'intro' && tk.length <= 6 && (/^(en|ook|and|also|y|plus|dan|what about|hoe zit het met|y que|und|auch|was ist mit|wie sieht es mit)\b/.test(n) || /\b(erbij|ook|too|well|tambien|daarbij|ademas|dazu|ebenfalls)$/.test(n)) && !maakWoorden(n, tk, ond, [...SL.stop, ...ond.specifiek]).length) {
      const x = E.find(e => e.e.w && e.o === [...ond.sterk][0]);
      if (x) return kennisPlan(x.e, 'intro');
    }

    /* 7. de kennis */
    if (k.soort === 'intro') return kennisPlan(k.entry, 'intro');
    if (k.soort === 'kennis') {
      if (!k.entry.w && k.punten < 0.6) {
        const sl = slimAntwoord(n, tk, ond, pv.product, false);
        if (sl.plan && sl.top[0] && sl.top[0].dek >= 0.45 && sl.top[0].sc >= 4.5) return sl.plan;
      }
      return kennisPlan(k.entry);
    }
    if (k.soort === 'bedoel') {
      const p = plan('bedoel', X.bedoel, { kandidaten: k.kandidaten });
      p.chips = k.kandidaten.map(e => e.v);
      return p;
    }
    /* geen kort antwoord uit de vraag-antwoordparen: zoek in alle paginatekst en de bedrijfskennis */
    if (isOfftopic(n, tk) && !pv.product) return offtopicPlan();
    const kan = heeft(n, SL.kan);
    const slim = slimAntwoord(n, tk, ond, pv.product, kan);
    if (slim.plan) return slim.plan;
    const pagina = await paginaPlan(k.onderwerp || pv.product || st.onderwerp, k.thema || 'overzicht');
    if (aanbod && !ond.lijst.length && (!aanbod.zwak || tk.some(t => D.aanbod.ook.includes(t)))
        && maakWoorden(n, tk, ond, aanbodWoorden(tk)).length) {
      return plan('aanbodnee', X.aanbodNee, { acties: [{ t: X.prijsKnop, href: link('afspraak.html#verkoop') }], chips: [chip('mens'), chip('afspraak')] });
    }
    const paginas = paginasPlan(slim.top, kan, pv.product);
    if (paginas) return paginas;
    if (pagina) {
      /* ook hier: wat er op de pagina staat en terugbellen aanbieden */
      pagina.soort = 'paginas';
      pagina.tekst = [kan ? X.paginasKan : X.paginasIntro, '‘' + pagina.entry.t + '’'];
      pagina.acties = pagina.acties.slice(0, 1);
      return metChips(bellen(pagina), 'paginas');
    }
    if (!slim.top.length && !pv.product) return offtopicPlan();
    return geenPlan();
  };

  /* voor tests: de beste treffers van de zoekmachine met hun score en dekking */
  const diag = async tekst => {
    await laadSec(); bouwIndex();
    const n = uniform(tekst), tk = n.split(' ').filter(Boolean), pv = productVan(n, tk);
    const vr = uitbreid(tk, pv.o.woorden), top = zoekSlim(vr, pv.product || st.onderwerp);
    return { vragen: vr.map(q => q.t + '=' + [...q.v.keys()].join('/')), top: top.slice(0, 4).map(r => [r.d.soort === 's' ? sec.s[r.d.ref][2] + ' @' + sec.p[sec.s[r.d.ref][0]][0] : sec.f[r.d.ref].id, Math.round(r.sc * 10) / 10, Math.round(r.dek * 100) / 100]) };
  };
  return { vraag, diag, staat: st, zoekKennis: t => zoekKennis(t, st), tekst: X };
};

/* In node (geen document) alleen de logica beschikbaar maken voor tests. */
if (typeof document === 'undefined') {
  if (typeof module !== 'undefined') module.exports = { T, DATA, KW, SLIM, EXTRA, SPANJE, herken, norm, uniform, gelijk, maakMotor, korter };
  return;
}

/* ---------- de pagina ---------- */
const start = () => {
  if (document.querySelector('.chat-wortel')) return;
  const kies = t => (T[t] ? t : null);
  const taal = kies(window.TAAL) || kies(String(document.documentElement.lang || '').slice(0, 2).toLowerCase()) || 'nl';
  const land = (window.UG && window.UG.land) || null;
  const X = (land === 'es' && SPANJE[taal] ? SPANJE[taal].T : T[taal]);
  const P = window.P || '';
  const UG = window.UG || { tel: '+31 6 48 25 42 39', telLink: 'tel:+31648254239', mail: 'info@solar-specialist.es' };
  const kalm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const el = (tag, klasse, tekst) => {
    const e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (tekst != null) e.textContent = tekst;
    return e;
  };
  /* Links: alleen relatief (via P), tel: of mailto:. Al het andere wordt een lege link. */
  const veiligeLink = href => {
    const h = String(href == null ? '' : href).trim();
    if (/^(tel|mailto):/i.test(h)) return h;
    if (/^[a-z][a-z0-9+.-]*:/i.test(h) || h.startsWith('//')) return '#';
    return h;
  };
  const knopLink = (tekst, href, rand) => {
    const a = el('a', 'knop klein chat-actie' + (rand ? ' rand' : ''), tekst);
    a.href = veiligeLink(href);
    return a;
  };
  const knopTekst = (tekst, klik, rand) => {
    const b = el('button', 'knop klein chat-actie' + (rand ? ' rand' : ''), tekst);
    b.type = 'button';
    b.addEventListener('click', klik);
    return b;
  };
  const acties = lijst => { const d = el('div', 'chat-acties'); lijst.forEach(x => d.appendChild(x)); return d; };
  const alinea = (tekst, klasse) => el('p', klasse || 'chat-tekst', tekst);
  const ICON = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 11.5a8.5 8.5 0 0 1-12.2 7.6L3 21l1.9-5.4A8.5 8.5 0 1 1 21 11.5z"/></svg>';
  const KRUIS = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  /* opbouw */
  const wortel = el('div', 'chat-wortel');
  const knop = el('button', 'chat-knop'); knop.type = 'button';
  knop.innerHTML = ICON; // vaste, eigen SVG, geen gebruikersdata
  knop.setAttribute('aria-label', X.open);
  knop.setAttribute('aria-haspopup', 'dialog');
  knop.setAttribute('aria-expanded', 'false');

  const paneel = el('div', 'chat-paneel');
  paneel.setAttribute('role', 'dialog');
  paneel.setAttribute('aria-labelledby', 'chat-titel');
  paneel.hidden = true;

  const kop = el('div', 'chat-kop');
  const kopTekst = el('div', 'chat-koptekst');
  const titel = el('h2', 'chat-titel', X.titel); titel.id = 'chat-titel';
  kopTekst.appendChild(titel); kopTekst.appendChild(el('p', 'chat-sub', X.sub));
  const sluit = el('button', 'chat-sluit'); sluit.type = 'button';
  sluit.innerHTML = KRUIS; sluit.setAttribute('aria-label', X.sluit);
  kop.appendChild(kopTekst); kop.appendChild(sluit);

  const berichten = el('div', 'chat-berichten');
  berichten.setAttribute('aria-live', 'polite');
  berichten.setAttribute('aria-relevant', 'additions');

  const invoerForm = el('form', 'chat-invoer');
  const invoerLabel = el('label', 'veld chat-invoerveld');
  const labelTekst = el('span', 'chat-sr', X.label);
  const invoer = el('input'); invoer.type = 'text'; invoer.id = 'chat-invoer'; invoer.name = 'vraag';
  invoer.placeholder = X.plaats; invoer.maxLength = 500; invoer.autocomplete = 'off';
  invoerLabel.appendChild(labelTekst); invoerLabel.appendChild(invoer);
  const stuur = el('button', 'knop chat-stuur', X.stuur); stuur.type = 'submit';
  invoerForm.appendChild(invoerLabel); invoerForm.appendChild(stuur);

  const voet = el('p', 'chat-voet', X.voet);
  [kop, berichten, invoerForm, voet].forEach(n => paneel.appendChild(n));
  wortel.appendChild(knop); wortel.appendChild(paneel);
  document.body.appendChild(wortel);

  /* kennis laden (pas bij de eerste vraag), met P als voorvoegsel */
  const laadScript = (naam, sleutel, object) => {
    let belofte = null;
    const klaar = () => (Array.isArray(window[sleutel]) || (object && window[sleutel] && typeof window[sleutel] === 'object'));
    const leeg = object ? null : [];
    return () => {
      if (klaar()) return Promise.resolve(window[sleutel]);
      if (!belofte) {
        belofte = new Promise(res => {
          const s = document.createElement('script');
          s.src = P + 'assets/' + naam;
          s.onload = () => res(klaar() ? window[sleutel] : leeg);
          s.onerror = () => { belofte = null; res(leeg); };
          document.head.appendChild(s);
        });
      }
      return belofte;
    };
  };
  const laadKennis = laadScript('chatkennis.js', 'KENNIS');
  const laadZoek = laadScript('zoekindex.js', 'ZOEK');
  const laadSecties = laadScript('chatsecties.js', 'SECTIES', true);
  let motor = null;

  /* berichten */
  let laatsteVraag = '';
  let chipsBlok = null, begonnen = false, keten = Promise.resolve(), nieuweChips = null;
  const naarOnder = () => { berichten.scrollTop = berichten.scrollHeight; };
  const voegToe = (klasse, kinderen) => {
    const b = el('div', 'chat-bericht ' + klasse);
    kinderen.forEach(k => b.appendChild(k));
    berichten.appendChild(b); naarOnder();
    return b;
  };
  const bezoeker = tekst => { voegToe('chat-bezoeker', [el('p', 'chat-tekst', tekst)]); };
  const typen = () => {
    const d = el('div', 'chat-bericht chat-site chat-typen');
    d.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 3; i++) d.appendChild(el('i', 'chat-punt'));
    berichten.appendChild(d); naarOnder();
    return d;
  };
  const weesChips = () => { if (chipsBlok) { chipsBlok.remove(); chipsBlok = null; } };
  const pauze = ms => new Promise(r => setTimeout(r, ms));

  const belKnop = () => knopLink(X.belNu + ' ' + UG.tel, UG.telLink, true);

  const formulier = () => {
    const f = el('form', 'chat-form');
    const veld = (naam, tekst, soort, waarde) => {
      const l = el('label', 'veld'); l.appendChild(document.createTextNode(tekst));
      let i;
      if (soort === 'textarea') { i = el('textarea'); i.rows = 3; } else { i = el('input'); i.type = 'text'; }
      i.name = naam; i.required = true; i.maxLength = 500;
      if (waarde) i.value = waarde;
      l.appendChild(i); f.appendChild(l);
      return i;
    };
    const nm = veld('naam', X.naam, 'input'); nm.autocomplete = 'name';
    const ct = veld('contact', X.contact, 'input'); ct.autocomplete = 'off';
    veld('vraag', X.vraag, 'textarea', laatsteVraag);
    f.appendChild(el('button', 'knop chat-verstuur', X.verstuurForm)).type = 'submit';
    f.addEventListener('submit', e => {
      e.preventDefault();
      [...f.elements].forEach(x => { x.disabled = true; });
      beurt(async () => ({ tekst: [X.bedankt], acties: [{ t: X.belNu + ' ' + UG.tel, href: UG.telLink, rand: true }] }));
    });
    f._eerste = nm;
    return f;
  };

  /* een plan van de motor omzetten in knopen. Alle tekst gaat via textContent. */
  const bouw = plan => {
    const k = [];
    (plan.tekst || []).forEach((t, i) => {
      const klein = t && typeof t === 'object';
      k.push(alinea(klein ? t.t : t, klein && t.klein ? 'chat-tekst chat-klein' : (plan.gevaar && i === 0 ? 'chat-tekst chat-gevaar' : undefined)));
    });
    if (plan.soort === 'mens') {
      k.push(acties([knopLink(X.formKnop, P + 'contact.html')]));
      k.push(alinea(X.zelfBellen, 'chat-tekst chat-klein'));
      k.push(acties([belKnop()]));
    }
    if (plan.acties && plan.acties.length) {
      k.push(acties(plan.acties.map(a => (a.vraag ? knopTekst(a.t, () => vraagGesteld(a.t), a.rand) : knopLink(a.t, a.href, a.rand)))));
    }
    if (plan.chips && plan.chips.length) {
      const c = el('div', 'chips chat-chips');
      plan.chips.forEach(t => {
        const b = el('button', 'chip chat-chip', t); b.type = 'button';
        b.addEventListener('click', () => vraagGesteld(t));
        c.appendChild(b);
      });
      k.push(c);
      nieuweChips = c;
    }
    return k;
  };

  /* Een bot-beurt: eerst even "aan het typen" (500 tot 1100 ms naar de lengte van het antwoord; kort bij verminderde beweging),
     dan het antwoord. maak() geeft een plan, of een belofte daarvan. */
  const beurt = maak => {
    keten = keten.then(async () => {
      const d = typen();
      const t0 = Date.now();
      let plan;
      try { plan = await maak(); } catch (e) { plan = null; }
      if (!plan) plan = { soort: 'onbekend', tekst: [X.onbekend], acties: [{ t: X.belZelf, href: UG.telLink, rand: true }] };  /* geen onbekend zonder uitweg: bellen kan altijd */
      nieuweChips = null;
      const knopen = bouw(plan);
      const lengte = (plan.tekst || []).reduce((a, t) => a + String(t && t.t != null ? t.t : t).length, 0);
      const duur = kalm ? 150 : Math.min(1100, Math.max(500, 450 + lengte * 3));
      await pauze(Math.max(0, duur - (Date.now() - t0)));
      d.remove();
      const b = voegToe('chat-site' + (plan.soort === 'mens' ? ' chat-breed' : ''), knopen);
      if (nieuweChips) chipsBlok = nieuweChips;
      if (plan.soort === 'mens') { const f = b.querySelector('form'); if (f && f._eerste) f._eerste.focus(); }
    });
    return keten;
  };

  const vraagGesteld = tekst => {
    weesChips();
    bezoeker(tekst);
    return beurt(async () => {
      if (!motor) motor = maakMotor({ taal, land, kennis: await laadKennis(), laadZoek, laadSecties, P, UG });
      const plan = await motor.vraag(tekst);
      if (!plan || !plan.terugvraag) laatsteVraag = tekst; // een "ja" op "zal ik u laten bellen?" is zelf geen vraag
      return plan;
    });
  };

  const begin = () => {
    begonnen = true;
    beurt(async () => ({ soort: 'groet', tekst: [X.hallo], chips: ['afspraak', 'storing', 'showroom', 'mens'].map(k => X.chips[k]).filter(Boolean) }));
  };

  /* openen en sluiten */
  let open = false;
  const zet = aan => {
    open = aan;
    paneel.hidden = !aan;
    wortel.classList.toggle('chat-open', aan);
    knop.setAttribute('aria-expanded', String(aan));
    if (aan) {
      plaats();
      if (!begonnen) begin();
      invoer.focus();
      naarOnder();
    } else {
      setTimeout(() => knop.focus(), 0);
    }
  };
  knop.addEventListener('click', () => zet(!open));
  sluit.addEventListener('click', () => zet(false));
  document.addEventListener('keydown', e => {
    if (!open) return;
    if (e.key === 'Escape') { zet(false); return; }
    if (e.key === 'Tab') {
      const f = [...paneel.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled])')].filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const eerste = f[0], laatste = f[f.length - 1];
      if (e.shiftKey && document.activeElement === eerste) { e.preventDefault(); laatste.focus(); }
      else if (!e.shiftKey && document.activeElement === laatste) { e.preventDefault(); eerste.focus(); }
    }
  });
  invoerForm.addEventListener('submit', e => {
    e.preventDefault();
    const t = invoer.value.trim();
    if (!t) return;
    invoer.value = '';
    vraagGesteld(t);
  });

  /* boven de mobiele balk blijven, wat de hoogte ervan ook is */
  function plaats() {
    const b = document.querySelector('.balk');
    const h = b && getComputedStyle(b).display !== 'none' ? b.offsetHeight : 0;
    wortel.style.setProperty('--chat-onder', h + 'px');
  }
  window.addEventListener('resize', plaats);
  window.addEventListener('orientationchange', plaats);
  window.addEventListener('load', plaats);
  plaats();
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();
})();
