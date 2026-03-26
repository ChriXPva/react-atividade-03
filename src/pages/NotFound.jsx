import { Button } from 'primereact/button';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-column align-items-center justify-content-center py-8">
            <i className="pi pi-exclamation-triangle text-red-500 text-6xl mb-4"></i>
            <h1 className="text-4xl text-900 mb-2">Página não encontrada!</h1>
            <p className="text-600 mb-5 text-center">A rota que você tentou acessar não existe ou foi movida.</p>
            <Button label="Ir para Home" icon="pi pi-home" onClick={() => navigate('/')} />
        </div>
    );
};

export default NotFound;