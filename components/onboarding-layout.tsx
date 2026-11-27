"use client";

import Link from "next/link";

interface OnboardingLayoutProps {
    children: React.ReactNode;
    currentStep: number;
    totalSteps: number;
    onPrevious?: () => void;
    onNext?: () => void;
    nextLabel?: string;
    showPrevious?: boolean;
    helperText?: string;
}

export function OnboardingLayout({
    children,
    currentStep,
    totalSteps,
    onPrevious,
    onNext,
    nextLabel = "Continue",
    showPrevious = true,
    helperText,
}: OnboardingLayoutProps) {
    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Header */}
            <header className="flex items-center justify-between px-8 py-6">
                <Link href="/" className="text-xl tracking-tight hover:opacity-70 transition-opacity">
                    ✳✳
                </Link>
                <div className="flex items-center gap-6">
                    {showPrevious && (
                        <button
                            onClick={onPrevious}
                            className="text-[13px] text-gray-500 hover:text-gray-900 transition-colors"
                        >
                            Back
                        </button>
                    )}
                    <span className="text-[13px] text-gray-400">
                        Step {currentStep} of {totalSteps}
                    </span>
                </div>
            </header>

            {/* Content */}
            <main className="flex-1 flex flex-col items-center px-8 pt-12 pb-8">
                <div className="w-full max-w-sm">
                    {children}
                </div>
            </main>

            {/* Footer */}
            <footer className="py-6 px-8 border-t border-gray-100">
                <div className="max-w-sm mx-auto flex items-center justify-between">
                    {helperText ? (
                        <p className="text-[12px] text-gray-400">{helperText}</p>
                    ) : (
                        <div />
                    )}
                    <button
                        onClick={onNext}
                        className="px-6 py-2 bg-gray-900 text-white text-[13px] font-medium rounded-md hover:bg-gray-800 transition-colors"
                    >
                        {nextLabel}
                    </button>
                </div>
            </footer>
        </div>
    );
}
