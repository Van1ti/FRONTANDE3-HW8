//1
const friends = ['Mango', 'Polly', 'Kiwi', 'Ajax'];

let string = '';

for (let i = 0; i < friends.length; i += 1) {
  string += friends[i];

  if (i !== friends.length - 1) {
    string += ',';
  }
}

console.log(string);

const stringJoin = friends.join(',');

console.log(stringJoin);

//2

const cards = [
  'Карточка-1',
  'Карточка-2',
  'Карточка-3',
  'Карточка-4',
  'Карточка-5',
];

console.log(cards);

const cardToRemove = 'Карточка-3';
const index = cards.indexOf(cardToRemove);

cards.splice(index, 1);

console.log(cards);


const cardToInsert = 'Карточка-6';
const insertIndex = 3;

cards.splice(insertIndex, 0, cardToInsert);

console.log(cards);

const cardToUpdate = 'Карточка-4';
const updateIndex = cards.indexOf(cardToUpdate);

cards.splice(updateIndex, 1, 'Оновлена-картка-4');

console.log(cards);