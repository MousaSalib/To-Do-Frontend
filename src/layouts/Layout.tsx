import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pr-5 pl-5 pt-20 bg-gradient-to-b from-gray-900 via-blue-900 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(white,transparent_1px)] bg-[length:20px_20px] animate-stars opacity-40"></div>
        <div className="absolute inset-0 bg-[radial-gradient(white,transparent_1px)] bg-[length:30px_30px] animate-stars-slow opacity-20"></div>
        <div className="max-w-6xl mx-auto mt-6 mb-10">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default Layout;
