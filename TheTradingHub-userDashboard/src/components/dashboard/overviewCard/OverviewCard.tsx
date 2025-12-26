/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Modal, Button } from "antd";
import Image from "next/image";
import { MdEdit, MdErrorOutline } from "react-icons/md";
import { useState } from "react";
import image2 from "@/assets/avatar.png";
import image1 from "@/assets/Icon (1).png";
import { useGetMeQuery, useUpdateImageMutation } from "@/redux/service/user/userApi";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
 
interface TradingDashboardProps {
  singleAccount: any;
  dateFilter: string; // passed from parent
}
 
export default function TradingDashboard({ singleAccount, dateFilter }: TradingDashboardProps) {
  const userId = useSelector((state: RootState) => state.auth?.user?.id);
  const { data: meData } = useGetMeQuery({}); // fetch user info
  const userImage = meData?.user?.imageURL;
  const circumference = 2 * Math.PI * 90;
  const account = singleAccount?.Account;
 
  // Determine which history to use for the 2nd card based on dateFilter
  let history;
  switch (dateFilter) {
    case "today":
      history = account?.["Today History Data"];
      break;
    case "week":
      history = account?.["Last Week History Data"];
      break;
    case "month":
      history = account?.["Current Month History Data"];
      break;
    case "last_month":
      history = account?.["Last Month History Data"];
      break;
    default:
      history = account?.["All History Data"];
      break;
  }
 
  // --- Modal & Upload State ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [updateImage, { isLoading }] = useUpdateImageMutation();
 
  const handleEditClick = () => setIsModalOpen(true);
  const handleCancel = () => {
    setIsModalOpen(false);
    setFile(null);
  };
 
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };
 
  const handleUpload = async () => {
    if (!file || !userId) return;
    const formData = new FormData();
    formData.append("image", file);
 
    try {
      await updateImage({ id: userId, body: formData }).unwrap();
      setIsModalOpen(false);
      setFile(null);
    } catch (err) {
      console.error("Image update failed:", err);
    }
  };
 
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-8xl 3xl:gap-10 4xl:gap-12">
      {/* Trading Account Information */}
      <div className="rounded-2xl p-6 lg:col-span-6 xl:col-span-7 border-none
        bg-[linear-gradient(149deg,rgba(255,255,255,0.10)_0%,rgba(153,153,153,0.10)_100%)]
        shadow-[4px_4px_33px_0_rgba(0,0,0,0.05)] ">
        <div className="space-y-6 3xl:space-y-8 4xl:space-y-10 xl:pr-14 2xl:pr-20 3xl:pr-36">
          <h2 className="text-white text-lg font-semibold tracking-wide ">
            TRADING ACCOUNT INFORMATION
          </h2>
 
          {/* Profile Section */}
          <div className="flex items-center gap-4 3xl:gap-6 4xl:gap-8 ">
            <div className="relative ">
              {userImage ? (
                <Image
                  alt="profile"
                  width={40}
                  height={40}
                  src={userImage}
                  className="border-2 border-gray-700 rounded-full  w-[65px] h-[65px]"
                />
              ) : (
                <Image
                  alt="profile"
                  width={40}
                  height={40}
                  className="border-2 border-gray-700 w-[65px] h-[65px]"
                  src={image2}
                />
              )}
 
              <div
                className="absolute bottom-[0] right-[0] flex items-center justify-center
                  w-5 h-5 rounded-full bg-[#1d1d29] cursor-pointer hover:bg-gray-800 transition"
                onClick={handleEditClick}
              >
                <MdEdit className="w-4 h-4 text-white" />
              </div>
            </div>
            <div>
              <h3 className="text-white text-[18px] ">
                {account?.["Account Name"] || "—"}
              </h3>
              <p className="text-gray-400 text-sm ">
                {account?.["Account Number"] || "—"}
              </p>
            </div>
          </div>
 
          {/* Broker and Currency */}
          <div className="flex gap-10 lg:gap-20 3xl:gap-28 4xl:gap-32">
            <div>
              <p className="text-gray-400 text-xs mb-1 ">Broker</p>
              <p className="text-white text-base font-semibold ">
                {account?.Broker || "—"}
              </p>
            </div>
            <div>
              <p className="text-gray-400 text-xs mb-1 ">Currency</p>
              <p className="text-white text-base font-semibold ">
                {account?.Currency || "—"}
              </p>
            </div>
          </div>
 
          {/* Metrics Grid */}
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-4 3xl:gap-6 4xl:gap-8">
            <MetricCard title="Balance" value={`$${account?.Balance ?? "—"}`} />
            <MetricCard title="Equity" value={`$${account?.Equity ?? "—"}`} />
            <MetricCard title="Free Margin" value={`$${account?.["Free Margin"] ?? "—"}`} />
            <MetricCard title="Margin Level" value={`${account?.["Margin Level"] ? account["Margin Level"].toFixed(2) + "%" : "—"}`} />
            <MetricCard title="Leverage" value={`${account?.Leverage ? account.Leverage + ":1" : "—"}`} />
          </div>
        </div>
      </div>
 
      {/* Modal for Image Upload */}
      <Modal
        title="Update Profile Image"
        open={isModalOpen}
        onCancel={handleCancel}
        className="!bg-[#1d1d29] !text-white"
        footer={[
          <Button key="cancel" onClick={handleCancel} className="bg-gray-700 text-white hover:bg-gray-600">
            Cancel
          </Button>,
          <Button
            key="upload"
            type="primary"
            loading={isLoading}
            onClick={handleUpload}
            disabled={!file}
            className="bg-purple-600 text-white hover:bg-purple-500"
          >
            Upload
          </Button>,
        ]}
      >
        <input type="file" accept="image/*" onChange={handleFileChange} className="text-white" />
        {file && <p className="mt-2 text-sm text-white">{file.name}</p>}
      </Modal>
 
      {/* Trading Summary (2nd Card) */}
      <div
        className="rounded-2xl lg:col-span-6 xl:col-span-5 p-6 border-none
        bg-[linear-gradient(149deg,rgba(255,255,255,0.10)_0%,rgba(153,153,153,0.10)_100%)]
        shadow-[4px_4px_33px_0_rgba(0,0,0,0.05)] 2xl:pr-20 3xl:pr-36"
      >
        <div className="space-y-6 3xl:space-y-8 4xl:space-y-10">
          <div className="flex items-center gap-2 3xl:gap-4 4xl:gap-6">
            <span className="text-white text-lg font-semibold tracking-wide ">
              TRADING SUMMARY
            </span>
            <MdErrorOutline className="text-gray-400 w-5 h-5 3xl:w-6 3xl:h-6 4xl:w-7 4xl:h-7" />
          </div>
 
          {/* Chart and Stats */}
          <div className="flex items-center justify-between">
            <div className="relative w-56 h-56 xl:w-64 xl:h-64 3xl:w-72 4xl:w-80 flex items-center justify-center">
              <svg
                viewBox="0 0 240 240"
                className="transform -rotate-90 w-60 h-60 sm:w-52 sm:h-52 lg:w-60 lg:h-60 xl:w-72 xl:h-72 3xl:w-80 4xl:w-96"
              >
                <defs>
                  <linearGradient id="circleGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#474986" />
                    <stop offset="100%" stopColor="#5f3a89" />
                  </linearGradient>
                  <linearGradient id="circleGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4e8be0" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
 
                {/* Background Circle */}
                <circle cx="120" cy="120" r="20" fill="none" strokeWidth="20" />
 
                {/* First Arc */}
                <circle
                  cx="120"
                  cy="120"
                  r="90"
                  fill="none"
                  stroke="url(#circleGradient1)"
                  transform="rotate(35, 120, 120)"
                  strokeWidth="20"
                  strokeLinecap="round"
                  strokeDasharray={`${circumference * 0.40} ${circumference}`}
                  strokeDashoffset={-20}
                />
 
                {/* Second Arc */}
                <circle
                  cx="120"
                  cy="120"
                  r="90"
                  fill="none"
                  transform="rotate(35, 120, 120)"
                  stroke="url(#circleGradient2)"
                  strokeWidth="20"
                  strokeLinecap="round"
                  strokeDasharray={`${circumference * 0.70} ${circumference}`}
                  strokeDashoffset={(circumference + 130 )}
                />
              </svg>
 
              <div className="absolute inset-0 gap-0 flex flex-col items-center justify-center">
                <p className="text-white text-3xl font-semibold leading-tight m-0 ">
                  {history?.["Total Trades"] ?? "—"}
                </p>
                <p className="text-gray-400 text-sm xl:text-[16px] tracking-wider m-0 ">
                  TRADES
                </p>
              </div>
            </div>
 
            {/* Stats */}
            <div className="space-y-8 3xl:space-y-10 4xl:space-y-12">
              {/* Win Rate */}
              <div className="flex items-start gap-3 3xl:gap-4 4xl:gap-6">
                <div className="mt-[10px] w-6 h-1 bg-gray-600 rounded-full"></div>
                <div className="flex flex-col">
                  <p className="text-gray-400 text-sm 3xl:text-base 4xl:text-lg">Win Rate:</p>
                  <p className="text-white text-[16px] md:text-xl font-semibold ">
                    {history?.["Win Rate"] ?? "—"}
                  </p>
                </div>
              </div>
 
              {/* Avg Duration */}
              <div className="flex items-start justify-center gap-3 3xl:gap-4 4xl:gap-6">
                <div className="mt-[10px] w-6 h-1 bg-gray-600 rounded-full"></div>
                <div className="flex flex-col">
                  <p className="text-gray-400 text-sm 3xl:text-base 4xl:text-lg">Avg Duration:</p>
                  <p className="text-white text-[16px] md:text-xl font-semibold ">
                    {history?.["Average Order Duration"] ?? "—"}
                  </p>
                </div>
              </div>
            </div>
          </div>
 
          {/* Wins and Losses */}
          <div className="flex items-center justify-center gap-6 pt-4 3xl:gap-8 4xl:gap-10">
            <div className="flex items-center gap-2 3xl:gap-4 4xl:gap-5">
              <div className="w-6 h-6 3xl:w-8 4xl:w-10 bg-green-500 rounded flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7L6 11L12 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-white text-lg xl:text-[20px] font-semibold ">
                Wins: {history?.Wins ?? "—"}
              </span>
            </div>
            <div className="w-px h-6 bg-gray-600"></div>
            <div className="flex items-center gap-2 3xl:gap-4 4xl:gap-5">
              <div className="w-6 h-6 3xl:w-8 4xl:w-10 rounded flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 14 14" fill="none">
                  <path d="M3 3L11 11M3 11L11 3" stroke="red" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-white text-lg xl:text-[20px] font-semibold ">
                Losses: {history?.Losses ?? "—"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 
function MetricCard({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="py-2 px-4 flex items-center justify-between rounded-[10px]
      border-[0.5px] border-[rgba(137,168,176,0.36)]
      bg-[linear-gradient(90deg,rgba(137,168,176,0.15)_0%,rgba(255,255,255,0)_100%)]
      backdrop-blur-[60px] 3xl:py-1 3xl:px-6 4xl:py-1 4xl:px-8">
      <div>
        <p className="bg-gradient-to-r from-[#3b82f6] via-[#8b5cf6] to-[#a855f7] bg-clip-text text-transparent mb-1 ">
          {title}
        </p>
        <p className="text-white text-[16px] ">{value}</p>
      </div>
      <Image
        src={image1}
        alt="copy"
        className="w-8 h-8 xl:w-12 xl:h-12 3xl:w-14 3xl:h-14 4xl:w-16 4xl:h-16 cursor-pointer hover:opacity-80 transition"
      />
    </div>
  );
}
 
 