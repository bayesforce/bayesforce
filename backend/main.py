from fastapi import FastAPI

app = FastAPI(title="Bayesforce API")


@app.get("/api")
def welcome() -> dict[str, str]:
    return {"message": "Welcome to the Bayesforce API."}
