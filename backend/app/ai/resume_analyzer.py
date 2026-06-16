from sentence_transformers import SentenceTransformer
import numpy as np

model = SentenceTransformer("all-MiniLM-L6-v2")

def match_score(resume, job):
    r = model.encode(resume)
    j = model.encode(job)

    score = np.dot(r, j) / (np.linalg.norm(r) * np.linalg.norm(j))
    return round(score * 100, 2)