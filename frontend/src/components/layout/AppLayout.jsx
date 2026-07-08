import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import PageContainer from "./PageContainer";

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <PageContainer>
          {children}
        </PageContainer>
      </div>
    </div>
  );
}