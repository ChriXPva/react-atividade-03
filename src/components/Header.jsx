import React from 'react';
import { Menubar } from 'primereact/menubar';
import { NavLink } from 'react-router-dom';

const Header = () => {
    const itemRenderer = (item) => (
        <NavLink 
            to={item.url} 
            className={({ isActive }) => 
                `flex align-items-center p-menuitem-link ${isActive ? 'bg-primary-reverse text-primary font-bold border-bottom-2 border-primary' : 'text-700'}`
            }
            style={{ textDecoration: 'none' }}
        >
            <span className={`${item.icon} mr-2`}></span>
            <span>{item.label}</span>
        </NavLink>
    );

    const items = [
        { label: 'Home', icon: 'pi pi-home', url: '/', template: itemRenderer },
        { label: 'Sobre', icon: 'pi pi-info-circle', url: '/about', template: itemRenderer },
        { label: 'Contato', icon: 'pi pi-envelope', url: '/contact', template: itemRenderer },
        { label: 'Meu Perfil', icon: 'pi pi-user', url: '/user/552198', template: itemRenderer }
    ];

    return (
        <header className="shadow-2 sticky top-0 z-5">
            <Menubar model={items} className="border-none border-bottom-1 surface-border" />
        </header>
    );
};

export default Header;