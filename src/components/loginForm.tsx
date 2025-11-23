const LoginForm = () => {
    return (  
        <form id="theForm">
            <div>
                <div className="inputs">
                    <label htmlFor="email">Email: </label>
                    <input type="text" id="email" name="email" autoComplete="off" defaultValue={"testqweasd@gmail.com"}/>
                </div>

                <div className="inputs">
                    <label htmlFor="password">Password: </label>
                    <input type="text" id="password" name="password" autoComplete="off" defaultValue={"123"}/>
                </div>
            </div>

            <button className="loginBtn">Submit</button>
        </form>
    );
}
 
export default LoginForm;