import { AnimatePresence, motion } from "framer-motion"
import { Outlet, useLocation, useOutlet } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"
import { EASE } from "../../lib/motion"

export default function Layout() {
  const { pathname } = useLocation()
  // Capture the current page so the old one can fade out while the new one is prepared.
  const outlet = useOutlet()

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo({ top: 0, left: 0 })}>
        <motion.main
          key={pathname}
          className="flex-1 pt-[72px]"
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {outlet ?? <Outlet />}
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  )
}
