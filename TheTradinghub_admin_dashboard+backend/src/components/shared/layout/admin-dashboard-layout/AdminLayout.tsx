"use client";

import AdminLayout from "@/components/shared/layout/Layout";
import Link from "next/link";
import { ReactNode, useMemo } from "react";
import {
  LuBookOpen,
  LuDollarSign,
  LuFacebook,
  LuFile,
  LuList,
  LuLogIn,
  LuMessageCircle,
  LuPen,
  LuPlus,
  LuScroll,
  LuSend,
  LuShield,
  LuShoppingCart,
  LuStar,
  LuUser,
  LuUsers,
} from "react-icons/lu";
import { getItem, MenuItem } from "../Layout";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store"; // adjust import to match your store
import { FaGoogle, FaHome, FaList, FaSquarespace } from "react-icons/fa";
import {  CiSettings } from "react-icons/ci";

// import { FaLock } from "react-icons/fa";

const SuperAdminLayout = ({ children }: { children: ReactNode }) => {
  const user = useSelector((state: RootState) => state.auth.user);

  const navItems: MenuItem[] = useMemo(() => {
    const items: MenuItem[] = [
      getItem(<Link href="/dashboard">Profile</Link>, "/dashboard", <LuUser />),

      // Show only if not plain Admin
      ...(user?.role !== "ADMIN"
        ? [
            getItem(
              <Link href="/dashboard/addSubAdmin">Add SubAdmin</Link>,
              "/dashboard/addSubAdmin",
              <LuPlus />
            ),
            getItem(
              <Link href="/dashboard/allAdmin">All SubAdmin</Link>,
              "/dashboard/allAdmin",
              <LuUsers />
            ),
          ]
        : []),

      getItem(
        <Link href="/dashboard/addProduct">Add Product</Link>,
        "/dashboard/addProduct",
        <LuPlus />
      ),

         getItem(
        <span className="text-white">Home Page</span>,
        "user",

        <FaHome className="!text-white" />,
        [
          getItem(
            <Link href="/dashboard/aboutSection">All Home Section</Link>,
            "/dashboard/aboutSection",
            <LuList />
          ),
          getItem(
            <Link href="/dashboard/chooseList">Add Choose List</Link>,
            "/dashboard/chooseList",
            <LuPlus />
          ),
          getItem(
            <Link href="/dashboard/chooseListPage">Choose List</Link>,
            "/dashboard/chooseListPage",
            <FaList />
          ),
          getItem(
            <Link href="/dashboard/homeThankYou">Thank Page</Link>,
            "/dashboard/homeThankYou",
            <FaSquarespace />
          ),
        
         
        ]
      ),
      getItem(
        <Link href="/dashboard/productList">Product List</Link>,
        "/dashboard/productList",
        <LuShoppingCart />
      ),

      getItem(
        <Link href="/dashboard/addPricing">Add Pricing</Link>,
        "/dashboard/addPricing",
        <LuPen />
      ),
      getItem(
        <Link href="/dashboard/pricingList">Pricing List </Link>,
        "/dashboard/pricingList",
        <LuDollarSign />
      ),
      getItem(
        <Link href="/dashboard/addRules">Add Subscription Rules </Link>,
        "/dashboard/addRules",
        <LuFile />
      ),
      getItem(
        <Link href="/dashboard/allRules">All Subscription Rules </Link>,
        "/dashboard/allRules",
        <LuList />
      ),
      getItem(
        <Link href="/dashboard/addReview">Add Testimonial </Link>,
        "/dashboard/addReview",
        <LuPen />
      ),
      getItem(
        <Link href="/dashboard/reviewList">Testimonial List </Link>,
        "/dashboard/reviewList",
        <LuStar />
      ),
      getItem(
        <Link href="/dashboard/addFaq">Add FAQ </Link>,
        "/dashboard/addFaq",
        <LuBookOpen />
      ),
      getItem(
        <Link href="/dashboard/faqList">FAQ List </Link>,
        "/dashboard/faqList",
        <LuMessageCircle />
      ),
      getItem(
        <Link href="/dashboard/term">Terms and Conditions </Link>,
        "/dashboard/term",
        <LuScroll />
      ),
      getItem(
        <Link href="/dashboard/privacy">Privacy Policy </Link>,
        "/dashboard/privacy",
        <LuShield />
      ),
      getItem(
        <Link href="/dashboard/social">Social Addresses </Link>,
        "/dashboard/social",
        <LuFacebook />
      ),
      getItem(
        <Link href="/dashboard/investor">Investor login </Link>,
        "/dashboard/investor",
        <LuLogIn />
      ),
      getItem(
        <span className="text-white">User Dashboard</span>,
        "user",

        <LuUsers className="!text-white" />,
        [
          getItem(
            <Link href="/dashboard/addUser">Add User</Link>,
            "/dashboard/addUser",
            <LuPlus />
          ),
          getItem(
            <Link href="/dashboard/userList">All User</Link>,
            "/dashboard/userList",
            <LuUsers />
          ),
          getItem(
            <Link href="/dashboard/sendNotification">Send Notification</Link>,
            "/dashboard/sendNotification",
            <LuSend />
          ),
          getItem(
            <Link href="/dashboard/addDropdown">Add Drodown Data</Link>,
            "/dashboard/addDropdown",
            <LuPlus />
          ),
          getItem(
            <Link href="/dashboard/dropDownList">Dropdown Data</Link>,
            "/dashboard/dropDownList",
            <LuList />
          ),
          getItem(
            <Link href="/dashboard/addFormNo">Account Form No</Link>,
            "/dashboard/addFormNo",
            <LuList />
          ),
          getItem(
            <Link href="/dashboard/thankYou">Thank You Page</Link>,
            "/dashboard/thankYou",
            <FaSquarespace />
          ),
        ]
      ),

      getItem(
        <span className="text-white">Settings</span>,
        "settings",

        <CiSettings className="!text-white" />,
        [
          getItem(
            <Link href="/dashboard/app-password-google">App Password</Link>,
            "/dashboard/app-password-google",
            <FaGoogle />
          ),
          // getItem(
          //   <Link href="/dashboard/change-password-admin">
          //     Change Password
          //   </Link>,
          //   "/dashboard/change-password-admin",
          //   <FaLock />
          // ),
        ]
      ),
    ];

    return items;
  }, [user?.role]);

  return <AdminLayout menu={navItems}>{children}</AdminLayout>;
};

export default SuperAdminLayout;
