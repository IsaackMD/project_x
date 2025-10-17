import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from "react-router-dom";
// import App from './App.jsx'
import { Header } from './components/header'
import { HeaderSection } from './components/headerSection';
import { ValuesSection } from './components/values-section';
import { PurposeSection } from './components/purpuseSection';
import { GallerySection } from './components/gallerySection';
import { ContactSection } from './components/contact-section';
import { Footer } from './components/footer';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Header></Header>
    <HeaderSection></HeaderSection>
    <ValuesSection></ValuesSection>
    <PurposeSection></PurposeSection>
    <GallerySection></GallerySection>
    <ContactSection></ContactSection>
    <Footer></Footer>
    </BrowserRouter>
  </StrictMode>,
)
