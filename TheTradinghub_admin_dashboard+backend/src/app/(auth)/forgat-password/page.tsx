/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useForgatPasswordAdminMutation } from "@/redux/service/auth/authApi";
import { Button, Card, Form, Input } from "antd";
import { useRouter } from "next/navigation";

import { useState } from "react";
import { toast } from "sonner";

const ForgatPassword = () => {
  const [forgatPass, { isLoading }] = useForgatPasswordAdminMutation();
  const [email, setEmail] = useState("");
  const route = useRouter();
  const onFinish = async (data: any) => {
    try {
      const res = await forgatPass(data).unwrap();
      if (res.success) {
        route.push("/success");
      }
    } catch (error) {
      toast.error("Something went wrong!");
      console.log(error);
    }
  };
  return (
    <div className="h-screen  flex justify-center items-center">
      <div className="max-w-lg w-full shadow-sm rounded-md bg-white">
        <Card
          style={{
            padding: "26px 32px",
          }}
        >
          <h2 className="text-2xl uppercase font-medium text-center">
            Forgot Your Password?
          </h2>
          <p className="text-base text-center pt-4 w-[90%] mx-auto">
            Enter your email address below and we’ll send you instructions to
            reset your password.
          </p>
          <Form
            layout="vertical"
            onFinish={onFinish}
            className="mt-4"
            size="large"
            requiredMark="optional"
          >
            <Form.Item
              name={"email"}
              required
              labelAlign="right"
              label={<p className="text-base font-medium">Email address</p>}
            >
              <Input
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                type="email"
              />
            </Form.Item>
            <div>
              <Button
                htmlType="submit"
                loading={isLoading}
                block
                disabled={email.length ? false : true}
                className="!rounded-lg !font-medium !bg-[#FFB833] hover:!bg-yellow-600 !text-black"
              >
                Send Link
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default ForgatPassword;
