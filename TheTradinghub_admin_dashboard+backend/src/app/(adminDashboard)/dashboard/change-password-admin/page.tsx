"use client";

import { useChangePasswordMutation } from "@/redux/service/auth/authApi";
import { Card, Form, Input } from "antd";
import { useTheme } from "next-themes";
import { toast } from "sonner";

const ChangePasswordAdmin = () => {
  const { theme } = useTheme();
  // const { data, isLoading, refetch } = useGetPasswordQuery(undefined);
  const [updated, { isLoading: isSending }] = useChangePasswordMutation();
  // const formattedData = data?.data[0];
  const onFinish = async (data: {
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
  }) => {
    try {
      const res = await updated(data).unwrap();

      if (res.success) {
        // refetch();
        toast.success(res.message);
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md mx-auto w-full bg-white p-6 rounded-md border shadow">
        <Card>
          <Form layout="vertical" size="large" onFinish={onFinish}>
            <div>
              <Form.Item
                required
                label={
                  <p className="text-base font-medium">Current Password</p>
                }
                name={"currentPassword"}
              >
                <Input.Password />
              </Form.Item>
              <Form.Item
                required
                label={<p className="text-base font-medium">New Password</p>}
                name={"newPassword"}
              >
                <Input.Password />
              </Form.Item>
              <Form.Item
                required
                label={
                  <p className="text-base font-medium">Confirm Password</p>
                }
                name={"confirmNewPassword"}
              >
                <Input.Password />
              </Form.Item>
              <div>
                <button
                  type="submit"
                  disabled={isSending}
                  className={`px-4 py-2 rounded-md font-medium transition-colors duration-300 ${
                    theme === "dark"
                      ? "bg-yellow-600 text-black hover:bg-yellow-500"
                      : "bg-[#FFB833] text-black hover:bg-yellow-700"
                  } ${isSending ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {isSending ? "Updating..." : "Updated"}
                </button>
              </div>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default ChangePasswordAdmin;
