export function HeroImage() {
    return (
        <div className="hidden lg:flex w-[48%] relative overflow-hidden items-center justify-center">
            <div
                className="absolute inset-0"
                style={{
                    background: "linear-gradient(170deg, #6CB4EE 0%, #87CEEB 20%, #A8D8EA 40%, #C8E6F0 60%, #E8F4F8 80%, #FFFFFF 100%)",
                }}
            />
            {/* Soft cloud layers */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[12%] left-[5%] w-[320px] h-[110px] rounded-full opacity-70 blur-sm"
                    style={{ background: "radial-gradient(ellipse, rgba(255,255,255,0.9) 0%, transparent 70%)" }} />
                <div className="absolute top-[22%] right-[8%] w-[260px] h-[90px] rounded-full opacity-60 blur-sm"
                    style={{ background: "radial-gradient(ellipse, rgba(255,255,255,0.85) 0%, transparent 70%)" }} />
                <div className="absolute top-[35%] left-[25%] w-[380px] h-[130px] rounded-full opacity-75 blur-md"
                    style={{ background: "radial-gradient(ellipse, rgba(255,255,255,0.8) 0%, transparent 70%)" }} />
                <div className="absolute top-[48%] right-[3%] w-[200px] h-[70px] rounded-full opacity-50 blur-sm"
                    style={{ background: "radial-gradient(ellipse, rgba(255,255,255,0.9) 0%, transparent 70%)" }} />
                <div className="absolute top-[8%] left-[45%] w-[180px] h-[65px] rounded-full opacity-45 blur-sm"
                    style={{ background: "radial-gradient(ellipse, rgba(255,255,255,0.85) 0%, transparent 70%)" }} />
                <div className="absolute top-[55%] left-[15%] w-[250px] h-[80px] rounded-full opacity-40 blur-md"
                    style={{ background: "radial-gradient(ellipse, rgba(255,255,255,0.7) 0%, transparent 70%)" }} />
            </div>
        </div>
    );
}
