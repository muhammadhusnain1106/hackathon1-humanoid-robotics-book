import os
import sys
from sqlalchemy.orm import Session
from backend.src.database import SessionLocal, engine
from backend.src.models import Chapter
from backend.src.rag import add_to_collection

# Add the backend src directory to the Python path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

def load_content(db: Session):
    modules_dir = "modules"
    documents_to_add = []
    metadatas_to_add = []
    ids_to_add = []

    for module_folder in sorted(os.listdir(modules_dir)):
        if os.path.isdir(os.path.join(modules_dir, module_folder)):
            module_num = int(module_folder.split("-")[0])
            readme_path = os.path.join(modules_dir, module_folder, "README.md")
            if os.path.exists(readme_path):
                with open(readme_path, "r", encoding="utf-8") as f:
                    content = f.read()
                
                # Extract title from the first line of the README
                title = content.splitlines()[0].replace("# ", "").strip()

                # Check if the chapter already exists
                db_chapter = db.query(Chapter).filter(Chapter.module_num == module_num).first()
                if db_chapter:
                    # Update existing chapter
                    db_chapter.title = title
                    db_chapter.content = content
                else:
                    # Create new chapter
                    db_chapter = Chapter(
                        module_num=module_num,
                        title=title,
                        content=content,
                    )
                    db.add(db_chapter)
                
                # Add to ChromaDB collection
                documents_to_add.append(content)
                metadatas_to_add.append({"module_num": module_num, "title": title})
                ids_to_add.append(f"chapter_{module_num}")

    db.commit()
    add_to_collection(documents_to_add, metadatas_to_add, ids_to_add)

if __name__ == "__main__":
    db = SessionLocal()
    load_content(db)
    db.close()
    print("Content loaded successfully!")
