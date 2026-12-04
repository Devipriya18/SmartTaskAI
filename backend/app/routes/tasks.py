

from fastapi import APIRouter, HTTPException
from bson import ObjectId
from pymongo.errors import PyMongoError

from app.database import db
from app.models.task import TaskCreate

router = APIRouter()


def serialize_task(task):
    task["_id"] = str(task["_id"])
    return task


def get_tasks_collection():
    if db is None:
        raise HTTPException(
            status_code=503,
            detail="MongoDB is not configured"
        )
    return db["tasks"]


@router.get("/test")
def test_tasks_route():
    return {
        "message": "Tasks router is working",
        "status": "success"
    }


@router.post("/", status_code=201)
def create_task(task: TaskCreate):
    collection = get_tasks_collection()

    try:
        task_data = task.model_dump()
        result = collection.insert_one(task_data)

        created_task = collection.find_one(
            {"_id": result.inserted_id}
        )

        return serialize_task(created_task)

    except PyMongoError:
        raise HTTPException(
            status_code=503,
            detail="Could not save task to MongoDB"
        )


@router.get("/")
def get_all_tasks():
    collection = get_tasks_collection()

    try:
        tasks = list(collection.find().sort("_id", -1))
        return [serialize_task(task) for task in tasks]

    except PyMongoError:
        raise HTTPException(
            status_code=503,
            detail="Could not retrieve tasks from MongoDB"
        )


@router.get("/{task_id}")
def get_task(task_id: str):
    if not ObjectId.is_valid(task_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid task ID"
        )

    collection = get_tasks_collection()

    try:
        task = collection.find_one(
            {"_id": ObjectId(task_id)}
        )

        if task is None:
            raise HTTPException(
                status_code=404,
                detail="Task not found"
            )

        return serialize_task(task)

    except PyMongoError:
        raise HTTPException(
            status_code=503,
            detail="Could not retrieve task from MongoDB"
        )


@router.put("/{task_id}")
def update_task(task_id: str, task: TaskCreate):
    if not ObjectId.is_valid(task_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid task ID"
        )

    collection = get_tasks_collection()

    try:
        result = collection.update_one(
            {"_id": ObjectId(task_id)},
            {"$set": task.model_dump()}
        )

        if result.matched_count == 0:
            raise HTTPException(
                status_code=404,
                detail="Task not found"
            )

        updated_task = collection.find_one(
            {"_id": ObjectId(task_id)}
        )

        return serialize_task(updated_task)

    except PyMongoError:
        raise HTTPException(
            status_code=503,
            detail="Could not update task in MongoDB"
        )


@router.delete("/{task_id}")
def delete_task(task_id: str):
    if not ObjectId.is_valid(task_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid task ID"
        )

    collection = get_tasks_collection()

    try:
        result = collection.delete_one(
            {"_id": ObjectId(task_id)}
        )

        if result.deleted_count == 0:
            raise HTTPException(
                status_code=404,
                detail="Task not found"
            )

        return {
            "message": "Task deleted successfully",
            "task_id": task_id
        }

    except PyMongoError:
        raise HTTPException(
            status_code=503,
            detail="Could not delete task from MongoDB"
        )

