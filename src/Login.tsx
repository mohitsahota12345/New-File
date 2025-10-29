import { useState, useEffect } from "react";
import { Form, Input, Button, message, Divider, Checkbox } from "antd";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./Redux/store";
import { fetchUsers, loginUser } from "./Redux/useslice";
import { FacebookOutlined, GoogleOutlined, AppleFilled } from "@ant-design/icons";

interface LoginFormValues {
  email: string;
  password: string;
}

const Login: React.FC = () => {
  const [form] = Form.useForm<LoginFormValues>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { currentUser, loading } = useSelector((state: RootState) => state.user);

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  useEffect(() => {
    if (currentUser) {
      navigate("/webpage");
    }
  }, [currentUser, navigate]);

  const onFinish = async (values: LoginFormValues) => {
    try {
      setIsSubmitting(true);
      await dispatch(loginUser(values)).unwrap();
      message.success("Login successful");
      navigate("/webpage");
    } catch (err: any) {
      message.error(err.message || "Invalid email or password");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="relative flex items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: 'url(/book8.png)',
      }}
    >
      {/* Overlay effect */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>

      {/* Login Form Panel */}
      <div className="relative w-full max-w-md px-8 py-10 bg-white bg-opacity-90 rounded-xl shadow-lg overflow-hidden">
        <div className="flex flex-col items-center mb-6">
          <img
            src="/logobook-Photoroom.png"
            alt="logo"
            className="w-40 mb-3"
          />
          <h2 className="text-2xl font-semibold text-gray-800">
            Login with Registered Accounts
          </h2>
        </div>

        

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
          className="text-left space-y-4"
        >
          <Form.Item
            label={<span className="text-gray-700 font-medium">Email</span>}
            name="email"
            rules={[{ required: true, type: "email", message: "Enter valid email" }]}
          >
            <Input
              placeholder="Enter your email"
              className="h-10 rounded-md focus:ring-2 focus:ring-black"
            />
          </Form.Item>

          <Form.Item
            label={<span className="text-gray-700 font-medium">Password</span>}
            name="password"
            rules={[{ required: true, message: "Enter password" }]}
          >
            <Input.Password
              placeholder="••••••••"
              maxLength={8}
              className="h-10 rounded-md focus:ring-2 focus:ring-black"
            />
          </Form.Item>

          <div className="flex items-center justify-between mb-3 text-sm">
            <Checkbox>Remember Me</Checkbox>
            <a href="#" className="text-black hover:underline">
              Forgot Password?
            </a>
          </div>

          <Form.Item>
            {/* Enhanced Animated Monochrome Button */}
            <button
              type="submit"
              disabled={isSubmitting || loading}
              className="relative inline-flex items-center justify-center overflow-hidden px-6 py-3 font-bold rounded-full group w-full text-sm sm:text-base bg-black hover:bg-white transition-colors duration-200 shadow-none hover:shadow-xl hover:shadow-black/25"
            >
              {/* Gloss effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-white/10 pointer-events-none"></span>
              {/* Animated sweep on hover */}
              <span className="absolute inset-0 transition-transform duration-700 ease-in-out bg-white/20 opacity-0 group-hover:opacity-60 group-hover:scale-105 group-hover:-rotate-3"></span>
              {/* Shine effect on hover */}
              <span className="absolute left-1/2 top-0 w-[150%] h-[80%] bg-gradient-to-r from-white/40 via-white/0 to-white/30 opacity-0 group-hover:opacity-30 pointer-events-none rotate-12 -translate-x-1/2"></span>
              {/* Button Text */}
              <span className="relative w-full text-center text-white group-hover:text-black transition-colors duration-200 font-semibold z-10 drop-shadow-md group-hover:drop-shadow-none">
                Log in with Email
              </span>
              {/* Outer Border */}
              <span className="absolute inset-0 border-2 border-white rounded-full pointer-events-none"></span>
            </button>
          </Form.Item>

          <div className="text-center text-sm mt-3">
            Don’t have an account?{" "}
            <Link to="/signup" className="!text-[#90a1b9] font-semibold hover:!text-black hover:!bg-white px-2 py-1 rounded-md transition-all duration-300">
              Sign Up
            </Link>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default Login;
