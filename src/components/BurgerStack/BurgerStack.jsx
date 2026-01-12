// src/components/BurgerStack/BurgerStack.jsx

const BurgerStack = ({ ingredients }) => {
  return (
    <ul>
      {ingredients.length === 0 && <p>Add ingredients to your burger!</p>}
      {ingredients.map((item, index) => (
        <li key={index} style={{ backgroundColor: item.color }}>
          {item.name}
        </li>
      ))}
    </ul>
  );
};

export default BurgerStack;
