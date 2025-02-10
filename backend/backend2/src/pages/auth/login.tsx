import { useRouter } from "next/router";
import { googleSignIn } from "@/firebase/auth";

const Login = () => {
  const router = useRouter();

  const handleGoogleLogin = async () => {
    try {
      const user = await googleSignIn();
      console.log("Google User Info:", user);
      router.push("/dashboard");
    } catch (error: any) {
      alert("Google Login Failed: " + error.message);
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <button onClick={handleGoogleLogin}>Sign in with Google</button>
    </div>
  );
};




export default Login;
