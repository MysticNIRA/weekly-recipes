/* A sixth dish for the cuisines that had five, chosen for variety: cheap staples, breakfasts, and
   desserts as well as dinners. Like the other recipe files, meat dishes are halal-friendly (no
   pork or alcohol), and traditional pork is swapped and mentioned in the description. */
RECIPES.push(
 {id:"frijoles-antioquenos",title:"Frijoles Antioqueños (Colombian Beans with Plantain)",cuisine:"Colombian",diet:["vegetarian","vegan","halal","glutenfree"],serves:4,cost:1.60,meal:["dinner","lunch"],tags:["beans","stew"],
  desc:"The everyday beans of Medellín: soft red beans simmered with green plantain and carrot until thick, then stirred with hogao, a quick tomato and scallion sauce. Usually cooked with a piece of pork; this version leaves it out. Served over rice with avocado.",
  pantry:["pinto beans","green plantain","carrot","onion","tomatoes","scallions","garlic","cumin","rice","avocado","oil"],
  ingredients:["2 cans (425 g / 15 oz each) pinto or cranberry beans, with their liquid","1 cup (240 ml) water","1 green plantain, peeled and cut in small cubes","1 carrot, grated","2 tbsp oil","1 onion, finely chopped","2 tomatoes, chopped","2 scallions, chopped","2 garlic cloves, minced","1 tsp ground cumin","1 tsp salt","1 cup (200 g) long-grain white rice","2 cups (480 ml) water, for the rice","To serve: 1 avocado, sliced"],
  steps:[
   {name:"Simmer the beans",desc:"Put the beans and their liquid, 1 cup water, the plantain, and the carrot in a pot. Simmer, stirring now and then, until the plantain is soft and starting to thicken the beans.",min:25},
   {name:"Cook the rice",desc:"Meanwhile, bring the rice, 2 cups water, and a pinch of salt to a boil, then cover and cook on low until the water is gone.",min:18},
   {name:"Make the hogao",desc:"Meanwhile, heat the oil in a pan and cook the onion, tomatoes, scallions, garlic, and cumin until soft and saucy.",min:10},
   {name:"Finish",desc:"Stir the hogao and salt into the beans and simmer a few more minutes. Mash a few plantain pieces against the side of the pot if you want it thicker.",min:5},
   {name:"Serve",desc:"Serve the beans over rice, with avocado on the side.",min:1,timer:false}]},

 {id:"atol-de-elote",title:"Atol de Elote (Salvadoran Sweet Corn Drink)",cuisine:"Salvadoran",diet:["vegetarian","halal","glutenfree"],serves:4,cost:0.65,meal:["breakfast","snack"],tags:["sweets"],
  desc:"A thick, warm corn drink sipped from a cup on cool mornings and at festivals: fresh or frozen corn blended with milk, strained, and simmered with sugar and cinnamon until it's like a pourable pudding.",
  pantry:["corn","milk","sugar","cinnamon"],
  ingredients:["3 cups (450 g) frozen corn kernels, thawed (or kernels cut from 4 ears)","3 cups (720 ml) whole milk","⅓ cup (65 g) sugar","1 cinnamon stick","Pinch of salt"],
  steps:[
   {name:"Blend",desc:"Blend the corn with the milk until as smooth as you can get it.",min:3,timer:false},
   {name:"Strain",desc:"Pour through a sieve into a pot, pressing on the pulp with a spoon to get all the liquid out. Throw away the skins left in the sieve.",min:5,timer:false},
   {name:"Simmer",desc:"Add the sugar, cinnamon, and salt. Cook over medium-low heat, stirring all the time so it doesn't stick or boil over, until thick enough to coat a spoon.",min:15},
   {name:"Serve",desc:"Take out the cinnamon stick and serve hot in mugs.",min:1,timer:false}]},

 {id:"espaguetis-dominicanos",title:"Espaguetis a la Dominicana (Dominican Spaghetti)",cuisine:"Dominican",diet:["halal"],serves:6,cost:1.15,meal:["dinner","lunch"],tags:["pasta"],
  desc:"The Dominican kids' favorite and beach-day classic: spaghetti in a creamy tomato sauce with browned salami, peppers, and a splash of evaporated milk, topped with cheese. Dominican salami often has pork in it; beef salami or beef hot dogs work the same way.",
  pantry:["spaghetti","beef salami","onion","bell pepper","garlic","tomato sauce","tomato paste","evaporated milk","cheese","oregano","oil"],
  ingredients:["450 g (1 lb) spaghetti","2 tbsp oil","200 g (7 oz) beef salami or beef hot dogs, diced (halal-certified to keep it halal)","1 onion, chopped","1 green bell pepper, chopped","3 garlic cloves, minced","1 can (227 g / 8 oz) tomato sauce","2 tbsp tomato paste","1 tsp dried oregano","½ cup (120 ml) evaporated milk","½ cup (50 g) grated cheddar or other melting cheese","½ tsp salt","¼ tsp black pepper"],
  steps:[
   {name:"Boil the spaghetti",desc:"Boil the spaghetti in salted water as the package says. Save ½ cup of the pasta water, then drain.",min:10},
   {name:"Brown the salami",desc:"Meanwhile, heat the oil in a large pan and fry the salami until browned at the edges.",min:5},
   {name:"Make the sauce",desc:"Add the onion, pepper, and garlic and cook until soft. Stir in the tomato sauce, tomato paste, oregano, salt, and pepper and simmer.",min:8},
   {name:"Toss",desc:"Stir in the evaporated milk, then add the spaghetti and toss over low heat until coated, adding a splash of pasta water if it's dry.",min:2,timer:false},
   {name:"Serve",desc:"Top with the cheese and serve.",min:1,timer:false}]},

 {id:"pen-patat",title:"Pen Patat (Haitian Sweet Potato Pudding Cake)",cuisine:"Haitian",diet:["vegetarian","halal","glutenfree"],serves:10,cost:0.75,meal:["dessert"],tags:["sweets","oven"],
  desc:"A Haitian holiday dessert: grated sweet potato baked with banana, coconut milk, ginger, and warm spices into a dense, sliceable pudding with a caramelized top. No flour needed.",
  pantry:["sweet potatoes","bananas","coconut milk","evaporated milk","brown sugar","butter","raisins","ginger","cinnamon","nutmeg","vanilla"],
  ingredients:["1 kg (2 lb) sweet potatoes (the white-fleshed kind if you can find them), peeled","2 ripe bananas, mashed","1 can (400 ml / 13.5 oz) coconut milk","1 can (354 ml / 12 oz) evaporated milk","¾ cup (165 g) brown sugar","3 tbsp butter, melted, plus more for the pan","¼ cup (40 g) raisins","1 tbsp grated fresh ginger","1 tsp ground cinnamon","½ tsp ground nutmeg","1 tsp vanilla extract","¼ tsp salt"],
  steps:[
   {name:"Heat the oven",desc:"Heat the oven to 350°F (175°C) and butter a 23 × 33 cm (9 × 13 in) baking dish.",min:3,timer:false},
   {name:"Grate the sweet potatoes",desc:"Grate the sweet potatoes on the fine side of a grater, or in a food processor.",min:15,timer:false},
   {name:"Mix",desc:"Stir everything together in a big bowl until well mixed. It will be loose and soupy. Pour it into the dish.",min:5,timer:false},
   {name:"Bake",desc:"Bake until firm in the middle and dark golden on top. Stir it once after the first 20 minutes, then leave it alone.",min:90},
   {name:"Cool and serve",desc:"Let it cool so it sets, then cut into squares. It slices best the next day.",min:30}]},

 {id:"bauernfruhstuck",title:"Bauernfrühstück (German Farmer's Breakfast)",cuisine:"German",diet:["halal","glutenfree"],serves:4,cost:1.10,meal:["breakfast","dinner"],tags:["eggs"],
  desc:"A filling one-pan breakfast from German farm kitchens: sliced boiled potatoes fried until crisp with onion and bacon, then set in eggs like a big omelet. A great use for leftover potatoes. Usually made with pork bacon; turkey or beef bacon keeps it halal.",
  pantry:["potatoes","eggs","onion","turkey bacon","butter","milk","chives"],
  ingredients:["600 g (1⅓ lb) waxy potatoes (or leftover boiled potatoes)","4 slices turkey bacon or beef bacon, chopped (pork bacon is traditional)","2 tbsp butter","1 onion, sliced","6 eggs","2 tbsp milk","½ tsp salt","¼ tsp black pepper","2 tbsp chopped chives or scallions"],
  steps:[
   {name:"Boil the potatoes",desc:"Boil the potatoes in their skins until just tender. Skip this if you're using leftovers.",min:20},
   {name:"Cool and slice",desc:"Drain and let them cool enough to handle, then peel if you like and slice thickly.",min:10,timer:false},
   {name:"Fry the bacon and potatoes",desc:"Fry the bacon in a large pan until crisp, then add the butter, potatoes, and onion. Fry, turning now and then, until the potatoes are golden and crisp at the edges.",min:12},
   {name:"Add the eggs",desc:"Beat the eggs with the milk, salt, and pepper and pour over the potatoes. Cover and cook on low until the eggs are set.",min:5},
   {name:"Serve",desc:"Sprinkle with chives and cut into wedges. Good with a pickle or sliced tomato.",min:1,timer:false}]},

 {id:"potato-farls",title:"Potato Farls (Irish Potato Bread) with Eggs",cuisine:"Irish",diet:["vegetarian","halal"],serves:4,cost:0.60,meal:["breakfast","side"],tags:["bread","eggs"],
  desc:"Soft potato bread from the north of Ireland, a must on an Ulster fry: mashed potato and a little flour rolled into a circle, cut in quarters (farls), and browned in a dry pan. Served hot with butter and fried eggs. A good use for leftover mash.",
  pantry:["potatoes","flour","butter","eggs"],
  ingredients:["500 g (1 lb) floury potatoes such as russets, peeled and cut in chunks","2 tbsp butter, plus more to serve","¾ cup (95 g) all-purpose flour, plus more for rolling","½ tsp salt","To serve: 4 eggs, fried"],
  steps:[
   {name:"Boil the potatoes",desc:"Boil the potatoes until very soft.",min:15},
   {name:"Mash",desc:"Drain well, let them steam dry for a minute, then mash with the butter and salt until smooth.",min:3,timer:false},
   {name:"Make the dough",desc:"While the potatoes are still warm, stir in the flour to make a soft dough. Pat it on a floured counter into a circle about 1 cm (½ in) thick and cut it into 4 wedges.",min:5,timer:false},
   {name:"Brown the farls",desc:"Cook the farls in a dry pan over medium heat, 3–4 min per side, until golden brown in spots. Fry the eggs in the same pan when the farls are done.",min:10},
   {name:"Serve",desc:"Serve the farls hot with butter and a fried egg each.",min:1,timer:false}]},

 {id:"turos-csusza",title:"Túrós Csusza (Hungarian Noodles with Cottage Cheese)",cuisine:"Hungarian",diet:["halal"],serves:4,cost:1.85,meal:["dinner","lunch"],tags:["pasta","noodles"],
  desc:"Hungarian comfort food made from a few cheap things: wide noodles tossed with crumbly cottage cheese and sour cream, topped with crispy bacon bits. Usually made with pork bacon; turkey or beef bacon keeps it halal.",
  pantry:["egg noodles","cottage cheese","sour cream","turkey bacon","butter","dill"],
  ingredients:["400 g (14 oz) wide egg noodles","6 slices turkey bacon or beef bacon, chopped (pork bacon is traditional)","1 tbsp butter","2 cups (450 g) cottage cheese or farmer's cheese","1 cup (240 g) sour cream","½ tsp salt","¼ tsp black pepper","1 tbsp chopped dill (optional)"],
  steps:[
   {name:"Boil the noodles",desc:"Boil the noodles in salted water as the package says, then drain.",min:8},
   {name:"Crisp the bacon",desc:"Meanwhile, fry the bacon in the butter until crisp. Leave it in the pan.",min:6},
   {name:"Toss",desc:"Toss the hot noodles in the bacon pan with the salt and pepper. Gently fold in half the cottage cheese.",min:2,timer:false},
   {name:"Serve",desc:"Divide into bowls and top each with the rest of the cottage cheese, a big spoon of sour cream, and dill.",min:2,timer:false}]},

 {id:"pierogi-ruskie",title:"Pierogi Ruskie (Polish Potato and Cheese Dumplings)",cuisine:"Polish",diet:["vegetarian","halal"],serves:6,cost:0.80,meal:["dinner"],tags:["dumplings"],
  desc:"Poland's most loved dumplings: soft dough wrapped around mashed potato, farmer's cheese, and fried onion, boiled, then topped with more golden onions and sour cream. A project, but they freeze well, so make a big batch.",
  pantry:["flour","eggs","potatoes","farmer's cheese","onions","butter","sour cream"],
  ingredients:["3 cups (375 g) all-purpose flour, plus more for rolling","1 egg","¾ cup (180 ml) warm water","2 tbsp oil","1 tsp salt, divided","500 g (1 lb) potatoes, peeled and cut in chunks","200 g (7 oz) farmer's cheese, ricotta, or dry cottage cheese","2 onions, finely chopped","3 tbsp butter","½ tsp black pepper","To serve: ½ cup (120 g) sour cream"],
  steps:[
   {name:"Boil the potatoes",desc:"Boil the potatoes until very soft.",min:15},
   {name:"Make the dough",desc:"Meanwhile, mix the flour, egg, warm water, oil, and ½ tsp salt and knead until smooth and soft. Cover it with the bowl.",min:8,timer:false},
   {name:"Fry the onions",desc:"Cook the onions in the butter over medium-low heat until soft and golden.",min:12},
   {name:"Make the filling",desc:"Drain and mash the potatoes, then mix in the cheese, half the onions, the pepper, and ½ tsp salt. Let the dough rest while the filling cools a little.",min:15},
   {name:"Fill the pierogi",desc:"Roll the dough thin (about 2 mm, like a coin) on a floured counter and cut 7 cm (3 in) circles. Put a spoon of filling on each, fold into a half-moon, and pinch the edges tightly closed. Makes about 36.",min:35,timer:false},
   {name:"Boil",desc:"Boil in batches in a big pot of salted water. When they float, cook 2 min more, then lift them out with a slotted spoon.",min:15,timer:false},
   {name:"Serve",desc:"Top with the rest of the fried onions and a spoon of sour cream.",min:1,timer:false}]},

 {id:"molokhia",title:"Molokhia (Egyptian Green Soup with Chicken)",cuisine:"Egyptian",diet:["halal","glutenfree"],serves:4,cost:3.00,meal:["dinner"],tags:["soup"],
  desc:"Egypt's favorite home dish: finely minced jute leaves simmered in chicken broth and finished with garlic fried in butter with coriander. Silky, garlicky, and green, eaten with rice, bread, and the chicken from the broth. Look for frozen molokhia at Middle Eastern or international stores.",
  pantry:["chicken","molokhia","onion","garlic","coriander","butter","rice","lemon"],
  ingredients:["1 kg (2 lb) bone-in chicken thighs or legs","8 cups (1.9 L) water","1 onion, halved","2 bay leaves","4 cardamom pods","1½ tsp salt","400 g (14 oz) frozen minced molokhia, thawed","2 tbsp butter or ghee","8 garlic cloves, minced","2 tsp ground coriander","1½ cups (300 g) long-grain white rice","3 cups (720 ml) water, for the rice","To serve: 1 lemon, in wedges"],
  steps:[
   {name:"Make the broth",desc:"Put the chicken, 8 cups water, onion, bay leaves, cardamom, and salt in a big pot. Bring to a boil, skim off the foam, then simmer until the chicken is cooked through and tender (165°F / 74°C).",min:40},
   {name:"Cook the rice",desc:"Meanwhile, bring the rice and 3 cups water to a boil with a pinch of salt, then cover and cook on low until the water is gone.",min:18},
   {name:"Strain",desc:"Lift out the chicken. Strain the broth and put 5 cups back in the pot. Save the rest for another day.",min:3,timer:false},
   {name:"Cook the molokhia",desc:"Bring the broth to a simmer, stir in the molokhia, and cook gently, without letting it boil hard, until heated through.",min:5},
   {name:"Fry the garlic",desc:"Melt the butter in a small pan and fry the garlic and coriander, stirring, until the garlic is just golden. Pour it into the soup (it will sizzle) and stir.",min:2,timer:false},
   {name:"Serve",desc:"Serve the soup in bowls with rice, the chicken, and lemon wedges. Spoon the soup over the rice.",min:1,timer:false}]},

 {id:"waakye",title:"Waakye (Ghanaian Rice and Beans)",cuisine:"Ghanaian",diet:["vegetarian","halal","glutenfree"],serves:4,cost:1.30,meal:["breakfast","lunch","dinner"],tags:["rice","beans","onepot"],
  desc:"Ghana's favorite street breakfast and lunch: rice and black-eyed peas cooked together until reddish-brown, served with boiled eggs and hot pepper sauce. The color usually comes from dried sorghum leaves; a pinch of baking soda gets you close.",
  pantry:["rice","black-eyed peas","baking soda","eggs","tomato","onion","hot sauce"],
  ingredients:["2 cans (425 g / 15 oz each) black-eyed peas or red kidney beans, with their liquid","1½ cups (300 g) long-grain white rice, rinsed","2 cups (480 ml) water","¼ tsp baking soda (or 2–3 dried waakye leaves, if you can find them)","1 tsp salt","To serve: 4 eggs","To serve: 1 tomato and 1 small onion, sliced","To serve: hot pepper sauce or shito"],
  steps:[
   {name:"Cook the rice and beans",desc:"Put the beans and their liquid, the water, baking soda (or leaves), and salt in a pot and bring to a boil. Stir in the rice, cover, and cook on low until the rice is soft and has soaked up the liquid.",min:20},
   {name:"Boil the eggs",desc:"Meanwhile, boil the eggs 10 min, then cool them in cold water and peel.",min:10},
   {name:"Rest",desc:"Turn off the heat and leave the pot covered so the rice finishes steaming. Take out the leaves if you used them.",min:5},
   {name:"Serve",desc:"Serve the waakye with halved eggs, sliced tomato and onion, and hot pepper sauce.",min:1,timer:false}]},

 {id:"mandazi",title:"Mandazi (Kenyan Coconut Doughnuts)",cuisine:"Kenyan",diet:["vegetarian","halal"],serves:8,cost:0.35,meal:["breakfast","snack"],tags:["sweets","fried"],
  desc:"East Africa's everyday doughnut: lightly sweet triangles flavored with coconut milk and cardamom, fried until puffed and golden. Eaten for breakfast with chai or as a snack any time.",
  pantry:["flour","sugar","baking powder","cardamom","coconut milk","eggs","butter","oil"],
  ingredients:["3 cups (375 g) all-purpose flour, plus more for rolling","½ cup (100 g) sugar","2 tsp baking powder","½ tsp ground cardamom","¼ tsp salt","1 cup (240 ml) canned coconut milk","1 egg","2 tbsp butter, melted","Oil for frying, about 2 cups (480 ml)"],
  steps:[
   {name:"Make the dough",desc:"Mix the flour, sugar, baking powder, cardamom, and salt. Add the coconut milk, egg, and butter and knead until smooth and soft, adding a spoon of flour if it's sticky.",min:5,timer:false},
   {name:"Rest the dough",desc:"Cover and let the dough rest so it's easier to roll.",min:20},
   {name:"Roll and cut",desc:"Roll the dough about 1 cm (½ in) thick on a floured counter. Cut it into 8 cm (3 in) squares, then cut each square into 2 triangles. Makes about 24.",min:8,timer:false},
   {name:"Fry",desc:"Heat 5 cm (2 in) of oil to 350°F (175°C). Fry a few at a time, 2–3 min per batch, turning, until puffed and golden. Drain on paper towels.",min:15,timer:false},
   {name:"Serve",desc:"Serve warm or at room temperature, with tea.",min:1,timer:false}]},

 {id:"mantu",title:"Mantu (Afghan Beef Dumplings with Yogurt and Lentil Sauce)",cuisine:"Afghan",diet:["halal"],serves:4,cost:2.90,meal:["dinner"],tags:["dumplings"],
  desc:"A special-occasion favorite in Afghanistan: steamed dumplings filled with spiced beef and onion, served on garlicky yogurt and topped with a tomato and lentil sauce and dried mint. Store-bought wonton wrappers make them easy.",
  pantry:["ground beef","onions","coriander","cumin","wonton wrappers","red lentils","tomato paste","garlic","yogurt","dried mint","oil"],
  ingredients:["450 g (1 lb) ground beef","2 onions, finely chopped","1 tsp ground coriander","½ tsp ground cumin","1 tsp salt, divided","½ tsp black pepper","1 pack (350 g / 12 oz) square wonton wrappers, about 40","2 tbsp oil","2 tbsp tomato paste","2 garlic cloves, minced, divided","½ cup (100 g) red lentils, rinsed","1½ cups (360 ml) water","1½ cups (360 g) plain yogurt","1 tsp dried mint"],
  steps:[
   {name:"Make the filling",desc:"Mix the beef, onions, coriander, cumin, ½ tsp salt, and pepper with your hands until well combined.",min:5,timer:false},
   {name:"Fill the dumplings",desc:"Put a heaping teaspoon of filling in the middle of a wrapper, wet the edges, bring two opposite corners up and pinch, then pinch the other two corners together. Line a steamer basket with oiled parchment and set them in it, not touching.",min:30,timer:false},
   {name:"Make the lentil sauce",desc:"Heat the oil in a small pot and stir the tomato paste and half the garlic for 1 min. Add the lentils, water, and ½ tsp salt and simmer until the lentils are soft and saucy.",min:15},
   {name:"Steam",desc:"Steam the dumplings over boiling water, in batches if needed, until the filling is cooked through (160°F / 71°C inside).",min:20},
   {name:"Make the yogurt",desc:"Stir the rest of the garlic and a pinch of salt into the yogurt.",min:2,timer:false},
   {name:"Serve",desc:"Spread yogurt on a platter, arrange the dumplings on top, spoon the lentil sauce over, and sprinkle with dried mint.",min:2,timer:false}]},

 {id:"bubur-cha-cha",title:"Bubur Cha Cha (Malaysian Sweet Potato Coconut Dessert)",cuisine:"Malaysian",diet:["vegetarian","vegan","halal","glutenfree"],serves:6,cost:0.80,meal:["dessert","snack"],tags:["sweets","soup"],
  desc:"A colorful Malaysian dessert soup: cubes of orange and purple sweet potato and taro in sweet coconut milk scented with pandan. Eaten warm or cold, and often made for Ramadan and Chinese New Year.",
  pantry:["sweet potatoes","taro","coconut milk","sugar","pandan","salt"],
  ingredients:["300 g (⅔ lb) sweet potatoes (orange and purple if you can), peeled and cut in 2 cm (¾ in) cubes","300 g (⅔ lb) taro, peeled and cut in 2 cm (¾ in) cubes (or more sweet potato)","2 cups (480 ml) water","⅓ cup (65 g) sugar or palm sugar","2 pandan leaves, tied in a knot (or ½ tsp vanilla extract)","1 can (400 ml / 13.5 oz) coconut milk","¼ tsp salt"],
  steps:[
   {name:"Cook the sweet potato and taro",desc:"Steam or boil the sweet potato and taro until a knife slides in easily. Taro must be fully cooked; underdone taro can make your mouth itch.",min:15},
   {name:"Make the syrup",desc:"Meanwhile, simmer the water, sugar, and pandan until the sugar dissolves.",min:5},
   {name:"Add the coconut milk",desc:"Stir in the coconut milk and salt and heat gently. Don't let it boil hard or it can split. Take out the pandan.",min:3,timer:false},
   {name:"Serve",desc:"Add the sweet potato and taro and serve warm, or chill it and serve cold with ice.",min:1,timer:false}]},

 {id:"pol-roti",title:"Pol Roti (Sri Lankan Coconut Flatbread)",cuisine:"Sri Lankan",diet:["vegetarian","vegan","halal"],serves:4,cost:0.45,meal:["breakfast","side"],tags:["bread"],
  desc:"Rustic Sri Lankan flatbread made with lots of grated coconut, onion, and green chile, cooked in a dry pan. Breakfast with lunu miris or pol sambol, or a side for any curry.",
  pantry:["flour","coconut","red onion","green chile","salt","oil"],
  ingredients:["2 cups (250 g) all-purpose flour","1 cup (80 g) grated coconut (fresh or frozen, or unsweetened dried coconut soaked in ¼ cup warm water)","1 small red onion, finely chopped","1 green chile, finely chopped","½ tsp salt","About ½ cup (120 ml) water","1 tbsp oil","To serve: lunu miris, pol sambol, or a curry"],
  steps:[
   {name:"Make the dough",desc:"Mix the flour, coconut, onion, chile, and salt. Add the water a little at a time and knead to a soft, slightly sticky dough. Rub the oil over it.",min:5,timer:false},
   {name:"Rest",desc:"Cover and let the dough rest.",min:10},
   {name:"Shape",desc:"Divide into 8 balls. With oiled hands, press each into a circle about 1 cm (½ in) thick on a piece of parchment or a plate.",min:5,timer:false},
   {name:"Cook",desc:"Cook in a dry pan over medium heat, 3–4 min per side, until browned in spots and cooked through.",min:15,timer:false},
   {name:"Serve",desc:"Serve warm with lunu miris, pol sambol, or a curry.",min:1,timer:false}]},

 {id:"di-gua-zhou",title:"Di Gua Zhou (Taiwanese Sweet Potato Congee)",cuisine:"Taiwanese",diet:["vegetarian","halal","glutenfree"],serves:4,cost:0.80,meal:["breakfast"],tags:["rice","eggs"],
  desc:"A Taiwanese home breakfast from leaner times that people still crave: rice simmered with sweet potato into a soft, naturally sweet porridge, eaten with small salty sides like scallion eggs and pickles.",
  pantry:["rice","sweet potatoes","eggs","scallions","pickles","tamari"],
  ingredients:["¾ cup (150 g) white rice, rinsed","8 cups (1.9 L) water","2 sweet potatoes (about 500 g), peeled and cut in 2 cm (¾ in) cubes","¼ tsp salt","4 eggs","2 scallions, chopped","1 tbsp oil","To serve: pickled cucumbers or other pickles","To serve: 1 tbsp gluten-free soy sauce or tamari"],
  steps:[
   {name:"Start the rice",desc:"Bring the rice and water to a boil, then lower the heat and simmer, stirring now and then so it doesn't stick.",min:20},
   {name:"Add the sweet potato",desc:"Add the sweet potato and salt and simmer, stirring now and then, until the rice has broken down and the sweet potato is soft. Add a splash of water if it gets too thick.",min:25},
   {name:"Make scallion eggs",desc:"Beat the eggs with the scallions and a pinch of salt. Cook in the oil, stirring gently, until just set.",min:3,timer:false},
   {name:"Serve",desc:"Ladle the congee into bowls and serve with the eggs, pickles, and a few drops of tamari.",min:1,timer:false}]},

 {id:"makroudh",title:"Makroudh (Tunisian Date-Filled Semolina Cookies)",cuisine:"North African",diet:["vegetarian","vegan","halal"],serves:12,cost:0.45,meal:["dessert","snack"],tags:["sweets","oven"],
  desc:"Diamond-shaped semolina cookies filled with spiced date paste and soaked in honey-lemon syrup, made for Eid across Tunisia and Algeria. Traditionally fried; this version is baked, which is easier and less messy.",
  pantry:["semolina","dates","oil","sugar","lemon","cinnamon","orange blossom water"],
  ingredients:["3 cups (500 g) fine semolina","½ cup (120 ml) oil","¼ tsp salt","About ¾ cup (180 ml) warm water","250 g (9 oz) soft pitted dates, or date paste","1 tbsp oil, for the filling","½ tsp ground cinnamon","1 cup (200 g) sugar","½ cup (120 ml) water, for the syrup","1 tbsp lemon juice","1 tbsp orange blossom water (optional)"],
  steps:[
   {name:"Make the dough",desc:"Rub the ½ cup oil and salt into the semolina with your fingers until every grain is coated, like wet sand. Add the warm water a little at a time and press (don't knead) into a soft dough. Cover.",min:10,timer:false},
   {name:"Rest the dough",desc:"Let the dough rest so the semolina soaks up the water. Heat the oven to 400°F (200°C) and line a tray with parchment.",min:15},
   {name:"Make the filling",desc:"Mash the dates with 1 tbsp oil and the cinnamon into a smooth paste. Roll it into 4 thin ropes.",min:5,timer:false},
   {name:"Shape",desc:"Divide the dough in 4. Roll each piece into a log, press a deep groove down its length, lay in a date rope, and pinch the dough closed over it. Flatten the log to about 2 cm (¾ in) tall and cut it on a slant into diamonds.",min:15,timer:false},
   {name:"Bake",desc:"Bake on the tray until golden underneath and lightly colored on top.",min:25},
   {name:"Make the syrup",desc:"Meanwhile, simmer the sugar, water, and lemon juice until slightly thick. Stir in the orange blossom water.",min:5},
   {name:"Soak",desc:"Dip the hot cookies in the warm syrup for a few seconds each and set them on a rack to cool. They keep a week in a tin.",min:10,timer:false}]}
);
