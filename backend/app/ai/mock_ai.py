def generate_insights(session_data: dict):
    title = session_data["title"]
    description = session_data["description"]
    status = session_data["status"]

    return {
        "summary": f"You are working on {title}. {description or 'No description provided.'}",
        "blockers": [],
        "next_steps": [
            "Review the current development progress",
            "Identify pending tasks",
            "Continue with the next implementation step"
        ],
        "status": status
    }