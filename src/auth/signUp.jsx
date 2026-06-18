import { Formik, Form, Field } from "formik";
import supabase from "../config/supabase.config";
import { useNavigate } from "react-router-dom";

function Signup() {
    const navigate = useNavigate();
    return (
        <Formik initialValues={{
            email: "",
            password: "",
        }}
            onSubmit={async (values) => {
                console.log("Signup started", values);
                const { data, error } = await supabase.auth.signUp({
                    email: values.email,
                    password: values.password,
                });
                if (error) {
                    console.error("Auth signup error:", error);
                    alert(error.message)
                    return;
                }
                console.log("Auth signup successful, user:", data.user.id);
                
                const { error: insertError } = await supabase
                    .from("users")
                    .insert([
                        {
                            id: data.user.id,
                            email: values.email,
                            role: "user",
                        }
                    ])
                if (insertError) {
                    console.error("Insert error:", insertError);
                    alert("Error saving user profile: " + insertError.message);
                    return;
                }
                console.log("User profile saved successfully");
                alert("SignUp Successfull");

                navigate("/")
            }}
        >

            {
                () => (
                    <Form>
                        <h2>SignUp</h2>
                        <Field name="email"
                            type="email"
                            placeholder="email" />
                        <br />
                        <br />
                        <Field name="password"
                            type="password"
                            placeholder="Password" />
                        <br />
                        <br />
                        <button type="submit">
                            SignUp
                        </button>
                    </Form>
                )
            }
        </Formik>
    )
};
export default Signup