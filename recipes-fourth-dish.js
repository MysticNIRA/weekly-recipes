/* A fourth dish for each cuisine that had only three, so none feels like a short list. Like the
   other recipe files, meat dishes are halal-friendly (no pork or alcohol), and traditional pork
   or anchovy is swapped and mentioned in the description. */
RECIPES.push(
 {id:"msemen",title:"Msemen (North African Square Flatbreads)",cuisine:"North African",diet:["vegetarian","halal"],serves:8,cost:0.35,meal:["breakfast","snack"],tags:["bread"],
  desc:"Flaky, chewy square flatbreads from Morocco and Algeria: the dough is stretched paper-thin, sprinkled with semolina, folded into layers, and cooked on a dry pan. Eaten warm for breakfast with honey and butter, or with mint tea.",
  pantry:["flour","semolina","yeast","oil","butter","honey"],
  ingredients:["3 cups (375 g) all-purpose flour","1 cup (170 g) fine semolina, divided","1 tsp salt","1 tsp sugar","½ tsp instant yeast","1¼ cups (300 ml) warm water","½ cup (120 ml) vegetable oil, for folding","4 tbsp (55 g) butter, melted","To serve: honey and butter, or soft cheese"],
  steps:[
   {name:"Make the dough",desc:"Mix the flour, ½ cup semolina, salt, sugar, and yeast. Add the warm water and knead until very smooth and stretchy, about 8 min. It should be soft but not sticky.",min:10,timer:false},
   {name:"Rest the dough",desc:"Divide into 8 balls, coat them with a little of the oil, and cover with a towel so the dough relaxes and stretches without tearing.",min:15},
   {name:"Fold the squares",desc:"Mix the rest of the oil with the melted butter. Oil the counter and your hands. Flatten a ball and stretch it until you can almost see through it. Brush with the butter mix and sprinkle with semolina. Fold the left and right sides into the middle, then the top and bottom, to make a square. Repeat with the rest.",min:15,timer:false},
   {name:"Let them rest",desc:"Cover the squares and leave them while the pan heats, so they don't shrink back when pressed.",min:10},
   {name:"Cook",desc:"Heat a dry skillet over medium heat. Press each square out to about twice its size and cook 2–3 min per side until golden in spots and cooked through. Stack under a towel to stay soft.",min:20,timer:false},
   {name:"Serve",desc:"Serve warm with honey and butter drizzled over, or with soft cheese.",min:1,timer:false}]},

 {id:"sudado-de-pollo",title:"Sudado de Pollo (Colombian Chicken and Potato Stew)",cuisine:"Colombian",diet:["halal","glutenfree"],serves:4,cost:2.75,meal:["dinner"],tags:["stew","onepot"],
  desc:"Colombia's everyday home stew: chicken and potatoes simmered in hogao, a soft sauce of tomato, onion, scallion, and garlic, until the potatoes start to melt into it. Served over white rice with avocado.",
  pantry:["chicken thighs","potatoes","tomatoes","onion","scallions","garlic","cumin","paprika","cilantro","rice"],
  ingredients:["900 g (2 lb) bone-in chicken thighs and drumsticks, skin removed (halal-certified to keep it halal)","1 tsp ground cumin","1 tsp salt, plus more to taste","½ tsp black pepper","2 tbsp oil","1 onion, finely chopped","4 scallions, chopped","3 garlic cloves, minced","3 ripe tomatoes, chopped (or 1 can, 400 g / 14 oz, diced tomatoes)","1 tsp sweet paprika or achiote (annatto) powder","2 cups (480 ml) water","700 g (1½ lb) potatoes, peeled and cut in large chunks","½ cup chopped cilantro","To serve: white rice and sliced avocado"],
  steps:[
   {name:"Season the chicken",desc:"Rub the chicken with the cumin, salt, and pepper.",min:3,timer:false},
   {name:"Make the hogao",desc:"Heat the oil in a large pot over medium heat. Cook the onion and scallions until soft, then add the garlic, tomatoes, and paprika and cook, stirring, until saucy.",min:10},
   {name:"Simmer the chicken",desc:"Add the chicken and turn it in the sauce. Pour in the water, cover, and simmer.",min:20},
   {name:"Add the potatoes",desc:"Add the potatoes, cover, and simmer until they're soft and some break into the sauce, and the chicken is cooked through: no pink by the bone (165°F / 74°C).",min:25},
   {name:"Serve",desc:"Stir in the cilantro and taste for salt. Serve over rice with avocado.",min:2,timer:false}]},

 {id:"quesadilla-salvadorena",title:"Quesadilla Salvadoreña (Sweet Cheese Cake)",cuisine:"Salvadoran",diet:["vegetarian","halal"],serves:12,cost:0.55,meal:["dessert","breakfast"],tags:["sweets","oven"],
  desc:"Not a tortilla dish: in El Salvador a quesadilla is a sweet, rich pound cake made with rice flour, sour cream, and salty hard cheese, topped with sesame seeds. Eaten with coffee in the afternoon or for breakfast. Parmesan stands in for queso duro.",
  pantry:["rice flour","flour","butter","sugar","eggs","sour cream","parmesan","milk","sesame seeds"],
  ingredients:["1 cup (125 g) all-purpose flour","1 cup (160 g) rice flour","2 tsp baking powder","½ tsp salt","½ cup (115 g) butter, softened","1 cup (200 g) sugar","3 eggs","1 cup (240 ml) sour cream (or Salvadoran crema)","1 cup (100 g) finely grated parmesan (in place of queso duro)","½ cup (120 ml) milk","1 tbsp sesame seeds"],
  steps:[
   {name:"Heat the oven",desc:"Heat the oven to 350°F (175°C). Butter a 23×33 cm (9×13 in) pan.",min:3,timer:false},
   {name:"Mix the batter",desc:"Whisk both flours, the baking powder, and salt. In another bowl beat the butter and sugar until fluffy, then beat in the eggs one at a time. Beat in the sour cream, cheese, and milk, then fold in the flour mixture until just combined.",min:8,timer:false},
   {name:"Bake",desc:"Spread the batter in the pan and sprinkle with sesame seeds. Bake until golden and a toothpick in the center comes out clean.",min:35},
   {name:"Cool",desc:"Let it cool in the pan so it slices cleanly.",min:15},
   {name:"Serve",desc:"Cut into squares. Serve warm or at room temperature, with coffee.",min:1,timer:false}]},

 {id:"chicharron-de-pollo",title:"Chicharrón de Pollo (Dominican Crispy Chicken Bites)",cuisine:"Dominican",diet:["halal"],serves:4,cost:2.00,meal:["dinner","snack"],tags:["fried"],
  desc:"A Dominican favorite from the corner fritura: small pieces of chicken soaked in lime, garlic, and oregano, dusted with flour, and fried until crackly. Served with lime wedges and tostones or rice and beans.",
  pantry:["chicken thighs","limes","garlic","oregano","flour","oil"],
  ingredients:["700 g (1½ lb) boneless chicken thighs, cut in 5 cm (2 in) pieces (halal-certified to keep it halal)","Juice of 3 limes","4 garlic cloves, crushed","1 tsp dried oregano","1½ tsp salt","½ tsp black pepper","1 cup (125 g) all-purpose flour","Oil for frying, about 3 cups (720 ml)","Lime wedges, to serve"],
  steps:[
   {name:"Marinate the chicken",desc:"Toss the chicken with the lime juice, garlic, oregano, salt, and pepper. Let it sit in the fridge.",min:30,prep:true},
   {name:"Coat",desc:"Heat 2.5 cm (1 in) of oil in a heavy pot to 350°F (175°C). Lift the chicken out of the marinade and toss it in the flour, shaking off the extra.",min:8,timer:false},
   {name:"Fry",desc:"Fry in batches without crowding, 6–8 min per batch, turning once, until deep golden and cooked through: no pink inside (165°F / 74°C). Drain on paper towels.",min:20,timer:false},
   {name:"Serve",desc:"Sprinkle with a pinch of salt and serve hot with lime wedges.",min:1,timer:false}]},

 {id:"legim",title:"Legim (Haitian Vegetable Stew with Beef)",cuisine:"Haitian",diet:["halal","glutenfree"],serves:6,cost:3.00,meal:["dinner"],tags:["stew","onepot"],
  desc:"Haiti's thick, comforting vegetable stew: eggplant, cabbage, chayote, carrots, and spinach cooked down with tender beef until soft enough to mash together. Served over white rice or rice and beans.",
  pantry:["beef stew meat","eggplant","cabbage","chayote","carrots","spinach","bell pepper","onion","garlic","limes","thyme","tomato paste"],
  ingredients:["700 g (1½ lb) beef stew meat, in 2.5 cm (1 in) cubes (halal-certified to keep it halal)","Juice of 2 limes","1 tsp salt, plus more to taste","½ tsp black pepper","4 garlic cloves, minced","1 tsp dried thyme","2 tbsp oil","1 onion, chopped","2 tbsp tomato paste","2 cups (480 ml) water","1 medium eggplant, peeled and cubed","¼ head cabbage, chopped","2 chayotes (or 2 zucchini), peeled and cubed","2 carrots, sliced","1 green bell pepper, chopped","1 whole Scotch bonnet pepper (optional, left whole for gentle heat)","2 cups (60 g) spinach, chopped","To serve: white rice"],
  steps:[
   {name:"Season the beef",desc:"Toss the beef with the lime juice, salt, pepper, garlic, and thyme.",min:3,timer:false},
   {name:"Brown the beef",desc:"Heat the oil in a large pot over medium-high heat and brown the beef on all sides.",min:8},
   {name:"Simmer the beef",desc:"Add the onion and tomato paste and stir 1 min. Add the water, cover, and simmer until the beef is almost tender.",min:45},
   {name:"Add the vegetables",desc:"Add the eggplant, cabbage, chayote, carrots, bell pepper, and whole Scotch bonnet. Cover and simmer, stirring now and then, until everything is very soft.",min:25},
   {name:"Mash and finish",desc:"Take out the Scotch bonnet. Mash the vegetables roughly with a potato masher, leaving the beef in pieces. Stir in the spinach and cook until wilted and thick. Taste for salt.",min:5},
   {name:"Serve",desc:"Serve over white rice.",min:1,timer:false}]},

 {id:"konigsberger-klopse",title:"Königsberger Klopse (German Meatballs in Lemon Caper Sauce)",cuisine:"German",diet:["halal"],serves:4,cost:2.50,meal:["dinner"],tags:[],
  desc:"A classic from old Königsberg: tender meatballs poached in broth, then served in a creamy white sauce sharp with lemon and capers. Traditionally made with pork and anchovy; this version uses beef. Served with boiled potatoes and pickled beets.",
  pantry:["ground beef","bread","milk","onion","eggs","beef broth","butter","flour","capers","lemon","cream","potatoes"],
  ingredients:["2 slices white bread, crusts removed","½ cup (120 ml) milk","500 g (1 lb) ground beef (halal-certified to keep it halal)","1 small onion, very finely chopped","1 egg","1 tsp salt","½ tsp black pepper","6 cups (1.4 L) beef broth","1 bay leaf","3 tbsp butter","3 tbsp all-purpose flour","2 tbsp capers, drained, plus 1 tbsp of their brine","1 tbsp lemon juice","½ cup (120 ml) heavy cream","1 egg yolk","To serve: boiled potatoes and pickled beets"],
  steps:[
   {name:"Shape the meatballs",desc:"Soak the bread in the milk, then squeeze it out. Mix it with the beef, onion, egg, salt, and pepper, and shape 12 meatballs with wet hands.",min:10,timer:false},
   {name:"Poach",desc:"Bring the broth and bay leaf to a gentle simmer. Lower in the meatballs and poach until cooked through: no pink in the center (160°F / 71°C). Lift them out and keep 3 cups of the broth.",min:15},
   {name:"Make the sauce",desc:"Melt the butter in a pan, stir in the flour for 1 min, then slowly whisk in the 3 cups of broth. Simmer, whisking, until smooth and thick.",min:5},
   {name:"Finish",desc:"Off the heat, whisk the cream with the egg yolk and stir it in with the capers, brine, and lemon juice. Add the meatballs and warm gently without boiling.",min:3,timer:false},
   {name:"Serve",desc:"Serve with boiled potatoes and pickled beets.",min:1,timer:false}]},

 {id:"irish-seafood-chowder",title:"Irish Seafood Chowder",cuisine:"Irish",diet:["halal"],serves:4,cost:3.00,meal:["lunch","dinner"],tags:["soup"],
  desc:"Found in pubs all along Ireland's coast: a creamy soup of leek, potato, and chunks of white fish and salmon, often made with smoked haddock. Eaten with buttered brown bread or soda bread.",
  pantry:["fish","salmon","potatoes","leek","onion","celery","butter","flour","milk","cream","dill"],
  ingredients:["3 tbsp butter","1 onion, chopped","1 leek, sliced and well rinsed","2 celery stalks, chopped","2 tbsp all-purpose flour","3 cups (720 ml) fish or vegetable broth","450 g (1 lb) potatoes, peeled and diced","450 g (1 lb) mixed skinless fish (cod, haddock, salmon), in chunks","1 cup (240 ml) whole milk","½ cup (120 ml) heavy cream","2 tbsp chopped dill or parsley","1 tsp salt","½ tsp black pepper","To serve: Irish soda bread or brown bread"],
  steps:[
   {name:"Soften the vegetables",desc:"Melt the butter in a large pot over medium heat and cook the onion, leek, and celery until soft but not browned.",min:8},
   {name:"Simmer the potatoes",desc:"Stir in the flour for 1 min, then slowly whisk in the broth. Add the potatoes and simmer until tender.",min:12},
   {name:"Cook the fish",desc:"Add the fish, milk, and cream. Simmer very gently, without boiling, until the fish is opaque and flakes easily (145°F / 63°C).",min:6},
   {name:"Serve",desc:"Stir in the herbs, salt, and pepper, gently so the fish stays in chunks. Serve with bread.",min:2,timer:false}]},

 {id:"langos",title:"Lángos (Hungarian Fried Flatbread)",cuisine:"Hungarian",diet:["vegetarian","halal"],serves:6,cost:0.90,meal:["snack","lunch"],tags:["bread","fried"],
  desc:"Hungary's favorite street food, sold at markets and beaches: a puffy fried dough round, brushed with garlic water and piled with sour cream and grated cheese. A little mashed potato keeps it soft inside.",
  pantry:["flour","yeast","potatoes","milk","garlic","sour cream","cheese","oil"],
  ingredients:["3 cups (375 g) all-purpose flour","1 packet (7 g / 2¼ tsp) instant yeast","1 tsp sugar","1 tsp salt","1 medium potato (150 g), boiled and mashed","1 cup (240 ml) warm milk","Oil for frying, about 2 cups (480 ml)","3 garlic cloves, crushed with 2 tbsp water and a pinch of salt","1 cup (240 ml) sour cream","1½ cups (150 g) grated cheese (Trappista, Gouda, or mild cheddar)"],
  steps:[
   {name:"Make the dough",desc:"Mix the flour, yeast, sugar, salt, and mashed potato. Add the warm milk and knead until soft and smooth, about 5 min.",min:8,timer:false},
   {name:"Let it rise",desc:"Cover and leave somewhere warm until doubled.",min:45},
   {name:"Shape",desc:"Heat 1 cm (½ in) of oil in a wide skillet to 350°F (175°C). With oiled hands, divide the dough into 6 and stretch each into a 15 cm (6 in) round, thinner in the middle.",min:5,timer:false},
   {name:"Fry",desc:"Fry one or two at a time, 2 min per side, until puffed and golden. Drain on paper towels.",min:15,timer:false},
   {name:"Top and serve",desc:"Brush each hot lángos with garlic water, spread with sour cream, and pile on the cheese. Eat right away.",min:3,timer:false}]},

 {id:"kopytka",title:"Kopytka (Polish Potato Dumplings with Golden Onions)",cuisine:"Polish",diet:["vegetarian","halal"],serves:4,cost:0.85,meal:["dinner","side"],tags:["dumplings"],
  desc:"Little potato dumplings whose name means \"little hooves\" for their diagonal shape. Soft and pillowy, they're tossed in butter with golden onions and served with sour cream, or next to a stew to soak up the sauce.",
  pantry:["potatoes","flour","eggs","butter","onion","sour cream","dill"],
  ingredients:["1 kg (2 lb) floury potatoes, peeled and quartered","1 egg","1½ cups (190 g) all-purpose flour, plus more for dusting","1 tsp salt","4 tbsp butter","1 onion, finely chopped","To serve: sour cream and chopped dill"],
  steps:[
   {name:"Boil the potatoes",desc:"Boil the potatoes in salted water until very tender, then drain well.",min:20},
   {name:"Mash and cool",desc:"Mash until completely smooth and let them cool until just warm, so the egg doesn't cook.",min:10},
   {name:"Make the dough",desc:"Add the egg, flour, and salt and knead briefly into a soft dough. Don't overwork it, or the dumplings get tough.",min:4,timer:false},
   {name:"Shape",desc:"On a floured counter, roll the dough into ropes about 2.5 cm (1 in) thick, flatten them slightly, and cut on a diagonal into 2.5 cm (1 in) pieces. Put a big pot of salted water on to boil.",min:10,timer:false},
   {name:"Cook the onions",desc:"Melt the butter in a large skillet over medium heat and cook the onion until golden.",min:10},
   {name:"Boil the dumplings",desc:"Boil the dumplings in batches. When they float, cook 2 min more, then scoop them into the skillet with the onions.",min:10,timer:false},
   {name:"Serve",desc:"Toss the dumplings in the onion butter until coated. Serve with sour cream and dill.",min:2,timer:false}]},

 {id:"roz-bel-laban",title:"Roz bel Laban (Egyptian Rice Pudding)",cuisine:"Egyptian",diet:["vegetarian","halal","glutenfree"],serves:6,cost:0.40,meal:["dessert"],tags:["sweets"],
  desc:"Egypt's best-loved homemade dessert: rice simmered slowly in milk until creamy, scented with vanilla and rose water, and served cold with cinnamon, nuts, or coconut. Popular in Ramadan and sold in little clay pots.",
  pantry:["rice","milk","sugar","cornstarch","vanilla","rose water","cinnamon","pistachios"],
  ingredients:["½ cup (100 g) short-grain or Egyptian rice","1 cup (240 ml) water","4 cups (960 ml) whole milk","½ cup (100 g) sugar","2 tbsp cornstarch mixed with ¼ cup (60 ml) cold milk","1 tsp vanilla extract","1 tsp rose water or orange blossom water (optional)","To serve: ground cinnamon and chopped pistachios or coconut flakes"],
  steps:[
   {name:"Cook the rice",desc:"Simmer the rice in the water until the water is absorbed.",min:10},
   {name:"Simmer in milk",desc:"Add the milk and simmer gently over low heat, stirring often so it doesn't catch, until the rice is very soft and the milk creamy.",min:25},
   {name:"Thicken",desc:"Stir in the sugar and the cornstarch mixture and cook, stirring, until it coats a spoon.",min:5},
   {name:"Pour",desc:"Off the heat, stir in the vanilla and rose water. Pour into small bowls or cups.",min:2,timer:false},
   {name:"Chill",desc:"Let them cool, then chill in the fridge until cold and set.",min:60},
   {name:"Serve",desc:"Top with cinnamon and pistachios or coconut.",min:1,timer:false}]},

 {id:"ghana-egg-stew",title:"Ghana Egg Stew with Boiled Yam",cuisine:"Ghanaian",diet:["vegetarian","halal","glutenfree"],serves:4,cost:1.75,meal:["breakfast","dinner"],tags:["eggs","stew"],
  desc:"A quick Ghanaian favorite for breakfast or dinner: eggs stirred into a peppery tomato, onion, and ginger stew until softly set, eaten with boiled yam, plantain, or rice. Often made with red palm oil.",
  pantry:["eggs","yam","potatoes","tomatoes","onion","ginger","tomato paste","spinach"],
  ingredients:["900 g (2 lb) white yam (or potatoes), peeled and cut in chunks","1½ tsp salt, divided","3 tbsp oil (red palm oil if you have it)","1 onion, thinly sliced","1 tsp grated ginger","3 ripe tomatoes, chopped","1 tbsp tomato paste","1 Scotch bonnet or ½ jalapeño, minced (optional)","6 eggs, beaten","½ tsp black pepper","2 cups (60 g) spinach, chopped (optional)"],
  steps:[
   {name:"Boil the yam",desc:"Boil the yam in water with 1 tsp salt until a fork slides in easily.",min:20},
   {name:"Make the stew",desc:"Meanwhile, heat the oil in a skillet over medium heat. Cook the onion until soft, then add the ginger, tomatoes, tomato paste, and chile and cook, stirring, until thick and jammy.",min:12},
   {name:"Add the eggs",desc:"Season the eggs with the rest of the salt and the pepper and pour them in. Wait 30 seconds, then stir gently until the eggs are set into soft curds with no runny egg left. Stir in the spinach until wilted.",min:4,timer:false},
   {name:"Serve",desc:"Drain the yam and serve it with the egg stew spooned over.",min:1,timer:false}]},

 {id:"kenyan-chapati",title:"Kenyan Chapati (Soft Layered Flatbread)",cuisine:"Kenyan",diet:["vegetarian","vegan","halal"],serves:8,cost:0.15,meal:["side","breakfast"],tags:["bread"],
  desc:"Soft, flaky, layered flatbreads that came to Kenya with Indian cooks and became a favorite for weekends and holidays. Coiling the oiled dough makes the layers. Eaten with stews, beans, sukuma wiki, or tea.",
  pantry:["flour","oil","sugar"],
  ingredients:["3 cups (375 g) all-purpose flour, plus more for rolling","1 tsp salt","1 tbsp sugar","1 cup (240 ml) warm water","5 tbsp vegetable oil, divided, plus more for cooking"],
  steps:[
   {name:"Make the dough",desc:"Mix the flour, salt, and sugar. Add 2 tbsp oil and the warm water and knead until smooth and soft, about 8 min.",min:10,timer:false},
   {name:"Rest the dough",desc:"Cover and leave it so it relaxes and rolls out easily.",min:30},
   {name:"Coil the layers",desc:"Divide into 8 balls. Roll one thin, brush with oil, then roll it up like a rope and coil it into a spiral. Repeat with the rest and let them rest a few minutes.",min:15,timer:false},
   {name:"Cook",desc:"Roll each spiral into a 20 cm (8 in) round. Cook in a dry skillet over medium heat 1 min per side, then brush with oil and cook 1 min per side again, until golden spots appear. Stack under a towel.",min:25,timer:false},
   {name:"Serve",desc:"Serve warm with a stew, beans, or sukuma wiki.",min:1,timer:false}]},

 {id:"shorwa",title:"Shorwa (Afghan Beef and Chickpea Soup)",cuisine:"Afghan",diet:["halal","glutenfree"],serves:6,cost:2.75,meal:["dinner","lunch"],tags:["soup","onepot"],
  desc:"A simple, warming Afghan soup: beef simmered for a long time with onion, coriander, and turmeric, then potatoes, carrots, and chickpeas. Families tear bread into their bowls to soak it up.",
  pantry:["beef stew meat","onion","garlic","tomato paste","coriander","turmeric","potatoes","carrots","chickpeas","cilantro"],
  ingredients:["700 g (1½ lb) beef shank or stew meat, in large chunks (halal-certified to keep it halal)","2 tbsp oil","1 onion, chopped","3 garlic cloves, minced","1 tbsp tomato paste","1 tsp ground coriander","1 tsp ground turmeric","½ tsp black pepper","2 tsp salt","8 cups (1.9 L) water","2 potatoes, in large chunks","2 carrots, in chunks","1 can (400 g / 14 oz) chickpeas, drained","½ cup chopped cilantro","To serve: lemon wedges and sliced green chile"],
  steps:[
   {name:"Brown the beef",desc:"Heat the oil in a large pot over medium-high heat and brown the beef with the onion.",min:10},
   {name:"Simmer the beef",desc:"Stir in the garlic, tomato paste, coriander, turmeric, and pepper for 1 min. Add the water and salt, bring to a boil, skim, then cover and simmer until the beef is nearly tender.",min:75},
   {name:"Add the vegetables",desc:"Add the potatoes, carrots, and chickpeas and simmer until the potatoes are soft.",min:25},
   {name:"Serve",desc:"Stir in the cilantro and taste for salt. Serve with lemon and green chile, and bread to tear in if you like.",min:2,timer:false}]},

 {id:"ayam-masak-merah",title:"Ayam Masak Merah (Malaysian Chicken in Spiced Tomato Sauce)",cuisine:"Malaysian",diet:["halal","glutenfree"],serves:4,cost:2.25,meal:["dinner"],tags:["curry"],
  desc:"\"Red-cooked chicken,\" a Malay favorite at weddings and festivals: chicken fried golden, then simmered in a sweet, tangy, gently spicy tomato and chile sauce with cinnamon and star anise. Served with rice or nasi lemak.",
  pantry:["chicken","turmeric","onion","garlic","ginger","dried chiles","tomatoes","ketchup","cinnamon","star anise","peas","rice"],
  ingredients:["900 g (2 lb) bone-in chicken pieces, skin removed (halal-certified to keep it halal)","1 tsp ground turmeric","1½ tsp salt, divided","½ cup (120 ml) oil, for frying","2 onions: 1 roughly chopped, 1 sliced into rings","4 garlic cloves","2.5 cm (1 in) ginger, peeled","10 dried red chiles, softened in hot water (or 1–2 tbsp chili paste)","1 cinnamon stick","3 star anise","3 cloves","1 can (400 g / 14 oz) crushed tomatoes","3 tbsp ketchup","1 tbsp sugar","½ cup (120 ml) water","½ cup (70 g) frozen peas","To serve: white rice"],
  steps:[
   {name:"Season the chicken",desc:"Rub the chicken with the turmeric and 1 tsp salt.",min:3,timer:false},
   {name:"Fry the chicken",desc:"Heat the oil in a wide pan over medium-high heat. Fry the chicken in batches, 8 min per batch, turning, until golden. It finishes cooking in the sauce. Set aside and pour off all but 3 tbsp oil.",min:16,timer:false},
   {name:"Blend the paste",desc:"Blend the chopped onion, garlic, ginger, and drained chiles with a splash of water until smooth.",min:3,timer:false},
   {name:"Cook the paste",desc:"Fry the cinnamon, star anise, and cloves in the pan for 30 seconds, then add the paste. Cook, stirring, until it darkens and the oil separates.",min:10},
   {name:"Simmer",desc:"Add the tomatoes, ketchup, sugar, water, and remaining salt. Add the chicken, cover, and simmer until cooked through: no pink by the bone (165°F / 74°C).",min:20},
   {name:"Finish",desc:"Add the onion rings and peas and cook until the peas are hot. Serve with rice.",min:3}]},

 {id:"chicken-kottu",title:"Chicken Kottu (Sri Lankan Chopped Roti Stir-Fry)",cuisine:"Sri Lankan",diet:["halal"],serves:4,cost:2.25,meal:["dinner"],tags:["stirfry"],
  desc:"Sri Lanka's late-night street food, made with a loud clatter of metal blades on a hot griddle: strips of flatbread stir-fried with chicken, egg, vegetables, and a splash of curry sauce. Store-bought frozen parathas make it easy at home.",
  pantry:["paratha","chicken thighs","curry powder","onion","garlic","ginger","green chile","leek","carrots","cabbage","eggs"],
  ingredients:["4 frozen parathas (or Sri Lankan godamba roti)","450 g (1 lb) boneless chicken thighs, in small pieces (halal-certified to keep it halal)","1 tsp Sri Lankan curry powder (or any curry powder)","¾ tsp salt, divided","3 tbsp oil, divided","1 onion, sliced","2 garlic cloves, minced","1 tsp grated ginger","1 green chile, sliced","1 leek or 4 scallions, sliced","2 carrots, cut in thin matchsticks","2 cups (150 g) shredded cabbage","3 eggs","½ cup (120 ml) leftover curry sauce or chicken broth"],
  steps:[
   {name:"Cook the parathas",desc:"Cook the parathas as the package says, let them cool a little, then cut into thin strips.",min:10,timer:false},
   {name:"Cook the chicken",desc:"Toss the chicken with the curry powder and ¼ tsp salt. Cook in 1 tbsp oil in a wok or large skillet over high heat until browned and cooked through, no pink inside (165°F / 74°C). Scoop it out.",min:8},
   {name:"Stir-fry the vegetables",desc:"Add the rest of the oil and stir-fry the onion, garlic, ginger, and chile for 1 min, then the leek, carrots, and cabbage until just soft.",min:5},
   {name:"Toss it all together",desc:"Push the vegetables aside, crack in the eggs, and scramble until set. Add the paratha strips, chicken, curry sauce, and the rest of the salt. Chop and toss with the edge of a metal spatula until everything is mixed and hot.",min:5,timer:false},
   {name:"Serve",desc:"Serve right away, with extra curry sauce on the side if you have it.",min:1,timer:false}]},

 {id:"dan-bing",title:"Dan Bing (Taiwanese Egg Crêpe Roll)",cuisine:"Taiwanese",diet:["vegetarian","halal"],serves:2,cost:0.75,meal:["breakfast"],tags:["eggs","pancakes"],
  desc:"The classic Taiwanese breakfast-shop order: a thin, chewy crêpe cooked with a layer of scallion egg on top, rolled up, cut into pieces, and dipped in sweet soy paste and chili sauce.",
  pantry:["flour","cornstarch","eggs","scallions","soy sauce"],
  ingredients:["½ cup (65 g) all-purpose flour","2 tbsp cornstarch or potato starch","½ tsp salt, divided","¾ cup (180 ml) water","4 eggs","2 scallions, finely chopped","1 tbsp oil, divided","To serve: soy paste (or soy sauce mixed with a little sugar) and chili sauce"],
  steps:[
   {name:"Make the batter",desc:"Whisk the flour, cornstarch, ¼ tsp salt, and water until smooth and thin. In another bowl beat the eggs with the scallions and the rest of the salt.",min:3,timer:false},
   {name:"Cook the crêpe",desc:"Heat ½ tbsp oil in a nonstick skillet over medium heat. Pour in half the batter and swirl to cover the pan. Cook until the top looks dry, 1–2 min.",min:3,timer:false},
   {name:"Add the egg",desc:"Pour half the egg over the crêpe and spread it out. Cook until the egg is almost set, then flip and cook 1 min more until the egg is fully set.",min:3,timer:false},
   {name:"Roll and repeat",desc:"Roll it up in the pan, slide it onto a board, and cut into pieces. Make the second one the same way.",min:6,timer:false},
   {name:"Serve",desc:"Serve hot with soy paste and chili sauce for dipping.",min:1,timer:false}]}
);
