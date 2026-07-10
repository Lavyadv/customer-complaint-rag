import faiss
import numpy as np
import pandas as pd

from embed import get_embedding

index = faiss.read_index("faiss_index/index.bin")
df = pd.read_csv("complaint_dataset.csv")


def retrieve(query, k=3):
    embedding = np.array([get_embedding(query)]).astype("float32")

    distances, indices = index.search(embedding, k)

    return df.iloc[indices[0]]