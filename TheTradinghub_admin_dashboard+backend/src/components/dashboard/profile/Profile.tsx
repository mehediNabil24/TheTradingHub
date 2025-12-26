/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState } from "react";
import { Input, ConfigProvider, theme as antdTheme } from "antd";
import EditNameModal from "./EditName";
import { useUpdatePasswordMutation } from "@/redux/service/auth/profile/profileApi";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import {  useSelector } from "react-redux";
import { RootState } from "@/redux/store"; // adjust if your store path is different

interface PasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export default function ProfilePage() {
  const { theme, resolvedTheme } = useTheme(); // next-themes hook
  const isDark = (theme ?? resolvedTheme) === "dark";

  // const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [passwordData, setPasswordData] = useState<PasswordData>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [changePassword] = useUpdatePasswordMutation();

  const handleNameUpdate = (newName: string) => {
    // if you want to update Redux state here, dispatch an action
    // dispatch(updateUser({ ...user, role: newName }))
    toast.success(`Name updated to ${newName}`);
  };

  const handlePasswordChange = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPasswordLoading(true);
    setPasswordMessage("");

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordMessage("New passwords don't match");
      toast.error("New passwords don't match");
      setPasswordLoading(false);
      return;
    }

    if (passwordData.newPassword.length < 5) {
      setPasswordMessage("New password must be at least 5 characters");
      toast.error("New password must be at least 5 characters");
      setPasswordLoading(false);
      return;
    }

    try {
      const payload = {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
        confirmNewPassword: passwordData.confirmPassword,
      };

      const res = await changePassword(payload).unwrap();

      const successMsg = res?.message || "Password changed successfully";
      setPasswordMessage(successMsg);
      toast.success(successMsg);

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error: any) {
      const errorMsg =
        error?.data?.message ||
        error?.data?.details ||
        "Failed to change password";
      setPasswordMessage(errorMsg);
      toast.error(errorMsg);
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: {
          colorPrimary: "#FFA600",
          borderRadius: 10,
          colorText: isDark ? "#e5e7eb" : undefined,
          colorBgContainer: isDark ? "#0a0a0a" : undefined,
        },
        components: {
          Input: {
            colorBgContainer: isDark ? "#374151" : undefined,
            colorTextPlaceholder: isDark ? "#9ca3af" : undefined,
            activeBorderColor: "#FFA600",
            hoverBorderColor: "#FFA600",
            colorBorder: isDark ? "#4b5563" : undefined,
          },
        },
      }}
    >
      <div
        className={`h-full transition-colors duration-300 ${
          isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
        }`}
      >
        <main className="">
          {/* Profile Information */}
          <div
            className={`rounded-lg p-6 mb-8 transition-colors duration-300 ${
              isDark ? "bg-gray-800" : "bg-white"
            }`}
          >
            <h2 className="text-[16px] font-semibold mb-6">
              Profile Information
            </h2>
            <div className="space-y-4">
              <div
                className={`flex items-center justify-between border-b pb-4 ${
                  isDark ? "border-gray-600" : "border-gray-300"
                }`}
              >
                <div>
                  <p
                    className={`text-sm font-medium ${
                      isDark ? "text-gray-300" : "text-gray-500"
                    }`}
                  >
                    Role
                  </p>
                  <p className="text-lg">{user?.role || "—"}</p>
                </div>
              </div>
              <div
                className={`${
                  isDark ? "border-gray-600" : "border-gray-300"
                } border-b pb-4`}
              >
                <p
                  className={`text-sm font-medium ${
                    isDark ? "text-gray-300" : "text-gray-500"
                  }`}
                >
                  Email Address
                </p>
                <p className="text-lg">{user?.email || "—"}</p>
              </div>
            </div>
          </div>

          {/* Change Password Section */}
          <div
            className={`rounded-lg p-6 transition-colors duration-300 ${
              isDark ? "bg-gray-800" : "bg-white"
            }`}
          >
            <h2 className="text-[16px] font-semibold mb-6">Change Password</h2>

            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div>
                <label
                  htmlFor="currentPassword"
                  className={`block text-sm font-medium mb-1 ${
                    isDark ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Current Password
                </label>
                <Input.Password
                  id="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      currentPassword: e.target.value,
                    })
                  }
                  className="w-full"
                  size="large"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="newPassword"
                  className={`block text-sm font-medium mb-1 ${
                    isDark ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  New Password
                </label>
                <Input.Password
                  id="newPassword"
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      newPassword: e.target.value,
                    })
                  }
                  className="w-full"
                  size="large"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className={`block text-sm font-medium mb-1 ${
                    isDark ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Confirm New Password
                </label>
                <Input.Password
                  id="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="w-full"
                  size="large"
                  required
                />
              </div>

              {passwordMessage && (
                <div
                  className={`p-3 rounded-md transition-colors duration-300 ${
                    passwordMessage.toLowerCase().includes("success")
                      ? isDark
                        ? "bg-green-700 text-green-100"
                        : "bg-green-100 text-green-800"
                      : isDark
                      ? "bg-red-700 text-red-100"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {passwordMessage}
                </div>
              )}

              <button
                type="submit"
                className={`w-full px-4 py-2 font-semibold rounded-md transition-colors duration-300 ${
                  isDark
                    ? "bg-yellow-500 text-black hover:bg-yellow-400"
                    : "bg-yellow-500 text-black hover:bg-yellow-600"
                } disabled:opacity-50`}
                disabled={passwordLoading}
              >
                {passwordLoading ? "Changing Password..." : "Change Password"}
              </button>
            </form>
          </div>
        </main>

        {/* Edit Name Modal */}
        <EditNameModal
          isOpen={isEditModalOpen}
          currentName={user?.role || ""}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleNameUpdate}
        />
      </div>
    </ConfigProvider>
  );
}
