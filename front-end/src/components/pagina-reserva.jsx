import { useState, useEffect } from 'react';
import axios from 'axios';
import './Principal.css';

const horasDisponiveis = [
    "08:00", "09:00", "10:00", "11:00", "12:00",
    "13:00", "14:00", "15:00", "16:00", "17:00",
    "18:00", "19:00", "20:00", "21:00", "22:00"
];

function ReservaCampo() {
    const [campos, setCampos] = useState([]);
    const [reservas, setReservas] = useState([]);
    const [inputs, setInputs] = useState({ campo: "", data: "", hora: "" });
    const [mensagem, setMensagem] = useState("");

    const URL_CAMPOS = 'http://localhost:8000/api/campos/';
    const URL_RESERVAS = 'http://localhost:8000/api/reservas/';

    const getCSRFToken = () => {
        return document.cookie
            .split('; ')
            .find(row => row.startsWith('csrftoken='))
            ?.split('=')[1];
    };

    const carregarReservas = () => {
        axios.get(URL_RESERVAS, { withCredentials: true })
            .then(res => setReservas(res.data))
            .catch(err => console.error('Erro ao carregar reservas:', err));
    };

    useEffect(() => {
        axios.get(URL_CAMPOS)
            .then(res => setCampos(res.data))
            .catch(err => console.error('Erro ao carregar campos:', err));

        carregarReservas();
    }, []);

    const changeHandler = (e) => {
        setInputs({ ... inputs, [e.target.name]: e.target.value });
    };

    const submitHandler = (e) => {
        e.preventDefault();

        axios.post(URL_RESERVAS, inputs, {
            headers: { 'X-CSRFToken': getCSRFToken() },
            withCredentials: true
        })
            .then(res => {
                setMensagem(res.data.msg);
                setInputs({ campo: "", data: "", hora: "" });
                carregarReservas();
            })
            .catch(err => {
                const erro = err.response?.data?.msg || "Erro ao efetuar reserva. Verifica se estás autenticado.";
                setMensagem(erro);
            });
    };

    const campoSelecionado = campos.find(c => String(c.id) === String(inputs.campo));

    return (
        <div className="login-container">
            <div className="login-form">
                <form onSubmit={submitHandler} style={{ display: 'flex', flexDirection: 'column' }}>
                    <h2>Reservar Campo</h2>

                    <label htmlFor="campo">Campo:</label>
                    <select
                        id="campo"
                        name="campo"
                        value={inputs.campo}
                        onChange={changeHandler}
                        required
                    >
                        <option value="">-- Seleciona um campo --</option>
                        {campos.map(c => (
                            <option key={c.id} value={c.id}>
                                {c.nome} ({c.modalidade}) — {c.preco}€/h
                            </option>
                        ))}
                    </select>

                    <label htmlFor="data">Data:</label>
                    <input
                        id="data"
                        name="data"
                        type="date"
                        value={inputs.data}
                        onChange={changeHandler}
                        required
                    />

                    <label htmlFor="hora">Hora:</label>
                    <select
                        id="hora"
                        name="hora"
                        value={inputs.hora}
                        onChange={changeHandler}
                        required
                    >
                        <option value="">-- Seleciona uma hora --</option>
                        {horasDisponiveis.map(h => (
                            <option key={h} value={h}>
                                {h}
                            </option>
                        ))}
                    </select>

                    {campoSelecionado && (
                        <p className="texto-homepage">
                            Preço: <strong>{campoSelecionado.preco}€ / hora</strong>
                        </p>
                    )}

                    <div className="form-buttons">
                        <button type="submit" className="buttons-default">
                            Confirmar Reserva
                        </button>
                    </div>

                    {mensagem && <p className="texto-homepage">{mensagem}</p>}
                </form>

                <h3>Reservas Marcadas</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Utilizador</th>
                            <th>Campo</th>
                             <th>modalidade</th>
                            <th>Data</th>
                            <th>Hora</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reservas.map(r => (
                            <tr key={r.id}>
                                <td>{r.utilizador}</td>
                                <td>{r.campo}</td>
                                <td>{r.modalidade}</td>
                                <td>{r.data}</td>
                                <td>{r.hora}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ReservaCampo;