import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import AdminLayout from "../layout/AdminLayout";
import Home from "../../page/home/Home";
import Vision from "../../page/about/Vision";
import Mission from "../../page/about/Mission";
import CoreValue from "../../page/about/CoreValue";
import BoardOfDirectors from "../../page/about/BoardOfDirectors";
import Products from "../../page/business/Products";
import Livestock from "../../page/business/Livestock";
import Poultry from "../../page/business/Poultry";
import Sustainability from "../../page/sustainability/Sustainability";
import Gallery from "../../page/gallery/Gallery";
import BusinessPartner from "../../page/partner/BusinessPartner";
import Careers from "../../page/careers/Careers";
import Contact from "../../page/contact/Contact";
import Dashboard from "../../page/admin/dashboard/Dashboard";
import ManageGallery from "../../page/admin/gallery/ManageGallery";
import ManageProducts from "../../page/admin/products/ManageProducts";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* MAIN SITE */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />

          <Route path="about/vision" element={<Vision />} />
          <Route path="about/mission" element={<Mission />} />
          <Route path="about/core-value" element={<CoreValue />} />
          <Route path="about/board" element={<BoardOfDirectors />} />

          <Route path="business/products" element={<Products />} />
          <Route path="business/livestock" element={<Livestock />} />
          <Route path="business/poultry" element={<Poultry />} />

          <Route path="sustainability" element={<Sustainability />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="partner" element={<BusinessPartner />} />
          <Route path="careers" element={<Careers />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        {/* ADMIN */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="gallery" element={<ManageGallery />} />
          <Route path="products" element={<ManageProducts />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}