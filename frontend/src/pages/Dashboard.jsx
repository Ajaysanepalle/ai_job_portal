import Layout from "../components/Layout";
import { motion } from "framer-motion";

export default function Dashboard() {
  return (
    <Layout>
      <h1 className="text-3xl mb-6 font-bold">Dashboard</h1>

      <div className="grid grid-cols-3 gap-5">

        {["Jobs", "Resume", "AI Assistant"].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="glass p-6 cursor-pointer"
          >
            <h2 className="text-xl font-semibold">{item}</h2>
            <p className="text-gray-300 mt-2">
              Explore {item}
            </p>
          </motion.div>
        ))}

      </div>
    </Layout>
  );
}