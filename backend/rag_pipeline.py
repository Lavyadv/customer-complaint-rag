from retriever import retrieve
from llm import classify


def run_rag(query):
    docs = retrieve(query)
    result = classify(query, docs)
    return result


if __name__ == "__main__":
    complaint = "My refund has not been processed."

    result = run_rag(complaint)

    print(result)