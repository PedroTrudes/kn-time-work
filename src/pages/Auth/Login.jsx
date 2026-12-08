import FormLogin from "../../components/forms/FormLogin"
import './index.css'

function Login(){
    return (
        <div className="containerLogin">
            <div className="containerFormLogin">
                <FormLogin />
            </div>
            <div className="containerLoginCarrossel">
                <div>
                    <span>Banner numero 1</span>
                </div>
                <div>
                    <span>Bannero numero 2</span>
                </div>
            </div>
        </div>
    )
}

export default Login