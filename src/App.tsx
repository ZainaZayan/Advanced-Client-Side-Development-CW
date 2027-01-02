import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import RequireAuth from './components/RequireAuth'
import Favourites from './pages/Favourites'
import Home from './pages/Home'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import RecipeDetail from './pages/RecipeDetail'
import RecipeEdit from './pages/RecipeEdit'
import RecipeNew from './pages/RecipeNew'
import Recipes from './pages/Recipes'

function App() {
  return (
    <Routes>
      {/* every page sits inside the same layout */}
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="recipes" element={<Recipes />} />
        <Route path="recipes/category/:category" element={<Recipes />} />
        <Route path="recipes/:id" element={<RecipeDetail />} />
        <Route path="login" element={<Login />} />
        {/* only logged in users can open the pages in here */}
        <Route element={<RequireAuth />}>
          <Route path="favourites" element={<Favourites />} />
          <Route path="recipes/new" element={<RecipeNew />} />
          <Route path="recipes/:id/edit" element={<RecipeEdit />} />
        </Route>
        {/* any other address */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
