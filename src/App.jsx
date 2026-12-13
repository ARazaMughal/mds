import React, { useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { SiteFooter, SiteHeader } from "./SiteLayout.jsx";
import { products } from "./data/products.js";
import { LanguageProvider, useLanguage } from "./i18n.jsx";
import {
  CatalogPage,
  ContactPage,
  HomePage,
  ProductDetailPage,
} from "./pages.jsx";

function PageEffects() {
  const { pathname, hash } = useLocation();
  const { t } = useLanguage();
  const route = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const product = products.find((item) => item.href === route);
  const title = product
    ? `${t(product.name)} | ${t("MDS Engineering Works")}`
    : {
        "/": t("MDS Engineering Works | Agricultural Machinery, Okara"),
        "/products/": t("Our Machinery | MDS Engineering Works"),
        "/flour-machines/": t("Flour & Grain Machines | MDS Engineering Works"),
        "/contact/": t("Contact MDS Engineering Works | Okara, Pakistan"),
      }[route] || t("MDS Engineering Works | Okara, Pakistan");

  useEffect(() => {
    document.title = title;
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, title]);

  return null;
}

function AppRoutes() {
  const { pathname } = useLocation();
  const route = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const theme =
    route === "/"
      ? "site-shell--home"
      : route === "/oil-expeller/"
        ? "site-shell--oil"
        : route === "/wheat-grinder/"
          ? "site-shell--chakki"
          : "";

  return (
    <div className={`site-shell ${theme}`}>
      <PageEffects />
      <SiteHeader />
      <div key={pathname} className="page-transition">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/index.html" element={<Navigate replace to="/" />} />
          <Route
            path="/products.html"
            element={<Navigate replace to="/products/" />}
          />
          <Route
            path="/flour_related_machines.html"
            element={<Navigate replace to="/flour-machines/" />}
          />
          <Route
            path="/wheat_grinder_23-45.html"
            element={<Navigate replace to="/wheat-grinder/?size=23%2F45" />}
          />
          <Route
            path="/wheat_grinder_50.html"
            element={<Navigate replace to="/wheat-grinder/" />}
          />
          <Route
            path="/oil_expeller.html"
            element={<Navigate replace to="/oil-expeller/" />}
          />
          <Route
            path="/livestock_feed_pellet.html"
            element={<Navigate replace to="/livestock-feed-pellet/" />}
          />
          <Route
            path="/wheat_grader.html"
            element={<Navigate replace to="/wheat-grader/" />}
          />
          <Route
            path="/contact.html"
            element={<Navigate replace to="/contact/" />}
          />
          <Route path="/products/" element={<CatalogPage />} />
          <Route
            path="/flour-machines/"
            element={<CatalogPage flourOnly />}
          />
          {products.map((product) => (
            <Route
              key={product.href}
              path={product.href}
              element={<ProductDetailPage product={product} />}
            />
          ))}
          <Route path="/contact/" element={<ContactPage />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </div>
      <SiteFooter />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AppRoutes />
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
