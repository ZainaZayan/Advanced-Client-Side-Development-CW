import type { Category } from '../types/recipe'

interface CategoryTabProps {
  category: Category
}

// the coloured tab on a photo. tab-lunch, tab-dinner and the others are in App.css
function CategoryTab({ category }: CategoryTabProps) {
  return <p className={`category-tab tab-${category.toLowerCase()}`}>{category}</p>
}

export default CategoryTab
