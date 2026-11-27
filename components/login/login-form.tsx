"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

export function LoginForm() {
    const [isSignup, setIsSignup] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        firstName: "",
        lastName: "",
        password: "",
        confirmPassword: "",
    });
    const [selectedTier, setSelectedTier] = useState<"guest" | "premium" | "supporter">("guest");
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [newsletter, setNewsletter] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        window.location.href = "/welcome";
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            <header className="flex items-center justify-between px-8 py-6">
                <Link href="/" className="text-xl tracking-tight hover:opacity-70 transition-opacity">
                    ✳✳
                </Link>
                <button 
                    onClick={() => setIsSignup(!isSignup)}
                    className="text-[13px] text-gray-600 hover:text-gray-900 transition-colors"
                >
                    {isSignup ? "Log in" : "Sign up"}
                </button>
            </header>

            <div className="flex-1 flex flex-col items-center px-8 pt-8 pb-12">
                <div className="w-full max-w-md">
                    {/* Centered Logo */}
                    <div className="text-center mb-10">
                        <span className="text-2xl text-gray-900">✳✳</span>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <input
                            type="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-0 py-3 bg-transparent border-0 border-b border-gray-200 text-[15px] placeholder:text-gray-400 focus:outline-none focus:border-gray-400 transition-colors"
                            required
                        />

                        {isSignup && (
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="First name"
                                    value={formData.firstName}
                                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-gray-200 text-[15px] placeholder:text-gray-400 focus:outline-none focus:border-gray-400 transition-colors"
                                />
                                <input
                                    type="text"
                                    placeholder="Last name"
                                    value={formData.lastName}
                                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-gray-200 text-[15px] placeholder:text-gray-400 focus:outline-none focus:border-gray-400 transition-colors"
                                />
                            </div>
                        )}

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="w-full px-0 py-3 bg-transparent border-0 border-b border-gray-200 text-[15px] placeholder:text-gray-400 focus:outline-none focus:border-gray-400 transition-colors"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        {isSignup && (
                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirm password"
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-gray-200 text-[15px] placeholder:text-gray-400 focus:outline-none focus:border-gray-400 transition-colors"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        )}

                        {isSignup && (
                            <div className="space-y-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setSelectedTier("guest")}
                                    className={`w-full flex items-center justify-between p-4 border rounded transition-all ${
                                        selectedTier === "guest" ? "border-gray-900 bg-gray-50" : "border-gray-200 hover:border-gray-300"
                                    }`}
                                >
                                    <div>
                                        <p className="text-[14px] font-medium text-gray-900">Guest</p>
                                        <p className="text-[12px] text-gray-500">Up to 200 total blocks.</p>
                                    </div>
                                    <span className="text-[12px] text-gray-500">Free / forever</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setSelectedTier("premium")}
                                    className={`w-full flex items-center justify-between p-4 border rounded transition-all ${
                                        selectedTier === "premium" ? "border-gray-900 bg-gray-50" : "border-gray-200 hover:border-gray-300"
                                    }`}
                                >
                                    <div className="flex-1">
                                        <p className="text-[14px] font-medium text-gray-900">Premium</p>
                                        <p className="text-[12px] text-gray-500">Unlimited blocks, additional features. <span className="underline">See more...</span></p>
                                    </div>
                                    <div className="flex items-center gap-3 text-[12px] text-gray-600">
                                        <span>$70 / year</span>
                                        <span className="text-gray-300">|</span>
                                        <span>$7 / month</span>
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setSelectedTier("supporter")}
                                    className={`w-full flex items-center justify-between p-4 border rounded transition-all ${
                                        selectedTier === "supporter" ? "border-gray-900 bg-gray-50" : "border-gray-200 hover:border-gray-300"
                                    }`}
                                >
                                    <div className="flex-1">
                                        <p className="text-[14px] font-medium text-gray-900">Supporter</p>
                                        <p className="text-[12px] text-gray-500">Free premium and other perks. <span className="underline">See more...</span></p>
                                    </div>
                                    <span className="text-[12px] text-gray-600">$120 / year</span>
                                </button>
                            </div>
                        )}

                        {isSignup && (
                            <div className="space-y-2 pt-4">
                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={acceptTerms}
                                        onChange={(e) => setAcceptTerms(e.target.checked)}
                                        className="mt-0.5 w-4 h-4 rounded border-gray-300"
                                    />
                                    <span className="text-[12px] text-gray-600 leading-relaxed">
                                        Accept StateLayer Terms and Privacy conditions
                                    </span>
                                </label>
                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={newsletter}
                                        onChange={(e) => setNewsletter(e.target.checked)}
                                        className="mt-0.5 w-4 h-4 rounded border-gray-300"
                                    />
                                    <span className="text-[12px] text-gray-600 leading-relaxed">
                                        Receive our monthly newsletter?
                                    </span>
                                </label>
                            </div>
                        )}

                        <div className="pt-6 flex justify-end">
                            <button
                                type="submit"
                                className="px-8 py-2.5 bg-gray-100 text-gray-700 text-[14px] font-medium rounded hover:bg-gray-200 transition-colors"
                            >
                                {isSignup ? "Sign up" : "Log in"}
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-[13px] text-gray-500">
                            {isSignup ? "Already a member?" : "Don't have an account?"}{" "}
                            <button onClick={() => setIsSignup(!isSignup)} className="text-gray-900 underline">
                                {isSignup ? "Log in" : "Sign up"}
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
