import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'
import { formatMinutes } from '../utils/formatMinutes'
import { TOP_DISHES } from '../utils/topDishes'
import { totalMinutes } from '../utils/totalMinutes'

const SHOW_TIME = 5000 // 5 seconds

interface TopDishesProps {
  recipes: Recipe[]
}

// one big dish at a time, moving in a circle: after the last one it starts again
function TopDishes({ recipes }: TopDishesProps) {
  const [current, setCurrent] = useState(0) // the position of the dish we see now
  const [moving, setMoving] = useState(true)

  // % brings us back to 0 after the last dish
  const count = TOP_DISHES.length
  const next = (current + 1) % count
  const previous = (current + count - 1) % count
  const recipe = recipes.find((item) => item.id === TOP_DISHES[current].recipeId)

  // go to the next dish after 5 seconds, until the user picks one
  useEffect(() => {
    if (moving) {
      const timer = setTimeout(() => setCurrent(next), SHOW_TIME)
      return () => clearTimeout(timer)
    }
  }, [next, moving])

  // pressing a dot shows that dish and stops the moving, so they can look at it
  function chooseDish(index: number) {
    setCurrent(index)
    setMoving(false)
  }

  // App.css puts "before" on the left, "now" in the middle and "after" on the right
  function getPlace(index: number) {
    if (index === current) {
      return 'now'
    }
    return index === previous ? 'before' : 'after'
  }

  return (
    <section className="top-dishes" aria-label="Top dishes">
      <div className="dish-notes">
        {recipe && (
          <>
            <p className="marker">
              <Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link>
            </p>
            <p className="marker">
              {formatMinutes(totalMinutes(recipe))}, {recipe.difficulty.toLowerCase()}
            </p>
          </>
        )}
      </div>
      {/* the name is already in the text, so the pictures have an empty alt */}
      <div className="dish-pictures">
        {TOP_DISHES.map((dish, index) => (
          <img key={dish.recipeId} src={dish.picture} alt="" className={getPlace(index)} />
        ))}
      </div>
      <div className="dish-dots">
        {TOP_DISHES.map((dish, index) => (
          <button
            key={dish.recipeId}
            type="button"
            aria-label={`Show dish ${index + 1}`}
            aria-current={index === current}
            onClick={() => chooseDish(index)}
          />
        ))}
      </div>
    </section>
  )
}

export default TopDishes
