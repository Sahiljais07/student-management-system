
from app.database import engine, Base
from app import models


# Create database tables if they do not exist
Base.metadata.create_all(bind=engine)

print("Database tables checked successfully!")
