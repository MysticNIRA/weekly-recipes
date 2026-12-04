/* Two more familiar home dishes each for the cuisines that had only one, so every culture has at
   least three. Like the other recipe files, meat dishes are halal-friendly (no pork or alcohol),
   and traditional pork or wine is swapped and mentioned in the description. */
RECIPES.push(
 {id:"colombian-empanadas",title:"Colombian Beef Empanadas",cuisine:"Colombian",diet:["halal","glutenfree"],serves:6,cost:1.75,meal:["dinner","snack"],tags:["dumplings","fried"],
  desc:"Colombia's favorite street snack: crisp golden half-moons of yellow corn dough filled with seasoned ground beef and potato, fried until crunchy. Served with ají, a fresh, tangy green-onion and cilantro salsa.",
  pantry:["masarepa","ground beef","potatoes","tomatoes","green onions","onion","garlic","cumin","cilantro","lime"],
  ingredients:["450 g (1 lb) yellow potatoes, peeled and diced 1 cm (½ in)","1 tbsp oil, plus 1 L (4 cups) for frying","1 onion, finely chopped","4 green onions, sliced (keep 2 for the ají)","2 tomatoes, diced","2 garlic cloves, minced","1 tsp ground cumin","½ tsp ground turmeric (for color)","2 tsp salt, divided","340 g (12 oz) ground beef (halal-certified to keep it halal)","2 cups (280 g) yellow masarepa (precooked cornmeal, like P.A.N.)","2½ cups (600 ml) warm water","Ají: 1 bunch cilantro chopped, 2 green onions, 1 jalapeño minced, juice of 2 limes, ½ cup (120 ml) water, ½ tsp salt"],
  steps:[
   {name:"Boil the potatoes",desc:"Boil the potatoes in salted water until just tender, then drain.",min:10},
   {name:"Cook the filling",desc:"In a skillet over medium heat, cook the onion, 2 green onions, tomatoes, and garlic in 1 tbsp oil until soft, 5 min. Add the beef, cumin, and 1 tsp salt and cook, breaking it up, until no pink is left (160°F / 71°C), 6 min. Stir in the potatoes, mashing a few, and let it cool a little.",min:12},
   {name:"Make the dough",desc:"Mix the masarepa, turmeric, 1 tsp salt, and warm water and knead until soft and smooth, like play dough. Rest 5 min covered.",min:8,timer:false},
   {name:"Fill and fold",desc:"Roll a golf-ball-size piece of dough flat between two pieces of plastic wrap (a cut-open zip bag works). Peel off the top, add a spoonful of filling, fold it over using the plastic, and press the edges shut with a cup rim. Make about 20.",min:25,timer:false},
   {name:"Fry",desc:"Heat the frying oil in a deep pot to 350°F (175°C). Fry 4–5 at a time, 3–4 min per batch, until golden and crisp. Drain on paper towels.",min:20,timer:false},
   {name:"Make the ají and serve",desc:"Mix the ají ingredients. Serve the empanadas hot with lime wedges and ají to spoon on each bite.",min:3,timer:false}]},

 {id:"huevos-pericos",title:"Huevos Pericos (Colombian Scrambled Eggs)",cuisine:"Colombian",diet:["vegetarian","halal","glutenfree"],serves:2,cost:1.00,meal:["breakfast"],tags:["eggs"],
  desc:"The everyday Colombian breakfast: soft scrambled eggs cooked with sautéed tomato and green onion. Quick, cheap, and served with a warm arepa or toast and hot chocolate or coffee.",
  pantry:["eggs","tomatoes","green onions","butter","salt"],
  ingredients:["1 tbsp butter or oil","3 green onions, thinly sliced","1 large tomato, diced","4 eggs","¼ tsp salt","Pinch of black pepper"],
  steps:[
   {name:"Soften the vegetables",desc:"Melt the butter in a nonstick skillet over medium heat. Cook the green onions and tomato, stirring, until the tomato is soft and juicy.",min:4},
   {name:"Scramble",desc:"Beat the eggs with the salt and pepper, pour them into the pan, and stir slowly until softly set, about 2 min.",min:2,timer:false},
   {name:"Serve",desc:"Serve right away with a warm arepa or toast.",min:1,timer:false}]},

 {id:"casamiento",title:"Casamiento (Salvadoran Rice and Beans)",cuisine:"Salvadoran",diet:["vegan","vegetarian","halal","glutenfree"],serves:4,cost:0.75,meal:["breakfast","dinner","side"],tags:["rice","beans","onepot"],
  desc:"\"The marriage\": leftover rice and beans fried together with onion and pepper until every grain is coated. A cheap, filling Salvadoran staple, eaten with eggs and fried plantains for breakfast or next to any dinner.",
  pantry:["rice","black beans","red beans","onion","bell pepper","garlic","salt"],
  ingredients:["2 tbsp oil","1 onion, finely chopped","½ green bell pepper, finely chopped","2 garlic cloves, minced","1 can (425 g / 15 oz) red silk or black beans, with half its liquid","3 cups (480 g) cooked rice, preferably a day old","½ tsp salt","To serve (optional): fried eggs, sour cream, sliced avocado"],
  steps:[
   {name:"Cook the vegetables",desc:"Heat the oil in a large skillet over medium heat. Cook the onion and pepper until soft, then add the garlic for 1 min.",min:6},
   {name:"Add the beans",desc:"Add the beans with half their liquid and mash about a third of them with a spoon. Simmer until the liquid thickens.",min:3},
   {name:"Fry with the rice",desc:"Stir in the rice and salt and cook, stirring and pressing, until the rice is coated, hot, and starting to crisp in spots.",min:6},
   {name:"Serve",desc:"Taste for salt and serve hot, with eggs, sour cream, or avocado if you like.",min:1,timer:false}]},

 {id:"pan-con-pollo",title:"Pan con Pollo (Salvadoran Chicken Sandwiches)",cuisine:"Salvadoran",diet:["halal"],serves:4,cost:3.00,meal:["dinner","lunch"],tags:["sandwich"],
  desc:"El Salvador's holiday sandwich: chicken stewed in a toasty tomato sauce with pumpkin and sesame seeds, piled into soft rolls with watercress, cucumber, and radish, then drenched in the sauce. Traditionally turkey; chicken is the everyday version.",
  pantry:["chicken thighs","tomatoes","onion","bell pepper","garlic","sesame seeds","pumpkin seeds","oregano","bread rolls","watercress","cucumber","radish"],
  ingredients:["680 g (1½ lb) boneless chicken thighs (halal-certified to keep it halal)","1 tsp salt","2 tbsp pumpkin seeds","1 tbsp sesame seeds","1 tsp dried oregano","2 bay leaves","4 tomatoes, quartered","1 onion, quartered","1 green bell pepper, in chunks","2 garlic cloves","1 cup (240 ml) water","4 soft sandwich rolls (bolillos or hoagie rolls)","1 bunch watercress, or 2 cups lettuce","1 cucumber, sliced","4 radishes, sliced"],
  steps:[
   {name:"Toast the seeds",desc:"Toast the pumpkin and sesame seeds in a dry pot over medium heat, stirring, until the sesame turns golden. Tip them into a blender.",min:3},
   {name:"Char the vegetables",desc:"In the same pot, cook the tomatoes, onion, pepper, and garlic over medium-high heat until blistered in spots.",min:8},
   {name:"Blend the sauce",desc:"Blend the vegetables with the seeds, oregano, salt, and water until smooth. Pour back into the pot with the bay leaves.",min:3,timer:false},
   {name:"Simmer the chicken",desc:"Add the chicken, cover, and simmer, turning once, until tender. Check one piece of chicken: no pink inside (165°F / 74°C).",min:25},
   {name:"Shred",desc:"Lift out the chicken and shred it with two forks. Simmer the sauce uncovered until slightly thick, then stir the chicken back in. Remove the bay leaves.",min:6,timer:false},
   {name:"Build",desc:"Split the rolls and fill with chicken, watercress, cucumber, and radish. Spoon plenty of warm sauce over the filling and serve with napkins.",min:4,timer:false}]},

 {id:"habichuelas-guisadas",title:"Habichuelas Guisadas (Dominican Stewed Beans)",cuisine:"Dominican",diet:["vegan","vegetarian","halal","glutenfree"],serves:4,cost:1.00,meal:["dinner","lunch"],tags:["beans","stew","onepot"],
  desc:"The beans in La Bandera, the Dominican \"flag\" plate: red beans stewed with sofrito and chunks of pumpkin until creamy and thick. Served over white rice, often with stewed chicken and a salad.",
  pantry:["kidney beans","onion","bell pepper","garlic","cilantro","tomato paste","squash","oregano"],
  ingredients:["1 tbsp oil","1 onion, finely chopped","½ green bell pepper, finely chopped","3 garlic cloves, minced","2 tbsp chopped cilantro, plus more to serve","2 tbsp tomato paste","2 cans (425 g / 15 oz each) red kidney beans, drained","1 cup (150 g) peeled butternut squash or pumpkin, in 1 cm (½ in) cubes","2 cups (480 ml) water","1 tsp dried oregano","¾ tsp salt","Cooked white rice, to serve"],
  steps:[
   {name:"Make the sofrito",desc:"Heat the oil in a pot over medium heat. Cook the onion and pepper until soft, then add the garlic, cilantro, and tomato paste and stir 1 min.",min:6},
   {name:"Simmer",desc:"Add the beans, squash, water, oregano, and salt. Bring to a boil, then simmer until the squash falls apart and the sauce turns thick and creamy. Mash a few beans against the pot to help.",min:20},
   {name:"Serve",desc:"Taste for salt and serve over white rice with more cilantro.",min:1,timer:false}]},

 {id:"pollo-guisado",title:"Pollo Guisado (Dominican Stewed Chicken)",cuisine:"Dominican",diet:["halal","glutenfree"],serves:4,cost:2.50,meal:["dinner"],tags:["stew","onepot"],
  desc:"Dominican Sunday chicken: marinated with lime, garlic, and oregano, browned in caramelized sugar for color, then stewed with peppers, tomato, potatoes, and olives. The chicken of La Bandera, with rice and beans.",
  pantry:["chicken","lime","garlic","oregano","sugar","tomato paste","bell pepper","onion","potatoes","olives","cilantro"],
  ingredients:["1.2 kg (2½ lb) bone-in chicken thighs and drumsticks, skin removed (halal-certified to keep it halal)","Juice of 1 lime","4 garlic cloves, minced","1 tsp dried oregano","1½ tsp salt","2 tbsp oil","1 tbsp sugar","1 onion, sliced","1 red bell pepper, sliced","2 tbsp tomato paste","450 g (1 lb) potatoes, in chunks","2 cups (480 ml) water","¼ cup (35 g) green olives","2 tbsp chopped cilantro"],
  steps:[
   {name:"Marinate",desc:"Rub the chicken with the lime juice, garlic, oregano, and salt. Let it sit at least 30 min.",min:30,prep:true},
   {name:"Caramelize and brown",desc:"Heat the oil in a heavy pot over medium-high heat. Add the sugar and let it melt and turn dark amber, about 1 min. Add the chicken right away (careful, it spatters) and turn it until browned all over.",min:8},
   {name:"Add the vegetables",desc:"Add the onion and pepper for 3 min, then stir in the tomato paste.",min:4},
   {name:"Stew",desc:"Add the potatoes, water, and olives. Cover and simmer, stirring now and then, until the potatoes are tender and the sauce has thickened. Check one piece of chicken: no pink inside (165°F / 74°C).",min:30},
   {name:"Serve",desc:"Stir in the cilantro and taste for salt. Serve with white rice and habichuelas.",min:1,timer:false}]},

 {id:"soup-joumou",title:"Soup Joumou (Haitian Pumpkin Soup)",cuisine:"Haitian",diet:["halal"],serves:6,cost:2.75,meal:["dinner","lunch"],tags:["soup","onepot"],
  desc:"Haiti's Independence Day soup, eaten every January 1st: beef and a velvety squash broth full of potatoes, carrots, cabbage, and pasta, bright with epis, lime, and a whole hot pepper.",
  pantry:["beef","squash","lime","garlic","green onions","parsley","thyme","potatoes","carrots","cabbage","pasta","scotch bonnet"],
  ingredients:["680 g (1½ lb) beef stew meat, in 2.5 cm (1 in) cubes (halal-certified to keep it halal)","Juice of 2 limes","Epis: 4 garlic cloves, 4 green onions, ½ green bell pepper, 1 handful parsley, 1 tsp thyme, 2 tbsp oil, blended","2 tsp salt, divided","1 butternut or kabocha squash (about 1 kg / 2 lb), peeled and cubed","10 cups (2.4 L) water","2 potatoes, in chunks","2 carrots, sliced","¼ small cabbage, sliced","1 cup (100 g) rigatoni or penne pasta","1 whole Scotch bonnet pepper (left whole, so it stays mild)","2 whole cloves"],
  steps:[
   {name:"Marinate the beef",desc:"Rub the beef with the lime juice, half the epis, and 1 tsp salt. Let it sit at least 30 min.",min:30,prep:true},
   {name:"Simmer the beef",desc:"Put the beef and 4 cups (1 L) water in a large pot, bring to a boil, then cover and simmer until the beef is starting to get tender.",min:45},
   {name:"Cook the squash",desc:"Meanwhile, boil the squash in 3 cups (720 ml) water until very soft, then blend it with its water until smooth.",min:20},
   {name:"Build the soup",desc:"Add the squash purée, the rest of the water and epis, the potatoes, carrots, cabbage, cloves, whole pepper, and 1 tsp salt to the beef. Simmer until the vegetables are almost tender.",min:20},
   {name:"Add the pasta",desc:"Add the pasta and simmer, stirring so it doesn't stick, until the pasta is cooked and the beef is fork-tender.",min:12},
   {name:"Serve",desc:"Remove the whole pepper and cloves, taste for salt, and serve hot with a squeeze of lime and bread.",min:2,timer:false}]},

 {id:"diri-ak-pwa",title:"Diri ak Pwa (Haitian Rice and Red Beans)",cuisine:"Haitian",diet:["vegan","vegetarian","halal","glutenfree"],serves:6,cost:0.75,meal:["dinner","side"],tags:["rice","beans","onepot"],
  desc:"The rice on every Haitian table: rice cooked in red bean broth with epis, thyme, and cloves until each grain is tinted and flavorful. Serve it with poule en sauce, pollo guisado, or fried plantains.",
  pantry:["rice","kidney beans","garlic","green onions","parsley","thyme","cloves","coconut oil","scotch bonnet"],
  ingredients:["2 tbsp oil or coconut oil","Epis: 3 garlic cloves, 3 green onions, 1 handful parsley, blended or finely chopped","1 can (425 g / 15 oz) red kidney beans, with their liquid","2 cups (400 g) long-grain white rice, rinsed","3 cups (720 ml) water","1¼ tsp salt","1 tsp dried thyme","3 whole cloves","1 whole Scotch bonnet pepper (optional, left whole)"],
  steps:[
   {name:"Fry the beans",desc:"Heat the oil in a heavy pot over medium heat. Cook the epis 2 min, then add the beans (not their liquid yet) and fry, stirring, until they start to crisp.",min:5},
   {name:"Add the liquid",desc:"Pour in the bean liquid, water, salt, thyme, cloves, and whole pepper, and bring to a boil.",min:4},
   {name:"Cook the rice",desc:"Stir in the rice, let it boil uncovered until the water drops below the top of the rice, then cover tightly, turn the heat to low, and cook without lifting the lid.",min:20},
   {name:"Rest and fluff",desc:"Turn off the heat and rest 5 min. Remove the pepper and cloves, fluff, and serve.",min:5}]},

 {id:"kasespatzle",title:"Käsespätzle (German Cheese Noodles)",cuisine:"German",diet:["vegetarian","halal"],serves:4,cost:2.00,meal:["dinner"],tags:["pasta"],
  desc:"Southern Germany's mac and cheese: soft little egg noodles called spätzle, layered with melted Swiss cheese and topped with sweet, crispy fried onions. Made with a colander, no special tools needed.",
  pantry:["flour","eggs","milk","swiss cheese","onions","butter","nutmeg"],
  ingredients:["2 cups (250 g) all-purpose flour","4 eggs","½ cup (120 ml) milk","1 tsp salt, plus more for the water","Pinch of nutmeg","2 onions, thinly sliced","3 tbsp butter, divided","2 cups (200 g) grated Emmental, Gruyère, or Swiss cheese","Chopped chives, to serve"],
  steps:[
   {name:"Make the batter",desc:"Beat the flour, eggs, milk, salt, and nutmeg with a wooden spoon until thick, smooth, and bubbly, like a sticky dough. Let it rest while the water heats.",min:10,timer:false},
   {name:"Fry the onions",desc:"Cook the onions in 2 tbsp butter over medium heat, stirring often, until deep golden and crisp at the edges. Set aside.",min:15},
   {name:"Cook the spätzle",desc:"Bring a large pot of salted water to a boil. Hold a colander with large holes over the pot and press the batter through it with a spatula, in 3 batches. When the spätzle float, about 1–2 min, scoop them out.",min:12,timer:false},
   {name:"Layer with cheese",desc:"In a warm skillet with 1 tbsp butter over low heat, layer the spätzle and cheese, stirring gently until the cheese melts into stretchy strands.",min:3},
   {name:"Serve",desc:"Top with the fried onions and chives. Serve with a green salad or cucumber salad.",min:1,timer:false}]},

 {id:"german-potato-salad",title:"Swabian Potato Salad",cuisine:"German",diet:["vegan","vegetarian","halal","glutenfree"],serves:6,cost:0.75,meal:["side","lunch"],tags:["salad"],
  desc:"Southern Germany's potato salad, with no mayonnaise: warm sliced potatoes soaked in a tangy broth, vinegar, and mustard dressing until silky. Traditional versions add bacon; this one leaves it out.",
  pantry:["potatoes","onion","vegetable broth","vinegar","mustard","chives","oil","sugar"],
  ingredients:["1 kg (2 lb) waxy potatoes (Yukon gold or red), scrubbed","1 small onion, very finely chopped","¾ cup (180 ml) hot vegetable broth (check it's gluten-free)","3 tbsp white wine vinegar or apple cider vinegar","1 tbsp Dijon mustard","1 tsp sugar","1 tsp salt","¼ tsp black pepper","3 tbsp oil","3 tbsp chopped chives"],
  steps:[
   {name:"Boil the potatoes",desc:"Boil the whole potatoes in their skins in salted water until a knife slides in easily.",min:25},
   {name:"Make the dressing",desc:"Meanwhile, simmer the onion in the broth for 3 min, then stir in the vinegar, mustard, sugar, salt, and pepper.",min:4},
   {name:"Slice and soak",desc:"Peel the potatoes while still warm (hold them with a fork) and slice them thin into a bowl. Pour the hot dressing over and toss gently.",min:8,timer:false},
   {name:"Let it sit",desc:"Let it sit, tossing now and then, until the potatoes soak up most of the dressing and turn creamy.",min:20},
   {name:"Finish",desc:"Toss with the oil and chives and taste for salt and vinegar. Serve warm or at room temperature.",min:2,timer:false}]},

 {id:"colcannon",title:"Colcannon (Irish Mashed Potatoes with Cabbage)",cuisine:"Irish",diet:["vegetarian","halal","glutenfree"],serves:4,cost:0.75,meal:["side","dinner"],tags:[],
  desc:"Ireland's comfort side: fluffy mashed potatoes folded with buttery cabbage and green onions, served with a pool of melted butter in the middle. Cheap, filling, and great next to Irish stew or sausages.",
  pantry:["potatoes","cabbage","green onions","butter","milk","salt"],
  ingredients:["900 g (2 lb) starchy potatoes (russet), peeled and quartered","4 tbsp butter, divided, plus more to serve","½ small green cabbage or 4 cups kale, finely shredded","4 green onions, sliced","¾ cup (180 ml) milk","1 tsp salt","¼ tsp black pepper"],
  steps:[
   {name:"Boil the potatoes",desc:"Boil the potatoes in salted water until very tender.",min:20},
   {name:"Cook the cabbage",desc:"Meanwhile, melt 2 tbsp butter in a skillet over medium heat and cook the cabbage, stirring, until tender and bright. Add the green onions for the last minute.",min:6},
   {name:"Warm the milk",desc:"Warm the milk with the rest of the butter until the butter melts.",min:3},
   {name:"Mash and fold",desc:"Drain the potatoes and mash until smooth, then beat in the warm milk, salt, and pepper. Fold in the cabbage.",min:4,timer:false},
   {name:"Serve",desc:"Pile into a bowl, make a well in the center, and drop in a knob of butter to melt.",min:1,timer:false}]},

 {id:"irish-soda-bread",title:"Irish Soda Bread",cuisine:"Irish",diet:["vegetarian","halal"],serves:8,cost:0.40,meal:["breakfast","side"],tags:["bread","oven"],
  desc:"The no-yeast, no-kneading Irish loaf: just flour, baking soda, salt, and buttermilk, shaped into a round and baked until crusty. On the table in under an hour; best warm with butter.",
  pantry:["flour","baking soda","salt","buttermilk","butter"],
  ingredients:["4 cups (500 g) all-purpose flour, plus more for dusting","1 tsp baking soda","1 tsp salt","1¾ cups (420 ml) buttermilk","Butter, to serve"],
  steps:[
   {name:"Heat the oven",desc:"Heat the oven to 425°F (220°C) and dust a baking sheet with flour.",min:10},
   {name:"Mix",desc:"Whisk the flour, baking soda, and salt in a large bowl. Pour in the buttermilk and stir with a fork just until a soft, shaggy dough forms. Don't knead; overworking makes it tough.",min:3,timer:false},
   {name:"Shape",desc:"Tip onto a floured counter and gently pat into a round about 5 cm (2 in) high. Set it on the sheet and cut a deep cross on top with a floured knife.",min:3,timer:false},
   {name:"Bake",desc:"Bake until deep golden and the bottom sounds hollow when you tap it.",min:35},
   {name:"Cool",desc:"Wrap in a clean kitchen towel and let it cool at least 15 min before slicing. Serve with butter.",min:15}]},

 {id:"hungarian-goulash",title:"Gulyás (Hungarian Goulash Soup)",cuisine:"Hungarian",diet:["halal","glutenfree"],serves:6,cost:3.25,meal:["dinner"],tags:["soup","stew","onepot"],
  desc:"The real Hungarian goulash: a brothy beef soup, deep red with sweet paprika, with potatoes, carrots, and peppers. Hearty enough for dinner with crusty bread.",
  pantry:["beef","onions","paprika","caraway","garlic","tomatoes","bell pepper","potatoes","carrots","beef broth"],
  ingredients:["2 tbsp oil","2 large onions, diced","900 g (2 lb) beef chuck, in 2.5 cm (1 in) cubes (halal-certified to keep it halal)","3 tbsp sweet Hungarian paprika","1 tsp caraway seeds, lightly crushed","3 garlic cloves, minced","2 tomatoes, diced","8 cups (2 L) water or beef broth (check it's gluten-free)","2 tsp salt","2 carrots, sliced","2 bell peppers, diced","3 potatoes, in chunks"],
  steps:[
   {name:"Brown the onions and beef",desc:"Heat the oil in a large pot over medium heat and cook the onions until golden. Add the beef and stir until no longer red outside.",min:12},
   {name:"Add the paprika",desc:"Take the pot off the heat (paprika burns easily), stir in the paprika, caraway, and garlic, then put it back.",min:1,timer:false},
   {name:"Simmer the beef",desc:"Add the tomatoes, water, and salt. Bring to a boil, then cover and simmer until the beef is nearly tender.",min:75},
   {name:"Add the vegetables",desc:"Add the carrots, peppers, and potatoes and simmer uncovered until the vegetables are soft and the beef is fork-tender.",min:25},
   {name:"Serve",desc:"Taste for salt and serve in deep bowls with bread.",min:1,timer:false}]},

 {id:"lecso",title:"Lecsó (Hungarian Pepper and Tomato Stew)",cuisine:"Hungarian",diet:["vegetarian","halal","glutenfree"],serves:4,cost:1.50,meal:["dinner","lunch","breakfast"],tags:["stew","eggs","onepot"],
  desc:"Hungary's summer one-pan dish: sweet peppers and onions slowly softened with tomatoes and paprika, with eggs stirred in at the end. Often made with sausage; this version is meat-free. Eat it with bread or rice.",
  pantry:["bell peppers","onion","tomatoes","paprika","eggs","oil","salt"],
  ingredients:["2 tbsp oil","1 large onion, sliced","4 bell peppers (yellow, green, or a mix), sliced","3 tomatoes, chopped","1 tbsp sweet paprika","1 tsp salt","½ tsp sugar","4 eggs, lightly beaten"],
  steps:[
   {name:"Soften the onion and peppers",desc:"Heat the oil in a wide pan over medium heat. Cook the onion until soft, then add the peppers and cook, stirring, until they start to soften.",min:12},
   {name:"Add the tomatoes",desc:"Off the heat, stir in the paprika. Add the tomatoes, salt, and sugar and simmer until the peppers are very soft and the tomatoes have broken down.",min:15},
   {name:"Stir in the eggs",desc:"Pour in the eggs and stir gently until just set, about 2 min.",min:2,timer:false},
   {name:"Serve",desc:"Serve hot with bread or rice.",min:1,timer:false}]},

 {id:"rosol",title:"Rosół (Polish Chicken Noodle Soup)",cuisine:"Polish",diet:["halal"],serves:6,cost:1.75,meal:["dinner","lunch"],tags:["soup","noodles","onepot"],
  desc:"The Polish Sunday soup: a clear golden chicken broth slowly simmered with root vegetables and a charred onion, served over thin egg noodles with carrots and fresh dill or parsley.",
  pantry:["chicken","carrots","parsnip","celery","leek","onion","allspice","bay leaves","egg noodles","parsley","dill"],
  ingredients:["1.2 kg (2½ lb) bone-in chicken legs or thighs (halal-certified to keep it halal)","12 cups (2.8 L) cold water","1 onion, halved","3 carrots, peeled","1 parsnip or parsley root, peeled","1 celery stalk or a chunk of celery root","1 leek, cleaned and halved","4 allspice berries","2 bay leaves","2 tsp salt","½ tsp whole black peppercorns","225 g (8 oz) thin egg noodles","Chopped dill or parsley, to serve"],
  steps:[
   {name:"Char the onion",desc:"Cook the onion halves cut-side down in a dry pot until blackened, about 3 min. This gives the broth its golden color.",min:3},
   {name:"Simmer the broth",desc:"Add the chicken and cold water. Bring slowly to a boil, skim off the foam, then add all the vegetables, spices, and salt. Simmer very gently, uncovered, so the broth stays clear. Check one piece of chicken: no pink inside (165°F / 74°C).",min:90},
   {name:"Strain",desc:"Lift out the chicken and carrots. Strain the broth and taste for salt. Slice the carrots and pull the chicken off the bone if you like.",min:8,timer:false},
   {name:"Cook the noodles",desc:"Cook the noodles in a separate pot of salted water as the package says, then drain.",min:6},
   {name:"Serve",desc:"Put noodles, carrots, and chicken in each bowl, ladle the hot broth over, and top with dill or parsley.",min:2,timer:false}]},

 {id:"nalesniki",title:"Naleśniki z Serem (Polish Crêpes with Sweet Cheese)",cuisine:"Polish",diet:["vegetarian","halal"],serves:4,cost:1.25,meal:["breakfast","dessert"],tags:["pancakes"],
  desc:"Thin Polish crêpes rolled around sweet vanilla cheese, then browned in butter until crisp at the edges. A favorite weekend breakfast or after-school treat, served with sour cream and fruit.",
  pantry:["flour","eggs","milk","butter","ricotta","farmer's cheese","sugar","vanilla","lemon","sour cream"],
  ingredients:["1 cup (125 g) all-purpose flour","2 eggs","1 cup (240 ml) milk","½ cup (120 ml) water (sparkling makes them lighter)","Pinch of salt","2 tbsp butter, melted, plus 2 tbsp for frying","Filling: 450 g (1 lb) farmer's cheese or well-drained ricotta, 3 tbsp sugar, 1 tsp vanilla, zest of ½ lemon","To serve: sour cream, berries, or powdered sugar"],
  steps:[
   {name:"Make the batter",desc:"Whisk the flour, eggs, milk, water, salt, and melted butter until smooth and thin, like cream. Let it rest while you make the filling.",min:5,timer:false},
   {name:"Make the filling",desc:"Mash the cheese with the sugar, vanilla, and lemon zest until smooth.",min:3,timer:false},
   {name:"Cook the crêpes",desc:"Heat a lightly buttered nonstick pan over medium heat. Pour in a thin ladle of batter and swirl to cover the pan. Cook about 1 min per side until spotted golden. Stack them on a plate. Makes about 10.",min:15,timer:false},
   {name:"Fill and fold",desc:"Spread 2 spoonfuls of filling on each crêpe, fold in the sides, and roll up like a little envelope.",min:6,timer:false},
   {name:"Brown and serve",desc:"Brown the filled crêpes in the rest of the butter, 2 min per side, until crisp and the filling is warm. Serve with sour cream and berries.",min:8,timer:false}]},

 {id:"ful-medames",title:"Ful Medames (Egyptian Fava Beans)",cuisine:"Egyptian",diet:["vegan","vegetarian","halal","glutenfree"],serves:4,cost:1.00,meal:["breakfast","lunch"],tags:["beans","dip"],
  desc:"Egypt's everyday breakfast for centuries: warm fava beans mashed with garlic, cumin, lemon, and plenty of olive oil, topped with tomato and parsley. Scooped up with pita, alongside eggs, cucumbers, and pickles.",
  pantry:["fava beans","garlic","cumin","lemon","olive oil","tomatoes","parsley"],
  ingredients:["2 cans (425 g / 15 oz each) fava beans (ful medames), with their liquid","2 garlic cloves, minced","1 tsp ground cumin","½ tsp salt","Juice of 1 lemon","3 tbsp olive oil, plus more to serve","1 tomato, finely diced","2 tbsp chopped parsley","Pinch of chili flakes (optional)"],
  steps:[
   {name:"Warm the beans",desc:"Simmer the beans with their liquid in a small pot over medium heat, stirring now and then.",min:6},
   {name:"Mash and season",desc:"Mash about half the beans with a fork or potato masher. Stir in the garlic, cumin, salt, lemon juice, and olive oil. Add a splash of water if it's too thick.",min:3,timer:false},
   {name:"Serve",desc:"Spoon into a shallow bowl, top with tomato, parsley, chili, and a good drizzle of olive oil. Serve with warm pita, eggs, and cucumbers.",min:2,timer:false}]},

 {id:"hawawshi",title:"Hawawshi (Egyptian Spiced Beef Pitas)",cuisine:"Egyptian",diet:["halal"],serves:4,cost:2.25,meal:["dinner","lunch"],tags:["sandwich","oven"],
  desc:"Cairo street food: pita pockets stuffed with a thin layer of spiced ground beef, onion, and pepper, then baked until the bread is crackly and the meat is juicy. Served with tahini sauce and pickles.",
  pantry:["ground beef","pita","onion","bell pepper","garlic","parsley","cumin","coriander","paprika","allspice","tahini"],
  ingredients:["450 g (1 lb) ground beef (halal-certified to keep it halal)","1 onion, grated and squeezed dry","½ green bell pepper, finely chopped","1 jalapeño, finely chopped (optional)","2 garlic cloves, minced","3 tbsp chopped parsley","1 tsp ground cumin","1 tsp ground coriander","1 tsp paprika","¼ tsp allspice","1 tsp salt","4 pitas with pockets","1 tbsp oil to brush the pitas","To serve: tahini sauce, pickles, sliced tomato"],
  steps:[
   {name:"Heat the oven",desc:"Heat the oven to 400°F (200°C).",min:10},
   {name:"Mix the filling",desc:"Mix the beef, onion, pepper, jalapeño, garlic, parsley, spices, and salt with your hands until well combined.",min:4,timer:false},
   {name:"Stuff the pitas",desc:"Cut each pita open along one edge. Spread a quarter of the meat inside in a thin, even layer, right to the edges, and press flat. Brush the outsides with oil.",min:6,timer:false},
   {name:"Bake",desc:"Bake on a baking sheet, flipping halfway, until the bread is crisp and the meat is cooked with no pink left (160°F / 71°C).",min:18},
   {name:"Serve",desc:"Cut into wedges and serve hot with tahini sauce, pickles, and tomato.",min:2,timer:false}]},

 {id:"kelewele",title:"Kelewele (Ghanaian Spicy Fried Plantains)",cuisine:"Ghanaian",diet:["vegan","vegetarian","halal","glutenfree"],serves:4,cost:0.75,meal:["snack","side"],tags:["fried"],
  desc:"Ghana's favorite street snack: cubes of very ripe plantain tossed in ginger, cayenne, and spice, then fried until caramelized and crisp at the edges. Sweet, hot, and gone in minutes; great with peanuts or next to red red.",
  pantry:["plantains","ginger","cayenne","nutmeg","salt","oil"],
  ingredients:["3 very ripe plantains (yellow with lots of black spots)","1 tbsp grated fresh ginger","¼ tsp cayenne pepper (more if you like it hot)","¼ tsp ground nutmeg","½ tsp salt","1 tbsp water","2 cups (480 ml) oil, for frying"],
  steps:[
   {name:"Season",desc:"Peel the plantains and cut them into 2 cm (¾ in) cubes. Toss with the ginger, cayenne, nutmeg, salt, and water, and let it sit 10 min so the flavors soak in.",min:10},
   {name:"Fry",desc:"Heat the oil in a deep skillet to 350°F (175°C). Fry the plantains in batches, 3–4 min per batch, turning, until deep golden brown with dark edges. Drain on paper towels.",min:15,timer:false},
   {name:"Serve",desc:"Serve hot, with roasted peanuts on the side if you like.",min:1,timer:false}]},

 {id:"ghana-light-soup",title:"Light Soup with Chicken (Ghanaian Tomato Pepper Soup)",cuisine:"Ghanaian",diet:["halal","glutenfree"],serves:4,cost:2.50,meal:["dinner","lunch"],tags:["soup","onepot"],
  desc:"A Ghanaian home classic: chicken simmered in a light, peppery broth of blended tomato, onion, ginger, and hot pepper. Thin but full of flavor; served with rice balls, fufu, or plain rice.",
  pantry:["chicken","tomatoes","onion","ginger","garlic","scotch bonnet","salt"],
  ingredients:["1.2 kg (2½ lb) bone-in chicken pieces, skin removed (halal-certified to keep it halal)","1 onion, chopped","1 onion, halved","1 thumb fresh ginger, grated","3 garlic cloves, minced","1½ tsp salt","6½ cups (1.5 L) water","4 ripe tomatoes, whole","1–2 Scotch bonnet or habanero peppers, whole","2 tbsp tomato paste","Cooked rice or fufu, to serve"],
  steps:[
   {name:"Steam the chicken",desc:"Put the chicken, chopped onion, ginger, garlic, salt, and ½ cup water in a large pot. Cover and cook over medium heat, stirring once, so the chicken steams in its own juices.",min:10},
   {name:"Boil the vegetables",desc:"Add 6 cups water, the whole tomatoes, halved onion, and peppers. Bring to a boil and cook until the tomatoes are soft and split.",min:12},
   {name:"Blend",desc:"Lift out the tomatoes, onion, and peppers (keep the chicken in the pot) and blend them smooth with a ladle of broth. Pour back through a sieve into the pot and stir in the tomato paste.",min:5,timer:false},
   {name:"Simmer",desc:"Simmer uncovered until the soup is flavorful and slightly reduced. Check one piece of chicken: no pink inside (165°F / 74°C).",min:25},
   {name:"Serve",desc:"Taste for salt and serve hot in bowls with rice balls, fufu, or rice.",min:1,timer:false}]},

 {id:"kenyan-pilau",title:"Kenyan Beef Pilau",cuisine:"Kenyan",diet:["halal","glutenfree"],serves:6,cost:2.75,meal:["dinner"],tags:["rice","onepot"],
  desc:"Coastal Kenya's celebration rice: tender beef and rice cooked with deeply browned onions and warm pilau spices (cumin, cardamom, cinnamon, cloves, and black pepper) until fragrant and brown. Served with kachumbari, a fresh tomato and onion salad.",
  pantry:["beef","rice","onions","garlic","ginger","cumin","cardamom","cinnamon","cloves","potatoes","tomatoes"],
  ingredients:["680 g (1½ lb) beef chuck, in 2.5 cm (1 in) cubes (halal-certified to keep it halal)","5 cups (1.2 L) water","2 tsp salt, divided","3 tbsp oil","2 onions, thinly sliced","4 garlic cloves, minced","1 tbsp grated ginger","Pilau masala: 2 tsp ground cumin, 1 tsp ground cardamom, 1 tsp ground cinnamon, ½ tsp ground cloves, 1 tsp black pepper","2 potatoes, in chunks (optional)","2 cups (400 g) basmati rice, rinsed","Kachumbari: 2 tomatoes diced, ½ red onion finely sliced, a handful of cilantro, juice of 1 lime, pinch of salt"],
  steps:[
   {name:"Simmer the beef",desc:"Simmer the beef with the water and 1 tsp salt, covered, until tender. Keep the broth; you need about 3½ cups (840 ml).",min:50},
   {name:"Brown the onions",desc:"Heat the oil in a heavy pot over medium heat and cook the onions, stirring often, until deep brown (this gives pilau its color).",min:15},
   {name:"Add the spices",desc:"Add the garlic, ginger, and pilau masala and stir 1 min. Add the beef and potatoes and stir to coat.",min:3},
   {name:"Cook the rice",desc:"Stir in the rice, the 3½ cups broth, and 1 tsp salt. Bring to a boil, then cover tightly and cook on low without lifting the lid.",min:20},
   {name:"Rest and make kachumbari",desc:"Turn off the heat and let the pilau rest 10 min. Meanwhile, toss the kachumbari ingredients together.",min:10},
   {name:"Serve",desc:"Fluff the pilau and serve with kachumbari on the side.",min:1,timer:false}]},

 {id:"githeri",title:"Githeri (Kenyan Beans and Corn Stew)",cuisine:"Kenyan",diet:["vegan","vegetarian","halal","glutenfree"],serves:4,cost:1.50,meal:["dinner","lunch"],tags:["beans","stew","onepot"],
  desc:"A Kenyan everyday meal from the Kikuyu people: beans and corn simmered with onion, tomato, carrots, and potatoes in a lightly curried sauce. Cheap, filling, and better the next day. Traditionally made with dried maize; canned and frozen make it quick.",
  pantry:["kidney beans","corn","onion","tomatoes","carrots","potatoes","garlic","curry powder"],
  ingredients:["2 tbsp oil","1 onion, chopped","2 garlic cloves, minced","1 tsp curry powder","½ tsp ground cumin","2 tomatoes, chopped","2 carrots, diced","2 potatoes, in small cubes","2 cans (425 g / 15 oz each) red kidney beans, drained","2 cups (300 g) frozen or canned corn","1½ cups (360 ml) water","1 tsp salt","Chopped cilantro, to serve"],
  steps:[
   {name:"Cook the onion",desc:"Heat the oil in a pot over medium heat and cook the onion until soft, then add the garlic, curry powder, and cumin for 1 min.",min:6},
   {name:"Add the tomatoes",desc:"Add the tomatoes and cook, mashing them, until saucy.",min:4},
   {name:"Simmer",desc:"Add the carrots, potatoes, beans, corn, water, and salt. Cover and simmer until the potatoes are soft and the sauce is thick.",min:20},
   {name:"Serve",desc:"Taste for salt and serve with cilantro, on its own or with greens.",min:1,timer:false}]},

 {id:"bolani",title:"Bolani (Afghan Potato-Stuffed Flatbread)",cuisine:"Afghan",diet:["vegetarian","halal"],serves:4,cost:0.75,meal:["dinner","lunch","snack"],tags:["bread","fried"],
  desc:"Thin, crisp Afghan flatbreads folded around spiced mashed potato, green onion, and cilantro, then pan-fried until golden and blistered. Dipped in a cool yogurt and mint sauce.",
  pantry:["flour","potatoes","green onions","cilantro","chiles","yogurt","mint"],
  ingredients:["2 cups (250 g) all-purpose flour","¾ cup (180 ml) warm water","1 tbsp oil, plus 3 tbsp for frying","1¼ tsp salt, divided","3 potatoes, peeled and quartered","4 green onions, finely sliced","½ cup chopped cilantro","1 green chile, minced (optional)","¼ tsp black pepper","Yogurt sauce: 1 cup (245 g) plain yogurt, 1 tsp dried mint, 1 small garlic clove grated, pinch of salt"],
  steps:[
   {name:"Make the dough",desc:"Mix the flour, warm water, 1 tbsp oil, and ½ tsp salt, and knead 5 min until smooth. Cover and rest while you make the filling.",min:8,timer:false},
   {name:"Boil the potatoes",desc:"Boil the potatoes in salted water until very soft.",min:15},
   {name:"Make the filling",desc:"Drain and mash the potatoes, then mix in the green onions, cilantro, chile, ¾ tsp salt, and pepper. Mix the yogurt sauce in a small bowl.",min:5,timer:false},
   {name:"Roll and fill",desc:"Divide the dough into 4. Roll each into a very thin round, about 25 cm (10 in). Spread filling thinly over half, fold the other half over, and press the edges to seal.",min:12,timer:false},
   {name:"Fry",desc:"Fry one at a time in a large skillet with a little oil over medium heat, 3 min per side, until golden and blistered.",min:24,timer:false},
   {name:"Serve",desc:"Cut into wedges and serve hot with the yogurt sauce.",min:1,timer:false}]},

 {id:"borani-banjan",title:"Borani Banjan (Afghan Eggplant with Garlic Yogurt)",cuisine:"Afghan",diet:["vegetarian","halal","glutenfree"],serves:4,cost:1.75,meal:["dinner","side"],tags:["oven"],
  desc:"Silky slices of eggplant baked, then simmered in a spiced tomato sauce and served on a bed of cool garlic yogurt with dried mint. A favorite at Afghan gatherings; eat it with flatbread or rice.",
  pantry:["eggplant","tomatoes","onion","garlic","tomato paste","turmeric","coriander","yogurt","mint"],
  ingredients:["2 medium eggplants, sliced into 1 cm (½ in) rounds","4 tbsp oil, divided","1¼ tsp salt, divided","1 onion, thinly sliced","2 garlic cloves, minced","1 tsp ground coriander","½ tsp turmeric","¼ tsp chili flakes","2 tomatoes, chopped","1 tbsp tomato paste","½ cup (120 ml) water","Garlic yogurt: 1½ cups (370 g) plain yogurt, 1 small garlic clove grated, 1 tsp dried mint, pinch of salt"],
  steps:[
   {name:"Bake the eggplant",desc:"Heat the oven to 425°F (220°C). Brush the eggplant slices with 3 tbsp oil, sprinkle with ½ tsp salt, and bake on a lined sheet pan, flipping once, until soft and browned.",min:25},
   {name:"Make the sauce",desc:"Meanwhile, cook the onion in 1 tbsp oil in a wide pan over medium heat until golden. Add the garlic, coriander, turmeric, and chili for 1 min, then the tomatoes, tomato paste, water, and ¾ tsp salt.",min:10},
   {name:"Simmer",desc:"Lay the eggplant in the sauce, spoon sauce over, cover, and simmer gently so the eggplant soaks up the flavor.",min:12},
   {name:"Serve",desc:"Mix the garlic yogurt. Spread most of it on a platter, spoon the eggplant and sauce on top, and dot with the rest of the yogurt and a pinch of mint. Serve warm with bread or rice.",min:3,timer:false}]},

 {id:"nasi-lemak",title:"Nasi Lemak (Malaysian Coconut Rice Plate)",cuisine:"Malaysian",diet:["halal","glutenfree"],serves:4,cost:1.75,meal:["breakfast","dinner"],tags:["rice","bowl"],
  desc:"Malaysia's national dish: fragrant rice cooked in coconut milk, served with a sweet-spicy chili sambal, a boiled egg, crunchy peanuts, cucumber, and crispy fried anchovies. Eaten any time of day.",
  pantry:["rice","coconut milk","ginger","dried chiles","onion","garlic","tamarind","sugar","eggs","peanuts","cucumber","anchovies"],
  ingredients:["2 cups (400 g) jasmine rice, rinsed","1 can (400 ml) coconut milk plus water to make 2½ cups (600 ml)","1 slice fresh ginger","1 tsp salt, divided","Sambal: 12 dried red chiles (soaked in hot water 15 min) or 2 tbsp chili flakes, 1 onion, 3 garlic cloves, 3 tbsp oil, 2 tsp tamarind paste, 2 tbsp sugar","4 eggs","½ cup (75 g) roasted peanuts","1 cucumber, sliced","½ cup (30 g) dried anchovies (ikan bilis), fried crisp (optional)"],
  steps:[
   {name:"Cook the coconut rice",desc:"Put the rice, coconut milk and water, ginger, and ½ tsp salt in a pot. Bring to a boil, then cover and cook on low without lifting the lid. Rest 5 min and fluff.",min:20},
   {name:"Make the sambal",desc:"Blend the drained chiles, onion, and garlic into a paste. Fry the paste in the oil over medium-low heat, stirring often, until dark red and the oil separates. Stir in the tamarind, sugar, and ½ tsp salt and cook 2 min more.",min:15},
   {name:"Boil the eggs",desc:"Boil the eggs 9 min, then cool in cold water and peel. Cut in half.",min:9},
   {name:"Serve",desc:"Mound rice on each plate with a spoonful of sambal, half an egg or two, peanuts, cucumber slices, and anchovies.",min:4,timer:false}]},

 {id:"curry-laksa",title:"Curry Laksa (Malaysian Coconut Curry Noodle Soup)",cuisine:"Malaysian",diet:["halal","glutenfree"],serves:4,cost:3.00,meal:["dinner","lunch"],tags:["soup","noodles","curry"],
  desc:"A rich, spicy coconut curry broth poured over rice noodles, chicken, tofu puffs, and bean sprouts, finished with a boiled egg, mint, and lime. Store-bought laksa paste makes it a weeknight dish.",
  pantry:["laksa paste","coconut milk","chicken broth","chicken thighs","rice vermicelli","tofu","bean sprouts","eggs","lime","mint"],
  ingredients:["1 tbsp oil","⅓ cup (90 g) laksa paste (check it's gluten-free)","1 can (400 ml) coconut milk","4 cups (1 L) chicken broth (check it's gluten-free)","1 tbsp fish sauce","2 tsp sugar","450 g (1 lb) boneless chicken thighs, thinly sliced (halal-certified to keep it halal)","200 g (7 oz) fried tofu puffs or firm tofu, cubed","225 g (8 oz) thin rice vermicelli","2 cups (200 g) bean sprouts","2 eggs, boiled 9 min and halved","Mint or cilantro, and lime wedges, to serve"],
  steps:[
   {name:"Fry the paste",desc:"Heat the oil in a large pot over medium heat and fry the laksa paste, stirring, until fragrant and darker.",min:3},
   {name:"Make the broth",desc:"Stir in the coconut milk, broth, fish sauce, and sugar and bring to a simmer.",min:5},
   {name:"Cook the chicken",desc:"Add the chicken and tofu and simmer gently. Check one piece of chicken: no pink inside (165°F / 74°C).",min:8},
   {name:"Soak the noodles",desc:"Meanwhile, soak the vermicelli in boiling water until soft, then drain and divide among bowls.",min:5,timer:false},
   {name:"Serve",desc:"Top the noodles with bean sprouts, ladle the hot soup and chicken over, and finish with egg halves, mint, and a squeeze of lime.",min:3,timer:false}]},

 {id:"parippu",title:"Parippu (Sri Lankan Coconut Dhal)",cuisine:"Sri Lankan",diet:["vegan","vegetarian","halal","glutenfree"],serves:4,cost:0.75,meal:["dinner","side"],tags:["curry","beans","onepot"],
  desc:"The gentle, golden lentil curry on every Sri Lankan rice-and-curry table: red lentils simmered with turmeric and green chile, enriched with coconut milk, and topped with mustard seeds and onion fried in oil.",
  pantry:["red lentils","coconut milk","onion","garlic","green chiles","turmeric","mustard seeds","cumin","curry leaves"],
  ingredients:["1 cup (200 g) red lentils, rinsed","2½ cups (600 ml) water","½ tsp turmeric","1 green chile, slit","2 garlic cloves, sliced","1 cup (240 ml) coconut milk","1 tsp salt","2 tbsp oil","1 tsp mustard seeds","½ tsp cumin seeds","1 small onion, thinly sliced","8 curry leaves (optional)"],
  steps:[
   {name:"Simmer the lentils",desc:"Simmer the lentils with the water, turmeric, chile, and garlic, stirring now and then, until soft and breaking apart.",min:15},
   {name:"Add the coconut milk",desc:"Stir in the coconut milk and salt and simmer until creamy, like a thick soup.",min:5},
   {name:"Temper",desc:"Heat the oil in a small pan over medium heat. Add the mustard and cumin seeds; when they pop, add the onion and curry leaves and fry until golden. Pour it all over the dhal.",min:6},
   {name:"Serve",desc:"Stir and serve with rice and pol sambol.",min:1,timer:false}]},

 {id:"pol-sambol",title:"Pol Sambol (Sri Lankan Coconut Relish)",cuisine:"Sri Lankan",diet:["vegan","vegetarian","halal","glutenfree"],serves:4,cost:0.50,meal:["side"],tags:["salad"],
  desc:"A bright, spicy no-cook relish of fresh coconut, red onion, chili, and lime, squeezed together by hand until pink. Sri Lankans eat it with rice and curry, bread, or string hoppers at almost every meal.",
  pantry:["coconut","red onion","chili flakes","paprika","lime","salt"],
  ingredients:["2 cups (160 g) grated coconut (frozen and thawed, or 1½ cups desiccated coconut soaked in ½ cup warm water)","½ small red onion, very finely chopped","1–2 tsp chili flakes","1 tsp paprika (for color)","½ tsp salt","Juice of 1 lime"],
  steps:[
   {name:"Mix by hand",desc:"In a bowl, rub the onion, chili flakes, paprika, and salt together with your fingers to release the onion's juices (wear a glove if your skin is sensitive).",min:2,timer:false},
   {name:"Add the coconut",desc:"Add the coconut and lime juice and squeeze and mix until the coconut is evenly pink and moist. Taste for salt, lime, and heat.",min:3,timer:false},
   {name:"Serve",desc:"Serve right away, or keep covered in the fridge for up to 2 days.",min:1,timer:false}]},

 {id:"taiwanese-beef-noodle-soup",title:"Taiwanese Beef Noodle Soup (Niu Rou Mian)",cuisine:"Taiwanese",diet:["halal"],serves:6,cost:4.25,meal:["dinner"],tags:["soup","noodles"],
  desc:"Taiwan's national comfort food: chunks of beef braised until meltingly tender in a dark, spicy broth of soy sauce, chili bean paste, star anise, and tomato, served over chewy wheat noodles with bok choy. Usually made with rice wine; this version leaves it out.",
  pantry:["beef","soy sauce","chili bean paste","star anise","ginger","garlic","green onions","tomatoes","noodles","bok choy"],
  ingredients:["1.2 kg (2½ lb) beef shank or chuck, in 4 cm (1½ in) chunks (halal-certified to keep it halal)","2 tbsp oil","1 thumb ginger, sliced","6 garlic cloves, smashed","4 green onions, in long pieces, plus more sliced to serve","2 tbsp spicy bean paste (doubanjiang)","2 tomatoes, quartered","½ cup (120 ml) soy sauce","1 tbsp sugar","3 star anise","1 cinnamon stick","10 cups (2.4 L) water","450 g (1 lb) thick wheat noodles","4 heads baby bok choy, halved"],
  steps:[
   {name:"Blanch the beef",desc:"Put the beef in a pot of cold water, bring to a boil for 3 min to release the scum, then drain and rinse the beef.",min:10},
   {name:"Build the broth",desc:"In a large pot, heat the oil over medium heat and fry the ginger, garlic, and green onions 2 min. Stir in the bean paste for 1 min, then the tomatoes, soy sauce, sugar, spices, beef, and water.",min:6},
   {name:"Braise",desc:"Bring to a boil, then cover and simmer gently until the beef is very tender when poked with a fork.",min:120},
   {name:"Cook the noodles and bok choy",desc:"Near the end, cook the noodles in a separate pot of boiling water as the package says, adding the bok choy for the last minute. Drain.",min:8},
   {name:"Serve",desc:"Skim the fat from the broth and taste for salt. Divide the noodles and bok choy among bowls, add beef, and ladle the hot broth over. Top with sliced green onions.",min:3,timer:false}]},

 {id:"popcorn-chicken",title:"Taiwanese Popcorn Chicken (Yan Su Ji)",cuisine:"Taiwanese",diet:["halal"],serves:4,cost:2.00,meal:["dinner","snack"],tags:["fried"],
  desc:"The night-market favorite: bite-size chicken marinated in soy, garlic, and five-spice, coated in starch, and fried twice for an extra-crunchy shell, then tossed with crispy basil and salt-and-pepper seasoning.",
  pantry:["chicken thighs","soy sauce","garlic","five-spice","white pepper","cornstarch","basil","oil"],
  ingredients:["680 g (1½ lb) boneless chicken thighs, in 2.5 cm (1 in) pieces (halal-certified to keep it halal)","2 tbsp soy sauce","3 garlic cloves, grated","1 tsp sugar","½ tsp five-spice powder","1 egg","1 cup (130 g) sweet potato starch or cornstarch","1 L (4 cups) oil, for frying","1 cup Thai or regular basil leaves","Seasoning: ½ tsp salt, ½ tsp white pepper, ¼ tsp five-spice"],
  steps:[
   {name:"Marinate",desc:"Mix the chicken with the soy sauce, garlic, sugar, five-spice, and egg. Let it sit at least 30 min.",min:30,prep:true},
   {name:"Coat",desc:"Toss the chicken pieces in the starch until fully coated, pressing so it sticks. Let them rest 5 min so the coating turns damp.",min:7,timer:false},
   {name:"First fry",desc:"Heat the oil in a deep pot to 350°F (175°C). Fry the chicken in batches, 4 min per batch, until pale golden. Drain on a rack.",min:14,timer:false},
   {name:"Second fry",desc:"Raise the oil to 375°F (190°C) and fry all the chicken again for 1–2 min until deep golden and crunchy. Check one piece of chicken: no pink inside (165°F / 74°C). Fry the basil for 10 seconds at the end (stand back, it spatters).",min:5,timer:false},
   {name:"Season and serve",desc:"Toss the chicken and basil with the seasoning and serve hot with toothpicks.",min:1,timer:false}]}
);
