import Header from '@/app/ui/header';
import SideNav from '@/app/ui/sidenav';
import Footer from '@/app/ui/footer';

export default function Layout({ children }) {
  return (
    <>
    <div className="flex flex-col h-screen">
        <Header />
        <div className="flex flex-col h-screen md:flex-row md:overflow-hidden">
        <div className="w-full flex-none md:w-64">
            <SideNav />
        </div>
        <div className="grow p-6 md:overflow-y-auto md:p-12">{children}</div>
        </div>
        <Footer />
    </div>
    </>
  );
}