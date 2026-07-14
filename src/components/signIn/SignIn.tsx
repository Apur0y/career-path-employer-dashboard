/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from "react-hook-form";
import Input from "../shared/Input";
import Logo from "../shared/Logo";
import logingirl from "../../assets/logingirl.jpg";
import { useNavigate } from "react-router-dom";
import { useSignInMutation } from "../../redux/features/auth/auth";
import { toast } from "sonner";
import { useState } from "react";
import LoadingButton from "../shared/LoadingButton";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

interface FormData {
  email: string;
  password: string;
}
interface DecodedToken {
  role: string;
  // other token claims...
}
export default function Loginform() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();
  const navigate = useNavigate();
  const [sigInUser] = useSignInMutation();
  const [log, setLog] = useState(false);

  const onSubmit = async (data: FormData) => {
     setLog(true);
    try {
      const response = await sigInUser(data).unwrap();
      console.log(response);
      
      if (response?.success) {
        const accessToken = response?.data?.accessToken;
        
        // Decode the token to check the role
        const decodedToken = jwtDecode<DecodedToken>(accessToken);
        const userRole = decodedToken.role;
        
        // Check if role is allowed (example: only allow 'EMPLOYER' and 'ADMIN')
        const allowedRoles = ['EMPLOYEE', ];
        
        if (!allowedRoles.includes(userRole)) {
          toast.error("You don't have permission to access this portal");
          Cookies.remove("accessToken");
          localStorage.removeItem("accessToken");
          setLog(false);
          return;
        }
        
        // Store token and redirect only if role is allowed
        Cookies.set("accessToken", accessToken);
        localStorage.setItem("accessToken", accessToken);
        toast.success(response?.message);
        navigate("/dashboard/overview");
        reset();
      }
      setLog(false);
    } catch (error: any) {
      console.log(error);
      toast.error(error.data?.message || "Login failed");
      setLog(false);
    }
  };

  return (
    <section className="max-w-[1420px] mx-auto min-h-screen flex items-center justify-center md:px-4 ">
      <div className="flex w-full justify-center items-center  rounded-lg overflow-hidden gap-6">
        {/* Left: Image Section */}
        <div className="hidden md:block my-9">
          <img
            src={logingirl}
            alt="Login visual"
            className=" rounded-lg "
            height={758}
            width={588}
          />
        </div>

        {/* Right: Form Section */}
        <div className="w-full  p-12 flex flex-col justify-center max-w-[570px] ">
          <div className="flex justify-center items-center flex-col ">
            {/* Logo */}
            <div className="mb-6">
              <Logo height={120} width={268}></Logo>
            </div>

            {/* Welcome Message */}
            <h2 className="text-2xl md:text-[48px] font-bold mb-2">
              Welcome, Employer!
            </h2>
            <p className="text-sm text-gray-600 mb-8">
              Ready to find the right talent? Post jobs and manage applicants
              with ease.
            </p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Input Fields */}
            <div className="space-y-4 mb-8">
              {/* Email Input */}
              <div>
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                      message: "Enter a valid email address",
                    },
                  })}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password Input */}
              <div>
                <Input
                  label="Password"
                  type="password"
                  placeholder="password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters long",
                    },
                  })}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>
            </div>

            {/* Login Button */}
            <button className="w-full bg-primary text-white py-3 px-6 rounded-lg hover:bg-blue-600 transition cursor-pointer">
              {log ? (
                <>
                  <LoadingButton />
                </>
              ) : (
                "Login"
              )}
            </button>
            <button type="button" onClick={()=>onSubmit({email:'aaa@gmail.com', password:"000000"})}  className="w-full bg-gray-500 my-4 text-white py-3 px-6 rounded-lg hover:bg-blue-600 transition cursor-pointer">
             
                Demo
             
            </button>
            
          </form>
        </div>
      </div>
    </section>
  );
}
