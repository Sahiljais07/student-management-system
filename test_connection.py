
from app.database import engine
from sqlalchemy import text

try:
    with engine.connect() as connection:
        result = connection.execute(
            text("SELECT VERSION(), DATABASE(), @@port")
        )

        details = result.fetchone()

        print("Database connected successfully!")
        print("MySQL Version:", details[0])
        print("Database Name:", details[1])
        print("Port:", details[2])

except Exception as e:
    print("Database connection failed!")
    print(e)
