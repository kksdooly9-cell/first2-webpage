import { HashRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import RequireAuth from './components/RequireAuth.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { NoticeProvider } from './context/NoticeContext.jsx';
import Home from './pages/Home.jsx';
import Items from './pages/Items.jsx';
import ItemDetail from './pages/ItemDetail.jsx';
import { NewItem, EditItem } from './pages/ItemEditor.jsx';
import Login from './pages/Login.jsx';
import Profile from './pages/Profile.jsx';
import Guide from './pages/Guide.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><AuthProvider><NoticeProvider><Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="login" element={<Login />} />
      <Route path="guide" element={<Guide />} />
      <Route element={<RequireAuth />}>
        <Route path="items" element={<Items />} />
        <Route path="items/new" element={<NewItem />} />
        <Route path="items/:id" element={<ItemDetail />} />
        <Route path="items/:id/edit" element={<EditItem />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes></NoticeProvider></AuthProvider></HashRouter>;
}
