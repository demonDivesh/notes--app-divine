from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage
notes = [
    {"id": 1, "title": "Welcome", "description": "This is your first note"},
]
next_id = 2

USERNAME = "admin"
PASSWORD = "admin123"


class LoginRequest(BaseModel):
    username: str
    password: str


class NoteRequest(BaseModel):
    title: str
    description: str


@app.post("/login")
def login(data: LoginRequest):
    if data.username == USERNAME and data.password == PASSWORD:
        return {"success": True}
    return {"success": False}


@app.get("/notes")
def get_notes():
    return notes


@app.post("/notes")
def create_note(note: NoteRequest):
    global next_id
    new_note = {"id": next_id, "title": note.title, "description": note.description}
    notes.append(new_note)
    next_id += 1
    return new_note


@app.put("/notes/{note_id}")
def update_note(note_id: int, note: NoteRequest):
    for n in notes:
        if n["id"] == note_id:
            n["title"] = note.title
            n["description"] = note.description
            return n
    raise HTTPException(status_code=404, detail="Note not found")


@app.delete("/notes/{note_id}")
def delete_note(note_id: int):
    global notes
    notes = [n for n in notes if n["id"] != note_id]
    return {"success": True}
