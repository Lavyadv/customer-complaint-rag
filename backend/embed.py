from sentence_transformers import SentenceTransformer

# Load the embedding model
model = SentenceTransformer("all-MiniLM-L6-v2")


def get_embedding(text):
    """
    Convert text into an embedding vector.
    """
    return model.encode(text)


if __name__ == "__main__":

    complaint = "My package has not arrived"

    embedding = get_embedding(complaint)

    print("Complaint:")
    print(complaint)

    print("\nEmbedding Dimension:")
    print(len(embedding))

    print("\nFirst 10 Numbers:")
    print(embedding[:10])