import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Principal.css';

function Login() {
    const [email, setEmail] = useState('');

    const [password, setPassword] = useState('');

    const [mensagem, setMensagem] = useState('');

    const navigate = useNavigate();

    const URL_LOGIN = 'http://localhost:8000/api/login/';

    const getCSRFToken = () => {
        return document.cookie
            .split('; ')
            .find(row => row.startsWith('csrftoken='))
            ?.split('=')[1];
    };

    const handleLogin = (e) => {
        e.preventDefault();

        axios.post(
            URL_LOGIN,
            { email, password },
            {
                headers: { 'X-CSRFToken': getCSRFToken() },
                withCredentials: true,
            }
        )
            .then(res => {
                if (res.data.is_superuser) {
                    navigate('/admin');
                } else {
                    navigate('/reserva');
                }
            })
            .catch(err => {
                const erro = err.response?.data?.msg || 'Email ou password inválidos.';
                setMensagem(erro);
            });
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleLogin}>
                <h2>Iniciar Sessão</h2>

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
                    placeholder="Escreve a tua password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <div className="form-buttons">
                    <input type="submit" value="Login" className="buttons-default" />
                    <button
                        type="button"
                        className="buttons-default"
                        onClick={() => navigate('/signup')}
                    >
                        Criar Conta
                    </button>
                    <button
                        type="button"
                        className="buttons-default"
                        onClick={() => navigate('/')}
                    >
                        Voltar
                    </button>
                </div>

                {mensagem && <p>{mensagem}</p>}
            </form>
        </div>
    );
}

export default Login;