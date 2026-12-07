/* B1 Final Revision: Reading, Listening, Writing, Speaking */
(() => {
  const Q = (q, o, why, w, more) => Object.assign({ q, a: o[0], o, why, w: Object.fromEntries(o.slice(1).map((x, i) => [x, w[i]])) }, more || {});
  const TF = (q, a, why) => ({ q, a: a ? "True" : "False", o: ["True", "False"], fixed: true, why, w: a ? { False: "The text says it is true: " + why } : { True: "The text says something different: " + why } });
  const R = "Reading", L = "Listening", Wr = "Writing", S = "Speaking";
  const gap = (n, a, other, why) => ({ n, a, o: [a, other], fixed: false, why, w: { [other]: `Listen again: the speaker says “${a}”. ${why}` } });

  (window.B1F = window.B1F || []).push(
  // ---------------- READING
  {
    book: R, title: "The Bermuda Triangle", task: "Read the text. Choose the correct answer, then decide if the sentences are true or false.",
    reading: `The Bermuda Triangle is an area of the Atlantic Ocean between Miami in Florida, the island of Bermuda and Puerto Rico. It is famous because many ships and planes have disappeared there, and some people believe the area is dangerous or even magic. The name "Bermuda Triangle" was first used by a writer called Vincent Gaddis in a magazine article in 1964.

One of the most famous stories is about Flight 19. In December 1945, five US Navy planes left Florida for a training flight. About two hours later, the leader said on the radio that his compass was not working and that he could not see land. The planes never came back, and neither did a rescue plane that went to look for them. No wreckage was ever found.

Over the years, people have suggested many explanations. Some say there are strange magnetic forces that confuse compasses. Others believe in aliens or the lost city of Atlantis. Scientists, however, have simpler answers. The area has very bad storms and strong currents, like the Gulf Stream, which can carry wreckage away quickly. It is also one of the busiest areas for ships and planes in the world, so more accidents happen there.

In fact, insurance companies do not charge more money for ships that travel through the triangle, and the US Coast Guard says it is not more dangerous than other busy parts of the ocean. Still, the mystery is popular. Books, films and TV shows about it appear every year, and many tourists like to say they have "survived" the Bermuda Triangle.`,
    qs: [
      Q("Where is the Bermuda Triangle?", ["In the Atlantic Ocean", "In the Pacific Ocean", "In the Mediterranean Sea", "Near Japan"], "Paragraph 1: an area of the Atlantic Ocean.", ["The text says the Atlantic.", "The text says the Atlantic.", "The text says between Miami, Bermuda and Puerto Rico."]),
      Q("Who first used the name “Bermuda Triangle”?", ["A writer", "A pilot", "A scientist", "A ship captain"], "Vincent Gaddis, a writer, in a magazine article.", ["The pilot is in the Flight 19 story.", "Scientists come later in the text.", "No captain is mentioned."]),
      Q("When did Flight 19 disappear?", ["In 1945", "In 1964", "In 1954", "In 1845"], "In December 1945.", ["1964 is when the name was first used.", "The text says 1945.", "The text says 1945."]),
      Q("What problem did the leader of Flight 19 report?", ["His compass wasn't working", "His radio was broken", "He had no fuel", "He saw a strange light"], "He said his compass was not working and he couldn't see land.", ["He spoke on the radio, so it worked.", "Fuel is not mentioned.", "No light is mentioned."]),
      Q("What happened to the rescue plane?", ["It also disappeared", "It found the wreckage", "It came back safely", "It landed in Bermuda"], "Neither did a rescue plane = it didn't come back either.", ["No wreckage was ever found.", "It never came back.", "This is not in the text."]),
      Q("Which explanation do scientists give?", ["Bad storms and strong currents", "Aliens", "The lost city of Atlantis", "Magic"], "Scientists: storms, currents and busy traffic.", ["Some other people believe in aliens.", "Some other people believe in Atlantis.", "Some people think it is magic, not scientists."]),
      Q("Why do more accidents happen there, according to scientists?", ["It is a very busy area", "The water is very cold", "There are many islands", "The pilots are not trained"], "One of the busiest areas for ships and planes.", ["Cold water is not mentioned.", "Islands are not the reason given.", "Training is not given as the reason."]),
      Q("What do insurance companies do?", ["They don't charge more for ships there", "They charge much more", "They refuse to insure ships", "They pay tourists"], "They do not charge more money.", ["The text says they don't charge more.", "The text says nothing about refusing.", "Not in the text."]),
      TF("The name was first used in a magazine article.", true, "in a magazine article in 1964."),
      TF("Wreckage from Flight 19 was found in 1946.", false, "No wreckage was ever found."),
      TF("The Gulf Stream is a strong current.", true, "strong currents, like the Gulf Stream."),
      TF("The US Coast Guard says the triangle is very dangerous.", false, "it is not more dangerous than other busy parts of the ocean."),
      TF("Stories about the Bermuda Triangle are not popular anymore.", false, "Books, films and TV shows about it appear every year."),
    ],
    revise: { title: "Reading tips", html: `<ul><li>Read the questions first, then the text.</li><li>Underline names, numbers and dates: they help you find the answer fast.</li><li>True/False: the answer must be <b>in the text</b>, not what you think. Watch words like <i>all, never, always, everyone</i>.</li><li>The right option often uses <b>different words</b> with the same meaning (neither did a rescue plane = it also disappeared).</li></ul>` },
  },
  {
    book: R, title: "Self-driving taxis", task: "Read the text. Choose the correct answer, then decide if the sentences are true or false.",
    reading: `Imagine getting into a taxi and seeing that there is nobody in the driver's seat. In some American cities, this is already normal. Technology companies have been testing self-driving taxis for years, and now thousands of people use them every week. Passengers order a car with an app, the car arrives, and it takes them to their destination using cameras, sensors and artificial intelligence.

Supporters say that self-driving cars will make roads safer. Most car accidents happen because of human mistakes: drivers who are tired, who look at their phones or who drive too fast. A computer never gets tired and never checks messages. Self-driving taxis could also be cheaper in the future, because companies don't have to pay a driver. Older people and people who can't drive could travel more easily.

However, not everyone is happy. Taxi drivers are worried that they will lose their jobs. Some passengers feel nervous without a human driver, especially in bad weather or heavy traffic. There have also been accidents. In one city, a self-driving car hit a person, and after that the company had to stop its service for a while. Another question is who is responsible when a self-driving car makes a mistake: the passenger, the company or the programmer?

Experts believe that self-driving taxis will become common in many cities, but probably slowly. People need time to trust new technology, and laws must change too.`,
    qs: [
      Q("How do passengers order a self-driving taxi?", ["With an app", "By phone call", "At a taxi station", "By waving in the street"], "Passengers order a car with an app.", ["Not in the text.", "Not in the text.", "Not in the text."]),
      Q("What does the car use to drive?", ["Cameras, sensors and AI", "A driver at home", "Only a map", "A person in the back seat"], "Cameras, sensors and artificial intelligence.", ["Not in the text.", "Not in the text.", "There is nobody driving."]),
      Q("Why do most car accidents happen?", ["Because of human mistakes", "Because of bad roads", "Because of old cars", "Because of animals"], "Most car accidents happen because of human mistakes.", ["Not the reason in the text.", "Not the reason in the text.", "Not the reason in the text."]),
      Q("Why could self-driving taxis be cheaper?", ["Companies don't pay a driver", "Fuel is free", "The cars are small", "Passengers drive themselves"], "Companies don't have to pay a driver.", ["Not in the text.", "Not in the text.", "Nobody drives."]),
      Q("Who is worried about losing their jobs?", ["Taxi drivers", "Programmers", "Passengers", "Police officers"], "Taxi drivers are worried.", ["Programmers are mentioned about responsibility.", "Passengers feel nervous, not about jobs.", "Not mentioned."]),
      Q("What happened after the accident?", ["The company stopped its service for a while", "The company gave free rides", "The car was sold", "Nothing changed"], "The company had to stop its service for a while.", ["Not in the text.", "Not in the text.", "The service stopped."]),
      TF("Self-driving taxis are already used in some American cities.", true, "In some American cities, this is already normal."),
      TF("A computer can get tired like a human.", false, "A computer never gets tired."),
      TF("Self-driving taxis could help people who can't drive.", true, "people who can't drive could travel more easily."),
      TF("All passengers feel relaxed without a driver.", false, "Some passengers feel nervous."),
      TF("Experts think self-driving taxis will become common very quickly.", false, "probably slowly."),
    ],
  },
  {
    book: R, title: "Social media and teenagers", task: "Read the text. Choose the correct answer, then decide if the sentences are true or false.",
    reading: `Social media is a group of websites and apps where people share photos, videos and messages. The most popular platforms include Instagram, TikTok, YouTube and X. According to many studies, teenagers spend between three and five hours a day on social media, and often more at weekends.

There are clear advantages. Social media helps young people stay in touch with friends and family, even if they live in another country. It is also a place to learn: you can watch videos about science, history or how to cook. Many teenagers find people who share their hobbies, and some even start small businesses by selling art or clothes online.

On the other hand, too much social media can be harmful. Many users compare their lives with the perfect photos they see and start to feel unhappy with themselves. Some teenagers are victims of cyberbullying, which means people are unkind to them online. Using a phone late at night can also cause sleep problems, and lack of sleep affects school results. Finally, not everything on social media is true; fake news spreads very fast.

Experts do not say that teenagers should stop using social media. Instead, they suggest a few simple rules: turn off notifications, don't use your phone in bed, follow accounts that make you feel good, and check information before you share it.`,
    qs: [
      Q("How many hours a day do teenagers spend on social media?", ["Between three and five", "Less than one", "About ten", "Exactly two"], "Between three and five hours a day.", ["The text says three to five.", "The text says three to five.", "The text says three to five."]),
      Q("Which advantage is NOT in the text?", ["Getting better marks in maths", "Staying in touch with family", "Learning new things", "Starting a small business"], "Maths marks are not mentioned; the others are.", ["This is in paragraph 2.", "This is in paragraph 2.", "This is in paragraph 2."]),
      Q("Why do some users feel unhappy?", ["They compare their lives with perfect photos", "They have no friends", "Their phones are old", "They don't like videos"], "They compare their lives with the perfect photos.", ["Not in the text.", "Not in the text.", "Not in the text."]),
      Q("What is cyberbullying?", ["People being unkind to others online", "A computer virus", "A type of game", "Selling clothes online"], "The text explains: people are unkind to them online.", ["Not the meaning.", "Not the meaning.", "That's a small business."]),
      Q("How does using a phone late at night affect teenagers?", ["It causes sleep problems", "It makes them taller", "It improves their memory", "It helps them relax"], "It can cause sleep problems.", ["Not in the text.", "The text says the opposite (bad for school).", "Not in the text."]),
      Q("What do experts suggest?", ["Following some simple rules", "Stopping social media completely", "Using phones only at night", "Buying new phones"], "They suggest a few simple rules.", ["They do NOT say stop.", "They say don't use your phone in bed.", "Not in the text."]),
      TF("X is one of the platforms mentioned.", true, "Instagram, TikTok, YouTube and X."),
      TF("Teenagers use social media less at weekends.", false, "often more at weekends."),
      TF("Fake news spreads slowly on social media.", false, "fake news spreads very fast."),
      TF("Experts say teenagers should delete all their accounts.", false, "Experts do not say that teenagers should stop."),
      TF("Turning off notifications is one of the suggestions.", true, "turn off notifications."),
    ],
  },
  {
    book: R, title: "The mystery of Stonehenge", task: "Read the text. Choose the correct answer, then decide if the sentences are true or false.",
    reading: `Stonehenge is one of the most famous ancient monuments in the world. It stands on Salisbury Plain in the south of England, about 140 kilometres west of London. It is a circle of huge stones; some of them are about seven metres tall and weigh around 25 tonnes.

Stonehenge was built in several stages, starting about 5,000 years ago. The builders did not have metal tools or wheels, so how they moved the enormous stones is still a mystery. The smaller stones, called bluestones, came from Wales, more than 200 kilometres away. Some researchers think people pulled them on wooden sledges; others believe they used rivers and boats.

Nobody knows exactly why Stonehenge was built. Some experts believe it was a temple. Others think it was a kind of calendar, because on the longest day of the year, in June, the sun rises exactly over one special stone. Human bones have also been found there, so it may have been a burial place too.

Today, more than a million people visit Stonehenge every year. Visitors cannot touch the stones anymore, because they were being damaged, but on the longest day of the year thousands of people are allowed to come close and watch the sunrise. In 1986, Stonehenge became a UNESCO World Heritage Site.`,
    qs: [
      Q("Where is Stonehenge?", ["In the south of England", "In Wales", "In Scotland", "In London"], "On Salisbury Plain in the south of England.", ["The bluestones came from Wales.", "Not in the text.", "It is 140 km west of London."]),
      Q("How old is Stonehenge?", ["About 5,000 years", "About 500 years", "About 50,000 years", "About 2,000 years"], "Starting about 5,000 years ago.", ["The text says 5,000.", "The text says 5,000.", "The text says 5,000."]),
      Q("Why is moving the stones a mystery?", ["The builders had no metal tools or wheels", "The stones are made of gold", "Nobody has seen the stones", "The stones are very small"], "They did not have metal tools or wheels.", ["Not in the text.", "Millions visit them.", "They are huge."]),
      Q("Where did the bluestones come from?", ["Wales", "Scotland", "France", "London"], "The bluestones came from Wales.", ["Not in the text.", "Not in the text.", "Not in the text."]),
      Q("Why do some experts think it was a calendar?", ["The sun rises over a special stone on the longest day", "It has numbers on it", "It has twelve stones", "It was built in June"], "On the longest day the sun rises exactly over one stone.", ["Not in the text.", "Not in the text.", "June is the longest day, not when it was built."]),
      Q("Why can't visitors touch the stones?", ["They were being damaged", "They are too hot", "They are dangerous", "They are too high"], "Because they were being damaged.", ["Not in the text.", "Not in the text.", "Not in the text."]),
      TF("Some of the stones weigh about 25 tonnes.", true, "weigh around 25 tonnes."),
      TF("Everyone agrees why Stonehenge was built.", false, "Nobody knows exactly why."),
      TF("Human bones have been found at Stonehenge.", true, "Human bones have also been found there."),
      TF("Fewer than 1,000 people visit Stonehenge every year.", false, "more than a million people."),
      TF("Stonehenge became a UNESCO World Heritage Site in 1986.", true, "In 1986, Stonehenge became a UNESCO World Heritage Site."),
    ],
  },

  // ---------------- LISTENING (the browser reads the script)
  {
    book: L, title: "Emma's first day", task: "Press Play and listen. Then decide if the sentences are true or false. Listen twice if you need to.",
    listen: `Emma: Last Monday was my first day at a big bank in the city centre. I was really nervous, so I got up very early. Unfortunately, my bus was late because of an accident on the road, and I arrived ten minutes after nine. My manager, Mr Davies, didn't say anything, but he looked at his watch.
Emma: Then I sat down at my new desk and tried to log in to my computer, but I had forgotten my password. A colleague called Tom helped me, and he was very kind.
Emma: At lunchtime I went to the café next door and ordered a sandwich, but when I wanted to pay, I realised that I had left my purse at home! Tom paid for me.
Emma: In the afternoon, I had to give a short presentation about myself to the team. My hands were shaking, but everyone clapped at the end, and Mr Davies said, "Well done."
Emma: When I got home, I was exhausted, but I was happy. The next day, I left home half an hour earlier, and I bought Tom a coffee to say thank you.`,
    qs: [
      TF("Emma started working at a small bank.", false, "She says a big bank in the city centre."),
      TF("Emma's bus was late because of an accident.", true, "because of an accident on the road."),
      TF("Mr Davies was angry and shouted at Emma.", false, "He didn't say anything; he looked at his watch."),
      TF("Tom helped Emma when she forgot her password.", true, "A colleague called Tom helped me."),
      TF("Emma paid for her own lunch.", false, "She left her purse at home. Tom paid."),
      TF("The next day, Emma left home earlier.", true, "half an hour earlier."),
      Q("What time did Emma arrive at work?", ["Ten minutes after nine", "At nine o'clock", "At ten o'clock", "At half past eight"], "She arrived ten minutes after nine.", ["She was late.", "She says ten minutes after nine.", "She says ten minutes after nine."]),
      Q("How did Emma say thank you to Tom?", ["She bought him a coffee", "She gave him money", "She took him to lunch", "She wrote him a card"], "I bought Tom a coffee to say thank you.", ["Not what she says.", "Not what she says.", "Not what she says."]),
    ],
  },
  {
    book: L, title: "Lena at the restaurant", task: "Press Play and listen. Choose the correct answer.",
    listen: `Waiter: Good evening. Are you ready to order?
Lena: Yes, please. I'd like the chicken salad and a glass of orange juice.
Waiter: Of course. Would you like anything else?
Lena: Just one question. Are there any nuts in the salad? I'm allergic to nuts.
Waiter: Let me check with the chef. The salad usually comes with walnuts, but the chef can make it without them.
Lena: Great, thank you. Please make sure there are no nuts at all.
Lena: Excuse me! I feel strange. My lips are swelling and it's hard to breathe.
Waiter: Oh no! Shall I call an ambulance?
Lena: Yes, please. And can you bring me my bag? There's an injection in it.
Waiter: Here it is.
Paramedic: You did the right thing using your injection so quickly. Your breathing is normal now, but we'd like to take you to the hospital for a check, just to be safe.
Lena: OK. I think the chef used the same knife for the walnuts. From now on, I'll tell the waiter about my allergy twice and ask to speak to the chef.`,
    qs: [
      Q("What did Lena order?", ["A chicken salad and orange juice", "A chicken sandwich and water", "Pasta and orange juice"], "I'd like the chicken salad and a glass of orange juice.", ["She ordered a salad and juice.", "She ordered a salad."]),
      Q("What is Lena allergic to?", ["Nuts", "Chicken", "Oranges"], "I'm allergic to nuts.", ["She ordered chicken.", "She ordered orange juice."]),
      Q("What did the waiter say the chef could do?", ["Make the salad without walnuts", "Give her a different drink", "Cook her some soup"], "The chef can make it without them.", ["Not what he says.", "Not what he says."]),
      Q("What did Lena use to help her symptoms?", ["Her injection", "A glass of water", "A cold towel"], "There's an injection in my bag.", ["Not in the conversation.", "Not in the conversation."]),
      Q("What did the paramedic say?", ["She should go to hospital for a check", "She had to stay at the restaurant", "She had a very serious problem"], "We'd like to take you to the hospital for a check, just to be safe.", ["They want to take her to hospital.", "Her breathing is normal now."]),
      Q("What will Lena do in the future?", ["Tell the waiter twice and talk to the chef", "Never eat at restaurants", "Always cook at home"], "I'll tell the waiter about my allergy twice and ask to speak to the chef.", ["She doesn't say this.", "She doesn't say this."]),
    ],
  },
  {
    book: L, title: "At the hotel: circle the word", task: "Press Play and listen ONCE. Choose the word you hear for each gap.",
    listen: `Receptionist: Good afternoon. Welcome to the Sea View Hotel. How can I help you?
Guest: Hi. I have a booking for two nights. My name is Mert Yılmaz.
Receptionist: Let me check. Yes, a double room with a view of the sea. Could I see your passport, please?
Guest: Here you are.
Receptionist: Thank you. Breakfast is served from seven to ten in the restaurant on the ground floor.
Guest: Great. Is the Wi-Fi free?
Receptionist: Yes, it is. The password is on your key card. Your room is on the fourth floor. The lift is just behind you.
Guest: Thanks. And what time do I have to check out on Sunday?
Receptionist: By twelve o'clock. If you need anything, just call reception by pressing zero.
Guest: Perfect. Thank you very much.`,
    passage: `Guest: Hi. I have a {1} for two nights.
Receptionist: Could I see your {2}, please?
Receptionist: Breakfast is served from seven to ten in the {3} on the ground floor.
Receptionist: The {4} is just behind you.
Guest: What time do I have to {5} on Sunday?
Receptionist: If you need anything, just call {6} by pressing zero.`,
    qs: [
      gap(1, "booking", "cooking", "A booking = a reservation."),
      gap(2, "passport", "password", "Hotels ask for your passport. The password is for the Wi-Fi."),
      gap(3, "restaurant", "restroom", "Breakfast is in the restaurant."),
      gap(4, "lift", "left", "The lift takes you to the fourth floor."),
      gap(5, "check out", "check in", "On the last day you check out."),
      gap(6, "reception", "receipt", "You call reception for help."),
    ],
  },
  {
    book: L, title: "Booking a trip", task: "Press Play and listen to the phone call. Choose the correct answer.",
    listen: `Agent: Hello, Sunny Travel, Deniz speaking. How can I help you?
Caner: Hi. I'd like to book a trip to Cappadocia for my family.
Agent: Lovely. When would you like to go?
Caner: In the spring holiday, from the fourteenth to the seventeenth of April.
Agent: How many people?
Caner: Four. Two adults and two children. The children are eight and eleven.
Agent: OK. We have a package with a cave hotel, breakfast and a hot-air balloon ride. It's twelve thousand lira per adult, and half price for children.
Caner: That sounds great, but my wife is afraid of heights. Can we change the balloon ride for something else?
Agent: Of course. We can give her a horse-riding tour instead.
Caner: Perfect. How do we get there?
Agent: You can fly from Istanbul to Kayseri, and our bus will pick you up at the airport.
Caner: Great. Can I pay by credit card?
Agent: Yes, and if you book today, you get a ten percent discount.
Caner: Then I'll book it now!`,
    qs: [
      Q("Where does Caner want to go?", ["Cappadocia", "Antalya", "Kayseri"], "A trip to Cappadocia.", ["Not mentioned.", "They fly to Kayseri airport, but the trip is to Cappadocia."]),
      Q("When is the trip?", ["14th to 17th April", "4th to 7th April", "14th to 17th August"], "From the fourteenth to the seventeenth of April.", ["Listen: fourteenth, not fourth.", "Listen: April, in the spring holiday."]),
      Q("How many children are going?", ["Two", "One", "Four"], "Two adults and two children.", ["He says two children.", "Four is all the people."]),
      Q("How much is the trip for one child?", ["Six thousand lira", "Twelve thousand lira", "Four thousand lira"], "Half price: half of 12,000 = 6,000.", ["That's the adult price.", "Half of 12,000 is 6,000."]),
      Q("Why doesn't Caner's wife want the balloon ride?", ["She is afraid of heights", "She is ill", "It is too expensive"], "My wife is afraid of heights.", ["Not mentioned.", "Not mentioned."]),
      Q("What will they get if they book today?", ["A ten percent discount", "A free balloon ride", "A free flight"], "If you book today, you get a ten percent discount.", ["Not mentioned.", "Not mentioned."]),
    ],
  },
  {
    book: L, title: "Listen and write the word", ask: "type", task: "Press Play. Listen to the 8 sentences and write the missing word. Stuck? Show the choices.",
    listen: `1. I'm going to apply for a job at the new hospital.
2. Please reply to my email as soon as possible.
3. It's against the law to drive without a licence.
4. Can I have your attention, please?
5. Fishing here without permission is illegal.
6. The weather forecast says it will be sunny tomorrow.
7. She was too embarrassed to say anything.
8. We need to protect the environment.`,
    qs: [
      Q("1. I'm going to ___ for a job at the new hospital.", ["apply", "reply"], "Apply for a job.", ["Reply = answer a message."]),
      Q("2. Please ___ to my email as soon as possible.", ["reply", "apply"], "Reply to an email.", ["Apply for a job or a course."]),
      Q("3. It's against the ___ to drive without a licence.", ["law", "love"], "Against the law = illegal.", ["Love doesn't fit."]),
      Q("4. Can I have your ___, please?", ["attention", "application"], "Can I have your attention = please listen.", ["An application is a form for a job."]),
      Q("5. Fishing here without permission is ___.", ["illegal", "eagle"], "Illegal = against the law.", ["An eagle is a bird."]),
      Q("6. The weather ___ says it will be sunny tomorrow.", ["forecast", "forest"], "The weather forecast.", ["A forest has trees."]),
      Q("7. She was too ___ to say anything.", ["embarrassed", "embraced"], "Embarrassed = shy and uncomfortable.", ["Embraced = hugged."]),
      Q("8. We need to ___ the environment.", ["protect", "product"], "Protect = keep safe.", ["A product is a thing you buy."]),
    ],
    revise: { title: "Listening tips", html: `<ul><li>Read the questions before you listen and guess what kind of word is missing.</li><li>Words that sound alike: apply / reply, law / love, passport / password, lift / left, receipt / reception, forecast / forest.</li><li>In the exam some parts are played <b>only once</b>: write something for every question.</li></ul>` },
  },

  // ---------------- WRITING
  {
    book: Wr, title: "Linking words", task: "Choose the best linking word.",
    qs: [
      Q("I like football ___ I don't like basketball.", ["but", "because", "so", "also"], "But shows a contrast.", ["Because gives a reason.", "So gives a result.", "Also adds something similar."]),
      Q("I stayed at home ___ I was ill.", ["because", "so", "but", "although"], "Because gives the reason.", ["So would need: I was ill, so I stayed at home.", "There is no contrast.", "Although shows a surprising contrast."]),
      Q("It was raining, ___ we took a taxi.", ["so", "because", "although", "however"], "So gives the result.", ["The rain is the reason, not the result.", "No contrast here.", "However needs a new sentence: However, …"]),
      Q("___ it was cold, we went swimming.", ["Although", "Because", "So", "However"], "Although + surprising contrast.", ["Cold isn't a reason to swim.", "So can't start like this.", "However doesn't join two parts like this."]),
      Q("Social media is useful. ___, it can be dangerous.", ["However", "Although", "Because", "So"], "However + comma starts a contrasting sentence.", ["Although needs two parts in one sentence.", "No reason here.", "It's a contrast, not a result."]),
      Q("I play tennis. I ___ like swimming.", ["also", "too", "as well", "but"], "Also goes before the main verb.", ["Too goes at the end: I like swimming too.", "As well goes at the end.", "No contrast here."]),
      Q("There are many popular sports, ___ football, basketball and tennis.", ["for example", "however", "so", "because"], "For example introduces examples.", ["No contrast.", "No result.", "No reason."]),
      Q("___, I will explain the rules of the game.", ["Firstly", "Finally", "However", "Although"], "Firstly starts the first point.", ["Finally is for the last point.", "No contrast.", "Although needs two parts."]),
      Q("___, I think social media has more advantages than disadvantages.", ["In conclusion", "For example", "Firstly", "Because"], "In conclusion ends the paragraph.", ["Not an example.", "This is the end, not the start.", "Because needs a reason clause."]),
      Q("___ my opinion, everyone should do sport.", ["In", "On", "At", "For"], "In my opinion.", ["We say in my opinion.", "We say in my opinion.", "We say in my opinion."]),
      Q("She trains every day ___ she wants to win the competition.", ["because", "although", "however", "so"], "Because gives the reason.", ["No contrast.", "However starts a new sentence.", "So gives a result; here we need the reason."]),
      Q("I use Instagram ___ share photos with my friends.", ["to", "for", "so", "because"], "To + verb shows purpose.", ["For + noun or -ing: for sharing photos.", "So needs a subject: so that I can share.", "Because needs a subject and verb."]),
      Q("The game is fun. ___, it's good for your health.", ["What's more", "However", "Although", "Because"], "What's more adds another point.", ["It's not a contrast.", "Although needs two parts.", "Because needs a reason clause."]),
      Q("___ I use social media every day, I don't post very often.", ["Although", "However", "Because", "So"], "Although + contrast in one sentence.", ["However starts a separate sentence.", "It's a contrast, not a reason.", "It's a contrast, not a result."]),
    ],
    revise: { title: "Linking words", html: `<ul><li><b>Adding</b>: and, also, too, as well, what's more, in addition</li><li><b>Contrast</b>: but, although (+ clause), however (new sentence + comma), on the other hand</li><li><b>Reason / result</b>: because, so, that's why</li><li><b>Examples</b>: for example, such as</li><li><b>Order</b>: firstly, secondly, then, finally, in conclusion</li><li><b>Opinion</b>: in my opinion, I think, personally</li></ul>` },
  },
  {
    book: Wr, title: "Put the paragraph in order", task: "Read the sentences about basketball. They are mixed up. Choose which sentence comes in each place.",
    reading: `A. I like it because it is fast and exciting, and it keeps me fit.

B. In conclusion, basketball is not only fun but also a great way to make friends.

C. My favourite sport is basketball.

D. I play three times a week with my school team, and we sometimes take part in competitions.

E. You only need a ball, a court and comfortable shoes.

F. Last year, we won a local tournament, which was the best day of my life!

G. It is played by two teams of five players, and the aim is to throw the ball through the other team's basket.`,
    fixed: true,
    qs: [
      Q("Which sentence comes 1st?", ["C", "A", "G", "B"], "C introduces the topic: My favourite sport is basketball.", ["A gives reasons; it comes after the rules.", "G explains the rules, after the topic sentence.", "B starts with In conclusion: it's the last one."]),
      Q("Which sentence comes 2nd?", ["G", "E", "A", "D"], "G: the basic rules come next.", ["E is about equipment, after the rules.", "A gives reasons, later.", "D is about how often, later."]),
      Q("Which sentence comes 3rd?", ["E", "A", "F", "D"], "E: what equipment you need (the rest of 'how you play').", ["A is why you like it, after the rules and equipment.", "F is a story about last year, near the end.", "D is how often, later."]),
      Q("Which sentence comes 4th?", ["A", "D", "F", "B"], "A: why I like it.", ["D comes after the reasons.", "F needs D first (we = my team).", "B is the conclusion."]),
      Q("Which sentence comes 5th?", ["D", "F", "B", "E"], "D: how often I play and competitions.", ["F follows D: last year we won a tournament.", "B is last.", "E came earlier."]),
      Q("Which sentence comes 6th?", ["F", "B", "D", "G"], "F: an example after competitions.", ["B is the conclusion.", "D came before.", "G came earlier."]),
      Q("Which sentence comes last?", ["B", "F", "A", "C"], "B starts with In conclusion.", ["F comes before the conclusion.", "A came earlier.", "C is the first sentence."]),
    ],
    revise: { title: "How to plan the paragraph", html: `<p>The exam topics have three parts (a, b, c). Write <b>one or two sentences for each part</b>, in that order:</p><ol><li><b>Topic sentence</b>: My favourite sport is…</li><li>(a) rules and equipment</li><li>(b) why you like it</li><li>(c) how often, who with, competitions + one example</li><li><b>Conclusion</b>: In conclusion, …</li></ol><p>120–180 words. Check: tenses, capital letters, full stops, linking words.</p>` },
  },

  // ---------------- SPEAKING
  {
    book: S, title: "Advantage or disadvantage?", task: "Decide: is it an advantage or a disadvantage? Then say it in your own words.", fixed: true,
    qs: [
      ["Drone delivery: packages arrive very fast, even when there is traffic.", 1],
      ["Drone delivery: drones can be noisy and may crash into buildings.", 0],
      ["Self-driving taxis: computers don't get tired or look at their phones.", 1],
      ["Self-driving taxis: many taxi drivers may lose their jobs.", 0],
      ["Robots and AI: they can do dangerous jobs, like working in mines.", 1],
      ["Robots and AI: people may depend on machines too much.", 0],
      ["Flying cars: there would be less traffic on the roads.", 1],
      ["Flying cars: they would be very expensive at first.", 0],
      ["Drone delivery: drones could bring medicine to villages far from hospitals.", 1],
      ["Self-driving taxis: hackers could take control of a car.", 0],
      ["Robots and AI: they can work 24 hours a day without a break.", 1],
      ["Flying cars: an accident in the sky could be very dangerous.", 0],
    ].map(([q, adv]) => ({ q, a: adv ? "Advantage" : "Disadvantage", o: ["Advantage", "Disadvantage"], why: adv ? "This is a good thing. Say: One advantage is that…" : "This is a problem. Say: One disadvantage is that…", w: adv ? { Disadvantage: "It's a good thing, so it's an advantage." } : { Advantage: "It's a problem, so it's a disadvantage." } })),
  },
  {
    book: S, title: "Useful speaking phrases", task: "What is the speaker doing?", fixed: true,
    qs: [
      ["In my opinion, robots will change our lives.", "Giving an opinion"],
      ["I totally agree with you.", "Agreeing"],
      ["I see what you mean, but I'm not so sure.", "Disagreeing"],
      ["What's more, drones are cheaper than trucks.", "Adding a point"],
      ["I think flying cars are a great idea.", "Giving an opinion"],
      ["That's exactly what I think.", "Agreeing"],
      ["I'm afraid I don't agree.", "Disagreeing"],
      ["Another advantage is that it saves time.", "Adding a point"],
      ["Personally, I'd prefer a human driver.", "Giving an opinion"],
      ["You're absolutely right.", "Agreeing"],
      ["Yes, but on the other hand, it could be dangerous.", "Disagreeing"],
      ["Also, it's better for the environment.", "Adding a point"],
    ].map(([q, a]) => {
      const O = ["Giving an opinion", "Agreeing", "Disagreeing", "Adding a point"];
      const tip = { "Giving an opinion": "In my opinion / I think / Personally …", Agreeing: "I agree / You're right / Exactly …", Disagreeing: "I'm not sure / I don't agree / Yes, but …", "Adding a point": "Also / What's more / Another advantage is …" };
      return { q, a, o: O, why: tip[a], w: Object.fromEntries(O.filter(x => x !== a).map(x => [x, `That would sound like: ${tip[x]}`])) };
    }),
  });
})();
