import { Formik, Form, Field } from "formik";
import supabase from "../config/supabase.config";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    return (
        <>
            <Formik
                initialValues={{ email: "", password: "" }}

                onSubmit={async (values) => {
                    console.log("FORM SUBMIT HO GAYA", values);
                    const { data, error } =
                        await supabase.auth.signInWithPassword({
                            email: values.email,
                            password: values.password
                        });

                    if (error) {
                        alert(error.message);
                        console.error("Login error:", error);
                        return;
                    }

                    const user = data.user;
                    console.log("User logged in:", user.id);

                    const { data: profile, error: profileError } = await supabase
                        .from("users")
                        .select("*")
                        .eq("id", user.id)
                        .single();

                    if (profileError) {
                        console.error("Profile fetch error:", profileError);
                        alert("Error fetching user profile");
                        return;
                    }

                    console.log("User profile:", profile);

                    if (profile?.role === "admin") {
                        console.log("Navigating to admin");
                        navigate("/admin");
                    } else {
                        console.log("Navigating to user");
                        navigate("/user");
                    }
                }}>

                {() => (
                    <Form>
                        <h2>Login</h2>
                        <Field name="email" placeholder="Email" />
                        <br />
                        <Field name="password" placeholder="Password" type="password" />
                        <br />
                        <button type="submit">Login</button>
                    </Form>
                )}
            </Formik>
        </>
    );
}
export default Login;