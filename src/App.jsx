import { lazy, Suspense, useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import Cursor from './components/Cursor.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import PageWave from './components/PageWave.jsx'
import {
  CategorySkeleton,
  ContactSkeleton,
  HomeSkeleton,
  ProductSkeleton,
  ProductsSkeleton,
  StorySkeleton,
} from './components/Skeletons.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const Products = lazy(() => import('./pages/Products.jsx'))
const Category = lazy(() => import('./pages/Category.jsx'))
const Product = lazy(() => import('./pages/Product.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

const page = (Page, Skeleton) => (
  <Suspense fallback={<Skeleton />}>
    <Page />
  </Suspense>
)

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={page(Home, HomeSkeleton)} />
          <Route path="/products" element={page(Products, ProductsSkeleton)} />
          <Route path="/products/:category" element={page(Category, CategorySkeleton)} />
          <Route path="/product/:slug" element={page(Product, ProductSkeleton)} />
          <Route path="/about" element={page(About, StorySkeleton)} />
          <Route path="/contact" element={page(Contact, ContactSkeleton)} />
          <Route path="*" element={page(NotFound, StorySkeleton)} />
        </Routes>
      </main>
      <Footer />
      <PageWave />
      <Cursor />
    </HashRouter>
  )
}
