import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import RequireAuth from './components/RequireAuth'
import Favourites from './pages/Favourites'
import Home from './pages/Home'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import RecipeDetail from './pages/RecipeDetail'
import Recipes from './pages/Recipes'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="recipes" element={<Recipes />} />
        <Route path="recipes/category/:category" element={<Recipes />} />
        <Route path="recipes/:id" element={<RecipeDetail />} />
        <Route path="login" element={<Login />} />
        <Route element={<RequireAuth />}>
          <Route path="favourites" element={<Favourites />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
