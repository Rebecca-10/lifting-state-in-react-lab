import Ingredient from '../Ingredient/Ingredient';

const BurgerStack = ({ ingredients, removeIngredient }) => {
  return (
    <ul>
      {ingredients.length === 0 && <p>No Ingredients</p>}

      {ingredients.map((ingredient, index) => (
        <Ingredient
          key={index}
          ingredient={ingredient}
          onClick={() => removeIngredient(index)}
          buttonLabel="X"
        />
      ))}
    </ul>
  );
};

export default BurgerStack;
