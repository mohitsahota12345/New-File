import { useState } from "react";
import {
  Form,
  Input,
  Button,
  Radio,
  Checkbox,
  Divider,
  message,
} from "antd";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signupUser } from "./Redux/useslice";
import type { RootState, AppDispatch } from "./Redux/store";
import { FacebookOutlined, GoogleOutlined } from "@ant-design/icons";


interface SignupFormValues {
  fullName: string;
  email: string | undefined;
  password: string;
  confirm_password: string;
  phoneNumber: string;
  gender: "male" | "female" | "other";
  terms: boolean;
}


export default function Signup() {
  const [form] = Form.useForm<SignupFormValues>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { users } = useSelector((state: RootState) => state.user);
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: SignupFormValues) => {
    setLoading(true);

    const emailExists = users.some(
      (u) =>
        typeof u.email === "string" &&
        typeof values.email === "string" &&
        u.email.toLowerCase() === values.email.toLowerCase()
    );
    if (emailExists) {
      message.error("Email already exists!");
      setLoading(false);
      return;
    }

    const { confirm_password, ...userData } = values;
    try {
      await dispatch(signupUser(userData)).unwrap();
      message.success("Account created successfully!");
      form.resetFields();
      navigate("/login");
    } catch (err) {
      if (err instanceof Error) {
        message.error("Signup failed: " + err.message);
      } else {
        message.error("Signup failed");
      }
    } finally {
      setLoading(false);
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

      {/* Signup Form Panel */}
      <div className="relative w-full max-w-md px-8 py-10 bg-white bg-opacity-90 rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="flex flex-col items-center mb-6">
          <img src="../public/logobook-Photoroom.png" className="w-12 h-12 mb-2" alt="Logo" />
          <h2 className="text-2xl font-semibold text-gray-800">Create Your Account</h2>
        </div>

        


        {/* Signup Form */}
        <Form<SignupFormValues>
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
          className="text-left space-y-2.5"
        >
          <Form.Item
            name="fullName"
            label={<span className="text-gray-700 font-medium">Full Name</span>}
            rules={[{ required: true, message: "Full name is required" }]}
          >
            <Input placeholder="Mohit Sahota" className="h-10 rounded-md focus:ring-2 focus:ring-black" />
          </Form.Item>

          <Form.Item
            name="email"
            label={<span className="text-gray-700 font-medium">Email</span>}
            rules={[{ required: true, type: "email", message: "Enter a valid email" }]}
          >
            <Input placeholder="example@mail.com" className="h-10 rounded-md focus:ring-2 focus:ring-black" />
          </Form.Item>

          <Form.Item
            name="password"
            label={<span className="text-gray-700 font-medium">Password</span>}
            rules={[{ required: true, message: "Password is required" }]}
          >
            <Input.Password
              maxLength={8}
              autoComplete="new-password"
              className="h-10 rounded-md focus:ring-2 focus:ring-black"
            />
          </Form.Item>

          <Form.Item
            name="confirm_password"
            label={<span className="text-gray-700 font-medium">Confirm Password</span>}
            dependencies={["password"]}
            rules={[
              { required: true, message: "Please confirm your password" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Passwords do not match!"));
                },
              }),
            ]}
          >
            <Input.Password
              maxLength={8}
              autoComplete="new-password"
              className="h-10 rounded-md focus:ring-2 focus:ring-black"
            />
          </Form.Item>

          <Form.Item
            name="phoneNumber"
            label={<span className="text-gray-700 font-medium">Phone Number</span>}
            rules={[
              { required: true, message: "Phone number is required" },
              { pattern: /^\d{10}$/, message: "Enter a valid 10-digit number" },
            ]}
          >
            <Input maxLength={10} placeholder="9876543210" className="h-10 rounded-md focus:ring-2 focus:ring-black" />
          </Form.Item>

          <Form.Item name="gender" label={<span className="text-gray-700 font-medium">Gender</span>} initialValue="male">
            <Radio.Group className="flex gap-4">
              <Radio value="male">Male</Radio>
              <Radio value="female">Female</Radio>
              <Radio value="other">Other</Radio>
            </Radio.Group>
          </Form.Item>

          <Form.Item
            name="terms"
            valuePropName="checked"
            rules={[
              {
                validator: (_, value) =>
                  value ? Promise.resolve() : Promise.reject(new Error("Accept terms")),
              },
            ]}
          >
            <Checkbox>I agree to Terms & Conditions</Checkbox>
          </Form.Item>

          <Form.Item>
            {/* Animated Monochrome Button */}
            <button
              type="submit"
              disabled={loading}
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
                Create Account
              </span>
              {/* Outer Border */}
              <span className="absolute inset-0 border-2 border-white rounded-full pointer-events-none"></span>
            </button>
          </Form.Item>

          <p className="text-center text-sm mt-3">
            Already have an account?{" "}
            <Link to="/login" className="text-black hover:underline">
              Login
            </Link>
          </p>
        </Form>
      </div>
    </div>
  );
}
