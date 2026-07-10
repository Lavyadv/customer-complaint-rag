import faiss
import numpy as np
import pandas as pd
from llm import classify
from embed import get_embedding

# Load the FAISS index
index = faiss.read_index("faiss_index/index.bin")

# Load the original dataset
df = pd.read_csv("complaint_dataset.csv")


def retrieve(query, k=3):
    """
    Retrieve the top-k most similar complaints.
    """

    # Convert the query to an embedding
    query_embedding = np.array([get_embedding(query)]).astype("float32")

    # Search the vector database
    distances, indices = index.search(query_embedding, k)

    print("\nDistances:")
    print(distances)

    print("\nIndices:")
    print(indices)

    print("\nTop Similar Complaints:\n")

    return df.iloc[indices[0]]

from llm import classify

if __name__ == "__main__":

    query = "My shipment has not arrived"

    docs = retrieve(query)

    print("\nRetrieved Documents:\n")
    print(docs)

    print("\nGemini Response:\n")

    answer = classify(query, docs)

    print(answer)