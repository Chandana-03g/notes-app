import { StickyNote } from "lucide-react";
import { motion } from "framer-motion";

const floatingNotes = [
  { id: 1, color: "bg-amber-200/80", x: "12%", y: "18%", rotate: "-rotate-6" },
  { id: 2, color: "bg-blue-200/80", x: "68%", y: "22%", rotate: "rotate-3" },
  { id: 3, color: "bg-pink-200/80", x: "22%", y: "62%", rotate: "rotate-2" },
  { id: 4, color: "bg-green-200/80", x: "72%", y: "68%", rotate: "-rotate-3" },
  { id: 5, color: "bg-purple-200/80", x: "45%", y: "42%", rotate: "rotate-6" },
];

const particles = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 6 + 2,
  delay: Math.random(),
  duration: Math.random() * 4 + 4,
}));


export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
    
      {/* LEFT SIDE */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {particles.map((p) => (
  <motion.div
    key={p.id}
    className="absolute z-[1] rounded-full bg-amber-400/50"
    style={{
      left: `${p.x}%`,
      top: `${p.y}%`,
      width: p.size,
      height: p.size,
    }}
    animate={{
      y: [0, -15, 0],
      opacity: [0.3, 0.6, 0.3],
    }}
    transition={{
      duration: p.duration,
      delay: p.delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
))}

        {floatingNotes.map((note) => (
          <motion.div
            key={note.id}
            className={`absolute z-0 w-32 h-32 rounded-2xl shadow-xl backdrop-blur-sm
p-4 ${note.color} ${note.rotate}`}

            style={{ left: note.x, top: note.y }}
            animate={{
  y: [0, -25, 0],
  rotate: [-2, 2, -2],
  scale: [0.98, 1.02, 0.98],
}}

            transition={{
  duration: 6 + note.id,
  repeat: Infinity,
  ease: "easeInOut",
}}

          >
            <div className="h-full flex flex-col justify-between">
              <div className="h-2 bg-gray-300 rounded w-full opacity-40" />
              <div className="space-y-2">
                <div className="h-2 bg-gray-300 rounded w-3/4 opacity-40" />
                <div className="h-2 bg-gray-300 rounded w-full opacity-40" />
                <div className="h-2 bg-gray-300 rounded w-2/3 opacity-40" />
              </div>
            </div>
          </motion.div>
        ))}

       


        <div className="relative z-10 p-16 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-amber-500 p-3 rounded-2xl shadow-md">
              <StickyNote className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Notes</h1>
          </div>

          <h2 className="text-3xl font-semibold text-gray-900 leading-tight mb-4">
            Capture ideas,
            <br />
            organize thoughts,
            <br />
            <span className="text-amber-600">stay productive</span>
          </h2>

          <p className="text-gray-600 max-w-md">
            A simple and beautiful way to keep track of your notes. Create,
            organize, and never forget your brilliant ideas.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white">
        {children}
      </div>
    </div>
  );
}
