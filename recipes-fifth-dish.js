/* A fifth dish for the cuisines that had four, chosen for variety: cheap staples, breakfasts, and
   desserts as well as dinners. Like the other recipe files, meat dishes are halal-friendly (no
   pork or alcohol), and traditional pork is swapped and mentioned in the description. */
RECIPES.push(
 {id:"mechouia",title:"Mechouia (Tunisian Grilled Pepper Salad)",cuisine:"North African",diet:["vegetarian","halal","glutenfree"],serves:4,cost:2.00,meal:["lunch","side"],tags:["salad"],
  desc:"Tunisia's smoky salad: peppers, tomatoes, onion, and garlic charred until blackened, then chopped with olive oil, lemon, and caraway, and topped with eggs and olives. Often topped with tuna too. Eaten with bread as a starter or a light lunch.",
  pantry:["bell peppers","tomatoes","onion","garlic","olive oil","lemon","caraway","eggs","olives"],
  ingredients:["4 bell peppers (green or a mix), whole","1 hot green chile (optional)","3 tomatoes, whole","1 onion, peeled and halved","4 garlic cloves, unpeeled","3 tbsp olive oil","1 tbsp lemon juice","½ tsp ground caraway or cumin","½ tsp salt","2 eggs","¼ cup black olives","1 can (140 g / 5 oz) oil-packed tuna, drained (optional; leave it out to keep it vegetarian)"],
  steps:[
   {name:"Char the vegetables",desc:"Heat the broiler to high. Put the peppers, chile, tomatoes, onion, and garlic on a foil-lined tray and broil, turning every few minutes, until blackened all over and soft.",min:20},
   {name:"Boil the eggs",desc:"Meanwhile, boil the eggs 10 min, then cool them in cold water and peel.",min:10},
   {name:"Steam and peel",desc:"Put the vegetables in a bowl and cover with a plate so the skins loosen. When cool enough to handle, peel the peppers, tomatoes, and garlic, and pull out the pepper seeds.",min:10},
   {name:"Chop and dress",desc:"Chop everything finely together on a board until it's like a chunky relish. Stir in the olive oil, lemon juice, caraway, and salt.",min:5,timer:false},
   {name:"Serve",desc:"Spread on a plate and top with quartered eggs, olives, and tuna if you're using it. Serve with bread.",min:2,timer:false}]},

 {id:"changua",title:"Changua (Colombian Milk and Egg Breakfast Soup)",cuisine:"Colombian",diet:["vegetarian","halal"],serves:2,cost:0.85,meal:["breakfast"],tags:["soup","eggs"],
  desc:"A Bogotá breakfast for chilly mornings: eggs poached in hot milk with scallions, topped with cilantro, with pieces of stale bread soaking in the bowl. Comforting, cheap, and ready in 15 minutes.",
  pantry:["milk","eggs","scallions","cilantro","bread"],
  ingredients:["2 cups (480 ml) whole milk","1 cup (240 ml) water","2 scallions, finely chopped","½ tsp salt","4 eggs","2 tbsp chopped cilantro","To serve: 2 slices stale bread, torn"],
  steps:[
   {name:"Heat the milk",desc:"Bring the milk, water, scallions, and salt just to a simmer over medium heat. Watch it so it doesn't boil over.",min:5},
   {name:"Poach the eggs",desc:"Crack the eggs in one at a time, cover, and simmer gently until the whites are set and the yolks are as firm as you like (3–4 min for soft, 6 min for firm).",min:5},
   {name:"Serve",desc:"Put the torn bread in two bowls, ladle in the soup with 2 eggs each, and top with cilantro.",min:1,timer:false}]},

 {id:"empanadas-de-platano",title:"Empanadas de Plátano (Salvadoran Sweet Plantain Empanadas)",cuisine:"Salvadoran",diet:["vegetarian","halal","glutenfree"],serves:6,cost:0.50,meal:["dessert","snack"],tags:["sweets","fried"],
  desc:"A Salvadoran treat: ripe plantains mashed into a soft dough, wrapped around vanilla-cinnamon milk custard, fried golden, and rolled in sugar. Some families fill them with refried beans instead.",
  pantry:["plantains","milk","cornstarch","sugar","cinnamon","vanilla","oil"],
  ingredients:["3 ripe plantains (yellow with lots of black spots), peeled and cut in thirds","1 cup (240 ml) milk","3 tbsp sugar, plus ¼ cup (50 g) for rolling","2 tbsp cornstarch","½ tsp ground cinnamon","½ tsp vanilla extract","Oil for frying, about 2 cups (480 ml)"],
  steps:[
   {name:"Boil the plantains",desc:"Boil the plantains in water until very soft.",min:12},
   {name:"Make the custard",desc:"Meanwhile, whisk the milk, 3 tbsp sugar, cornstarch, and cinnamon in a small pot. Cook over medium heat, stirring all the time, until thick like pudding. Stir in the vanilla and let it cool.",min:6},
   {name:"Mash the plantains",desc:"Drain the plantains well and mash until smooth. Let them cool until you can handle them.",min:10},
   {name:"Fill",desc:"With wet hands, flatten a golf-ball piece of plantain into a 10 cm (4 in) circle. Put a spoon of custard in the middle, fold it into a half-moon, and pinch the edges closed. Makes about 12.",min:12,timer:false},
   {name:"Fry",desc:"Heat 2.5 cm (1 in) of oil to 350°F (175°C). Fry a few at a time, 2–3 min per batch, turning, until deep golden. Drain on paper towels.",min:12,timer:false},
   {name:"Serve",desc:"Roll the warm empanadas in sugar and serve.",min:2,timer:false}]},

 {id:"habichuelas-con-dulce",title:"Habichuelas con Dulce (Dominican Sweet Cream of Beans)",cuisine:"Dominican",diet:["vegetarian","halal","glutenfree"],serves:6,cost:1.25,meal:["dessert"],tags:["sweets","beans"],
  desc:"The Dominican Easter-season dessert, shared with neighbors during Lent: red beans blended smooth and simmered with coconut milk, evaporated milk, sweet potato, raisins, and warm spices. Served cold with milk cookies.",
  pantry:["kidney beans","coconut milk","evaporated milk","sweet potato","raisins","sugar","cinnamon","cloves","vanilla"],
  ingredients:["2 cans (425 g / 15 oz each) red kidney beans, drained and rinsed","3 cups (720 ml) water","1 can (400 ml / 13.5 oz) coconut milk","1 can (354 ml / 12 oz) evaporated milk","¾ cup (150 g) sugar","1 cinnamon stick","4 whole cloves","¼ tsp salt","1 small sweet potato (200 g), peeled and in small cubes","¼ cup (40 g) raisins","1 tsp vanilla extract"],
  steps:[
   {name:"Blend the beans",desc:"Blend the beans with the water until completely smooth. Pour through a sieve into a pot, pressing to get all the liquid out.",min:5,timer:false},
   {name:"Simmer",desc:"Add the coconut milk, evaporated milk, sugar, cinnamon, cloves, salt, and sweet potato. Simmer over medium-low heat, stirring often so it doesn't stick, until the sweet potato is tender.",min:20},
   {name:"Finish",desc:"Stir in the raisins and vanilla and simmer until it's like a thin pudding. It thickens as it cools. Take out the cinnamon and cloves.",min:5},
   {name:"Chill",desc:"Let it cool, then chill in the fridge.",min:60},
   {name:"Serve",desc:"Serve cold in cups, with milk cookies or galletitas on top if you have them.",min:1,timer:false}]},

 {id:"mayi-moulen",title:"Mayi Moulen ak Sòs Pwa (Haitian Cornmeal with Bean Sauce)",cuisine:"Haitian",diet:["vegetarian","vegan","halal","glutenfree"],serves:4,cost:1.10,meal:["dinner","lunch"],tags:["beans"],
  desc:"An everyday Haitian plate that fills you up for very little money: soft, savory cornmeal cooked with herbs and pepper, topped with a smooth black bean sauce. Like polenta with gravy.",
  pantry:["cornmeal","black beans","onion","garlic","thyme","parsley","scallions","oil"],
  ingredients:["2 cans (425 g / 15 oz each) black beans, with their liquid","2 cups (480 ml) water, for the sauce","2 tbsp oil, divided","1 onion, finely chopped","4 garlic cloves, minced","1 tsp dried thyme","2 scallions, chopped","¼ cup chopped parsley","1 whole Scotch bonnet pepper (optional)","1½ tsp salt, divided","½ tsp black pepper","1½ cups (210 g) fine or medium cornmeal","4 cups (960 ml) water, for the cornmeal"],
  steps:[
   {name:"Blend the beans",desc:"Blend the beans and their liquid with 2 cups water until smooth.",min:3,timer:false},
   {name:"Cook the bean sauce",desc:"Heat 1 tbsp oil in a pot and cook half the onion and garlic until soft. Pour in the beans, add the thyme, Scotch bonnet, and ½ tsp salt, and simmer, stirring now and then, until it coats a spoon.",min:15},
   {name:"Cook the cornmeal",desc:"Meanwhile, heat 1 tbsp oil in another pot and cook the rest of the onion and garlic with the scallions and parsley for 2 min. Add 4 cups water, 1 tsp salt, and pepper and bring to a boil. Slowly whisk in the cornmeal, then lower the heat, cover, and cook, stirring every few minutes, until thick and soft.",min:20},
   {name:"Serve",desc:"Take out the Scotch bonnet. Scoop the cornmeal into bowls and ladle the bean sauce over the top.",min:1,timer:false}]},

 {id:"linsensuppe",title:"Linsensuppe (German Lentil Soup with Sausage)",cuisine:"German",diet:["halal"],serves:6,cost:1.75,meal:["dinner","lunch"],tags:["soup","beans","onepot"],
  desc:"A thick German lentil soup with carrots, celery root, and potatoes, finished with a splash of vinegar and slices of sausage. Usually made with pork sausages; beef frankfurters work the same way.",
  pantry:["brown lentils","potatoes","carrots","celery","onion","beef broth","beef sausages","vinegar","bay leaf"],
  ingredients:["2 tbsp oil","1 onion, chopped","2 carrots, diced","2 celery stalks (or 1 small celery root), diced","1½ cups (300 g) brown or green lentils, rinsed","2 potatoes, peeled and diced","8 cups (1.9 L) beef or vegetable broth","1 bay leaf","1 tsp dried marjoram or thyme","4 beef frankfurters or beef sausages, sliced (halal-certified to keep it halal)","2 tbsp apple cider vinegar","1 tsp salt","½ tsp black pepper","2 tbsp chopped parsley"],
  steps:[
   {name:"Soften the vegetables",desc:"Heat the oil in a large pot and cook the onion, carrots, and celery until softened.",min:8},
   {name:"Simmer the lentils",desc:"Add the lentils, potatoes, broth, bay leaf, and marjoram. Bring to a boil, then simmer partly covered until the lentils are soft and the potatoes are starting to break.",min:35},
   {name:"Add the sausage",desc:"Add the sliced sausage and simmer until heated through.",min:5},
   {name:"Serve",desc:"Take out the bay leaf. Stir in the vinegar, salt, and pepper, and taste. Serve topped with parsley.",min:1,timer:false}]},

 {id:"irish-apple-cake",title:"Irish Apple Cake",cuisine:"Irish",diet:["vegetarian","halal"],serves:8,cost:0.65,meal:["dessert"],tags:["sweets","oven"],
  desc:"A homey Irish cake baked in every farmhouse kitchen in apple season: a buttery batter packed with sliced apples and topped with crunchy sugar. Served warm with custard or whipped cream.",
  pantry:["apples","flour","butter","sugar","eggs","milk","baking powder","cinnamon"],
  ingredients:["2 cups (250 g) all-purpose flour","2 tsp baking powder","½ tsp ground cinnamon","¼ tsp salt","½ cup (115 g) butter, softened","¾ cup (150 g) sugar, plus 2 tbsp for the top","2 eggs","½ cup (120 ml) milk","3 apples (about 500 g), peeled, cored, and thinly sliced","To serve: custard or whipped cream"],
  steps:[
   {name:"Heat the oven",desc:"Heat the oven to 350°F (175°C). Butter a 23 cm (9 in) round cake pan and line the bottom with parchment.",min:3,timer:false},
   {name:"Mix the batter",desc:"Whisk the flour, baking powder, cinnamon, and salt. Beat the butter and sugar until fluffy, beat in the eggs one at a time, then stir in the flour and milk until just mixed. It's a thick batter.",min:8,timer:false},
   {name:"Layer the apples",desc:"Spread half the batter in the pan, cover it with the apples, and spoon the rest of the batter over the top in blobs. Sprinkle with 2 tbsp sugar.",min:4,timer:false},
   {name:"Bake",desc:"Bake until golden and a toothpick in the center comes out clean.",min:45},
   {name:"Cool and serve",desc:"Cool in the pan, then slice and serve warm with custard or cream.",min:15}]},

 {id:"rakott-krumpli",title:"Rakott Krumpli (Hungarian Layered Potato Bake)",cuisine:"Hungarian",diet:["halal"],serves:6,cost:1.50,meal:["dinner"],tags:["oven"],
  desc:"Hungarian home cooking at its coziest: layers of sliced potatoes, boiled eggs, and smoky sausage, covered in sour cream and baked until bubbling. Usually made with pork kolbász; smoked beef sausage works well.",
  pantry:["potatoes","eggs","smoked sausage","sour cream","butter","paprika"],
  ingredients:["1.2 kg (2½ lb) waxy potatoes, scrubbed","6 eggs","250 g (½ lb) smoked beef sausage, sliced (halal-certified to keep it halal)","2 cups (480 ml) sour cream","½ cup (120 ml) milk","3 tbsp butter, melted","1 tsp salt","½ tsp black pepper","1 tsp sweet paprika"],
  steps:[
   {name:"Boil the potatoes and eggs",desc:"Boil the potatoes in their skins until just tender. Add the eggs to the same pot for the last 10 min.",min:25},
   {name:"Cool and slice",desc:"Cool the potatoes and eggs in cold water. Peel and slice the potatoes thickly; peel and slice the eggs. Heat the oven to 375°F (190°C).",min:10,timer:false},
   {name:"Layer",desc:"Mix the sour cream, milk, salt, and pepper. Butter a baking dish. Layer a third of the potatoes, then half the eggs and sausage, a spoon of the sour cream mix, and repeat, ending with potatoes. Pour the rest of the sour cream and the butter over the top and dust with paprika.",min:8,timer:false},
   {name:"Bake",desc:"Bake until golden on top and bubbling at the edges.",min:30},
   {name:"Rest and serve",desc:"Let it rest so it cuts neatly. Serve with a cucumber or pickle salad.",min:5}]},

 {id:"zapiekanka",title:"Zapiekanka (Polish Mushroom and Cheese Toasts)",cuisine:"Polish",diet:["vegetarian","halal"],serves:4,cost:2.25,meal:["lunch","dinner","snack"],tags:["sandwich","oven"],
  desc:"Poland's favorite street snack, sold from kiosk windows since the 1970s: half a long baguette topped with buttery fried mushrooms and onions and melted cheese, finished with a zigzag of ketchup and chives.",
  pantry:["baguette","mushrooms","onion","butter","cheese","ketchup","chives"],
  ingredients:["500 g (2 loaves) baguettes, halved lengthwise and across (8 pieces)","2 tbsp butter","450 g (1 lb) mushrooms, finely chopped","1 onion, finely chopped","½ tsp salt","¼ tsp black pepper","2 cups (200 g) grated mild cheese (Gouda, Edam, or mozzarella)","To serve: ketchup and chopped chives"],
  steps:[
   {name:"Cook the mushrooms",desc:"Melt the butter in a large skillet over medium-high heat. Cook the mushrooms and onion with the salt and pepper until all the liquid cooks off and they start to brown.",min:12},
   {name:"Top the bread",desc:"Heat the oven to 425°F (220°C). Put the baguette pieces cut side up on a baking tray, spread with the mushrooms, and cover with cheese.",min:4,timer:false},
   {name:"Bake",desc:"Bake until the cheese is melted and the bread edges are crisp.",min:8},
   {name:"Serve",desc:"Zigzag ketchup over the top, sprinkle with chives, and eat hot.",min:1,timer:false}]},

 {id:"macarona-bechamel",title:"Macarona Béchamel (Egyptian Baked Pasta with Beef)",cuisine:"Egyptian",diet:["halal"],serves:8,cost:1.75,meal:["dinner"],tags:["pasta","oven"],
  desc:"Egypt's favorite family-gathering bake: penne layered with spiced tomato-beef sauce under a thick, creamy béchamel, baked until golden on top. It holds together in neat squares.",
  pantry:["penne","ground beef","onion","tomato paste","butter","flour","milk","eggs","cinnamon","allspice"],
  ingredients:["450 g (1 lb) penne","1 tbsp oil","1 onion, finely chopped","500 g (1 lb) ground beef (halal-certified to keep it halal)","2 tbsp tomato paste","1 can (400 g / 14 oz) crushed tomatoes","½ tsp ground cinnamon","½ tsp ground allspice","2 tsp salt, divided","½ tsp black pepper","6 tbsp (85 g) butter","½ cup (65 g) all-purpose flour","4 cups (960 ml) whole milk","¼ tsp ground nutmeg","1 egg, beaten"],
  steps:[
   {name:"Cook the pasta",desc:"Boil the penne in salted water for 2 min less than the package says. Drain.",min:10},
   {name:"Make the meat sauce",desc:"Meanwhile, cook the onion in the oil until soft. Add the beef and cook, breaking it up, until no pink remains. Stir in the tomato paste, tomatoes, cinnamon, allspice, 1 tsp salt, and the pepper, and simmer until thick.",min:15},
   {name:"Make the béchamel",desc:"Heat the oven to 375°F (190°C). Melt the butter in a pot, whisk in the flour for 1 min, then slowly whisk in the milk. Cook, whisking, until thick like custard. Off the heat, whisk in the nutmeg, 1 tsp salt, and the egg.",min:10},
   {name:"Layer",desc:"Stir a cup of béchamel into the pasta. Spread half the pasta in a 23×33 cm (9×13 in) dish, then all the meat sauce, then the rest of the pasta. Pour the rest of the béchamel over the top and smooth it.",min:5,timer:false},
   {name:"Bake",desc:"Bake until the top is golden brown in spots.",min:35},
   {name:"Rest and serve",desc:"Let it rest so it cuts into clean squares.",min:10}]},

 {id:"okro-stew",title:"Okro Stew (Ghanaian Okra and Beef Stew)",cuisine:"Ghanaian",diet:["halal","glutenfree"],serves:6,cost:2.50,meal:["dinner"],tags:["stew"],
  desc:"A Ghanaian staple: tender beef simmered in a peppery tomato and onion sauce, then thickened with sliced okra until silky. Often cooked with palm oil and smoked fish, and eaten with banku, kenkey, or rice.",
  pantry:["beef stew meat","okra","tomatoes","onion","garlic","ginger","tomato paste","palm oil"],
  ingredients:["700 g (1½ lb) beef stew meat, in 2.5 cm (1 in) cubes (halal-certified to keep it halal)","1 tsp salt, plus more to taste","1 onion, half chopped and half blended with the tomatoes","3 garlic cloves","1 tbsp grated ginger","3 cups (720 ml) water","3 tbsp red palm oil or vegetable oil","3 ripe tomatoes, blended","2 tbsp tomato paste","1 Scotch bonnet pepper, minced (or less to taste)","450 g (1 lb) fresh or frozen okra, sliced","To serve: rice or banku"],
  steps:[
   {name:"Simmer the beef",desc:"Put the beef in a pot with the chopped onion, garlic, ginger, salt, and water. Cover and simmer until tender.",min:45},
   {name:"Make the sauce",desc:"In another pot, heat the oil and fry the tomato paste for 2 min. Add the blended tomatoes and onion and the Scotch bonnet and cook, stirring, until thick and the oil shows on top.",min:15},
   {name:"Combine",desc:"Add the beef and its liquid to the sauce and simmer so the flavors blend.",min:10},
   {name:"Add the okra",desc:"Stir in the okra and simmer until tender and the stew is thick and silky. Taste for salt.",min:8},
   {name:"Serve",desc:"Serve with rice or banku.",min:1,timer:false}]},

 {id:"nyama-choma",title:"Nyama Choma with Kachumbari (Kenyan Grilled Beef with Tomato Salad)",cuisine:"Kenyan",diet:["halal","glutenfree"],serves:4,cost:4.00,meal:["dinner"],tags:["grill"],
  desc:"Kenya's weekend gathering food, cooked at roadside grills: meat simply seasoned and grilled over coals, cut into bite-size pieces, and eaten with fresh kachumbari salad and ugali. Goat is classic; beef is easier to find.",
  pantry:["beef steak","garlic","lemon","tomatoes","red onion","cilantro","chile"],
  ingredients:["900 g (2 lb) beef sirloin or chuck steak about 2.5 cm (1 in) thick (halal-certified to keep it halal)","2 garlic cloves, crushed","Juice of 1 lemon, divided","1½ tsp salt, divided","½ tsp black pepper","1 tbsp oil","3 ripe tomatoes, diced","1 red onion, thinly sliced","¼ cup chopped cilantro","1 green chile, finely chopped (optional)","To serve: ugali and lemon wedges"],
  steps:[
   {name:"Season the meat",desc:"Rub the beef with the garlic, half the lemon juice, 1 tsp salt, the pepper, and the oil, and let it sit while you make the salad.",min:15,prep:true},
   {name:"Make the kachumbari",desc:"Soak the onion in cold salted water 5 min to soften its bite, then drain. Toss with the tomatoes, cilantro, chile, the rest of the lemon juice, and ½ tsp salt.",min:6,timer:false},
   {name:"Grill",desc:"Heat a grill or grill pan over high heat. Grill the beef, turning every few minutes, until well browned and cooked to at least 145°F (63°C) inside, or 160°F (71°C) if you like it well done, as it usually is in Kenya.",min:15},
   {name:"Rest and serve",desc:"Rest the meat 5 min, then cut into bite-size pieces. Serve with kachumbari, ugali, and lemon.",min:5}]},

 {id:"chicken-qorma",title:"Qorma-e Murgh (Afghan Chicken Qorma)",cuisine:"Afghan",diet:["halal","glutenfree"],serves:4,cost:2.25,meal:["dinner"],tags:["curry"],
  desc:"An Afghan home-style qorma: chicken simmered in a sauce built on deeply browned onions, tomato, yogurt, garlic, and coriander. Milder and more onion-sweet than an Indian korma, and eaten with rice or bread.",
  pantry:["chicken thighs","onions","tomatoes","yogurt","garlic","ginger","coriander","turmeric","rice"],
  ingredients:["900 g (2 lb) bone-in chicken thighs, skin removed (halal-certified to keep it halal)","4 tbsp oil","2 large onions, thinly sliced","4 garlic cloves, minced","1 tbsp grated ginger","2 tsp ground coriander","½ tsp ground turmeric","½ tsp ground black pepper","2 tomatoes, chopped","½ cup (120 g) plain yogurt","1 cup (240 ml) water","1½ tsp salt","½ cup chopped cilantro","To serve: white rice"],
  steps:[
   {name:"Brown the onions",desc:"Heat the oil in a heavy pot over medium heat and cook the onions, stirring often, until deep golden brown. Don't rush this; it gives the sauce its flavor and color.",min:20},
   {name:"Brown the chicken",desc:"Add the chicken, garlic, ginger, coriander, turmeric, and pepper and cook, turning the chicken, until lightly browned.",min:8},
   {name:"Simmer",desc:"Add the tomatoes and cook until they soften. Stir in the yogurt a spoon at a time, then the water and salt. Cover and simmer until the chicken is tender and cooked through: no pink by the bone (165°F / 74°C).",min:30},
   {name:"Serve",desc:"Uncover and simmer a few minutes if the sauce is thin. Top with cilantro and serve with rice.",min:3,timer:false}]},

 {id:"hainanese-chicken-rice",title:"Hainanese Chicken Rice",cuisine:"Malaysian",diet:["halal"],serves:4,cost:2.00,meal:["dinner","lunch"],tags:["rice"],
  desc:"A hawker-stall favorite in Malaysia and Singapore: gently poached, silky chicken with rice cooked in the chicken broth, garlic, and ginger, served with a fiery chili sauce and soy. Simple, but every part is full of flavor.",
  pantry:["chicken thighs","rice","garlic","ginger","scallions","chicken broth","soy sauce","chiles","lime","cucumber"],
  ingredients:["900 g (2 lb) bone-in, skin-on chicken thighs (halal-certified to keep it halal)","5 cm (2 in) ginger, half sliced and half grated","6 garlic cloves, half smashed and half minced","3 scallions","1½ tsp salt, divided","8 cups (1.9 L) water","1 tbsp oil","1½ cups (300 g) jasmine rice, rinsed","3 red chiles, roughly chopped","2 tbsp lime juice","1 tsp sugar","2 tbsp soy sauce","1 tsp sesame oil","1 cucumber, sliced"],
  steps:[
   {name:"Poach the chicken",desc:"Bring the water to a boil with the sliced ginger, smashed garlic, scallions, and 1 tsp salt. Add the chicken, bring back to a bare simmer, cover, and cook very gently until cooked through: 165°F (74°C) at the thickest part, no pink by the bone.",min:25},
   {name:"Cool the chicken",desc:"Lift the chicken into a bowl of ice water for 5 min so the skin turns silky, then drain. Keep the broth.",min:5},
   {name:"Cook the rice",desc:"Heat the oil and stir the minced garlic and half the grated ginger for 1 min. Add the rice and stir to coat, then add 2¼ cups (540 ml) of the chicken broth and ½ tsp salt. Cover and cook on low until the rice is tender.",min:18},
   {name:"Make the chili sauce",desc:"Blend the chiles, the rest of the grated ginger, lime juice, sugar, and 2 tbsp of the broth until smooth.",min:3,timer:false},
   {name:"Serve",desc:"Brush the chicken with soy sauce and sesame oil and cut into pieces. Serve on the rice with cucumber, chili sauce, and a small bowl of the hot broth.",min:5,timer:false}]},

 {id:"kiribath",title:"Kiribath with Lunu Miris (Sri Lankan Coconut Milk Rice)",cuisine:"Sri Lankan",diet:["vegetarian","vegan","halal","glutenfree"],serves:4,cost:0.75,meal:["breakfast"],tags:["rice"],
  desc:"Sri Lanka's dish for new beginnings, made on New Year's morning, birthdays, and the first day of each month: rice cooked soft in coconut milk, pressed flat, and cut into diamonds, with a spicy onion-chili relish.",
  pantry:["rice","coconut milk","red onion","chili flakes","lime"],
  ingredients:["2 cups (400 g) short-grain or white rice, rinsed","3 cups (720 ml) water","1 can (400 ml / 13.5 oz) coconut milk","1 tsp salt, divided","1 red onion, very finely chopped","1–2 tsp chili flakes","1 tbsp lime juice"],
  steps:[
   {name:"Cook the rice",desc:"Simmer the rice in the water, covered, until the water is absorbed and the rice is very soft.",min:20},
   {name:"Add the coconut milk",desc:"Stir in the coconut milk and ¾ tsp salt and cook on low, stirring, until thick and creamy and the milk is absorbed.",min:10},
   {name:"Press",desc:"Spread the rice on a plate or tray about 2.5 cm (1 in) thick and smooth the top with a banana leaf or the back of an oiled spoon. Let it cool a little and firm up.",min:10},
   {name:"Make the lunu miris",desc:"Pound or mix the onion, chili flakes, lime juice, and ¼ tsp salt into a rough paste.",min:4,timer:false},
   {name:"Serve",desc:"Cut the rice into diamonds and serve with the lunu miris.",min:1,timer:false}]},

 {id:"taiwanese-sesame-noodles",title:"Ma Jiang Mian (Taiwanese Sesame Noodles)",cuisine:"Taiwanese",diet:["vegetarian","halal"],serves:4,cost:0.90,meal:["lunch","dinner"],tags:["noodles"],
  desc:"A Taiwanese noodle-shop classic, eaten warm or cold: chewy noodles tossed in a nutty sesame sauce with soy, black vinegar, garlic, and chili oil, topped with crisp cucumber. Ready in 15 minutes.",
  pantry:["noodles","tahini","soy sauce","vinegar","sugar","garlic","chili oil","cucumber","scallions"],
  ingredients:["450 g (1 lb) wheat noodles or thin spaghetti","¼ cup (60 g) Chinese sesame paste or tahini","3 tbsp soy sauce","1 tbsp black vinegar or rice vinegar","1 tbsp sugar","1 tbsp sesame oil","2 garlic cloves, grated","1–2 tbsp chili oil","3 tbsp warm water","1 cucumber, cut in thin matchsticks","2 scallions, sliced","1 tbsp toasted sesame seeds"],
  steps:[
   {name:"Cook the noodles",desc:"Boil the noodles as the package says. Drain and rinse under cold water if you want them cold, or toss them straight into the sauce if you want them warm.",min:8},
   {name:"Make the sauce",desc:"Meanwhile, whisk the sesame paste, soy sauce, vinegar, sugar, sesame oil, garlic, chili oil, and warm water until smooth and pourable.",min:3,timer:false},
   {name:"Toss and serve",desc:"Toss the noodles in the sauce. Top with cucumber, scallions, and sesame seeds.",min:2,timer:false}]}
);
