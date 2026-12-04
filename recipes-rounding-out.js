/* A famous dish each cuisine was missing, bringing every cuisine to six (American has more). Like
   the other recipe files, meat dishes are halal-friendly (no pork or alcohol), and traditional
   pork, wine, or mirin is swapped and mentioned in the description. */
RECIPES.push(
 {id:"mushroom-risotto",title:"Mushroom Risotto",cuisine:"Italian",diet:["vegetarian","halal","glutenfree"],serves:4,cost:2.25,meal:["dinner"],tags:["rice","onepot"],
  desc:"Northern Italy's creamy rice: short-grain arborio stirred with hot broth a ladle at a time until it turns velvety, then finished with browned mushrooms, butter, and parmesan. Usually started with white wine; this version leaves it out.",
  pantry:["arborio rice","mushrooms","onion","garlic","vegetable broth","butter","parmesan","thyme"],
  ingredients:["6 cups (1.4 L) vegetable broth (check it's gluten-free)","3 tbsp butter, divided","1 tbsp olive oil","450 g (1 lb) mushrooms (cremini or a mix), sliced","1 tsp fresh or ½ tsp dried thyme","1 onion, finely chopped","2 garlic cloves, minced","1½ cups (300 g) arborio rice","1 tbsp lemon juice","¾ cup (60 g) grated parmesan, plus more to serve","½ tsp salt","¼ tsp black pepper"],
  steps:[
   {name:"Heat the broth",desc:"Warm the broth in a pot over low heat and keep it hot.",min:5},
   {name:"Brown the mushrooms",desc:"In a wide heavy pan, heat 1 tbsp butter and the oil over medium-high heat. Cook the mushrooms and thyme without stirring for 3 min, then stir until golden. Scoop them onto a plate.",min:8},
   {name:"Toast the rice",desc:"Lower to medium. Add 1 tbsp butter and the onion and cook until soft, then add the garlic and rice and stir 2 min until the rice edges turn see-through.",min:7},
   {name:"Stir in the broth",desc:"Add a ladle of hot broth and stir until it's mostly absorbed. Keep adding broth a ladle at a time, stirring often, until the rice is creamy and tender with a little bite in the center.",min:20},
   {name:"Finish",desc:"Off the heat, stir in the mushrooms, the last 1 tbsp butter, lemon juice, parmesan, salt, and pepper. It should flow slowly when you tilt the pan; add a splash of broth if it's stiff. Serve right away with more parmesan.",min:2,timer:false}]},

 {id:"pozole-rojo",title:"Chicken Pozole Rojo",cuisine:"Mexican",diet:["halal","glutenfree"],serves:6,cost:2.25,meal:["dinner"],tags:["soup","onepot"],
  desc:"Mexico's celebration soup: chewy hominy and chicken in a brick-red broth of dried chiles and garlic, topped at the table with crunchy cabbage, radish, onion, oregano, and lime. Traditionally made with pork; chicken is a common everyday version.",
  pantry:["chicken thighs","hominy","dried chiles","garlic","onion","oregano","cumin","cabbage","radish","lime"],
  ingredients:["900 g (2 lb) bone-in chicken thighs (halal-certified to keep it halal)","10 cups (2.4 L) water","1 onion, halved, plus ½ onion finely chopped to serve","6 garlic cloves, divided","2 tsp salt","5 dried guajillo chiles, stems and seeds removed","2 dried ancho chiles, stems and seeds removed","1 tsp dried oregano, plus more to serve","½ tsp ground cumin","2 cans (850 g / 29 oz each) white hominy, drained and rinsed","To serve: shredded cabbage, sliced radishes, lime wedges, tostadas"],
  steps:[
   {name:"Simmer the chicken",desc:"Put the chicken, water, halved onion, 3 garlic cloves, and salt in a large pot. Bring to a boil, skim, then simmer. Check one piece of chicken: no pink inside (165°F / 74°C).",min:30},
   {name:"Soak the chiles",desc:"Meanwhile, toast the chiles in a dry skillet 30 seconds per side until fragrant, then cover them with boiling water and let them soften.",min:15},
   {name:"Blend the sauce",desc:"Blend the chiles with 1 cup of their water, the rest of the garlic, the oregano, and cumin until very smooth.",min:3,timer:false},
   {name:"Shred the chicken",desc:"Lift out the chicken, shred it, and throw away the skin and bones. Remove the onion from the broth.",min:6,timer:false},
   {name:"Simmer the pozole",desc:"Pour the chile sauce through a sieve into the broth. Add the hominy and chicken and simmer so the flavors come together. Taste for salt.",min:20},
   {name:"Serve",desc:"Ladle into bowls. Everyone adds cabbage, radish, chopped onion, oregano, and a squeeze of lime, with tostadas on the side.",min:2,timer:false}]},

 {id:"bangers-and-mash",title:"Bangers and Mash with Onion Gravy",cuisine:"British",diet:["halal"],serves:4,cost:2.75,meal:["dinner"],tags:[],
  desc:"British pub comfort: browned sausages on fluffy mashed potatoes, smothered in a sweet, savory onion gravy, with peas on the side. Usually pork sausages; beef or chicken sausages work the same way.",
  pantry:["beef sausages","potatoes","butter","milk","onions","beef broth","flour","peas"],
  ingredients:["8 beef or chicken sausages (halal-certified to keep it halal)","1 tbsp oil","1 kg (2 lb) starchy potatoes, peeled and quartered","4 tbsp butter, divided","½ cup (120 ml) warm milk","1 tsp salt","2 onions, thinly sliced","1 tsp sugar","2 tbsp all-purpose flour","2 cups (480 ml) beef broth","1 tsp Worcestershire sauce or soy sauce","2 cups (300 g) frozen peas, to serve"],
  steps:[
   {name:"Boil the potatoes",desc:"Boil the potatoes in salted water until very tender.",min:20},
   {name:"Cook the onions",desc:"Meanwhile, cook the onions in 2 tbsp butter over medium heat with the sugar, stirring often, until soft and deep golden.",min:15},
   {name:"Brown the sausages",desc:"In another skillet, cook the sausages in the oil over medium heat, turning often, until browned all over and cooked through (160°F / 71°C for beef, 165°F / 74°C for chicken).",min:15},
   {name:"Make the gravy",desc:"Stir the flour into the onions for 1 min, then slowly whisk in the broth and Worcestershire. Simmer, stirring, until thick. Cook the peas in a little water at the same time.",min:5},
   {name:"Mash and serve",desc:"Drain and mash the potatoes with the warm milk, 2 tbsp butter, and salt. Serve the sausages on the mash, with plenty of gravy and the peas.",min:4,timer:false}]},

 {id:"spinach-quiche",title:"Spinach and Cheese Quiche",cuisine:"French",diet:["vegetarian","halal"],serves:6,cost:1.50,meal:["breakfast","lunch","dinner"],tags:["eggs","oven"],
  desc:"A savory French tart: a buttery crust filled with a silky egg custard, spinach, onion, and Gruyère, baked until just set. Quiche Lorraine uses bacon; this version is meat-free. Good warm or cold, for brunch or dinner with a salad.",
  pantry:["pie crust","eggs","milk","cream","spinach","onion","gruyère","nutmeg"],
  ingredients:["1 store-bought pie crust (unbaked, 23 cm / 9 in)","1 tbsp butter","1 onion, finely chopped","280 g (10 oz) frozen chopped spinach, thawed and squeezed very dry","4 eggs","1 cup (240 ml) milk","½ cup (120 ml) heavy cream","½ tsp salt","¼ tsp black pepper","Pinch of nutmeg","1 cup (100 g) grated Gruyère or Swiss cheese"],
  steps:[
   {name:"Heat the oven",desc:"Heat the oven to 375°F (190°C). Fit the crust into a pie dish and set it on a baking sheet.",min:10},
   {name:"Cook the onion",desc:"Cook the onion in the butter over medium heat until soft. Stir in the spinach for 1 min to dry it out.",min:6},
   {name:"Mix the custard",desc:"Whisk the eggs, milk, cream, salt, pepper, and nutmeg until smooth.",min:2,timer:false},
   {name:"Fill",desc:"Spread the spinach and onion over the crust, sprinkle with the cheese, and pour the custard over.",min:2,timer:false},
   {name:"Bake",desc:"Bake until the edges are puffed and golden and the center jiggles only slightly when you nudge the dish.",min:40},
   {name:"Rest",desc:"Let it rest 15 min so it sets enough to slice cleanly.",min:15}]},

 {id:"chicken-tikka-masala",title:"Chicken Tikka Masala",cuisine:"Indian",diet:["halal","glutenfree"],serves:4,cost:2.75,meal:["dinner"],tags:["curry"],
  desc:"Spiced yogurt-marinated chicken, seared until charred at the edges, then simmered in a creamy tomato and onion masala sauce. Born in Indian restaurants in Britain and loved everywhere; serve with rice or naan.",
  pantry:["chicken thighs","yogurt","garam masala","cumin","turmeric","chili powder","garlic","ginger","onion","tomatoes","cream","cilantro"],
  ingredients:["680 g (1½ lb) boneless chicken thighs, in bite-size pieces (halal-certified to keep it halal)","Marinade: ½ cup (120 g) plain yogurt, 1 tbsp lemon juice, 2 tsp garam masala, 1 tsp cumin, 1 tsp chili powder, 1 tsp salt","2 tbsp oil, divided","1 onion, finely chopped","4 garlic cloves, minced","1 tbsp grated ginger","2 tsp garam masala","1 tsp ground cumin","½ tsp turmeric","1 can (400 g / 14 oz) crushed tomatoes","½ cup (120 ml) heavy cream","½ tsp salt","1 tsp sugar","Chopped cilantro, to serve"],
  steps:[
   {name:"Marinate",desc:"Mix the chicken with the marinade and let it sit at least 30 min (or overnight in the fridge).",min:30,prep:true},
   {name:"Sear the chicken",desc:"Heat 1 tbsp oil in a large skillet over high heat. Sear the chicken in one layer, without moving, until charred in spots, 3 min per side. It will finish cooking in the sauce. Move it to a plate.",min:8},
   {name:"Make the masala",desc:"Lower to medium. Add 1 tbsp oil and the onion and cook until golden. Add the garlic, ginger, and spices for 1 min, then the tomatoes, salt, and sugar. Simmer until thick.",min:15},
   {name:"Simmer together",desc:"Stir in the cream and the chicken with its juices. Simmer until the sauce coats the chicken. Check one piece of chicken: no pink inside (165°F / 74°C).",min:8},
   {name:"Serve",desc:"Top with cilantro and serve with rice or naan.",min:1,timer:false}]},

 {id:"spanakopita",title:"Spanakopita (Greek Spinach and Feta Pie)",cuisine:"Greek",diet:["vegetarian","halal"],serves:6,cost:1.75,meal:["dinner","lunch"],tags:["dumplings","oven"],
  desc:"Greece's beloved pie: a filling of spinach, feta, green onions, dill, and egg between flaky, golden layers of buttered phyllo pastry. Easier than it looks, since phyllo forgives torn sheets.",
  pantry:["phyllo pastry","spinach","feta","eggs","green onions","dill","olive oil","butter"],
  ingredients:["450 g (1 lb) frozen chopped spinach, thawed and squeezed very dry","200 g (7 oz) feta, crumbled","2 eggs","6 green onions, sliced","¼ cup chopped fresh dill (or 1 tbsp dried)","¼ tsp black pepper","Pinch of nutmeg","225 g (8 oz) phyllo (about 12 sheets), thawed in the fridge","⅓ cup (80 ml) olive oil and melted butter, mixed"],
  steps:[
   {name:"Heat the oven",desc:"Heat the oven to 375°F (190°C) and brush a 23 × 33 cm (9 × 13 in) baking dish with the oil mixture.",min:10},
   {name:"Make the filling",desc:"Mix the spinach, feta, eggs, green onions, dill, pepper, and nutmeg.",min:4,timer:false},
   {name:"Layer",desc:"Lay in 6 phyllo sheets one at a time, brushing each with oil (torn sheets are fine). Spread the filling evenly, then top with the other 6 sheets, brushing each. Tuck the edges in and score the top into 12 squares with a sharp knife.",min:12,timer:false},
   {name:"Bake",desc:"Bake until deep golden and crisp.",min:45},
   {name:"Rest and serve",desc:"Let it rest 10 min, then cut along the scored lines. Serve warm or at room temperature.",min:10}]},

 {id:"tostones",title:"Tostones (Twice-Fried Green Plantains)",cuisine:"Puerto Rican",diet:["vegan","vegetarian","halal","glutenfree"],serves:4,cost:0.75,meal:["side","snack"],tags:["fried"],
  desc:"Crispy, salty smashed green plantains, fried once to soften, flattened, and fried again until crunchy. The Puerto Rican side dish for almost everything, dipped in garlicky mojo or mayo-ketchup.",
  pantry:["green plantains","oil","salt","garlic","lime","olive oil"],
  ingredients:["3 green plantains","2 cups (480 ml) oil, for frying","1 tsp salt","Garlic dip: 3 garlic cloves grated, 3 tbsp olive oil, juice of 1 lime, pinch of salt"],
  steps:[
   {name:"Peel and cut",desc:"Cut off the ends, slit the peel lengthwise, and pry it off. Cut the plantains into 2.5 cm (1 in) thick rounds.",min:5,timer:false},
   {name:"First fry",desc:"Heat the oil in a deep skillet to 350°F (175°C). Fry the rounds 3 min per side until pale gold and soft, not brown. Drain.",min:7,timer:false},
   {name:"Smash",desc:"Smash each round flat, about 1 cm (½ in) thick, with the bottom of a glass or a heavy mug.",min:4,timer:false},
   {name:"Second fry",desc:"Fry again, 2 min per side, until golden and crisp. Drain on paper towels and sprinkle with salt right away.",min:8,timer:false},
   {name:"Serve",desc:"Mix the garlic dip and serve with the hot tostones.",min:2,timer:false}]},

 {id:"arroz-chaufa",title:"Arroz Chaufa (Peruvian Fried Rice)",cuisine:"Peruvian",diet:["halal"],serves:4,cost:1.75,meal:["dinner","lunch"],tags:["rice","stirfry"],
  desc:"Peru's favorite Chinese-Peruvian (chifa) dish: day-old rice fried hot and fast with chicken, egg, ginger, green onions, and soy sauce until smoky. A weeknight favorite across Lima.",
  pantry:["rice","chicken","eggs","green onions","ginger","garlic","soy sauce","sesame oil","red bell pepper"],
  ingredients:["450 g (1 lb) boneless chicken breast or thigh, diced 1.5 cm (½ in) (halal-certified to keep it halal)","3 tbsp soy sauce, divided","3 eggs, beaten","2 tbsp oil, divided","1 tbsp grated ginger","2 garlic cloves, minced","1 red bell pepper, diced","6 green onions, sliced (whites and greens kept apart)","4 cups (640 g) cold cooked rice, a day old","1 tsp sesame oil"],
  steps:[
   {name:"Season the chicken",desc:"Toss the chicken with 1 tbsp soy sauce.",min:2,timer:false},
   {name:"Scramble the eggs",desc:"Heat 1 tbsp oil in a wok or large skillet over medium-high heat. Scramble the eggs into a thin omelet, then slide it out and cut it into strips.",min:2,timer:false},
   {name:"Cook the chicken",desc:"Add 1 tbsp oil and the chicken and stir-fry over high heat until no longer pink inside, 5–6 min. Add the ginger, garlic, pepper, and green onion whites for 1 min.",min:7},
   {name:"Fry the rice",desc:"Add the rice, breaking up clumps, and stir-fry until hot and starting to crisp. Add the rest of the soy sauce and sesame oil, the egg, and green onion tops and toss 1 min.",min:5},
   {name:"Serve",desc:"Taste for soy sauce and serve hot.",min:1,timer:false}]},

 {id:"cuban-flan",title:"Flan de Leche (Cuban Caramel Custard)",cuisine:"Cuban",diet:["vegetarian","halal","glutenfree"],serves:8,cost:0.75,meal:["dessert"],tags:["sweets","oven"],
  desc:"The Cuban dessert table's star: a silky, dense custard of eggs and condensed and evaporated milk, baked over a layer of caramel that turns into a glossy sauce when you flip it out. Make it the day before.",
  pantry:["sugar","eggs","condensed milk","evaporated milk","vanilla"],
  ingredients:["¾ cup (150 g) sugar","5 eggs","1 can (395 g / 14 oz) sweetened condensed milk","1 can (354 ml / 12 oz) evaporated milk","1 tsp vanilla","Pinch of salt"],
  steps:[
   {name:"Heat the oven",desc:"Heat the oven to 350°F (175°C) and boil a kettle of water.",min:10},
   {name:"Make the caramel",desc:"Melt the sugar in a small pan over medium heat without stirring, swirling the pan, until it turns deep amber. Pour it right away into a 23 cm (9 in) round cake pan or flan mold and tilt to cover the bottom. Careful: caramel is very hot.",min:6,timer:false},
   {name:"Mix the custard",desc:"Whisk the eggs, both milks, vanilla, and salt until smooth, without making it foamy. Pour it over the caramel through a sieve.",min:4,timer:false},
   {name:"Bake in a water bath",desc:"Set the pan in a larger baking dish and pour hot water into the dish halfway up the sides. Bake until the edges are set and the center still wobbles a little.",min:55},
   {name:"Chill",desc:"Cool on the counter, then chill in the fridge at least 4 hours or overnight.",min:240,timer:false},
   {name:"Flip and serve",desc:"Run a knife around the edge, set a plate with a rim on top, and flip it over in one quick move. Lift off the pan and let the caramel run over the flan.",min:3,timer:false}]},

 {id:"asado-negro",title:"Asado Negro (Venezuelan Sweet Braised Beef)",cuisine:"Venezuelan",diet:["halal"],serves:6,cost:3.75,meal:["dinner"],tags:["stew","onepot"],
  desc:"Caracas Sunday lunch: a beef roast browned in dark caramelized sugar, then braised slowly with onions, peppers, and garlic until tender in a glossy, sweet-savory black sauce. Traditionally braised with red wine; this version uses broth. Served sliced with white rice and fried plantains.",
  pantry:["beef roast","brown sugar","onions","bell pepper","garlic","worcestershire","beef broth","bay leaves"],
  ingredients:["1.2 kg (2½ lb) beef eye of round or chuck roast, in one piece (halal-certified to keep it halal)","1½ tsp salt","½ tsp black pepper","3 garlic cloves, minced","2 tbsp oil","¼ cup (50 g) dark brown sugar or grated panela","2 onions, chopped","1 red bell pepper, chopped","2 tbsp Worcestershire sauce","2 cups (480 ml) beef broth","2 bay leaves"],
  steps:[
   {name:"Season",desc:"Rub the beef with the salt, pepper, and garlic.",min:3,timer:false},
   {name:"Caramelize and brown",desc:"Heat the oil and sugar in a heavy pot over medium heat until the sugar melts and turns very dark brown, about 3 min (not burnt black). Add the beef right away and turn it until coated and dark on all sides.",min:10},
   {name:"Add the vegetables",desc:"Move the beef aside and cook the onions and pepper in the pot until soft.",min:6},
   {name:"Braise",desc:"Add the Worcestershire, broth, and bay leaves. Cover and simmer gently, turning the beef now and then, until a fork slides in easily.",min:150},
   {name:"Make the sauce",desc:"Lift out the beef and rest it. Remove the bay leaves, blend the sauce smooth, and simmer it until thick and glossy.",min:10},
   {name:"Serve",desc:"Slice the beef against the grain and pour the sauce over. Serve with white rice and fried sweet plantains.",min:3,timer:false}]},

 {id:"kimchi-fried-rice",title:"Kimchi Fried Rice (Kimchi Bokkeumbap)",cuisine:"Korean",diet:["halal"],serves:2,cost:1.50,meal:["dinner","lunch","breakfast"],tags:["rice","stirfry","eggs"],
  desc:"Korea's go-to fridge-clearing meal: leftover rice fried with chopped kimchi, a little gochujang, and butter until tangy and crispy, topped with a runny fried egg. Ready in 15 minutes.",
  pantry:["kimchi","rice","gochujang","butter","green onions","eggs","sesame oil","sesame seeds"],
  ingredients:["1 tbsp butter","1 tbsp oil","1 cup (150 g) kimchi, chopped, plus 3 tbsp of its juice","3 green onions, sliced","1 tbsp gochujang (Korean chili paste)","2 cups (320 g) cold cooked rice, a day old","1 tsp sesame oil","2 eggs","1 tsp sesame seeds"],
  steps:[
   {name:"Fry the kimchi",desc:"Melt the butter with the oil in a large skillet over medium-high heat. Fry the kimchi and green onion whites, stirring, until the kimchi softens and starts to brown.",min:4},
   {name:"Fry the rice",desc:"Stir in the gochujang and kimchi juice, then add the rice, breaking up clumps. Fry, stirring and pressing, until hot and crispy in spots. Stir in the sesame oil.",min:5},
   {name:"Fry the eggs",desc:"In another pan, fry the eggs until the whites are set and the yolks are as runny as you like.",min:3,timer:false},
   {name:"Serve",desc:"Top each bowl of rice with an egg, green onion tops, and sesame seeds.",min:1,timer:false}]},

 {id:"chicken-teriyaki",title:"Chicken Teriyaki",cuisine:"Japanese",diet:["halal"],serves:4,cost:2.00,meal:["dinner"],tags:["grill"],
  desc:"Japanese home-style teriyaki: chicken thighs pan-seared until the skin is crisp, then glazed in a glossy, sweet-salty sauce of soy, sugar, and ginger. Mirin and sake are traditional; this version uses honey and rice vinegar instead. Serve with rice and steamed broccoli.",
  pantry:["chicken thighs","soy sauce","honey","sugar","rice vinegar","ginger","garlic","sesame seeds"],
  ingredients:["680 g (1½ lb) boneless chicken thighs, skin on if you like (halal-certified to keep it halal)","¼ tsp salt","1 tbsp oil","Sauce: ¼ cup (60 ml) soy sauce, 2 tbsp honey, 1 tbsp sugar, 1 tbsp rice vinegar, 2 tbsp water, 1 tsp grated ginger, 1 garlic clove grated","1 tsp sesame seeds","2 green onions, sliced"],
  steps:[
   {name:"Prepare the chicken",desc:"Pat the chicken dry and sprinkle with the salt. Mix the sauce ingredients.",min:3,timer:false},
   {name:"Sear",desc:"Heat the oil in a large skillet over medium heat. Cook the chicken skin-side down without moving until deep golden, then flip and cook the other side.",min:12},
   {name:"Glaze",desc:"Wipe out most of the fat, pour in the sauce, and simmer, turning the chicken, until the sauce is thick and glossy. Check one piece of chicken: no pink inside (165°F / 74°C).",min:4},
   {name:"Serve",desc:"Slice, spoon the glaze over, and top with sesame seeds and green onions. Serve with rice.",min:2,timer:false}]},

 {id:"tom-yum",title:"Tom Yum Goong (Thai Hot and Sour Shrimp Soup)",cuisine:"Thai",diet:["halal","glutenfree"],serves:4,cost:3.50,meal:["dinner","lunch"],tags:["soup"],
  desc:"Thailand's famous hot and sour soup: shrimp and mushrooms in a broth perfumed with lemongrass, ginger, and lime leaves, sharpened with lime juice and chili and seasoned with fish sauce. Bold, light, and quick.",
  pantry:["shrimp","lemongrass","ginger","lime leaves","mushrooms","tomatoes","fish sauce","lime","chiles","cilantro"],
  ingredients:["5 cups (1.2 L) chicken broth or water (check it's gluten-free)","2 stalks lemongrass, cut into 5 cm (2 in) pieces and smashed","5 thin slices galangal or fresh ginger","6 makrut lime leaves, torn (or zest of 1 lime)","2–4 Thai chiles, smashed","225 g (8 oz) mushrooms (oyster or button), sliced","2 tomatoes, in wedges","450 g (1 lb) shrimp, peeled and deveined","3 tbsp fish sauce","1 tsp sugar","Juice of 2 limes","1 tbsp Thai chili paste (nam prik pao, optional)","Chopped cilantro, to serve"],
  steps:[
   {name:"Flavor the broth",desc:"Bring the broth to a boil with the lemongrass, galangal, lime leaves, and chiles. Simmer so the herbs flavor it.",min:8},
   {name:"Add the vegetables",desc:"Add the mushrooms and tomatoes and simmer until the mushrooms soften.",min:4},
   {name:"Cook the shrimp",desc:"Add the shrimp and cook just until pink and opaque all the way through, 2–3 min.",min:3},
   {name:"Season and serve",desc:"Turn off the heat. Stir in the fish sauce, sugar, lime juice, and chili paste. Taste: it should be sour, salty, and hot. Top with cilantro. (The lemongrass and lime leaves are for flavor, not for eating.)",min:2,timer:false}]},

 {id:"shaking-beef",title:"Bò Lúc Lắc (Vietnamese Shaking Beef)",cuisine:"Vietnamese",diet:["halal"],serves:4,cost:4.50,meal:["dinner"],tags:["stirfry","salad"],
  desc:"Cubes of garlicky marinated steak seared in a very hot pan, shaken so every side browns, then piled on watercress and tomatoes with a lime and black pepper dipping sauce. A Vietnamese celebration favorite that cooks in minutes.",
  pantry:["beef sirloin","garlic","soy sauce","oyster sauce","sugar","black pepper","onion","watercress","tomatoes","lime"],
  ingredients:["680 g (1½ lb) beef sirloin or tri-tip, in 2.5 cm (1 in) cubes (halal-certified to keep it halal)","Marinade: 4 garlic cloves minced, 1 tbsp soy sauce, 1 tbsp oyster sauce, 1 tsp sugar, ½ tsp black pepper","2 tbsp oil, divided","1 red onion, in wedges","1 tbsp butter","2 bunches watercress or 4 cups lettuce","2 tomatoes, sliced","Lime pepper dip: juice of 2 limes, 1 tsp salt, 1 tsp black pepper"],
  steps:[
   {name:"Marinate",desc:"Toss the beef with the marinade and let it sit 30 min.",min:30,prep:true},
   {name:"Set the plates",desc:"Spread the watercress and tomatoes on a platter. Mix the lime pepper dip in small bowls.",min:4,timer:false},
   {name:"Sear the beef",desc:"Heat 1 tbsp oil in a large skillet over high heat until smoking. Add half the beef in one layer and leave it 1 min, then shake the pan to turn it and sear 1–2 min more, until browned outside and cooked to your liking. Repeat with the rest.",min:6,timer:false},
   {name:"Finish",desc:"Add the onion and butter to the hot pan with all the beef and toss 1 min.",min:1,timer:false},
   {name:"Serve",desc:"Pile the beef and onions on the greens. Dip each bite in the lime pepper sauce. Serve with rice.",min:1,timer:false}]},

 {id:"arroz-caldo",title:"Arroz Caldo (Filipino Chicken and Ginger Rice Porridge)",cuisine:"Filipino",diet:["halal","glutenfree"],serves:6,cost:1.50,meal:["breakfast","dinner"],tags:["soup","rice","onepot"],
  desc:"The Filipino comfort food for rainy days and sick days: chicken and rice simmered with lots of ginger into a thick, soothing porridge, golden with a pinch of turmeric and topped with crispy garlic, green onions, egg, and a squeeze of calamansi or lemon.",
  pantry:["chicken","rice","ginger","garlic","onion","fish sauce","chicken broth","green onions","eggs","lemon"],
  ingredients:["2 tbsp oil","6 garlic cloves, minced, divided","1 onion, chopped","3 thumbs fresh ginger, cut into thin strips","680 g (1½ lb) bone-in chicken thighs or drumsticks (halal-certified to keep it halal)","2 tbsp fish sauce","1 cup (200 g) jasmine or glutinous (sticky) rice, rinsed","8 cups (2 L) chicken broth or water (check it's gluten-free)","¼ tsp turmeric (optional, for color)","To serve: 3 boiled eggs halved, sliced green onions, lemon or calamansi wedges"],
  steps:[
   {name:"Fry the garlic",desc:"Heat the oil in a large pot over medium heat. Fry half the garlic until golden and crisp, then scoop it out onto a paper towel for topping.",min:3},
   {name:"Brown the chicken",desc:"In the same oil, cook the onion, the rest of the garlic, and the ginger 3 min. Add the chicken and fish sauce and cook, turning, until the chicken is lightly browned.",min:8},
   {name:"Simmer",desc:"Add the rice, broth, and turmeric. Bring to a boil, then simmer, stirring often so it doesn't stick, until the rice breaks down into a thick porridge. Check one piece of chicken: no pink inside (165°F / 74°C).",min:40},
   {name:"Shred",desc:"Lift out the chicken, pull the meat off the bones, and stir it back in. Add water if it's too thick and taste for fish sauce.",min:5,timer:false},
   {name:"Serve",desc:"Ladle into bowls and top with the crispy garlic, green onions, egg halves, and a squeeze of lemon.",min:2,timer:false}]},

 {id:"ayam-goreng",title:"Ayam Goreng Kuning (Indonesian Turmeric Fried Chicken)",cuisine:"Indonesian",diet:["halal","glutenfree"],serves:4,cost:2.25,meal:["dinner"],tags:["fried"],
  desc:"Indonesia's everyday fried chicken: pieces first simmered in a golden paste of turmeric, garlic, shallots, ginger, and coriander until the flavor soaks all the way in, then fried until the skin is crisp. Served with rice, sambal, and cucumber.",
  pantry:["chicken","turmeric","garlic","shallots","ginger","coriander","lemongrass","bay leaves","oil"],
  ingredients:["1.2 kg (2½ lb) bone-in chicken pieces (halal-certified to keep it halal)","Spice paste: 6 garlic cloves, 4 shallots (or 1 small onion), 1 thumb ginger, 2 tsp ground turmeric, 2 tsp ground coriander, 1½ tsp salt, 1 tsp sugar, blended with 2 tbsp water","1 stalk lemongrass, smashed","2 bay leaves","1½ cups (360 ml) water","1 L (4 cups) oil, for frying","To serve: rice, sambal, sliced cucumber"],
  steps:[
   {name:"Simmer in the spices",desc:"Put the chicken, spice paste, lemongrass, bay leaves, and water in a wide pot. Cover and simmer, turning the pieces now and then, until the liquid is almost gone and the chicken is cooked. Check one piece of chicken: no pink inside (165°F / 74°C).",min:30},
   {name:"Dry the chicken",desc:"Lift out the chicken, scrape off the extra paste (keep it), and let the pieces steam dry on a rack so they don't spatter.",min:10,timer:false},
   {name:"Fry",desc:"Heat the oil in a deep pot to 350°F (175°C). Fry the chicken in batches, 4–5 min per batch, until deep golden and crisp. Fry the leftover paste for 1 min to make crunchy bits for the top.",min:15,timer:false},
   {name:"Serve",desc:"Drain on paper towels and serve hot with rice, sambal, cucumber, and the crispy spice bits.",min:1,timer:false}]},

 {id:"gomen",title:"Gomen (Ethiopian Collard Greens)",cuisine:"Ethiopian",diet:["vegan","vegetarian","halal","glutenfree"],serves:4,cost:1.50,meal:["side","dinner"],tags:[],
  desc:"Tender collard greens slowly cooked with onion, garlic, ginger, and green chile until silky. A staple of the Ethiopian vegetarian platter, eaten with misir wot, shiro, and injera or rice.",
  pantry:["collard greens","onion","garlic","ginger","green chiles","oil","salt"],
  ingredients:["2 large bunches collard greens (about 900 g / 2 lb), stems removed, chopped","3 tbsp oil (or niter kibbeh if you have it)","1 onion, finely chopped","4 garlic cloves, minced","1 tbsp grated ginger","2 green chiles (jalapeño), seeded and sliced","½ cup (120 ml) water","1 tsp salt","Juice of ½ lemon"],
  steps:[
   {name:"Wilt the greens",desc:"Boil the collards in salted water until bright and starting to soften, then drain and squeeze out the water.",min:5},
   {name:"Cook the aromatics",desc:"Heat the oil in a large pot over medium heat. Cook the onion until soft and golden, then add the garlic and ginger for 1 min.",min:8},
   {name:"Braise the greens",desc:"Add the collards, chiles, water, and salt. Cover and cook on low, stirring now and then, until the greens are very tender.",min:20},
   {name:"Serve",desc:"Stir in the lemon juice and taste for salt. Serve warm with rice or injera.",min:1,timer:false}]},

 {id:"nigerian-pepper-soup",title:"Nigerian Chicken Pepper Soup",cuisine:"Nigerian",diet:["halal","glutenfree"],serves:4,cost:2.50,meal:["dinner","lunch"],tags:["soup","onepot"],
  desc:"A thin, fiery, aromatic broth made for cold evenings and sick days: chicken simmered with hot pepper, onion, and pepper soup spices, finished with fresh herbs. Pepper soup spice mix is sold in African stores; a home blend is below.",
  pantry:["chicken","scotch bonnet","onion","ginger","garlic","pepper soup spice","basil","chicken broth"],
  ingredients:["1.2 kg (2½ lb) bone-in chicken pieces, skin removed (halal-certified to keep it halal)","1 onion, chopped","1 thumb ginger, grated","3 garlic cloves, grated","1–2 Scotch bonnet peppers, chopped (seeds out for less heat)","2 tbsp pepper soup spice, or a blend of 1 tsp each ground coriander, cumin, and ginger, ½ tsp nutmeg, and ½ tsp black pepper","1½ tsp salt","6 cups (1.4 L) water or chicken broth (check it's gluten-free)","1 handful scent leaves or basil, chopped"],
  steps:[
   {name:"Season the chicken",desc:"Put the chicken in a pot with the onion, ginger, garlic, pepper, and salt. Cover and cook over medium heat, stirring once, so the chicken steams in its juices and soaks up the flavor.",min:10},
   {name:"Simmer",desc:"Add the water and spice blend, bring to a boil, then simmer until the chicken is tender. Check one piece of chicken: no pink inside (165°F / 74°C).",min:30},
   {name:"Finish and serve",desc:"Stir in the basil, taste for salt and heat, and serve hot in bowls, on its own or with rice or boiled yam.",min:2,timer:false}]},

 {id:"ndambe",title:"Ndambé (Senegalese Black-Eyed Pea Stew)",cuisine:"Senegalese",diet:["vegan","vegetarian","halal","glutenfree"],serves:4,cost:1.25,meal:["breakfast","lunch","dinner"],tags:["beans","stew","onepot"],
  desc:"Dakar's favorite cheap breakfast: black-eyed peas simmered in a spicy, tangy tomato and onion sauce until thick, often stuffed into a fresh baguette with hot sauce. Also great over rice.",
  pantry:["black-eyed peas","onion","tomato paste","tomatoes","garlic","scotch bonnet","vinegar","bay leaves"],
  ingredients:["3 tbsp oil","2 onions, thinly sliced","3 garlic cloves, minced","3 tbsp tomato paste","1 can (400 g / 14 oz) diced tomatoes","2 cans (425 g / 15 oz each) black-eyed peas, drained","1 cup (240 ml) water","1 Scotch bonnet pepper, whole (or ½ tsp chili flakes)","2 bay leaves","1 tsp salt","½ tsp black pepper","1 tbsp vinegar"],
  steps:[
   {name:"Cook the onions",desc:"Heat the oil in a pot over medium heat and cook the onions until soft and golden. Add the garlic for 1 min.",min:10},
   {name:"Fry the tomato paste",desc:"Stir in the tomato paste and cook 2 min until darker, then add the tomatoes.",min:3},
   {name:"Simmer",desc:"Add the peas, water, pepper, bay leaves, salt, and black pepper. Simmer, stirring now and then, until thick and some peas break down.",min:20},
   {name:"Serve",desc:"Remove the pepper and bay leaves and stir in the vinegar. Serve in a split baguette or over rice.",min:1,timer:false}]},

 {id:"loubia",title:"Loubia (Moroccan White Bean Stew)",cuisine:"Moroccan",diet:["vegan","vegetarian","halal","glutenfree"],serves:4,cost:1.25,meal:["dinner","lunch"],tags:["beans","stew","onepot"],
  desc:"A cozy Moroccan home stew: white beans simmered in a garlicky tomato sauce with cumin, paprika, ginger, and lots of cilantro and parsley. Scooped up with crusty bread; cheap, filling, and better the next day.",
  pantry:["white beans","tomatoes","onion","garlic","tomato paste","cumin","paprika","ginger","cilantro","parsley","olive oil"],
  ingredients:["3 tbsp olive oil","1 onion, grated","4 garlic cloves, minced","2 tsp sweet paprika","1½ tsp ground cumin","½ tsp ground ginger","¼ tsp cayenne","3 tomatoes, grated (skins thrown away)","1 tbsp tomato paste","2 cans (425 g / 15 oz each) white beans, drained","1½ cups (360 ml) water","1 tsp salt","¼ cup each chopped cilantro and parsley"],
  steps:[
   {name:"Cook the onion",desc:"Heat the olive oil in a pot over medium heat and cook the onion until soft. Add the garlic and spices and stir 1 min.",min:6},
   {name:"Add the tomatoes",desc:"Add the grated tomatoes and tomato paste and simmer until thick.",min:6},
   {name:"Simmer the beans",desc:"Add the beans, water, salt, and half the herbs. Simmer until the sauce is thick and coats the beans.",min:20},
   {name:"Serve",desc:"Stir in the rest of the herbs, drizzle with olive oil, and serve with bread.",min:1,timer:false}]},

 {id:"fattoush",title:"Fattoush (Lebanese Bread Salad)",cuisine:"Lebanese",diet:["vegan","vegetarian","halal"],serves:4,cost:1.75,meal:["side","lunch"],tags:["salad"],
  desc:"A crunchy Lebanese salad of romaine, tomato, cucumber, radish, and fresh herbs tossed with crisp toasted pita and a tangy lemon and sumac dressing. A great way to use stale pita.",
  pantry:["pita","romaine","tomatoes","cucumber","radish","green onions","parsley","mint","lemon","sumac","olive oil","garlic"],
  ingredients:["2 pitas, torn into bite-size pieces","5 tbsp olive oil, divided","1 head romaine, chopped","3 tomatoes, chopped","1 cucumber, chopped","5 radishes, thinly sliced","4 green onions, sliced","½ cup chopped parsley","¼ cup chopped mint","Dressing: juice of 1 lemon, 1 small garlic clove grated, 2 tsp sumac, 1 tsp pomegranate molasses (optional), ½ tsp salt"],
  steps:[
   {name:"Toast the pita",desc:"Toss the pita pieces with 2 tbsp olive oil and toast in a skillet over medium heat, stirring, until golden and crisp. (Or bake at 400°F / 200°C, 8–10 min.)",min:6},
   {name:"Make the dressing",desc:"Whisk the dressing ingredients with the rest of the olive oil.",min:2,timer:false},
   {name:"Toss and serve",desc:"Toss the vegetables and herbs with the dressing, then fold in the pita right before serving so it stays crunchy. Sprinkle with more sumac.",min:5,timer:false}]},

 {id:"imam-bayildi",title:"İmam Bayıldı (Turkish Stuffed Eggplant)",cuisine:"Turkish",diet:["vegan","vegetarian","halal","glutenfree"],serves:4,cost:1.75,meal:["dinner","side"],tags:["oven"],
  desc:"\"The imam fainted,\" supposedly from how good it was: whole eggplants roasted until soft, filled with onions, garlic, and tomatoes cooked in olive oil, and baked until meltingly tender. Served warm or at room temperature with bread or rice.",
  pantry:["eggplant","onions","garlic","tomatoes","tomato paste","parsley","olive oil","sugar"],
  ingredients:["4 small eggplants (about 200 g / 7 oz each)","6 tbsp olive oil, divided","1¼ tsp salt, divided","2 onions, thinly sliced","5 garlic cloves, sliced","3 tomatoes, diced","1 tbsp tomato paste","1 tsp sugar","½ cup chopped parsley","½ cup (120 ml) water"],
  steps:[
   {name:"Roast the eggplants",desc:"Heat the oven to 400°F (200°C). Peel the eggplants in stripes, cut a deep slit along each (not through the ends), brush with 3 tbsp olive oil, sprinkle with ½ tsp salt, and roast on a sheet pan until soft and browned.",min:25},
   {name:"Make the filling",desc:"Meanwhile, cook the onions in 3 tbsp olive oil over medium heat until very soft. Add the garlic for 1 min, then the tomatoes, tomato paste, sugar, and ¾ tsp salt. Cook until jammy, then stir in most of the parsley.",min:15},
   {name:"Fill and bake",desc:"Set the eggplants slit-side up in a baking dish, open each slit with a spoon, and pack in the filling. Pour the water into the dish, cover with foil, and bake until meltingly soft.",min:30},
   {name:"Serve",desc:"Let them cool a little, sprinkle with the rest of the parsley, and serve warm or at room temperature.",min:5,timer:false}]},

 {id:"gambas-al-ajillo",title:"Gambas al Ajillo (Spanish Garlic Shrimp)",cuisine:"Spanish",diet:["halal","glutenfree"],serves:4,cost:3.00,meal:["dinner","snack"],tags:["grill"],
  desc:"The tapas-bar classic: shrimp sizzled in olive oil with lots of sliced garlic, chili, and paprika, finished with lemon and parsley. Served bubbling with bread to soak up the garlicky oil. A splash of sherry is traditional; this version leaves it out.",
  pantry:["shrimp","garlic","olive oil","chili flakes","paprika","parsley","lemon"],
  ingredients:["450 g (1 lb) large shrimp, peeled and deveined","½ tsp salt","½ cup (120 ml) olive oil","8 garlic cloves, thinly sliced","½ tsp chili flakes","1 tsp sweet or smoked paprika","Juice of ½ lemon","2 tbsp chopped parsley"],
  steps:[
   {name:"Season the shrimp",desc:"Pat the shrimp dry and toss with the salt.",min:2,timer:false},
   {name:"Infuse the oil",desc:"Warm the olive oil and garlic in a wide skillet over medium-low heat until the garlic is fragrant and just turning golden. Add the chili flakes.",min:4},
   {name:"Cook the shrimp",desc:"Raise the heat to medium-high, add the shrimp in one layer, and cook 1–2 min per side, until pink and opaque all the way through. Stir in the paprika.",min:4,timer:false},
   {name:"Serve",desc:"Off the heat, add the lemon juice and parsley. Serve sizzling in the pan with crusty bread for dipping (gluten-free bread or rice if needed).",min:1,timer:false}]},

 {id:"jamaican-beef-patties",title:"Jamaican Beef Patties",cuisine:"Jamaican",diet:["halal"],serves:6,cost:1.75,meal:["dinner","lunch","snack"],tags:["dumplings","oven"],
  desc:"Jamaica's favorite grab-and-go food: flaky golden turnovers colored with turmeric and curry, filled with spicy, thyme-scented ground beef. Eaten on their own or stuffed into coco bread.",
  pantry:["flour","butter","turmeric","curry powder","ground beef","onion","green onions","scotch bonnet","thyme","breadcrumbs","beef broth"],
  ingredients:["Pastry: 3 cups (375 g) all-purpose flour, 2 tsp curry powder, 1 tsp turmeric, 1 tsp salt, 1 cup (225 g) cold butter in cubes, ½ cup (120 ml) ice water","1 tbsp oil","1 onion, finely chopped","3 green onions, sliced","2 garlic cloves, minced","½ Scotch bonnet pepper, minced (or 1 jalapeño)","450 g (1 lb) ground beef (halal-certified to keep it halal)","1 tsp curry powder","1 tsp dried thyme","½ tsp allspice","1 tsp salt","½ cup (120 ml) beef broth","⅓ cup (35 g) breadcrumbs","1 egg, beaten"],
  steps:[
   {name:"Make the pastry",desc:"Mix the flour, curry powder, turmeric, and salt. Rub in the butter with your fingers until it looks like coarse crumbs, then stir in the ice water until it holds together. Flatten into a disk, wrap, and chill while you make the filling.",min:10,timer:false},
   {name:"Cook the filling",desc:"Heat the oil in a skillet over medium heat and cook the onion, green onions, garlic, and pepper until soft. Add the beef, curry powder, thyme, allspice, and salt and cook, breaking it up, until no pink is left (160°F / 71°C).",min:12},
   {name:"Thicken",desc:"Stir in the broth and breadcrumbs and simmer until thick and moist, not wet. Let it cool a little. Heat the oven to 400°F (200°C).",min:5},
   {name:"Fill and fold",desc:"Roll the pastry 3 mm (⅛ in) thick and cut 12 circles with a small plate (about 13 cm / 5 in). Put filling on one half, fold over, and press the edges with a fork. Brush with egg.",min:20,timer:false},
   {name:"Bake",desc:"Bake on a lined baking sheet until golden and flaky.",min:25},
   {name:"Serve",desc:"Cool 5 min (the filling is very hot) and serve.",min:5,timer:false}]},

 {id:"dirty-rice",title:"Cajun Dirty Rice",cuisine:"Cajun",diet:["halal","glutenfree"],serves:4,cost:2.25,meal:["dinner","side"],tags:["rice","onepot"],
  desc:"Louisiana rice \"dirtied\" brown with well-browned ground beef, the holy trinity of onion, pepper, and celery, garlic, and Cajun spice. Chicken livers are traditional for extra richness; they're optional here.",
  pantry:["ground beef","rice","onion","bell pepper","celery","garlic","cajun seasoning","chicken broth","green onions"],
  ingredients:["1 tbsp oil","450 g (1 lb) ground beef (halal-certified to keep it halal)","110 g (¼ lb) chicken livers, finely chopped (optional; halal-certified to keep it halal)","1 onion, finely chopped","1 green bell pepper, finely chopped","2 celery stalks, finely chopped","3 garlic cloves, minced","2 tsp Cajun seasoning (check it's gluten-free)","½ tsp salt","1½ cups (300 g) long-grain rice","3 cups (720 ml) chicken broth (check it's gluten-free)","3 green onions, sliced"],
  steps:[
   {name:"Brown the meat",desc:"Heat the oil in a heavy pot over medium-high heat. Cook the beef and livers, breaking them up, until deeply browned with no pink left (160°F / 71°C).",min:10},
   {name:"Cook the trinity",desc:"Add the onion, pepper, and celery and cook until soft, then add the garlic, Cajun seasoning, and salt for 1 min.",min:7},
   {name:"Cook the rice",desc:"Stir in the rice for 1 min, then the broth. Bring to a boil, cover, turn the heat to low, and cook without lifting the lid.",min:20},
   {name:"Rest and serve",desc:"Rest 5 min, then fluff and stir in the green onions. Serve with hot sauce.",min:5}]},

 {id:"banana-pudding",title:"Southern Banana Pudding",cuisine:"Southern U.S.",diet:["vegetarian","halal"],serves:8,cost:1.50,meal:["dessert"],tags:["sweets"],
  desc:"The Southern potluck dessert: layers of homemade vanilla custard, sliced bananas, and vanilla wafers that soften into cake overnight, topped with whipped cream. No oven needed.",
  pantry:["milk","sugar","eggs","cornstarch","vanilla","butter","bananas","vanilla wafers","heavy cream"],
  ingredients:["¾ cup (150 g) sugar","¼ cup (30 g) cornstarch","¼ tsp salt","3 cups (720 ml) whole milk","4 egg yolks","2 tbsp butter","2 tsp vanilla","1 box (310 g / 11 oz) vanilla wafer cookies","5 ripe bananas, sliced","1 cup (240 ml) heavy cream, whipped with 2 tbsp sugar"],
  steps:[
   {name:"Cook the custard",desc:"Whisk the sugar, cornstarch, and salt in a pot, then whisk in the milk and egg yolks until smooth. Cook over medium heat, whisking constantly, until it bubbles and turns thick like pudding, then whisk 1 min more.",min:10},
   {name:"Finish the custard",desc:"Off the heat, whisk in the butter and vanilla. Press plastic wrap on the surface and let it cool 20 min.",min:20},
   {name:"Layer",desc:"In a 20 × 20 cm (8 × 8 in) dish, layer wafers, bananas, and custard, and repeat twice, ending with custard.",min:8,timer:false},
   {name:"Chill",desc:"Cover and chill at least 4 hours or overnight so the wafers soften.",min:240,timer:false},
   {name:"Serve",desc:"Top with whipped cream and a few crushed wafers right before serving.",min:3,timer:false}]},

 {id:"fesenjan",title:"Fesenjan (Persian Walnut and Pomegranate Chicken)",cuisine:"Persian",diet:["halal","glutenfree"],serves:4,cost:3.25,meal:["dinner"],tags:["stew","onepot"],
  desc:"A Persian celebration stew: chicken slowly simmered in a thick, dark sauce of ground toasted walnuts and pomegranate molasses, sweet-sour and rich, with a hint of cinnamon. Served with saffron rice.",
  pantry:["chicken thighs","walnuts","pomegranate molasses","onion","turmeric","cinnamon","sugar"],
  ingredients:["2 cups (200 g) walnuts","2 tbsp oil","1 onion, finely chopped","680 g (1½ lb) boneless chicken thighs, in large pieces (halal-certified to keep it halal)","½ tsp turmeric","½ tsp cinnamon","1 tsp salt","2½ cups (600 ml) water","⅓ cup (80 ml) pomegranate molasses","1–2 tbsp sugar, to taste","Pomegranate seeds, to serve (optional)"],
  steps:[
   {name:"Toast and grind the walnuts",desc:"Toast the walnuts in a dry pot over medium heat, stirring, until fragrant. Cool a little, then grind in a food processor or blender until very fine, like damp sand.",min:6},
   {name:"Brown the chicken",desc:"Heat the oil in the pot and cook the onion until golden. Add the chicken, turmeric, cinnamon, and salt and turn until lightly browned.",min:10},
   {name:"Simmer the walnuts",desc:"Stir in the ground walnuts and water. Bring to a boil, then simmer on low, stirring often so it doesn't stick, until the sauce turns darker and oily.",min:30},
   {name:"Add the pomegranate",desc:"Stir in the pomegranate molasses and simmer until thick and deep brown. Taste and add sugar to balance the sourness. Check one piece of chicken: no pink inside (165°F / 74°C).",min:20},
   {name:"Serve",desc:"Serve over rice, scattered with pomegranate seeds.",min:1,timer:false}]},

 {id:"nihari",title:"Nihari (Pakistani Slow-Cooked Beef Stew)",cuisine:"Pakistani",diet:["halal"],serves:6,cost:4.00,meal:["dinner","breakfast"],tags:["curry","stew","onepot"],
  desc:"Old Delhi and Karachi's famous breakfast stew: beef slow-cooked for hours in a deeply spiced, silky gravy until it falls apart, then topped with ginger, green chile, cilantro, and lemon at the table. Eaten with naan.",
  pantry:["beef","onions","ginger","garlic","fennel","cumin","coriander","cardamom","cloves","cinnamon","chili powder","flour","lemon","cilantro"],
  ingredients:["1.2 kg (2½ lb) beef shank or chuck, in large chunks (halal-certified to keep it halal)","½ cup (120 ml) oil","2 onions, thinly sliced","1 tbsp grated ginger, plus a thumb cut into thin strips to serve","1 tbsp grated garlic","Nihari spice: 2 tsp ground fennel, 2 tsp ground coriander, 1 tsp ground cumin, 1 tsp ground ginger, 1 tsp chili powder, ½ tsp turmeric, ½ tsp ground cardamom, ¼ tsp ground cloves, ¼ tsp cinnamon, ¼ tsp nutmeg","2 tsp salt","8 cups (2 L) water","⅓ cup (40 g) whole wheat or all-purpose flour, mixed with 1 cup (240 ml) water","To serve: cilantro, sliced green chiles, lemon wedges, naan"],
  steps:[
   {name:"Fry the onions",desc:"Heat the oil in a large heavy pot over medium heat and fry the onions until deep golden. Scoop half out onto a plate for topping.",min:15},
   {name:"Brown the beef",desc:"Add the beef, grated ginger, and garlic and cook, turning, until the beef is browned. Stir in the nihari spice and salt for 1 min.",min:10},
   {name:"Slow-cook",desc:"Add the water, bring to a boil, then cover and simmer very gently until the beef falls apart when pressed with a spoon.",min:180},
   {name:"Thicken",desc:"Stir the flour and water mixture, then slowly stir it into the pot. Simmer, stirring often so it doesn't stick, until silky and thick.",min:15},
   {name:"Serve",desc:"Ladle into bowls and top with the fried onions, ginger strips, cilantro, green chiles, and a squeeze of lemon. Serve with naan.",min:2,timer:false}]},

 {id:"strogonoff-de-frango",title:"Strogonoff de Frango (Brazilian Chicken Stroganoff)",cuisine:"Brazilian",diet:["halal","glutenfree"],serves:4,cost:2.25,meal:["dinner"],tags:["onepot"],
  desc:"Brazil's favorite weeknight dinner: tender chicken and mushrooms in a creamy, slightly tangy sauce of tomato, ketchup, and mustard. Always served with white rice and crunchy potato sticks (batata palha) on top.",
  pantry:["chicken breast","mushrooms","onion","garlic","ketchup","mustard","cream","rice","potato sticks"],
  ingredients:["680 g (1½ lb) boneless chicken breast or thigh, in 2 cm (¾ in) cubes (halal-certified to keep it halal)","1 tsp salt","½ tsp black pepper","2 tbsp butter or oil","1 onion, finely chopped","2 garlic cloves, minced","225 g (8 oz) mushrooms, sliced","2 tbsp tomato paste","3 tbsp ketchup","1 tbsp yellow or Dijon mustard","1 cup (240 ml) heavy cream or table cream","To serve: white rice and potato sticks (batata palha)"],
  steps:[
   {name:"Brown the chicken",desc:"Season the chicken with salt and pepper. Heat the butter in a large skillet over medium-high heat and cook the chicken until lightly browned. Move it to a plate.",min:6},
   {name:"Cook the mushrooms",desc:"Add the onion and cook until soft, then the garlic and mushrooms until the mushrooms are browned.",min:7},
   {name:"Make the sauce",desc:"Stir in the tomato paste, ketchup, and mustard, then return the chicken. Simmer until the chicken is cooked. Check one piece of chicken: no pink inside (165°F / 74°C).",min:6},
   {name:"Add the cream",desc:"Lower the heat and stir in the cream. Heat gently without boiling until creamy. Taste for salt.",min:3},
   {name:"Serve",desc:"Serve over white rice with a handful of potato sticks on top.",min:1,timer:false}]},

 {id:"chicken-kyiv",title:"Chicken Kyiv",cuisine:"Ukrainian",diet:["halal"],serves:4,cost:2.50,meal:["dinner"],tags:["oven","fried"],
  desc:"Kyiv's famous dish: chicken breasts rolled around cold garlic and herb butter, breaded, and cooked until golden, so melted butter rushes out when you cut in. This version is browned in a pan and finished in the oven.",
  pantry:["chicken breasts","butter","garlic","dill","parsley","lemon","flour","eggs","breadcrumbs","oil"],
  ingredients:["4 small boneless chicken breasts (about 170 g / 6 oz each; halal-certified to keep it halal)","Herb butter: 6 tbsp soft butter, 2 garlic cloves grated, 2 tbsp chopped dill, 2 tbsp chopped parsley, 1 tsp lemon zest, ¼ tsp salt","1 tsp salt","½ cup (65 g) all-purpose flour","2 eggs, beaten","1½ cups (90 g) panko breadcrumbs","½ cup (120 ml) oil, for pan-frying"],
  steps:[
   {name:"Chill the herb butter",desc:"Mix the herb butter, shape it into 4 small logs on plastic wrap, and freeze until firm.",min:20},
   {name:"Flatten and roll",desc:"Put each breast between plastic wrap and pound it to an even 6 mm (¼ in). Sprinkle with salt, set a butter log in the middle, fold in the sides, and roll up tightly so the butter is sealed in.",min:12,timer:false},
   {name:"Bread",desc:"Roll each in flour, then egg, then panko. Dip in egg and panko a second time for a sealed crust. Heat the oven to 400°F (200°C).",min:8,timer:false},
   {name:"Brown",desc:"Heat the oil in an oven-safe skillet over medium heat. Brown the rolls on all sides until golden, about 6 min.",min:6,timer:false},
   {name:"Bake",desc:"Move the skillet to the oven and bake until the chicken is cooked: 165°F (74°C) in the center of the chicken, no pink inside.",min:18},
   {name:"Rest and serve",desc:"Rest 5 min, then serve with mashed potatoes or a salad. Cut carefully; the butter runs out.",min:5,timer:false}]}
);
