import { Routes, Route } from 'react-router-dom'
import { DemoModalProvider } from './context/DemoModalContext'
import { LandingPage } from './pages/LandingPage'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import { TermsAndConditions } from './pages/TermsAndConditions'
import { DeleteAccount } from './pages/DeleteAccount'
import { RouteEffects } from './components/RouteEffects'

export default function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route
          path="/"
          element={
            <DemoModalProvider>
              <LandingPage />
            </DemoModalProvider>
          }
        />
        {/* Direct link for ads and posts: the landing page with the Book a demo form already open. */}
        {['/book-demo', '/book', '/demo'].map((path) => (
          <Route
            key={path}
            path={path}
            element={
              <DemoModalProvider>
                <LandingPage openForm />
              </DemoModalProvider>
            }
          />
        ))}
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/deleteaccount" element={<DeleteAccount />} />
        <Route path="/delete-account" element={<DeleteAccount />} />
        <Route path="/account-deletion" element={<DeleteAccount />} />
      </Routes>
    </>
  )
}
