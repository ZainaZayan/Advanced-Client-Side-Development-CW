import type { Recipe } from '../types/recipe'
import { formatMinutes } from '../utils/formatMinutes'
import { totalMinutes } from '../utils/totalMinutes'

interface RecipeFactsProps {
  recipe: Recipe
  /** Also shows the separate times and the number of servings. */
  detailed?: boolean
}

function RecipeFacts({ recipe, detailed = false }: RecipeFactsProps) {
  const facts = [
    { label: 'Category', value: recipe.category },
    { label: 'Difficulty', value: recipe.difficulty },
    { label: 'Total time', value: formatMinutes(totalMinutes(recipe)) },
  ]

  if (detailed) {
    facts.push(
      { label: 'Preparation', value: formatMinutes(recipe.prepMinutes) },
      { label: 'Cooking', value: formatMinutes(recipe.cookMinutes) },
      { label: 'Servings', value: String(recipe.servings) },
    )
  }

  return (
    <dl className="recipe-facts">
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default RecipeFacts
