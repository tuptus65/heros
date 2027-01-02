import FlashToast from "~/components/FlashToast";
import AppNavigation from "./AppNavigation";

function AdminLayout({ children }) {

  return (
  <div id="app-layout" className="bg-gray-50 min-h-screen flex flex-col">
    <AppNavigation />
    <main className="w-full flex-1 flex flex-col">
      {children}
    </main>
    <FlashToast />
  </div>
  );
}

export default AdminLayout;