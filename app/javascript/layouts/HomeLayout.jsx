function HomeLayout({ children }) {

  return (
   <div id="app-layout" className="bg-gray-50 min-h-screen flex flex-col">
      <main className="container mx-auto flex-1 flex flex-col">
        {children}
      </main>
    </div>
  );
}

export default HomeLayout;