import { motion } from 'framer-motion';

export function GlowingBorder({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`relative p-0.5 ${className}`}>
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-70 blur-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.7, scale: 1 }}
          transition={{ duration: 1, repeat: Infinity, repeatType: 'mirror' }}
        />
      </div>
      {children}
    </div>
  );
}
