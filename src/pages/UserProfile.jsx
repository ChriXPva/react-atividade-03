
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';

const UserProfile = () => {
    const { id } = useParams();
    
    const navigate = useNavigate();

    const header = (
        <div className="flex align-items-center justify-content-center bg-primary-reverse p-4 border-round-top">
            <i className="pi pi-user text-6xl text-primary"></i>
        </div>
    );

    const footer = (
        <div className="flex flex-wrap justify-content-end gap-2">
            <Button 
                label="Editar" 
                icon="pi pi-pencil" 
                className="p-button-outlined p-button-secondary" 
            />
            <Button 
                label="Voltar para Home" 
                icon="pi pi-home" 
                className="p-button-raised" 
                onClick={() => navigate('/')} 
            />
        </div>
    );

    return (
        <div className="flex justify-content-center align-items-center py-5">
            <Card 
                title="Perfil do Desenvolvedor" 
                subTitle="Engenharia de Computação - UFC" 
                style={{ width: '100%', maxWidth: '450px' }} 
                className="shadow-3"
                header={header}
                footer={footer}
            >
                <div className="flex flex-column gap-3">
                    <div className="flex align-items-center border-bottom-1 surface-border pb-2">
                        <i className="pi pi-id-card mr-3 text-xl text-primary"></i>
                        <div>
                            <span className="block text-500 font-medium mb-1">Matrícula</span>
                            <span className="text-900 font-bold text-xl">{id}</span>
                        </div>
                    </div>
                    <p className="m-0 line-height-3 text-700">
                        Desenvolvedor focado em soluções robustas utilizando React e integração com microcontroladores. 
                        Atualmente explorando as capacidades do PrimeReact para interfaces acadêmicas.
                    </p>
                </div>
            </Card>
        </div>
    );
};

export default UserProfile;