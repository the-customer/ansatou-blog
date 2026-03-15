import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/home/page'
import LoginPage from './pages/login/page'
import DashboardPage from './pages/dashboard/page'
import FriendPage from './pages/friends/page'
import ArticlePage from './pages/articles/page'
import { AuthProvider } from './context/AuthContext'


function App() {
  return (
    <BrowserRouter>
    <AuthProvider>
        <Routes>
          <Route path='/' element={<HomePage/>} />
          <Route path='/login' element={ <LoginPage/> }/>
          <Route path='/dashboard' element={ <DashboardPage/> }/>
          <Route path='/friends' element={ <FriendPage/> }/>
          <Route path='/articles' element={ <ArticlePage/> }/>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
