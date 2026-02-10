################## 1st iteration

# from sqlalchemy.orm import Session
# from . import models, schemas

# def create_user(db: Session, user: schemas.UserCreate):
#     db_user = models.User(name=user.name, email=user.email)
#     db.add(db_user)
#     db.commit()
#     db.refresh(db_user)
#     return db_user

# def get_users(db: Session):
#     return db.query(models.User).all()




#########2nd iteration

# from sqlalchemy.orm import Session
# from fastapi import HTTPException
# from . import models, schemas

# def create_user(db: Session, user: schemas.UserCreate):
#     db_user = models.User(name=user.name, email=user.email)
#     db.add(db_user)
#     db.commit()
#     db.refresh(db_user)
#     return db_user

# def get_users(db: Session):
#     return db.query(models.User).all()

# def get_user_by_id(db: Session, user_id: int):
#     user = db.query(models.User).filter(models.User.id == user_id).first()
#     if not user:
#         raise HTTPException(status_code=404, detail="User not found")
#     return user

# def update_user(db: Session, user_id: int, user_data: schemas.UserCreate):
#     user = get_user_by_id(db, user_id)
#     user.name = user_data.name
#     user.email = user_data.email
#     db.commit()
#     db.refresh(user)
#     return user

# def delete_user(db: Session, user_id: int):
#     user = get_user_by_id(db, user_id)
#     db.delete(user)
#     db.commit()
#     return {"message": "User deleted successfully"}




################## 3rd iteration
from sqlalchemy.orm import Session
from fastapi import HTTPException
from . import models, schemas
from .security import hash_password, verify_password

# ---------- AUTH ----------

def register_user(db: Session, user: schemas.UserCreate):
    existing = db.query(models.User).filter(models.User.email == user.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    db_user = models.User(
        name=user.name,
        email=user.email,
        hashed_password=hash_password(user.password)
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def authenticate_user(db: Session, email: str, password: str):
    user = db.query(models.User).filter(models.User.email == email).first()
    if not user or not verify_password(password, user.hashed_password):
        return None
    return user

# ---------- CRUD ----------

def get_users(db: Session):
    return db.query(models.User).all()

def get_user_by_id(db: Session, user_id: int):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

def update_user(db: Session, user_id: int, user_data: schemas.UserCreate):
    user = get_user_by_id(db, user_id)
    user.name = user_data.name
    user.email = user_data.email
    user.hashed_password = hash_password(user_data.password)
    db.commit()
    db.refresh(user)
    return user

def delete_user(db: Session, user_id: int):
    user = get_user_by_id(db, user_id)
    db.delete(user)
    db.commit()
    return {"message": "User deleted successfully"}
