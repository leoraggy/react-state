  // ai.js

export async function getRecipeFromMock(ingredientsArr) {
  const ingredientsString = ingredientsArr.join(", ");

  // Simulate a 1-second network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return `
# Suggested Recipe: Pantry Pasta Surprise

Based on your ingredients (**${ingredientsString}**), I recommend making a **Creamy Chicken & Corn Pasta**.

### Ingredients
* ${ingredientsArr.join("\n* ")}
* Olive oil
* Salt and pepper

### Instructions
1. Cook the **pasta** in salted boiling water until al dente.
2. Sauté the **chicken** in a pan with your **main spices** until golden brown.
3. Stir in the **corn** and **heavy cream**, letting it simmer for 3-5 minutes until thickened.
4. Toss the pasta into the sauce and serve hot!
    `;
}
