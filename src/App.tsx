import { Route, Routes } from "react-router-dom";
import { pageFlags } from "./content/site";
import { Layout } from "./components/Layout";
import About from "./pages/About";
import Achievements from "./pages/Achievements";
import Admissions from "./pages/Admissions";
import Contact from "./pages/Contact";
import Faculty from "./pages/Faculty";
import Gallery from "./pages/Gallery";
import Home from "./pages/Home";
import Notices from "./pages/Notices";
import Events from "./pages/Events";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

/**
 * A page whose flag in `pageFlags` is off keeps its component here but is not
 * routed, so an old link lands on the not-found page instead of an empty page.
 * Turn the flag on and the page and its nav item both come back.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="admissions" element={<Admissions />} />
        {pageFlags.faculty && <Route path="faculty" element={<Faculty />} />}
        {pageFlags.notices && <Route path="notices" element={<Notices />} />}
        {pageFlags.events && <Route path="events" element={<Events />} />}
        <Route path="achievements" element={<Achievements />} />
        {pageFlags.gallery && <Route path="gallery" element={<Gallery />} />}
        {pageFlags.admin && <Route path="admin" element={<Admin />} />}
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
