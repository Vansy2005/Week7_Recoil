import { useSetRecoilState } from "recoil";
import userState from "./atomUser";
function Login() {
    const setUser = useSetRecoilState(userState);

    const handleLogin = () => {
        setUser({ username: "Sy" }); // giả lập
    };

    return <button onClick={handleLogin}>Login</button>;
}
export default Login;