
import { Button } from 'primereact/button';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="text-center py-5">
            <i className="pi pi-home text-blue-500 text-6xl mb-3"></i>
            
            <h1 className="text-900 font-bold text-4xl mb-2">Bem-vindo ao Sistema</h1>
            
            <p className="text-600 line-height-3 mb-5 max-w-30rem mx-auto">
                Esta é a página inicial do projeto de rotas para a disciplina de Engenharia de Computação da UFC. 
                Explore as funcionalidades de navegação e layouts.
            </p>
            
            <div className="flex justify-content-center gap-3">
                <Button 
                    label="Saiba Mais" 
                    icon="pi pi-search" 
                    className="p-button-raised" 
                    onClick={() => navigate('/about')}
                />
                
                <Button 
                    label="Contato" 
                    icon="pi pi-envelope" 
                    className="p-button-outlined" 
                    onClick={() => navigate('/contact')}
                />
            </div>

            <div className="grid mt-8 text-left">
                <div className="col-12 md:col-4">
                    <div className="p-3 shadow-1 border-round surface-card">
                        <i className="pi pi-bolt text-yellow-500 mb-2"></i>
                        <div className="text-900 font-medium mb-1">Rápido</div>
                        <span className="text-600">Navegação instantânea entre rotas.</span>
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-3 shadow-1 border-round surface-card">
                        <i className="pi pi-shield text-green-500 mb-2"></i>
                        <div className="text-900 font-medium mb-1">Seguro</div>
                        <span className="text-600">Tratamento de rotas inválidas (404).</span>
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-3 shadow-1 border-round surface-card">
                        <i className="pi pi-cog text-blue-500 mb-2"></i>
                        <div className="text-900 font-medium mb-1">Flexível</div>
                        <span className="text-600">Parâmetros de URL dinâmicos.</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;