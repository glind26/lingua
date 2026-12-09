/* Original extended graded-reader library for Lingua. */
(function(){
  const raw = [
  {
    "id": "fr6",
    "lang": "fr",
    "title": "Le café de la gare",
    "subtitle": "The station café",
    "level": "A1",
    "band": "Beginner",
    "emoji": "☕",
    "color": "#e8e5d9",
    "desc": "Une rencontre inattendue dans un petit café",
    "sourceSentences": [
      {
        "text": "Élise arrive à la gare un peu avant huit heures.",
        "translation": "Élise arrives at the station a little before eight."
      },
      {
        "text": "Son train a vingt minutes de retard, alors elle cherche un endroit où s'asseoir.",
        "translation": "Her train is twenty minutes late, so she looks for somewhere to sit."
      },
      {
        "text": "Elle découvre un petit café près de la grande fenêtre.",
        "translation": "She discovers a small café near the large window."
      },
      {
        "text": "À l'intérieur, il fait chaud et une vieille chanson passe à la radio.",
        "translation": "Inside, it is warm and an old song is playing on the radio."
      },
      {
        "text": "Élise commande un café au lait et un croissant.",
        "translation": "Élise orders a coffee with milk and a croissant."
      },
      {
        "text": "Un homme à la table voisine lui demande si la chaise est libre.",
        "translation": "A man at the next table asks her if the chair is free."
      },
      {
        "text": "Ils commencent à parler de leurs voyages et de la ville.",
        "translation": "They start talking about their travels and the city."
      },
      {
        "text": "Quand son train arrive enfin, Élise quitte le café avec le sourire.",
        "translation": "When her train finally arrives, Élise leaves the café with a smile."
      }
    ]
  },
  {
    "id": "fr7",
    "lang": "fr",
    "title": "Une journée sans téléphone",
    "subtitle": "A day without a phone",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "📵",
    "color": "#e8e5d9",
    "desc": "Une petite expérience qui change une journée",
    "sourceSentences": [
      {
        "text": "Thomas se réveille et cherche son téléphone sur la table de nuit.",
        "translation": "Thomas wakes up and looks for his phone on the bedside table."
      },
      {
        "text": "Il se rappelle qu'il a décidé de passer toute la journée sans écran.",
        "translation": "He remembers that he decided to spend the whole day without a screen."
      },
      {
        "text": "Au début, il ne sait pas quoi faire pendant son petit-déjeuner.",
        "translation": "At first, he does not know what to do during breakfast."
      },
      {
        "text": "Il ouvre la fenêtre, écoute les oiseaux et remarque le soleil sur les toits.",
        "translation": "He opens the window, listens to the birds, and notices the sun on the rooftops."
      },
      {
        "text": "Plus tard, il va au marché à pied au lieu de commander ses courses en ligne.",
        "translation": "Later, he walks to the market instead of ordering his groceries online."
      },
      {
        "text": "Il rencontre une ancienne collègue et ils déjeunent ensemble dans un parc.",
        "translation": "He meets a former colleague and they have lunch together in a park."
      },
      {
        "text": "Sans notifications, Thomas prend son temps et profite davantage de chaque moment.",
        "translation": "Without notifications, Thomas takes his time and enjoys each moment more."
      },
      {
        "text": "Le soir, il rallume son téléphone, mais il se demande s'il en a vraiment besoin aussi souvent.",
        "translation": "In the evening, he turns his phone back on, but wonders whether he really needs it so often."
      }
    ]
  },
  {
    "id": "fr8",
    "lang": "fr",
    "title": "Le dernier bus",
    "subtitle": "The last bus",
    "level": "B1",
    "band": "Intermediate",
    "emoji": "🚌",
    "color": "#e8e5d9",
    "desc": "Deux inconnus s'entraident pendant une soirée difficile",
    "sourceSentences": [
      {
        "text": "La pluie tombait depuis des heures lorsque Nadia est sortie du cinéma.",
        "translation": "Rain had been falling for hours when Nadia left the cinema."
      },
      {
        "text": "Elle a couru jusqu'à l'arrêt, mais le dernier bus venait de partir.",
        "translation": "She ran to the stop, but the last bus had just left."
      },
      {
        "text": "Son téléphone n'avait presque plus de batterie et elle ne connaissait pas bien le quartier.",
        "translation": "Her phone had almost no battery left and she did not know the neighborhood well."
      },
      {
        "text": "Un étudiant qui attendait sous l'abri lui a proposé de partager son parapluie.",
        "translation": "A student waiting under the shelter offered to share his umbrella."
      },
      {
        "text": "Il lui a expliqué qu'un autre arrêt, à dix minutes à pied, était encore desservi.",
        "translation": "He explained that another stop, a ten-minute walk away, was still being served."
      },
      {
        "text": "En chemin, ils ont découvert qu'ils étudiaient dans la même université, mais dans des départements différents.",
        "translation": "On the way, they discovered that they studied at the same university, but in different departments."
      },
      {
        "text": "Ils ont atteint l'arrêt juste avant l'arrivée du bus et ont continué leur conversation pendant le trajet.",
        "translation": "They reached the stop just before the bus arrived and continued their conversation during the ride."
      },
      {
        "text": "Nadia est descendue avec un numéro de téléphone et l'impression que cette soirée n'était finalement pas perdue.",
        "translation": "Nadia got off with a phone number and the feeling that the evening had not been wasted after all."
      }
    ]
  },
  {
    "id": "fr9",
    "lang": "fr",
    "title": "La maison au bord du lac",
    "subtitle": "The house by the lake",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🏡",
    "color": "#e8e5d9",
    "desc": "Une famille rénove une vieille maison",
    "sourceSentences": [
      {
        "text": "Après plusieurs années en ville, la famille Moreau a acheté une petite maison au bord d'un lac.",
        "translation": "After several years in the city, the Moreau family bought a small house by a lake."
      },
      {
        "text": "Le bâtiment était ancien et certaines fenêtres ne fermaient plus correctement.",
        "translation": "The building was old and some windows no longer closed properly."
      },
      {
        "text": "Chaque samedi, ils apportaient des outils et travaillaient pièce par pièce.",
        "translation": "Every Saturday, they brought tools and worked room by room."
      },
      {
        "text": "Leur fille Camille préférait s'occuper du jardin, même si les mauvaises herbes étaient partout.",
        "translation": "Their daughter Camille preferred taking care of the garden, even though weeds were everywhere."
      },
      {
        "text": "Un voisin leur a montré comment réparer le vieux ponton sans abîmer le bois.",
        "translation": "A neighbor showed them how to repair the old dock without damaging the wood."
      },
      {
        "text": "Au début de l'été, les murs étaient repeints et le toit ne laissait plus passer la pluie.",
        "translation": "By the beginning of summer, the walls had been repainted and the roof no longer let rain through."
      },
      {
        "text": "Ils ont organisé un dîner dehors pour remercier les personnes qui les avaient aidés.",
        "translation": "They organized an outdoor dinner to thank the people who had helped them."
      },
      {
        "text": "En regardant le soleil se coucher sur l'eau, Camille a compris pourquoi ses parents avaient choisi cet endroit.",
        "translation": "Watching the sun set over the water, Camille understood why her parents had chosen this place."
      }
    ]
  },
  {
    "id": "de6",
    "lang": "de",
    "title": "Der verpasste Zug",
    "subtitle": "The missed train",
    "level": "A1",
    "band": "Beginner",
    "emoji": "🚆",
    "color": "#e8e5d9",
    "desc": "Ein kleiner Umweg wird zu einem schönen Nachmittag",
    "sourceSentences": [
      {
        "text": "Mila kommt am Bahnhof an und sieht auf die große Uhr.",
        "translation": "Mila arrives at the station and looks at the big clock."
      },
      {
        "text": "Ihr Zug fährt in drei Minuten ab.",
        "translation": "Her train leaves in three minutes."
      },
      {
        "text": "Sie läuft schnell zum Gleis, aber die Türen sind schon geschlossen.",
        "translation": "She runs quickly to the platform, but the doors are already closed."
      },
      {
        "text": "Zuerst ist sie sehr enttäuscht und setzt sich auf eine Bank.",
        "translation": "At first she is very disappointed and sits on a bench."
      },
      {
        "text": "Neben ihr sitzt ein älterer Mann mit einem kleinen Hund.",
        "translation": "An older man with a small dog is sitting next to her."
      },
      {
        "text": "Er erzählt ihr von einem schönen Park in der Nähe.",
        "translation": "He tells her about a beautiful park nearby."
      },
      {
        "text": "Mila kauft einen Tee und geht langsam durch den Park.",
        "translation": "Mila buys a tea and walks slowly through the park."
      },
      {
        "text": "Als sie später den nächsten Zug nimmt, ist sie viel entspannter.",
        "translation": "When she takes the next train later, she is much more relaxed."
      }
    ]
  },
  {
    "id": "de7",
    "lang": "de",
    "title": "Ein Zimmer für Gäste",
    "subtitle": "A room for guests",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🛏️",
    "color": "#e8e5d9",
    "desc": "Vorbereitungen für einen Besuch am Wochenende",
    "sourceSentences": [
      {
        "text": "Am Freitag bekommt Jonas eine Nachricht von seiner Cousine.",
        "translation": "On Friday, Jonas gets a message from his cousin."
      },
      {
        "text": "Sie möchte am Wochenende zu Besuch kommen und zwei Nächte bleiben.",
        "translation": "She wants to visit for the weekend and stay for two nights."
      },
      {
        "text": "Jonas merkt sofort, dass das Gästezimmer noch voller Kartons ist.",
        "translation": "Jonas immediately realizes that the guest room is still full of boxes."
      },
      {
        "text": "Nach der Arbeit räumt er das Zimmer auf und bringt die Kartons in den Keller.",
        "translation": "After work, he tidies the room and takes the boxes to the basement."
      },
      {
        "text": "Er legt frische Bettwäsche auf das Bett und stellt eine kleine Lampe auf den Tisch.",
        "translation": "He puts fresh sheets on the bed and places a small lamp on the table."
      },
      {
        "text": "Am Samstag holt er seine Cousine vom Bahnhof ab.",
        "translation": "On Saturday, he picks his cousin up from the station."
      },
      {
        "text": "Sie kochen zusammen, erzählen Geschichten und planen einen Ausflug für den nächsten Tag.",
        "translation": "They cook together, tell stories, and plan an outing for the next day."
      },
      {
        "text": "Am Sonntag sagt seine Cousine, dass sie sich bei ihm wie zu Hause gefühlt hat.",
        "translation": "On Sunday, his cousin says that she felt at home with him."
      }
    ]
  },
  {
    "id": "de8",
    "lang": "de",
    "title": "Der neue Kollege",
    "subtitle": "The new colleague",
    "level": "B1",
    "band": "Intermediate",
    "emoji": "💼",
    "color": "#e8e5d9",
    "desc": "Ein Team lernt, besser zusammenzuarbeiten",
    "sourceSentences": [
      {
        "text": "Als Daniel seine neue Stelle antrat, kannte er im Büro noch niemanden.",
        "translation": "When Daniel started his new job, he did not know anyone in the office yet."
      },
      {
        "text": "Die ersten Tage waren anstrengend, weil jedes Team seine eigenen Abläufe hatte.",
        "translation": "The first few days were tiring because each team had its own procedures."
      },
      {
        "text": "Besonders schwierig fand er die wöchentlichen Besprechungen, in denen alle gleichzeitig sprechen wollten.",
        "translation": "He found the weekly meetings particularly difficult, where everyone wanted to speak at once."
      },
      {
        "text": "Eines Morgens schlug seine Kollegin Lara vor, die Aufgaben vor dem Gespräch schriftlich zu sammeln.",
        "translation": "One morning, his colleague Lara suggested collecting the tasks in writing before the meeting."
      },
      {
        "text": "Dadurch konnten sich alle besser vorbereiten und die Diskussion blieb kürzer.",
        "translation": "As a result, everyone could prepare better and the discussion stayed shorter."
      },
      {
        "text": "Daniel begann außerdem, nachzufragen, wenn ihm eine Entscheidung unklar war.",
        "translation": "Daniel also began asking questions whenever a decision was unclear to him."
      },
      {
        "text": "Nach einigen Wochen bemerkte das Team, dass weniger Fehler gemacht wurden und Projekte schneller vorankamen.",
        "translation": "After a few weeks, the team noticed that fewer mistakes were being made and projects were moving forward faster."
      },
      {
        "text": "Daniel verstand, dass gute Zusammenarbeit nicht von großen Ideen, sondern oft von kleinen Gewohnheiten abhängt.",
        "translation": "Daniel understood that good teamwork depends not on big ideas, but often on small habits."
      }
    ]
  },
  {
    "id": "de9",
    "lang": "de",
    "title": "Ein Wochenende in den Bergen",
    "subtitle": "A weekend in the mountains",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "⛰️",
    "color": "#e8e5d9",
    "desc": "Freunde planen eine Wanderung und müssen flexibel bleiben",
    "sourceSentences": [
      {
        "text": "Vier Freunde planen seit Wochen eine Wanderung in den Bergen.",
        "translation": "Four friends have been planning a hike in the mountains for weeks."
      },
      {
        "text": "Am Samstagmorgen ist der Himmel jedoch dunkel und der Wetterbericht meldet starken Wind.",
        "translation": "On Saturday morning, however, the sky is dark and the forecast reports strong wind."
      },
      {
        "text": "Sie treffen sich trotzdem am Parkplatz und prüfen gemeinsam die Karte.",
        "translation": "They meet at the parking lot anyway and check the map together."
      },
      {
        "text": "Eine kürzere Route führt durch den Wald und bleibt unterhalb der höchsten Gipfel.",
        "translation": "A shorter route goes through the forest and stays below the highest peaks."
      },
      {
        "text": "Sie entscheiden sich für diesen Weg, weil Sicherheit wichtiger ist als der ursprüngliche Plan.",
        "translation": "They choose this route because safety is more important than the original plan."
      },
      {
        "text": "Unterwegs machen sie eine Pause an einem Bach und teilen ihre belegten Brote.",
        "translation": "Along the way, they take a break by a stream and share their sandwiches."
      },
      {
        "text": "Am Nachmittag klart der Himmel auf, aber niemand bereut die vorsichtige Entscheidung.",
        "translation": "In the afternoon the sky clears, but nobody regrets the cautious decision."
      },
      {
        "text": "Auf der Rückfahrt sind sie müde und zufrieden und wollen bald wiederkommen.",
        "translation": "On the drive back, they are tired and happy and want to return soon."
      }
    ]
  },
  {
    "id": "it6",
    "lang": "it",
    "title": "La borsa dimenticata",
    "subtitle": "The forgotten bag",
    "level": "A1",
    "band": "Beginner",
    "emoji": "👜",
    "color": "#e8e5d9",
    "desc": "Una piccola sorpresa alla fermata dell'autobus",
    "sourceSentences": [
      {
        "text": "Giulia aspetta l'autobus davanti alla biblioteca.",
        "translation": "Giulia waits for the bus in front of the library."
      },
      {
        "text": "Quando arriva, sale in fretta e trova un posto vicino al finestrino.",
        "translation": "When it arrives, she gets on quickly and finds a seat by the window."
      },
      {
        "text": "Dopo dieci minuti, vede una borsa nera sul sedile accanto.",
        "translation": "After ten minutes, she sees a black bag on the seat next to her."
      },
      {
        "text": "Chiede agli altri passeggeri se la borsa appartiene a qualcuno.",
        "translation": "She asks the other passengers whether the bag belongs to anyone."
      },
      {
        "text": "Nessuno risponde, così avvisa l'autista alla prossima fermata.",
        "translation": "Nobody answers, so she tells the driver at the next stop."
      },
      {
        "text": "L'autista mette la borsa al sicuro e chiama il deposito degli autobus.",
        "translation": "The driver puts the bag somewhere safe and calls the bus depot."
      },
      {
        "text": "Più tardi, una signora telefona per cercare la sua borsa.",
        "translation": "Later, a woman calls to look for her bag."
      },
      {
        "text": "Giulia è contenta di aver aiutato qualcuno durante il viaggio.",
        "translation": "Giulia is happy to have helped someone during the trip."
      }
    ]
  },
  {
    "id": "it7",
    "lang": "it",
    "title": "Il pranzo della domenica",
    "subtitle": "Sunday lunch",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🍝",
    "color": "#e8e5d9",
    "desc": "Una famiglia prepara un pranzo speciale",
    "sourceSentences": [
      {
        "text": "La domenica mattina, la famiglia Rossi si riunisce nella cucina della nonna.",
        "translation": "On Sunday morning, the Rossi family gathers in their grandmother's kitchen."
      },
      {
        "text": "Ognuno porta qualcosa: pane fresco, verdure, formaggio o un dolce.",
        "translation": "Everyone brings something: fresh bread, vegetables, cheese, or a dessert."
      },
      {
        "text": "La nonna prepara la pasta mentre i nipoti apparecchiano la tavola.",
        "translation": "Grandmother prepares the pasta while the grandchildren set the table."
      },
      {
        "text": "Il fratello maggiore taglia i pomodori e racconta una storia divertente del lavoro.",
        "translation": "The older brother cuts the tomatoes and tells a funny story from work."
      },
      {
        "text": "Per un momento, tutti parlano insieme e la cucina diventa rumorosa.",
        "translation": "For a moment, everyone talks at once and the kitchen becomes noisy."
      },
      {
        "text": "Quando il pranzo è pronto, la famiglia si siede e finalmente rallenta.",
        "translation": "When lunch is ready, the family sits down and finally slows down."
      },
      {
        "text": "Dopo il dolce, guardano alcune vecchie fotografie e ricordano le vacanze passate.",
        "translation": "After dessert, they look at some old photographs and remember past holidays."
      },
      {
        "text": "Nessuno ha fretta di andare via, perché stare insieme è la parte più importante della giornata.",
        "translation": "Nobody is in a hurry to leave, because being together is the most important part of the day."
      }
    ]
  },
  {
    "id": "it8",
    "lang": "it",
    "title": "Una città da scoprire",
    "subtitle": "A city to discover",
    "level": "B1",
    "band": "Intermediate",
    "emoji": "🚲",
    "color": "#e8e5d9",
    "desc": "Una viaggiatrice cambia programma e trova un luogo speciale",
    "sourceSentences": [
      {
        "text": "Quando Sofia è arrivata a Bologna, aveva già preparato un itinerario molto preciso.",
        "translation": "When Sofia arrived in Bologna, she had already prepared a very detailed itinerary."
      },
      {
        "text": "Voleva visitare i musei più famosi e fotografare ogni piazza del centro.",
        "translation": "She wanted to visit the most famous museums and photograph every square in the center."
      },
      {
        "text": "Dopo una mattinata intensa, però, si è accorta di essere stanca e di non aver parlato con nessuno del posto.",
        "translation": "After an intense morning, however, she realized she was tired and had not spoken to anyone local."
      },
      {
        "text": "È entrata in una piccola libreria e ha chiesto alla proprietaria dove andasse la gente del quartiere nel tempo libero.",
        "translation": "She went into a small bookshop and asked the owner where people in the neighborhood went in their free time."
      },
      {
        "text": "La donna le ha consigliato un mercato coperto e una passeggiata lungo i portici meno conosciuti.",
        "translation": "The woman recommended a covered market and a walk along the less familiar arcades."
      },
      {
        "text": "Sofia ha seguito il consiglio e ha assaggiato un piatto che non aveva mai sentito nominare.",
        "translation": "Sofia followed the advice and tried a dish she had never heard of."
      },
      {
        "text": "Nel pomeriggio ha lasciato la mappa nello zaino e ha esplorato le strade senza una meta precisa.",
        "translation": "In the afternoon, she left the map in her backpack and explored the streets without a specific destination."
      },
      {
        "text": "È tornata in albergo con meno fotografie del previsto, ma con molti più ricordi personali.",
        "translation": "She returned to the hotel with fewer photographs than expected, but with many more personal memories."
      }
    ]
  },
  {
    "id": "it9",
    "lang": "it",
    "title": "La piccola libreria",
    "subtitle": "The little bookshop",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "📖",
    "color": "#e8e5d9",
    "desc": "Un negozio indipendente trova un nuovo modo per incontrare i lettori",
    "sourceSentences": [
      {
        "text": "Nel quartiere di Marco c'è una libreria indipendente che esiste da più di trent'anni.",
        "translation": "In Marco's neighborhood there is an independent bookshop that has existed for more than thirty years."
      },
      {
        "text": "Negli ultimi tempi, però, entrano sempre meno clienti.",
        "translation": "Recently, however, fewer and fewer customers have been coming in."
      },
      {
        "text": "La proprietaria decide di organizzare una serata di lettura ogni giovedì.",
        "translation": "The owner decides to organize a reading evening every Thursday."
      },
      {
        "text": "All'inizio partecipano soltanto tre persone, ma la settimana successiva ne arrivano altre cinque.",
        "translation": "At first only three people take part, but the following week five more arrive."
      },
      {
        "text": "I partecipanti portano libri che amano e spiegano perché li consigliano agli altri.",
        "translation": "The participants bring books they love and explain why they recommend them to others."
      },
      {
        "text": "Poco a poco, il negozio diventa un punto d'incontro per studenti, genitori e pensionati.",
        "translation": "Little by little, the shop becomes a meeting place for students, parents, and retirees."
      },
      {
        "text": "La proprietaria non guadagna molto di più, ma vede di nuovo persone parlare di libri con entusiasmo.",
        "translation": "The owner does not earn much more, but she once again sees people talking about books enthusiastically."
      },
      {
        "text": "Per lei, questo è un buon motivo per continuare.",
        "translation": "For her, that is a good reason to continue."
      }
    ]
  },
  {
    "id": "es6",
    "lang": "es",
    "title": "La llave perdida",
    "subtitle": "The lost key",
    "level": "A1",
    "band": "Beginner",
    "emoji": "🔑",
    "color": "#e8e5d9",
    "desc": "Una vecina ayuda a resolver un pequeño problema",
    "sourceSentences": [
      {
        "text": "Lucía llega a casa después de hacer la compra.",
        "translation": "Lucía gets home after doing the shopping."
      },
      {
        "text": "Busca las llaves en su bolso, pero no las encuentra.",
        "translation": "She looks for her keys in her bag, but cannot find them."
      },
      {
        "text": "Mira en los bolsillos y vuelve a revisar las bolsas del supermercado.",
        "translation": "She checks her pockets and looks through the grocery bags again."
      },
      {
        "text": "Su vecino Andrés sale al pasillo y le pregunta qué ocurre.",
        "translation": "Her neighbor Andrés comes into the hallway and asks what is happening."
      },
      {
        "text": "Los dos bajan por las escaleras y miran cerca de la entrada del edificio.",
        "translation": "The two go downstairs and look near the building entrance."
      },
      {
        "text": "Andrés encuentra una llave junto a una maceta grande.",
        "translation": "Andrés finds a key next to a large plant pot."
      },
      {
        "text": "Lucía la prueba y la puerta se abre inmediatamente.",
        "translation": "Lucía tries it and the door opens immediately."
      },
      {
        "text": "Ella le da las gracias y promete tener más cuidado la próxima vez.",
        "translation": "She thanks him and promises to be more careful next time."
      }
    ]
  },
  {
    "id": "es7",
    "lang": "es",
    "title": "Un domingo diferente",
    "subtitle": "A different Sunday",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🌳",
    "color": "#e8e5d9",
    "desc": "Un paseo sencillo termina en una nueva amistad",
    "sourceSentences": [
      {
        "text": "El domingo, Mateo decide salir de casa sin hacer ningún plan.",
        "translation": "On Sunday, Mateo decides to leave home without making any plans."
      },
      {
        "text": "Camina hasta un parque que normalmente ve desde el autobús.",
        "translation": "He walks to a park that he usually sees from the bus."
      },
      {
        "text": "Hay familias haciendo picnic, personas corriendo y músicos cerca de la fuente.",
        "translation": "There are families having picnics, people running, and musicians near the fountain."
      },
      {
        "text": "Mateo compra una bebida y se sienta bajo un árbol para descansar.",
        "translation": "Mateo buys a drink and sits under a tree to rest."
      },
      {
        "text": "Una mujer que está dibujando le pregunta si puede mover un poco su mochila.",
        "translation": "A woman who is drawing asks whether he can move his backpack a little."
      },
      {
        "text": "Empiezan a hablar y descubren que a los dos les gusta la fotografía.",
        "translation": "They start talking and discover that they both like photography."
      },
      {
        "text": "Antes de irse, intercambian sus contactos y acuerdan visitar una exposición juntos.",
        "translation": "Before leaving, they exchange contact details and agree to visit an exhibition together."
      },
      {
        "text": "Mateo vuelve a casa pensando que los mejores planes a veces aparecen por casualidad.",
        "translation": "Mateo returns home thinking that the best plans sometimes happen by chance."
      }
    ]
  },
  {
    "id": "es8",
    "lang": "es",
    "title": "El viaje en coche",
    "subtitle": "The road trip",
    "level": "B1",
    "band": "Intermediate",
    "emoji": "🚗",
    "color": "#e8e5d9",
    "desc": "Un viaje largo enseña a una familia a escuchar",
    "sourceSentences": [
      {
        "text": "La familia de Irene llevaba meses hablando de hacer un viaje por la costa.",
        "translation": "Irene's family had been talking for months about taking a trip along the coast."
      },
      {
        "text": "Cuando por fin salieron, todos tenían una idea distinta de cómo debía ser el recorrido.",
        "translation": "When they finally left, everyone had a different idea of what the route should be like."
      },
      {
        "text": "Su padre quería conducir muchas horas para llegar pronto al hotel.",
        "translation": "Her father wanted to drive for many hours to reach the hotel early."
      },
      {
        "text": "Su hermano prefería detenerse en cada pueblo para probar la comida local.",
        "translation": "Her brother preferred stopping in every town to try the local food."
      },
      {
        "text": "Después de una discusión, Irene propuso elegir juntos dos paradas para cada día.",
        "translation": "After an argument, Irene suggested choosing two stops together for each day."
      },
      {
        "text": "La idea funcionó mejor de lo esperado y nadie sintió que tenía que renunciar a todo lo que quería.",
        "translation": "The idea worked better than expected and nobody felt they had to give up everything they wanted."
      },
      {
        "text": "En una de las paradas encontraron una playa pequeña que no aparecía en las guías.",
        "translation": "At one of the stops, they found a small beach that did not appear in the guidebooks."
      },
      {
        "text": "Al regresar, recordaban más las conversaciones y los lugares inesperados que el destino final.",
        "translation": "When they returned, they remembered the conversations and unexpected places more than the final destination."
      }
    ]
  },
  {
    "id": "es9",
    "lang": "es",
    "title": "La clase de cocina",
    "subtitle": "The cooking class",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🥘",
    "color": "#e8e5d9",
    "desc": "Aprender una receta también significa aprender a colaborar",
    "sourceSentences": [
      {
        "text": "Paula se apunta a una clase de cocina porque quiere preparar platos nuevos.",
        "translation": "Paula signs up for a cooking class because she wants to prepare new dishes."
      },
      {
        "text": "El primer día, el profesor organiza a los alumnos en parejas.",
        "translation": "On the first day, the teacher organizes the students into pairs."
      },
      {
        "text": "A Paula le toca trabajar con Miguel, que tiene mucha experiencia en la cocina.",
        "translation": "Paula is paired with Miguel, who has a lot of experience in the kitchen."
      },
      {
        "text": "Al principio, él intenta hacer todo rápidamente y no escucha sus ideas.",
        "translation": "At first, he tries to do everything quickly and does not listen to her ideas."
      },
      {
        "text": "La receta sale mal porque añaden demasiada sal y olvidan preparar la salsa.",
        "translation": "The recipe goes wrong because they add too much salt and forget to prepare the sauce."
      },
      {
        "text": "En la siguiente clase, deciden leer las instrucciones juntos antes de empezar.",
        "translation": "In the next class, they decide to read the instructions together before starting."
      },
      {
        "text": "Esta vez el plato queda perfecto y ambos entienden que trabajar en equipo requiere paciencia.",
        "translation": "This time the dish turns out perfectly and both understand that teamwork requires patience."
      },
      {
        "text": "Al final del curso, Paula ya no tiene miedo de invitar a sus amigos a cenar.",
        "translation": "By the end of the course, Paula is no longer afraid to invite her friends over for dinner."
      }
    ]
  },
  {
    "id": "zh6",
    "lang": "zh",
    "title": "雨天的书店",
    "subtitle": "The Bookshop on a Rainy Day",
    "level": "A1",
    "band": "Beginner",
    "emoji": "🌧️",
    "color": "#e8e5d9",
    "desc": "一场大雨让两个陌生人认识了彼此",
    "sourceSentences": [
      {
        "text": "今天下午，外面突然下起了大雨。",
        "translation": "This afternoon, it suddenly began to rain heavily outside."
      },
      {
        "text": "小林没有带伞，只好走进街角的一家书店。",
        "translation": "Xiaolin had not brought an umbrella, so she had to enter a bookshop on the corner."
      },
      {
        "text": "书店不大，但是很安静，空气里有咖啡的香味。",
        "translation": "The bookshop was small but quiet, and the air smelled of coffee."
      },
      {
        "text": "她找了一本关于旅行的书，坐在窗边慢慢地看。",
        "translation": "She found a book about travel and sat by the window to read slowly."
      },
      {
        "text": "过了一会儿，一个年轻人也走进来躲雨。",
        "translation": "A little later, a young man also came in to escape the rain."
      },
      {
        "text": "他看见她手里的书，就问她是不是喜欢旅行。",
        "translation": "He saw the book in her hands and asked whether she liked traveling."
      },
      {
        "text": "两个人聊了很多地方，还交换了自己最喜欢的城市。",
        "translation": "The two talked about many places and shared their favorite cities."
      },
      {
        "text": "雨停以后，他们一起走到地铁站，约好下次再见。",
        "translation": "After the rain stopped, they walked to the subway station together and agreed to meet again."
      }
    ]
  },
  {
    "id": "zh7",
    "lang": "zh",
    "title": "第一次做饭",
    "subtitle": "Cooking for the First Time",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🥟",
    "color": "#e8e5d9",
    "desc": "一个人学习做一道家乡菜",
    "sourceSentences": [
      {
        "text": "周六早上，安娜决定自己做一道中国菜。",
        "translation": "On Saturday morning, Anna decided to cook a Chinese dish by herself."
      },
      {
        "text": "她给朋友打电话，请朋友推荐一道简单的家常菜。",
        "translation": "She called a friend and asked for a recommendation for a simple home-style dish."
      },
      {
        "text": "朋友建议她做西红柿炒鸡蛋，因为材料很容易买到。",
        "translation": "Her friend suggested tomato and egg stir-fry because the ingredients were easy to find."
      },
      {
        "text": "安娜先去市场买了西红柿、鸡蛋和一点葱。",
        "translation": "Anna first went to the market and bought tomatoes, eggs, and some scallions."
      },
      {
        "text": "回家以后，她认真地看了两遍食谱，然后开始切菜。",
        "translation": "After returning home, she carefully read the recipe twice and then started cutting the vegetables."
      },
      {
        "text": "第一次炒鸡蛋的时候，火太大了，所以鸡蛋有一点糊。",
        "translation": "The first time she fried the eggs, the heat was too high, so they burned a little."
      },
      {
        "text": "她没有放弃，调整了火力，又试了一次。",
        "translation": "She did not give up, adjusted the heat, and tried again."
      },
      {
        "text": "最后，她把菜端到桌上，虽然不完美，但是觉得非常开心。",
        "translation": "Finally, she brought the dish to the table; although it was not perfect, she felt very happy."
      }
    ]
  },
  {
    "id": "zh8",
    "lang": "zh",
    "title": "城市里的小公园",
    "subtitle": "A Small Park in the City",
    "level": "B1",
    "band": "Intermediate",
    "emoji": "🌳",
    "color": "#e8e5d9",
    "desc": "居民一起保护附近的绿色空间",
    "sourceSentences": [
      {
        "text": "这座城市越来越繁忙，附近的空地也慢慢变成了停车场。",
        "translation": "The city was becoming busier, and nearby open spaces were gradually turning into parking lots."
      },
      {
        "text": "住在这个街区的居民担心孩子们没有安全的地方玩耍。",
        "translation": "Residents of the neighborhood worried that children had no safe place to play."
      },
      {
        "text": "于是，几位邻居发起了一项计划，希望把一块旧场地改造成公园。",
        "translation": "So several neighbors started a project hoping to turn an old lot into a park."
      },
      {
        "text": "他们先收集意见，再向市政府提交了详细的设计方案。",
        "translation": "They first collected opinions and then submitted a detailed design proposal to the city government."
      },
      {
        "text": "有人负责联系园艺专家，也有人组织周末的清理活动。",
        "translation": "Some people contacted gardening experts, while others organized weekend cleanup events."
      },
      {
        "text": "虽然过程中遇到了预算和时间的问题，大家还是继续合作。",
        "translation": "Although they encountered budget and scheduling problems, everyone continued working together."
      },
      {
        "text": "几个月后，新的树木、长椅和小花园终于出现在街区里。",
        "translation": "A few months later, new trees, benches, and a small garden finally appeared in the neighborhood."
      },
      {
        "text": "居民发现，公园不仅让环境更好，也让彼此之间的关系更亲近。",
        "translation": "Residents discovered that the park not only improved the environment but also brought people closer together."
      }
    ]
  },
  {
    "id": "zh9",
    "lang": "zh",
    "title": "一次重要的面试",
    "subtitle": "An Important Interview",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🧑‍💼",
    "color": "#e8e5d9",
    "desc": "求职者准备面试并学会表达自己的经验",
    "sourceSentences": [
      {
        "text": "李明下周有一个很重要的工作面试。",
        "translation": "Li Ming has a very important job interview next week."
      },
      {
        "text": "他希望得到这份工作，因为它和自己的专业很有关系。",
        "translation": "He hopes to get the job because it is closely related to his field of study."
      },
      {
        "text": "每天晚上，他都会练习回答常见的问题。",
        "translation": "Every evening, he practices answering common questions."
      },
      {
        "text": "他的姐姐提醒他，不要只背答案，还要准备真实的例子。",
        "translation": "His older sister reminds him not just to memorize answers, but to prepare real examples."
      },
      {
        "text": "面试前一天，他把简历、证件和笔记放进一个文件夹。",
        "translation": "The day before the interview, he puts his résumé, identification, and notes into a folder."
      },
      {
        "text": "第二天早上，虽然有一点紧张，他还是准时到达了公司。",
        "translation": "The next morning, although he was a little nervous, he still arrived at the company on time."
      },
      {
        "text": "面试官问他如何解决团队中的问题，他讲了一个以前的经历。",
        "translation": "The interviewer asked how he solved problems within a team, and he described a previous experience."
      },
      {
        "text": "离开办公室时，他不知道结果如何，但觉得自己已经尽了最大的努力。",
        "translation": "When he left the office, he did not know the result, but felt he had done his best."
      }
    ]
  },
  {
    "id": "ja6",
    "lang": "ja",
    "title": "雨の日の喫茶店",
    "subtitle": "The Café on a Rainy Day",
    "level": "A1",
    "band": "Beginner",
    "emoji": "☔",
    "color": "#e8e5d9",
    "desc": "雨宿りをした二人が小さな会話を始める",
    "sourceSentences": [
      {
        "text": "午後から雨が強くなりました。",
        "translation": "The rain became heavy in the afternoon."
      },
      {
        "text": "美咲は傘を持っていなかったので、小さな喫茶店に入りました。",
        "translation": "Misaki did not have an umbrella, so she entered a small café."
      },
      {
        "text": "店の中には古い時計と大きな窓がありました。",
        "translation": "Inside the shop there was an old clock and a large window."
      },
      {
        "text": "彼女は温かい紅茶を注文して、窓の近くに座りました。",
        "translation": "She ordered hot tea and sat near the window."
      },
      {
        "text": "隣の席にいた男性が、窓の外の花について話しかけました。",
        "translation": "A man in the next seat started talking about the flowers outside the window."
      },
      {
        "text": "二人は近くの公園や好きな本について話しました。",
        "translation": "The two talked about a nearby park and their favorite books."
      },
      {
        "text": "しばらくすると、雨が少しずつ弱くなりました。",
        "translation": "After a while, the rain gradually became lighter."
      },
      {
        "text": "美咲は店を出る前に、また会いましょうと言いました。",
        "translation": "Before leaving the café, Misaki said, 'Let's meet again.'"
      }
    ]
  },
  {
    "id": "ja7",
    "lang": "ja",
    "title": "初めての一人旅",
    "subtitle": "My First Solo Trip",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🎒",
    "color": "#e8e5d9",
    "desc": "初めて一人で旅行する人の小さな冒険",
    "sourceSentences": [
      {
        "text": "健太は初めて一人で京都へ旅行することにしました。",
        "translation": "Kenta decided to travel to Kyoto alone for the first time."
      },
      {
        "text": "出発の前に、ホテルと電車の時間を何度も確認しました。",
        "translation": "Before departure, he checked the hotel and train times again and again."
      },
      {
        "text": "京都に着くと、駅の大きさと人の多さに驚きました。",
        "translation": "When he arrived in Kyoto, he was surprised by the size of the station and the number of people."
      },
      {
        "text": "最初は道に迷いましたが、近くの店の人が地図を見せてくれました。",
        "translation": "At first he got lost, but a nearby shopkeeper showed him a map."
      },
      {
        "text": "午後は古いお寺を訪れて、静かな庭をゆっくり歩きました。",
        "translation": "In the afternoon, he visited an old temple and slowly walked through its quiet garden."
      },
      {
        "text": "夜は小さな食堂でうどんを食べました。",
        "translation": "At night, he ate udon at a small restaurant."
      },
      {
        "text": "店の主人は地元の祭りについていろいろ教えてくれました。",
        "translation": "The owner told him many things about a local festival."
      },
      {
        "text": "帰りの電車で、健太は一人でも旅を楽しめると感じました。",
        "translation": "On the train home, Kenta felt that he could enjoy traveling even by himself."
      }
    ]
  },
  {
    "id": "ja8",
    "lang": "ja",
    "title": "町の図書館",
    "subtitle": "The Town Library",
    "level": "B1",
    "band": "Intermediate",
    "emoji": "📚",
    "color": "#e8e5d9",
    "desc": "古い図書館を残すために住民が協力する",
    "sourceSentences": [
      {
        "text": "町の中心にある図書館は、建物が古くなったため閉館する予定でした。",
        "translation": "The library in the town center was scheduled to close because the building had become old."
      },
      {
        "text": "多くの住民は、そこが子どもや学生にとって大切な場所だと考えていました。",
        "translation": "Many residents believed it was an important place for children and students."
      },
      {
        "text": "そこで、大学生の彩は図書館を守るための署名活動を始めました。",
        "translation": "So Aya, a university student, started a petition to save the library."
      },
      {
        "text": "彼女は利用者の声を集め、町の会議で意見を発表しました。",
        "translation": "She collected the voices of library users and presented their opinions at a town meeting."
      },
      {
        "text": "最初、市の担当者は修理にかかる費用を心配していました。",
        "translation": "At first, the city official was concerned about the cost of repairs."
      },
      {
        "text": "しかし、住民たちは寄付やボランティア活動で協力できると説明しました。",
        "translation": "However, residents explained that they could help through donations and volunteer work."
      },
      {
        "text": "話し合いの結果、図書館は規模を小さくして改修されることになりました。",
        "translation": "As a result of the discussion, the library would be renovated on a smaller scale."
      },
      {
        "text": "彩は、本を読む場所を守ることが町の未来を守ることにもつながると感じました。",
        "translation": "Aya felt that protecting a place to read books also meant protecting the town's future."
      }
    ]
  },
  {
    "id": "ja9",
    "lang": "ja",
    "title": "新しい仕事の一日",
    "subtitle": "A Day at a New Job",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🧑‍💻",
    "color": "#e8e5d9",
    "desc": "新しい職場で少しずつ自信をつける",
    "sourceSentences": [
      {
        "text": "由美は今週から新しい会社で働き始めました。",
        "translation": "Yumi started working at a new company this week."
      },
      {
        "text": "初日は少し緊張して、朝早く家を出ました。",
        "translation": "She was a little nervous on her first day and left home early."
      },
      {
        "text": "会社に着くと、先輩がオフィスの中を案内してくれました。",
        "translation": "When she arrived, a senior colleague showed her around the office."
      },
      {
        "text": "机の場所や休憩室の使い方など、覚えることがたくさんありました。",
        "translation": "There were many things to learn, such as where her desk was and how to use the break room."
      },
      {
        "text": "昼休みには、同じチームの人たちと近くのレストランへ行きました。",
        "translation": "During lunch, she went to a nearby restaurant with people from her team."
      },
      {
        "text": "午後は簡単な仕事を任され、先輩に確認しながら進めました。",
        "translation": "In the afternoon, she was given a simple task and worked through it while checking with her colleague."
      },
      {
        "text": "帰る前に、明日の予定をノートに書いておきました。",
        "translation": "Before leaving, she wrote tomorrow's schedule in her notebook."
      },
      {
        "text": "家に着いたとき、由美は疲れていましたが、少し安心していました。",
        "translation": "When she got home, Yumi was tired but felt a little relieved."
      }
    ]
  },

  {
    "id": "fr10",
    "lang": "fr",
    "title": "Le lion et la petite souris",
    "subtitle": "The lion and the little mouse",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🦁",
    "color": "#e8e5d9",
    "desc": "Une petite souris aide un animal beaucoup plus grand.",
    "source": "Adaptation originale d’une fable d’Ésope (intrigue traditionnelle du domaine public)",
    "sourceSentences": [
      {
        "text": "Un lion dormait à l’ombre d’un grand arbre, au milieu de la savane.",
        "translation": "A lion was sleeping in the shade of a large tree in the middle of the savanna."
      },
      {
        "text": "Une petite souris courait dans l’herbe et ne vit pas le géant devant elle.",
        "translation": "A little mouse was running through the grass and did not see the giant in front of her."
      },
      {
        "text": "Elle grimpa sur la patte du lion et lui chatouilla le nez.",
        "translation": "She climbed onto the lion’s paw and tickled his nose."
      },
      {
        "text": "Le lion se réveilla brusquement et attrapa la souris avec une énorme patte.",
        "translation": "The lion woke suddenly and caught the mouse with one enormous paw."
      },
      {
        "text": "« Comment oses-tu me déranger ? » gronda-t-il.",
        "translation": "“How dare you disturb me?” he growled."
      },
      {
        "text": "La souris tremblait, mais elle demanda une chance de partir.",
        "translation": "The mouse was trembling, but she asked for a chance to leave."
      },
      {
        "text": "Elle promit qu’un jour, elle pourrait peut-être lui rendre service.",
        "translation": "She promised that one day she might be able to help him."
      },
      {
        "text": "Le lion éclata de rire, car cette minuscule créature semblait incapable de l’aider.",
        "translation": "The lion burst out laughing because the tiny creature seemed unable to help him."
      },
      {
        "text": "Pourtant, il ouvrit sa patte et la laissa s’enfuir.",
        "translation": "Nevertheless, he opened his paw and let her escape."
      },
      {
        "text": "Quelques jours plus tard, le lion se retrouva prisonnier d’un filet de chasse.",
        "translation": "A few days later, the lion found himself trapped in a hunter’s net."
      },
      {
        "text": "Il rugit si fort que la souris reconnut immédiatement sa voix.",
        "translation": "He roared so loudly that the mouse immediately recognized his voice."
      },
      {
        "text": "Elle accourut et rongea les cordes une par une avec ses petites dents.",
        "translation": "She hurried over and gnawed through the ropes one by one with her little teeth."
      },
      {
        "text": "Bientôt, le filet s’ouvrit et le lion put se relever.",
        "translation": "Soon the net opened and the lion was able to stand up."
      },
      {
        "text": "Il remercia la souris et comprit que la force n’était pas la seule forme de puissance.",
        "translation": "He thanked the mouse and understood that strength was not the only kind of power."
      },
      {
        "text": "Depuis ce jour, les deux animaux se respectèrent et devinrent amis.",
        "translation": "From that day on, the two animals respected each other and became friends."
      }
    ]
  },
  {
    "id": "fr11",
    "lang": "fr",
    "title": "La dernière lumière du phare",
    "subtitle": "The last light of the lighthouse",
    "level": "B1",
    "band": "Intermediate",
    "emoji": "🌊",
    "color": "#e8e5d9",
    "desc": "Un adolescent découvre pourquoi un vieux phare compte encore pour son village.",
    "source": "Original graded story",
    "sourceSentences": [
      {
        "text": "Chaque soir, la lumière du vieux phare traversait la baie et touchait les fenêtres du village.",
        "translation": "Every evening, the light of the old lighthouse crossed the bay and touched the village windows."
      },
      {
        "text": "Depuis l’installation du nouveau port, presque personne ne parlait encore de ce bâtiment.",
        "translation": "Since the new harbor had been built, almost nobody talked about the building anymore."
      },
      {
        "text": "Noé, qui habitait avec sa grand-mère près de la plage, aimait pourtant y marcher après l’école.",
        "translation": "Noé, who lived with his grandmother near the beach, still liked walking there after school."
      },
      {
        "text": "Un après-midi, il trouva la porte entrouverte et entendit un bruit métallique à l’intérieur.",
        "translation": "One afternoon, he found the door partly open and heard a metallic sound inside."
      },
      {
        "text": "Le gardien, monsieur Armand, réparait le mécanisme qui faisait tourner la lampe.",
        "translation": "The keeper, Mr. Armand, was repairing the mechanism that made the lamp turn."
      },
      {
        "text": "Il expliqua que le système automatique était tombé en panne pendant la tempête de la veille.",
        "translation": "He explained that the automatic system had broken during the previous night’s storm."
      },
      {
        "text": "Sans cette lumière, les petits bateaux auraient du mal à reconnaître l’entrée de la baie.",
        "translation": "Without that light, small boats would have trouble recognizing the entrance to the bay."
      },
      {
        "text": "Noé proposa de tenir la lampe pendant que le gardien vérifiait les fils.",
        "translation": "Noé offered to hold the lamp while the keeper checked the wires."
      },
      {
        "text": "Ils travaillèrent jusqu’au coucher du soleil, en échangeant des histoires sur les tempêtes passées.",
        "translation": "They worked until sunset, exchanging stories about storms from the past."
      },
      {
        "text": "Lorsque la lumière se ralluma, un bateau de pêche apparut au loin et changea doucement de direction.",
        "translation": "When the light came on again, a fishing boat appeared in the distance and gently changed direction."
      },
      {
        "text": "Monsieur Armand sourit, mais il semblait aussi un peu triste.",
        "translation": "Mr. Armand smiled, but he also seemed a little sad."
      },
      {
        "text": "Il avoua qu’il prendrait sa retraite à la fin du mois et que le phare risquait de fermer.",
        "translation": "He admitted that he would retire at the end of the month and that the lighthouse might close."
      },
      {
        "text": "Noé en parla à sa grand-mère, qui lui rappela que les lieux importants ne se sauvent pas tout seuls.",
        "translation": "Noé told his grandmother, who reminded him that important places do not save themselves."
      },
      {
        "text": "Le week-end suivant, les habitants organisèrent une visite et signèrent une pétition pour conserver le phare.",
        "translation": "The following weekend, the residents organized a tour and signed a petition to preserve the lighthouse."
      },
      {
        "text": "Noé comprit alors qu’une lumière peut guider les bateaux, mais aussi rassembler les gens.",
        "translation": "Noé then understood that a light can guide boats, but can also bring people together."
      }
    ]
  },
  {
    "id": "fr12",
    "lang": "fr",
    "title": "Le jardin derrière la gare",
    "subtitle": "The garden behind the station",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🌱",
    "color": "#e8e5d9",
    "desc": "Des voisins transforment un terrain abandonné en jardin partagé.",
    "source": "Original graded story",
    "sourceSentences": [
      {
        "text": "Derrière la gare, il y avait un terrain vide rempli de mauvaises herbes et de vieux cartons.",
        "translation": "Behind the station, there was an empty lot full of weeds and old cardboard boxes."
      },
      {
        "text": "Les voyageurs passaient devant sans jamais le regarder.",
        "translation": "Travelers walked past it without ever looking at it."
      },
      {
        "text": "Un matin de printemps, Lina remarqua que la terre était encore bonne.",
        "translation": "One spring morning, Lina noticed that the soil was still good."
      },
      {
        "text": "Elle demanda au propriétaire du café voisin si les habitants pouvaient y planter des légumes.",
        "translation": "She asked the owner of the nearby café whether residents could plant vegetables there."
      },
      {
        "text": "Au début, il hésita parce qu’il pensait que personne ne voudrait travailler après sa journée.",
        "translation": "At first, he hesitated because he thought nobody would want to work after a full day."
      },
      {
        "text": "Lina plaça une petite affiche près de la gare pour expliquer son idée.",
        "translation": "Lina put a small poster near the station to explain her idea."
      },
      {
        "text": "Le lendemain, trois personnes vinrent avec des gants, des pelles et des graines.",
        "translation": "The next day, three people arrived with gloves, shovels, and seeds."
      },
      {
        "text": "Ils nettoyèrent le terrain, construisirent des bacs en bois et installèrent un tonneau pour récupérer la pluie.",
        "translation": "They cleaned the lot, built wooden planters, and installed a barrel to collect rainwater."
      },
      {
        "text": "Un voisin âgé leur apprit à protéger les jeunes plants contre le vent.",
        "translation": "An elderly neighbor taught them how to protect the young plants from the wind."
      },
      {
        "text": "Quelques semaines plus tard, les premières feuilles vertes sortirent de la terre.",
        "translation": "A few weeks later, the first green leaves came out of the soil."
      },
      {
        "text": "Les enfants du quartier venaient après l’école pour arroser les tomates.",
        "translation": "Children from the neighborhood came after school to water the tomatoes."
      },
      {
        "text": "Même les voyageurs s’arrêtaient parfois pour demander ce qui poussait dans les bacs.",
        "translation": "Even travelers sometimes stopped to ask what was growing in the planters."
      },
      {
        "text": "À la fin de l’été, le jardin donna assez de légumes pour préparer un grand repas collectif.",
        "translation": "At the end of summer, the garden produced enough vegetables to prepare a large community meal."
      },
      {
        "text": "Le terrain n’était plus un endroit que l’on évitait, mais un lieu où l’on se retrouvait.",
        "translation": "The lot was no longer a place people avoided, but a place where they met."
      },
      {
        "text": "Lina accrocha une nouvelle affiche : « Tout le monde peut aider à faire pousser quelque chose. »",
        "translation": "Lina put up a new poster: “Everyone can help something grow.”"
      }
    ]
  },
  {
    "id": "de10",
    "lang": "de",
    "title": "Der Hase und die Schildkröte",
    "subtitle": "The hare and the tortoise",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🐢",
    "color": "#e8e5d9",
    "desc": "Ein langsames Tier zeigt, warum Ausdauer wichtig ist.",
    "source": "Freie Nacherzählung nach einer traditionellen Äsop-Fabel",
    "sourceSentences": [
      {
        "text": "Ein schneller Hase machte sich im Wald oft über die langsame Schildkröte lustig.",
        "translation": "A fast hare often made fun of the slow tortoise in the forest."
      },
      {
        "text": "Er behauptete, dass niemand ihn bei einem Wettrennen schlagen könne.",
        "translation": "He claimed that nobody could beat him in a race."
      },
      {
        "text": "Eines Morgens hatte die Schildkröte genug und schlug einen Wettkampf vor.",
        "translation": "One morning, the tortoise had had enough and suggested a competition."
      },
      {
        "text": "Die anderen Tiere lachten, doch der Hase nahm die Herausforderung sofort an.",
        "translation": "The other animals laughed, but the hare immediately accepted the challenge."
      },
      {
        "text": "Als das Rennen begann, lief der Hase so schnell los, dass er bald außer Sicht war.",
        "translation": "When the race began, the hare ran so fast that he was soon out of sight."
      },
      {
        "text": "Die Schildkröte ging ruhig weiter und achtete auf jeden Schritt.",
        "translation": "The tortoise kept walking calmly and paid attention to every step."
      },
      {
        "text": "Nach einer Weile wurde dem Hasen langweilig, weil er keinen Gegner sehen konnte.",
        "translation": "After a while, the hare became bored because he could not see an opponent."
      },
      {
        "text": "Er legte sich unter einen Baum und beschloss, nur ein paar Minuten zu schlafen.",
        "translation": "He lay down under a tree and decided to sleep for just a few minutes."
      },
      {
        "text": "Die Schildkröte kam langsam näher, ohne anzuhalten oder sich ablenken zu lassen.",
        "translation": "The tortoise slowly came closer without stopping or letting herself be distracted."
      },
      {
        "text": "Als der Hase aufwachte, sah er sie schon kurz vor dem Ziel.",
        "translation": "When the hare woke up, he saw her already close to the finish line."
      },
      {
        "text": "Er sprang auf und rannte los, aber seine Pause hatte zu viel Zeit gekostet.",
        "translation": "He jumped up and ran, but his break had cost him too much time."
      },
      {
        "text": "Die Schildkröte erreichte das Ziel zuerst und wurde von den Tieren gefeiert.",
        "translation": "The tortoise reached the finish first and was cheered by the animals."
      },
      {
        "text": "Der Hase gratulierte ihr und gab zu, dass er sie unterschätzt hatte.",
        "translation": "The hare congratulated her and admitted that he had underestimated her."
      },
      {
        "text": "Von diesem Tag an übte er nicht nur seine Geschwindigkeit, sondern auch seine Geduld.",
        "translation": "From that day on, he practiced not only his speed but also his patience."
      },
      {
        "text": "Die Tiere erinnerten sich lange daran, dass Beständigkeit manchmal wichtiger ist als Talent.",
        "translation": "The animals remembered for a long time that consistency is sometimes more important than talent."
      }
    ]
  },
  {
    "id": "de11",
    "lang": "de",
    "title": "Der Brief im alten Koffer",
    "subtitle": "The letter in the old suitcase",
    "level": "B1",
    "band": "Intermediate",
    "emoji": "🧳",
    "color": "#e8e5d9",
    "desc": "Eine Familie entdeckt eine vergessene Geschichte aus ihrer Vergangenheit.",
    "source": "Original graded story",
    "sourceSentences": [
      {
        "text": "Als Mara den Dachboden aufräumte, fand sie einen braunen Koffer hinter einem Stapel alter Decken.",
        "translation": "When Mara was cleaning the attic, she found a brown suitcase behind a stack of old blankets."
      },
      {
        "text": "Der Koffer war schwer und roch nach Holz, Staub und einem Hauch von Lavendel.",
        "translation": "The suitcase was heavy and smelled of wood, dust, and a hint of lavender."
      },
      {
        "text": "Ihre Großmutter erkannte ihn sofort, obwohl sie ihn seit Jahrzehnten nicht gesehen hatte.",
        "translation": "Her grandmother recognized it immediately, although she had not seen it for decades."
      },
      {
        "text": "Sie setzte sich langsam auf einen Stuhl und bat Mara, die kleinen Messingschlösser zu öffnen.",
        "translation": "She slowly sat down on a chair and asked Mara to open the small brass locks."
      },
      {
        "text": "Zwischen alten Fotos und einem zerknitterten Stadtplan lag ein Brief mit verblasster Tinte.",
        "translation": "Among old photographs and a crumpled city map lay a letter written in faded ink."
      },
      {
        "text": "Der Brief stammte von ihrem Bruder, der als junger Mann nach Kanada ausgewandert war.",
        "translation": "The letter was from her brother, who had emigrated to Canada as a young man."
      },
      {
        "text": "Er schrieb, dass er ein neues Leben begonnen hatte, aber seine Familie jeden Tag vermisste.",
        "translation": "He wrote that he had started a new life but missed his family every day."
      },
      {
        "text": "Die Großmutter erzählte, dass sie damals auf eine Antwort gewartet hatte, die nie angekommen war.",
        "translation": "The grandmother explained that she had waited for an answer back then, but it had never arrived."
      },
      {
        "text": "Mara bemerkte eine Adresse am Ende des Briefes und fragte, ob jemand dort noch leben könnte.",
        "translation": "Mara noticed an address at the end of the letter and asked whether anyone might still live there."
      },
      {
        "text": "Gemeinsam suchten sie im Internet nach dem Namen und fanden einen Eintrag in einem kleinen Ort.",
        "translation": "Together they searched online for the name and found a listing in a small town."
      },
      {
        "text": "Einige Tage später schickten sie einen vorsichtigen Brief und erklärten, wer sie waren.",
        "translation": "A few days later, they sent a careful letter and explained who they were."
      },
      {
        "text": "Drei Wochen später kam eine Antwort von einer Frau, die sich als Tochter des Bruders vorstellte.",
        "translation": "Three weeks later, a reply arrived from a woman who introduced herself as the brother’s daughter."
      },
      {
        "text": "Sie tauschten Fotos aus und entdeckten erstaunlich viele gemeinsame Familiengeschichten.",
        "translation": "They exchanged photographs and discovered a surprising number of shared family stories."
      },
      {
        "text": "Die Großmutter weinte vor Freude, als sie die Stimme ihrer Nichte zum ersten Mal am Telefon hörte.",
        "translation": "The grandmother cried with joy when she heard her niece’s voice on the phone for the first time."
      },
      {
        "text": "Der alte Koffer blieb auf dem Dachboden, aber seine Geschichte war endlich wieder lebendig.",
        "translation": "The old suitcase stayed in the attic, but its story was finally alive again."
      }
    ]
  },
  {
    "id": "de12",
    "lang": "de",
    "title": "Die Bäckerei am Morgen",
    "subtitle": "The bakery in the morning",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🥐",
    "color": "#e8e5d9",
    "desc": "Ein neuer Mitarbeiter lernt, dass gutes Brot Zeit und Aufmerksamkeit braucht.",
    "source": "Original graded story",
    "sourceSentences": [
      {
        "text": "Jonas begann seine Arbeit in einer kleinen Bäckerei um vier Uhr morgens.",
        "translation": "Jonas began his work in a small bakery at four in the morning."
      },
      {
        "text": "Draußen war es noch dunkel, und die Straßen waren fast leer.",
        "translation": "It was still dark outside, and the streets were almost empty."
      },
      {
        "text": "Die Bäckerin Frau Keller zeigte ihm zuerst, wie man den Teig vorbereitet.",
        "translation": "The baker, Mrs. Keller, first showed him how to prepare the dough."
      },
      {
        "text": "Jonas wollte alles schnell erledigen, damit er früher nach Hause gehen konnte.",
        "translation": "Jonas wanted to do everything quickly so that he could go home earlier."
      },
      {
        "text": "Doch Frau Keller erklärte, dass Hefe Ruhe brauche und der Teig nicht gehetzt werden dürfe.",
        "translation": "But Mrs. Keller explained that yeast needed rest and the dough must not be rushed."
      },
      {
        "text": "Während der Teig aufging, lernte Jonas, die Bleche zu reinigen und die Zutaten abzuwiegen.",
        "translation": "While the dough was rising, Jonas learned to clean the trays and weigh the ingredients."
      },
      {
        "text": "Der erste Versuch mit den Brötchen wurde zu dunkel, weil er den Ofen zu heiß eingestellt hatte.",
        "translation": "His first attempt at making rolls became too dark because he had set the oven too hot."
      },
      {
        "text": "Er ärgerte sich, aber Frau Keller sagte, dass Fehler zum Lernen gehörten.",
        "translation": "He was annoyed, but Mrs. Keller said that mistakes were part of learning."
      },
      {
        "text": "Beim zweiten Versuch beobachtete Jonas die Farbe genauer und nahm das Blech rechtzeitig heraus.",
        "translation": "On the second attempt, Jonas watched the color more carefully and took the tray out in time."
      },
      {
        "text": "Als die Tür um sechs Uhr geöffnet wurde, roch der ganze Laden nach frischem Brot.",
        "translation": "When the door opened at six, the whole shop smelled of fresh bread."
      },
      {
        "text": "Eine ältere Kundin kaufte zwei Brötchen und sagte, sie erinnerten sie an ihre Kindheit.",
        "translation": "An elderly customer bought two rolls and said they reminded her of her childhood."
      },
      {
        "text": "Jonas merkte, dass seine Arbeit den Menschen einen guten Start in den Tag geben konnte.",
        "translation": "Jonas realized that his work could give people a good start to their day."
      },
      {
        "text": "Am Ende der Schicht war er müde, aber er nahm ein warmes Brot für seine Familie mit.",
        "translation": "At the end of the shift, he was tired, but he took a warm loaf of bread home for his family."
      },
      {
        "text": "Von da an wusste er, warum die Bäckerei schon vor Sonnenaufgang lebendig wurde.",
        "translation": "From then on, he understood why the bakery came alive before sunrise."
      },
      {
        "text": "Gutes Brot entstand nicht durch Eile, sondern durch Geduld und sorgfältige Arbeit.",
        "translation": "Good bread was made not through haste, but through patience and careful work."
      }
    ]
  },
  {
    "id": "it10",
    "lang": "it",
    "title": "Il vento e il sole",
    "subtitle": "The wind and the sun",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "☀️",
    "color": "#e8e5d9",
    "desc": "Una vecchia favola racconta due modi diversi di convincere qualcuno.",
    "source": "Adattamento originale di una favola tradizionale attribuita a Esopo",
    "sourceSentences": [
      {
        "text": "Un giorno il vento e il sole discussero su chi fosse più forte.",
        "translation": "One day the wind and the sun argued about who was stronger."
      },
      {
        "text": "Proprio in quel momento videro un viaggiatore che camminava lungo una strada di campagna.",
        "translation": "At that very moment, they saw a traveler walking along a country road."
      },
      {
        "text": "L’uomo indossava un cappotto pesante e teneva il colletto chiuso contro il freddo.",
        "translation": "The man wore a heavy coat and kept its collar closed against the cold."
      },
      {
        "text": "Il vento propose una gara: avrebbe vinto chi fosse riuscito a fargli togliere il cappotto.",
        "translation": "The wind proposed a contest: whoever could make him take off his coat would win."
      },
      {
        "text": "Sicuro della propria forza, il vento cominciò a soffiare con tutta la sua energia.",
        "translation": "Confident in his own strength, the wind began to blow with all its power."
      },
      {
        "text": "Ma più il vento soffiava, più il viaggiatore stringeva il cappotto intorno al corpo.",
        "translation": "But the harder the wind blew, the more tightly the traveler wrapped his coat around himself."
      },
      {
        "text": "Dopo alcuni minuti, il vento si stancò e dovette ammettere di non aver vinto.",
        "translation": "After a few minutes, the wind grew tired and had to admit that he had not won."
      },
      {
        "text": "Allora il sole apparve tra le nuvole e mandò un raggio caldo sulla strada.",
        "translation": "Then the sun appeared between the clouds and sent a warm ray onto the road."
      },
      {
        "text": "Il viaggiatore sentì il calore e aprì lentamente il colletto.",
        "translation": "The traveler felt the warmth and slowly opened his collar."
      },
      {
        "text": "Il sole continuò a brillare, senza fretta e senza fare rumore.",
        "translation": "The sun continued to shine, without hurry and without making a sound."
      },
      {
        "text": "Poco dopo, l’uomo si fermò all’ombra di un albero e si tolse il cappotto.",
        "translation": "A little later, the man stopped in the shade of a tree and took off his coat."
      },
      {
        "text": "Il sole aveva vinto usando la gentilezza invece della forza.",
        "translation": "The sun had won by using kindness instead of force."
      },
      {
        "text": "Il vento capì che non sempre la pressione ottiene il risultato desiderato.",
        "translation": "The wind understood that pressure does not always achieve the desired result."
      },
      {
        "text": "A volte, un gesto paziente e gentile può cambiare una situazione meglio di mille ordini.",
        "translation": "Sometimes a patient and kind gesture can change a situation better than a thousand commands."
      },
      {
        "text": "Da quel giorno, i due impararono a rispettare i diversi modi di affrontare un problema.",
        "translation": "From that day on, the two learned to respect different ways of dealing with a problem."
      }
    ]
  },
  {
    "id": "it11",
    "lang": "it",
    "title": "La biblioteca delle cose perdute",
    "subtitle": "The library of lost things",
    "level": "B1",
    "band": "Intermediate",
    "emoji": "📚",
    "color": "#e8e5d9",
    "desc": "Una bibliotecaria aiuta il quartiere a ritrovare oggetti e ricordi.",
    "source": "Original graded story",
    "sourceSentences": [
      {
        "text": "Nel quartiere di San Luca c’era una biblioteca piccola, ma sempre piena di persone.",
        "translation": "In the San Luca neighborhood there was a small library, but it was always full of people."
      },
      {
        "text": "La bibliotecaria, signora Rosa, conosceva quasi tutti i lettori per nome.",
        "translation": "The librarian, Mrs. Rosa, knew almost all the readers by name."
      },
      {
        "text": "Un lunedì trovò sul tavolo un ombrello rosso, una sciarpa blu e un quaderno senza copertina.",
        "translation": "One Monday she found a red umbrella, a blue scarf, and a notebook without a cover on the table."
      },
      {
        "text": "Invece di mettere gli oggetti in un cassetto, decise di creare uno scaffale degli oggetti smarriti.",
        "translation": "Instead of putting the objects in a drawer, she decided to create a lost-and-found shelf."
      },
      {
        "text": "Accanto a ogni oggetto lasciò un biglietto con la data e il luogo del ritrovamento.",
        "translation": "Beside each object she left a note with the date and place where it had been found."
      },
      {
        "text": "La settimana seguente, un bambino riconobbe l’ombrello di sua madre e corse a chiamarla.",
        "translation": "The following week, a child recognized his mother’s umbrella and ran to call her."
      },
      {
        "text": "Una studentessa ritrovò il quaderno, che conteneva appunti per un esame importante.",
        "translation": "A student found her notebook, which contained notes for an important exam."
      },
      {
        "text": "La sciarpa rimase lì per mesi, finché un uomo anziano non la vide e sorrise.",
        "translation": "The scarf stayed there for months until an elderly man saw it and smiled."
      },
      {
        "text": "Raccontò che era appartenuta a sua moglie e che l’aveva persa durante una passeggiata.",
        "translation": "He explained that it had belonged to his wife and that he had lost it during a walk."
      },
      {
        "text": "La signora Rosa ascoltò la storia e gli offrì una tazza di tè.",
        "translation": "Mrs. Rosa listened to the story and offered him a cup of tea."
      },
      {
        "text": "Da quel giorno, lo scaffale non servì soltanto a restituire oggetti, ma anche a far nascere conversazioni.",
        "translation": "From that day on, the shelf did not only return objects; it also started conversations."
      },
      {
        "text": "Gli abitanti cominciarono a lasciare libri, fotografie e piccoli ricordi da condividere.",
        "translation": "Residents began leaving books, photographs, and small memories to share."
      },
      {
        "text": "La biblioteca diventò un luogo dove le persone potevano trovare qualcosa che non sapevano di cercare.",
        "translation": "The library became a place where people could find something they had not known they were looking for."
      },
      {
        "text": "La signora Rosa capì che una comunità cresce quando qualcuno si prende il tempo di ascoltare.",
        "translation": "Mrs. Rosa understood that a community grows when someone takes the time to listen."
      },
      {
        "text": "E ogni lunedì continuò a controllare lo scaffale, curiosa di scoprire quale storia sarebbe arrivata dopo.",
        "translation": "And every Monday she continued checking the shelf, curious to discover which story would arrive next."
      }
    ]
  },
  {
    "id": "it12",
    "lang": "it",
    "title": "Il sentiero delle lucciole",
    "subtitle": "The firefly path",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "✨",
    "color": "#e8e5d9",
    "desc": "Due fratelli imparano a osservare la natura senza disturbarla.",
    "source": "Original graded story",
    "sourceSentences": [
      {
        "text": "Durante le vacanze estive, Luca e sua sorella Marta visitarono i nonni in campagna.",
        "translation": "During the summer holidays, Luca and his sister Marta visited their grandparents in the countryside."
      },
      {
        "text": "La casa era vicino a un piccolo fiume e a un prato circondato da alberi.",
        "translation": "The house was near a small river and a meadow surrounded by trees."
      },
      {
        "text": "Una sera, il nonno disse che dopo il tramonto si potevano vedere le lucciole.",
        "translation": "One evening, their grandfather said that fireflies could be seen after sunset."
      },
      {
        "text": "I bambini presero due barattoli di vetro e corsero verso il prato.",
        "translation": "The children took two glass jars and ran toward the meadow."
      },
      {
        "text": "Quando videro le prime luci, Marta cercò subito di catturarne una.",
        "translation": "When they saw the first lights, Marta immediately tried to catch one."
      },
      {
        "text": "Il nonno la fermò con gentilezza e spiegò che gli insetti avevano bisogno del buio e dell’erba alta.",
        "translation": "Their grandfather gently stopped her and explained that the insects needed darkness and tall grass."
      },
      {
        "text": "Le disse che potevano osservare le lucciole senza prenderle.",
        "translation": "He told her they could watch the fireflies without catching them."
      },
      {
        "text": "Luca si sedette vicino a un albero e spense la torcia.",
        "translation": "Luca sat near a tree and turned off his flashlight."
      },
      {
        "text": "Poco alla volta, il prato si riempì di piccoli punti luminosi che si muovevano nell’aria.",
        "translation": "Little by little, the meadow filled with tiny points of light moving through the air."
      },
      {
        "text": "Marta rimase in silenzio, sorpresa da quanto fosse bello il paesaggio.",
        "translation": "Marta remained silent, surprised by how beautiful the scene was."
      },
      {
        "text": "Il nonno raccontò che anni prima le lucciole erano molto più numerose.",
        "translation": "Their grandfather explained that years earlier there had been many more fireflies."
      },
      {
        "text": "La luce artificiale e la perdita degli spazi naturali rendevano difficile la loro vita.",
        "translation": "Artificial light and the loss of natural spaces made their lives difficult."
      },
      {
        "text": "Il giorno dopo, i bambini aiutarono il nonno a piantare fiori vicino al fiume.",
        "translation": "The next day, the children helped their grandfather plant flowers near the river."
      },
      {
        "text": "Promisero anche di lasciare il prato tranquillo durante la notte.",
        "translation": "They also promised to leave the meadow undisturbed at night."
      },
      {
        "text": "Quando tornarono in città, Marta raccontò agli amici che la natura non è uno spettacolo da possedere, ma un mondo da rispettare.",
        "translation": "When they returned to the city, Marta told her friends that nature is not a show to own, but a world to respect."
      }
    ]
  },
  {
    "id": "es10",
    "lang": "es",
    "title": "La gallina de los huevos de oro",
    "subtitle": "The hen that laid golden eggs",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🥚",
    "color": "#e8e5d9",
    "desc": "Una pareja descubre que la impaciencia puede destruir una buena fortuna.",
    "source": "Adaptación original de una fábula tradicional atribuida a Esopo",
    "sourceSentences": [
      {
        "text": "Un granjero y su esposa tenían una gallina que cada mañana ponía un huevo de oro.",
        "translation": "A farmer and his wife had a hen that laid a golden egg every morning."
      },
      {
        "text": "Al principio estaban muy agradecidos y vendían cada huevo en el mercado.",
        "translation": "At first they were very grateful and sold each egg at the market."
      },
      {
        "text": "Con el dinero compraron comida, arreglaron el techo y ayudaron a sus vecinos.",
        "translation": "With the money they bought food, repaired the roof, and helped their neighbors."
      },
      {
        "text": "Sin embargo, después de muchos meses comenzaron a querer más.",
        "translation": "However, after many months they began to want more."
      },
      {
        "text": "El granjero pensó que dentro de la gallina debía haber una gran cantidad de oro.",
        "translation": "The farmer thought there must be a large amount of gold inside the hen."
      },
      {
        "text": "Su esposa le pidió que tuviera paciencia, pero él no quiso escucharla.",
        "translation": "His wife asked him to be patient, but he did not want to listen."
      },
      {
        "text": "Una mañana tomó una decisión terrible y mató a la gallina para buscar el tesoro.",
        "translation": "One morning he made a terrible decision and killed the hen to look for the treasure."
      },
      {
        "text": "Cuando abrió el cuerpo del animal, no encontró nada diferente de lo que había en cualquier otra gallina.",
        "translation": "When he opened the animal, he found nothing different from what any other hen had inside."
      },
      {
        "text": "La pareja se quedó en silencio, comprendiendo lo que había perdido.",
        "translation": "The couple fell silent, understanding what they had lost."
      },
      {
        "text": "Desde aquel día no hubo más huevos de oro ni ingresos especiales.",
        "translation": "From that day on there were no more golden eggs or special income."
      },
      {
        "text": "Tuvieron que volver a trabajar como antes y aprender a vivir con menos.",
        "translation": "They had to return to working as before and learn to live with less."
      },
      {
        "text": "La esposa recordó que la gallina les había dado seguridad durante mucho tiempo.",
        "translation": "The wife remembered that the hen had given them security for a long time."
      },
      {
        "text": "El granjero reconoció que su deseo de conseguirlo todo de inmediato lo había dejado sin nada.",
        "translation": "The farmer admitted that his desire to get everything immediately had left him with nothing."
      },
      {
        "text": "Con los años, contaron la historia a sus hijos para enseñarles a cuidar lo que ya tenían.",
        "translation": "Over the years, they told the story to their children to teach them to take care of what they already had."
      },
      {
        "text": "La riqueza, aprendieron, también consiste en saber cuándo algo es suficiente.",
        "translation": "They learned that wealth also means knowing when something is enough."
      }
    ]
  },
  {
    "id": "es11",
    "lang": "es",
    "title": "La estación de las bicicletas",
    "subtitle": "The bicycle station",
    "level": "B1",
    "band": "Intermediate",
    "emoji": "🚲",
    "color": "#e8e5d9",
    "desc": "Un grupo de vecinos crea una solución sencilla para moverse por la ciudad.",
    "source": "Original graded story",
    "sourceSentences": [
      {
        "text": "Durante años, los habitantes del barrio de La Ribera dependieron del autobús para llegar al centro.",
        "translation": "For years, the residents of the La Ribera neighborhood depended on the bus to reach downtown."
      },
      {
        "text": "Los fines de semana el servicio era poco frecuente y muchas personas perdían horas esperando.",
        "translation": "On weekends the service was infrequent, and many people lost hours waiting."
      },
      {
        "text": "Clara, una estudiante de ingeniería, propuso crear una estación comunitaria de bicicletas.",
        "translation": "Clara, an engineering student, proposed creating a community bicycle station."
      },
      {
        "text": "La idea parecía sencilla, pero necesitaban un lugar seguro, herramientas y voluntarios.",
        "translation": "The idea seemed simple, but they needed a safe place, tools, and volunteers."
      },
      {
        "text": "Clara presentó un plan en la reunión vecinal y escuchó las preocupaciones de los asistentes.",
        "translation": "Clara presented a plan at the neighborhood meeting and listened to the attendees’ concerns."
      },
      {
        "text": "Algunos temían que las bicicletas desaparecieran, mientras otros dudaban de que alguien las mantuviera.",
        "translation": "Some feared the bicycles would disappear, while others doubted that anyone would maintain them."
      },
      {
        "text": "En lugar de discutir, Clara propuso empezar con cinco bicicletas usadas y un registro de préstamos.",
        "translation": "Instead of arguing, Clara suggested starting with five used bicycles and a lending log."
      },
      {
        "text": "Un mecánico jubilado ofreció enseñar a los jóvenes a reparar frenos y cambiar cámaras.",
        "translation": "A retired mechanic offered to teach young people to repair brakes and change inner tubes."
      },
      {
        "text": "Una tienda donó cascos y una escuela prestó un pequeño espacio junto a su entrada.",
        "translation": "A shop donated helmets, and a school lent a small space beside its entrance."
      },
      {
        "text": "El primer mes hubo problemas con una cadena rota y una bicicleta que regresó tarde.",
        "translation": "During the first month there were problems with a broken chain and a bicycle that was returned late."
      },
      {
        "text": "Pero los vecinos resolvieron cada dificultad y mejoraron las reglas del préstamo.",
        "translation": "But the neighbors solved each difficulty and improved the lending rules."
      },
      {
        "text": "Al llegar la primavera, más de cuarenta personas utilizaban el servicio cada semana.",
        "translation": "By spring, more than forty people were using the service every week."
      },
      {
        "text": "Clara comprendió que el proyecto no solo ahorraba tiempo y dinero.",
        "translation": "Clara realized that the project did more than save time and money."
      },
      {
        "text": "También había creado relaciones entre personas que antes apenas se saludaban.",
        "translation": "It had also created relationships between people who had barely greeted each other before."
      },
      {
        "text": "La estación se convirtió en un ejemplo de cómo una idea pequeña puede cambiar un barrio entero.",
        "translation": "The station became an example of how a small idea can change an entire neighborhood."
      }
    ]
  },
  {
    "id": "es12",
    "lang": "es",
    "title": "El mapa de la abuela",
    "subtitle": "Grandmother’s map",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🗺️",
    "color": "#e8e5d9",
    "desc": "Una niña sigue un mapa antiguo y descubre la historia de su familia.",
    "source": "Original graded story",
    "sourceSentences": [
      {
        "text": "Cuando Elena visitó a su abuela, encontró un mapa doblado dentro de un libro de recetas.",
        "translation": "When Elena visited her grandmother, she found a folded map inside a recipe book."
      },
      {
        "text": "El papel tenía manchas de café y varias líneas dibujadas con lápiz.",
        "translation": "The paper had coffee stains and several lines drawn in pencil."
      },
      {
        "text": "Su abuela explicó que era un mapa del pueblo de cuando ella era niña.",
        "translation": "Her grandmother explained that it was a map of the village from when she was a child."
      },
      {
        "text": "Muchas calles habían cambiado, pero la plaza y el puente seguían en el mismo lugar.",
        "translation": "Many streets had changed, but the square and the bridge were still in the same place."
      },
      {
        "text": "Elena pidió permiso para seguir el recorrido y su abuela decidió acompañarla.",
        "translation": "Elena asked permission to follow the route, and her grandmother decided to accompany her."
      },
      {
        "text": "Primero caminaron hasta una fuente donde la abuela jugaba con sus amigos.",
        "translation": "First they walked to a fountain where her grandmother used to play with her friends."
      },
      {
        "text": "Después encontraron una casa azul que había sido la tienda de su bisabuelo.",
        "translation": "Then they found a blue house that had been her great-grandfather’s shop."
      },
      {
        "text": "La tienda estaba cerrada, pero una vecina recordó a la familia y les contó una anécdota.",
        "translation": "The shop was closed, but a neighbor remembered the family and told them an anecdote."
      },
      {
        "text": "Según ella, el bisabuelo siempre regalaba fruta a los niños que no tenían dinero.",
        "translation": "According to her, the great-grandfather always gave fruit to children who had no money."
      },
      {
        "text": "Elena miró a su abuela y notó que estaba sonriendo con los ojos llenos de lágrimas.",
        "translation": "Elena looked at her grandmother and noticed that she was smiling with tears in her eyes."
      },
      {
        "text": "Al final del camino llegaron al río, donde la familia celebraba los cumpleaños en verano.",
        "translation": "At the end of the route they reached the river, where the family celebrated birthdays in summer."
      },
      {
        "text": "La abuela dijo que los lugares guardan recuerdos incluso cuando las personas dejan de visitarlos.",
        "translation": "Her grandmother said that places keep memories even when people stop visiting them."
      },
      {
        "text": "Esa noche, Elena copió el mapa en un cuaderno y escribió las historias que había escuchado.",
        "translation": "That night, Elena copied the map into a notebook and wrote down the stories she had heard."
      },
      {
        "text": "Quería que sus primos conocieran el pueblo de una manera diferente.",
        "translation": "She wanted her cousins to know the village in a different way."
      },
      {
        "text": "El mapa ya no era solo un dibujo antiguo, sino una puerta hacia la memoria de su familia.",
        "translation": "The map was no longer just an old drawing, but a doorway into her family’s memory."
      }
    ]
  },
  {
    "id": "zh10",
    "lang": "zh",
    "title": "狐狸和葡萄",
    "subtitle": "The fox and the grapes",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🦊",
    "color": "#e8e5d9",
    "desc": "一只狐狸学会面对自己得不到的东西。",
    "source": "根据伊索传统寓言改写的原创分级故事",
    "sourceSentences": [
      {
        "text": "一个炎热的下午，一只狐狸在树林里寻找食物。",
        "translation": "One hot afternoon, a fox was looking for food in the woods."
      },
      {
        "text": "走了很久以后，它看见一棵树上挂着一串成熟的葡萄。",
        "translation": "After walking for a long time, it saw a bunch of ripe grapes hanging from a tree."
      },
      {
        "text": "葡萄又大又紫，看起来非常甜。",
        "translation": "The grapes were large and purple, and they looked very sweet."
      },
      {
        "text": "狐狸站起来，努力伸长身体，可是还是够不到。",
        "translation": "The fox stood up and stretched as far as it could, but it still could not reach them."
      },
      {
        "text": "它往后退了几步，然后用力跳了起来。",
        "translation": "It stepped back a few paces and then jumped with all its strength."
      },
      {
        "text": "树枝摇了摇，葡萄却没有掉下来。",
        "translation": "The branch shook, but the grapes did not fall."
      },
      {
        "text": "狐狸试了很多次，最后累得坐在树下。",
        "translation": "The fox tried many times and finally sat down beneath the tree, exhausted."
      },
      {
        "text": "它看着那些葡萄，心里越来越不高兴。",
        "translation": "It looked at the grapes and became more and more unhappy."
      },
      {
        "text": "为了让自己好受一点，它说葡萄一定很酸。",
        "translation": "To make itself feel better, it said that the grapes must be sour."
      },
      {
        "text": "说完以后，它转身离开了树林。",
        "translation": "After saying that, it turned around and left the woods."
      },
      {
        "text": "其实，狐狸并不知道葡萄的味道，因为它根本没有尝过。",
        "translation": "In fact, the fox did not know how the grapes tasted because it had never tried them."
      },
      {
        "text": "它只是因为得不到葡萄，才决定说葡萄不好。",
        "translation": "It only decided that the grapes were bad because it could not get them."
      },
      {
        "text": "后来，狐狸明白了，承认失败比找借口更有用。",
        "translation": "Later, the fox understood that admitting failure was more useful than making excuses."
      },
      {
        "text": "如果想得到喜欢的东西，就应该继续学习和努力。",
        "translation": "If you want something you like, you should keep learning and trying."
      },
      {
        "text": "如果暂时做不到，也不必假装自己从来不想要它。",
        "translation": "If you cannot do it yet, you do not need to pretend that you never wanted it."
      }
    ]
  },
  {
    "id": "zh11",
    "lang": "zh",
    "title": "海边的旧灯塔",
    "subtitle": "The old lighthouse by the sea",
    "level": "B1",
    "band": "Intermediate",
    "emoji": "灯塔",
    "color": "#e8e5d9",
    "desc": "一个年轻人帮助小镇保存一座重要的灯塔。",
    "source": "Original graded story",
    "sourceSentences": [
      {
        "text": "小镇的海边有一座白色灯塔，已经在那里站了很多年。",
        "translation": "There was a white lighthouse by the town’s sea, and it had stood there for many years."
      },
      {
        "text": "以前，渔船每天晚上都靠它找到回家的方向。",
        "translation": "In the past, fishing boats relied on it every night to find their way home."
      },
      {
        "text": "后来，港口安装了新的导航设备，很多人觉得灯塔已经没有用了。",
        "translation": "Later, the harbor installed new navigation equipment, and many people thought the lighthouse was no longer useful."
      },
      {
        "text": "十七岁的明杰却喜欢放学后去那里看海。",
        "translation": "Seventeen-year-old Mingjie, however, liked going there to look at the sea after school."
      },
      {
        "text": "一天，他发现灯塔的门开着，里面传来奇怪的声音。",
        "translation": "One day, he found the lighthouse door open and heard a strange sound inside."
      },
      {
        "text": "管理员告诉他，转动灯光的机器坏了，而且维修费用很高。",
        "translation": "The keeper told him that the machine that turned the light was broken and that repairs were expensive."
      },
      {
        "text": "如果没人愿意帮忙，镇政府可能会把灯塔永久关闭。",
        "translation": "If nobody was willing to help, the town government might close the lighthouse permanently."
      },
      {
        "text": "明杰回家后，把这件事告诉了父亲和邻居。",
        "translation": "After going home, Mingjie told his father and neighbors about it."
      },
      {
        "text": "父亲会修理电器，邻居阿姨擅长写文章，他们决定一起想办法。",
        "translation": "His father could repair electrical equipment, and a neighbor was good at writing, so they decided to find a solution together."
      },
      {
        "text": "周末，他们组织了一次灯塔开放日，让大家了解它的历史。",
        "translation": "On the weekend, they organized an open day at the lighthouse so everyone could learn its history."
      },
      {
        "text": "老人讲起过去的风暴，孩子们则画下自己想象中的海上生活。",
        "translation": "Older residents talked about storms in the past, while children drew pictures of life at sea as they imagined it."
      },
      {
        "text": "活动结束时，许多居民愿意捐钱，也有人主动参加维修。",
        "translation": "At the end of the event, many residents offered money, and others volunteered to help with repairs."
      },
      {
        "text": "一个月以后，灯塔重新亮了起来，温暖的光照向海面。",
        "translation": "A month later, the lighthouse shone again, and its warm light reached across the sea."
      },
      {
        "text": "明杰知道新技术很重要，但他也明白旧地方有自己的价值。",
        "translation": "Mingjie knew that new technology was important, but he also understood that old places had their own value."
      },
      {
        "text": "从那以后，灯塔不只是一个建筑，也成了小镇共同努力的象征。",
        "translation": "From then on, the lighthouse was not just a building; it also became a symbol of the town’s shared effort."
      }
    ]
  },
  {
    "id": "zh12",
    "lang": "zh",
    "title": "雨天的书店",
    "subtitle": "The bookstore on a rainy day",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "📖",
    "color": "#e8e5d9",
    "desc": "一场大雨让两个陌生人在书店里开始交谈。",
    "source": "Original graded story",
    "sourceSentences": [
      {
        "text": "星期六下午，外面突然下起了大雨。",
        "translation": "On Saturday afternoon, it suddenly began to rain heavily outside."
      },
      {
        "text": "小雨没有带伞，只好跑进街角的一家书店。",
        "translation": "Xiaoyu had no umbrella, so she had to run into a bookstore on the corner."
      },
      {
        "text": "店里很安静，空气中有纸张和咖啡的味道。",
        "translation": "The shop was quiet, and the air smelled of paper and coffee."
      },
      {
        "text": "她找了一本旅行杂志，坐在窗边慢慢地看。",
        "translation": "She found a travel magazine and sat by the window to read it slowly."
      },
      {
        "text": "过了一会儿，一个男孩问她能不能一起坐在那张桌子旁边。",
        "translation": "After a while, a boy asked whether he could sit at the same table."
      },
      {
        "text": "他们发现彼此都喜欢山，也都想去云南旅行。",
        "translation": "They discovered that they both liked mountains and both wanted to travel to Yunnan."
      },
      {
        "text": "男孩叫小宇，他的背包里有一本画满路线的笔记本。",
        "translation": "The boy was named Xiaoyu, and his backpack contained a notebook full of routes he had drawn."
      },
      {
        "text": "他给她看了一条沿着河谷走的小路。",
        "translation": "He showed her a small path that followed a river valley."
      },
      {
        "text": "小雨觉得这个地方很美，便记下了地名。",
        "translation": "Xiaoyu thought the place was beautiful, so she wrote down its name."
      },
      {
        "text": "雨停以后，太阳从云后面出来，街道上出现了许多水洼。",
        "translation": "After the rain stopped, the sun came out from behind the clouds, and many puddles appeared in the street."
      },
      {
        "text": "两个人一起走到公交车站，还交换了旅行网站的联系方式。",
        "translation": "The two walked to the bus stop together and exchanged contact details for their travel websites."
      },
      {
        "text": "他们没有想到，一场普通的雨会带来一个新的朋友。",
        "translation": "They had not expected an ordinary rainstorm to bring them a new friend."
      },
      {
        "text": "几个月后，他们真的一起去了云南，看见了笔记本里的那条河。",
        "translation": "A few months later, they really went to Yunnan together and saw the river from the notebook."
      },
      {
        "text": "回到家以后，小雨把那本旅行杂志放在书架上，提醒自己勇敢地认识新朋友。",
        "translation": "After returning home, Xiaoyu put the travel magazine on her shelf to remind herself to be brave about meeting new people."
      },
      {
        "text": "有时候，一段新的旅程会从一个躲雨的地方开始。",
        "translation": "Sometimes a new journey begins in a place where you go to escape the rain."
      }
    ]
  },
  {
    "id": "ja10",
    "lang": "ja",
    "title": "北風と太陽",
    "subtitle": "The North Wind and the Sun",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🌤️",
    "color": "#e8e5d9",
    "desc": "北風と太陽が、旅人の心を動かす方法を比べます。",
    "source": "イソップ寓話の伝統的な筋書きに基づくオリジナルの学習者向け再話",
    "sourceSentences": [
      {
        "text": "ある日、北風と太陽は、どちらが強いかについて言い争いました。",
        "translation": "One day, the North Wind and the Sun argued about which of them was stronger."
      },
      {
        "text": "そのとき、道を歩いている旅人が二人の目に入りました。",
        "translation": "Just then, a traveler walking along the road caught their attention."
      },
      {
        "text": "旅人は厚いコートを着て、寒そうに襟を閉じていました。",
        "translation": "The traveler wore a thick coat and kept the collar closed against the cold."
      },
      {
        "text": "北風は、自分の力でコートを脱がせてみせると言いました。",
        "translation": "The North Wind said he would use his power to make the traveler take off the coat."
      },
      {
        "text": "そして、強い風を何度も旅人に吹きつけました。",
        "translation": "Then he blew strong gusts of wind at the traveler again and again."
      },
      {
        "text": "しかし、風が強くなるほど、旅人はコートをしっかり押さえました。",
        "translation": "However, the stronger the wind became, the more firmly the traveler held his coat closed."
      },
      {
        "text": "北風は疲れてしまい、とうとうあきらめました。",
        "translation": "The North Wind became tired and finally gave up."
      },
      {
        "text": "次に太陽が雲の間から顔を出し、道を暖かく照らしました。",
        "translation": "Next, the Sun appeared between the clouds and warmly lit the road."
      },
      {
        "text": "旅人は少しずつ体が暖かくなるのを感じました。",
        "translation": "The traveler felt his body gradually becoming warmer."
      },
      {
        "text": "やがて彼は襟をゆるめ、コートの前を開きました。",
        "translation": "Before long, he loosened his collar and opened the front of his coat."
      },
      {
        "text": "太陽は無理に何かをさせようとせず、静かに光り続けました。",
        "translation": "The Sun did not try to force him to do anything and simply continued shining."
      },
      {
        "text": "しばらくすると、旅人は木陰で休み、コートを脱ぎました。",
        "translation": "After a while, the traveler rested in the shade of a tree and took off his coat."
      },
      {
        "text": "太陽は、強さだけでなく、優しさにも力があることを示しました。",
        "translation": "The Sun showed that kindness, not only strength, can have power."
      },
      {
        "text": "北風は、相手を無理に変えようとすると、反対の結果になることを学びました。",
        "translation": "The North Wind learned that trying to force someone to change can produce the opposite result."
      },
      {
        "text": "それから二人は、違う方法にもそれぞれの良さがあると認めました。",
        "translation": "After that, the two acknowledged that different approaches each have their own value."
      }
    ]
  },
  {
    "id": "ja11",
    "lang": "ja",
    "title": "小さな駅の忘れ物",
    "subtitle": "The lost property at a small station",
    "level": "B1",
    "band": "Intermediate",
    "emoji": "🚉",
    "color": "#e8e5d9",
    "desc": "駅員が忘れ物を通して町の人々をつなぎます。",
    "source": "Original graded story",
    "sourceSentences": [
      {
        "text": "山に囲まれた小さな町に、古い駅が一つありました。",
        "translation": "There was an old station in a small town surrounded by mountains."
      },
      {
        "text": "駅員の佐藤さんは、毎朝ホームを歩いて安全を確かめていました。",
        "translation": "The station attendant, Mr. Sato, walked along the platform every morning to check that it was safe."
      },
      {
        "text": "ある雨の日、ベンチの下に赤い手袋が片方だけ落ちていました。",
        "translation": "On a rainy day, a single red glove had been dropped under a bench."
      },
      {
        "text": "佐藤さんはそれを忘れ物の箱に入れ、日付を書いた紙を貼りました。",
        "translation": "Mr. Sato put it in the lost-property box and attached a note with the date."
      },
      {
        "text": "次の日には、小さな水筒と古い写真も届けられました。",
        "translation": "The next day, a small water bottle and an old photograph were also brought in."
      },
      {
        "text": "忘れ物は少しずつ増え、箱の中はいっぱいになっていきました。",
        "translation": "The lost items gradually increased, and the box began to fill up."
      },
      {
        "text": "佐藤さんは、持ち主が見つからない物をどうすればよいか考えました。",
        "translation": "Mr. Sato wondered what he should do with the things whose owners could not be found."
      },
      {
        "text": "そこで、駅の入口に忘れ物の写真を貼る小さな掲示板を作りました。",
        "translation": "So he made a small noticeboard at the station entrance and put photographs of the lost items on it."
      },
      {
        "text": "数日後、赤い手袋を見た女の子が母親と一緒に駅へやって来ました。",
        "translation": "A few days later, a girl who saw the red glove came to the station with her mother."
      },
      {
        "text": "写真の持ち主は、近くの病院で働く看護師でした。",
        "translation": "The owner of the photograph was a nurse who worked at a nearby hospital."
      },
      {
        "text": "彼女は写真を受け取ると、若いころの家族旅行について話してくれました。",
        "translation": "When she received the photograph, she told them about a family trip from her youth."
      },
      {
        "text": "佐藤さんは、物を返すたびに町の人の暮らしを少し知ることができました。",
        "translation": "Each time Mr. Sato returned an item, he learned a little more about the lives of the townspeople."
      },
      {
        "text": "掲示板は、いつの間にか町の人が立ち止まって話す場所になりました。",
        "translation": "Before long, the noticeboard had become a place where townspeople stopped and talked."
      },
      {
        "text": "佐藤さんは、駅の仕事は電車を安全に動かすことだけではないと思いました。",
        "translation": "Mr. Sato realized that working at the station was not only about keeping trains running safely."
      },
      {
        "text": "人と人をつなぐことも、小さな駅の大切な役割だったのです。",
        "translation": "Connecting people was also an important role of the little station."
      }
    ]
  },
  {
    "id": "ja12",
    "lang": "ja",
    "title": "森の図書館",
    "subtitle": "The forest library",
    "level": "A2",
    "band": "Intermediate",
    "emoji": "🌲",
    "color": "#e8e5d9",
    "desc": "子どもたちが森の中に小さな本の交換所を作ります。",
    "source": "Original graded story",
    "sourceSentences": [
      {
        "text": "夏休みの初め、三人の友達は森の近くで遊んでいました。",
        "translation": "At the beginning of summer vacation, three friends were playing near a forest."
      },
      {
        "text": "木の下に古い木箱が置いてあるのを見つけました。",
        "translation": "They found an old wooden box placed under a tree."
      },
      {
        "text": "箱の中には、雨で少しぬれた絵本が何冊か入っていました。",
        "translation": "Inside the box were several picture books that had become a little wet from the rain."
      },
      {
        "text": "友達の一人が、誰かが本を自由に読める場所を作ったのではないかと言いました。",
        "translation": "One of the friends suggested that someone had made a place where anyone could read books freely."
      },
      {
        "text": "三人は箱を家に持ち帰り、きれいに拭いて乾かしました。",
        "translation": "The three took the box home, wiped it clean, and dried it."
      },
      {
        "text": "次の日、近所の大人に相談して、森の入口に置いてもよいか聞きました。",
        "translation": "The next day, they asked an adult in the neighborhood whether they could put it at the entrance to the forest."
      },
      {
        "text": "大人たちは安全を確認し、雨が入らないように小さな屋根を付けてくれました。",
        "translation": "The adults checked that it was safe and added a small roof to keep the rain out."
      },
      {
        "text": "子どもたちは家にある本を一冊ずつ持ってきて、箱に並べました。",
        "translation": "The children each brought a book from home and arranged them in the box."
      },
      {
        "text": "本を借りる人は、読み終わったら返すか、代わりの本を入れる約束です。",
        "translation": "Anyone who borrowed a book promised to return it or put another book in its place after reading."
      },
      {
        "text": "最初は利用する人が少なかったのですが、夏の終わりには本が何度も入れ替わりました。",
        "translation": "At first, few people used it, but by the end of summer the books had been exchanged many times."
      },
      {
        "text": "森を散歩する人は、休憩しながら新しい物語を読むようになりました。",
        "translation": "People walking in the forest began reading new stories while taking a break."
      },
      {
        "text": "三人は、箱の横に「本を大切にして、次の人にも楽しんでもらおう」と書きました。",
        "translation": "The three wrote beside the box, “Take care of the books so the next person can enjoy them too.”"
      },
      {
        "text": "秋になると、近くの小学校も本を寄付してくれました。",
        "translation": "When autumn came, a nearby elementary school also donated books."
      },
      {
        "text": "小さな木箱は、町の人が知識や楽しみを分け合う場所になりました。",
        "translation": "The small wooden box became a place where townspeople shared knowledge and enjoyment."
      },
      {
        "text": "三人は、本を一冊読むことから新しい友達や考えが生まれると知りました。",
        "translation": "The three learned that reading a single book could lead to new friends and new ideas."
      }
    ]
  }
];
  function tokenize(text, lang) {
    const isCJK = lang === 'zh' || lang === 'ja';
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      const segmenter = new Intl.Segmenter(lang === 'zh' ? 'zh-CN' : lang === 'ja' ? 'ja-JP' : lang, {granularity:'word'});
      return Array.from(segmenter.segment(text))
        .filter(x => x.segment.trim())
        .map(x => {
          const token = x.segment;
          const punctuation = /^[\p{P}\p{S}]+$/u.test(token);
          return [token, '', punctuation ? 'punct' : 'word'];
        });
    }
    if (isCJK) return Array.from(text).filter(x=>!/^\s+$/.test(x)).map(x=>[x,'',/^[。、「」！？；：，．…（）]+$/.test(x)?'punct':'word']);
    return (text.match(/[\p{L}\p{N}]+(?:['’][\p{L}]+)?|[^\s]/gu)||[]).map(x=>[x,'',/^[\p{P}\p{S}]+$/u.test(x)?'punct':'word']);
  }
  const stories = raw.map(item => ({
    id:item.id, lang:item.lang, title:item.title, subtitle:item.subtitle,
    level:item.level, band:item.band, emoji:item.emoji, color:item.color, desc:item.desc, source:item.source || 'Original graded story',
    sentences:item.sourceSentences.map(s=>({t:tokenize(s.text,item.lang),tr:s.translation}))
  }));
  window.LinguaStoryLibrary = stories;
  window.LinguaTokenize = tokenize;
})();
