import PropTypes from 'prop-types';

function List(props) {
    PropTypes.checkPropTypes(List.propTypes, props, 'prop', 'List');

    const itemList = props.items || [];
    const category = props.category|| 'Category';
    const listItems =itemList.map(item => <li key={item.id || 'N/A'}>
                                              {item.name|| 'N/A'}: &nbsp;
                                              <b>{item.calories|| 'N/A'}</b>
    </li>)



       return(
       <>
          <div className="list-container">
            <ol >  
              <h1>{category}</h1>
                  {listItems}
            </ol> 
          </div>
        </>
      )
//     const fruits = [{id: 1, name: 'Apple', color: 'Red', calories: 95},
//                   {id: 2, name: 'Banana', color: 'Yellow', calories: 105},
//                   {id: 3, name: 'Orange', color: 'Orange', calories: 162},
//                   {id: 4, name: 'Grape', color: 'Purple', calories: 52}]

//     const ListItems = fruits.sort((a, b) => b.calories - a.calories).map((fruit) => (
//         <li key={fruit.id}>
//             {fruit.name} - {fruit.color} - {fruit.calories} calories
//         </li>
//     ));


//   return (
//     <div className="list-container">
//       <h1>List of Fruits</h1>
//       <ul>
//         {ListItems}
//       </ul>
//     </div>
    
//   );
// }

// function ListLow() {
//     const fruits = [{id: 1, name: 'Apple', color: 'Red', calories: 95},
//                   {id: 2, name: 'Banana', color: 'Yellow', calories: 105},
//                   {id: 3, name: 'Orange', color: 'Orange', calories: 162},
//                   {id: 4, name: 'Grape', color: 'Purple', calories: 52}]

//     const lowCalFruit = fruits.filter((fruit) => fruit.calories < 100).map((fruit) => (
//         <li key={fruit.id}>
//             {fruit.name} - {fruit.color} - {fruit.calories} calories
//         </li>
//     ));


//   return (
//     <div className="list-container">
//       <h1>List of Low-Calorie Fruits</h1>
//       <ul>
//         {lowCalFruit}
//       </ul>
//     </div>
    
//   );
// }

// function ListHigh() {
//     const fruits = [{id: 1, name: 'Apple', color: 'Red', calories: 95},
//                   {id: 2, name: 'Banana', color: 'Yellow', calories: 105},
//                   {id: 3, name: 'Orange', color: 'Orange', calories: 162},
//                   {id: 4, name: 'Grape', color: 'Purple', calories: 52}]


//     const highCalFruit = fruits.filter((fruit) => fruit.calories >= 100).map((fruit) => (
//         <li key={fruit.id}>
//             {fruit.name} - {fruit.color} - {fruit.calories} calories
//         </li>
//     ));

//   return (
//     <div className="list-container">
//       <h1>List of High-Calorie Fruits</h1>
//       <ul>
//         {highCalFruit}
//       </ul>
//     </div>
    
//   );
// }


// export {List, ListLow, ListHigh };
}

List.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      calories: PropTypes.number.isRequired
    })
  ).isRequired,
  category: PropTypes.string.isRequired
};

export  default List