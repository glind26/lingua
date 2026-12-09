/* Adds full continuations to the original prototype micro-stories so none remain 2–3 sentences. */
(function(){
  const data = {
    fr1: [
      ['Marie descend dans la rue et entre dans la boulangerie du coin.','Marie goes downstairs and enters the bakery on the corner.'],
      ['Le boulanger lui sourit et lui prépare une baguette encore chaude.','The baker smiles at her and prepares a still-warm baguette.'],
      ['Elle s’arrête ensuite au café pour acheter un petit jus d’orange.','She then stops at the café to buy a small orange juice.'],
      ['Sur le chemin du retour, elle rencontre son voisin qui promène son chien.','On her way back, she meets her neighbor, who is walking his dog.'],
      ['Ils parlent du beau temps et décident de se retrouver au parc le soir.','They talk about the nice weather and decide to meet at the park in the evening.']
    ],
    fr2: [
      ['À la gare, Élise achète un billet et cherche le numéro de son quai.','At the station, Élise buys a ticket and looks for her platform number.'],
      ['Le train part avec quelques minutes de retard, mais elle trouve une place près de la fenêtre.','The train leaves a few minutes late, but she finds a seat near the window.'],
      ['Elle envoie un message à Claire pour lui donner son heure d’arrivée.','She sends Claire a message to tell her what time she will arrive.'],
      ['À l’arrivée, Claire l’attend devant la gare avec deux cafés.','When she arrives, Claire is waiting for her outside the station with two coffees.'],
      ['Elles marchent jusqu’à un petit restaurant et parlent pendant tout le déjeuner.','They walk to a small restaurant and talk throughout lunch.']
    ],
    fr3: [
      ['Un soir, il choisit une rue différente et découvre une petite librairie.','One evening, he chooses a different street and discovers a small bookshop.'],
      ['La propriétaire lui recommande un café tranquille au bout de la rue.','The owner recommends a quiet café at the end of the street.'],
      ['Nicolas commence à reconnaître les commerçants et à les saluer.','Nicolas begins to recognize the shopkeepers and greet them.'],
      ['Il remarque aussi des jardins cachés derrière de vieilles portes.','He also notices gardens hidden behind old doors.'],
      ['Maintenant, le trajet lui semble moins long parce qu’il n’est jamais exactement le même.','Now the journey seems shorter because it is never exactly the same.']
    ],
    fr4: [
      ['Paul choisit des pommes rouges pendant que sa sœur regarde les fleurs.','Paul chooses red apples while his sister looks at the flowers.'],
      ['Le vendeur leur offre une petite poire pour goûter sa nouvelle récolte.','The seller gives them a small pear to taste from his new harvest.'],
      ['Ils achètent aussi du pain encore chaud chez le boulanger du marché.','They also buy still-warm bread from the market baker.'],
      ['Avant de partir, ils s’assoient quelques minutes près de la fontaine.','Before leaving, they sit for a few minutes near the fountain.'],
      ['À la maison, ils préparent un déjeuner simple avec tous leurs achats.','At home, they prepare a simple lunch with everything they bought.']
    ],
    fr5: [
      ['À l’arrivée, Lucie descend du train et respire l’air frais de la mer.','When she arrives, Lucie gets off the train and breathes in the fresh sea air.'],
      ['Elle laisse son sac dans une petite chambre près de la plage.','She leaves her bag in a small room near the beach.'],
      ['Ensuite, elle marche sur le sable et ramasse quelques coquillages.','Then she walks on the sand and collects a few seashells.'],
      ['Le soir, elle mange du poisson dans un restaurant qui donne sur le port.','In the evening, she eats fish in a restaurant overlooking the harbor.'],
      ['Elle rentre le lendemain avec des photos et l’envie de revenir bientôt.','She returns the next day with photographs and the desire to come back soon.']
    ],
    de1: [
      ['Über der Tür klingelt eine kleine Glocke, wenn Anna hereinkommt.','A small bell above the door rings when Anna comes in.'],
      ['Der Besitzer kennt ihren Namen und fragt nach ihrem letzten Buch.','The owner knows her name and asks about her last book.'],
      ['Anna geht langsam durch die Regale und liest die Titel auf den Buchrücken.','Anna walks slowly between the shelves and reads the titles on the book spines.'],
      ['Heute findet sie einen Roman über eine Reise durch die Berge.','Today she finds a novel about a journey through the mountains.'],
      ['Sie kauft das Buch und freut sich schon auf den ruhigen Abend zu Hause.','She buys the book and is already looking forward to a quiet evening at home.']
    ],
    de2: [
      ['Am Samstagmorgen packen sie ihre Rucksäcke und gehen zum Wanderweg.','On Saturday morning, they pack their backpacks and head to the hiking trail.'],
      ['Der Weg führt durch einen Wald und endet an einem schönen Aussichtspunkt.','The path leads through a forest and ends at a beautiful viewpoint.'],
      ['Mia macht viele Fotos von den Bergen, während ihr Bruder eine Pause macht.','Mia takes many photos of the mountains while her brother takes a break.'],
      ['Am Nachmittag mieten sie ein kleines Boot und fahren über den See.','In the afternoon, they rent a small boat and travel across the lake.'],
      ['Am Sonntag kehren sie müde, aber zufrieden nach Hause zurück.','On Sunday, they return home tired but happy.']
    ],
    de3: [
      ['Sie legt das Telefon in eine Schublade und macht zuerst das Fenster auf.','She puts her phone in a drawer and opens the window first.'],
      ['Beim Frühstück liest sie die Zeitung und trinkt ihren Kaffee in Ruhe.','At breakfast, she reads the newspaper and drinks her coffee peacefully.'],
      ['Danach schreibt sie drei wichtige Aufgaben in ein kleines Notizbuch.','After that, she writes three important tasks in a small notebook.'],
      ['Im Büro kann sie sich besser konzentrieren und macht weniger Pausen.','At the office, she can concentrate better and takes fewer breaks.'],
      ['Am Abend ist sie nicht so müde und hat noch Zeit für einen Spaziergang.','In the evening, she is not so tired and still has time for a walk.']
    ],
    de4: [
      ['Zuerst schneidet Jonas Karotten, Kartoffeln und eine Zwiebel.','First, Jonas cuts carrots, potatoes, and an onion.'],
      ['Dann gibt er das Gemüse in einen großen Topf mit Wasser.','Then he puts the vegetables into a large pot of water.'],
      ['Während die Suppe kocht, ruft er seine Mutter an.','While the soup cooks, he calls his mother.'],
      ['Sie erzählt ihm ein neues Rezept, das er am nächsten Wochenende ausprobieren möchte.','She tells him about a new recipe that he wants to try next weekend.'],
      ['Nach dem Essen räumt er die Küche auf und liest noch ein Kapitel.','After dinner, he cleans the kitchen and reads one more chapter.']
    ],
    de5: [
      ['Am nächsten Morgen gehen sie früh zum See und hören die Vögel.','The next morning, they go to the lake early and listen to the birds.'],
      ['Mia findet einen Weg durch den Wald, der zu einem Aussichtspunkt führt.','Mia finds a path through the forest that leads to a viewpoint.'],
      ['Dort machen sie eine Pause und essen ihre belegten Brote.','There they take a break and eat their sandwiches.'],
      ['Später kaufen sie auf einem Bauernhof frische Eier und Äpfel.','Later, they buy fresh eggs and apples at a farm.'],
      ['Die beiden beschließen, im nächsten Monat wieder aufs Land zu fahren.','The two decide to visit the countryside again next month.']
    ],
    it1: [
      ['Al banco della frutta, Luca sceglie alcune mele rosse e pesche mature.','At the fruit stall, Luca chooses some red apples and ripe peaches.'],
      ['Sua madre saluta il venditore, che conosce la famiglia da molti anni.','His mother greets the seller, who has known the family for many years.'],
      ['Poi comprano una pagnotta calda e un pezzo di formaggio locale.','Then they buy a warm loaf of bread and a piece of local cheese.'],
      ['Prima di tornare a casa, si fermano a bere un caffè nella piazza.','Before going home, they stop to drink a coffee in the square.'],
      ['A pranzo preparano un tavolo grande e invitano anche la nonna.','For lunch, they set a large table and invite their grandmother too.']
    ],
    it2: [
      ['Quando arrivano, il nonno li aspetta davanti alla porta con un sorriso.','When they arrive, their grandfather is waiting in front of the door with a smile.'],
      ['La nonna prepara una torta semplice con le mele del giardino.','Their grandmother makes a simple cake with apples from the garden.'],
      ['Nel pomeriggio, i bambini aiutano a raccogliere le verdure nell’orto.','In the afternoon, the children help pick vegetables in the garden.' ],
      ['Dopo cena, tutta la famiglia si siede sulla terrazza a guardare il cielo.','After dinner, the whole family sits on the terrace and looks at the sky.'],
      ['Prima di dormire, Sara dice che vorrebbe restare lì ancora qualche giorno.','Before going to sleep, Sara says she would like to stay there for a few more days.']
    ],
    it3: [
      ['Una sera, Giulia rifiuta un invito e decide di restare a casa.','One evening, Giulia turns down an invitation and decides to stay home.'],
      ['Prepara una cena semplice e ascolta la musica che le piace.','She prepares a simple dinner and listens to music she likes.'],
      ['All’inizio teme che la sua amica possa offendersi.','At first, she worries that her friend might be offended.'],
      ['Il giorno dopo, però, l’amica capisce e le propone un altro momento.','The next day, however, her friend understands and suggests another time.'],
      ['Giulia si sente più serena e capisce che un limite può proteggere un rapporto.','Giulia feels more at ease and understands that a boundary can protect a relationship.']
    ],
    it4: [
      ['Sara segue un sentiero vicino al laghetto e ascolta il rumore dell’acqua.','Sara follows a path near the little lake and listens to the sound of the water.'],
      ['Un cane corre verso di lei e il suo proprietario lo richiama subito.','A dog runs toward her, and its owner quickly calls it back.'],
      ['Poco dopo, Sara incontra un’amica che non vedeva da alcune settimane.','A little later, Sara meets a friend she has not seen for several weeks.'],
      ['Si siedono su una panchina e parlano dei programmi per l’estate.','They sit on a bench and talk about their plans for the summer.'],
      ['Quando torna a casa, Sara si sente più leggera e di buon umore.','When she gets home, Sara feels lighter and in a good mood.']
    ],
    it5: [
      ['Elena mostra a tutti una fotografia della sua città e dei suoi amici.','Elena shows everyone a photograph of her city and her friends.'],
      ['Un collega le spiega come funziona la macchina del caffè.','A colleague explains how the coffee machine works.' ],
      ['Durante la riunione, Elena prende appunti e fa alcune domande.','During the meeting, Elena takes notes and asks a few questions.'],
      ['Nel pomeriggio riceve un piccolo incarico e lo completa con attenzione.','In the afternoon, she receives a small task and completes it carefully.'],
      ['Alla fine della giornata, ringrazia il gruppo per l’accoglienza.','At the end of the day, she thanks the team for welcoming her.']
    ],
    es1: [
      ['Sofía se sienta en un banco y escucha a los pájaros.','Sofía sits on a bench and listens to the birds.'],
      ['Un perro pequeño se acerca y mueve la cola con alegría.','A small dog comes over and happily wags its tail.'],
      ['Su dueño saluda a Sofía y empiezan a hablar del barrio.','Its owner greets Sofía, and they begin talking about the neighborhood.'],
      ['Después, ella compra un helado en un puesto cerca de la entrada.','Afterward, she buys an ice cream from a stand near the entrance.'],
      ['Cuando el sol empieza a bajar, vuelve a casa caminando despacio.','When the sun begins to set, she walks slowly back home.']
    ],
    es2: [
      ['Lucía mira los horarios en una pantalla y pregunta por un autobús.','Lucía checks the times on a screen and asks about a bus.' ],
      ['Un empleado le explica que puede llegar a la ciudad vecina en una hora.','An employee explains that she can reach the neighboring city in an hour.'],
      ['Ella compra otro billete y llama a su prima para contarle el cambio.','She buys another ticket and calls her cousin to explain the change.'],
      ['El autobús sale poco después y atraviesa varios pueblos pequeños.','The bus leaves shortly afterward and passes through several small villages.'],
      ['Lucía llega más tarde de lo previsto, pero su prima la recibe con una gran sonrisa.','Lucía arrives later than planned, but her cousin welcomes her with a big smile.']
    ],
    es3: [
      ['Cada sábado, los vecinos colocan mesas en la plaza principal.','Every Saturday, the neighbors set up tables in the main square.'],
      ['Los agricultores venden verduras, miel y queso de sus propias granjas.','Farmers sell vegetables, honey, and cheese from their own farms.'],
      ['Daniel ayuda a una mujer mayor a llevar sus bolsas hasta un banco.','Daniel helps an older woman carry her bags to a bench.'],
      ['Poco a poco, más personas empiezan a comprar allí.','Little by little, more people begin shopping there.'],
      ['El mercado no recupera todas las tiendas antiguas, pero devuelve vida a las calles.','The market does not bring back every old shop, but it brings life back to the streets.']
    ],
    es4: [
      ['Clara se sienta junto a una estudiante que también es nueva.','Clara sits next to a student who is also new.' ],
      ['La profesora escribe algunas palabras en la pizarra.','The teacher writes a few words on the board.'],
      ['Después, los alumnos practican una conversación en parejas.','Then the students practice a conversation in pairs.'],
      ['Clara comete algunos errores, pero su compañera la ayuda con paciencia.','Clara makes a few mistakes, but her partner patiently helps her.'],
      ['Al terminar la clase, Clara ya conoce a dos personas y se siente más tranquila.','When class ends, Clara already knows two people and feels more relaxed.']
    ],
    es5: [
      ['El primer día, los tres compañeros preparan una lista de tareas para la casa.','On the first day, the three roommates make a list of household chores.'],
      ['Deciden limpiar la cocina por turnos y comprar juntos algunos productos básicos.','They decide to take turns cleaning the kitchen and buy some basic supplies together.'],
      ['Una noche preparan una cena de pasta y cada uno cuenta algo de su ciudad.','One evening, they make a pasta dinner, and each person tells something about their city.'],
      ['A veces tienen horarios diferentes, así que aprenden a respetar el descanso de los demás.','Sometimes they have different schedules, so they learn to respect one another’s rest.'],
      ['Poco a poco, el piso empieza a sentirse como un hogar.','Little by little, the apartment begins to feel like a home.']
    ],
    zh1: [
      ['我坐公共汽车去公司。','I take the bus to the office.'],
      ['路上有很多人，但是我通常能找到座位。','There are many people on the way, but I can usually find a seat.'],
      ['到了公司以后，我先和同事打招呼。','After I arrive at the office, I first greet my coworkers.'],
      ['中午我们一起吃饭，有时候也聊周末的计划。','At noon we eat together, and sometimes we talk about weekend plans.'],
      ['下班以后，我回家做饭，晚上看一会儿书。','After work, I go home to cook and read for a while in the evening.']
    ],
    zh2: [
      ['星期六早上，我们坐火车去那个小镇。','On Saturday morning, we take the train to the small town.'],
      ['车站旁边有一条很安静的老街。','There is a very quiet old street beside the station.'],
      ['我们在一家小饭馆吃了当地的面条。','We ate local noodles in a small restaurant.'],
      ['下午，我们参观了博物馆，还拍了很多照片。','In the afternoon, we visited a museum and took many photographs.'],
      ['晚上回到旅馆时，我们已经有点累了，但是都很开心。','When we returned to the inn in the evening, we were a little tired but very happy.']
    ],
    zh3: [
      ['居民先开了一次会议，听取大家的意见。','The residents first held a meeting and listened to everyone’s opinions.'],
      ['有人建议多种树，也有人希望增加儿童活动的地方。','Some people suggested planting more trees, while others wanted more places for children to play.'],
      ['周末，年轻人和老人一起清理广场。','On the weekend, young people and older residents cleaned the square together.'],
      ['后来，广场上有了新的长椅和小花园。','Later, the square got new benches and a small garden.'],
      ['现在，人们常常在那里见面，孩子们也有地方玩耍。','Now people often meet there, and children have a place to play.']
    ],
    zh4: [
      ['我们找到一张靠窗的桌子坐下来。','We find a table by the window and sit down.'],
      ['服务员拿来菜单，问我们想喝什么。','The server brings the menu and asks what we would like to drink.'],
      ['我朋友推荐一种新蛋糕，我们决定一起尝一尝。','My friend recommends a new cake, and we decide to try it together.'],
      ['外面的雨慢慢停了，街上的人又多了起来。','The rain outside slowly stops, and more people return to the street.'],
      ['喝完饮料以后，我们去附近的书店看看。','After finishing our drinks, we go to look around a nearby bookshop.']
    ],
    zh5: [
      ['早上，我们在山脚下集合，检查水和食物。','In the morning, we meet at the foot of the mountain and check our water and food.'],
      ['一开始，路很平坦，大家走得很快。','At first, the path is flat, and everyone walks quickly.'],
      ['后来坡越来越陡，我们不得不停下来休息。','Later the slope becomes steeper and steeper, and we have to stop and rest.'],
      ['一个朋友给大家分了一些坚果，补充体力。','One friend shares some nuts with everyone to restore our energy.'],
      ['下山以后，我们在车站附近吃了一顿热饭。','After coming down the mountain, we eat a hot meal near the station.']
    ],
    ja1: [
      ['店に入ると、店員さんが笑顔であいさつしてくれます。','When I enter the café, the staff member greets me with a smile.'],
      ['私は窓の近くの席に座って、メニューを見ます。','I sit near the window and look at the menu.'],
      ['今日はコーヒーと小さなケーキを注文します。','Today I order coffee and a small cake.'],
      ['店の中では静かな音楽が流れています。','Quiet music is playing inside the café.'],
      ['少し本を読んでから、ゆっくり家に帰ります。','After reading for a little while, I slowly go home.']
    ],
    ja2: [
      ['駅を出ると、町の地図が大きな看板にありました。','When we left the station, there was a town map on a large sign.'],
      ['私たちは地図を見ながら、お寺まで歩きました。','We walked to the temple while looking at the map.'],
      ['お寺の庭には古い木がたくさんあり、とても静かでした。','There were many old trees in the temple garden, and it was very quiet.'],
      ['昼ご飯のあとで、お土産の小さな箱を買いました。','After lunch, we bought a small box as a souvenir.'],
      ['帰りの電車で、次に行きたい町について話しました。','On the train home, we talked about the next town we wanted to visit.']
    ],
    ja3: [
      ['住民たちは古い建物の写真を集めて、町の歴史を調べています。','Residents are collecting photographs of old buildings and researching the town’s history.'],
      ['壊れそうな家を直すために、専門家にも相談しました。','They also consulted experts about repairing houses that might fall apart.'],
      ['若い人たちは週末に掃除を手伝い、年配の人は昔の話を聞かせます。','Young people help clean on weekends, while older residents tell stories about the past.'],
      ['春には、保存した建物を見てもらう小さな見学会を開く予定です。','In spring, they plan to hold a small tour so people can see the preserved buildings.'],
      ['町の人々は、新しいものと古いものを一緒に大切にしたいと思っています。','The townspeople want to value new things and old things together.']
    ],
    ja4: [
      ['窓の外では、雨が屋根に静かに当たっています。','Outside the window, rain is gently hitting the roof.'],
      ['私は温かいお茶を入れて、好きな本を開きます。','I make some warm tea and open a book I like.'],
      ['猫は椅子の上で丸くなって、気持ちよさそうに眠っています。','The cat curls up on the chair and sleeps comfortably.'],
      ['午後になると、雨が止んで空が少し明るくなりました。','In the afternoon, the rain stops and the sky becomes a little brighter.'],
      ['私は上着を着て、近所を短く散歩することにしました。','I put on a jacket and decide to take a short walk around the neighborhood.']
    ],
    ja5: [
      ['駅に着いてから、私たちは観光案内所で地図をもらいました。','After arriving at the station, we got a map at the tourist information center.'],
      ['古いお寺では、静かに歩いて庭の景色を楽しみました。','At the old temple, we walked quietly and enjoyed the garden scenery.'],
      ['昼には小さな食堂で、町の名物料理を食べました。','At noon, we ate the town’s special dish at a small restaurant.'],
      ['午後は公園の池の周りを歩き、写真を何枚か撮りました。','In the afternoon, we walked around the park pond and took several photographs.'],
      ['短い旅行でしたが、新しい場所を知ることができてよかったです。','It was a short trip, but I was glad to discover a new place.']
    ]
  };
  window.LinguaLegacyExpansion = function(stories){
    for (const story of stories) {
      const additions=data[story.id];
      if (!additions) continue;
      for (const pair of additions) {
        story.sentences.push({t:window.LinguaTokenize(pair[0],story.lang),tr:pair[1]});
      }
    }
  };
})();
