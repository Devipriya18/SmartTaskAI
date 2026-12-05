
def create_task_checklist(tasks):
    checklist = []

    for index, task in enumerate(tasks, start=1):
        checklist.append({
            "id": index,
            "task": task,
            "status": "Pending"
        })

    return checklist


def mark_task_completed(checklist, task_id):
    for task in checklist:
        if task["id"] == task_id:
            task["status"] = "Completed"
            return checklist

    return checklist
