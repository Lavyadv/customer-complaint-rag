import os

import faiss
import numpy as np
import pandas as pd

from embed import get_embedding

# Load the dataset
df = pd.read_csv("complaint_dataset.csv")

# Generate embeddings
embeddings = []

for complaint in df["Complaint"]:
    embedding = get_embedding(complaint)
    embeddings.append(embedding)

embeddings = np.array(embeddings).astype("float32")

print(f"Generated {len(embeddings)} embeddings")
print(f"Embedding dimension: {embeddings.shape[1]}")

# Create FAISS index
dimension = embeddings.shape[1]
index = faiss.IndexFlatL2(dimension)

# Add embeddings
index.add(embeddings)

# Create folder if needed
os.makedirs("faiss_index", exist_ok=True)

# Save the index
faiss.write_index(index, "faiss_index/index.bin")

print("\nFAISS index created successfully!")
print(f"Total vectors stored: {index.ntotal}")