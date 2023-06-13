let question = 'سێڤ';
const a = [{
  id: 1,
  en: "apple",
  ku: 'سێڤ',
},
{
  id: 2,
  en: "orange",
  ku: 'پرتەقال',
},
{
  id: 3,
  en: "coconut",
  ku: 'گیز',
},
{
  id: 4,
  en: "grape",
  ku: 'تری',
},
{
  id: 5,
  en: "melon",
  ku: 'گوندور',
}
];

const result = a.filter((fruit) => fruit.en === question || fruit.ku === question).slice(0, 2);

console.log(result);
// Output: [
//   { id: 1, en: 'apple', ku: 'سێڤ' },
//   { id: 2, en: 'orange', ku: 'پرتەقال' }
// ]
