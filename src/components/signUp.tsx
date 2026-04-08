import { useSelector } from "react-redux";
import RazorpayDemo from "./razorPay";
import { useForm } from "react-hook-form";
import FormInput from "../utils/form/inputField";

type OrderFormData = {
    mobile: string;
    address: string;
};

const SignUp = () => {
    
    const { register, handleSubmit, formState: { errors, isValid } } = useForm<OrderFormData>({
        mode: "onChange"
    })

    const onSubmit = (data: OrderFormData) => {
        console.log("Form Data:", data);
        // call Razorpay / navigate here
    };


    const cartItem = useSelector((state: any) => state.card.items)

    console.log("cartItem", cartItem)

    let finalPrice = 0
    finalPrice = cartItem.reduce((total: number, item: any) => total + Number(item.price), 0)

    return (

        <form onSubmit={handleSubmit(onSubmit)}>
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


                <FormInput
                    label="Address"
                    name="address"
                    placeholder="Enter Address"
                    register={register}
                    rules={{
                        required: "Address is required",
                        minLength: {
                            value: 6,
                            message: "Address must be at least 6 characters",
                        },
                    }}
                    error={errors.address}
                />


                <h2 className="text-xl font-semibold text-center">
                    ₹ {Math.round(finalPrice)}
                </h2>

                {isValid && <RazorpayDemo finalPrice={Math.round(finalPrice)} />}

            </div>
        </form>
    )
}



export default SignUp;
