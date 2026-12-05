
"""
Database configuration for SmartTaskAI.

MongoDB connection will be implemented in Task 18.
"""

import os

from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()

MONGODB_URL = os.getenv("MONGODB_URL")
DATABASE_NAME = os.getenv(
    "DATABASE_NAME",
    "smarttaskai"
)

client = (
    MongoClient(
        MONGODB_URL,
        serverSelectionTimeoutMS=5000
    )
    if MONGODB_URL
    else None
)

db = client[DATABASE_NAME] if client else None


def check_database_connection():
    if client is None:
        raise RuntimeError(
            "MONGODB_URL is missing from backend/.env"
        )

    client.admin.command("ping")
    return True
