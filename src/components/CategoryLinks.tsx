import { Link } from 'react-router-dom'
import { CATEGORIES } from '../types/recipe'
import { CATEGORY_IMAGES } from '../utils/categoryImages'

/** One link for each category. Each opens the recipes page with only that category. */
function CategoryLinks() {
  return (
    <ul className="category-links">
      {CATEGORIES.map((category) => (
        <li key={category}>
          <Link className={`tab-${category.toLowerCase()}`} to={`/recipes/category/${category}`}>
            <img src={CATEGORY_IMAGES[category].photo} alt="" width={400} height={300} />
            {category}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default CategoryLinks
