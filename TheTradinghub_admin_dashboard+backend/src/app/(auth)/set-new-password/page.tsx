"use client";

import { useNewPasswordMutation } from "@/redux/service/auth/user/userApi";
import { Form, Input, Button } from "antd";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

const SetNewPassword = () => {
  const searchParams = useSearchParams();
  const [resetPass, { isLoading }] = useNewPasswordMutation();
  const token = searchParams.get("token");
  const router = useRouter();

  const onFinish = async (data: { newPassword: string }) => {
    try {
      const res = await resetPass({
        token,
        newPassword: data.newPassword,
      }).unwrap();
      if (res.success) {
        toast.success("Password updated successfully!");
        router.push("/login");
      }
    } catch (error) {
      toast.error("Something went wrong!");
      console.log(error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl text-title font-semibold mb-6 text-center">
          Set New Password
        </h2>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="New Password"
            name="newPassword"
            rules={[
              { required: true, message: "Please input your new password!" },
              { min: 6, message: "Password must be at least 6 characters." },
            ]}
          >
            <Input.Password placeholder="Enter new password" />
          </Form.Item>

          <Form.Item>
            <Button
              block
              type="primary"
              htmlType="submit"
              className="!rounded-lg !font-medium !bg-[#FFB833] hover:!bg-yellow-600 !text-black"
              loading={isLoading}
            >
              Set Password
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default SetNewPassword;
