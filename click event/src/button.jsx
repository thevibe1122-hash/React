import PropTypes from 'prop-types';

function Buttons() {
  const colors = ['red', 'blue', 'green', 'yellow', 'orange', 'purple'];
  let index = -1
  const handleClick = () => {
     window.alert('Button clicked!');
  }

  const handleClick2 = (colors) => {
  
  index = index >= colors.length ? 0 :index + 1
   const body = document.querySelector('body');
   body.style.backgroundColor = colors[index];
   console.log(index);
  }

  const handleClick3 = (e) => { e.target.textContent = 'Clicked!'; }

  return (
    <button onClick={ (e) => handleClick3(e) } onDoubleClick={ () => handleClick2(colors) } >
      Click Me
    </button>
  );
}

export default Buttons;