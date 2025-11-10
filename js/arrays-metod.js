// 1
const friends = ["Mango", "Poly", "Kiwi", "Ajax"];
let string = "";
// for
for (let i = 0; i < friends.length; i += 1) {
  string += friends[i];
  if (i < friends.length - 1) {
    string += ',';
  }
}
console.log(string); 
// join
const strings = friends.join(',');
console.log(strings);

// 2
const cards = [
  "Карточка -1",
  "Карточка -2",
  "Карточка -3",
  "Карточка -4",
  "Карточка -5",
];

cards.push("Карточка -6");
console.log(cards)

cards.splice(2, 1)
console.log(cards)

const cardToUpdate = 'Карточка-4';
const indexToUpdate = cards.indexOf(cardToUpdate);

if (indexToUpdate !== -1) {
  cards.splice(indexToUpdate, 1);
}
console.log(cards);