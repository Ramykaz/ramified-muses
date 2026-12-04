/* Timeless B1, Unit 8 practice (book pages 120–125: 8A, 8B, 8C, 8D, Test Yourself 7 and 8), in book order, asked the way the book asks.
   ask: "type" = the book gives no choices, so the student writes (the teacher can show the choices);
   bank = the book's word box; kw = key words that must be in a longer answer ("a|b" = either);
   why = why the answer is right; w = why each wrong choice is wrong; revise = a short lesson after the part.
   Left out (open answers): ranking stress, writing advice, finishing if clauses, the word search, writing sentences,
   ordering the presentation stages and "complete in your own words". */
(() => {
  // a question with choices: o[0] is the answer
  const Q = (q, o, why, w, more) => Object.assign({ q, a: o[0], o, why, w }, more || {});
  const NONE = ["-", "x", "nothing", "no preposition", "none", "0", "—"];

  const PIC = { A: "A: blowing a bubble with bubble gum", B: "B: smelling purple flowers", C: "C: an older lady smiling", D: "D: a man walking by the sea" };
  const pic = (word, k, why, also) => {
    const o = [PIC[k], ...Object.keys(PIC).filter(x => x !== k).map(x => PIC[x])];
    const w = {}; o.slice(1).forEach(x => { w[x] = also && also[x[0]] ? `This also works: ${also[x[0]]}` : "Look again: " + why; });
    return { q: word, a: PIC[k], o: Object.values(PIC), why, w, alt: also ? Object.keys(also).map(x => PIC[x]) : undefined };
  };
  const ROLE = { a: "a. Introduction", b: "b. Main body", c: "c. Linking slides", d: "d. Conclusion" };
  const stage = (q, k, why) => ({ q, a: ROLE[k], o: Object.values(ROLE), why, w: Object.fromEntries(Object.entries(ROLE).filter(([x]) => x !== k).map(([x, v]) => [v, { a: "The introduction says hello and what is coming.", b: "The main body explains slides, diagrams and facts.", c: "Linking phrases move you from one part to the next.", d: "The conclusion sums up and shows what you proved." }[x]])) });
  const tfn = (q, a, why) => {
    const W = { True: "The text says this.", False: "The text says the opposite.", "Not in text": "The text doesn't talk about this." };
    return { q, a, o: ["True", "False", "Not in text"], why, w: Object.fromEntries(["True", "False", "Not in text"].filter(x => x !== a).map(x => [x, x === "True" ? "The text doesn't say this." : x === "False" ? "The text doesn't say the opposite either." : "It is in the text: " + why])) };
  };

  window.PRACTICE = {
    key: "u8practice",
    noMode: true,
    title: "Unit 8 Practice",
    sub: "Book pages 120–125",
    eyebrow: "Unit 8 · Practice makes perfect!",
    heading: ["Unit 8, ", "step by step", ""],
    lede: "Every exercise from 8A, 8B, 8C and 8D, plus Test Yourself 7 and 8, asked the way the book asks it: second conditionals, stress and relaxing, money, borrow and lend, presentations, passive questions and the glossaries. Where the book gives no choices, you write the answer (the teacher can show the choices). After each answer you see why, and the grammar parts end with a short revision lesson.",
    sections: [

      /* ================= 8A ================= */
      {
        book: "8A", title: "Type 2 conditionals", ask: "type",
        task: "Read the situations and make type 2 conditional sentences. Example: Jane: I am not on a diet, so I can eat everything. → If I were on a diet, I couldn't eat much of anything. Write the verb for the gap.",
        revise: {
          title: "Revision: the second conditional",
          html: "<p>We use it for <b>unreal or imaginary</b> situations now: the opposite of the real situation.</p><ul><li><b>If + past simple, would / could + base verb</b>. <i>If I <b>had</b> a house, I <b>wouldn't spend</b> so much on rent.</i></li><li>Real: <i>I don't have a house.</i> → Unreal: <i>If I <b>had</b> a house…</i> (positive and negative swap)</li><li><b>be</b>: <i>If I <b>were</b> / If he <b>were</b></i> (was is also used in everyday English).</li><li><b>could</b> = would be able to: <i>If I lived in a bigger house, I <b>could</b> invite my friends.</i></li></ul><p><span style=\"color:#9b2c2c\">Wrong:</span> <i>If I would have a house…</i> No <b>would</b> in the if part.</p>"
        },
        qs: [
          Q("Mary: I don't have a house, so I spend a lot of money for rent.\nIf I ___ (have) a house, I (not spend) so much money for rent.", ["had", "have", "would have"], "Unreal now → if + past simple: had.", { have: "Present makes it a real (type 1) condition; type 2 needs the past: had.", "would have": "No would in the if part." }),
          Q("Mary: I don't have a house, so I spend a lot of money for rent.\nIf I had a house, I ___ (not spend) so much money for rent.", ["wouldn't spend", "won't spend", "didn't spend"], "Result → would + base verb: wouldn't spend.", { "won't spend": "won't is type 1 (real future); this is unreal: wouldn't.", "didn't spend": "The result part needs would: wouldn't spend." }, { alt: ["would not spend"] }),
          Q("Mary: I don't have a washing machine, so I wash my clothes by hand.\nIf I ___ (have) a washing machine, I (wash) my clothes by hand.", ["had", "have", "would have"], "Unreal now → had.", { have: "Type 2 needs the past: had.", "would have": "No would after if." }),
          Q("Mary: I don't have a washing machine, so I wash my clothes by hand.\nIf I had a washing machine, I ___ (wash) my clothes by hand.", ["wouldn't wash", "would wash", "won't wash"], "Real: she washes by hand → unreal: she wouldn't wash by hand.", { "would wash": "With a machine she would NOT wash by hand.", "won't wash": "won't is type 1; this is unreal: wouldn't." }, { alt: ["would not wash"] }),
          Q("Jane: I live in a small house, so I can't invite my friends over to visit.\nIf I ___ (live) in a bigger house, I (invite) my friends.", ["lived", "live", "would live"], "Unreal → past simple: lived.", { live: "Type 2 needs the past: lived.", "would live": "No would after if." }),
          Q("Jane: I live in a small house, so I can't invite my friends over to visit.\nIf I lived in a bigger house, I ___ (invite) my friends.", ["could invite", "can invite", "will invite"], "can't → could (would be able to). would invite is also right.", { "can invite": "Type 2 result: could, not can.", "will invite": "will is type 1; this is unreal." }, { alt: ["would invite"] }),
          Q("Jane: My little brother is very messy, and he never tidies his room. I am the one who always tidies his room.\nIf my brother ___ (not / be) so messy, I (not / be) the one who tidies his room.", ["weren't", "isn't", "wouldn't be"], "Unreal → past of be: weren't (wasn't is also used).", { "isn't": "Type 2 needs the past: weren't / wasn't.", "wouldn't be": "No would after if." }, { alt: ["wasn't", "were not", "was not"] }),
          Q("Jane: My little brother is very messy…\nIf my brother weren't so messy, I ___ (not / be) the one who tidies his room.", ["wouldn't be", "won't be", "weren't"], "Result → would not + be.", { "won't be": "won't is type 1.", "weren't": "The result part needs would: wouldn't be." }, { alt: ["would not be"] }),
          Q("Marilyn: I want to live with my friend, but my parents won't let me, so I live with them.\nIf my parents ___ (let) me, I (live) with my friend.", ["let", "would let", "lets"], "let – let – let: the past simple is also let. If my parents let me…", { "would let": "No would after if.", lets: "parents is plural, and it needs the past: let." }),
          Q("Marilyn: I want to live with my friend…\nIf my parents let me, I ___ (live) with my friend.", ["would live", "will live", "lived"], "Result → would + base verb: would live.", { "will live": "will is type 1.", lived: "The result part needs would." }, { alt: ["could live"] }),
          Q("Stephen: I never do the housework, so my flatmate always gets angry with me.\nIf I ___ (do) the housework, my flatmate (not / get) angry with me.", ["did", "do", "would do"], "Unreal → past simple: did.", { do: "Type 2 needs the past: did.", "would do": "No would after if." }),
          Q("Stephen: I never do the housework…\nIf I did the housework, my flatmate ___ (not / get) angry with me.", ["wouldn't get", "won't get", "didn't get"], "Result → wouldn't get.", { "won't get": "won't is type 1.", "didn't get": "The result needs would." }, { alt: ["would not get"] }),
          Q("Stephen: We can never watch football matches together because my brother hates football.\nIf my brother ___ (not / hate) football, we (watch) the matches together.", ["didn't hate", "doesn't hate", "wouldn't hate"], "Unreal → past simple negative: didn't hate.", { "doesn't hate": "Type 2 needs the past: didn't hate.", "wouldn't hate": "No would after if." }, { alt: ["did not hate"] }),
          Q("Stephen: We can never watch football matches together…\nIf my brother didn't hate football, we ___ (watch) the matches together.", ["could watch", "can watch", "will watch"], "can never → could (would be able to). would watch is also right.", { "can watch": "Type 2 result: could.", "will watch": "will is type 1." }, { alt: ["would watch"] }),
        ]
      },

      /* ================= 8B ================= */
      {
        book: "8B", title: "Words and pictures", ask: "choose", fixed: true,
        task: "Match the words with the pictures. Some words can be used with more than one picture. (A: bubble gum · B: smelling flowers · C: a smiling lady · D: walking by the sea)",
        qs: [
          pic("smile", "C", "The lady in picture C is smiling."),
          pic("smell", "B", "In picture B she smells the flowers."),
          pic("taste", "A", "You taste bubble gum (picture A)."),
          pic("walk", "D", "The man in picture D is walking by the sea."),
          pic("breathe", "D", "Breathing the fresh sea air (picture D).", { B: "she breathes in the smell of the flowers." }),
          pic("sniff", "B", "To sniff = to smell quickly, like the woman with the flowers."),
          pic("active", "D", "Walking is being active (picture D)."),
          pic("nature", "D", "The sea and the beach are nature (picture D).", { B: "flowers are nature too." }),
          pic("bubble", "A", "Picture A: a bubble of bubble gum."),
        ]
      },
      {
        book: "8B", title: "Reading: match the photos", ask: "choose", fixed: true,
        task: "Match the photographs to the texts.",
        qs: [
          { text: "You're in a natural setting, and you're usually doing something active, like walking or hiking. Even a few minutes can make a difference to how you feel.", q: "Which photo?", o: Object.values(PIC), a: PIC.D, why: "Natural setting + walking → the man walking by the sea.", w: { [PIC.A]: "Picture A goes with chewing gum.", [PIC.B]: "Picture B goes with smelling flowers.", [PIC.C]: "Picture C goes with smiling." } },
          { text: "Some researchers think the rhythmic act of chewing may improve blood flow to your brain while others believe the smell and taste of bubble gum make you relax.", q: "Which photo?", o: Object.values(PIC), a: PIC.A, why: "Chewing and bubble gum → picture A.", w: { [PIC.B]: "Picture B goes with smelling flowers.", [PIC.C]: "Picture C goes with smiling.", [PIC.D]: "Picture D goes with walking in nature." } },
          { text: "A smile is formed by the muscles around your eyes as well as your mouth – it reduces your body's stress responses, even if you don't feel happy. It also helps lower heart rates faster once your stressful situation ends.", q: "Which photo?", o: Object.values(PIC), a: PIC.C, why: "A smile → the smiling lady.", w: { [PIC.A]: "Picture A goes with chewing gum.", [PIC.B]: "Picture B goes with smelling flowers.", [PIC.D]: "Picture D goes with walking in nature." } },
          { text: "Smelling certain flowers may be soothing. In one study, nurses who pinned small tubes of scented oil to their clothes felt their stress ease while nurses who didn't felt more stressed.", q: "Which photo?", o: Object.values(PIC), a: PIC.B, why: "Smelling flowers → picture B.", w: { [PIC.A]: "Picture A goes with chewing gum.", [PIC.C]: "Picture C goes with smiling.", [PIC.D]: "Picture D goes with walking in nature." } },
        ]
      },
      {
        book: "8B", title: "True, False or Not in text", ask: "choose", fixed: true,
        task: "Answer T or F or N (not in text).",
        reading: "1. You're in a natural setting, and you're usually doing something active, like walking or hiking. Even a few minutes can make a difference to how you feel.\n\n2. Some researchers think the rhythmic act of chewing may improve blood flow to your brain while others believe the smell and taste of bubble gum make you relax.\n\n3. A smile is formed by the muscles around your eyes as well as your mouth – it reduces your body's stress responses, even if you don't feel happy. It also helps lower heart rates faster once your stressful situation ends.\n\n4. Smelling certain flowers may be soothing. In one study, nurses who pinned small tubes of scented oil to their clothes felt their stress ease while nurses who didn't felt more stressed.",
        qs: [
          tfn("The rhythm of music helps you feel relaxed.", "Not in text", "Text 2 talks about the rhythm of chewing, not music."),
          tfn("The taste of bubble gum is relaxing.", "True", "Text 2: others believe the smell and taste of bubble gum make you relax."),
          tfn("Cycling in the countryside is a great way to relax.", "Not in text", "Text 1 says walking or hiking; cycling is not mentioned."),
          tfn("Walking outside a few minutes everyday will help you relax.", "True", "Text 1: even a few minutes (walking in nature) can make a difference."),
          tfn("Making exercise in the gym helps you relax.", "Not in text", "Text 1 is about a natural setting; the gym is not mentioned."),
          tfn("Even if you don't feel happy, smiling will help you relax.", "True", "Text 3: it reduces your body's stress responses, even if you don't feel happy."),
          tfn("Growing lots of lavender in the garden is relaxing.", "Not in text", "Text 4 is about smelling flowers, not growing them."),
          tfn("Sending 'smileys' to friends is a great way to feel relaxed.", "Not in text", "Text 3 is about real smiles; smileys are not mentioned."),
        ]
      },

      /* ================= 8C ================= */
      {
        book: "8C", title: "Vocabulary: match 1–6 and a–f", ask: "choose", fixed: true,
        task: "Match 1–6 and a–f to make sentences.",
        qs: (() => {
          const E = ["a) just a fifty dollar note.", "b) so I put a cheque in an envelope.", "c) so we had to pay in cash.", "d) so now we live off our pensions.", "e) just a few coins in my pocket.", "f) we had to get a huge mortgage."];
          const why = { a: "a fifty dollar note is a big note: the speaker has no change (small money).", b: "Not cash by post, so a cheque in an envelope.", c: "No credit cards, so pay in cash.", d: "Retired people live off their pensions.", e: "Not much money: just a few coins.", f: "High prices, so a huge mortgage (a loan for a house)." };
          const m = [["The hotel didn't accept credit cards", "c"], ["I haven't got much money with me", "e"], ["I'm sorry I don't have any change", "a"], ["House prices are so high in İstanbul", "f"], ["We both retired a couple of years ago", "d"], ["I didn't want to send cash through post", "b"]];
          return m.map(([q, k]) => { const a = E.find(x => x[0] === k); return { q: q + " …", o: E, a, why: why[k], w: Object.fromEntries(E.filter(x => x !== a).map(x => [x, why[x[0]].replace(/^/, "That goes with another sentence: ")])) }; });
        })()
      },
      {
        book: "8C", title: "Borrow and lend", ask: "type",
        task: "Complete the text with the correct form of \"borrow\" or \"lend\". Write the verb for each gap.",
        bank: ["borrow", "lend"], bankTitle: "Use the correct form of",
        passage: "Credit unions are organisations that {1} small amounts of money to people in the local community. If people want to {2} money from a credit union, they have to become a member. Unlike a bank, a credit union is owned by its members.\n\nLibraries {3} millions of books to people every year. Usually, people can {4} a fixed number of books at a time and they have to return them within a certain period of time. One sign of a writer's popularity is how many people {5} his/her books. In 2008, the most popular writer in the UK was James Patterson. UK libraries {6} more than 1.5m of his books. In the US in the same year, people {7} a novel called the Memory Keeper's Daughter by Kim Edwards more often than any other book.",
        revise: {
          title: "Revision: borrow or lend?",
          html: "<ul><li><b>lend</b> = give for a short time: <i>The bank <b>lends</b> money <b>to</b> people.</i> (lend – lent – lent)</li><li><b>borrow</b> = take for a short time: <i>People <b>borrow</b> money <b>from</b> the bank.</i> (borrow – borrowed – borrowed)</li><li>Easy check: <b>lend … to</b>, <b>borrow … from</b>. <i>Can you <b>lend</b> me your pen? Can I <b>borrow</b> your pen?</i></li></ul><p><span style=\"color:#9b2c2c\">Wrong:</span> <i>Can you borrow me your pen?</i></p>"
        },
        qs: [
          { n: 1, a: "lend", why: "Credit unions give money (to people) → lend.", o: ["lend", "borrow", "lent"], w: { borrow: "The credit union gives the money: lend.", lent: "It's a general fact now: present, lend." } },
          { n: 2, a: "borrow", why: "People take money from a credit union → borrow (want to + base verb).", o: ["borrow", "lend", "borrowed"], w: { lend: "People take money from it: borrow.", borrowed: "After want to: the base verb, borrow." } },
          { n: 3, a: "lend", why: "Libraries give books to people → lend (a general fact).", o: ["lend", "borrow", "lends"], w: { borrow: "Libraries give the books: lend.", lends: "Libraries is plural: lend." } },
          { n: 4, a: "borrow", why: "People take books from the library → borrow (can + base verb).", o: ["borrow", "lend", "borrows"], w: { lend: "People take the books: borrow.", borrows: "After can: the base verb." } },
          { n: 5, a: "borrow", why: "How many people take his/her books → borrow.", o: ["borrow", "lend", "lends"], w: { lend: "People take the books: borrow.", lends: "people is plural, and they take: borrow." } },
          { n: 6, a: "lent", why: "In 2008 (past), libraries gave books → lent.", o: ["lent", "lended", "borrowed"], w: { lended: "lend is irregular: lend – lent – lent.", borrowed: "Libraries give the books: lent." } },
          { n: 7, a: "borrowed", why: "In the same year (past), people took the novel → borrowed.", o: ["borrowed", "lent", "borrow"], w: { lent: "People took it from libraries: borrowed.", borrow: "In the same year (2008) → past: borrowed." } },
        ]
      },
      {
        book: "8C", title: "Money verb phrases", ask: "type",
        task: "Complete the sentences with the words below. You can use the words more than once.",
        bank: ["earn", "owe", "pay", "spend", "take"],
        qs: [
          { q: "To buy a new car, many people have to ___ out a loan from the bank.", a: "take", why: "take out a loan = borrow money from a bank." },
          { q: "Customers have to ___ their bills by the end of next month.", a: "pay", why: "pay your bills." },
          { q: "In most countries, women still don't ___ as much money as men.", a: "earn", why: "earn money = get money for your work." },
          { q: "When many students leave university, they ___ a lot of money to the bank.", a: "owe", why: "owe money to someone = you must pay it back." },
          { q: "A lot of families ___ most of their money on food and bills.", a: "spend", why: "spend money on something." },
          { q: "Most shop workers only ___ the minimum wage.", a: "earn", why: "earn the minimum wage = get the lowest legal pay." },
          { q: "Most people have to ___ out a big mortgage for their first home.", a: "take", why: "take out a mortgage = borrow money to buy a house." },
          { q: "How much would you ___ for a pair of sunglasses?", a: "pay", why: "pay (money) for something." },
        ]
      },
      {
        book: "8C", title: "What you can do with money: prepositions", ask: "type",
        task: "Complete with a preposition where necessary. If no preposition is needed, write \"-\".",
        revise: {
          title: "Revision: pay + preposition",
          html: "<ul><li><b>pay for</b> something: <i>Peter paid <b>for</b> the meal.</i></li><li><b>pay</b> + money + <b>for</b> something: <i>I paid 50 dollars <b>for</b> that sweater.</i> (no preposition before the money)</li><li><b>pay</b> + a person (no preposition): <i>Did you pay the waiter?</i></li><li><b>pay</b> someone <b>back</b> = return borrowed money: <i>When can you pay me <b>back</b>?</i></li><li><b>pay in cash</b>, <b>pay by cheque</b> / <b>by card</b>.</li></ul>"
        },
        qs: [
          Q("Peter paid ___ the meal last night.", ["for", "-", "to"], "pay for something.", { "-": "You need for: paid for the meal.", to: "We pay for things, not to things." }),
          Q("When can you pay me ___ the money I lent you?", ["back", "-", "for"], "pay someone back = give back borrowed money.", { "-": "Borrowed money → pay me back.", for: "pay for is for buying things." }),
          Q("Would you like to pay ___ cash or (by) cheque?", ["in", "by", "with"], "pay in cash.", { by: "We say by cheque / by card, but in cash.", with: "We say in cash." }),
          Q("Would you like to pay in cash or ___ cheque?", ["by", "in", "with"], "pay by cheque.", { in: "We say in cash, but by cheque.", with: "We say by cheque." }),
          Q("I paid ___ 50 dollars (for) that sweater.", ["-", "for", "with"], "No preposition before the amount: I paid 50 dollars.", { for: "for goes before the thing: …50 dollars for that sweater.", with: "No preposition before the money." }, { alt: NONE }),
          Q("I paid 50 dollars ___ that sweater.", ["for", "-", "on"], "pay (money) for something.", { "-": "You need for before the thing you buy.", on: "spend money on; pay money for." }),
          Q("Did you pay ___ the waiter?", ["-", "to", "for"], "pay + a person: no preposition. Did you pay the waiter?", { to: "No preposition before the person.", for: "pay for = for the thing, not the person." }, { alt: NONE }),
        ].map(q => { if (q.a === "-") q.alt = NONE; return q; })
      },
      {
        book: "8C", title: "Match the texts with the cartoons", ask: "choose", fixed: true,
        task: "Match the texts with the cartoons.",
        qs: (() => {
          const C = ["The cartoon with a man in an office and a REPORT", "The cartoon with a man dreaming of a rich life", "The cartoon with street musicians and an open case"];
          const why = ["The boss reads the report on the financial crisis.", "The man is dreaming about the lottery money.", "Street musicians play for money, with an open case for coins."];
          const m = [["If I won the lottery, I would go on living as I always did.", 1], ["Need money for lessons", 2], ["So it's taken you six months to finally finish the report on our financial crisis and your solution is: 'we need to make more money!'", 0]];
          return m.map(([q, k]) => ({ q, o: C, a: C[k], why: why[k], w: Object.fromEntries(C.filter((_, i) => i !== k).map(x => [x, "That cartoon goes with another text: " + why[C.indexOf(x)]])) }));
        })()
      },

      /* ================= 8D ================= */
      {
        book: "8D", title: "The do's and don'ts of presentations", ask: "choose", fixed: true,
        task: "Check the do's and don'ts! Decide whether the statements are True or False. (The correction is shown after you answer.)",
        qs: [
          { q: "Talk in a very loud voice so that everybody can understand you.", o: ["True", "False"], a: "False", why: "Correct: Speak clearly and loudly enough for everybody to hear you, but don't shout.", w: { True: "Too loud is like shouting. Speak clearly instead." } },
          { q: "Keep eye contact with one person during your presentation.", o: ["True", "False"], a: "False", why: "Correct: Keep eye contact with the whole audience, not just one person.", w: { True: "Look at everybody, not one person." } },
          { q: "Move about a lot, swing your arms and walk across the room.", o: ["True", "False"], a: "False", why: "Correct: Stand still and calm; use your hands a little to help you explain.", w: { True: "Too much movement distracts the audience." } },
          { q: "You should start with your back to the audience, then slowly turn around.", o: ["True", "False"], a: "False", why: "Correct: Face the audience from the start and smile.", w: { True: "Always face your audience." } },
          { q: "It doesn't matter if the audience know the topic. They have to listen to you. They are not going anywhere.", o: ["True", "False"], a: "False", why: "Correct: Think about what the audience already knows and what they want to know.", w: { True: "A good presentation is planned for its audience." } },
          { q: "Use some words related to presentations from your own language, explaining what they mean in English.", o: ["True", "False"], a: "False", why: "Correct: Use English words related to presentations, and explain difficult words simply in English.", w: { True: "The presentation should be in English." } },
        ]
      },
      {
        book: "8D", title: "Stages of a presentation", ask: "choose", fixed: true,
        task: "Match the sentences with the different stages of the presentation: a. Introduction (Good morning everybody and welcome), b. Main body, c. Linking slides, d. Conclusion.",
        revise: {
          title: "Revision: useful presentation language",
          html: "<ul><li><b>Introduction</b>: <i>Hi everyone! Let's make a start. · By the end of the presentation, you will know… · I will be happy to answer any questions after I finish.</i></li><li><b>Main body</b>: <i>In this slide, you can see… · This diagram represents…</i></li><li><b>Linking</b>: <i>Now, I'm moving on to the next part of my presentation. · In the second section of my presentation…</i></li><li><b>Conclusion</b>: <i>To summarise… · From what I've shown, it should be obvious… · I think this proves that… · Thank you very much.</i></li></ul>"
        },
        qs: [
          stage("Now, I'm moving on to the next part of my presentation.", "c", "moving on to the next part = linking one part to the next."),
          stage("By the end of the presentation, you will know the answer.", "a", "Telling the audience what is coming = introduction."),
          stage("I will be happy to answer any questions after I finish.", "a", "Telling the audience the plan for questions = introduction."),
          stage("This diagram represents ….", "b", "Explaining a diagram = main body."),
          stage("From what I've shown, it should be obvious ….", "d", "Looking back at what you showed = conclusion."),
          stage("I think this proves that ….", "d", "Your final point = conclusion."),
          stage("To summarise ….", "d", "summarise = the conclusion."),
          stage("In this slide, you can see ….", "b", "Explaining a slide = main body."),
          stage("Hi everyone! Let's make a start ….", "a", "Starting the talk = introduction."),
        ]
      },
      {
        book: "8D", title: "Word order", ask: "type",
        task: "Rewrite the sentences in the correct order. Write the sentence.",
        qs: [
          Q("you / any / end / questions / ask / at / me / the / have / if / please", ["If you have any questions, please ask me at the end.", "If you have any questions, please ask the end at me.", "Please ask me any questions if you have at the end."], "If + you have any questions, + please ask me at the end.", { "If you have any questions, please ask the end at me.": "ask me at the end.", "Please ask me any questions if you have at the end.": "if you have needs its object: If you have any questions…" }, { alt: ["Please ask me at the end if you have any questions.", "If you have any questions, ask me at the end, please."] }),
          Q("the / of / section / presentation / in / second / my", ["In the second section of my presentation", "In my second section of the presentation", "The second section in of my presentation"], "In + the second section + of my presentation.", { "In my second section of the presentation": "It's the second section of MY presentation.", "The second section in of my presentation": "in goes first: In the second section…" }, { alt: ["In the second section of my presentation,", "In the second section of my presentation…"] }),
          Q("very / thank / see / much / you / week / next / you", ["Thank you very much, see you next week.", "Thank you much very, see you next week.", "See you very much, thank you next week."], "Thank you very much + see you next week.", { "Thank you much very, see you next week.": "very much, not much very.", "See you very much, thank you next week.": "Thank you very much; see you next week." }, { alt: ["Thank you very much. See you next week.", "Thank you very much! See you next week."] }),
        ]
      },

      /* ================= Test Yourself 7 ================= */
      {
        book: "Test 7", title: "Passive questions", ask: "type",
        task: "Complete the questions using the verb in brackets in the passive. Write the whole question.",
        revise: {
          title: "Revision: passive questions",
          html: "<p><b>Question word + is / are / was / were + subject + V3?</b></p><ul><li>Past: <i>When <b>was</b> America <b>discovered</b>?</i></li><li>Present (facts): <i>Where <b>are</b> rubles <b>used</b>? When <b>is</b> Halloween <b>celebrated</b>?</i></li><li>Present perfect: <i>How many novels <b>have been written</b>?</i></li><li>Singular subject → is / was; plural → are / were: <i>were the Olympic Games held</i>.</li></ul>"
        },
        qs: [
          Q("When ___ America ___ (discover)?", ["When was America discovered?", "When is America discovered?", "When did America discovered?"], "A past event → was + V3.", { "When is America discovered?": "It happened in 1492: was.", "When did America discovered?": "Passive questions use was, not did." }, { kw: ["when was america discovered"] }),
          Q("In what year ___ the Olympic Games ___ (hold) in London?", ["In what year were the Olympic Games held in London?", "In what year was the Olympic Games held in London?", "In what year were the Olympic Games hold in London?"], "Games is plural, past → were held (hold – held – held).", { "In what year was the Olympic Games held in London?": "the Olympic Games is plural: were.", "In what year were the Olympic Games hold in London?": "hold – held – held: were held." }, { kw: ["in what year were the olympic games held"] }),
          Q("Where ___ Coca-Cola ___ (invent)?", ["Where was Coca-Cola invented?", "Where is Coca-Cola invented?", "Where did Coca-Cola invented?"], "Past → was invented.", { "Where is Coca-Cola invented?": "It was invented in 1886: was.", "Where did Coca-Cola invented?": "Passive: was, not did." }, { kw: ["where was coca cola invented"] }),
          Q("What ___ ___ (consider) the highest mountain in the world?", ["What is considered the highest mountain in the world?", "What considered the highest mountain in the world?", "What is consider the highest mountain in the world?"], "A fact now → is considered.", { "What considered the highest mountain in the world?": "Missing is.", "What is consider the highest mountain in the world?": "Use the V3: considered." }, { kw: ["what is considered the highest mountain"] }),
          Q("Where ___ rubles ___ (use)?", ["Where are rubles used?", "Where is rubles used?", "Where are rubles use?"], "rubles is plural, a fact now → are used.", { "Where is rubles used?": "rubles is plural: are.", "Where are rubles use?": "Use the V3: used." }, { kw: ["where are rubles used|where are roubles used"] }),
          Q("In what country ___ Kiev ___ (locate)?", ["In what country is Kiev located?", "In what country is Kiev locate?", "In what country does Kiev located?"], "A fact now → is located.", { "In what country is Kiev locate?": "Use the V3: located.", "In what country does Kiev located?": "Passive: is, not does." }, { kw: ["in what country is kiev located|in what country is kyiv located"] }),
          Q("In what country ___ Thai ___ (speak) by 92% of the population?", ["In what country is Thai spoken by 92% of the population?", "In what country is Thai spoke by 92% of the population?", "In what country does Thai spoken by 92% of the population?"], "speak – spoke – spoken → is spoken.", { "In what country is Thai spoke by 92% of the population?": "spoke is the past simple; the passive needs spoken.", "In what country does Thai spoken by 92% of the population?": "Passive: is, not does." }, { kw: ["in what country is thai spoken"] }),
          Q("How many Harry Potter novels have ___ (write)?", ["How many Harry Potter novels have been written?", "How many Harry Potter novels have written?", "How many Harry Potter novels have been wrote?"], "Present perfect passive: have been + V3 (written).", { "How many Harry Potter novels have written?": "Novels don't write: have been written.", "How many Harry Potter novels have been wrote?": "write – wrote – written." }, { kw: ["how many harry potter novels have been written|how many harry potter's novels have been written|how many harry potter books have been written"] }),
          Q("When ___ Halloween ___ (celebrate)?", ["When is Halloween celebrated?", "When is Halloween celebrate?", "When does Halloween celebrated?"], "A fact every year → is celebrated.", { "When is Halloween celebrate?": "Use the V3: celebrated.", "When does Halloween celebrated?": "Passive: is, not does." }, { kw: ["when is halloween celebrated"] }),
          Q("What ___ the largest lake in the world ___ (call)?", ["What is the largest lake in the world called?", "What is the largest lake in the world call?", "How is the largest lake in the world called?"], "What is … called? (be called = have the name)", { "What is the largest lake in the world call?": "Use the V3: called.", "How is the largest lake in the world called?": "In English we say What is it called?" }, { kw: ["what is the largest lake in the world called"] }),
        ]
      },
      {
        book: "Test 7", title: "Change to the passive", ask: "type",
        task: "Change the sentences to passive voice. Write the whole sentence.",
        qs: [
          Q("Jane composed a new song last month.", ["A new song was composed by Jane last month.", "A new song is composed by Jane last month.", "A new song was compose by Jane last month."], "Past → was composed by Jane.", { "A new song is composed by Jane last month.": "last month → past: was.", "A new song was compose by Jane last month.": "Use the V3: composed." }, { kw: ["new song was composed", "jane"] }),
          Q("The storm destroyed the house.", ["The house was destroyed by the storm.", "The house destroyed by the storm.", "The house is destroyed by the storm."], "Past → was destroyed by the storm.", { "The house destroyed by the storm.": "Missing was.", "The house is destroyed by the storm.": "destroyed is past: was." }, { kw: ["house was destroyed by the storm"] }),
          Q("People spent a lot of money on the first shopping Saturday.", ["A lot of money was spent on the first shopping Saturday.", "A lot of money were spent on the first shopping Saturday.", "A lot of money was spend on the first shopping Saturday."], "money is uncountable → was spent (spend – spent – spent). \"by people\" is not needed.", { "A lot of money were spent on the first shopping Saturday.": "money is uncountable: was.", "A lot of money was spend on the first shopping Saturday.": "Use the V3: spent." }, { kw: ["a lot of money was spent", "shopping saturday"] }),
          Q("How do you write that word?", ["How is that word written?", "How does that word written?", "How is that word wrote?"], "Present question → How is + subject + V3?", { "How does that word written?": "Passive question: is, not does.", "How is that word wrote?": "write – wrote – written." }, { kw: ["how is that word written"] }),
          Q("She watered the flowers every day.", ["The flowers were watered every day.", "The flowers was watered every day.", "The flowers are watered every day."], "flowers is plural, past → were watered. \"by her\" can be added.", { "The flowers was watered every day.": "flowers is plural: were.", "The flowers are watered every day.": "watered is past: were." }, { kw: ["flowers were watered"] }),
          Q("They always interview the applicants.", ["The applicants are always interviewed.", "The applicants always interviewed.", "The applicants are always interview."], "Present → are always interviewed (always goes after are).", { "The applicants always interviewed.": "Missing are.", "The applicants are always interview.": "Use the V3: interviewed." }, { kw: ["applicants are always interviewed"] }),
        ]
      },
      {
        book: "Test 7", title: "Glossary words", ask: "type",
        task: "Which glossary word is it? Write the word.",
        bank: ["behavior", "build", "creative", "design", "develop", "device", "innovate", "input", "invent"],
        qs: [
          { q: "the way that someone behaves: Anna was sick of her brother's ___ .", a: "behavior", alt: ["behaviour"], why: "behavior (British: behaviour) = the way someone behaves." },
          { q: "to make a building or other large structure by putting its parts together: They're ___ing a new bridge over the river.", a: "build", why: "build = make a building, a bridge…" },
          { q: "involving a lot of imagination and new ideas: Painting is a ___ process.", a: "creative", why: "creative = full of imagination and new ideas." },
          { q: "the way that something is made so that it works in a certain way or has a certain appearance: The new version of Samsung Galaxy has a completely new ___ .", a: "design", why: "design = how something is made and how it looks." },
          { q: "if people, animals or plants ___, they change or grow as they get older: All children ___ at different rates.", a: "develop", why: "develop = change or grow." },
          { q: "a machine or piece of equipment that does a particular thing: Secure your bike with this simple locking ___ .", a: "device", why: "device = a machine or piece of equipment." },
          { q: "to invent or begin using new ideas, methods, equipment etc: The fashion industry is always desperate to ___ .", a: "innovate", why: "innovate = start using new ideas." },
          { q: "help in the form of ideas, advice or information, used in a process or in making a decision: ___ from visiting scientists will increase the value of our work.", a: "input", why: "input = ideas, advice or information that help." },
          { q: "to design or create something such as a machine or process that did not exist before: Alfred Nobel ___ed the dynamite.", a: "invent", why: "invent = create something new that did not exist before." },
        ]
      },

      /* ================= Test Yourself 8 ================= */
      {
        book: "Test 8", title: "Type 2 conditionals: match the halves", ask: "choose", fixed: true,
        task: "Match the sentence halves.",
        qs: (() => {
          const H = ["you would get wet.", "you wouldn't be so tired.", "I would go and see her."];
          const why = ["Rain makes you wet.", "Going to bed earlier = less tired.", "Knowing where she lives = you can visit her."];
          return [["If it rained, …", 0], ["If you went to bed earlier, …", 1], ["If I knew where she lived, …", 2]].map(([q, k]) => ({ q, o: H, a: H[k], why: why[k], w: Object.fromEntries(H.filter((_, i) => i !== k).map(x => [x, "That goes with another half: " + why[H.indexOf(x)]])) }));
        })()
      },
      {
        book: "Test 8", title: "Rewrite with the second conditional", ask: "type",
        task: "Rewrite the sentences and use the second conditional. Keep the same meaning. Example: My car is out of order. I won't drive you there. → If my car wasn't out of order, I would drive you there. Write the missing words.",
        qs: [
          Q("I don't know his address. I can't contact him.\nIf I ___ his address, I could contact him.", ["knew", "know", "would know"], "Real: don't know → unreal: knew (past simple).", { know: "Type 2 needs the past: knew.", "would know": "No would after if." }),
          Q("He is ill. He can't go skiing.\nIf he wasn't ill, he ___ skiing.", ["could go", "can go", "would went"], "can't → could go (would go is also right).", { "can go": "Type 2 result: could.", "would went": "would + base verb: would go." }, { alt: ["would go"] }),
          Q("He doesn't like tomatoes. He won't eat the salad.\nIf he ___ tomatoes, he would eat the salad.", ["liked", "likes", "would like"], "Real: doesn't like → unreal: liked.", { likes: "Type 2 needs the past: liked.", "would like": "No would after if." }),
          Q("I travel on my own because I speak English.\nI wouldn't travel on my own if I ___ English.", ["didn't speak", "don't speak", "wouldn't speak"], "Real: I speak → unreal: I didn't speak.", { "don't speak": "Type 2 needs the past: didn't speak.", "wouldn't speak": "No would in the if part." }, { alt: ["did not speak"] }),
        ]
      },
      {
        book: "Test 8", title: "Glossary words", ask: "type",
        task: "Which glossary word is it? Write the word.",
        bank: ["borrow", "deadline", "earn", "exchange", "expert", "income", "lend", "loan", "particularly", "strain"],
        qs: [
          { q: "to receive and use something that belongs to someone else, and promise to give it back later: Can I ___ your calculator?", a: "borrow", why: "borrow = take something and give it back later." },
          { q: "a time by which something must be done: The ___ for entering the competition is tomorrow.", a: "deadline", why: "deadline = the last time you can do something." },
          { q: "to receive money for work that you do: She doesn't ___ much money, but she enjoys the work.", a: "earn", why: "earn = get money for work." },
          { q: "an occasion when you give something to someone and they give you something else: They were given food and shelter in ___ for work.", a: "exchange", why: "in exchange for = giving one thing and getting another." },
          { q: "someone who has a particular skill or who knows a lot about a particular subject: It takes a computer ___ to fix this problem.", a: "expert", why: "expert = a person who knows a lot about a subject." },
          { q: "money that someone gets from working or from investing money: Most of the villagers rely on farming for ___ .", a: "income", why: "income = money you get from work or investments." },
          { q: "to give someone something for a short time, expecting that they will give it back to you later: The local library will ___ books for a month without charge.", a: "lend", why: "lend = give something for a short time." },
          { q: "an amount of money that a person, business or country borrows, especially from a bank: Banks offer interest-free ___s to support investors.", a: "loan", why: "loan = money you borrow from a bank." },
          { q: "especially: She didn't seem ___ interested.", a: "particularly", why: "particularly = especially." },
          { q: "a feeling of being worried and nervous about something: The ___ of the last few months had exhausted her.", a: "strain", why: "strain = worry and pressure." },
        ]
      },
    ]
  };
})();
