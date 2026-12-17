# Website API

The minimal FastAPI service responds to `GET /api` with a welcome message. Interactive API documentation is available at `/docs`.

Run locally with Python 3.12:

```sh
python3 -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

From this directory, open `http://127.0.0.1:8000/api`.

`requirements.txt` pins the full installed dependency set for this scaffold. Use `curl http://127.0.0.1:8000/api` for a quick check. There is no separate test runner or formatter configured yet.
