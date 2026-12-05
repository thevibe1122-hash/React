// list rendering = is used to display a list of items in a React component. 
//                It allows you to dynamically generate a list based on an array of data, 
//                making it easier to manage and update the content displayed in your application.


import List  from './list';

function App() {

   const fruits = [{id: 1, /*color: 'Red',*/ calories: 95},
                  {id: 2, name: 'Banana', color: 'Yellow', calories: 105},
                   {id: 3, name: 'Orange', color: 'Orange', calories: 162},
                   {id: 4, name: 'Grape', color: 'Purple', calories: 52}]
    const vegetables = [{id: 1, name: 'Carrot', color: 'Orange', calories: 41},
                  {id: 2, name: 'Broccoli', color: 'Green', calories: 55},
                   {id: 3, name: 'Spinach', color: 'Green', calories: 23},
                   {id: 4, name: 'Tomato', color: 'Red', calories: 18}]
    const Grains = [{id: 1, name: 'Rice', color: 'White', calories: 130},
                  {id: 2, name: 'Wheat', color: 'Brown', calories: 340},
                   {id: 3, name: 'Oats', color: 'Beige', calories: 389},
                   {id: 4, name: 'Barley', color: 'Light Brown', calories: 354}]
    const Dairy = [{id: 1, name: 'Milk', color: 'White', calories: 42},
                  {id: 2, name: 'Cheese', color: 'Yellow', calories: 402},
                   {id: 3, name: 'Yogurt', color: 'White', calories: 59},
                   {id: 4, name: 'Butter', color: 'Yellow', calories: 717}]
    const Protein = [{id: 1, name: 'Chicken', color: 'White', calories: 239},
                  {id: 2, name: 'Beef', color: 'Red', calories: 250},
                   {id: 3, name: 'Fish', color: 'Silver', calories: 206},
                   {id: 4, name: 'Eggs', color: 'White', calories: 155}]
    const Fats = [{id: 1, name: 'Olive Oil', color: 'Green', calories: 884},
                  {id: 2, name: 'Butter', color: 'Yellow', calories: 717},
                   {id: 3, name: 'Coconut Oil', color: 'White', calories: 862},
                   {id: 4, name: 'Avocado Oil', color: 'Green', calories: 884}]
    const Sweets = [{id: 1, name: 'Chocolate', color: 'Brown', calories: 546},
                  {id: 2, name: 'Candy', color: 'Various', calories: 387},
                   {id: 3, name: 'Ice Cream', color: 'Various', calories: 207},
                   {id: 4, name: 'Cake', color: 'Various', calories: 350}]
    const Beverages = [{id: 1, name: 'Water', color: 'Clear', calories: 0},
                  {id: 2, name: 'Juice', color: 'Various', calories: 45},
                   {id: 3, name: 'Soda', color: 'Various', calories: 150},
                   {id: 4, name: 'Coffee', color: 'Brown', calories: 2}]
    const Snacks = [{id: 1, name: 'Chips', color: 'Various', calories: 152},
                  {id: 2, name: 'Popcorn', color: 'Yellow', calories: 387},
                   {id: 3, name: 'Nuts', color: 'Various', calories: 607},
                   {id: 4, name: 'Pretzels', color: 'Brown', calories: 380}]
    const Condiments = [{id: 1, name: 'Ketchup', color: 'Red', calories: 20},
                  {id: 2, name: 'Mustard', color: 'Yellow', calories: 3},
                   {id: 3, name: 'Mayonnaise', color: 'White', calories: 94},
                   {id: 4, name: 'Soy Sauce', color: 'Brown', calories: 10}]
    const Spices = [{id: 1, name: 'Salt', color: 'White', calories: 0},
                  {id: 2, name: 'Pepper', color: 'Black', calories: 5},
                   {id: 3, name: 'Cinnamon', color: 'Brown', calories: 6},
                   {id: 4, name: 'Turmeric', color: 'Yellow', calories: 9}]
    const Herbs = [{id: 1, name: 'Basil', color: 'Green', calories: 22},
                  {id: 2, name: 'Parsley', color: 'Green', calories: 36},
                   {id: 3, name: 'Cilantro', color: 'Green', calories: 23},
                   {id: 4, name: 'Mint', color: 'Green', calories: 44}]
    const Legumes = [{id: 1, name: 'Lentils', color: 'Brown', calories: 116},
                  {id: 2, name: 'Chickpeas', color: 'Beige', calories: 164},
                   {id: 3, name: 'Black Beans', color: 'Black', calories: 227},
                   {id: 4, name: 'Kidney Beans', color: 'Red', calories: 225}]
    const Nuts = [{id: 1, name: 'Almonds', color: 'Brown', calories: 579},
                  {id: 2, name: 'Cashews', color: 'Beige', calories: 553},
                   {id: 3, name: 'Walnuts', color: 'Brown', calories: 654},
                   {id: 4, name: 'Pistachios', color: 'Green', calories: 562}]
    const Seeds = [{id: 1, name: 'Chia Seeds', color: 'Black', calories: 486},
                  {id: 2, name: 'Flax Seeds', color: 'Brown', calories: 534},
                   {id: 3, name: 'Pumpkin Seeds', color: 'Green', calories: 559},
                   {id: 4, name: 'Sunflower Seeds', color: 'Yellow', calories: 584}]
    const Legendairy =[]
  
  
  return(<>
  
    {fruits.length > 0 && <List items={fruits} category="Fruits" />}
    {vegetables.length > 0 && <List items={vegetables} /*category="Vegetables" */ />}
    {Grains.length > 0 && <List items={Grains} category="Grains" />}
    {Dairy.length > 0 && <List items={Dairy} category="Dairy" />}
    {Protein.length > 0 && <List items={Protein} category="Protein" />}
    { Fats.length > 0 && <List /*items={Fats}*/ category="Fats" />} 
    {Snacks.length > 0 && <List items={Snacks} category="Snacks" />}
    {Sweets.length > 0 && <List items={Sweets} category="Sweets" />}
    {Beverages.length > 0 && <List items={Beverages} category="Beverages" />}
    {Condiments.length > 0 && <List items={Condiments} category="Condiments" />}
    {Herbs.length > 0 && <List items={Herbs} category="Herbs" />}
    {Legumes.length > 0 && <List items={Legumes} category="Legumes" />}
    {Nuts.length > 0 && <List items={Nuts} category="Nuts" />}
    {Seeds.length > 0 && <List items={Seeds} category="Seeds" />}
    {Spices.length > 0 && <List items={Spices} category="Spices" />}
    {Legendairy.length > 0 && <List items={Legendairy} category="Legendairy" />}
    </>
  )
}



export default App


