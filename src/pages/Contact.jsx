
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Button } from 'primereact/button';

const Contact = () => {
    return (
        <div className="max-w-30rem mx-auto">
            <h2 className="text-center mb-4">Entre em Contato</h2>
            <div className="flex flex-column gap-3">
                <span className="p-float-label">
                    <InputText id="name" className="w-full" />
                    <label htmlFor="name">Nome Completo</label>
                </span>
                <span className="p-float-label">
                    <InputText id="email" className="w-full" />
                    <label htmlFor="email">E-mail</label>
                </span>
                <span className="p-float-label">
                    <InputTextarea id="msg" rows={4} className="w-full" />
                    <label htmlFor="msg">Sua Mensagem</label>
                </span>
                <Button label="Enviar Mensagem" icon="pi pi-send" />
            </div>
        </div>
    );
};

export default Contact;