import { useState } from 'react'
import { Link } from 'react-router-dom'

import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'

function CadastroForm() {
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [confirmarSenha, setConfirmarSenha] = useState('')
    const [aceitouTermos, setAceitouTermos] = useState(false)
    const [erro, setErro] = useState('')
    const [mensagem, setMensagem] = useState('')

    function aoSubmeter(event) {
        event.preventDefault()
        setErro('')
        setMensagem('')

        if (!nome.trim()) {
            setErro('Informe seu nome.')
            return
        }
        if (!email.trim()) {
            setErro('Informe seu e-mail.')
            return
        }
        if (!senha) {
            setErro('Informe sua senha.')
            return
        }
        if (senha.length < 6) {
            setErro('A senha precisa ter pelo menos 6 caracteres.')
            return
        }
        if (!confirmarSenha) {
            setErro('Confirme sua senha.')
            return
        }
        if (senha !== confirmarSenha) {
            setErro('As senhas não conferem.')
            return
        }
        if (!aceitouTermos) {
            setErro('É preciso aceitar os termos de uso.')
            return
        }

        setMensagem('Cadastro válido!')
    }

    return (
        <Card className="w-full max-w-[420px] flex flex-col gap-5">
            <h1 className="font-display font-bold text-xl text-center">Criar conta</h1>
            <form onSubmit={aoSubmeter} className="flex flex-col gap-4" noValidate>
                <Input
                    label="Nome"
                    id="nome"
                    name="nome"
                    type="text"
                    placeholder="Seu nome"
                    autoComplete="name"
                    value={nome}
                    onChange={(event) => setNome(event.target.value)}
                />
                <Input
                    label="E-mail"
                    id="email"
                    name="email"
                    type="email"
                    placeholder="voce@exemplo.com"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />
                <Input
                    label="Senha"
                    id="senha"
                    name="senha"
                    type="password"
                    placeholder="Mínimo de 6 caracteres"
                    autoComplete="new-password"
                    value={senha}
                    onChange={(event) => setSenha(event.target.value)}
                />
                <Input
                    label="Confirmar senha"
                    id="confirmarSenha"
                    name="confirmarSenha"
                    type="password"
                    placeholder="Digite a senha novamente"
                    autoComplete="new-password"
                    value={confirmarSenha}
                    onChange={(event) => setConfirmarSenha(event.target.value)}
                />
                <label htmlFor="termos" className="flex items-center gap-2 text-sm text-on-surface-muted">
                    <input
                        id="termos"
                        name="termos"
                        type="checkbox"
                        checked={aceitouTermos}
                        onChange={(event) => setAceitouTermos(event.target.checked)}
                        className="size-4 accent-primary"
                    />
                    Aceito os termos de uso
                </label>
                {erro && (
                    <p role="alert" className="text-danger text-sm">
                        {erro}
                    </p>
                )}
                {mensagem && (
                    <p role="status" className="text-on-surface text-sm font-semibold">
                        {mensagem}
                    </p>
                )}
                <Button type="submit" variant="primary">
                    Cadastrar
                </Button>
            </form>
            <p className="text-center text-sm text-on-surface-muted">
                Já tem conta?{' '}
                <Link to="/login" className="text-primary-pressed hover:text-primary">
                    Entrar
                </Link>
            </p>
        </Card>
    )
}

export { CadastroForm }
