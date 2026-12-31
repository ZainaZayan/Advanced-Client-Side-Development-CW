import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

function Home() {
  return (
    <PageHeader
      title="Recipe Collection"
      description="Find something to cook, from quick snacks to weekend projects."
    >
      <Link className="btn btn-primary" to="/recipes">
        Browse all recipes
      </Link>
    </PageHeader>
  )
}

export default Home
