"use client";

import { useState } from "react";

import LogoImage from "../../../public/logo.svg";
import Image from "next/image";
import BgImage1 from "../../../public/Ellipse 68.svg";
import BgImage2 from "../../../public/Rectangle 5769.svg";
import BgImage3 from "../../../public/Rectangle 5770.svg";

import { redirect, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { store } from "@/store/store";
import { useVerifyOtpMutation } from "@/Slices/ApiSlices/ApiSlices";
import { toast } from "react-toastify";
import { setCookie } from "@/lib/localStorage";

type RootState = ReturnType<typeof store.getState>;

export default function page() {
  const savedEmail = useSelector((state: RootState) => state.emailInfo.email);
  const [otp, setOtp] = useState(["", "", "", "", "" ,""]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [verifyOtp] = useVerifyOtpMutation();
  const router = useRouter()
  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      document.getElementById(`otp-input-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-input-${index - 1}`)?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    const newOtp = pasted.split("").concat(["", "", "", "", "" , ""]).slice(0, 6);
    setOtp(newOtp);
    const nextEmpty = newOtp.findIndex((d) => !d);
    if (nextEmpty !== -1) {
      document.getElementById(`otp-input-${nextEmpty}`)?.focus();
    }
  };

  const handleOtp = async () => {
    const otpCode = otp.join("");
    if (otpCode.length !== 6) {
      toast.error("Please enter all 6 digits");
      return;
    }

    try {
     const res = await verifyOtp({ email: savedEmail, otp: otpCode }).unwrap();
      console.log(res);
      setCookie("accessToken" ,res.access_token )
      // localStorage.setItem('accessToken' , res.access_token)
      toast.success("OTP verified successfully!");
      router.push("/reset-password");

    } catch (err: any) {
      toast.error("Invalid or expired OTP");
    }
  };
  return (
    <div className=" mx-auto border-none w-full lg:max-w-3/4 lg:my-11 lg:grid grid-cols-2 ">
      <div className="px-12">
        <div className="flex flex-col gap-1">
          <div>
            <Image
              className="mx-auto"
              height={251}
              width={251}
              src={LogoImage}
              alt="logo Image"
            ></Image>
            <h1 className="text-2xl text-center font-semibold text-gray-900 mb-2">
              Check your email for OTP
            </h1>
            <p className="text-sm text-center flex flex-col justify-center items-center text-gray-600 mb-8">
              A magic code to sign in was sent to{" "}
              <span className="font-medium text-gray-800">{savedEmail}</span>
            </p>
          </div>

          <div className="relative z-10  w-full max-w-md mx-auto p-2">
            <div className="bg-white  text-center p-2 lg:p-4 ">
              <div
                className="flex justify-center gap-3 mb-8"
                onPaste={handlePaste}
              >
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-input-${index}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onFocus={() => setFocusedIndex(index)}
                    onBlur={() => setFocusedIndex(null)}
                    className={`w-14 h-14 text-center text-2xl font-medium border-2 rounded-lg transition-all
                  ${
                    focusedIndex === index
                      ? "border-orange-500 ring-4 ring-orange-100"
                      : digit
                      ? "border-gray-400"
                      : "border-gray-300"
                  }
                  focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100
                `}
                  />
                ))}
              </div>

              {/* Continue Button */}
              <button
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-2 rounded transition-colors text-lg"
                onClick={handleOtp}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-linear-to-b relative hidden lg:flex overflow-hidden from-[#FFA202] to-[#FE7000]">
        <Image
          className="absolute w-2xs h-2xs overflow-hidden left-0"
          height={100}
          width={100}
          src={BgImage1}
          alt="image"
        ></Image>
        <Image
          className="absolute w-2xs h-2xs overflow-hidden right-0"
          height={100}
          width={100}
          src={BgImage2}
          alt="image"
        ></Image>
        <Image
          className="absolute w-2xs h-2xs overflow-hidden bottom-0 right-0"
          height={100}
          width={100}
          src={BgImage3}
          alt="image"
        ></Image>
      </div>
    </div>
  );
}
