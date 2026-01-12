// src/components/IngredientList/IngredientList.jsx

const IngredientList = ({ ingredients, addIngredient }) => {
  return (
    <ul>
      {ingredients.map((item, index) => (
        <li key={index}>
          {item.name}
          <button
            style={{ backgroundColor: item.color }}
            onClick={() => addIngredient(item)}
          >
            Add
          </button>
        </li>
      ))}
    </ul>
  );
};

export default IngredientList;
