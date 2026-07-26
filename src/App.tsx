import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Listings from './pages/Listings'
import ListingDetail from './pages/ListingDetail'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Profile from './pages/Profile'
import PostListing from './pages/PostListing'
import BookSiteVisit from './pages/BookSiteVisit'
import GetCallback from './pages/GetCallback'
import PropertyGuide from './pages/PropertyGuide'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import { Shell } from './components/Shell'
import ScrollToTop from './utils/ScrollToTop'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Shell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listings" element={<Listings />} />
          <Route path="/listing/:id" element={<ListingDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/post" element={<PostListing />} />
          <Route path="/book-site-visit" element={<BookSiteVisit />} />
          <Route path="/consultation" element={<GetCallback title="Personal Consultation" description="Get expert advice tailored to your needs" />} />
          <Route path="/home-loan" element={<GetCallback title="Home Loan Assistance" description="Get the best rates and offers" />} />
          <Route path="/legal-advice" element={<GetCallback title="Legal Advisory" description="Expert legal help and verification" />} />
          <Route path="/property-guide" element={<PropertyGuide />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Shell>
    </Router>
  )
}

export default App
