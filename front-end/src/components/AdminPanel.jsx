import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Principal.css';

const URL_USER = 'http://localhost:8000/api/user/';
const URL_CAMPOS = 'http://localhost:8000/api/campos/';
const URL_RESERVAS = 'http://localhost:8000/api/admin/reservas/';

function AdminPanel() {
    const [isSuperuser, setIsSuperuser] = useState(false);
    const [campos, setCampos] = useState([]);
    const [reservas, setReservas] = useState([]);
    const [inputs, setInputs] = useState({ nome: '', modalidade: '', preco: '' });
    const [msg, setMsg] = useState('');
    const navigate = useNavigate();

    const getCSRFToken = () =>
        document.cookie.split('; ').find(r => r.startsWith('csrftoken='))?.split('=')[1];

    const config = () => ({
        headers: { 'X-CSRFToken': getCSRFToken() },
        withCredentials: true,
    });

    const carregarDados = () => {
        axios.get(URL_CAMPOS).then(res => setCampos(res.data));
        axios.get(URL_RESERVAS, { withCredentials: true }).then(res => setReservas(res.data));
    };

    useEffect(() => {
        axios.get(URL_USER, { withCredentials: true })
            .then(res => {
                if (res.data.is_superuser) {
                    setIsSuperuser(true);
                    carregarDados();
                }
            })
            .catch(() => setIsSuperuser(false));
    }, []);

    const changeHandler = (e) => {
        setInputs({ ...inputs, [e.target.name]: e.target.value });
    };

    const submitHandler = (e) => {
        e.preventDefault();
        axios.post(URL_CAMPOS, inputs, config())
            .then(() => {
                setMsg('Campo criado!');
                setInputs({ nome: '', modalidade: '', preco: '' });
                carregarDados();
            })
            .catch(() => setMsg('Erro ao criar campo.'));
    };

    const apagar = (url, texto) => {
        axios.delete(url, config())
            .then(() => {
                setMsg(texto);
                carregarDados();
            })
            .catch(() => setMsg('Erro ao apagar.'));
    };

    if (!isSuperuser) {
        return (
            <div className="login-container">
                <div className="login-form">
                    <h2>Acesso Restrito</h2>
                    <p className="texto-homepage">Reservado a administradores.</p>
                    <button type="button" className="buttons-default" onClick={() => navigate('/')}>Voltar</button>
                </div>
            </div>
        );
    }

    return (
        <div className="login-container">
            <div className="login-form" style={{ width: '850px' }}>
                <h2>Painel de Administração</h2>
                {msg && <p >{msg}</p>}

                <h3>Novo Campo</h3>
                <form onSubmit={submitHandler} style={{ display: 'flex', flexDirection: 'column' }}>
                    <label>Nome:</label>
                    <input type="text" name="nome" value={inputs.nome} onChange={changeHandler} required />

                    <label>Modalidade:</label>
                    <input type="text" name="modalidade" value={inputs.modalidade} onChange={changeHandler} required />

                    <label>Preço (€/h):</label>
                    <input type="number" step="0.01" name="preco" value={inputs.preco} onChange={changeHandler} required />

                    <div className="form-buttons">
                        <button type="submit" className="buttons-default">Criar</button>
                    </div>
                </form>

                <h3>Campos</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Modalidade</th>
                            <th>Preço</th>
                            <th>Ações</th></tr>
                    </thead>
                    <tbody>
                        {campos.map(c => (
                            <tr key={c.id}>
                                <td>{c.nome}</td>
                                <td>{c.modalidade}</td>
                                <td>{c.preco}€</td>
                                <td>
                                    <button
                                        type="button"
                                        className="buttons-default"
                                        onClick={() => apagar(`${URL_CAMPOS}${c.id}/`, 'Campo apagado.')}
                                    >
                                        Apagar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <h3>Reservas</h3>
                <table>
                    <thead>
                        <tr><th>Utilizador</th>
                            <th>Campo</th>
                            <th>modalidade</th>
                            <th>Data</th>
                            <th>Hora</th>
                            <th>Ações</th></tr>
                    </thead>
                    <tbody>
                        {reservas.map(r => (
                            <tr key={r.id}>
                                <td>{r.utilizador}</td>
                                <td>{r.campo}</td>
                                <td>{r.modalidade}</td>
                                <td>{r.data}</td>
                                <td>{r.hora}</td>
                                <td>
                                    <button
                                        type="button"
                                        className="buttons-default"
                                        onClick={() => apagar(`${URL_RESERVAS}${r.id}/`, 'Reserva cancelada.')}
                                    >
                                        Cancelar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="form-buttons">
                    <button type="button" className="buttons-default" onClick={() => navigate('/')}>Voltar</button>
                </div>
            </div>
        </div>
    );
}

export default AdminPanel;