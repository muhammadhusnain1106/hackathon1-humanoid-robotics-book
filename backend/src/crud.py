from sqlalchemy.orm import Session

from . import models, schemas, auth


def get_user(db: Session, user_id: int):
    return db.query(models.User).filter(models.User.id == user_id).first()


def get_user_by_username(db: Session, username: str):
    return db.query(models.User).filter(models.User.username == username).first()


def get_users(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.User).offset(skip).limit(limit).all()


def create_user(db: Session, user: schemas.UserCreate):
    hashed_password = auth.get_password_hash(user.password)
    db_user = models.User(username=user.username, password_hash=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_chapters(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Chapter).offset(skip).limit(limit).all()

def update_user_progress(db: Session, user_id: int, module_num: int, chapter_id: int):
    db_user = db.query(models.User).filter(models.User.id == user_id).first()
    if db_user:
        progress = db_user.progress if db_user.progress else {}
        progress[str(module_num)] = chapter_id
        db_user.progress = progress
        db.commit()
        db.refresh(db_user)
    return db_user

def add_user_bookmark(db: Session, user_id: int, module_num: int, chapter_id: int):
    db_user = db.query(models.User).filter(models.User.id == user_id).first()
    if db_user:
        bookmarks = db_user.bookmarks if db_user.bookmarks else []
        bookmark = {"module_num": module_num, "chapter_id": chapter_id}
        if bookmark not in bookmarks:
            bookmarks.append(bookmark)
            db_user.bookmarks = bookmarks
            db.commit()
            db.refresh(db_user)
    return db_user
