import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Principal.css';

function Signup() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mensagem, setMensagem] = useState('');
    const navigate = useNavigate();

    const URL_SIGNUP = 'http://localhost:8000/api/signup/';

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post(URL_SIGNUP, { username, email, password })
            .then(() => {
                navigate('/login');
            })
            .catch(err => {
                const erro = err.response?.data?.msg || 'Erro ao criar conta.';
                setMensagem(erro);
            });
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h2>Criar Conta</h2>

                <label htmlFor="username">Username</label>
                <input
                    id="username"
                    type="text"
                    placeholder="Escolhe um nome de utilizador"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <p></p>

                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="text"
                    placeholder="Escreve o teu email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <p></p>

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    placeholder="Escolhe uma password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <div className="form-buttons">
                    <input type="submit" value="Registar" className="buttons-default" />
                    <button
                        type="button"
                        className="buttons-default"
                        onClick={() => navigate('/login')}
                    >
                        Voltar
                    </button>
                </div>

                {mensagem && <p>{mensagem}</p>}
            </form>
        </div>
    );
}

export default Signup;