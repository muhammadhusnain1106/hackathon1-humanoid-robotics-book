from fastapi import Depends, FastAPI, HTTPException
from sqlalchemy.orm import Session
from langchain_community.llms import Ollama # Using Ollama for local LLM or replace with OpenAI/other
from . import crud, models, schemas, auth
from .database import SessionLocal, engine
from .rag import query_collection # Import the query function from rag.py
from .translation import translate_text # Import translate_text

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# Initialize LLM
llm = Ollama(model="llama2") # You can change to other models like OpenAI, etc.

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.post("/users/", response_model=schemas.User)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_username(db, username=user.username)
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    return crud.create_user(db=db, user=user)


@app.post("/token", response_model=schemas.Token)
async def login_for_access_token(form_data: schemas.UserCreate, db: Session = Depends(get_db)):
    user = crud.get_user_by_username(db, username=form_data.username)
    if not user or not auth.verify_password(form_data.password, user.password_hash):
        raise HTTPException(
            status_code=401,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = auth.create_access_token(
        data={"sub": user.username}
    )
    return {"access_token": access_token, "token_type": "bearer"}


@app.get("/")
async def root():
    return {"message": "Hello World"}

@app.get("/chapters/", response_model=list[schemas.Chapter])
def read_chapters(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    chapters = crud.get_chapters(db, skip=skip, limit=limit)
    return chapters

@app.post("/chat")
async def chat_with_rag(query: str):
    # Retrieve relevant documents from ChromaDB
    results = query_collection(query_texts=[query], n_results=5)
    
    # Extract documents content
    context_documents = [doc for sublist in results['documents'] for doc in sublist]
    context_text = "\n\n".join(context_documents)
    
    # Construct prompt for LLM
    prompt = f"Given the following context from the textbook:\n\n{context_text}\n\nAnswer the following question: {query}"
    
    # Get response from LLM
    response = llm.invoke(prompt)
    
    return {"response": response}

@app.post("/translate")
async def translate_text_endpoint(text_to_translate: str, target_language: str = "ur"):
    translated_text = translate_text(text_to_translate, target_language)
    return {"translation": translated_text}

@app.post("/users/{user_id}/progress")
async def update_progress(user_id: int, module_num: int, chapter_id: int, db: Session = Depends(get_db)):
    db_user = crud.update_user_progress(db, user_id, module_num, chapter_id)
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "Progress updated"}

@app.post("/users/{user_id}/bookmark")
async def add_bookmark(user_id: int, module_num: int, chapter_id: int, db: Session = Depends(get_db)):
    db_user = crud.add_user_bookmark(db, user_id, module_num, chapter_id)
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "Bookmark added"}

