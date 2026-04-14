import { useRecoilState } from "recoil";
import userState from "./atomUser";
function UserInfo() {
    const [user, setUser] = useRecoilState(userState);

    if (!user) return <p>Chưa login</p>;

    return (
        <>
            <p>Xin chào: {user.username}</p>
            <button onClick={() => setUser(null)}>Logout</button>
        </>
    );
}
export default UserInfo