import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Divisions from './pages/Divisions';
import DivisionDetail from './pages/DivisionDetail';
import Services from './pages/Services';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Machinery from './pages/Machinery';
import Team from './pages/Team';
import Stats from './pages/Stats';
import Partners from './pages/Partners';
import Credentials from './pages/Credentials';
import Contact from './pages/Contact';
import ScrollToTop from './components/ScrollToTop';

function App() {
    return (
        <>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<About />} />
                    <Route path="divisions" element={<Divisions />} />
                    <Route path="divisions/:slug" element={<DivisionDetail />} />
                    <Route path="services" element={<Services />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="projects/:id" element={<ProjectDetail />} />
                    <Route path="machinery" element={<Machinery />} />
                    <Route path="team" element={<Team />} />
                    <Route path="stats" element={<Stats />} />
                    <Route path="partners" element={<Partners />} />
                    <Route path="credentials" element={<Credentials />} />
                    <Route path="contact" element={<Contact />} />
                </Route>
            </Routes>
        </>
    );
}

export default App;
