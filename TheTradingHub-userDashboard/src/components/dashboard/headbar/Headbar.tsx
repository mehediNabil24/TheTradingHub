/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from "react";
import { Dropdown } from "antd";
import { Bell, ChevronDown, LogOut, Trash2 } from "lucide-react";
import { usePathname } from "next/navigation";
import image1 from "@/assets/avatar.png";
import Image from "next/image";
import {
  useGetAllUserIdQuery,
  useGetSingleAccountQuery,
} from "@/redux/service/performance/performanceApi";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { useGetNotificationQuery, useGetMeQuery, useDeleteNotificationMutation } from "@/redux/service/user/userApi";
import { logout } from "@/redux/features/auth";

interface HeaderBarProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  singleAccount?: any;
}

const HeaderBar: React.FC<HeaderBarProps> = () => {
  const pathname = usePathname();
  const userId = useSelector((state: RootState) => state.auth?.user?.userUniqueId);
  const email = useSelector((state: RootState) => state.auth?.user?.email);

  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  // Get user profile info
  const { data: meData } = useGetMeQuery(undefined);
  const profileImg = meData?.user?.imageURL || image1;

  // Fetch all user accounts
  const { data: allAccounts } = useGetAllUserIdQuery(userId);
  const [selectedAccountId, setSelectedAccountId] = useState<number | null>(null);

  useEffect(() => {
    if (allAccounts?.length && !selectedAccountId) {
      const firstAccObj = allAccounts[0];
      const firstAccId = Object.values(firstAccObj)[0] as number;
      setSelectedAccountId(firstAccId);
    }
  }, [allAccounts, selectedAccountId]);

  // Fetch single account details
  const { data: singleAccount } = useGetSingleAccountQuery(
    {
      id: userId,
      accountNumber: selectedAccountId || 0,
    },
    { skip: !selectedAccountId }
  );

  // Fetch notifications
  const { data: notificationsRes, isLoading: notificationsLoading } = useGetNotificationQuery(email!, {
    skip: !email,
  });

  const notifications: any[] = (notificationsRes as any)?.data || [];

  // Initialize delete mutation
  const [deleteNotification] = useDeleteNotificationMutation();

  // State for notification panel open
  const [notifOpen, setNotifOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Compute unread count using localStorage
  useEffect(() => {
    const seenIds: string[] = JSON.parse(localStorage.getItem("seenNotifications") || "[]");
    const newUnread = notifications.filter((n:any) => !seenIds.includes(n.id)).length;
    setUnreadCount(newUnread);
  }, [notifications]);

  // Handle bell click
  const handleNotifClick = () => {
    setNotifOpen(!notifOpen);
    if (!notifOpen) {
      const seenIds: string[] = JSON.parse(localStorage.getItem("seenNotifications") || "[]");
      const updatedSeen = [...seenIds, ...notifications.map((n:any) => n.id)];
      localStorage.setItem("seenNotifications", JSON.stringify(updatedSeen));
      setUnreadCount(0);
    }
  };

  // Handle delete notification
  const handleDeleteNotification = async (id: string) => {
    try {
      await deleteNotification(id).unwrap();
    } catch (error) {
      console.error("Failed to delete notification:", error);
    }
  };

  const pageTitles: Record<string, string> = {
    "/dashboard": "HALO DASHBOARD",
    "/dashboard/performance": "PERFORMANCE DASHBOARD",
    "/dashboard/accountConnection": "ACCOUNT CONNECTION",
    "/dashboard/contact": "CONTACT/SUPPORT",
    "/dashboard/changePassword": "CHANGE PASSWORD",
  };
  const pageTitle = pageTitles[pathname] || "Dashboard";
  const userName = singleAccount?.Name || singleAccount?.NickName || "Trader";

  const menuItems = [
    {
      key: "logout",
      label: (
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-500 font-medium w-full text-left"
        >
          <LogOut size={16} />
          Logout
        </button>
      ),
    },
  ];

  return (
    <header className="flex items-center justify-between px-0 py-0 md:px-3   lg:px-3 lg:pt-3 pt-0 pb-2 ">
      {/* Left side: Dynamic title */}
      <h2 className="text-white text-[11px] sm:text-[14px] lg:text-2xl xl:text-[28px] font-semibold tracking-wide">
        {pageTitle}
      </h2>

      {/* Right side: Notification + Profile */}
      <div className="flex items-center justify-between gap-4 relative">
        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={handleNotifClick}
            className="relative w-8 h-8 lg:h-10 lg:w-10 flex items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition"
          >
            <Bell size={18} className="text-white" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-5 px-1.5 bg-pink-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification Box */}
          {notifOpen && (
            <div
              className="
                absolute 
                right-[-40px] mt-2 
                w-60 max-h-[360px] 
                bg-gray-900 border border-white/20 rounded-lg shadow-lg overflow-y-auto z-50
                sm:right-0 sm:w-80
                sm:left-1/2 sm:-translate-x-1/2 
              "
            >
              <h4 className="text-white font-semibold px-4 py-2 border-b border-white/10">
                Notifications
              </h4>
            {notificationsLoading ? (
  <div className="p-4 text-white text-sm">Loading...</div>
) : notifications.length ? (
  // Reverse so newest notifications appear first
  [...notifications].reverse().map((notif: any) => (
    <div
      key={notif.id}
      className="flex justify-between items-start px-4 py-3 hover:bg-white/10 cursor-pointer transition"
    >
      <div>
        <p className="text-white text-sm">{notif.message}</p>
        <span className="text-gray-400 text-xs">
          {new Date(notif.createdAt).toLocaleString()}
        </span>
      </div>
      {/* Delete icon */}
      <button
        onClick={() => handleDeleteNotification(notif.id)}
        className="text-gray-400 hover:text-red-500 transition ml-2"
      >
        <Trash2 size={16} />
      </button>
    </div>
  ))
) : (
  <div className="p-4 text-white text-sm">No notifications</div>
)}

            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <Dropdown menu={{ items: menuItems }} placement="bottomRight" trigger={["click"]}>
          <div className="flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg transition">
            <Image
              height={30}
              width={30}
              src={profileImg}
              alt="profile"
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-white text-[12px] lg:text-[15px] font-medium">{userName}</span>
            <ChevronDown size={16} className="text-white opacity-70" />
          </div>
        </Dropdown>
      </div>
    </header>
  );
};

export default HeaderBar;
