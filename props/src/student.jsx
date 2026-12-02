import PropTypes from 'prop-types';

function Student(props) {
  // React 19 no longer runs propTypes automatically for function components.
  PropTypes.checkPropTypes(Student.propTypes, props, 'prop', 'Student');

  // Function-component defaultProps are no longer applied in React 19.
  const {
    name = 'Guest',
    age = 0,
    ID = 'N/A',
    Is_student = false,
  } = props;

  return (
    <div className="student">
      <h1> Name: {name}</h1>
      <h2> Age: {age}</h2>
      <h3> ID: {ID}</h3>
      <h3>Is Student: {Is_student ? 'Yes' : 'No'}</h3>
    </div>
  );
}

Student.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number,
  ID: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  Is_student: PropTypes.bool,
    };
export default Student;