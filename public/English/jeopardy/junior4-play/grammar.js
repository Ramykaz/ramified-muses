/* Amazing Family 4: a / an / some / any word lists.
   One thing: [word, picture, "a" | "an", trap note (optional)].
   More than one (plural): [word, picture, place].
   Can't count (uncountable): [word, picture, place]. */
window.JR4G = {
  one: [
    ["apple", "🍎", "an"], ["egg", "🥚", "an"], ["orange", "🍊", "an"], ["elephant", "🐘", "an"],
    ["owl", "🦉", "an"], ["octopus", "🐙", "an"], ["umbrella", "☂️", "an"], ["ice cream", "🍦", "an"],
    ["onion", "🧅", "an"], ["eagle", "🦅", "an"], ["ant", "🐜", "an"], ["alien", "👽", "an"],
    ["astronaut", "🧑‍🚀", "an"], ["island", "🏝️", "an"], ["envelope", "✉️", "an"], ["olive", "🫒", "an"],
    ["igloo", "🧊", "an"], ["airport", "✈️", "an"], ["amusement park", "🎡", "an"], ["English book", "📘", "an"],
    ["old man", "👴", "an", "The next word is old. It starts with o, a vowel sound, so we say an old man."],
    ["orange cat", "🐈", "an", "The next word is orange. It starts with o, a vowel sound, so we say an orange cat."],
    ["banana", "🍌", "a"], ["carrot", "🥕", "a"], ["tomato", "🍅", "a"], ["watermelon", "🍉", "a"],
    ["fork", "🍴", "a"], ["spoon", "🥄", "a"], ["knife", "🔪", "a"], ["sandwich", "🥪", "a"],
    ["pizza", "🍕", "a"], ["bear", "🐻", "a"], ["lion", "🦁", "a"], ["gorilla", "🦍", "a"],
    ["dolphin", "🐬", "a"], ["kangaroo", "🦘", "a"], ["parrot", "🦜", "a"], ["shark", "🦈", "a"],
    ["whale", "🐋", "a"], ["panda", "🐼", "a"], ["penguin", "🐧", "a"], ["hamster", "🐹", "a"],
    ["drum", "🥁", "a"], ["comb", "🪮", "a"], ["toothbrush", "🪥", "a"], ["museum", "🏛️", "a"],
    ["hospital", "🏥", "a"], ["bakery", "🥐", "a"], ["cinema", "🎬", "a"], ["bus stop", "🚏", "a"],
    ["T-shirt", "👕", "a"], ["clock", "🕰️", "a"], ["key", "🔑", "a"], ["picnic", "🧺", "a"],
    ["unicorn", "🦄", "a", "Unicorn starts with u, but we say it like you-nicorn. That is not a vowel sound, so we say a unicorn."],
    ["university", "🎓", "a", "University starts with u, but we say it like you-niversity. That is not a vowel sound, so we say a university."],
    ["big apple", "🍎", "a", "The next word is big, not apple. Big starts with b, so we say a big apple."],
    ["small egg", "🥚", "a", "The next word is small, not egg. Small starts with s, so we say a small egg."],
  ],
  many: [
    ["apples", "🍎", "on the table"], ["eggs", "🥚", "in the fridge"], ["olives", "🫒", "on the plate"],
    ["carrots", "🥕", "in the fridge"], ["tomatoes", "🍅", "in the salad"], ["bananas", "🍌", "in the bag"],
    ["oranges", "🍊", "on the table"], ["sandwiches", "🥪", "in my lunchbox"], ["cookies", "🍪", "in the box"],
    ["grapes", "🍇", "in the bowl"], ["potatoes", "🥔", "in the kitchen"], ["lemons", "🍋", "in the fridge"],
    ["cherries", "🍒", "in the bowl"], ["sweets", "🍬", "in my bag"], ["books", "📚", "in the library"],
    ["pencils", "✏️", "in my pencil case"], ["toys", "🧸", "in my room"], ["keys", "🔑", "in my pocket"],
    ["coins", "🪙", "in my pocket"], ["penguins", "🐧", "at the zoo", 1], ["lions", "🦁", "at the zoo", 1],
    ["parrots", "🦜", "in the jungle", 1], ["sheep", "🐑", "on the farm", 1], ["cows", "🐄", "on the farm", 1],
    ["forks", "🍴", "on the table"], ["spoons", "🥄", "on the table"], ["chairs", "🪑", "in the classroom"],
    ["flowers", "🌷", "in the garden", 1], ["trees", "🌳", "in the park", 1], ["fish", "🐟", "in the sea"],
  ],
  much: [
    ["milk", "🥛", "in the fridge"], ["bread", "🍞", "on the table"], ["cheese", "🧀", "in the fridge"],
    ["water", "💧", "in the bottle"], ["juice", "🧃", "in the fridge"], ["honey", "🍯", "in the kitchen"],
    ["butter", "🧈", "in the fridge"], ["pasta", "🍝", "on my plate"], ["rice", "🍚", "on my plate"],
    ["meat", "🥩", "in the fridge"], ["coffee", "☕", "in the cup"], ["tea", "🍵", "in the cup"],
    ["salt", "🧂", "on the table"], ["cereal", "🥣", "in the bowl"], ["soap", "🧼", "in the bathroom"],
    ["shampoo", "🧴", "in the bathroom"], ["toothpaste", "🦷", "in the bathroom"], ["money", "💰", "in my pocket"],
    ["snow", "❄️", "in the garden", 1], ["jam", "🍓", "on my bread"], ["orange juice", "🍊", "in the glass"],
  ],
  // Food for the fridge game: countable plural or not
  fridge: [
    ["eggs", "🥚", 1], ["apples", "🍎", 1], ["carrots", "🥕", 1], ["tomatoes", "🍅", 1], ["olives", "🫒", 1],
    ["bananas", "🍌", 1], ["lemons", "🍋", 1], ["grapes", "🍇", 1], ["sandwiches", "🥪", 1], ["cookies", "🍪", 1],
    ["milk", "🥛", 0], ["cheese", "🧀", 0], ["butter", "🧈", 0], ["juice", "🧃", 0], ["honey", "🍯", 0],
    ["meat", "🥩", 0], ["water", "💧", 0], ["bread", "🍞", 0], ["pasta", "🍝", 0], ["rice", "🍚", 0],
  ],
};
