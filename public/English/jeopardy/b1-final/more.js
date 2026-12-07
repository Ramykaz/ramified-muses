/* B1 Final Revision: more questions, added into the right parts (grammar after grammar, and so on) */
(() => {
  const Q = (q, o, why, w, more) => Object.assign({ q, a: o[0], o, why, w: Object.fromEntries(o.slice(1).map((x, i) => [x, w[i]])) }, more || {});
  const TF = (q, a, why) => ({ q, a: a ? "True" : "False", o: ["True", "False"], fixed: true, why, w: a ? { False: "The text says it is true: " + why } : { True: "The text says something different: " + why } });
  const S = window.B1F = window.B1F || [];
  const add = (book, list) => { const i = S.map(s => s.book).lastIndexOf(book); S.splice(i + 1, 0, ...list); };

  add("Grammar", [
  {
    book: "Grammar", title: "Make the question", task: "Read the answer. Choose the right question.",
    qs: [
      Q("Answer: I was born in 2010.\nWhen ___ born?", ["were you", "did you", "was you", "are you"], "Born is passive: When were you born?", ["We don't say did you born.", "You takes were.", "It's in the past."]),
      Q("Answer: She lives in İzmir.\nWhere ___?", ["does she live", "she lives", "is she live", "does she lives"], "Present simple question: does + she + base verb.", ["A question needs does before she.", "Is doesn't go with live.", "After does, no -s: live."]),
      Q("Answer: I've been to Italy twice.\nHow many times ___ to Italy?", ["have you been", "did you been", "have you go", "are you been"], "Present perfect question: have you been.", ["Did + base verb, and been is a past participle.", "Have + past participle: been.", "Are doesn't make the present perfect."]),
      Q("Answer: They were watching TV.\nWhat ___ doing?", ["were they", "did they", "was they", "they were"], "Past continuous question: were they doing.", ["Did doesn't go with -ing.", "They takes were.", "Question order: were they."]),
      Q("Answer: He's going to study medicine.\nWhat ___ study?", ["is he going to", "does he going to", "he is going to", "will he going to"], "Going to question: is he going to.", ["Does doesn't go with going to.", "Question order: is he.", "Will and going to don't go together."]),
      Q("Answer: I paid 300 lira for it.\nHow much ___ for it?", ["did you pay", "you paid", "did you paid", "were you pay"], "Past simple question: did you + base verb.", ["A question needs did.", "After did: base verb pay.", "Were doesn't go with pay."]),
      Q("Answer: We've lived here for six years.\nHow long ___ here?", ["have you lived", "do you live", "did you live", "are you living"], "How long + present perfect.", ["How long until now needs the present perfect.", "Did = finished; they still live here.", "How long until now needs the present perfect."]),
      Q("Answer: The bridge was built in 1973.\nWhen ___ built?", ["was the bridge", "did the bridge", "was the bridge been", "is the bridge"], "Passive question: was + subject + V3.", ["Passive questions use was, not did.", "Been is not needed.", "It's in the past."]),
      Q("Answer: I'd buy a boat.\nWhat ___ if you won the lottery?", ["would you buy", "will you buy", "you would buy", "did you buy"], "Second conditional question: would you…?", ["With won we need would.", "Question order: would you.", "It's imaginary, not past."]),
      Q("Answer: She used to play the piano.\nWhat ___ play?", ["did she use to", "did she used to", "she used to", "does she use to"], "Did + use to (no -d).", ["After did: use, not used.", "A question needs did.", "It's about the past."]),
      Q("Answer: Ali called.\nWho ___?", ["called", "did call", "did he call", "calls"], "Who is the subject, so no did: Who called?", ["When who is the subject we don't use did.", "That asks who Ali called. Different question.", "It's in the past."]),
      Q("Answer: I like the blue one.\nWhich one ___?", ["do you like", "you like", "are you liking", "does you like"], "Present simple question: do you like.", ["A question needs do.", "Like is a state verb: no -ing.", "You takes do."]),
    ],
    revise: { title: "Making questions", html: `<p>Question word + <b>helper</b> + subject + verb: <i>Where <b>does</b> she live? What <b>were</b> they doing? How long <b>have</b> you lived here?</i></p><p>Past simple: <b>did</b> + base verb. Passive: <b>was/were</b> + subject + V3. When <i>who/what</i> is the <b>subject</b>, no helper: <i>Who called? What happened?</i></p>` },
  },
  {
    book: "Grammar", title: "Put the verb in the right form 2", ask: "type", task: "Write the correct form of the verb in brackets. Stuck? Show the choices.",
    qs: [
      Q("She ___ (not/like) spicy food.", ["doesn't like", "don't like", "isn't liking", "not likes"], "Present simple negative: doesn't + base verb.", ["She takes doesn't.", "Like is a state verb.", "We need doesn't."], { alt: ["does not like"] }),
      Q("I ___ (read) a great book at the moment.", ["am reading", "read", "reads", "have read"], "At the moment: present continuous.", ["At the moment needs am reading.", "I takes read, and we need the continuous.", "At the moment = in progress."], { alt: ["'m reading"] }),
      Q("We ___ (meet) in 2019 at university.", ["met", "have met", "meet", "meeted"], "In 2019: past simple. Meet → met.", ["Not with in 2019.", "It's past.", "Meet is irregular."]),
      Q("What were you ___ (do) at 10 pm last night?", ["doing", "do", "did", "done"], "Were you + -ing.", ["We need -ing after were you.", "We need -ing.", "We need -ing."]),
      Q("I ___ (already/eat). I'm not hungry.", ["have already eaten", "already eat", "have already ate", "am already eating"], "Already + present perfect.", ["Not a habit.", "Eat → eaten.", "Then you'd still be eating."], { alt: ["'ve already eaten", "already ate"] }),
      Q("The Eiffel Tower ___ (build) in 1889.", ["was built", "built", "is built", "has been built"], "Past passive.", ["The tower didn't build anything.", "1889 is past.", "Not with 1889."]),
      Q("If you ___ (study) hard, you will pass.", ["study", "will study", "studied", "would study"], "First conditional: if + present.", ["No will after if.", "With will we need the present.", "No would after if."]),
      Q("If I ___ (have) wings, I would fly.", ["had", "have", "will have", "would have"], "Second conditional: if + past.", ["With would we need the past.", "No will after if.", "No would after if."]),
      Q("She ___ (work) here for ten years, and she still loves it.", ["has worked", "works", "worked", "is working"], "For ten years until now: present perfect.", ["For + until now needs the perfect.", "Worked = she stopped.", "For + until now needs the perfect."], { alt: ["has been working", "'s worked", "'s been working"] }),
      Q("You ___ (should/tell) me yesterday! I could have helped you.", ["should have told", "should tell", "should told", "should have tell"], "Regret about the past: should have + V3.", ["That's advice for now.", "We need have.", "Tell → told."]),
      Q("This dress ___ (make) in Italy.", ["was made", "made", "is make", "making"], "Passive: was made (or is made).", ["The dress didn't make anything.", "Make → made.", "We need be + V3."], { alt: ["is made"] }),
      Q("Look! The bus ___ (come).", ["is coming", "comes", "came", "come"], "Look! = now.", ["Not a habit.", "It's now.", "The bus takes is coming."], { alt: ["'s coming"] }),
      Q("I ___ (not/go) to the party last Saturday.", ["didn't go", "haven't gone", "don't go", "didn't went"], "Last Saturday: past simple negative.", ["Not with last Saturday.", "It's past.", "Didn't + base verb."], { alt: ["did not go"] }),
      Q("How long have you ___ (know) her?", ["known", "knew", "know", "been knowing"], "Have + past participle: known.", ["Knew is the past simple.", "We need the past participle.", "Know is a state verb: no -ing."]),
      Q("The homework must ___ (finish) by Friday.", ["be finished", "finish", "finished", "be finish"], "Modal passive: must be + V3.", ["The homework doesn't finish itself.", "We need be.", "We need the past participle."]),
    ],
  },
  {
    book: "Grammar", title: "Exam practice C (24 questions)", task: "Circle the correct answer, like in the exam.",
    qs: [
      Q("I usually ___ to school, but today I ___ the bus.", ["walk / am taking", "am walking / take", "walk / take", "walks / am taking"], "Usually: simple. Today (different): continuous.", ["Swapped.", "Today is different from usual, so the continuous.", "I takes walk."]),
      Q("My grandmother ___ TV in the evenings.", ["often watches", "watches often", "is often watching", "often watch"], "Adverb before the verb, present simple with -es.", ["Often goes before the verb.", "A habit: simple.", "She takes watches."]),
      Q("What were you doing when the earthquake ___?", ["happened", "was happening", "happens", "has happened"], "The short action: past simple.", ["The earthquake is the short action.", "It's past.", "Not with a past time clause."]),
      Q("I've known Selin ___ we were five.", ["since", "for", "from", "when"], "Since + a point in time.", ["For + a period.", "From needs to.", "When doesn't go with the present perfect like this."]),
      Q("This is the first time I ___ snow.", ["have seen", "saw", "see", "am seeing"], "The first time + present perfect.", ["After the first time we use the present perfect.", "We need the present perfect.", "See is a state verb here."]),
      Q("We ___ in a small flat, but now we have a house.", ["used to live", "use to live", "were used to live", "are used to living"], "Past situation that changed: used to.", ["Positive: used to.", "Was used to = familiar with.", "That's present and a different meaning."]),
      Q("Have you been ___ all day? Your hands are dirty.", ["gardening", "gardened", "garden", "to garden"], "Have been + -ing.", ["We need -ing.", "We need -ing.", "We need -ing."]),
      Q("Don't worry. I ___ you with your bags.", ["'ll help", "am helping", "help", "helped"], "An offer: will.", ["Offers use will.", "Offers use will.", "It's the future."]),
      Q("My plane ___ at 6:30 tomorrow morning.", ["leaves", "is leave", "will leaving", "left"], "Timetable: present simple.", ["Not correct.", "Will + base verb.", "Tomorrow is future."]),
      Q("If I see Ahmet, I ___ him your message.", ["will give", "would give", "give", "gave"], "First conditional.", ["See is present: will.", "We need will.", "It's the future."]),
      Q("If I ___ a bird, I would fly over the sea.", ["were", "am", "will be", "would be"], "Second conditional.", ["Unreal: were.", "No will after if.", "No would after if."]),
      Q("You ___ pay to visit the museum. It's free.", ["don't have to", "mustn't", "have to", "must"], "Not necessary.", ["Forbidden isn't the meaning.", "It's free.", "It's free."]),
      Q("You ___ eat in the library. It's not allowed.", ["mustn't", "don't have to", "needn't", "can"], "Not allowed: mustn't.", ["That means not necessary.", "That means not necessary.", "Can = it's allowed."]),
      Q("We ___ booked a table. The restaurant is full now.", ["should have", "should", "must", "would"], "Regret: should have + V3.", ["Should booked is not correct.", "Must booked is not correct.", "Would booked is not correct."]),
      Q("These photos ___ by my uncle in 1990.", ["were taken", "took", "are taken", "have taken"], "Past passive.", ["The photos didn't take anything.", "1990 is past.", "Active and not with 1990."]),
      Q("The new stadium ___ at the moment.", ["is being built", "is building", "builds", "was built"], "Present continuous passive.", ["The stadium isn't building anything.", "Active.", "At the moment = now."]),
      Q("Your passport must ___ before you travel.", ["be checked", "check", "checked", "be check"], "Modal passive.", ["The passport doesn't check.", "We need be.", "We need checked."]),
      Q("The man ___ lives next door is a pilot.", ["who", "which", "where", "whose"], "People: who.", ["Things.", "Places.", "Possession."]),
      Q("That's the hotel ___ we stayed last summer.", ["where", "which", "who", "whose"], "Place + full clause: where.", ["We stayed in it: where.", "People.", "Possession."]),
      Q("My brother is ___ person in our family.", ["the funniest", "funnier", "the most funny", "funniest"], "Funny → the funniest.", ["We need the superlative.", "-y adjectives take -iest.", "We need the."]),
      Q("Train tickets are ___ than plane tickets.", ["cheaper", "more cheap", "cheapest", "the cheaper"], "Cheap → cheaper.", ["Short adjective: -er.", "Than needs the comparative.", "No the."]),
      Q("I'm not ___ my sister at maths.", ["as good as", "as better as", "good as", "so good than"], "Not as + adjective + as.", ["Normal adjective with as…as.", "We need as before good.", "We need as…as."]),
      Q("She ___ English for six years and she still loves it.", ["has been learning", "is learning", "learns", "learnt"], "For six years until now.", ["For until now needs the perfect.", "For until now needs the perfect.", "Learnt = finished."]),
      Q("I ___ my wallet while I was running.", ["dropped", "was dropping", "drop", "have dropped"], "Short action during a long one: past simple.", ["Dropping is short.", "It's past.", "Not with while I was running."]),
    ],
  },
  {
    book: "Grammar", title: "Exam practice D (24 questions)", task: "Circle the correct answer, like in the exam.",
    qs: [
      Q("Shh! The baby ___.", ["is sleeping", "sleeps", "sleep", "slept"], "Shh! = now.", ["Not a habit.", "The baby takes is sleeping.", "It's now."]),
      Q("How often ___ your teeth?", ["do you brush", "are you brushing", "you brush", "does you brush"], "How often + present simple.", ["Habits: simple.", "A question needs do.", "You takes do."]),
      Q("Where ___ when I saw you yesterday?", ["were you going", "did you go", "are you going", "you were going"], "In progress at that moment.", ["Did you go = after I saw you.", "Yesterday is past.", "Question order: were you."]),
      Q("Ali has ___ left. You just missed him.", ["just", "yet", "ever", "since"], "Just = a moment ago.", ["Yet goes at the end of negatives/questions.", "Ever is for questions.", "Since needs a point in time."]),
      Q("Have you ___ ridden a camel?", ["ever", "already", "yet", "since"], "Experience: Have you ever…?", ["Already doesn't ask about experience.", "Yet goes at the end.", "Since needs a time."]),
      Q("He didn't ___ like coffee, but now he loves it.", ["use to", "used to", "using to", "uses to"], "Didn't use to.", ["After didn't: use, not used.", "Not correct.", "Not correct."]),
      Q("I'm tired because I ___ since 6 a.m.", ["have been working", "am working", "work", "worked"], "Since + until now.", ["Since needs the perfect.", "Since needs the perfect.", "Since needs the perfect."]),
      Q("Watch out! You ___ fall!", ["are going to", "will to", "are falling to", "fall"], "Evidence now: going to.", ["Will has no to.", "Not correct.", "Not a habit."]),
      Q("I think Brazil ___ the World Cup.", ["will win", "is winning", "wins", "won"], "I think + will.", ["Not an arrangement.", "Not a habit.", "It's a prediction."]),
      Q("If you don't water flowers, they ___.", ["die", "would die", "died", "are dying"], "Zero conditional: a fact.", ["It's real, not imaginary.", "It's a general fact.", "It's a general fact."]),
      Q("What would you do if someone ___ your bag?", ["stole", "steals", "will steal", "would steal"], "Second conditional: if + past.", ["With would we need the past.", "No will after if.", "No would after if."]),
      Q("If I ___ you, I'd take the job.", ["were", "am", "be", "will be"], "If I were you.", ["Unreal: were.", "Not correct.", "No will after if."]),
      Q("Students ___ wear trainers in the gym. It's a rule.", ["have to", "don't have to", "mustn't", "has to"], "A rule: have to.", ["It's a rule.", "It's the opposite.", "Students takes have to."]),
      Q("You ___ worry. Everything will be fine.", ["don't need to", "mustn't", "need", "have"], "Not necessary.", ["Not forbidden.", "Need needs to.", "Have needs to."]),
      Q("She ___ been more careful. She broke her phone.", ["should have", "should", "must", "has"], "Should have + V3.", ["Should been is not correct.", "Must been is not correct.", "Has been more careful changes the meaning."]),
      Q("Millions of photos ___ on Instagram every day.", ["are posted", "post", "are posting", "posted"], "Present passive.", ["Photos don't post.", "Photos aren't posting.", "Every day is present."]),
      Q("My laptop ___ yet.", ["hasn't been repaired", "hasn't repaired", "didn't repair", "isn't repairing"], "Present perfect passive with yet.", ["The laptop doesn't repair.", "Active.", "Active."]),
      Q("The match ___ because of the rain.", ["was cancelled", "cancelled", "is cancelling", "has cancel"], "Past passive.", ["The match didn't cancel anything.", "Active.", "Not correct."]),
      Q("Do you know the girl ___ is talking to Emre?", ["who", "which", "whose", "where"], "People: who.", ["Things.", "Possession.", "Places."]),
      Q("I've lost the book ___ you lent me.", ["which", "who", "where", "whose"], "Things: which.", ["People.", "Places.", "Possession."]),
      Q("Is Ankara ___ than İstanbul?", ["smaller", "more small", "smallest", "the smaller"], "Small → smaller.", ["Short adjective: -er.", "Than needs the comparative.", "No the."]),
      Q("This is ___ exam I've ever taken!", ["the hardest", "the harder", "hardest", "the most hard"], "Superlative.", ["We need the superlative.", "We need the.", "Hard takes -est."]),
      Q("Can you speak ___, please? I can't hear you.", ["more loudly", "louder than", "more loud", "loudest"], "Speak + adverb: more loudly.", ["Than needs something to compare.", "Not correct.", "Superlative doesn't fit."]),
      Q("I'd rather walk ___ take the bus.", ["than", "then", "that", "to"], "Would rather … than …", ["Then is about time.", "Not correct.", "Not correct."]),
    ],
  }]);

  add("Vocabulary", [
  {
    book: "Vocabulary", title: "Prepositions after words", task: "Choose the correct preposition.",
    qs: [
      Q("She's very good ___ maths.", ["at", "in", "on", "for"], "Good at.", ["We say good at.", "We say good at.", "We say good at."]),
      Q("I'm interested ___ history.", ["in", "on", "at", "about"], "Interested in.", ["We say interested in.", "We say interested in.", "We say interested in."]),
      Q("My little brother is afraid ___ dogs.", ["of", "from", "about", "with"], "Afraid of.", ["We say afraid of.", "We say afraid of.", "We say afraid of."]),
      Q("We're very proud ___ you!", ["of", "on", "for", "with"], "Proud of.", ["We say proud of.", "We say proud of.", "We say proud of."]),
      Q("It depends ___ the weather.", ["on", "of", "from", "in"], "Depend on.", ["We say depend on.", "We say depend on.", "We say depend on."]),
      Q("I'm listening ___ music.", ["to", "at", "for", "–"], "Listen to.", ["We say listen to.", "We say listen to.", "Listen needs to before the thing."]),
      Q("We waited ___ the bus for 40 minutes.", ["for", "to", "on", "at"], "Wait for.", ["We say wait for.", "We say wait for.", "We say wait for."]),
      Q("Mum is worried ___ my exams.", ["about", "for", "of", "on"], "Worried about.", ["We say worried about.", "We say worried about.", "We say worried about."]),
      Q("Kapadokya is famous ___ its hot-air balloons.", ["for", "of", "about", "with"], "Famous for.", ["We say famous for.", "We say famous for.", "We say famous for."]),
      Q("My new school is very different ___ my old one.", ["from", "of", "with", "at"], "Different from.", ["We say different from.", "We say different from.", "We say different from."]),
      Q("We arrived ___ the airport at 6 o'clock.", ["at", "to", "in", "on"], "Arrive at a building/place (arrive in a city/country).", ["We don't say arrive to.", "In is for cities and countries.", "We don't say arrive on a place."]),
      Q("She's married ___ a doctor.", ["to", "with", "for", "by"], "Married to.", ["We say married to.", "We say married to.", "We say married to."]),
      Q("I'm tired ___ eating pasta every day.", ["of", "from", "about", "with"], "Tired of = bored with.", ["We say tired of.", "We say tired of.", "We say tired of."]),
      Q("Who is responsible ___ this mess?", ["for", "of", "about", "to"], "Responsible for.", ["We say responsible for.", "We say responsible for.", "We say responsible for."]),
    ],
    revise: { title: "Learn them in pairs", html: `<p>good <b>at</b> · interested <b>in</b> · afraid <b>of</b> · proud <b>of</b> · tired <b>of</b> · depend <b>on</b> · listen <b>to</b> · married <b>to</b> · wait <b>for</b> · famous <b>for</b> · responsible <b>for</b> · worried <b>about</b> · different <b>from</b> · arrive <b>at</b> (place) / <b>in</b> (city, country) · allergic <b>to</b> · addicted <b>to</b> · look forward <b>to</b> + -ing.</p>` },
  },
  {
    book: "Vocabulary", title: "Words people confuse", task: "Choose the correct word.",
    qs: [
      Q("Can I ___ your pen, please?", ["borrow", "lend", "rent", "owe"], "Borrow = take for a short time.", ["Lend = give: Can you lend me your pen?", "Rent is paying to use a house or car.", "Owe = need to pay back."]),
      Q("She ___ me a secret.", ["told", "said", "spoke", "talked"], "Tell someone something.", ["Say something (no person after): she said a word.", "Speak a language / to someone.", "Talk to someone."]),
      Q("He ___ “Good morning” and sat down.", ["said", "told", "spoke", "talked"], "Say + the words.", ["Tell needs a person: told me.", "Speak doesn't take the words like this.", "Talk doesn't take the words like this."]),
      Q("Hurry up or we'll ___ the train.", ["miss", "lose", "lack", "fail"], "Miss a train/bus.", ["You lose things (keys, a match).", "Lack = not have enough.", "Fail an exam."]),
      Q("I always ___ my keys. I can never find them.", ["lose", "miss", "lack", "win"], "Lose = can't find.", ["Miss a bus or a person.", "Lack = not have enough.", "Win is the opposite of lose a game."]),
      Q("The party was a lot of ___.", ["fun", "funny", "amused", "laugh"], "Fun (noun) = an enjoyable time.", ["Funny = makes you laugh (adjective).", "Amused is how a person feels.", "We don't say a lot of laugh."]),
      Q("The film was really ___. We laughed a lot.", ["funny", "fun", "bored", "fan"], "Funny = makes you laugh.", ["Fun = enjoyable, not laughing.", "Bored is how a person feels.", "A fan supports a team."]),
      Q("Thieves ___ a bank yesterday.", ["robbed", "stole", "borrowed", "lent"], "Rob a place/person.", ["Steal a thing: stole money.", "Borrow = take with permission.", "Lend = give for a time."]),
      Q("Someone ___ my bike last night.", ["stole", "robbed", "theft", "thief"], "Steal a thing.", ["Rob a place or a person.", "Theft is a noun.", "A thief is a person."]),
      Q("Can you ___ me the way to the station?", ["tell", "say", "speak", "talk"], "Tell someone the way.", ["Say doesn't take me like this.", "Speak a language.", "Talk to someone."]),
      Q("I ___ to the radio every morning.", ["listen", "hear", "look", "watch"], "Listen to (with attention).", ["Hear = sounds come to your ears; no to.", "Look is with your eyes.", "Watch is with your eyes."]),
      Q("Did you ___ that noise? What was it?", ["hear", "listen", "watch", "see"], "Hear a noise.", ["Listen needs to, and is on purpose.", "You watch with your eyes.", "You can't see a noise."]),
      Q("This coat doesn't ___ me. It's too big.", ["fit", "suit", "match", "wear"], "Fit = the right size.", ["Suit = looks good on you.", "Match = goes with another thing.", "You wear clothes; clothes don't wear you."]),
      Q("Can you ___ me to buy milk later?", ["remind", "remember", "forget", "mind"], "Remind someone to do something.", ["Remember doesn't take a person + to like this.", "Forget is the opposite.", "Mind = care about."]),
    ],
    revise: { title: "Easy rules", html: `<ul><li><b>borrow</b> (take) ≠ <b>lend</b> (give)</li><li><b>say</b> something ≠ <b>tell</b> someone something</li><li><b>miss</b> a bus / a person ≠ <b>lose</b> keys / a game</li><li><b>fun</b> (enjoyable) ≠ <b>funny</b> (makes you laugh)</li><li><b>rob</b> a bank / a person ≠ <b>steal</b> money / a bike</li><li><b>listen to</b> (on purpose) ≠ <b>hear</b> (it comes to you)</li><li><b>fit</b> (size) ≠ <b>suit</b> (looks good)</li><li><b>remind</b> someone ≠ <b>remember</b> something</li></ul>` },
  },
  {
    book: "Vocabulary", title: "Phrasal verbs", task: "Choose the correct phrasal verb.",
    qs: [
      Q("Please ___ your shoes before you come in.", ["take off", "put on", "take on", "get off"], "Take off = remove clothes.", ["Put on is the opposite.", "Take on = accept work.", "Get off a bus or a train."]),
      Q("It's cold. ___ your coat.", ["Put on", "Take off", "Get on", "Turn on"], "Put on clothes.", ["That's the opposite.", "Get on a bus.", "Turn on a machine."]),
      Q("Can you ___ the light? It's dark.", ["turn on", "turn off", "turn up", "turn down"], "Turn on = start a machine/light.", ["That makes it darker.", "Turn up = louder/more.", "Turn down = quieter/less."]),
      Q("I ___ at 7 every morning.", ["get up", "get on", "get off", "get over"], "Get up = leave your bed.", ["Get on a bus.", "Get off a bus.", "Get over an illness."]),
      Q("I'm ___ my glasses. Have you seen them?", ["looking for", "looking after", "looking at", "looking up"], "Look for = try to find.", ["Look after = take care of.", "Look at = see on purpose.", "Look up a word."]),
      Q("My grandmother ___ my little brother when my parents are at work.", ["looks after", "looks for", "looks up", "looks like"], "Look after = take care of.", ["Look for = try to find.", "Look up a word.", "Look like = be similar."]),
      Q("Don't ___! You can do it.", ["give up", "give back", "give away", "give out"], "Give up = stop trying.", ["Give back = return.", "Give away = give for free.", "Give out = hand to many people."]),
      Q("If you don't know a word, ___ it ___ in the dictionary.", ["look / up", "look / after", "look / for", "look / out"], "Look up a word.", ["Look after = take care of.", "Look for = try to find.", "Look out = be careful."]),
      Q("I ___ my old teacher at the supermarket yesterday.", ["ran into", "ran out", "ran away", "ran over"], "Run into = meet by chance.", ["Run out = have none left.", "Run away = escape.", "Run over = hit with a car."]),
      Q("We've ___ milk. Can you buy some?", ["run out of", "run into", "run away from", "run after"], "Run out of = have none left.", ["Run into = meet by chance.", "Run away from = escape.", "Run after = chase."]),
      Q("The plane ___ at 9 and landed at 11.", ["took off", "took up", "took after", "took on"], "Take off = leave the ground.", ["Take up = start a hobby.", "Take after = look like a parent.", "Take on = accept work."]),
      Q("She ___ her mother. They have the same eyes.", ["takes after", "takes off", "takes up", "takes over"], "Take after = be like a parent.", ["Take off = remove / leave the ground.", "Take up = start a hobby.", "Take over = take control."]),
      Q("Can you ___ the music? I'm trying to sleep.", ["turn down", "turn up", "turn on", "turn into"], "Turn down = make quieter.", ["Turn up = louder.", "Turn on = start.", "Turn into = become."]),
      Q("I'm really ___ the holidays!", ["looking forward to", "looking after", "looking up", "looking into"], "Look forward to = be excited about.", ["Look after = take care of.", "Look up a word.", "Look into = investigate."]),
    ],
  },
  {
    book: "Vocabulary", title: "Tech words from the pictures", task: "Choose the correct word. (Look at the Picture Speaking page too!)",
    qs: [
      Q("My phone is almost dead. I need to ___ it.", ["charge", "change", "chase", "check"], "Charge a battery.", ["Change = make different.", "Chase = run after.", "Check = look at to be sure."]),
      Q("A car that drives itself is ___.", ["self-driving", "self-made", "hand-driven", "second-hand"], "Self-driving.", ["Self-made = made by yourself.", "Not a word we use.", "Second-hand = used before."]),
      Q("You can control the lights with an ___ on your phone.", ["app", "apple", "appointment", "application form"], "App = a program on your phone.", ["An apple is a fruit.", "An appointment is a meeting time.", "An application form is a paper for a job."]),
      Q("When you wear a VR ___, you see a different world.", ["headset", "headline", "headache", "headquarters"], "VR headset.", ["A headline is a newspaper title.", "A headache is a pain.", "Headquarters is a main office."]),
      Q("My smartwatch ___ my steps and my heart rate.", ["tracks", "travels", "trains", "treats"], "Track = follow and record.", ["Travel = go on a trip.", "Train = practise sport.", "Treat = give medical care."]),
      Q("Electric cars don't use ___.", ["petrol", "electricity", "batteries", "energy"], "They use electricity, not petrol.", ["They do use electricity.", "They do use batteries.", "All cars use energy."]),
      Q("Hackers could get into a smart home, so we need good ___.", ["security", "secret", "safely", "secure"], "Security (noun) = protection.", ["A secret is something hidden.", "Safely is an adverb.", "Secure is an adjective."]),
      Q("Too much ___ time is bad for children's eyes.", ["screen", "scream", "scene", "scan"], "Screen time = time looking at phones/computers.", ["Scream = shout loudly.", "A scene is part of a film.", "Scan = look at quickly."]),
      Q("The ___ belt carries the cars from one robot to the next.", ["conveyor", "seat", "black", "money"], "A conveyor belt moves things in a factory.", ["A seat belt is in a car.", "A black belt is in karate.", "A money belt is for travellers."]),
      Q("A ___ is a computer program you can chat with.", ["chatbot", "chat room", "chatter", "cheat"], "Chatbot.", ["A chat room is a place online for many people.", "A chatter is a person who talks a lot.", "Cheat = break the rules."]),
      Q("Online shops ___ your parcel to your home.", ["deliver", "deliverer", "delivery", "delete"], "Deliver (verb).", ["That's a person.", "That's a noun.", "Delete = remove."]),
      Q("We should ___ plastic bottles instead of throwing them into the sea.", ["recycle", "recover", "record", "reduce"], "Recycle = use the material again.", ["Recover = get better.", "Record = save sound or video.", "Reduce = make less; it doesn't fit with instead of throwing them."]),
    ],
  }]);

  add("Reading", [
  {
    book: "Reading", title: "A week without smartphones", task: "Read the text. Choose the correct answer, then decide if the sentences are true or false.",
    reading: `Last spring, a secondary school in England tried an unusual experiment. For one week, 120 students aged 14 and 15 agreed to leave their smartphones at home. They could still use the school computers for lessons, and parents could call the school office in an emergency.

On the first day, many students felt lost. "I kept putting my hand in my pocket to check my phone," said Amelia, 15. "It felt like a part of my body was missing." Some students were worried that they would miss important messages from friends, and a few said they felt bored during the breaks.

By the third day, things started to change. Students began talking to each other more at lunchtime, and the school library was busier than usual. Teachers noticed that students were paying more attention in class. Several students also said they were sleeping better, because they weren't looking at a screen late at night.

At the end of the week, the students filled in a questionnaire. 70% said the week was difficult at first, but 64% said they felt less stressed by the end. However, only 20% said they wanted to continue without a phone. "I enjoyed it, but I need my phone to organise my football training," explained Josh, 14. The head teacher now plans to repeat the experiment every year, and the school has decided that phones must be switched off during lessons.`,
    qs: [
      Q("How long did the experiment last?", ["One week", "One day", "One month", "Three days"], "For one week.", ["Not in the text.", "Not in the text.", "Things changed by the third day, but it lasted a week."]),
      Q("What could parents do in an emergency?", ["Call the school office", "Send their child a message", "Visit the classroom", "Email the students"], "Parents could call the school office.", ["Students had no phones.", "Not in the text.", "Not in the text."]),
      Q("How did Amelia feel on the first day?", ["As if part of her body was missing", "Very relaxed", "Happy and free", "Angry with her teachers"], "It felt like a part of my body was missing.", ["She felt lost.", "She felt lost.", "Not in the text."]),
      Q("What happened by the third day?", ["Students talked more at lunchtime", "Students stopped going to the library", "Students slept less", "Teachers gave more homework"], "Students began talking to each other more.", ["The library was busier.", "They slept better.", "Not in the text."]),
      Q("Why did some students sleep better?", ["They weren't looking at screens late at night", "They went to bed early to do homework", "The school started later", "They were tired from sport"], "Because they weren't looking at a screen late at night.", ["Not in the text.", "Not in the text.", "Not in the text."]),
      Q("Why does Josh need his phone?", ["To organise his football training", "To play games", "To talk to Amelia", "To do his homework"], "To organise my football training.", ["Not what he says.", "Not what he says.", "Not what he says."]),
      TF("The students were 14 and 15 years old.", true, "120 students aged 14 and 15."),
      TF("Students couldn't use any computers during the week.", false, "They could still use the school computers for lessons."),
      TF("Teachers noticed that students paid more attention in class.", true, "students were paying more attention in class."),
      TF("Most students wanted to continue without a phone.", false, "only 20% wanted to continue."),
      TF("The head teacher plans to do the experiment again.", true, "plans to repeat the experiment every year."),
    ],
  },
  {
    book: "Reading", title: "The Great Barrier Reef", task: "Read the text. Choose the correct answer, then decide if the sentences are true or false.",
    reading: `The Great Barrier Reef, off the north-east coast of Australia, is the largest coral reef system in the world. It is more than 2,300 kilometres long and can even be seen from space. The reef is home to thousands of kinds of animals, including about 1,500 types of fish, sea turtles, sharks and dolphins.

Coral may look like colourful rocks or plants, but it is actually made of tiny animals. These animals live together with very small plants called algae, which give the coral its bright colours and most of its food. Coral grows very slowly, only a few centimetres a year.

Today the reef is in danger. When the sea becomes too warm, the coral pushes out the algae and turns white. This is called coral bleaching. If the water doesn't cool down, the coral can die. In the last few years there have been several serious bleaching events because of climate change. Pollution from farms and too much fishing are also problems.

Scientists and the Australian government are working to protect the reef. Some areas are closed to fishing, and farmers are trying to use fewer chemicals. Researchers are even growing baby corals and planting them on damaged parts of the reef. Tourists can help too: they should never touch the coral, and they should use sun cream that is safe for the ocean.`,
    qs: [
      Q("Where is the Great Barrier Reef?", ["Off the coast of Australia", "Near Japan", "In the Atlantic Ocean", "In the Mediterranean Sea"], "Off the north-east coast of Australia.", ["Not in the text.", "Not in the text.", "Not in the text."]),
      Q("What is coral made of?", ["Tiny animals", "Colourful rocks", "Only plants", "Sand"], "It is actually made of tiny animals.", ["It looks like rocks, but it isn't.", "It lives with algae, but it is animals.", "Not in the text."]),
      Q("What do the algae give the coral?", ["Colour and most of its food", "Its hard shape", "Protection from tourists", "Warm water"], "Bright colours and most of its food.", ["Not in the text.", "Not in the text.", "Warm water is the problem."]),
      Q("What is coral bleaching?", ["Coral turning white because the sea is too warm", "Tourists cleaning the coral", "Coral growing very fast", "Fish eating the coral"], "The coral pushes out the algae and turns white.", ["Not in the text.", "Coral grows slowly.", "Not in the text."]),
      Q("Which problem is NOT in the text?", ["Too many sharks", "Climate change", "Pollution from farms", "Too much fishing"], "Sharks are only mentioned as animals that live there.", ["Climate change is mentioned.", "Farm pollution is mentioned.", "Too much fishing is mentioned."]),
      Q("How are researchers helping?", ["They grow baby corals and plant them", "They paint the coral", "They move the reef", "They catch more fish"], "Growing baby corals and planting them on damaged parts.", ["Not in the text.", "Not in the text.", "Too much fishing is a problem."]),
      TF("The reef can be seen from space.", true, "can even be seen from space."),
      TF("Coral grows very quickly.", false, "Coral grows very slowly."),
      TF("If the water stays too warm, the coral can die.", true, "If the water doesn't cool down, the coral can die."),
      TF("All parts of the reef are closed to fishing.", false, "Some areas are closed to fishing."),
      TF("Tourists should not touch the coral.", true, "they should never touch the coral."),
    ],
  }]);

  add("Listening", [
  {
    book: "Listening", title: "A job interview", task: "Press Play and listen. Choose the correct answer.",
    listen: `Manager: Good morning, Selin. Thanks for coming. Please sit down.
Selin: Thank you. Nice to meet you.
Manager: So, you'd like to work in our café this summer. Why are you interested in this job?
Selin: Well, I love meeting new people, and I want to improve my English. A lot of tourists come here.
Manager: That's true. Have you ever worked in a café before?
Selin: Not in a café, but last summer I worked in my uncle's shop for two months. I helped customers and used the cash register.
Manager: Great. The job is from Tuesday to Saturday, from eight to two. Is that OK for you?
Selin: Yes, that's fine. I have an English course on Mondays, so it's perfect.
Manager: We pay ninety lira an hour, and you can have a free lunch every day.
Selin: That sounds great. When would I start?
Manager: On the first of July. You'll have to wear a black T-shirt, and we'll give you an apron.
Selin: No problem. Thank you very much!
Manager: Thank you. We'll call you on Friday with our decision.`,
    qs: [
      Q("Why does Selin want the job?", ["She loves meeting people and wants to improve her English", "She needs money for a car", "Her uncle works there"], "I love meeting new people, and I want to improve my English.", ["She doesn't say this.", "She worked in her uncle's shop, not this café."]),
      Q("Where did she work last summer?", ["In her uncle's shop", "In a café", "In a hotel"], "Last summer I worked in my uncle's shop.", ["Not in a café, she says.", "Not mentioned."]),
      Q("Which days is the job?", ["Tuesday to Saturday", "Monday to Friday", "Every day"], "From Tuesday to Saturday.", ["Listen again: Tuesday to Saturday.", "Listen again: Tuesday to Saturday."]),
      Q("Why are Mondays good for her?", ["She has an English course", "She works in the shop", "She plays football"], "I have an English course on Mondays.", ["Not mentioned.", "Not mentioned."]),
      Q("What will she get every day?", ["A free lunch", "A free T-shirt", "A free coffee"], "You can have a free lunch every day.", ["She has to wear her own black T-shirt; they give her an apron.", "Not mentioned."]),
      Q("When will the manager call her?", ["On Friday", "On the first of July", "On Monday"], "We'll call you on Friday.", ["That's when she would start.", "Not mentioned."]),
    ],
  },
  {
    book: "Listening", title: "The news and the weather", task: "Press Play and listen. Decide if the sentences are true or false.",
    listen: `Presenter: Good evening. Here is the news. Heavy rain has caused floods in the north of the country. More than two hundred families had to leave their homes last night, but nobody was hurt. Schools in the area will be closed tomorrow.
Presenter: In other news, a new science museum opened in the city centre today. Entry is free for children under twelve, and the museum is open every day except Monday.
Presenter: And finally, the weather. Tomorrow will be cloudy in the morning, with more rain in the north. In the south it will be sunny and warm, with temperatures up to twenty-six degrees. The weekend will be dry everywhere.`,
    qs: [
      TF("The floods were caused by heavy rain.", true, "Heavy rain has caused floods."),
      TF("Some people were hurt in the floods.", false, "nobody was hurt."),
      TF("Schools in the north will be open tomorrow.", false, "Schools in the area will be closed tomorrow."),
      TF("Children under twelve don't have to pay at the museum.", true, "Entry is free for children under twelve."),
      TF("The museum is closed on Mondays.", true, "open every day except Monday."),
      TF("It will rain everywhere at the weekend.", false, "The weekend will be dry everywhere."),
    ],
  }]);
})();
