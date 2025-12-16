import chromadb

client = chromadb.Client()
collection = client.get_or_create_collection("textbook_rag")

def add_to_collection(documents, metadatas, ids):
    collection.add(
        documents=documents,
        metadatas=metadatas,
        ids=ids
    )

def query_collection(query_texts, n_results=2):
    return collection.query(
        query_texts=query_texts,
        n_results=n_results
    )
