import { useForm } from "react-hook-form";
import FormInput from "../utils/form/inputField";
import { useState } from "react";
import { Toast } from "../utils/toast";
import { useNavigate } from "react-router-dom";


type SignInFormData = {
    mobile: string;
    otp: string;
};


const SignIn = () => {

    const { register, watch, formState: { errors } } = useForm<SignInFormData>({
        mode: "onChange"
    })

    const [showOtp, setshowOtp] = useState(false)
    const otpValue = watch("otp");
    const mobileValue = watch("mobile");
    const navigate = useNavigate()


    const sendOtp = () => {
        setshowOtp(true)
    }

    const verifyOtp = () => {
        if (otpValue?.length === 6) {
            console.log("OTP:", otpValue);
            Toast.fire({
                icon: "success",
                title: "OTP Verified ✅",
            });

            localStorage.setItem("username","account")

            navigate("/")
        } else {
            Toast.fire({
                icon: "error",
                title: "Invalid OTP ❌",
            });
        }
    };



    return (

        <form>
            <div className="max-w-sm mx-auto m-10 p-6 bg-gray-100 rounded-2xl shadow-md space-y-4">

                <h1 className="text-2xl font-bold text-center">
                    Welcome to KFC
                </h1>

                <FormInput
                    label="Mobile Number"
                    name="mobile"
                    placeholder="Enter Mobile Number"
                    maxLength={10}
                    register={register}
                    rules={{
                        required: "Mobile number is required",
                        pattern: {
                            value: /^[6-9]\d{9}$/,
                            message: "Enter valid 10-digit mobile number",
                        },
                    }}
                    error={errors.mobile}
                />

                {mobileValue?.length == 10 && <button type="button" className="bg-red-600 addButton" onClick={sendOtp}>Send OTP</button>}


                {showOtp && <FormInput
                    label="OTP"
                    name="otp"
                    maxLength={6}
                    placeholder="Enter OTP"
                    register={register}
                    rules={{
                        required: "OTP is required",
                        minLength: { value: 6, message: "OTP must be 6 characters" },
                        maxLength: { value: 6, message: "OTP must be 6 characters" },
                        pattern: { value: /^\d{6}$/, message: "OTP must content charaters only" },
                    }}
                    error={errors.otp}
                />}

                {otpValue?.length == 6 && <button type="button" className="bg-red-600 addButton mx-auto" onClick={verifyOtp} disabled={!otpValue || otpValue.length !== 6}
                >Verify OTP</button>}


            </div>
        </form>
    )

}

export default SignIn;
