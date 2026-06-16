import { useState } from "react";
import API from "../api";
import Layout from "../components/Layout";
import { motion } from "framer-motion";

export default function Upload() {
  const [file, setFile] = useState();
  const [res, setRes] = useState(null);

  const upload = async () => {
    const form = new FormData();
    form.append("file", file);

    const r = await API.post("/resume/upload", form);
    setRes(r.data);
  };

  return (
    <Layout>

      <h1 className="text-2xl mb-4">Resume Analyzer</h1>

      <div className="glass p-6 max-w-lg">

        <input type="file" onChange={e => setFile(e.target.files[0])}/>

        <button onClick={upload} className="mt-3 bg-green-500 px-4 py-2 rounded">
          Analyze
        </button>

        {res && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-5"
          >
            <h2 className="text-xl font-bold">
              ATS Score: {res.ats}
            </h2>
            <p>Best Match: {res.match}</p>
          </motion.div>
        )}

      </div>

    </Layout>
  );
}