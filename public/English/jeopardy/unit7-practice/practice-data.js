/* Timeless B1, Unit 7 practice (book pages 106–109: 7A, 7B, 7C, 7D), in book order, asked the way the book asks.
   ask: "type" = the book gives no choices, so the student writes (the teacher can show the choices);
   bank = the book's word box; kw = key words that must be in a longer answer ("a|b" = either);
   why = why the answer is right; w = why each wrong choice is wrong; revise = a short lesson after the part.
   Left out: writing your own sentences, the mind map, your own list, ordering ideas, the board game and the word search. */
(() => {
  // a typed question with hidden choices: o[0] is the answer
  const Q = (q, o, why, w, more) => Object.assign({ q, a: o[0], o, why, w }, more || {});

  window.PRACTICE = {
    key: "u7practice",
    noMode: true,
    title: "Unit 7 Practice",
    sub: "Book pages 106–109",
    eyebrow: "Unit 7 · Practice makes perfect!",
    heading: ["Unit 7, ", "step by step", ""],
    lede: "Every exercise from 7A, 7B, 7C and 7D, asked the way the book asks it: inventions, the passive, transitive and intransitive verbs, correcting mistakes, creativity and mixed tenses. Where the book gives no choices, you write the answer (the teacher can show the choices). After each answer you see why, and the grammar parts end with a short revision lesson.",
    sections: [

      /* ================= 7A ================= */
      {
        book: "7A", title: "Vocabulary: synonyms", ask: "type",
        task: "Match the words with their synonyms in the box. Write the synonym.",
        bank: ["alter", "construct", "improve", "consider", "imagine", "innovative", "development"],
        qs: [
          { q: "breakthrough = ___", a: "development", why: "A breakthrough is an important new development, for example in science." },
          { q: "creative = ___", a: "innovative", why: "Creative and innovative both mean full of new ideas." },
          { q: "develop = ___", a: "improve", why: "To develop something is to make it better: to improve it." },
          { q: "dream = ___", a: "imagine", why: "When you dream (about the future), you imagine it." },
          { q: "build = ___", a: "construct", why: "Build and construct both mean to make a building, a bridge, a ship…" },
          { q: "change = ___", a: "alter", why: "To alter something is to change it." },
          { q: "think = ___", a: "consider", why: "To consider something is to think about it carefully." },
        ]
      },
      {
        book: "7A", title: "Word families: complete the table", ask: "type",
        task: "Complete the table: noun, adjective, verb, adverb. Write the missing word.",
        qs: [
          Q("creative (adjective) → the noun: ___", ["creativity", "creatively", "creator"], "creativity = being creative. (creation is also a noun: something that is made.)", { creatively: "creatively is the adverb.", creator: "a creator is a person; the table asks for the quality: creativity." }, { alt: ["creation"] }),
          Q("creative (adjective) → the verb: ___", ["create", "creation", "creativity"], "create = make something new.", { creation: "creation is a noun.", creativity: "creativity is a noun." }),
          Q("creative (adjective) → the adverb: ___", ["creatively", "creativly", "creative"], "Adjective + -ly: creative → creatively.", { creativly: "Spelling: keep the e: creatively.", creative: "creative is the adjective." }),
          Q("develop (verb) → the noun: ___", ["development", "developement", "developing"], "develop + -ment = development.", { developement: "Spelling: no e after develop: development.", developing: "developing is the -ing form, not the noun in the table." }),
          Q("imagine (verb) → the noun: ___", ["imagination", "imaginative", "imaginary"], "imagine → imagination (the ability to imagine).", { imaginative: "imaginative is an adjective.", imaginary: "imaginary is an adjective (not real)." }),
          Q("imagine (verb) → the adjective: ___", ["imaginative", "imagination", "imaginatively"], "imaginative = full of new ideas. (imaginary = not real, is also an adjective.)", { imagination: "imagination is the noun.", imaginatively: "imaginatively is the adverb." }, { alt: ["imaginary"] }),
          Q("innovative (adjective) → the noun: ___", ["innovation", "innovate", "innovatively"], "innovative → innovation (a new idea or invention).", { innovate: "innovate is the verb.", innovatively: "innovatively is the adverb." }),
          Q("innovative (adjective) → the verb: ___", ["innovate", "innovation", "inovate"], "innovate = bring in new ideas.", { innovation: "innovation is the noun.", inovate: "Spelling: double n: innovate." }),
          Q("improve (verb) → the noun: ___", ["improvement", "improvment", "improving"], "improve + -ment = improvement (keep the e).", { improvment: "Spelling: keep the e: improvement.", improving: "improving is the -ing form, not the noun." }),
          Q("construct (verb) → the noun: ___", ["construction", "constructive", "constructer"], "construct → construction (building).", { constructive: "constructive is an adjective (helpful).", constructer: "Not the noun in the table; the person is a constructor." }),
        ]
      },
      {
        book: "7A", title: "Present or past passive", ask: "type",
        task: "Fill in the blanks with present or past passive. Example: Computers are used by a lot of people nowadays.",
        revise: {
          title: "Revision: present and past passive",
          html: "<p>Passive = <b>be + past participle</b>. We use it when the action is more important than who did it.</p><ul><li>Present simple passive: <b>am / is / are + V3</b>. <i>Computers <b>are used</b> by a lot of people.</i></li><li>Past simple passive: <b>was / were + V3</b>. <i>The files <b>were sent</b> last week.</i></li><li>Negative: <b>isn't / aren't / wasn't / weren't + V3</b>. <i>Radium <b>wasn't discovered</b> by Bell.</i></li></ul><p><b>How to choose</b></p><ul><li>Time words like <i>last week, in 1930, for a long time (in the past)</i> → past: was / were.</li><li>Facts and habits now (<i>nowadays, usually, only on special occasions</i>) → present: is / are.</li><li>Singular subject → is / was. Plural subject → are / were. <i>A new system … <b>is</b> used.</i></li></ul>"
        },
        qs: [
          Q("For a long time, the earth ___ (believe) to be flat.", ["was believed", "is believed", "believed"], "People believed it in the past → past passive: was believed.", { "is believed": "\"For a long time\" here is in the past: nobody believes this now.", believed: "The earth didn't believe anything: people believed it. You need the passive: was believed." }),
          Q("Radium ___ (not / discover) by Alexander Graham Bell.", ["wasn't discovered", "didn't discover", "isn't discovered"], "A past event, negative passive: wasn't discovered. (Marie and Pierre Curie discovered radium in 1898.)", { "didn't discover": "Radium is the thing discovered, so passive: wasn't discovered.", "isn't discovered": "The discovery happened in the past: wasn't." }, { alt: ["was not discovered"] }),
          Q("All the big ships ___ (build) by large companies.", ["are built", "were built", "build"], "A general fact about now: present passive, plural: are built.", { "were built": "This is a general fact, true today, so present: are built.", build: "Ships don't build: they are built. Passive needed." }),
          Q("Computers ___ (use) for different purposes.", ["are used", "were used", "use"], "A general fact: present passive, plural: are used.", { "were used": "It's true now, so present.", use: "Computers don't use anything here; they are used." }),
          Q("This laboratory ___ (use) only on special occasions.", ["is used", "are used", "uses"], "A habit now, singular subject: is used.", { "are used": "laboratory is singular: is used.", uses: "The laboratory is the thing used: passive." }),
          Q("A new system of microscopes and computers ___ (use) on this new project.", ["is used", "are used", "uses"], "The subject is a system (singular), not computers: is used. (was used / is being used are also possible.)", { "are used": "The subject is \"a new system\" (singular), so is, not are.", uses: "The system is used by people: passive." }, { alt: ["was used", "is being used"] }),
          Q("The scientists worked for years on this project. It ___ (check) again and again.", ["was checked", "is checked", "checked"], "\"worked\" shows the past: was checked.", { "is checked": "The story is in the past (worked), so past passive.", checked: "It (the project) didn't check: it was checked." }),
          Q("The files ___ (send) to the managers last week.", ["were sent", "was sent", "are sent"], "last week → past; files is plural → were sent.", { "was sent": "files is plural: were.", "are sent": "last week → past." }),
          Q("They ___ (approve) by the managers, and the office personnel started to use them.", ["were approved", "was approved", "approved"], "Past (started), plural they → were approved.", { "was approved": "They is plural: were.", approved: "\"by the managers\" shows the passive: were approved." }),
        ]
      },
      {
        book: "7A", title: "Passive or active: inventors", ask: "type",
        task: "Change the sentences into the passive. Example: Columbus did not discover America. → America was not discovered by Columbus. Write the whole sentence.",
        revise: {
          title: "Revision: active to passive",
          html: "<ol><li>The object of the active sentence becomes the subject: <i>Bell invented <b>the telephone</b>.</i> → <i><b>The telephone</b> …</i></li><li>Keep the tense, use <b>be</b> in that tense + <b>V3</b>: invented → <b>was invented</b>, grow → <b>is grown</b>.</li><li>Add <b>by + the person</b> if it is important: <i>… by Alexander Graham Bell.</i></li></ol><ul><li>Negative: <i>Newton didn't discover electricity.</i> → <i>Electricity <b>wasn't discovered</b> by Newton.</i></li><li>Leave out <b>by</b> when the person is not important: <i>A lot of rice is grown in China</i> (by farmers is not needed).</li><li>Irregular V3: build → built, draw → drawn, grow → grown.</li></ul>"
        },
        qs: [
          Q("Alexander Graham Bell invented the telephone.", ["The telephone was invented by Alexander Graham Bell.", "The telephone is invented by Alexander Graham Bell.", "The telephone was invent by Alexander Graham Bell."], "Past active (invented) → past passive: was invented.", { "The telephone is invented by Alexander Graham Bell.": "invented is past, so was, not is.", "The telephone was invent by Alexander Graham Bell.": "Passive needs the past participle: invented." }, { kw: ["telephone was invented by alexander graham bell|telephone was invented by bell|telephone was invented by a g bell"] }),
          Q("They built a new shopping centre in Ankara.", ["A new shopping centre was built in Ankara.", "A new shopping centre was build in Ankara.", "A new shopping centre built in Ankara."], "\"They\" is not important, so no by: was built (build → built).", { "A new shopping centre was build in Ankara.": "build is irregular: built.", "A new shopping centre built in Ankara.": "Passive needs be: was built." }, { kw: ["new shopping centre was built|new shopping center was built", "ankara"] }),
          Q("Newton didn't discover electricity.", ["Electricity wasn't discovered by Newton.", "Electricity didn't discovered by Newton.", "Electricity wasn't discover by Newton."], "Past negative → wasn't + V3.", { "Electricity didn't discovered by Newton.": "The passive negative is wasn't + V3, not didn't.", "Electricity wasn't discover by Newton.": "Use the past participle: discovered." }, { kw: ["electricity was not discovered by newton"] }),
          Q("Thomas Edison invented the electric light bulb.", ["The electric light bulb was invented by Thomas Edison.", "The electric light bulb invented by Thomas Edison.", "The electric light bulb was invented from Thomas Edison."], "was invented + by + the person.", { "The electric light bulb invented by Thomas Edison.": "Missing was.", "The electric light bulb was invented from Thomas Edison.": "In the passive, the person comes after by, not from." }, { kw: ["light bulb was invented by thomas edison|light bulb was invented by edison"] }),
          Q("Johannes Kepler invented the first astronomical telescope in 1611.", ["The first astronomical telescope was invented by Johannes Kepler in 1611.", "The first astronomical telescope was invented in 1611 Johannes Kepler.", "The first astronomical telescope were invented by Johannes Kepler in 1611."], "telescope is singular: was invented by … in 1611.", { "The first astronomical telescope was invented in 1611 Johannes Kepler.": "You need by before the person.", "The first astronomical telescope were invented by Johannes Kepler in 1611.": "One telescope: was, not were." }, { kw: ["telescope was invented by johannes kepler|telescope was invented by kepler", "1611"] }),
          Q("Farmers grow a lot of rice in China.", ["A lot of rice is grown in China.", "A lot of rice is grew in China.", "A lot of rice was grown in China."], "Present active (grow) → present passive: is grown. \"by farmers\" can be left out.", { "A lot of rice is grew in China.": "grow → grew → grown: the passive uses grown.", "A lot of rice was grown in China.": "grow is present, so is, not was." }, { kw: ["rice is grown in china"] }),
          Q("Thomas Harriot drew the first maps of the moon in 1609.", ["The first maps of the moon were drawn by Thomas Harriot in 1609.", "The first maps of the moon was drawn by Thomas Harriot in 1609.", "The first maps of the moon were drew by Thomas Harriot in 1609."], "maps is plural: were drawn (draw → drew → drawn).", { "The first maps of the moon was drawn by Thomas Harriot in 1609.": "maps is plural: were.", "The first maps of the moon were drew by Thomas Harriot in 1609.": "Use the past participle: drawn." }, { kw: ["maps of the moon were drawn by thomas harriot|maps of the moon were drawn by harriot", "1609"] }),
          Q("Galileo improved the telescope.", ["The telescope was improved by Galileo.", "The telescope improved by Galileo.", "The telescope is improved by Galileo."], "Past → was improved by Galileo.", { "The telescope improved by Galileo.": "Missing was.", "The telescope is improved by Galileo.": "improved is past, so was." }, { kw: ["telescope was improved by galileo"] }),
        ]
      },

      /* ================= 7B ================= */
      {
        book: "7B", title: "Vocabulary: add the missing vowels", ask: "type",
        task: "Complete the verbs by adding the missing vowels. Write the verb.",
        qs: [
          Q("f n d", ["find", "fund", "fend"], "f-i-n-d.", { fund: "fund is a different word (money for a project).", fend: "Not this unit's verb: find." }),
          Q("m k", ["make", "mike", "meek"], "m-a-k-e.", { mike: "Not a verb here: make.", meek: "meek is an adjective (quiet)." }),
          Q("n v n t", ["invent", "invente", "event"], "i-n-v-e-n-t.", { invente: "No e at the end: invent.", event: "event is a noun, and it has no n after the e…v." }),
          Q("f l l", ["fall", "fill", "fell"], "f-a-l-l: the base form of the verb.", { fill: "fill is a different verb (make full).", fell: "fell is the past of fall; write the base form: fall." }),
          Q("d s c v r", ["discover", "discovar", "descover"], "d-i-s-c-o-v-e-r.", { discovar: "Spelling: discover.", descover: "Spelling: dis-, not des-." }),
          Q("c m", ["come", "came", "calm"], "c-o-m-e: the base form.", { came: "came is the past; write the base form: come.", calm: "calm has an l." }),
          Q("s l p", ["sleep", "slip", "slap"], "s-l-e-e-p.", { slip: "slip is a different verb (fall on ice…).", slap: "slap is a different verb (hit with the hand)." }),
          Q("h p p n", ["happen", "happin", "hapen"], "h-a-p-p-e-n.", { happin: "Spelling: happen.", hapen: "Double p: happen." }),
          Q("w l k", ["walk", "wolk", "walke"], "w-a-l-k.", { wolk: "Spelling: walk.", walke: "No e at the end: walk." }),
        ]
      },
      {
        book: "7B", title: "Transitive or intransitive?", ask: "choose", fixed: true,
        task: "Write the verbs into the correct columns: transitive or intransitive.",
        revise: {
          title: "Revision: transitive and intransitive verbs",
          html: "<ul><li><b>Transitive</b> verbs take an object: <i>She <b>found</b> her keys. They <b>invented</b> a machine.</i></li><li><b>Intransitive</b> verbs have no object: <i>He <b>fell</b>. The baby is <b>sleeping</b>. What <b>happened</b>?</i></li></ul><p><b>Why it matters:</b> only transitive verbs can be passive, because the object becomes the subject.</p><ul><li><i>The keys <b>were found</b>.</i> (find is transitive)</li><li><span style=\"color:#9b2c2c\">Wrong:</span> <i>The accident was happened.</i> <span style=\"color:#1f6e4a\">Right:</span> <i>The accident happened.</i> (happen is intransitive)</li></ul>"
        },
        qs: ["find", "make", "invent", "fall", "discover", "come", "sleep", "happen", "walk"].map(v => {
          const tr = ["find", "make", "invent", "discover"].includes(v);
          const ex = { find: "find something: I found my phone.", make: "make something: She made a cake.", invent: "invent something: Bell invented the telephone.", discover: "discover something: Curie discovered radium.", fall: "fall: He fell. (You can't \"fall something\".)", come: "come: They came late. (no object)", sleep: "sleep: The baby is sleeping. (no object)", happen: "happen: What happened? (no object)", walk: "walk: We walked home. (here no object; it's usually in the intransitive column)" }[v];
          const a = tr ? "Transitive" : "Intransitive", b = tr ? "Intransitive" : "Transitive";
          return { q: v, o: ["Transitive", "Intransitive"], a, why: ex, w: { [b]: tr ? `${v} needs an object: ${ex}` : `${v} has no object: ${ex}` } };
        })
      },
      {
        book: "7B", title: "Passive, active or no change", ask: "type",
        task: "Change the sentences into passive or active if possible. If a sentence cannot be changed, write \"no change\". Example: Many people use computers for different reasons. → Computers are used for different reasons.",
        revise: {
          title: "Revision: when can we change it?",
          html: "<ul><li><b>Active → passive</b> when the verb has an object: <i>Radiation affects <b>children</b>.</i> → <i>Children are affected by radiation.</i></li><li><b>Passive → active</b>: the person after <b>by</b> becomes the subject: <i>…affected badly <b>by computers</b>.</i> → <i>Computers affect…</i> If there is no <b>by</b>, use <i>people / we / they</i>: <i>Cell phones are used too much.</i> → <i>People use cell phones too much.</i></li><li><b>No change</b> when there is no object: <i>be</i> (are not popular), <i>become</i>, <i>run around</i>, <i>play</i> (with no object).</li></ul>"
        },
        qs: [
          Q("A lot of children use computers nowadays.", ["Computers are used by a lot of children nowadays.", "Computers used by a lot of children nowadays.", "No change."], "computers (the object) becomes the subject: are used by a lot of children.", { "Computers used by a lot of children nowadays.": "Missing are.", "No change.": "use has an object (computers), so it can change." }, { kw: ["computers are used by a lot of children|computers are used by lots of children|computers are used by many children"] }),
          Q("Toys are not popular anymore.", ["No change.", "Toys are not populared anymore.", "People don't popular toys anymore."], "are + adjective (popular): there is no object, so no change.", { "Toys are not populared anymore.": "popular is an adjective, not a verb.", "People don't popular toys anymore.": "popular is not a verb." }, { kw: ["no change"] }),
          Q("They play computer games.", ["Computer games are played.", "Computer games are play.", "Computer games played."], "Present → are played. \"by them\" is not needed.", { "Computer games are play.": "Use the past participle: played.", "Computer games played.": "Missing are." }, { kw: ["computer games are played"] }),
          Q("Computer games develop children's imagination and creativity.", ["Children's imagination and creativity are developed by computer games.", "Children's imagination and creativity is developed by computer games.", "Children's imagination and creativity developed by computer games."], "Two things (imagination and creativity) → are developed by computer games.", { "Children's imagination and creativity is developed by computer games.": "Two subjects joined with and: are.", "Children's imagination and creativity developed by computer games.": "Missing are." }, { kw: ["imagination and creativity are developed by computer games"] }),
          Q("Children don't run around outside and play much these days.", ["No change.", "Outside isn't run around by children these days.", "Children aren't run around outside these days."], "run around and play (with no object) are intransitive: no change.", { "Outside isn't run around by children these days.": "outside is not an object; this makes no sense.", "Children aren't run around outside these days.": "run around has no passive." }, { kw: ["no change"] }),
          Q("Cell phones are used too much.", ["People use cell phones too much.", "Cell phones use too much.", "No change."], "Passive → active. There's no by, so use people (or we / they) as the subject.", { "Cell phones use too much.": "Phones don't use anything: people use them.", "No change.": "It's passive with a transitive verb (use), so it can change." }, { kw: ["use cell phones too much|use cellphones too much|use mobile phones too much"] }),
          Q("Radiation from cell phones affects children.", ["Children are affected by radiation from cell phones.", "Children are affect by radiation from cell phones.", "Children is affected by radiation from cell phones."], "children (plural) → are affected by radiation…", { "Children are affect by radiation from cell phones.": "Use the past participle: affected.", "Children is affected by radiation from cell phones.": "children is plural: are." }, { kw: ["children are affected by radiation from cell phones|children are affected by radiation"] }),
          Q("Children's eyes are sometimes affected badly by computers.", ["Computers sometimes affect children's eyes badly.", "Computers sometimes affects children's eyes badly.", "Computers are sometimes affected children's eyes badly."], "Passive → active: the person/thing after by (computers) becomes the subject: Computers sometimes affect…", { "Computers sometimes affects children's eyes badly.": "computers is plural: affect, no -s.", "Computers are sometimes affected children's eyes badly.": "That's still passive. Active: Computers affect…" }, { kw: ["computers sometimes affect children|computers affect children|computers can affect children|computers sometimes badly affect children|computers badly affect children"] }),
          Q("Computers prevent children from communicating with other children.", ["Children are prevented from communicating with other children by computers.", "Children are prevent from communicating with other children by computers.", "Children prevented from communicating with other children by computers."], "children becomes the subject: are prevented from … by computers.", { "Children are prevent from communicating with other children by computers.": "Use the past participle: prevented.", "Children prevented from communicating with other children by computers.": "Missing are." }, { kw: ["children are prevented from communicating"] }),
          Q("Children become antisocial.", ["No change.", "Antisocial is become by children.", "Children are become antisocial."], "become has no object (antisocial is an adjective): no change.", { "Antisocial is become by children.": "antisocial is an adjective, not an object.", "Children are become antisocial.": "become is intransitive; no passive." }, { kw: ["no change"] }),
        ]
      },
      {
        book: "7B", title: "Who, When, What questions", ask: "type",
        task: "Write questions to complete the table using the question words Who, When and What. Examples: Who invented the sandwich? When did he invent it? What did Levi Strauss invent?",
        revise: {
          title: "Revision: questions with Who, What, When",
          html: "<ul><li><b>Who</b> asks about the subject, so there is <b>no did</b>: <i>Who <b>invented</b> the airplane?</i></li><li><b>What / When</b> + <b>did</b> + subject + <b>base verb</b>: <i>What <b>did</b> Levi Strauss <b>invent</b>? When <b>did</b> he <b>invent</b> it?</i></li><li>Or in the passive: <i>When <b>was</b> the sandwich <b>invented</b>?</i></li></ul><p><span style=\"color:#9b2c2c\">Wrong:</span> <i>Who did invent the sandwich? What did Bell invented?</i></p>"
        },
        qs: [
          Q("Inventor: ?  ·  Invention: the sandwich. Ask about the inventor.", ["Who invented the sandwich?", "Who did invent the sandwich?", "Who invent the sandwich?"], "Who asks about the subject: no did, past verb: invented.", { "Who did invent the sandwich?": "No did when Who is the subject.", "Who invent the sandwich?": "It happened in the past: invented." }, { kw: ["who invented the sandwich"] }),
          Q("Invention: the sandwich  ·  Date: ?. Ask about the date.", ["When did he invent it?", "When did he invented it?", "When he invented it?"], "When + did + subject + base verb. (When was the sandwich invented? is also right.)", { "When did he invented it?": "After did, use the base verb: invent.", "When he invented it?": "A question needs did: When did he invent it?" }, { kw: ["when did he invent|when did john montagu invent|when did the earl of sandwich invent|when was the sandwich invented|when was it invented"] }),
          Q("Inventor: James Watt  ·  Invention: ?. Ask about the invention.", ["What did James Watt invent?", "What did James Watt invented?", "What James Watt invented?"], "What + did + subject + base verb.", { "What did James Watt invented?": "After did: invent.", "What James Watt invented?": "You need did." }, { kw: ["what did james watt invent|what did watt invent|what was invented by james watt"] }),
          Q("Inventor: Stephen Perry  ·  Invention: ?. Ask about the invention.", ["What did Stephen Perry invent?", "What did Stephen Perry invented?", "What Stephen Perry invented?"], "What + did + subject + base verb.", { "What did Stephen Perry invented?": "After did: invent.", "What Stephen Perry invented?": "You need did." }, { kw: ["what did stephen perry invent|what did perry invent|what was invented by stephen perry"] }),
          Q("Inventor: ?  ·  Invention: the airplane. Ask about the inventor.", ["Who invented the airplane?", "Who did invent the airplane?", "Who invents the airplane?"], "Who + past verb, no did.", { "Who did invent the airplane?": "No did when Who is the subject.", "Who invents the airplane?": "It happened in the past: invented." }, { kw: ["who invented the airplane|who invented the aeroplane|who invented the plane"] }),
          Q("Inventor: ?  ·  Invention: Coca-Cola. Ask about the inventor.", ["Who invented Coca-Cola?", "Who did invent Coca-Cola?", "Who was invented Coca-Cola?"], "Who + invented, no did.", { "Who did invent Coca-Cola?": "No did when Who is the subject.", "Who was invented Coca-Cola?": "That mixes the passive in: Who invented Coca-Cola?" }, { kw: ["who invented coca cola|who invented coke"] }),
          Q("Inventor: Levi Strauss  ·  Invention: ?. Ask about the invention.", ["What did Levi Strauss invent?", "What did Levi Strauss invented?", "What Levi Strauss invented?"], "What + did + subject + base verb.", { "What did Levi Strauss invented?": "After did: invent.", "What Levi Strauss invented?": "You need did." }, { kw: ["what did levi strauss invent|what did strauss invent|what was invented by levi strauss"] }),
          Q("Inventor: Alexander G. Bell  ·  Invention: ?. Ask about the invention.", ["What did Alexander G. Bell invent?", "What did Alexander G. Bell invented?", "What Alexander G. Bell invented?"], "What + did + subject + base verb.", { "What did Alexander G. Bell invented?": "After did: invent.", "What Alexander G. Bell invented?": "You need did." }, { kw: ["what did", "bell invent"] }),
        ]
      },
      {
        book: "7B", title: "Write the answers in the passive", ask: "type",
        task: "Write the answers using the information in the table. Example: The ……… was invented by James Watt in 1765.",
        bankTitle: "What we found on the internet", bankTap: false,
        bank: ["the sandwich: John Montagu (the Earl of Sandwich), 1762", "James Watt: the steam engine, 1765", "Stephen Perry: the rubber band, 1845", "the airplane: the Wright brothers, 1903", "Coca-Cola: John Pemberton, 1886", "Levi Strauss: jeans, 1873", "Alexander G. Bell: the telephone, 1876"],
        qs: [
          { q: "James Watt · 1765", a: "The steam engine was invented by James Watt in 1765.", kw: ["steam engine was invented by james watt|steam engine was invented by watt"], why: "The steam engine was invented by James Watt. (He made the first really useful one, in 1765.)" },
          { q: "the sandwich", a: "The sandwich was invented by John Montagu in 1762.", kw: ["sandwich was invented by", "montagu|earl of sandwich"], why: "The sandwich was invented by John Montagu, the Earl of Sandwich, in 1762." },
          { q: "Stephen Perry · 1845", a: "The rubber band was invented by Stephen Perry in 1845.", kw: ["rubber band was invented by stephen perry|rubber band was invented by perry"], why: "One thing (the rubber band) → was invented." },
          { q: "the airplane", a: "The airplane was invented by the Wright brothers in 1903.", kw: ["airplane was invented by|aeroplane was invented by|plane was invented by", "wright"], why: "The airplane was invented by the Wright brothers (Orville and Wilbur) in 1903." },
          { q: "Coca-Cola", a: "Coca-Cola was invented by John Pemberton in 1886.", kw: ["coca cola was invented by", "pemberton"], why: "Coca-Cola was invented by John Pemberton, a chemist, in 1886." },
          { q: "Levi Strauss", a: "Jeans were invented by Levi Strauss in 1873.", kw: ["jeans were invented by levi strauss|jeans were invented by strauss"], why: "jeans is plural → were invented." },
          { q: "Alexander G. Bell", a: "The telephone was invented by Alexander Graham Bell in 1876.", kw: ["telephone was invented by", "bell"], why: "The telephone was invented by Alexander Graham Bell in 1876." },
        ]
      },
      {
        book: "7B", title: "Hong Kong airport: passive", ask: "type",
        task: "Complete the second sentence using the passive voice so that it means the same as the first sentence.",
        qs: [
          Q("British architect Norman Foster designed Hong Kong International Airport.\nThe Hong Kong Airport ___ by Norman Foster.", ["was designed", "is designed", "designed"], "designed (past) → was designed.", { "is designed": "designed is past: was.", designed: "Passive needs be: was designed." }),
          Q("They built the airport on land reclaimed from the sea.\nThe airport ___ on land reclaimed from the sea.", ["was built", "was build", "built"], "built (past) → was built.", { "was build": "build → built → built: was built.", built: "Missing was." }),
          Q("They finished the airport in 1998.\nThe airport ___ in 1998.", ["was finished", "is finished", "were finished"], "finished (past), one airport → was finished.", { "is finished": "in 1998 → past.", "were finished": "airport is singular: was." }),
          Q("Thousands of passengers use the airport every day.\nThe airport ___ by thousands of passengers every day.", ["is used", "was used", "are used"], "use (present) → is used; every day = a habit now.", { "was used": "every day, now: present.", "are used": "airport is singular: is." }),
        ]
      },

      /* ================= 7C ================= */
      {
        book: "7C", title: "Rewrite in the passive (no subject)", ask: "type",
        task: "Re-write the sentences. Use the passive form without the subject. Example: Egyptians built the Pyramids thousands of years ago. → The Pyramids were built thousands of years ago.",
        revise: {
          title: "Revision: passive questions and negatives",
          html: "<ul><li>Question: <b>Was / Were + subject + V3?</b> <i>Did Edison invent the light bulb?</i> → <i><b>Was</b> the light bulb <b>invented</b> in 1879?</i></li><li>Wh- question: <b>When / Where + was / were + subject + V3?</b> <i>When <b>was</b> the first real car <b>invented</b>?</i></li><li>Negative: <b>wasn't / weren't + V3</b>. <i>The iPad <b>wasn't introduced</b> in 1986.</i></li><li>\"Without the subject\" = no <b>by …</b>: <i>Pluto was discovered in 1930.</i></li></ul>"
        },
        qs: [
          Q("Did Thomas Edison invent the light bulb in 1879?", ["Was the light bulb invented in 1879?", "Did the light bulb invented in 1879?", "Was the light bulb invent in 1879?"], "Past question → Was + subject + V3?", { "Did the light bulb invented in 1879?": "Passive questions use was, not did.", "Was the light bulb invent in 1879?": "Use the past participle: invented." }, { kw: ["was the light bulb invented in 1879"] }),
          Q("Clyde Tombaugh discovered Pluto in 1930.", ["Pluto was discovered in 1930.", "Pluto discovered in 1930.", "Pluto is discovered in 1930."], "Past → was discovered; leave out \"by Clyde Tombaugh\".", { "Pluto discovered in 1930.": "Missing was.", "Pluto is discovered in 1930.": "in 1930 → past: was." }, { kw: ["pluto was discovered in 1930"] }),
          Q("The Chinese first used paper money over a thousand years ago.", ["Paper money was first used over a thousand years ago.", "Paper money first used over a thousand years ago.", "Paper money were first used over a thousand years ago."], "money is uncountable (singular): was first used.", { "Paper money first used over a thousand years ago.": "Missing was.", "Paper money were first used over a thousand years ago.": "money is uncountable: was." }, { kw: ["paper money was first used|paper money was used first|paper money was used for the first time", "thousand years ago"] }),
          Q("Steve Jobs didn't introduce the iPad in 1986.", ["The iPad wasn't introduced in 1986.", "The iPad didn't introduced in 1986.", "The iPad wasn't introduce in 1986."], "Past negative passive: wasn't + V3.", { "The iPad didn't introduced in 1986.": "Passive negative: wasn't, not didn't.", "The iPad wasn't introduce in 1986.": "Use the past participle: introduced." }, { kw: ["ipad was not introduced in 1986"] }),
          Q("When did Karl Benz invent the first real car?", ["When was the first real car invented?", "When did the first real car invented?", "When the first real car was invented?"], "When + was + subject + V3?", { "When did the first real car invented?": "Passive question: was, not did.", "When the first real car was invented?": "In a question, was comes before the subject." }, { kw: ["when was the first real car invented"] }),
        ]
      },
      {
        book: "7C", title: "Find and correct the mistakes", ask: "type",
        task: "Find and correct the mistakes in the sentences. Example: He surprised by the loud noise. → He was surprised by the loud noise. Write the correct sentence.",
        revise: {
          title: "Revision: common passive mistakes",
          html: "<ul><li><b>be + V3</b> only for the passive: <span style=\"color:#9b2c2c\">Wrong:</span> <i>They were ate dinner.</i> <span style=\"color:#1f6e4a\">Right:</span> <i>They ate dinner.</i></li><li>Don't forget <b>be</b>: <i>The room <b>was</b> cleaned. Why <b>was</b> the party cancelled?</i></li><li>Don't forget the <b>V3</b>: fix → <b>fixed</b>, take → <b>taken</b>, bite → <b>bitten</b>, write → <b>written</b>, allow → <b>allowed</b>.</li><li>Intransitive verbs are never passive: <span style=\"color:#9b2c2c\">Wrong:</span> <i>She was fell off her bicycle.</i> <span style=\"color:#1f6e4a\">Right:</span> <i>She fell off her bicycle.</i></li><li>Who asks about the doer: <i>Who <b>cooked</b> dinner?</i> (active)</li></ul>"
        },
        qs: [
          Q("They were ate dinner at six o'clock.", ["They ate dinner at six o'clock.", "They were eaten dinner at six o'clock.", "They were eat dinner at six o'clock."], "They did the action (active): They ate dinner. (They were eating dinner… is also right.)", { "They were eaten dinner at six o'clock.": "That would mean someone ate them!", "They were eat dinner at six o'clock.": "were + eat is not English." }, { kw: ["they ate dinner|they were eating dinner|they had dinner"] }),
          Q("Was your car fix?", ["Was your car fixed?", "Did your car fixed?", "Was your car fixing?"], "Passive: was + V3: fixed.", { "Did your car fixed?": "The car didn't fix anything: Was your car fixed?", "Was your car fixing?": "The car doesn't fix: it is fixed." }, { kw: ["was your car fixed|was your car repaired"] }),
          Q("This photo was take by my uncle.", ["This photo was taken by my uncle.", "This photo was took by my uncle.", "This photo taken by my uncle."], "take → took → taken: was taken.", { "This photo was took by my uncle.": "took is the past simple; the passive needs taken.", "This photo taken by my uncle.": "Missing was." }, { kw: ["photo was taken by my uncle"] }),
          Q("Who was cooked dinner?", ["Who cooked dinner?", "Who was cook dinner?", "Who did cooked dinner?"], "Who asks about the person who cooked: active, Who cooked dinner?", { "Who was cook dinner?": "was + cook is not English.", "Who did cooked dinner?": "No did with Who as subject." }, { kw: ["who cooked dinner|who cooked the dinner|who made dinner"] }),
          Q("When did the airplane invented?", ["When was the airplane invented?", "When did the airplane invent?", "When the airplane was invented?"], "Passive question: When was + subject + V3?", { "When did the airplane invent?": "The airplane didn't invent anything: it was invented.", "When the airplane was invented?": "In a question, was comes before the subject." }, { kw: ["when was the airplane invented|when was the aeroplane invented"] }),
          Q("He was watched his favorite TV show.", ["He watched his favorite TV show.", "He was watch his favorite TV show.", "He watched by his favorite TV show."], "He did the action: active, He watched… (He was watching… is also right.)", { "He was watch his favorite TV show.": "was + watch is not English.", "He watched by his favorite TV show.": "No by: he watched the show." }, { kw: ["he watched his favorite|he watched his favourite|he was watching his favorite|he was watching his favourite"] }),
          Q("Robert was bite by a dog.", ["Robert was bitten by a dog.", "Robert was bit by a dog.", "Robert bitten by a dog."], "bite → bit → bitten: was bitten.", { "Robert was bit by a dog.": "bit is the past simple; the passive needs bitten.", "Robert bitten by a dog.": "Missing was." }, { kw: ["robert was bitten by a dog"] }),
          Q("They were interview by a reporter.", ["They were interviewed by a reporter.", "They interviewed by a reporter.", "They were interviewing by a reporter."], "were + V3: interviewed.", { "They interviewed by a reporter.": "Missing were.", "They were interviewing by a reporter.": "Passive needs the V3: interviewed." }, { kw: ["they were interviewed by a reporter"] }),
          Q("I'm sorry. You are not allow to go inside.", ["I'm sorry. You are not allowed to go inside.", "I'm sorry. You are not allowing to go inside.", "I'm sorry. You do not allowed to go inside."], "be allowed to = have permission: are not allowed.", { "I'm sorry. You are not allowing to go inside.": "Passive: allowed.", "I'm sorry. You do not allowed to go inside.": "Use be: You are not allowed." }, { kw: ["you are not allowed to go inside"] }),
          Q("Pluto discovered in 1930.", ["Pluto was discovered in 1930.", "Pluto is discovered in 1930.", "Pluto was discover in 1930."], "Missing be: was discovered.", { "Pluto is discovered in 1930.": "in 1930 → past: was.", "Pluto was discover in 1930.": "Use the V3: discovered." }, { kw: ["pluto was discovered in 1930"] }),
          Q("Why did the party cancelled?", ["Why was the party cancelled?", "Why did the party cancel?", "Why the party was cancelled?"], "Passive question: Why was + subject + V3?", { "Why did the party cancel?": "The party didn't cancel anything: it was cancelled.", "Why the party was cancelled?": "In a question, was comes before the subject." }, { kw: ["why was the party cancelled|why was the party canceled"] }),
          Q("I was really enjoyed my holiday last summer.", ["I really enjoyed my holiday last summer.", "I was really enjoy my holiday last summer.", "My holiday really enjoyed last summer."], "I did the action: active, I really enjoyed…", { "I was really enjoy my holiday last summer.": "was + enjoy is not English.", "My holiday really enjoyed last summer.": "A holiday can't enjoy." }, { kw: ["i really enjoyed my holiday|i enjoyed my holiday|i was really enjoying my holiday"] }),
          Q("My friend wasn't careful. She was fell off her bicycle.", ["My friend wasn't careful. She fell off her bicycle.", "My friend wasn't careful. She was fallen off her bicycle.", "My friend wasn't careful. She was fall off her bicycle."], "fall is intransitive: no passive. She fell off her bicycle.", { "My friend wasn't careful. She was fallen off her bicycle.": "fall has no passive.", "My friend wasn't careful. She was fall off her bicycle.": "was + fall is not English." }, { kw: ["she fell off her bicycle|she fell off her bike"] }),
          Q("The room cleaned this morning.", ["The room was cleaned this morning.", "The room is cleaned this morning.", "The room was clean this morning."], "The room didn't clean itself: was cleaned.", { "The room is cleaned this morning.": "this morning (finished) → past: was.", "The room was clean this morning.": "That's an adjective (it wasn't dirty), not the action: was cleaned." }, { kw: ["room was cleaned this morning"] }),
          Q("When was the story write?", ["When was the story written?", "When was the story wrote?", "When did the story written?"], "write → wrote → written: was written.", { "When was the story wrote?": "wrote is the past simple; the passive needs written.", "When did the story written?": "Passive question: was." }, { kw: ["when was the story written"] }),
        ]
      },

      /* ================= 7D ================= */
      {
        book: "7D", title: "Reorder the words: think creatively", ask: "type",
        task: "Reorder the words to make more ways to make you think creatively. Write the sentence.",
        qs: [
          { q: "you  something  do  love", a: "Do something you love.", alt: ["Do something that you love."], why: "An instruction starts with the verb: Do + something + you love.", o: ["Do something you love.", "Something you do love.", "You love do something."], w: { "Something you do love.": "Advice starts with the verb: Do something…", "You love do something.": "Word order: Do something you love." } },
          { q: "music  inspiration  in  find", a: "Find inspiration in music.", why: "find + something + in + place: Find inspiration in music.", o: ["Find inspiration in music.", "Find music in inspiration.", "Inspiration find in music."], w: { "Find music in inspiration.": "You find inspiration in music, not the other way.", "Inspiration find in music.": "Advice starts with the verb: Find…" } },
          { q: "Unplug:  using  smart  your  phone  stop", a: "Unplug: stop using your smartphone.", alt: ["Unplug: stop using your smart phone.", "Unplug. Stop using your smartphone.", "Unplug. Stop using your smart phone."], why: "stop + -ing: stop using your smartphone.", o: ["Unplug: stop using your smartphone.", "Unplug: using stop your smartphone.", "Unplug: stop your using smartphone."], w: { "Unplug: using stop your smartphone.": "stop comes first: stop using.", "Unplug: stop your using smartphone.": "your goes before smartphone." } },
          { q: "for  a  walk  go  long", a: "Go for a long walk.", why: "go for a walk; the adjective long goes before walk.", o: ["Go for a long walk.", "Go for a walk long.", "Go long for a walk."], w: { "Go for a walk long.": "Adjectives go before the noun: a long walk.", "Go long for a walk.": "The phrase is go for a walk." } },
          { q: "new  learn  skill  a", a: "Learn a new skill.", why: "Verb + a + adjective + noun: Learn a new skill.", o: ["Learn a new skill.", "Learn a skill new.", "A new skill learn."], w: { "Learn a skill new.": "Adjective before the noun: a new skill.", "A new skill learn.": "Advice starts with the verb." } },
          { q: "way  change  do  things  the  you", a: "Change the way you do things.", why: "Change + the way you do things.", o: ["Change the way you do things.", "Change the things you do way.", "The way you change do things."], w: { "Change the things you do way.": "the way you do things is one phrase.", "The way you change do things.": "Advice starts with the verb: Change…" } },
          { q: "food  never  tried  try  you  before", a: "Try food you never tried before.", alt: ["Try food you have never tried before.", "Try food you've never tried before."], why: "Try + food + you never tried before.", o: ["Try food you never tried before.", "Try food you tried never before.", "Never try food you tried before."], w: { "Try food you tried never before.": "never goes before the verb: never tried.", "Never try food you tried before.": "That's the opposite advice!" } },
          { q: "meal  cook  a  invite  your  friends  and  dinner  to", a: "Cook a meal and invite your friends to dinner.", why: "Two instructions joined with and: Cook a meal and invite your friends to dinner.", o: ["Cook a meal and invite your friends to dinner.", "Cook your friends and invite a meal to dinner.", "Invite a meal and cook your friends to dinner."], w: { "Cook your friends and invite a meal to dinner.": "You cook a meal and invite your friends.", "Invite a meal and cook your friends to dinner.": "You cook a meal and invite your friends." } },
          { q: "to  grandparents  listen  and  stories  talk  their  to", a: "Talk to grandparents and listen to their stories.", alt: ["Talk to your grandparents and listen to their stories."], why: "talk to + people, listen to + stories.", o: ["Talk to grandparents and listen to their stories.", "Listen to grandparents and talk to their stories.", "Talk to their stories and listen to grandparents."], w: { "Listen to grandparents and talk to their stories.": "You talk to people and listen to stories.", "Talk to their stories and listen to grandparents.": "You can't talk to stories." } },
          { q: "a  journey  never  you  have  taken  take  before", a: "Take a journey you have never taken before.", alt: ["Take a journey you've never taken before."], why: "Take a journey + you have never taken before (present perfect: never between have and V3).", o: ["Take a journey you have never taken before.", "Take a journey you never have taken before.", "Have taken a journey you never take before."], w: { "Take a journey you never have taken before.": "never goes between have and taken.", "Have taken a journey you never take before.": "Advice starts with the verb: Take…" } },
        ]
      },
      {
        book: "7D", title: "Mixed verb tense practice", ask: "type",
        task: "Fill the gaps with the correct tenses. Write the verb.",
        revise: {
          title: "Revision: choosing the tense",
          html: "<ul><li><b>Present simple</b>: facts, habits, states. <i>I want, I think, it is important.</i></li><li><b>Present continuous</b>: now, at the moment, this term. <i>At the moment, I am revising.</i></li><li><b>Present perfect (continuous)</b>: from the past until now; <i>for, since, already</i>. <i>I have been learning English for seven years. I have already begun.</i></li><li><b>Past simple</b>: finished time (<i>last year, last summer, before the course</i>). <i>My parents sent me…</i></li><li><b>Past continuous</b>: an action in progress when something else happened; <i>while</i>. <i>While I was doing the course, I met…</i></li><li><b>Future</b>: <i>will</i> for decisions and predictions (<i>I think I will…</i>); first conditional: <i>If + present, will + verb</i>.</li></ul>"
        },
        qs: [
          Q("I ___ (learn) English for seven years now.", ["have been learning", "am learning", "learned"], "for seven years + now: from the past until now → present perfect continuous.", { "am learning": "With for + a period until now, use the present perfect (continuous).", learned: "learned is finished; the speaker still learns now." }, { alt: ["have learned", "have learnt"] }),
          Q("But last year, I ___ (not / work) hard enough for English…", ["didn't work", "haven't worked", "wasn't work"], "last year = finished time → past simple negative: didn't work.", { "haven't worked": "last year is finished time: past simple.", "wasn't work": "wasn't + work is not English." }),
          Q("…that's why my marks ___ (not / be) really that good then.", ["weren't", "wasn't", "aren't"], "then = in the past; marks is plural → weren't.", { "wasn't": "marks is plural: weren't.", "aren't": "then = in the past." }, { alt: ["were not"] }),
          Q("I ___ (want) to pass my English exam successfully next week…", ["want", "am wanting", "wanted"], "want is a state verb: present simple, not continuous.", { "am wanting": "want is a state verb: no -ing.", wanted: "The wish is now (exam next week): present." }),
          Q("…so I ___ (study) harder this term.", ["am studying", "study", "studied"], "this term = a temporary situation now → present continuous.", { study: "this term (now, for a while): present continuous.", studied: "this term is now, not finished." }, { alt: ["'m studying"] }),
          Q("During my last summer holiday, my parents ___ (send) me to a language course in English Time.", ["sent", "have sent", "were sending"], "last summer holiday = finished time → past simple: sent.", { "have sent": "Finished time (last summer): past simple.", "were sending": "A complete action, not one in progress: sent." }),
          Q("It ___ (be) great…", ["was", "is", "has been"], "About last summer → past: was.", { is: "The course is over: was.", "has been": "Finished time: past simple." }),
          Q("…and I ___ (learn) a lot.", ["learned", "have learned", "was learning"], "A finished past event → past simple: learned (or learnt).", { "have learned": "The course is finished (last summer): past simple.", "was learning": "A complete result (a lot), not in progress." }, { alt: ["learnt"] }),
          Q("Before I ___ (go) to English Time…", ["went", "have gone", "go"], "Before + past simple: went.", { "have gone": "Finished time: past simple.", go: "This is the past: went." }),
          Q("…I ___ (not / enjoy) learning English.", ["didn't enjoy", "don't enjoy", "wasn't enjoy"], "Before the course (past) → didn't enjoy. (hadn't enjoyed is also possible.)", { "don't enjoy": "This is before the course, in the past.", "wasn't enjoy": "wasn't + enjoy is not English." }, { alt: ["did not enjoy", "hadn't enjoyed", "had not enjoyed"] }),
          Q("But while I ___ (do) the language course…", ["was doing", "did", "am doing"], "while + an action in progress in the past → past continuous: was doing.", { did: "while + past continuous: was doing.", "am doing": "The course was in the past." }),
          Q("…I ___ (meet) lots of new friends.", ["met", "was meeting", "have met"], "A finished action during the course → past simple: met.", { "was meeting": "The short action is past simple: met.", "have met": "It happened during last summer's course: met." }),
          Q("I ___ (notice) how important it is to speak foreign languages nowadays.", ["noticed", "was noticing", "notice"], "During the course, in the past → noticed. (have noticed is also possible.)", { "was noticing": "notice is a short action: noticed.", notice: "The noticing happened during the course: past." }, { alt: ["have noticed"] }),
          Q("I noticed how important it ___ (be) to speak foreign languages nowadays.", ["is", "was being", "has been"], "nowadays = a general fact now → is. (was is also possible after noticed.)", { "was being": "be (a state) is not used in the continuous here.", "has been": "nowadays = a fact now: is." }, { alt: ["was"] }),
          Q("Now, I ___ (have) much more fun learning English…", ["have", "had", "has"], "Now + a general state → present simple: have. (am having is also possible.)", { had: "Now → present.", has: "With I, the verb is have, not has." }, { alt: ["am having", "'m having"] }),
          Q("…than I ___ (have) before the course.", ["had", "have", "have had"], "before the course = the past → had.", { have: "before the course is the past.", "have had": "Finished time: past simple." }),
          Q("At the moment, I ___ (revise) English grammar.", ["am revising", "revise", "revised"], "At the moment → present continuous.", { revise: "At the moment: present continuous.", revised: "At the moment = now." }, { alt: ["'m revising"] }),
          Q("And I ___ (begin / already) to read the texts in my English textbooks again.", ["have already begun", "already began", "have already began"], "already + up to now → present perfect: have already begun (begin – began – begun).", { "already began": "With already (up to now), British English uses the present perfect.", "have already began": "begin – began – begun: have begun." }, { alt: ["'ve already begun", "have already started"] }),
          Q("I ___ (think) I will do one unit every week.", ["think", "am thinking", "thought"], "think = opinion, a state → present simple.", { "am thinking": "think (opinion) is a state verb: think.", thought: "It's my plan now: think." }),
          Q("I think I ___ (do) one unit every week.", ["will do", "do", "am doing"], "I think + will for a future decision or plan.", { do: "It's about the future: will do (or am going to do).", "am doing": "I think + will." }, { alt: ["'ll do", "am going to do", "'m going to do"] }),
          Q("My exam ___ (be) next week…", ["is", "are", "was"], "A timetable fact (an exam date) → present simple: is. (will be is also possible.)", { are: "exam is singular: is.", was: "next week is the future." }, { alt: ["will be"] }),
          Q("…so there ___ (not / be) any time to be lost.", ["isn't", "aren't", "wasn't"], "time is uncountable → isn't (there isn't any time).", { "aren't": "time is uncountable: isn't.", "wasn't": "This is about now: isn't." }, { alt: ["is not"] }),
          Q("If I ___ (pass) my exams successfully…", ["pass", "will pass", "passed"], "First conditional: If + present simple.", { "will pass": "No will after if: If I pass…", passed: "This is a real future possibility: If I pass…" }),
          Q("…I ___ (start) a new job in September.", ["will start", "start", "would start"], "First conditional: …, will + verb.", { start: "The result part needs will: I will start.", "would start": "would is for unreal situations; this is a real plan." }, { alt: ["'ll start"] }),
        ]
      },
    ]
  };
})();
