
import { Fieldset } from 'primereact/fieldset';

const About = () => {
    return (
        <div className="p-2">
            <h2 className="text-3xl font-semibold mb-4 text-900">Sobre o Projeto</h2>
            <Fieldset legend="Objetivo Acadêmico">
                <p className="m-0 text-700">
                    Este projeto simula um website com múltiplas páginas para praticar a configuração de 
                    <strong> React Router</strong>, <strong>Layouts Compartilhados</strong> e 
                    utilização de <strong>Parâmetros de URL</strong>.
                </p>
            </Fieldset>
            
            <div className="mt-4 surface-100 p-3 border-round border-left-3 border-blue-500">
                <span className="font-bold">Tecnologias:</span> React, PrimeReact, PrimeFlex e PrimeIcons.
            </div>
        </div>
    );
};

export default About;