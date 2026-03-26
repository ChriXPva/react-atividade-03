import { Outlet } from 'react-router-dom';
import Header from './Header';

const Layout = () => {
    return (
        <div className="min-h-screen flex flex-column bg-gray-50">
            <Header />
            <main className="flex-grow-1 p-4 md:p-6">
                <div className="surface-card p-4 shadow-2 border-round">
                    <Outlet />
                </div>
            </main>

            <footer className="bg-primary text-white p-3 text-center font-medium">
                <i className="pi pi-code mr-2"></i>
                Christian Ximenes - UFC Computer Engineering
            </footer>
        </div>
    );
};

export default Layout;