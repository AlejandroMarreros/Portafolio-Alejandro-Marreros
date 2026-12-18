import { optimizePublicImages } from "../utils/optimizePublicImages";
import { lazy, Suspense } from "react";

import {
  Routes,
  Route,
  Outlet,
  useNavigate,
  useParams
} from "react-router-dom";

import Navbar from "../components/layout/Navbar/Navbar";
import Hero from "../components/sections/Hero/Hero";
import About from "../components/sections/About/About";
import Experience from "../components/sections/Experience/Experience";
import Projects from "../components/sections/Projects/Projects";
import Contact from "../components/sections/Contact/Contact";
import Footer from "../components/layout/Footer/Footer";

import SectionBackground from "../components/ui/SectionBackground";
import FloatingContact from "../components/ui/Button";

import SessionGuard from "../components/cms/SessionGuard";
import { supabase } from "../lib/supabaseClient";

const ADMIN_ID =
  "48b7eb36-dd0a-4eac-9d2c-add417cfdfb7";

const Login = lazy(
  () => import("../components/cms/Login/Login")
);

const CmsLayout = lazy(
  () => import("../components/Dashboard/CMS/CmsLayout")
);

const Dashboard = lazy(
  () => import("../components/Dashboard/CMS/Dashboard")
);

function RouteLoader() {
  return (
    <div
      role="status"
      style={{
        padding: 24,
        color: "#00eaff",
        textAlign: "center"
      }}
    >
      Cargando CAPIBARA-CODEX...
    </div>
  );
}

function PublicPortfolio({ data }) {

  const projects = Array.isArray(data.projects)
    ? data.projects
    : data.projects?.items || [];

  return (
    <>
      <Navbar data={data.navbar} />

      {data.hero?.visible && (
        <SectionBackground variant="logo">
          <Hero data={data.hero} />
        </SectionBackground>
      )}

      {data.about?.visible && (
        <SectionBackground variant="lightning">
          <About data={data.about} />
        </SectionBackground>
      )}

      {data.experience?.visible && (
        <SectionBackground variant="logo">
          <Experience data={data.experience} />
        </SectionBackground>
      )}

      {data.projects && (
        <SectionBackground variant="lightning">
          <Projects projects={projects} />
        </SectionBackground>
      )}

      {data.contact?.visible !== false && (
        <SectionBackground variant="logo">
          <Contact data={data.contact} />
        </SectionBackground>
      )}

      {Array.isArray(data.technologies) && data.technologies.some(t => t.visible !== false) && <SectionBackground variant="lightning"><section className="cc-public-tech" id="technologies"><h2>Tecnologías</h2><div>{data.technologies.filter(t => t.visible !== false).map((t,i)=><span key={t.id||i}>{t.icon && /^(https?:|\/)/.test(t.icon) && <img src={t.icon} alt="" loading="lazy"/>}{t.name}</span>)}</div></section></SectionBackground>}
      <SectionBackground variant={Array.isArray(data.technologies) && data.technologies.some(t => t.visible !== false) ? "logo" : "lightning"}>
        <Footer data={data.footer || { links: [] }} contact={data.contact} />
      </SectionBackground>

      <FloatingContact data={data.contact} />

      <Suspense fallback={null}>
        <Outlet />
      </Suspense>
    </>
  );
}

function LoginRoute({ setIsAdmin }) {

  const navigate = useNavigate();

  const handleLogin = async () => {

    const { data, error } =
      await supabase.auth.getUser();

    if (error || data.user?.id !== ADMIN_ID) {

      setIsAdmin(false);
      await supabase.auth.signOut();

      alert("Usuario no autorizado.");
      return;
    }

    setIsAdmin(true);
    navigate("/admin", { replace: true });
  };

  return (
    <Login
      cerrar={() => navigate("/", { replace: true })}
      alIngresarOk={handleLogin}
    />
  );
}

function AdminPage({
  portfolioData,
  setPortfolioData
}) {

  const { page } = useParams();

  return (
    <Dashboard
      activePage={page || "dashboard"}
      portfolioData={portfolioData}
      setPortfolioData={setPortfolioData}
    />
  );
}

export default function AppRoutes({
  portfolioData,
  publicData,
  setPortfolioData,
  isAdmin,
  adminLoading,
  setIsAdmin,
  logout
}) {

  return (
    <Suspense fallback={<RouteLoader />}>

      <Routes>

        <Route
          path="/"
          element={
            <PublicPortfolio data={optimizePublicImages(publicData || portfolioData)} />
          }
        >

          <Route index element={null} />

          <Route
            path="login"
            element={
              <LoginRoute setIsAdmin={setIsAdmin} />
            }
          />

          <Route
            path="reset-password"
            element={<Login key="password-reset" reset />}
          />

        </Route>

        <Route
          path="/admin"
          element={
            <SessionGuard isAdmin={isAdmin || adminLoading}>
              {adminLoading ? <RouteLoader /> : <CmsLayout
                portfolioData={portfolioData}
                setPortfolioData={setPortfolioData}
                setIsAdminMode={setIsAdmin}
                logout={logout}
              />}
            </SessionGuard>
          }
        >

          <Route
            index
            element={
              <AdminPage
                portfolioData={portfolioData}
                setPortfolioData={setPortfolioData}
              />
            }
          />

          <Route
            path=":page"
            element={
              <AdminPage
                portfolioData={portfolioData}
                setPortfolioData={setPortfolioData}
              />
            }
          />

        </Route>

      </Routes>

    </Suspense>
  );
}
