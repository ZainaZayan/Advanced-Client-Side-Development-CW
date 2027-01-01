import type { Category } from '../types/recipe'

interface CategoryTabProps {
  category: Category
}

function CategoryTab({ category }: CategoryTabProps) {
  return <span className={`card-tab tab-${category.toLowerCase()}`}>{category}</span>
}

export default CategoryTab
