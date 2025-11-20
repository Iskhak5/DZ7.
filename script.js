const orders = [
  {
    id: 1,
    customer: "Jhon",
    items: [
      { name: "Ноутбук",  price: 50000, quantity: 1 },
      { name: "Мышь",     price: 1500,  quantity: 2 }
    ]
  },
  {
    id: 2,
    customer: "Alan",
    items: [
      { name: "Телефон", price: 30000, quantity: 1 },
      { name: "Чехол",   price: 1000,  quantity: 3 }
    ]
  },
  {
    id: 3,
    customer: "Jane",
    items: [
      { name: "Клавиатура", price: 2500,  quantity: 1 },
      { name: "Монитор",    price: 12000, quantity: 1 }
    ]
  }
];

var bestOrdersSum = 0
var bestCustomer
var totalSum = 0
for(var i = 0; i < orders.length; i++){
    var sum = 0
    for(var j = 0; j < orders[i].items.length; j++){
        sum += orders[i].items[j].price * orders[i].items[j].quantity
    }
    if(sum > bestOrdersSum){
        bestCustomer = orders[i].customer
    }
    totalSum += sum
    console.log(`Сумма на которую закупился ${orders[i].customer} : ${sum}`);
    
}``
console.log(`Общий доход магазина ${totalSum}`)
console.log(`Луший покупатель ${bestCustomer}`);
var popularItemsQuantity = 0
var ordersList = []
var popularItem
for(var i = 0; i < orders.length; i++){
    for(var j = 0; j < orders[i].items.length; j++){
        
            ordersList.push(orders[i].items[j].name)
          
            if(orders[i].items[j].quantity > popularItemsQuantity){ 
             
              popularItem = orders[i].items[j].name
              popularItemsQuantity = orders[i].items[j].quantity
            }
     }
}

console.log(`Список товаров : ${ordersList}`)
console.log(`Количество проданых товаров : ${popularItemsQuantity}`)
console.log(`Самый популярный товар : ${popularItem}`);




























